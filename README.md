# Canile

Un'app per chi vuole adottare un cane: si sfogliano i cani dei rifugi, se ne aggiungono di nuovi, si modificano, si eliminano e si segnano i preferiti.

**Tema scelto:** Canile (si segnano i cani preferiti).

Fatto con React, TypeScript, Vite, React Router, Tailwind e json-server.

## Come si avvia

```bash
npm install
npm run dev
```

`npm run dev` avvia insieme il front-end (http://localhost:5173) e json-server (http://localhost:3000, dati in `db.json`).
L'indirizzo del server è in `.env` (`VITE_BACKEND_URL`).

Altri comandi: `npm run build` (controllo TypeScript + build), `npm run lint`.

## Punti dei livelli

### Base: fatto

- [x] i cani si creano, si vedono, si modificano e si eliminano, sempre sul server
- [x] tre pagine (lista `/`, aggiunta `/dogs/new`, dettaglio con modifica `/dogs/:id`), intestazione su tutte, pagina per un indirizzo che non esiste e per un cane che non esiste
- [x] un solo form (`DogForm`) per aggiungere e modificare, con un messaggio sotto ogni campo sbagliato (nome o razza vuoti, età vuota o negativa, rifugio non scelto)
- [x] indicatori di caricamento e bottoni disabilitati mentre i dati partono (niente doppio click)
- [x] preferiti: si segnano e si tolgono dalla lista, si vede quali sono, il conto è nell'intestazione e resta passando da una pagina all'altra
- [x] niente `any`, `npm run build` senza errori

### Medio: fatto

- [x] ricerca per nome che finisce nell'indirizzo (`/?search=lil`)
- [x] caricamento, errore e lista in un solo stato; con json-server spento c'è un messaggio e «Riprova»
- [x] se un salvataggio o un'eliminazione non va a buon fine, un messaggio lo dice e la lista resta com'era
- [x] il rifugio si sceglie da una tendina nel form e si vede (con la città) nella lista e nel dettaglio
- [x] più fetch in ogni pagina: lista (cani + rifugi per il filtro `/?shelter=1`), aggiunta (rifugi + cani esistenti, per evitare i doppioni) e dettaglio (cane + rifugi)
- [x] i preferiti restano giusti: si salvano solo gli id, quindi un cane modificato si vede com'è adesso; un cane eliminato esce dai preferiti e dal conto

### Pro: non fatto

## Com'è organizzato il codice

- `src/data/canile.ts`: i tipi (`Dog`, `Shelter`, ...), scritti leggendo `db.json`
- `src/api/canile.ts`: tutte le chiamate a json-server, con il controllo degli errori in un punto solo
- `src/context/FavoritesContext.tsx`: i preferiti (solo gli id), condivisi da tutte le pagine
- `src/components/`: `DogForm` (riceve i rifugi già caricati dalla pagina), `DogRow`, `Header`, `Button`, `Loading`, `ErrorBox`, `NotFound`
- `src/pages/`: `DogsPage`, `NewDogPage`, `DogPage`, `NotFoundPage`
