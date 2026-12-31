# THE'O · Website (Pilot)

Statische Website, Inhalt angepasst an «THE’O kommt zu dir» (Momente und Mitteilungen), Stand 31.12.2026. Startseite: `index.html`.

## Auf GitHub Pages veröffentlichen
1. Neues Repository auf GitHub anlegen (z. B. `theo-website`).
2. Den ganzen Inhalt dieses Ordners hochladen, inklusive Ordner `fonts` und Datei `.nojekyll` («Add file › Upload files», Ordner hineinziehen).
3. Settings › Pages › Source: «Deploy from a branch», Branch `main`, Ordner `/ (root)` › Save.
4. Nach 1–2 Minuten ist die Seite unter `https://<benutzername>.github.io/theo-website/` erreichbar.

## Was auf GitHub Pages nicht geht
- Das Anmeldeformular sendet nicht: Es braucht den Server aus dem Deploy-Paket (`server.py`). Beim Absenden zeigt die Seite «Das Senden hat nicht geklappt» mit dem Hinweis auf info@1fach.ch.
- Die Seite ist mit `noindex` und `robots.txt` für Suchmaschinen gesperrt (Testphase).
