# #Eifach Bünzli

Statische Website, kein Build nötig.

## Online stellen
1. Alle Dateien ins Repository hochladen (`index.html` muss zuoberst liegen).
2. **Settings → Pages → Deploy from a branch → main / (root) → Save**.

## Anpassen
- `config.js`: Formular-Key, Impressum, Pakete und Preise, Beispielvideos
- `index.html`: Texte

## Video einbauen
1. Auf Instagram den Link des Reels kopieren. Der Teil nach `/reel/` ist die Kennung.
2. Titelbild als `KENNUNG.jpg` in den Ordner `bilder` legen.
3. In `config.js` bei `beispiele` eine Zeile mit `reel` und `titel` ergänzen.
