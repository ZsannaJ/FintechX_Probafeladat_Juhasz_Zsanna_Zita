# FintechX Próbafeladat

## Feladat

A feladat során egy end-to-end tesztet írtam az outlook.com email felületére Puppeteer és Cucumber segítségével.

**A teszt által végrehajtott lépések:**

* Az outlook.com felületén bejelentkezés az előzőleg regisztrált felhasználóval.
* Email küldése a saját Gmail címre, random subjecttel.
* **Ellenőrzés:** A küldés után az Elküldött emailek mappában megjelenik az email az előzőleg megadott subjecttel.
* **Takarítás:** Az összes email törlése a fiókból az elküldött mappából.

A kódot a Clean Code elvei szerint strukturáltam: konstansok és segédfüggvények kiszervezése külön fájlokba, hibakezelés try-catch blokkokkal, ismétlődő kódok segédfüggvényekbe szervezése, valamint átlátható kommentek hozzáadása. 

## Részfeladatok és a rájuk fordított idő

A feladat megoldása során minden lépést időkövetéssel dokumentáltam, ami az alábbiakban látható:

| Feladat | Időtartam | Megjegyzés |
|---|---|---|
| Puppeteer alapjainak tanulmányozása online tutorialok, példakódok és dokumentáció segítségével | 3 óra 30 perc | Források: [YouTube tutorial](https://www.youtube.com/watch?v=URGkzNC-Nwo), [GitHub példa](https://github.com/michaelkitas/Nodejs-Puppeteer-Tutorial), [Puppeteer docs](https://pptr.dev/category/introduction) |
| A feladat alapvető funkciójának megvalósítása | 7 óra 20 perc | A GitHub példát követve lépésről lépésre megvalósítottam a feladatot, hogy megértsem az egyes lépések működését |
| Konstansok kiszervezése `selector.js` és `data.js` fájlokba | 1 óra | Utánanéztem a konstansok és függvények kiszervezésének módjának, átneveztem őket beszédesebb nevekre, valamint javítottam az email tárgyát és szövegét |
| Ismétlődő kódrészek segédfüggvényekbe szervezése (`helper.js`) | 1 óra 34 perc | Több időt vett igénybe mint terveztem különböző hibák miatt |
| A program felbontása több, a feladat egyes részeit kezelő függvényre | 1 óra 53 perc | Igyekeztem betartani a megadott formai szabályokat a kód strukturálása során ezért kicsit több időt szántam erre a lépésre |
| Hibakezelés bevezetése `try-catch` blokkok segítségével | 27 perc | Utánanéztem, hogy általában hol javasolt hibakezelést alkalmazni, majd ezek alapján egészítettem ki a kódot |
| Kommentek hozzáadása a megadott szabvány szerint | 37 perc | A kód átláthatósága érdekében rövidebb kommenteket és nagyobb szakaszcímeket használtam |
| Cucumber JS és Gherkin alapjainak áttekintése | 1 óra 26 perc | A működés és a tesztstruktúra megértése |
| A feladat Cucumber alapú megoldásának megtervezése | 24 perc | Utánanéztem az ajánlott használati módoknak (feature struktúra, részletesség stb.) |
| Cucumber projekt létrehozása a korábbi Puppeteer kód újrafelhasználásával | 1 óra 48 perc | A korábban elkészített Puppeteer logikát integráltam a tesztkörnyezetbe |
| **Korábbi Puppeteer project tisztítása** | 3 óra 22 perc ||
| **Korábbi Gherkin project tisztítása** | 34 perc ||

## Projektek belső felépítése

### Puppeteer

Ebben a mappában található a feladat megoldása kizárólag Puppeteer használatával.
```text
Puppeteer/
├── index.js                    - A fő futtató script, ami végrehajtja a tesztfolyamatot
├── selectors.js                - Szelektorok
├── data.js                     - Tesztadatok
├── helpers.js                  - Segédfüggvények  
└── package.json
```

### Gherkin

Ebben a mappában található a feladat megoldása Gherkin nyelven, szintén Puppeteer használatával, és futtatása egy Cucumber feature-ben.
```text
Gherkin/
├── features/
│   ├── outlook_email.feature       - A Gherkin nyelven írt forgatókönyv
│   ├── step_definitions/           
│   │   └── steps.js                - A Cucumber lépésdefiníciói, amik összekötik a Gherkin forgatókönyvet a JavaScript kóddal
│   └── support/
│       ├── hooks.js                - Before és After horgok, amik lefutnak a tesztek előtt, illetve után 
│       └── world.js                - A tesztkörnyezet globális állapota
├── src/
│   ├── selectors.js                - Szelektorok
│   ├── data.js                     - Tesztadatok
│   ├── helpers.js                  - Segédfüggvények
│   └── outlookController.js        - Végrehajtó függvények
├── cucumber.js                     - A Cucumber futtatási beállításai
└── package.json
```