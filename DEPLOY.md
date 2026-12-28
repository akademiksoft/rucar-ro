# Publicare Rucăr.ro v1.4 pe Railway

## 1. Repository
Încarcă întregul director într-un repository GitHub și conectează repository-ul la Railway. Proiectul folosește Dockerfile-ul Node.js.

## 2. Variabile obligatorii
În Railway → Variables configurează:
- `ADMIN_TOKEN` — un token aleatoriu lung (minimum 32 de caractere), păstrat privat.
- `DATA_DIR=/data`

Nu publica tokenul în repository și nu îl introduce în pagini HTML.

## 3. Volum persistent
Adaugă un Railway Volume montat exact la `/data`. Fără volum persistent, fișierele încărcate și coada de moderare se pot pierde la redeploy/restart.

## 4. Moderare
Deschide `https://domeniul-tau/admin.html`, introdu `ADMIN_TOKEN` și încarcă solicitările. Aprobarea mută fișierele în zona publică `/media/`; respingerea șterge fișierele din coada de moderare. Accesul la coadă și fișierele neaprobate cere token.

## 5. Verificări înainte de lansare
- Completează operatorul și datele de contact în `confidentialitate.html`.
- Stabilește un termen de retenție și o procedură de ștergere/backup.
- Testează încărcarea, aprobarea, respingerea și restaurarea volumului.
- Verifică licențele imaginilor existente și înlocuiește imaginile externe fără permisiune.
- Configurează domeniul `rucar.ro` în Railway și DNS conform valorilor afișate de Railway.

## Limite de securitate și responsabilitate
Sunt acceptate doar JPG, PNG, WEBP și PDF, maximum 5 fișiere de 15 MB fiecare. Serverul verifică semnătura fișierelor, aplică limitare de rată și păstrează materialele în așteptare în afara zonei publice. Pentru exploatare reală, actualizează periodic dependențele, configurează backup pentru volum, monitorizare, retenție și un proces de răspuns la incidente.
