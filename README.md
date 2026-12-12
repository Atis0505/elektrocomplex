# Elektrokomplex – Mérnöki megoldások

Különálló, PHP-alapú villanyszerelői landing oldal. Nincs külső framework vagy PHP-csomag. Helyben SQLite-tal, Rackhoston MySQL-lel futtatható.

## Elkészült funkciók

- Reszponzív, sötétkék–cyan–narancs mérnöki arculat a megadott Elektrokomplex logóval.
- Telefonhívásra ösztönző nyitó rész, szolgáltatások, munkafolyamat, budapesti irányár-csomagok és kapcsolat.
- Mindig látható, kattintható havi naptár és 60 napra előre órás foglalható idősávok.
- Időpontkéréshez név, cím, telefon, e-mail, térség és feladatleírás; a foglalás visszaigazolásig függőben van. Az adatbázis tiltja ugyanazon idősáv kétszeri foglalását.
- Külön ajánlatkérő popup, munkatípus és alapadatok; egyszerű, nem méretarányos 2D vázlatban szobák rajzolhatók, konnektor/lámpa/kapcsoló jelölhető. A vázlat az ajánlattal együtt tárolódik.
- Pécs, Dél-Baranya, Siklós, Harkány és Budapest szolgáltatási térség kiválasztható. A kiszállási díj nincs kitalálva.
- A kérések SQLite/MySQL adatbázisba mentődnek. Ha az értesítési cím konfigurálva van, a rendszer PHP `mail()`-lel adminértesítést próbál küldeni.

## Helyi indítás IntelliJ IDEA-ból

PHP 8.1+ és `pdo_sqlite`, `pdo_mysql`, `mbstring` bővítmények szükségesek. PowerShellből:

```powershell
Set-Location C:\Users\attil\Projects\Elektrokomplex_project\code_base
php -S 127.0.0.1:8020 -t . router.php
```

Nyisd meg: `http://127.0.0.1:8020/`. Az SQLite-adatbázis első kérésre a `code_base/private/elektrokomplex.sqlite` útvonalon jön létre.

IntelliJ: nyisd meg a projektmappát; Settings → PHP alatt válaszd ki a PHP CLI-t; Run → Edit Configurations → PHP Built-in Web Server; document root `code_base`, host `127.0.0.1`, port `8020`, router `code_base/router.php`.

## Rackhost beállítás és feltöltés

1. Másold a `code_base/private/config.local.example.php` fájlt `code_base/private/config.local.php` néven. Add meg a pontos domaint, MySQL hostot, adatbázist, DB-felhasználót és jelszót, telefonszámot, kapcsolati és értesítési e-mailt. Titkot ne küldj chatben és ne commitold.
2. A `booking_hours` beállításban igazítsd a hét napjaihoz a valódi foglalási órákat. Az alapérték munkanapokon 09:00–17:00, ez csak kiindulási példa.
3. A `travel_fees` mezőbe írd be a területenkénti valós díjat, vagy hagyd üresen és egyeztessétek címenként. Most minden érték üres.
4. Futtasd: `powershell -NoProfile -ExecutionPolicy Bypass -File deployment\prepare_upload.ps1`. FileZillával a `deployment/rackhost_upload` mappa **tartalmát** töltsd fel a domain webgyökerébe.
5. A kitöltött `private/config.local.php` fájlt külön másold fel a szerver `private/` mappájába. Az `.htaccess` védi a konfigurációt és az adatbázist HTTP elérés ellen.
6. Adj meg Rackhoston megfelelő PHP `pdo_mysql` beállítást. Az értesítő e-mail működését teszteld; a Rackhost `mail()` viselkedése ezen a projekten még nincs élesben ellenőrizve.

## Fontos élesítés előtt

- Töltsd ki és ellenőriztesd a `/adatvedelem` adatkezelési tájékoztatót. Jelenleg jelölt fejlesztői tervezet, így éles adatgyűjtéshez nem kész.
- Az oldal jelenleg nem tartalmaz admin belépést vagy foglaláskezelő nézetet; a kérelmeket az adatbázis és a konfigurált értesítési e-mail tárolja/közli.
- A naptár saját adatbázis-kérésekből dolgozik, nem Google/Outlook naptárból. A foglalást vissza kell igazolni.
- A megadott irányárakat a felhasználó által küldött szövegből vettem át; erősítsd meg a munkadíjakat, tartalmat, határidőket, garanciát és a műszaki/jogi állításokat élesítés előtt.
- A kiszállási díj, telefonszám, e-mail, heti időpontok még konfigurálandók.
- A rajz vázlat, nem méretarányos vagy kivitelezésre használható villamos terv.

## Mappák

- `code_base/` – PHP oldal és statikus fájlok
- `design_references/` – a küldött logó-változatok mintái
- `deployment/` – Rackhost feltöltési csomag generálása
- `tests/` – helyi integrációs ellenőrzések

## Interaktív látványterv (design/immersive-electric-flow)

A nyitó jelenet SVG-alapú, új külső függőséget nem használ. Görgetésre fokozatosan épül fel a villamos hálózat: L/N vezetékpár, FI-relé és elosztó, klíma/sütő/főzőlap, tetőn napelemek, végül a mérőszekrény. A ház rögzített nézetben marad, míg a bal oldali szövegek a szolgáltatási lépéseket mutatják. Mobilon a rajz a fejléc alá rögzül; egérrel fényfolt és finom perspektívareakció jelenik meg. A `prefers-reduced-motion` beállítást tiszteletben tartjuk.

A változtatások külön ágon készülnek. A `main` ágban a dizájn előtti alapverzió megmaradt.

## Expo Go előnézet
A mobile_preview/ mappa Expo Go/WebView miniappot tartalmaz. Lásd a saját README-jét a helyi Wi-Fi indításhoz. A mobilos szerver a mintakonfigurációval és ELEKTRO_PREVIEW_READONLY=1 módban indítható; az éles adatbázist és beküldést ne tedd nyilvános tunnel mögé.
