// Reads the code from the fragment (never sent to the server) and hands it to the app.
(function () {
  var L = {
    en: ['Someone shared a code with you', 'Open it in the app to add this contact. The code stays in this link: it is never sent to this site.', 'Open in the app', 'Copy the code', 'Copied', 'Nothing happens? Open the app, go to Friends › Add a friend, and paste the code.', 'This link is incomplete.', "No app yet? Download it"],
    fr: ["On t'a partagé un code", "Ouvre-le dans l'app pour ajouter ce contact. Le code reste dans ce lien : il n'est jamais envoyé à ce site.", "Ouvrir dans l'app", 'Copier le code', 'Copié', "Rien ne se passe ? Ouvre l'app, va dans Ami·es › Ajouter un·e ami·e et colle le code.", 'Ce lien est incomplet.', "Pas encore l'app ? Télécharge-la"],
    nl: ['Iemand heeft een code met je gedeeld', 'Open hem in de app om dit contact toe te voegen. De code blijft in deze link: hij wordt nooit naar deze site gestuurd.', 'Openen in de app', 'Code kopiëren', 'Gekopieerd', 'Gebeurt er niets? Open de app, ga naar Vrienden › Vriend toevoegen en plak de code.', 'Deze link is onvolledig.', "Nog geen app? Download hem"],
    de: ['Jemand hat einen Code mit dir geteilt', 'Öffne ihn in der App, um diesen Kontakt hinzuzufügen. Der Code bleibt in diesem Link: Er wird nie an diese Seite gesendet.', 'In der App öffnen', 'Code kopieren', 'Kopiert', 'Passiert nichts? Öffne die App, geh zu Freunde › Freund*in hinzufügen und füge den Code ein.', 'Dieser Link ist unvollständig.', "Noch keine App? Lade sie herunter"],
    it: ['Qualcuno ha condiviso un codice con te', "Aprilo nell'app per aggiungere questo contatto. Il codice resta in questo link: non viene mai inviato a questo sito.", "Apri nell'app", 'Copia il codice', 'Copiato', "Non succede nulla? Apri l'app, vai su Amici › Aggiungi una persona e incolla il codice.", 'Questo link è incompleto.', "Non hai ancora l'app? Scaricala"],
    pt: ['Alguém compartilhou um código com você', 'Abra-o no app para adicionar este contato. O código fica neste link: nunca é enviado a este site.', 'Abrir no app', 'Copiar o código', 'Copiado', 'Nada acontece? Abra o app, vá em Amigos › Adicionar pessoa e cole o código.', 'Este link está incompleto.', "Ainda não tem o app? Baixe-o"],
    ru: ['С тобой поделились кодом', 'Открой его в приложении, чтобы добавить этот контакт. Код остаётся в ссылке и никогда не отправляется на этот сайт.', 'Открыть в приложении', 'Скопировать код', 'Скопировано', 'Ничего не происходит? Открой приложение, перейди в Друзья › Добавить друга и вставь код.', 'Ссылка неполная.', "Ещё нет приложения? Скачай его"],
    es: ['Alguien ha compartido un código contigo', 'Ábrelo en la app para añadir este contacto. El código se queda en este enlace: nunca se envía a este sitio.', 'Abrir en la app', 'Copiar el código', 'Copiado', '¿No pasa nada? Abre la app, ve a Amistades › Añadir una amistad y pega el código.', 'Este enlace está incompleto.', "¿Aún no tienes la app? Descárgala"],
  };
  var langs = (navigator.languages || [navigator.language || 'en']).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
  var lang = langs.filter(function (l) { return L[l]; })[0] || 'en';
  var s = L[lang];
  var $ = function (id) { return document.getElementById(id); };
  document.documentElement.lang = lang;
  $('title').textContent = s[0]; $('text').textContent = s[1]; $('open').textContent = s[2]; $('copy').textContent = s[3]; $('help').textContent = s[5]; $('get').textContent = s[7];

  var m = location.hash.match(/(add|duo)=(M[KDP]1[\w-]+)/);
  if (!m) {
    $('text').textContent = s[6];
    $('open').hidden = true; $('copy').hidden = true; $('help').hidden = true;
    return;
  }
  var code = m[2];
  $('open').href = 'mklink://' + m[1] + '/' + code;
  $('copy').addEventListener('click', function () {
    var done = function () { $('copy').textContent = s[4]; setTimeout(function () { $('copy').textContent = s[3]; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, fallback); else fallback();
    function fallback() {
      var t = document.createElement('textarea'); t.value = code; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
      t.remove();
    }
  });
})();
