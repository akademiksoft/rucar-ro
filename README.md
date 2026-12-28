# Rucăr.ro — Portal comunitar independent al Comunei Rucar, jud. Arges

Portal editorial și comunitar independent pentru comuna Rucăr, județul Argeș. Nu este site-ul oficial al Primăriei.

## Pagini
- `index.html` — prezentarea comunei și intrarea în portal
- `despre.html` — misiune, independență și principii editoriale
- `ghid.html`, `obiective.html` — ghid și fișe de obiective
- `monografie.html` — monografie digitală în dezvoltare
- `arhiva.html` — arhivă foto și proiectul „Rucăr, ieri și astăzi”
- `personalitati.html` — personalități și oameni reprezentativi
- `producatori.html` — director comunitar de producători și meșteșugari
- `comunitate.html`, `calendar.html` — comunitate și calendar
- `cazare-masa.html` — director orientativ de cazare și masă
- `contribuie.html` — încărcare online de materiale, cu moderare
- `confidentialitate.html` — informare preliminară privind contribuțiile
- `surse.html` — surse și metodologie

## Funcții v1.4
- Identitate explicită în secțiunea Despre: **Rucar.ro – Portal comunitar independent al Comunei Rucar, jud. Arges**.
- Monografie digitală structurată, cu distincție între atestare documentară, interpretare și tradiție orală.
- Director pentru producători și meșteșugari, fără listări inventate; înscrieri deschise.
- Fișe pentru obiective naturale, istorice și culturale.
- Secțiune de personalități cu surse și mențiuni privind datele aflate în verificare.
- Backend de contribuții: fișiere JPG/PNG/WEBP/PDF, până la 5 × 15 MB, coadă privată, aprobare/respingere de către administrator.
- SEO de bază, sitemap, robots, date de manifest și cache offline PWA.

## Rulare locală
Necesită Node.js 20+ și npm. Rulează `npm install`, setează `ADMIN_TOKEN` și `DATA_DIR=./data`, apoi `npm start`. Deschide `http://localhost:8080`.

## Publicare
Urmează pașii din `DEPLOY.md`. Pentru Railway este obligatoriu un volum persistent montat la `/data` și variabila `ADMIN_TOKEN`.

## Surse editoriale
- Consiliul Județean Argeș — prezentare istorică și demografică a comunei.
- Primăria Rucăr — prezentare și informații administrative.
- Ziarul Argeșul și Jurnalul de Argeș — materiale de presă pentru personalități și cultură locală.
- OpenStreetMap — orientare cartografică.

Imaginile externe existente sunt provizorii; verifică drepturile de utilizare înainte de lansarea publică. Datele despre personalități și patrimoniu trebuie completate cu bibliografie și documente primare acolo unde este posibil.


## Interfață v1.6
- Meniul principal reorganizat în două categorii: Descoperă și Comunitate.
- «Planifică vizita» este acum doar un link tipografic de accent, fără fundal sau contur.
- Submeniurile grupează paginile după scop și au indicator pentru pagina activă.


## Interfață v1.7
- Grup nou «Turism local»: Ghid local, Cazare și Masă.
- Cazare și Masă sunt două intrări separate, legate de secțiunile corespunzătoare din director.
- «Descoperă» păstrează prezentarea, geografia, istoria, monografia și obiectivele turistice.
