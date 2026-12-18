# 🎵 MusicHaze

Applicazione web per la ricerca e l'ascolto di brani musicali, sviluppata con React e Redux. I dati arrivano dall'API di Deezer.

🔗 **Demo online:** [musichaze.vercel.app](https://musichaze.vercel.app)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?logo=reactrouter&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)
![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?logo=testinglibrary&logoColor=white)

## 🎨 Aspetto grafico e layout

L'interfaccia si ispira alle app di streaming musicale più diffuse: sidebar di navigazione, griglia di brani e player di riproduzione. Il tema scuro è quello predefinito, con un accento rosa; è disponibile anche il tema chiaro. Sotto i 1200px la sidebar lascia il posto a una barra di navigazione in basso (Home, Cerca, Preferiti, Coda), con tema e filtro espliciti in alto vicino al logo.

| Ruolo | Tema scuro | Tema chiaro |
|-------|------------|-------------|
| Sfondo | `oklch(0.17 0.03 295)` | `oklch(0.97 0.01 295)` |
| Superficie | `oklch(0.24 0.05 295)` | `oklch(0.93 0.025 295)` |
| Accento | `oklch(0.76 0.16 330)` | `oklch(0.60 0.18 330)` |
| Testo | `oklch(0.95 0.012 295)` | `oklch(0.22 0.03 295)` |

## ✨ Extra e dettagli

- **Filtri della ricerca**: chip Brani, Artisti e Album, come nelle app di streaming. Artisti e album sono ricavati dai brani trovati, senza doppioni.
- **Ordinamento**: menu "Ordina per" con Rilevanza, Popolarità, Titolo e Durata, disponibile per i brani. Il menu è personalizzato e si usa anche da tastiera.
- **Pagina Artista**: si apre dal nome dell'artista in ogni card. Ha una foto grande che sfuma verso il contenuto, il numero di fan e di album, i brani popolari e un carosello con i suoi album. I dati arrivano da RTK Query.
- **Ricerca senza accenti**: "jay-z" trova JAŸ-Z e "beyonce" trova Beyoncé.
- **Barra laterale che si chiude**: si riduce alle sole icone e ricorda la scelta anche dopo aver ricaricato la pagina.
- **Badge "E"** per i brani con testo esplicito, nelle card, nelle righe dell'album e nel player.
- **Pagina Album**: copertina, anno, durata totale e "Riproduci album", con l'elenco dei brani a righe.
- **Shuffle**: ordine casuale senza ripetere brani finché non sono stati suonati tutti; "Indietro" torna al brano suonato prima.
- **Ripeti brano**: il brano corrente si ripete in loop.
- **Coda di riproduzione**: pannello nel player con il brano in corso e i prossimi, che si possono far partire con un clic. Si apre anche dalla voce "Coda" della barra laterale, che mostra quanti brani restano; il tasto "+" sulle card e nelle righe dei brani di album e artista aggiunge un brano e "Svuota coda" toglie i prossimi.
- **Hero nella home**: in cima alla home un banner con cinque artisti consigliati da MusicHaze, con i pulsanti "Riproduci" e "Vai all'artista". Passa all'artista successivo ogni 7 secondi; si ferma quando il mouse o il focus sono sul banner, ha frecce, puntini e un pulsante di pausa, e non scorre da solo se nel sistema sono ridotte le animazioni.
- **Album popolari**: un carosello sotto J-pop con gli album dei brani già mostrati nelle sezioni della home.
- **Album salvati**: si salvano dalla card o dalla pagina dell'album e compaiono nei Preferiti. Le card degli album hanno la copertina "a pila" e l'etichetta "Album", per distinguerle dai brani.
- **Navigazione dai brani**: il titolo di un brano apre il suo album, mentre un clic sulla card, fuori dai pulsanti, fa partire o mette in pausa il brano.
- **Immagine di ripiego**: quando manca una copertina o la foto di un artista compare un segnaposto con il colore dell'accento.
- **Carosello nella home**: sezioni con i brani più popolari (in base al `rank` di Deezer), card piccole e frecce per scorrere. Il carosello è infinito: dopo l'ultima card ricomincia dalla prima.
- **Recenti e preferiti nella home**: le sezioni "Ascoltati di recente" e "I tuoi preferiti" sono caroselli e compaiono solo quando hanno dei brani.
- **Cronologia delle ricerche**: le ultime 8 ricerche compaiono sotto la barra di ricerca e restano anche dopo aver ricaricato la pagina.
- **Nascondi espliciti**: voce nella barra laterale, sopra il tema, che toglie i brani con il badge "E" da home, ricerca, artista, album e preferiti. La scelta resta salvata. Le righe della home restano piene perché si scelgono i primi 12 brani dopo il filtro.
- **Scorciatoie da tastiera e tasti multimediali**: Spazio o K per play/pausa, ←/→ per spostarsi di 5 secondi, Shift+←/→ o P/N per brano precedente e successivo, ↑/↓ per il volume, M per il muto, S per lo shuffle, R per il ripeti, Q per la coda. I tasti multimediali e le cuffie funzionano con la Media Session API, che mostra titolo e copertina anche nel sistema.
- **Layout mobile**: sotto i 1200px la navigazione passa in una barra fissa in basso con icone e scritte sotto; il player resta fisso sopra la barra, la ricerca si apre dall'icona e si chiude dopo l'invio, e tema e filtro espliciti diventano pulsanti con sola icona accanto al logo.
- **Muto**: pulsante nel player; l'icona cambia anche quando il volume arriva a zero.
- **Navigazione con le frecce tra le card**: dalla tastiera ci si sposta da una card all'altra, e il focus ha lo stesso effetto del passaggio del mouse.
- **Schermi molto larghi**: il contenuto si ferma a 100 rem (1600 px) e resta centrato.
- **Tema chiaro e scuro**: il pulsante sotto Preferiti cambia tema e la scelta resta anche dopo aver ricaricato la pagina.
- **Effetto glass**: barra laterale e player sono semitrasparenti e sfocati, sopra uno sfondo con macchie di colore.
- **Anteprime rinnovate**: i link audio di Deezer scadono dopo circa 15 minuti, quindi il player ne chiede uno nuovo quando serve.
- **Dettagli grafici**: logo animato e favicon, font Figtree, icone Lucide, barre animate sul brano in riproduzione, tasti play e cuore visibili al passaggio del mouse, effetto al passaggio del mouse su pulsanti principali e pulsanti del player, aree di clic più ampie su barra di avanzamento e volume, foto della hero con lieve sfocatura e grana, righe dei brani con effetto glass al passaggio del mouse, player come card flottante e barra laterale che resta fissa mentre si scorre.

### Limiti noti

- L'API di Deezer restituisce al massimo 25 risultati per ricerca e non permette di cercare solo gli artisti. Con un nome molto corto, come "xcx", un artista può quindi non comparire tra i risultati.
- Anche le sezioni "popolari" della home scelgono tra quei 25 risultati.
- Con il filtro sui contenuti espliciti attivo, la sezione di un genere con più di 13 brani espliciti su 25 mostra meno di 12 brani.
- Il server non accetta lettere accentate nella ricerca, per questo accenti e dieresi vengono tolti prima di inviarla.

## 🗓️ Organizzazione del lavoro

Il progetto è sviluppato in fasi, dalle funzionalità essenziali a quelle avanzate, chiudendo con le funzionalità aggiuntive. Ogni fase corrisponde a un gruppo di feature con il relativo commit.

### Fasi

| Fase | Obiettivo | Cosa si realizza |
|------|-----------|------------------|
| 0️⃣ Setup | Base del progetto | Vite + React + TypeScript, Bootstrap, React Router, Redux Toolkit; struttura cartelle; tipi dei dati (brano, artista) |
| 1️⃣ Funzionalità essenziali | Navigazione, ricerca e preferiti | Rotte con `Layout` e `<Outlet />`; Home con le sezioni di brani; form di ricerca che porta su `/search?q=`; `SearchResults` con `useSearchParams` e `searchSongs` (`createAsyncThunk`, con annullamento della ricerca precedente); `likedSlice` che salva il brano intero; pagina Preferiti con conteggio, durata totale, "Riproduci tutti" e "Svuota" |
| 2️⃣ Persistenza e rifiniture | Dati che restano e interfaccia curata | `loadState` in `preloadedState` e `saveState` in `store.subscribe`; badge con il numero di preferiti; ordinamento dei risultati (rilevanza, titolo, durata); pagina 404; layout responsive (sotto i 1200px la sidebar lascia il posto a una barra di navigazione in basso, con il player fisso sopra di essa) |
| 3️⃣ Player e artista | Riproduzione e pagina artista | Player con `useRef` sull'elemento `<audio>`: coda, Precedente/Successivo, passaggio automatico al brano dopo, ripeti, play/pausa, barra di avanzamento cliccabile, volume; "Ascoltati di recente" con `extraReducers`; pagina Artista `/artista/:nome` con RTK Query |
| 4️⃣ Funzionalità aggiuntive | Funzioni in più | Riproduzione casuale (shuffle); pagina Album; tema chiaro/scuro con Context; cronologia delle ricerche; filtro sui brani espliciti; scorciatoie da tastiera e tasti multimediali; progetto interamente in TypeScript |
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

## 🚀 Avvio del progetto

```bash
npm install
npm run dev
```

Per eseguire i test (Vitest e Testing Library) si usa `npm test`: sono 18 test su player, preferiti, recenti, cronologia delle ricerche, ordinamento e filtro dei contenuti espliciti.

## 👩‍💻 Realizzato da

[Lisa Irene Sciacca](https://github.com/lisasciacca)
