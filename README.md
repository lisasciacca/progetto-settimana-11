# ![Logo MusicHaze](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-11/main/public/favicon.svg) MusicHaze - Web app musicale

Applicazione web per la ricerca e l'ascolto di brani musicali, sviluppata con React e Redux. I dati arrivano dall'API di Deezer.

🔗 **Demo online:** [musichaze.vercel.app](https://musichaze.vercel.app)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=flat-square&logo=testinglibrary&logoColor=white)
![Deezer API](https://img.shields.io/badge/Deezer-API-A238FF?style=flat-square&logo=deezer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

---

> 🟢 **Stato del progetto:** completato e online su Vercel. Questo file viene aggiornato a mano a mano che il progetto cresce.

## 📑 Indice

- [Anteprime](#-anteprime)
- [Aspetto grafico e layout](#-aspetto-grafico-e-layout)
- [Funzionalità](#-funzionalità)
- [Extra e dettagli](#-extra-e-dettagli)
- [Prossimi aggiornamenti](#-prossimi-aggiornamenti)
- [Tecnologie utilizzate](#-tecnologie-utilizzate)
- [Avvio del progetto](#-avvio-del-progetto)
- [Struttura del progetto](#-struttura-del-progetto)
- [Architettura, responsive design e media query](#-architettura-responsive-design-e-media-query)
- [Come funziona](#-come-funziona)
- [Convenzioni di codice](#-convenzioni-di-codice)
- [FAQ](#-faq)
- [Risoluzione dei problemi](#-risoluzione-dei-problemi)
- [Organizzazione del lavoro](#-organizzazione-del-lavoro)
- [Realizzato da](#-realizzato-da)

---

## 🖼️ Anteprime

| Home (PC) | Pagina Artista (PC) |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/lisasciacca/progetto-settimana-11/main/docs/home-desktop.png" alt="Home su PC con il banner e il player" width="380"> | <img src="https://raw.githubusercontent.com/lisasciacca/progetto-settimana-11/main/docs/artista-desktop.png" alt="Pagina di un artista su PC" width="380"> |
| **Tablet** | **Mobile** |
| <img src="https://raw.githubusercontent.com/lisasciacca/progetto-settimana-11/main/docs/home-tablet.jpeg" alt="Home su tablet" height="460"> | <img src="https://raw.githubusercontent.com/lisasciacca/progetto-settimana-11/main/docs/home-mobile.jpeg" alt="Home su smartphone" height="460"> |

---

## 🎨 Aspetto grafico e layout

L'interfaccia si ispira alle app di streaming musicale più diffuse: sidebar di navigazione, griglia di brani e player di riproduzione. Il tema scuro è quello predefinito, con un accento rosa; è disponibile anche il tema chiaro. Sotto i 1200px la sidebar lascia il posto a una barra di navigazione in basso (Home, Cerca, Preferiti, Coda), con tema e filtro espliciti in alto vicino al logo.

| Ruolo | Tema scuro | Tema chiaro |
|-------|------------|-------------|
| Sfondo | `oklch(0.17 0.03 295)` | `oklch(0.97 0.01 295)` |
| Superficie | `oklch(0.24 0.05 295)` | `oklch(0.93 0.025 295)` |
| Accento | `oklch(0.76 0.16 330)` | `oklch(0.60 0.18 330)` |
| Testo | `oklch(0.95 0.012 295)` | `oklch(0.22 0.03 295)` |

- **Layout mobile e tablet**: sotto i 1200px (smartphone e tablet) la navigazione passa in una barra fissa in basso con icone e scritte sotto; il player resta fisso sopra la barra, la ricerca si apre dall'icona e si chiude dopo l'invio, e tema e filtro espliciti diventano pulsanti con sola icona accanto al logo. Nel player, su tablet, titolo, artista e tempo stanno su una riga (il titolo scorre se è troppo lungo, artista e tempo sono allineati a destra); su smartphone il titolo sta sopra e artista e tempo sotto. Su smartphone le righe dei brani sono più spaziose e i pulsanti coda e cuore stanno in un menu con tre puntini; nei Preferiti titolo, conteggio e pulsanti sono centrati e "Riproduci tutti" diventa "Riproduci" (su tablet e PC i due pulsanti stanno a destra). Il responsive è stato testato su dispositivi reali, smartphone e tablet.
- **Tema chiaro e scuro**: il pulsante sotto Preferiti cambia tema e la scelta resta anche dopo aver ricaricato la pagina.
- **Effetto glass**: barra laterale, player, barra in alto e barra in basso (su mobile e tablet) e finestre di conferma sono semitrasparenti e sfocati, sopra uno sfondo con macchie di colore.
- **Dettagli grafici**: logo animato e favicon, font Figtree, icone Lucide, barre animate sul brano in riproduzione, tasti play e cuore visibili al passaggio del mouse, effetto al passaggio del mouse su pulsanti principali e pulsanti del player, aree di clic più ampie su barra di avanzamento e volume, foto della hero con lieve sfocatura e grana, righe dei brani con effetto glass al passaggio del mouse, player come card flottante e barra laterale che resta fissa mentre si scorre.

---

## ✅ Funzionalità

- **Home per generi**: sezioni di brani popolari (Metalcore, K-pop e Indie italiano), ordinate in base al `rank` di Deezer.
- **Ricerca**: il form porta su `/search?q=`; la pagina legge il testo con `useSearchParams` e lo cerca con `searchSongs` (`createAsyncThunk`), annullando la ricerca precedente se ne parte una nuova.
- **Filtri della ricerca**: chip Brani, Artisti e Album, come nelle app di streaming. Artisti e album sono ricavati dai brani trovati, senza doppioni.
- **Preferiti**: il cuore su ogni brano lo salva in `likedSlice` (il brano intero, non solo l'id). La pagina Preferiti mostra conteggio, durata totale, "Riproduci tutti" e "Svuota".
- **Persistenza**: preferiti, ascoltati di recente, album salvati e cronologia delle ricerche restano nel `localStorage`, anche dopo aver ricaricato la pagina.
- **Player**: riproduzione dell'anteprima con un elemento `<audio>`, play/pausa, brano precedente e successivo, passaggio automatico al brano dopo, ripeti (il brano corrente si ripete in loop), barra di avanzamento cliccabile e volume.
- **Coda di riproduzione**: i brani da suonare, con il brano in corso evidenziato.
- **Ascoltati di recente e I tuoi preferiti nella home**: gli ultimi brani riprodotti (in `recentSlice`) e i brani con il cuore, in due sezioni che compaiono solo quando hanno dei brani.
- **Pagina Artista**: si apre dal nome dell'artista in ogni card. Ha una foto grande che sfuma verso il contenuto, il numero di fan e di album, i brani popolari e un carosello con i suoi album. I dati arrivano da RTK Query.
- **Ordinamento dei risultati**: per rilevanza, titolo o durata.
- **Pagina 404**: per gli indirizzi che non esistono.
- **Layout responsive**: sidebar su schermi larghi, barra di navigazione in basso sotto i 1200px.

---

## ✨ Extra e dettagli

- **Ordinamento per popolarità e menu personalizzato**: oltre a rilevanza, titolo e durata, il menu "Ordina per" ha la voce Popolarità, ed è un menu personalizzato che si usa anche da tastiera.
- **Ricerca senza accenti**: "jay-z" trova JAŸ-Z e "beyonce" trova Beyoncé.
- **Barra laterale che si chiude**: si riduce alle sole icone e ricorda la scelta anche dopo aver ricaricato la pagina.
- **Badge "E"** per i brani con testo esplicito, nelle card, nelle righe dell'album e nel player.
- **Pagina Album**: copertina, anno, durata totale e "Riproduci album", con l'elenco dei brani a righe. Su smartphone la copertina è più piccola e al centro, con testo centrato e artista su una riga a parte; nella pagina Artista la foto è più bassa e il pulsante "Riproduci" diventa un tasto play tondo accanto al nome.
- **Shuffle**: ordine casuale senza ripetere brani finché non sono stati suonati tutti; "Indietro" torna al brano suonato prima.
- **Pannello della coda**: pannello nel player con il brano in corso e i prossimi, che si possono far partire con un clic. Si apre anche dalla voce "Coda" della barra laterale, che mostra quanti brani restano; il tasto "+" sulle card e nelle righe dei brani di album e artista aggiunge un brano e "Svuota coda" toglie i prossimi. Una ✕ accanto a ogni brano dei "Prossimi" ne toglie uno solo; il brano in riproduzione non si può togliere. Su mobile e tablet il tasto della coda non è nel player ma nella barra in basso.
- **Hero nella home**: in cima alla home un banner con cinque artisti consigliati da MusicHaze, con i pulsanti "Riproduci" e "Vai all'artista". Passa all'artista successivo ogni 7 secondi; si ferma quando il mouse o il focus sono sul banner, ha frecce, puntini e un pulsante di pausa, e non scorre da solo se nel sistema sono ridotte le animazioni. Su smartphone si scorre con uno swipe, l'etichetta "Consigliato da MusicHaze" sta in alto al centro e tutto il contenuto è centrato; su tablet l'etichetta sta in alto a sinistra.
- **Album popolari**: un carosello sotto J-pop con gli album dei brani già mostrati nelle sezioni della home.
- **Album salvati**: si salvano dalla card o dalla pagina dell'album e compaiono nei Preferiti. Le card degli album hanno la copertina "a pila" e l'etichetta "Album", per distinguerle dai brani.
- **Navigazione dai brani**: il titolo di un brano apre il suo album, mentre un clic sulla card o sulla riga di un brano, fuori dai pulsanti, lo fa partire o lo mette in pausa.
- **Immagine di ripiego**: quando manca una copertina o la foto di un artista compare un segnaposto con il colore dell'accento.
- **Carosello nella home**: sezioni con i brani più popolari (in base al `rank` di Deezer), card piccole e frecce per scorrere. Il carosello è infinito: dopo l'ultima card ricomincia dalla prima, anche con il dito (il primo swipe indietro dall'inizio funziona subito). Anche "Ascoltati di recente" e "I tuoi preferiti" sono caroselli: le card restano a sinistra mentre la lista si riempie e ogni card nuova entra con una leggera animazione.
- **Cronologia delle ricerche**: le ultime 8 ricerche compaiono sotto la barra di ricerca e restano anche dopo aver ricaricato la pagina.
- **Nascondi espliciti**: voce nella barra laterale, sopra il tema, che toglie i brani con il badge "E" da home, ricerca, artista, album e preferiti. La scelta resta salvata. Le righe della home restano piene perché si scelgono i primi 12 brani dopo il filtro; lo stesso vale per i brani popolari dell'artista, che sono 50 richiesti e 10 mostrati. Su mobile e tablet il pulsante è un occhio con una piccola "E" (aperto: espliciti visibili, sbarrato: nascosti).
- **Scorciatoie da tastiera e tasti multimediali**: Spazio o K per play/pausa, ←/→ per spostarsi di 5 secondi, Shift+←/→ o P/N per brano precedente e successivo, ↑/↓ per il volume, M per il muto, S per lo shuffle, R per il ripeti, Q per la coda. I tasti multimediali e le cuffie funzionano con la Media Session API, che mostra titolo e copertina anche nel sistema.
- **Messaggi di conferma**: un piccolo messaggio sopra il player, per 2 secondi, quando si aggiunge un brano alla coda o ai preferiti, si salva un album o si rimuove qualcosa (brano dalla coda, coda svuotata, preferiti e album salvati svuotati). Viene annunciato anche dagli screen reader.
- **Titoli che scorrono**: quando un titolo è troppo lungo per il suo spazio scorre. Nelle card di brani, album e artisti scorre in loop mentre ci si passa sopra con il mouse o la card ha il focus; nel player, nelle righe dei brani e nella coda aspetta 3 secondi e scorre fino alla fine. Non scorre se nel sistema sono ridotte le animazioni. Gestito dal componente `ScrollingText`.
- **Conferma prima di svuotare**: "Svuota" nei Preferiti (brani) e "Svuota album" (album salvati) aprono una finestra in stile glass che chiede se si è sicuri di voler cancellare tutto. Gestita dal componente `ConfirmDialog`.
- **Logo cliccabile**: il logo di MusicHaze, nella barra laterale e nell'header mobile, porta alla home.
- **Caricamento**: lo spinner è rosa, come l'accento, e sta al centro (componente `LoadingSpinner`).
- **SEO e anteprime**: titolo e descrizione della pagina, indirizzo canonico, tag Open Graph e Twitter card con un'immagine di anteprima (`og-image.png`) per i link condivisi, e un `robots.txt`.
- **Nascondi il player**: una piccola freccia sul bordo alto del player lo nasconde senza fermare la musica; resta un pallino con la copertina del brano (con il bordo che pulsa mentre suona) che lo mostra di nuovo. La scelta resta salvata anche dopo aver ricaricato la pagina, e aprire la coda mostra di nuovo il player.
- **Muto**: pulsante nel player; l'icona cambia anche quando il volume arriva a zero.
- **Navigazione con le frecce tra le card**: dalla tastiera ci si sposta da una card all'altra, e il focus ha lo stesso effetto del passaggio del mouse.
- **Schermi molto larghi**: il contenuto si ferma a 100 rem (1600 px) e resta centrato.
- **Anteprime rinnovate**: i link audio di Deezer scadono dopo circa 15 minuti, quindi il player ne chiede uno nuovo quando serve.

### Punteggi Lighthouse

Misurati con Lighthouse sul sito online: Performance 97, Accessibility 96, Best Practices 100 e SEO 100.

![Punteggi Lighthouse: Performance 97, Accessibility 96, Best Practices 100, SEO 100](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-11/main/docs/lighthouse.png)

### Limiti noti

- L'API di Deezer restituisce al massimo 25 risultati per ricerca e non permette di cercare solo gli artisti. Con un nome molto corto, come "xcx", un artista può quindi non comparire tra i risultati.
- Anche le sezioni "popolari" della home scelgono tra quei 25 risultati; i brani popolari di un artista si scelgono tra i 50 richiesti, quindi con il filtro attivo un artista con pochi brani non espliciti ne mostra meno di 10.
- Con il filtro sui contenuti espliciti attivo, la sezione di un genere con più di 13 brani espliciti su 25 mostra meno di 12 brani.
- Il server non accetta lettere accentate nella ricerca, per questo accenti e dieresi vengono tolti prima di inviarla.

---

## 🔮 Prossimi aggiornamenti

Funzionalità previste nelle prossime versioni di MusicHaze:

- **Playlist**: creare, rinominare e riordinare le proprie playlist e aggiungervi i brani.
- **Miniplayer**: una versione ridotta del player, sempre a portata di mano.
- **Pagina artista più ricca**: descrizione dell'artista e collegamenti ai suoi social media.
- **Suggeriti**: consigli di brani, album e artisti in base a ciò che si ascolta.
- **Discovery Radar**: una sezione per scoprire musica e artisti nuovi.

---

## 🛠️ Tecnologie utilizzate

- **React 19** e **TypeScript 7**: interfaccia a componenti, tutta tipizzata.
- **Vite 8**: server di sviluppo e build.
- **Redux Toolkit 2** e **React Redux 9**: stato dell'applicazione con `createSlice` e `createAsyncThunk`; **RTK Query** per i dati di artisti e album.
- **React Router 7**: rotte della pagina, con `Layout` e `<Outlet />`.
- **Bootstrap 5.3** e **React-Bootstrap 2**: griglia, componenti e temi (`data-bs-theme`).
- **CSS Modules**: uno stile per ogni componente, con la palette in `oklch()` e variabili CSS.
- **React Icons** (set Lucide) e font **Figtree**: icone e tipografia.
- **API di Deezer**: brani, artisti, album e anteprime audio, tramite il proxy `striveschool-api.herokuapp.com/api/deezer`.
- **Vitest 5** e **Testing Library**: test sugli slice, sulle funzioni di utilità e sul contesto del filtro espliciti.
- **oxlint**: controllo del codice (`npm run lint`).
- **Vercel**: pubblicazione, con `vercel.json` che riporta tutte le rotte su `index.html`.

---

## 🚀 Avvio del progetto

```bash
npm install
npm run dev
```

Per eseguire i test (Vitest e Testing Library) si usa `npm test`: sono 21 test su player (coda compresa), preferiti, recenti, cronologia delle ricerche, ordinamento e filtro dei contenuti espliciti.

---

## 📁 Struttura del progetto

```text
.
├── public/                  favicon e icone
├── src/
│   ├── api/                 richieste a Deezer fuori da Redux (ricerca, anteprima aggiornata)
│   ├── components/
│   │   ├── cards/           SongCard, SongRow, AlbumCard, ArtistCard
│   │   ├── common/          Carousel, CoverImage, ExplicitBadge, SortMenu, Toast...
│   │   ├── home/            hero e sezioni della home
│   │   ├── layout/          Layout, sidebar, ricerca, barra mobile
│   │   └── player/          Player e pannello della coda
│   ├── context/             tema chiaro/scuro e filtro dei brani espliciti
│   ├── data/                artisti consigliati nella hero
│   ├── hooks/               scorciatoie, Media Session, coda, preferiti, titolo pagina
│   ├── pages/               Home, SearchResults, Favorites, ArtistPage, AlbumPage, NotFound
│   ├── store/               slice Redux, RTK Query, salvataggio nel localStorage
│   ├── styles/              stili condivisi e variabili in index.css
│   ├── test/                dati e impostazioni per i test
│   ├── types/               tipi di brani, album e artisti
│   └── utils/               ordinamento, raggruppamento dei risultati, durata, preferenze
├── index.html               pagina di partenza
├── vercel.json              rotte per la pubblicazione
└── README.md                documentazione del progetto
```

Ogni componente e ogni pagina ha una cartella con `Nome.tsx`, `Nome.module.css` e `index.ts`, che riesporta il componente.

---

## 📱 Architettura, responsive design e media query

L'applicazione è una **single page application**: `Layout` contiene la sidebar, il player e un `<Outlet />` dove cambiano le pagine.

| Rotta | Pagina |
| :--- | :--- |
| `/` | Home |
| `/search?q=` | Risultati della ricerca |
| `/preferiti` | Preferiti e album salvati |
| `/artista/:artistId` | Pagina Artista |
| `/album/:albumId` | Pagina Album |
| `*` | Pagina 404 |

- **Desktop (≥1200px)**: sidebar a sinistra (si può ridurre alle sole icone), contenuto al centro e player flottante in basso.
- **Mobile e tablet (<1200px)** (testati su dispositivi reali): niente sidebar; in alto logo, tema e filtro espliciti, in basso la barra con Home, Cerca, Preferiti e Coda, con il player fisso sopra la barra.
- **Schermi molto larghi**: il contenuto si ferma a 100 rem e resta centrato; i caroselli usano una container query (`@container`) per adattare le card alla larghezza.

---

## ⚙️ Come funziona

1. **Store (`store/index.ts`)**: unisce gli slice `home`, `search`, `liked`, `player`, `recent`, `savedAlbums`, `searchHistory` e `toast` con `deezerApi`. All'avvio `loadState` riempie `preloadedState` e `store.subscribe` richiama `saveState`, che salva nel `localStorage` solo preferiti, recenti, album salvati e cronologia delle ricerche.
2. **Richieste (`api/deezerRequests.ts`)**: `searchSongsByQuery` toglie gli accenti dal testo e lo invia con un `AbortSignal`; `fetchFreshPreviewUrl` chiede un nuovo link audio quando quello salvato è scaduto.
3. **Home (`homeSlice.ts`)**: un `createAsyncThunk` per ogni genere salva tutti i 25 risultati ordinati per `rank`; la sezione ne mostra i primi 12 dopo il filtro dei brani espliciti.
4. **Ricerca (`searchSlice.ts`)**: tiene testo, brani, stato della richiesta ed errore. `SearchResults` raggruppa i risultati in brani, artisti e album con `groupSearchResults` e li ordina con `sortSongs`.
5. **Artisti e album (`deezerApi.ts`)**: gli endpoint di RTK Query (`useGetArtistQuery`, `useGetArtistTopSongsQuery`, `useGetArtistAlbumsQuery`, `useGetAlbumQuery`) tengono i dati in cache.
6. **Player (`playerSlice.ts` e `Player.tsx`)**: lo slice conosce coda, brano corrente, riproduzione, ripeti, shuffle, volume e muto; con lo shuffle `playedSongIndexes` evita di ripetere un brano prima che siano stati suonati tutti. `Player.tsx` collega lo stato all'elemento `<audio>` con `useRef`.
7. **Preferiti, recenti, album salvati e cronologia (`likedSlice`, `recentSlice`, `savedAlbumsSlice`, `searchHistorySlice`)**: elenchi semplici con le azioni per aggiungere, togliere e svuotare.
8. **Messaggi (`toastSlice.ts` e `Toast`)**: un'azione `showToast` imposta il testo, e il componente lo nasconde dopo 2 secondi.
9. **Contesti (`context/`)**: `ThemeProvider` cambia l'attributo `data-bs-theme` e ricorda il tema; `ExplicitFilterProvider` offre `getVisibleSongs`, che toglie i brani espliciti quando il filtro è attivo.
10. **Hook (`hooks/`)**: `usePlayerShortcuts` (tastiera), `useMediaSession` (tasti multimediali), `useCardArrowNavigation` (frecce tra le card), `useAddSongToQueue` e `useToggleLikedSong` (coda e preferiti con il messaggio di conferma), `useDocumentTitle` (titolo della pagina).
11. **Utilità (`utils/`)**: ordinamento dei brani, raggruppamento dei risultati, formato della durata e lettura/salvataggio delle preferenze (tema, sidebar, filtro espliciti).
12. **Componenti comuni (`components/common/`)**: `Carousel` (infinito, anche al tocco), `ScrollingText` (titoli che scorrono), `ConfirmDialog` (conferma prima di svuotare), `Toast` (messaggi) e `LoadingSpinner` (caricamento).

---

## 📝 Convenzioni di codice

- **camelCase** per variabili, funzioni e proprietà, con nomi che si capiscono da soli (per esempio `isJustAddedToQueue`, non `flag`).
- **PascalCase** per componenti e tipi.
- **CSS Modules**: un file `.module.css` per ogni componente; gli stili condivisi stanno in `styles/`.
- **Un componente per cartella**, con `Nome.tsx`, `Nome.module.css` e `index.ts`.
- **Colori in OKLCH**, definiti come variabili CSS in `styles/index.css`.
- **Commenti in inglese** dove la logica non è ovvia; controllo del codice con `npm run lint`.

---

## ❓ FAQ

**Serve un account per usare MusicHaze?**
No. I dati dell'utente (preferiti, recenti, album salvati e cronologia) restano nel browser, nel `localStorage`.

**Perché una ricerca mostra al massimo 25 brani?**
Il server di Deezer usato dal progetto restituisce sempre 25 risultati e ignora i parametri per la paginazione.

**Perché si sente solo un pezzo di ogni brano?**
Deezer mette a disposizione soltanto un'anteprima di circa 30 secondi.

**Perché un brano salvato a volte non parte subito?**
I link delle anteprime scadono dopo circa 15 minuti: il player ne chiede uno nuovo e poi riparte.

**Perché una riga della home ha meno di 12 brani?**
Succede con il filtro "Nascondi espliciti", se un genere ha troppi brani espliciti tra i 25 risultati.

**Come si usa l'app senza mouse?**
Con le scorciatoie da tastiera (elenco in "Extra e dettagli") e le frecce per spostarsi tra le card.

---

## 🔧 Risoluzione dei problemi

| Problema | Soluzione |
| :--- | :--- |
| `npm run dev` non parte | Controlla di avere una versione recente di Node.js (20.19 o successiva) e di aver eseguito `npm install` |
| La pagina resta vuota o mostra errori di moduli in sviluppo | Ferma il server e riavvia `npm run dev`, poi ricarica la pagina |
| La ricerca non restituisce risultati | Controlla la connessione: se il server di Deezer non risponde la pagina mostra un errore, riprova dopo qualche istante |
| Il brano non si sente | Controlla il tasto del muto nel player e il volume; alcuni browser bloccano l'audio finché non si clicca nella pagina |
| I preferiti sono spariti | Il `localStorage` è stato cancellato oppure si sta usando la navigazione in incognito, che non salva i dati |
| Ricaricando una pagina su Vercel compare un 404 | Verifica che `vercel.json` sia presente: riporta tutte le rotte su `index.html` |

---

## 🗓️ Organizzazione del lavoro

Il progetto è sviluppato in fasi, dalle funzionalità essenziali a quelle avanzate, chiudendo con le funzionalità aggiuntive. Ogni fase corrisponde a un gruppo di feature con il relativo commit.

### Fasi

| Fase | Obiettivo | Cosa si realizza |
|------|-----------|------------------|
| 0️⃣ Setup | Base del progetto | Vite + React + TypeScript, Bootstrap, React Router, Redux Toolkit; struttura cartelle; tipi dei dati (brano, artista) |
| 1️⃣ Funzionalità essenziali | Navigazione, ricerca e preferiti | Rotte con `Layout` e `<Outlet />`; Home con le sezioni di brani; form di ricerca che porta su `/search?q=`; `SearchResults` con `useSearchParams` e `searchSongs` (`createAsyncThunk`, con annullamento della ricerca precedente); `likedSlice` che salva il brano intero; pagina Preferiti con conteggio, durata totale, "Riproduci tutti" e "Svuota" |
| 2️⃣ Persistenza e rifiniture | Dati che restano e interfaccia curata | `loadState` in `preloadedState` e `saveState` in `store.subscribe`; badge con il numero di preferiti; ordinamento dei risultati (rilevanza, titolo, durata); pagina 404; layout responsive (sotto i 1200px la sidebar lascia il posto a una barra di navigazione in basso, con il player fisso sopra di essa) |
| 3️⃣ Player e artista | Riproduzione e pagina artista | Player con `useRef` sull'elemento `<audio>`: coda, Precedente/Successivo, passaggio automatico al brano dopo, ripeti, play/pausa, barra di avanzamento cliccabile, volume; "Ascoltati di recente" con `extraReducers`; pagina Artista `/artista/:nome` con RTK Query |
| 4️⃣ Funzionalità aggiuntive | Funzioni in più | Riproduzione casuale (shuffle); pagina Album; tema chiaro/scuro con Context; cronologia delle ricerche; filtro sui brani espliciti; scorciatoie da tastiera e tasti multimediali; messaggi di conferma; progetto interamente in TypeScript |
| 5️⃣ Rifinitura | Qualità e pubblicazione | Controllo di accessibilità e UX, verifica dei flussi principali, test con Vitest e Testing Library, pulizia del codice, README finale, pubblicazione online su Vercel |

### Diagramma di Gantt

Le durate sono indicative; l'asse mostra il tempo trascorso dall'inizio del lavoro.

```mermaid
gantt
    title Piano di lavoro
    dateFormat HH:mm
    axisFormat %H:%M

    section Setup
    Setup progetto e tipi           :s0, 00:00, 30m

    section Funzionalità essenziali
    Rotte, Layout e Home            :b1, after s0, 45m
    Ricerca e SearchResults         :b2, after b1, 45m
    Preferiti (likedSlice e pagina) :b3, after b2, 45m

    section Persistenza e rifiniture
    Persistenza localStorage        :i1, after b3, 30m
    Badge e ordinamento             :i2, after i1, 30m
    Pagina 404 e responsive         :i3, after i2, 30m

    section Player e artista
    Player e coda                   :a1, after i3, 60m
    Ascoltati di recente            :a2, after a1, 30m
    Pagina Artista (RTK Query)      :a3, after a2, 45m

    section Funzionalità aggiuntive
    Shuffle e pagina Album          :e1, after a3, 45m
    Tema chiaro/scuro               :e2, after e1, 30m

    section Rifinitura
    Controlli finali e README       :r1, after e2, 30m
```

---

## 👩‍💻 Realizzato da

[Lisa Irene Sciacca](https://github.com/lisasciacca)
