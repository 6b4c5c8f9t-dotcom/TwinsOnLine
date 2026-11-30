# Stessa Idea 🤝

Il party game delle coppie di immagini: vince chi pensa come il gruppo.
Si gioca su un solo telefono che passa di mano, da 2 a 10 giocatori.

## Pubblicarlo su GitHub Pages

1. Crea un nuovo repository pubblico su GitHub (per esempio `stessa-idea`).
2. Nella pagina del repository tocca **Add file → Upload files** e carica **il contenuto** di questa cartella
   (`index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll` e la cartella `icons`), non lo zip.
   Se il caricamento web ignora `.nojekyll` non è un problema: serve solo come precauzione.
3. Tocca **Commit changes**.
4. Vai in **Settings → Pages**. In *Build and deployment* scegli **Deploy from a branch**,
   branch **main**, cartella **/ (root)**, poi **Save**.
5. Dopo un paio di minuti il gioco è online su
   `https://TUO-UTENTE.github.io/stessa-idea/`

## Installarlo sull’iPhone

1. Apri il link in **Safari**.
2. Tocca **Condividi → Aggiungi alla schermata Home**.
3. Si apre a tutto schermo con la sua icona e funziona anche offline dopo la prima apertura.

## Cose da sapere

- **Foto:** quelle aggiunte con «Le nostre foto» restano sul telefono che le ha caricate.
  Non vengono inviate a nessun server.
- **Partite e nomi:** vengono salvati nel browser del dispositivo, così una partita interrotta si può riprendere.
- **Aggiornamenti:** se modifichi `index.html`, cambia anche `CACHE = 'stessa-idea-v1'` in `sw.js`
  (per esempio in `v2`), così i telefoni scaricano la nuova versione.

## File

| File | A cosa serve |
|---|---|
| `index.html` | Il gioco completo (HTML, CSS e JavaScript in un solo file) |
| `manifest.webmanifest` | Nome, colori e icone per l’aggiunta alla schermata Home |
| `sw.js` | Cache per il funzionamento offline |
| `icons/` | Icone dell’app |
| `.nojekyll` | Dice a GitHub Pages di pubblicare i file così come sono |
