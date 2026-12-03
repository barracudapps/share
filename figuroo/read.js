// Reads a Figuroo list from the URL fragment (never sent to a server) and decrypts it in the browser.
(function () {
  var L = {
    en: ['Someone shared a list with you', 'This page decrypts it in your browser; nothing is sent anywhere.', 'Password', 'Open', 'Wrong password or damaged link.', 'Copy the link', 'Copied', 'Open the Figuroo app, then More > Share > Receive, and paste this link to compare it with your own lists.', 'Privacy', 'No list found in this link.', { collection: 'Collection', wish: 'Wishlist', trade: 'Trade list' }, 'Unofficial app, not affiliated with any toy maker.'],
    fr: ['Quelqu’un a partagé une liste avec toi', 'Cette page la déchiffre dans ton navigateur ; rien n’est envoyé.', 'Mot de passe', 'Ouvrir', 'Mot de passe incorrect ou lien abîmé.', 'Copier le lien', 'Copié', 'Ouvre l’app Figuroo, puis Plus > Partage > Recevoir, et colle ce lien pour le comparer à tes listes.', 'Confidentialité', 'Aucune liste dans ce lien.', { collection: 'Collection', wish: 'Liste de recherche', trade: 'Liste d’échange' }, 'Application non officielle, non affiliée aux fabricants de jouets.'],
    nl: ['Iemand deelde een lijst met je', 'Deze pagina ontsleutelt hem in je browser; er wordt niets verzonden.', 'Wachtwoord', 'Openen', 'Verkeerd wachtwoord of beschadigde link.', 'Link kopiëren', 'Gekopieerd', 'Open de Figuroo-app, dan Meer > Delen > Ontvangen, en plak deze link om te vergelijken met je eigen lijsten.', 'Privacy', 'Geen lijst in deze link.', { collection: 'Collectie', wish: 'Verlanglijst', trade: 'Ruillijst' }, 'Onofficiële app, niet verbonden aan speelgoedfabrikanten.'],
    de: ['Jemand hat eine Liste mit dir geteilt', 'Diese Seite entschlüsselt sie in deinem Browser; nichts wird gesendet.', 'Passwort', 'Öffnen', 'Falsches Passwort oder beschädigter Link.', 'Link kopieren', 'Kopiert', 'Öffne die Figuroo-App, dann Mehr > Teilen > Empfangen, und füge diesen Link ein, um ihn mit deinen Listen zu vergleichen.', 'Datenschutz', 'Keine Liste in diesem Link.', { collection: 'Sammlung', wish: 'Suchliste', trade: 'Tauschliste' }, 'Inoffizielle App, nicht mit Spielzeugherstellern verbunden.']
  };
  var langs = (navigator.languages || [navigator.language || 'en']).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
  var lang = langs.filter(function (l) { return L[l]; })[0] || 'en';
  var s = L[lang];
  var $ = function (id) { return document.getElementById(id); };
  document.documentElement.lang = lang;
  $('title').textContent = s[0]; $('text').textContent = s[1]; $('pw').placeholder = s[2]; $('pwgo').textContent = s[3];
  $('copy').textContent = s[5]; $('note').textContent = s[11]; $('priv').textContent = s[8];
  var m = location.hash.match(/FG1\.[kp]\.[\w-]+\.[\w-]+/);
  var err = function (msg) { $('err').textContent = msg; $('err').hidden = false; };
  if (!m) { err(s[9]); return; }
  var token = m[0], parts = token.split('.');
  function b64(x) { x = x.replace(/-/g, '+').replace(/_/g, '/'); while (x.length % 4) x += '='; var b = atob(x), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  async function key() {
    var raw = b64(parts[2]);
    if (parts[1] === 'k') return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    var base = await crypto.subtle.importKey('raw', new TextEncoder().encode($('pw').value), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: raw, iterations: 100000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  }
  async function run() {
    try {
      var data = b64(parts[3]);
      var plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, await key(), data.slice(12));
      var ds = new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('deflate-raw')));
      show(JSON.parse(await ds.text()));
    } catch (e) { err(s[4]); }
  }
  function show(d) {
    $('err').hidden = true; $('pass').hidden = true;
    $('text').textContent = (d.name ? d.name + ' - ' : '') + (s[10][d.kind] || '') + (d.date ? ' (' + d.date + ')' : '');
    var ul = document.createElement('ul');
    (d.l || []).forEach(function (x) {
      var li = document.createElement('li'), a = document.createElement('span'), q = document.createElement('span');
      a.textContent = (x.t || x.n || '?') + (x.n ? ' #' + x.n : '') + (x.y ? ' - ' + x.y : '');
      q.className = 'q'; q.textContent = '×' + (x.q || 1) + (x.p ? ' - ' + (x.p / 100).toFixed(2) + ' €' : '');
      li.append(a, q); ul.append(li);
    });
    $('list').replaceChildren(ul); $('list').hidden = false;
    $('note').textContent = s[7] + ' ' + s[11];
    $('copy').hidden = false;
    $('copy').onclick = function () { navigator.clipboard && navigator.clipboard.writeText(location.href).then(function () { $('copy').textContent = s[6]; }); };
  }
  if (parts[1] === 'p') {
    $('pass').hidden = false;
    $('pass').addEventListener('submit', function (e) { e.preventDefault(); run(); });
  } else run();
})();
