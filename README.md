# share

A tiny static page that opens a shared code in the app (`mklink://add/<code>`) or lets you copy it.

The code is read from the URL fragment (`#add=…`), which browsers never send to the server:
this site never sees it. No cookies, no analytics, no external requests.
