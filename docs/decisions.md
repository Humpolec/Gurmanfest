# Gurmánfest – evidence projektových rozhodnutí

**Projekt:** Gurmánfest – Web Design 2026/2027  
**Období:** říjen 2026  
**Účel dokumentu:** Stručně zaznamenat klíčová rozhodnutí týmu, jejich odůvodnění a dopady na návrh a realizaci webu. Dokument se průběžně aktualizuje při změnách projektu.

> Festival, jeho program, areál i provozní informace jsou fiktivní a slouží výhradně pro semestrální projekt. Záznamy níže zachycují aktuální podobu návrhu, nikoli potvrzené rezervace či skutečnou událost.

## Přijatá rozhodnutí

### DEC-001 – Koncept festivalu
- **Stav:** Přijato
- **Rozhodnutí:** Vytvořit web třídenního festivalu **Gurmánfest**, který propojuje regionální vína a sýry pocházející ze stejné geografické oblasti s živou hudbou.
- **Důvod:** Koncept umožňuje propojit gastronomický katalog, program koncertů a interaktivní doporučování do jednoho smysluplného webu.
- **Dopad:** V návrhu je nutné propojit regiony, vína, sýry, párování, účinkující a programové události.

### DEC-002 – Termín a místo konání
- **Stav:** Přijato
- **Rozhodnutí:** Festival je navržen na **16.–18. července 2027** v Mikulově. Pro účely projektu vznikl fiktivní dočasný areál **Gurmánfest Park Mikulov**.
- **Důvod:** Jednotný časový a prostorový rámec umožňuje sestavit program a praktické informace pro návštěvníky.
- **Dopad:** Web bude uvádět, že jde o modelový areál, nikoli o skutečné místo konání.

### DEC-003 – Uspořádání areálu a scén
- **Stav:** Přijato
- **Rozhodnutí:** Zahrnout dvě scény: **Hlavní hudební scénu** v západní části areálu a zastřešenou **Degustační scénu** ve východní části. Model dále obsahuje deset regionálních gastro stánků, odpočinkovou zónu, informační stánek, toalety, první pomoc a návštěvnické parkoviště.
- **Důvod:** Dvě scény oddělují hlavní koncertní program od ochutnávek a zjednodušují navigaci v programu.
- **Dopad:** Programové položky budou navázány na ID scény; web nabídne přehled modelového rozmístění.

### DEC-004 – Struktura programu
- **Stav:** Přijato
- **Rozhodnutí:** Připravit **3 dny, 2 scény, 60 účinkujících a 60 programových položek** (30 koncertů a 30 degustací se živou hudbou). Každé vystoupení trvá 45 minut a na stejné scéně následuje 15minutová přestávka.
- **Důvod:** Program splňuje minimální rozsah datového zadání a umožňuje filtrování podle dne, scény a typu akce.
- **Dopad:** Festivalový program probíhá denně od 12:00 do 21:45; jednotlivé scénické události se časově nepřekrývají.

### DEC-005 – Formát a uložení dat
- **Stav:** Přijato
- **Rozhodnutí:** Použít **JSON** jako společný zdroj festivalových dat v kořenovém souboru `data.json`.
- **Důvod:** JSON lze přímo zpracovávat v JavaScriptu a umožňuje přehledně uchovávat strukturovaná data bez backendu.
- **Dopad:** Web bude načítat data ze souboru; propojení entit bude zajištěno jednoznačnými identifikátory (`regionId`, `scenaId`, `parovaniId`, `ucinkujiciIds` atd.). Aktuální verze dat při tomto zápisu je **1.5.0**.

### DEC-006 – Regionální párování
- **Stav:** Přijato
- **Rozhodnutí:** Evidovat **10 regionů, 10 vín, 10 sýrů a 10 párování**. Každé párování propojí víno a sýr ze stejného regionu.
- **Důvod:** Geografická vazba je základní odlišující vlastností festivalu.
- **Dopad:** Sekce „Degustace a regiony“ bude zobrazovat stručné charakteristiky regionů, produkty a související programové události.

### DEC-007 – Cílové skupiny a informační architektura
- **Stav:** Přijato
- **Rozhodnutí:** Návrh webu zaměřit na čtyři skupiny: milovníky gastronomie, fanoušky hudby, návštěvníky kombinující obě oblasti a mladé dospělé se zájmem o moderní hudbu. Web bude mít úvodní stránku a hlavní sekce **Program, Účinkující, Degustace a regiony, Scény, Praktické informace, Můj program** a **Co si dát k poslechu?**
- **Důvod:** Rozdělení odpovídá hlavním potřebám a uživatelským scénářům.
- **Dopad:** Navigace a obsah budou navrženy tak, aby bylo možné snadno přecházet mezi programem, účinkujícími a gastronomickými položkami.

### DEC-008 – Hlavní interaktivní funkce
- **Stav:** Přijato
- **Rozhodnutí:** Implementovat tři hlavní interaktivní funkce: **filtrování programu**, **osobní program** a **doporučovač „Co si dát k poslechu?“**.
- **Důvod:** Funkce řeší konkrétní potřeby návštěvníků a podporují klíčové uživatelské scénáře.
- **Dopad:** Web musí umožnit vybírat události podle relevantních filtrů, ukládat a odebírat je z osobního programu a zobrazovat předpřipravená gastronomicko-hudební doporučení.

### DEC-009 – Osobní program bez registrace
- **Stav:** Přijato
- **Rozhodnutí:** Ukládat výběr festivalových událostí do **`localStorage`** v prohlížeči uživatele.
- **Důvod:** Jde o jednoduché řešení bez potřeby účtu či serverové databáze.
- **Dopad:** Uložené události budou dostupné v daném prohlížeči, dokud uživatel nesmaže lokální data; synchronizace mezi zařízeními se neplánuje.

### DEC-010 – Doporučovač s pevně připravenými tipy
- **Stav:** Přijato
- **Rozhodnutí:** Doporučovač použije **20 předpřipravených tipů** v `data.json`. Podle nálady, hudebního žánru, typu nápoje a cílové skupiny nabídne párování, degustaci a pozdější koncert ve stejný den.
- **Důvod:** Předpřipravené vazby umožní předvídatelné a ověřitelné výsledky bez náhodného generování.
- **Dopad:** Tipy odkazují na existující ID párování a programových událostí; nealkoholická volba je uvedena jako možnost, nikoli jako garantovaný konkrétní produkt.

### DEC-011 – Technologické a přístupnostní zásady
- **Stav:** Přijato
- **Rozhodnutí:** Web vytvořit v **HTML, CSS a JavaScriptu**, bez backendu a bez povinného build procesu; postupovat **mobile-first** a při implementaci zohlednit sémantické HTML, ovládání klávesnicí, **WCAG 2.0 AA** a základní SEO.
- **Důvod:** Řešení odpovídá rozsahu a technickým podmínkám semestrálního projektu.
- **Dopad:** Funkcionalita a přístupnost budou ověřovány při tvorbě prototypu a následně hotového webu; jejich splnění zatím nelze považovat za otestované.

### DEC-012 – Fiktivní provozní a kontaktní údaje
- **Stav:** Přijato
- **Rozhodnutí:** Uvést modelové vstupné, otevírací dobu, dopravu, přístupnost, bezpečnostní pravidla a kontakt **`info@gurmanfest.example`**. Alkoholické degustace jsou určeny osobám od 18 let.
- **Důvod:** Praktické informace doplňují věrohodný obsah školního návrhu webu.
- **Dopad:** Web musí zřetelně označovat fiktivní charakter akce; adresa `.example` slouží jen jako ukázka a není skutečným funkčním kontaktem.

## DEC-013 – Vizuální styl Gurmánfestu

- **Datum:** 27. 10. 2026 (datum evidence; vlastní volba vznikla v rámci přípravy návrhu)
- **Stav:** pracovní rozhodnutí
- **Rozhodnutí:** Preferovat elegantní gastro-festivalový vzhled kombinující vínovou `#63263F`, krémovou `#F7F1E7`, zlatý akcent `#E9B75D` a tmavé texty.
- **Důvod:** Design má komunikovat vinařství a regionální gastronomii, ale zároveň nabídnout prostor české hudební části a oslovit širší cílové skupiny.
- **Dopad:** Společný základ vzhledu všech stránek; při implementaci ověřit kontrast, čitelnost, konzistenci a použitelnost.

## DEC-014 – Mobile-first a jedna vizuální předloha pro tým

- **Datum:** 27. 10. 2026
- **Stav:** pracovní rozhodnutí
- **Rozhodnutí:** Vytvořit společný mobilní a desktopový mockup homepage a textový wireframe. Mobil je primární návrhová varianta.
- **Důvod:** Návaznost na zadání cvičení 3 a prevence nekonzistentních samostatných řešení jednotlivými členy týmu.
- **Dopad:** Podklady ukládat do `prototype/`, implementaci řešit následně v souladu s plánovanou strukturou projektu.

## DEC-015 – Interaktivita prototypu

- **Datum:** 27. 10. 2026
- **Stav:** navrženo, dosud neimplementováno
- **Rozhodnutí:** Prioritní funkce: filtr programu podle dne/scény/typu, vyhledávání účinkujících a osobní program.
- **Důvod:** Odpovídají potřebám návštěvníka najít relevantní akce a naplánovat návštěvu.
- **Dopad:** Budoucí prototyp musí nabídnout alespoň dvě průchozí klíčové uživatelské cesty. Interaktivita nebyla zatím technicky ani uživatelsky ověřena.

## DEC-016 – Oddělení návrhového obsahu od festivalových dat

- **Datum:** 27. 10. 2026
- **Stav:** přijato jako pravidlo zpracování návrhu
- **Rozhodnutí:** Jména účinkujících, termíny vystoupení, názvy degustací a ceny v obrazovém mockupu chápat pouze jako ilustrační.
- **Důvod:** Generovaný vizuál nelze považovat za zdroj pravdivých festivalových dat.
- **Dopad:** Před implementací a odevzdáním sjednotit zobrazená fakta s `data.json` a `project-specification.md`; neuvádět ilustrační částky jako schválené ceny.

## Rozhodnutí implementačního týmu – převzato z jeho podkladů

> Následující položky DEC-017 až DEC-023 byly redakčně převedeny z dokumentu `decisions.md` dodaného implementačním týmem. Jde o jeho popis učiněných technických voleb, nikoli o osobní rozhodnutí koordinátora. Původní podklad neuvádí přesné datum ani jména jednotlivých autorů rozhodnutí. Koordinátor odpovídá pouze za sjednocení evidence. Technické výroky, které vyžadují ověření, jsou takto označeny.

### DEC-017 – Implementace bez frameworků
- **Původ:** implementační tým (pracovní `decisions.md`)
- **Stav:** implementováno dle vyjádření týmu
- **Rozhodnutí:** Vytvořit HTML stránky, styly a interakce v čistém HTML, CSS a JavaScriptu bez frameworků a povinného build procesu. Opakovanou hlavičku a patičku tým vložil do jednotlivých HTML souborů.
- **Důvod:** Jednoduchá struktura odpovídá technickému zadání a nevyžaduje sestavovací nástroje.
- **Dopad:** Opakované prvky je třeba při změnách upravovat na více stránkách. Pro plnou funkčnost načítání JSON přes `fetch()` nelze bez ověření tvrdit, že vše funguje dvojklikem bez serveru; běžná varianta vyžaduje HTTP.

### DEC-018 – Dynamické načítání dat
- **Původ:** implementační tým (pracovní `decisions.md`)
- **Stav:** implementováno dle vyjádření týmu
- **Rozhodnutí:** Festivalové údaje o programu a účinkujících vykreslovat dynamicky z `data.json` načítaného přes `fetch()`; v HTML ponechat statické texty a strukturu.
- **Důvod:** Omezit ruční duplicity dat mezi jednotlivými stránkami.
- **Dopad:** Změny dat mají být prováděny v centrálním JSON. Po sjednocení adresářů bude nutné ověřit relativní cesty a odstranit případné nadbytečné kopie souboru.

### DEC-019 – Rozsah funkčních stránek a odložených částí
- **Původ:** implementační tým (pracovní `decisions.md`)
- **Stav:** popis rozpracovaného prototypu
- **Rozhodnutí:** V této fázi zprovoznit Úvod, Program s filtrem, Můj program a Doporučovač. Zatím nedokončené samostatné sekce Účinkující, Degustace a regiony a Scény směrovat na stránku `pripravujeme.html` a označovat „BRZY“.
- **Důvod:** Upřednostnit funkční jádro prototypu a hlavní interaktivní scénáře.
- **Dopad:** Detaily interpretů a regionů zůstávají otevřené pro další milník. Nejde o doklad dokončení všech funkcí finálního webu.

### DEC-020 – Responzivní uspořádání a navigace
- **Původ:** implementační tým (pracovní `decisions.md`)
- **Stav:** implementováno dle vyjádření týmu, výsledky testů doplnit
- **Rozhodnutí:** Použít mobile-first rozložení, mobilní uspořádání obsahu pod sebe a hamburger menu pro šířky pod 1200 px. Pro velmi velké monitory tým uvádí použití CSS zoomu.
- **Důvod:** Udržet čitelnost a použitelnost na odlišných šířkách obrazovky.
- **Dopad:** Ověřit konkrétní breakpointy, chování navigace a účinek zoomu na přístupnost a rozvržení; samotné tvrzení týmu nenahrazuje výsledky testů.

### DEC-021 – Chování programu, osobního programu a doporučovače
- **Původ:** implementační tým (pracovní `decisions.md`)
- **Stav:** implementováno dle vyjádření týmu, formální testování zbývá
- **Rozhodnutí:** Umožnit filtrování programu a vyhledávání podle názvů, účinkujících i regionů; ukládat události do `localStorage` pod klíčem `mujProgram`; doporučovat kombinace na základě filtrů a existujících vazeb v `data.json` bez náhodného výběru.
- **Důvod:** Podpořit vyhledávání událostí a osobní plánování s konzistentními festivalovými daty.
- **Dopad:** V `docs/testing.md` ověřit filtry, stálost uložených událostí, odebrání položky a správnost doporučení.

### DEC-022 – Ilustrační obrázky a záložní zobrazení
- **Původ:** implementační tým (pracovní `decisions.md`)
- **Stav:** implementováno dle vyjádření týmu
- **Rozhodnutí:** Obrázky optimalizovat a u vybraných účinkujících je pojmenovat podle ID v JSON (například `artist-01.jpg`); při nedostupnosti souboru použít CSS gradient.
- **Důvod:** Udržet vazbu obrázků na datové záznamy a zachovat vzhled při jejich výpadku.
- **Dopad:** Obrázky interpretů jsou podle týmu ilustrační, ne autentické; v dokumentaci a veřejné prezentaci to musí být zřejmé. Je vhodné doložit původ a oprávnění k použití obrazových podkladů.

### DEC-023 – Odchylky od původního wireframu
- **Původ:** implementační tým (pracovní `decisions.md`)
- **Stav:** změny implementované dle vyjádření týmu
- **Rozhodnutí:** Vynechat tlačítko „Koupit vstupenky“ v hlavičce, protože prototyp neobsahuje e-shop; odstranit interpreta Kryštof, který není v `data.json`; místo ilustrační sekce Masterclass zobrazovat skutečné modelové události uvedené v JSON.
- **Důvod:** Přizpůsobit implementaci datové základně a aktuálnímu funkčnímu rozsahu.
- **Dopad:** Implementace se v těchto bodech liší od grafického mockupu. Obsahové údaje musí vycházet z JSON a výběr vstupenek se nesmí vydávat za skutečný online prodej.

### DEC-024 – Samostatný offline export pro odevzdání
- **Datum:** 03. 11. 2026
- **Původ:** koordinace odevzdání; technická úprava exportní kopie za pomoci ChatGPT
- **Stav:** export vytvořen, automatické kontroly provedeny; manuální test `file://` čeká na potvrzení
- **Rozhodnutí:** Zachovat původní vývojový `prototype/` s načítáním přes `fetch()` a vytvořit samostatný `web/` pro otevření dvojklikem bez HTTP serveru. Data exportu poskytuje `web/js/data-offline.js` (vygenerovaná kopie zdrojového `data.json`); kořenový `index.html` přesměruje na `web/index.html`.
- **Důvod:** Požadavek na odevzdání spustitelné bez instalace a bez lokálního serveru; při protokolu `file://` může `fetch()` lokálních dat selhávat.
- **Dopad:** Původní JSON zůstává zachován, exportní datový JS se musí při každé změně JSON znovu vygenerovat. Offline export používá systémové fallback fonty namísto vzdáleného Google Fonts. Připravený export není dokladem úplného manuálního ověření; `localStorage` na `file://` může mít rozdílné chování podle prohlížeče.
- **Evidence ověření:** `docs/export-testing.md`; spouštěcí postup v `README.md` a `docs/progress-02.md`.

## Rozhodnutí pro třetí milník – 13. 11. 2026

### DEC-025 – Oddělení prototypu, vývojového webu a exportu
- **Datum:** 13. 11. 2026
- **Stav:** Přijato; pracovní kopie již připravena ve `web/`
- **Rozhodnutí:** `prototype/` ponechat jako neměnný výstup 2. milníku. Aktuální vývoj od 3. milníku pokračuje v `web/`, který používá `fetch()` a spouští se přes Live Server. Offline export se bude pořizovat odděleně z aktuální verze pro odevzdání; nebude zdrojovou vývojovou složkou.
- **Důvod:** Zachovat reprodukovatelnou historickou podobu 2. milníku, čistý vývojový adresář a oddělit omezení protokolu `file://` od běžného vývoje.
- **Dopad:** Původní popis umístění offline `web/` v DEC-024 platí pouze pro tehdejší export. Ověřit relativní cesty a načítání JSON po kopírování; běžný `web/` se nespouští dvojklikem.

### DEC-026 – Vymezení rozsahu třetího milníku
- **Datum:** 13. 11. 2026
- **Stav:** Přijato pro plán práce
- **Rozhodnutí:** Ve 3. milníku upřednostnit funkční úvodní stránku, alespoň jednu obsahově odlišnou stránku, navigaci, interaktivitu, responzivitu, sémantiku, kontrolu přístupnosti a povinný `docs/progress-03.md`. Dokončení všech profilových/katalogových stránek účinkujících, degustací, regionů a scén je plánováno do review-ready fáze.
- **Důvod:** Odpovídá minimálnímu rozsahu zadání cvičení 4 a zabraňuje nedokončeným rozpracovaným částem na úkor testovatelnosti.
- **Dopad:** Je nutno ověřit existenci skutečně obsahově odlišné stránky a v dokumentaci pravdivě uvést dosud nedokončené části.

### DEC-027 – Úpravy uživatelského rozhraní pro třetí milník
- **Datum:** 13. 11. 2026
- **Stav:** Schválený návrh; implementace a nové testy dosud neprovedeny
- **Rozhodnutí:** (1) Správně zvýraznit aktivní položku hlavního menu také při přechodu na kotvu praktických/obecných informací z jiné stránky; (2) odstranit nadbytečné potvrzovací tlačítko doporučovače a ponechat reset filtrů, protože doporučení reagují na změny průběžně; (3) vizuálně odlišit přidání/odebrání koncertu či degustace do oblíbených; (4) zobrazit u „Můj program“ srdce s aktuálním počtem uložených událostí pouze tehdy, když je počet alespoň jedna.
- **Důvod:** Zpřehlednění stavu navigace, odstranění zbytečného kroku a okamžitá srozumitelná vizuální odezva.
- **Dopad:** Zachovat synchronizaci oblíbených mezi stránkami a perzistenci `localStorage`. Ověřit reakce po přidání/odebrání, přechodech a obnovení stránky; počet odvozovat ze skutečně uložených unikátních událostí.

### DEC-028 – Organizace práce a dokumentace třetího milníku
- **Datum:** 13. 11. 2026
- **Stav:** Přijato jako pracovní rozdělení
- **Rozhodnutí:** Hlavní `README.md` ponechat s původní strukturou a pouze aktualizovat skutečnosti. Operativní plán a úkoly třetího milníku soustředit do `web/README.md` místo duplicitního samostatného plánovacího souboru. Filip Talián a Vladislav Zahrabailau společně implementují a dolaďují web; Josef Kovář připravuje testovací a milníkovou dokumentaci; Daniel Bartoníček koordinuje integraci a odevzdání.
- **Důvod:** Jeden zdroj aktuálního zadání pro implementační tým, srozumitelné odpovědnosti a méně rozcházejících se dokumentů.
- **Dopad:** Vytvořit `docs/progress-03.md` se skutečným stavem implementace, použitými UX/designovými postupy, odchylkami od prototypu, testy a využitím AI. Zůstává týmové PR review dle hlavního README.

## Doplnění evidence po porovnání implementace – 17. 11. 2026

### DEC-029 – Realizace dříve schválených UX změn
- **Datum evidence:** 17. 11. 2026 (datum samotné implementace z porovnaných ZIP nelze určit)
- **Původ:** porovnání předané verze webu s verzí 2. milníku; věcně navazuje na DEC-027
- **Stav:** změny jsou přítomné ve zdrojovém kódu, nové ruční testy nebyly součástí této kontroly
- **Rozhodnutí / realizace:** Potvrzovací tlačítko „Doporučit“ bylo odstraněno a doporučovač zůstal průběžně reagující na změny výběru. Navigace dynamicky označuje aktivní stránku či kotvu praktických informací. U událostí je doplněno kontrastní zvýraznění uloženého srdíčka a navigace zobrazuje počet položek v „Můj program“ se změnou vzhledu při nenulovém počtu.
- **Důvod:** Realizace již zaznamenaných požadavků DEC-027, přehlednější navigace a viditelnější odezva na uložení.
- **Dopad:** Potřeba regresně ověřit správnost zvýraznění při scrollování a změně URL, synchronizaci srdíček a počtu oblíbených mezi stránkami a chování na mobilu. Nejde o nové koncepční rozhodnutí oproti DEC-027.

### DEC-030 – Přístupnější ovládání a sémantika webu
- **Datum evidence:** 17. 11. 2026
- **Původ:** změny zjištěné porovnáním HTML, CSS a JS ve dvou předaných ZIP
- **Stav:** implementováno v kódu, bez potvrzeného auditu přístupnosti
- **Rozhodnutí:** Doplnit odkaz pro přeskočení navigace na obsah, viditelný fokus pro klávesnici, reakci na `prefers-reduced-motion`, ovládání mobilního menu s `aria-expanded` a uzavřením klávesou Escape, významové značky `nav`/`main`/`time`, dostupnější popisky a minimální rozměry vybraných ovládacích prvků 44 px. Neaktivní sociální profily ponechat jako označené ikony bez nefunkčních odkazů.
- **Důvod:** Zlepšit orientaci, klávesnicové ovládání a srozumitelnost pro asistivní technologie a odstranit falešné prokliky.
- **Dopad:** Vyžaduje ověření v prohlížeči, na mobilních šířkách a při ovládání klávesnicí; úpravy samotné neprokazují plný soulad s WCAG 2.0 AA.

### DEC-031 – Směrování dosud nedokončených sekcí na konkrétní kotvy
- **Datum evidence:** 17. 11. 2026
- **Původ:** porovnání odkazů v HTML stránkách předané implementace
- **Stav:** implementováno v kódu, bez samostatných ručních testů
- **Rozhodnutí:** Odkazy na dosud rozpracované sekce „Účinkující“, „Degustace a regiony“ a „Scény“ nadále vedou na společnou stránku `pripravujeme.html`, ale nově na příslušné kotvy `#ucinkujici`, `#degustace` a `#sceny`.
- **Důvod:** Zachovat informaci o nedokončených sekcích a současně návštěvníkovi ukázat, kterou sekci hledal.
- **Dopad:** Jde o zpřesnění původního řešení DEC-019, nikoli o dokončení samostatných obsahových stránek.

### DEC-032 – Zachování nastavení filtrů programu a doporučovače
- **Datum:** 17. 11. 2026
- **Stav:** Implementováno ve zdrojových souborech; funkční testování v prohlížeči zatím neprovedeno
- **Rozhodnutí:** Ukládat zvolené hodnoty filtrů do `localStorage`, odděleně pro program (`gurmanfest-filtr-program`) a doporučovač (`gurmanfest-filtr-doporucovac`). V programu uchovávat den, scénu, typ, žánr a vyhledávaný text; v doporučovači náladu, žánr, nápoj a cílovou skupinu. Po načtení stránky hodnoty obnovit, při změně automaticky uložit a při resetu uložit výchozí nastavení.
- **Důvod:** Uživatel při přechodu mezi stránkami ani po obnovení stránky nemusí znovu nastavovat výběr. Oddělené klíče zabraňují vzájemnému přepisování filtrů.
- **Dopad:** Úpravy pouze v `web/js/program.js` a `web/js/doporucovac.js`, bez zásahu do `prototype/` a ukládání oblíbených událostí. Parametr `hledat` v URL programu přepisuje uložený vyhledávací text. Neplatné uložené volby se ignorují; při nedostupném úložišti zůstává filtrování funkční. Funkční testy provede člen týmu samostatně.

### DEC-033 – Zjednodušení filtrů programu a sjednocení žánrů
- **Datum:** 29. 11. 2026
- **Stav:** Implementováno; ručně ověřeno v TEST-009
- **Rozhodnutí:** Z filtru programu odstranit položku „Typ“, jejíž význam v aktuálních datech odpovídá scéně. Zavést šest obecnějších hudebních kategorií společných s doporučovačem prostřednictvím `web/js/zanry.js`. Originální žánry v `data.json` zachovat. Dostupné možnosti filtru přizpůsobovat již vybranému dni a scéně a nepoužitelné kombinace nenabízet.
- **Důvod:** Omezit duplicity, nepřehledný počet žánrů a výběry vedoucí k prázdným výsledkům.
- **Dopad:** Změny `web/program.html`, `web/js/program.js`, nový `web/js/zanry.js` a navázané úpravy doporučovače. Neexistující textový dotaz může vrátit nulový počet událostí; jde o očekávané chování.

### DEC-034 – Doporučovač s váženou nejbližší shodou
- **Datum:** 29. 11. 2026
- **Stav:** Implementováno; ručně ověřeno v TEST-010
- **Rozhodnutí:** Doporučovač využívá stejných šest žánrových kategorií jako program a čtyři obecnější nálady. Při chybějící úplné shodě vyhodnotí připravené tipy pomocí bodového pořadí podle vybraných preferencí (žánr 40, nálada 30, nápoj 20, cílová skupina 10) a nabídne až tři nejbližší výsledky; přepočet probíhá při změně výběru bez odesílacího tlačítka.
- **Důvod:** I neobvyklé kombinace mají vést k použitelnému doporučení místo prázdné obrazovky.
- **Dopad:** Změny `web/js/doporucovac.js`, `web/doporucovac.html` a společné mapování v `web/js/zanry.js`. Doporučovač musí uživateli odlišit úplnou shodu od přibližné; existující festivalové události a data se nevymýšlejí. Zachováno ukládání uživatelských voleb z DEC-032.

### DEC-035 – Redesign karet jako samostatná práce týmu
- **Datum:** 29. 11. 2026
- **Stav:** Zadáno k návrhu; dosud neimplementováno
- **Rozhodnutí:** Vzhled karet koncertů a degustací ponechat ke zpracování dalším členům týmu. Omezit generické vizuální prvky a odlišit hudební a degustační události, ale zachovat čitelnost, responzivitu, údaje a ovládání oblíbených.
- **Důvod:** Reakce na zpětnou vazbu vyučujícího a snaha o osobitější festivalové rozhraní.
- **Dopad:** Návrh a implementace proběhnou odděleně od již dokončených filtrů; změna není součástí TEST-009 ani TEST-010. Příprava samotného 4. milníku bude následovat až po těchto úpravách.

## Rozhodnutí pro čtvrtý milník – 29. 11. 2026

### DEC-036 – Rozsah review-ready verze a společná odpovědnost týmu
- **Datum:** 29. 11. 2026
- **Stav:** Přijato pro plán práce; implementace čeká na realizaci
- **Rozhodnutí:** Dokončit tři obsahové stránky: Účinkující, Degustace a regiony (společná stránka) a Scény. Všichni čtyři členové společně odpovídají za realizaci, integraci, testování, dokumentaci a odevzdání. Dílčí rozdělení a pořadí práce si tým stanoví sám; žádná stránka není předem přiřazena jednotlivci.
- **Důvod:** Splnit požadavky cvičení 5 a umožnit nezávislé hodnocení jiným týmem.
- **Dopad:** Hlavní `README.md` obsahuje harmonogram a checklist; podrobné zadání je v `web/README.md`. Plán navazuje na DEC-026 a pro tento milník mění organizaci práce oproti DEC-028. Redesign karet dle DEC-035 zůstává samostatnou týmovou prací; jeho dokončení zatím není potvrzeno.

### DEC-037 – Jednotný vzhled obsahových stránek a obrazové podklady
- **Datum:** 29. 11. 2026
- **Stav:** Návrh připraven; implementace a doplnění obrázků čekají na realizaci
- **Rozhodnutí:** Navázat na existující homepage, společné CSS, typografii, navigaci a styl dlaždic. Připravit šest orientačních mockupů (desktop 1440 px a mobil 390 px pro každou stránku) v `docs/design/`. Doplnit reprezentativní obrázky všech 60 účinkujících, 10 regionů, 30 degustací a 2 scén; u opakovaného párování lze obrazový podklad sdílet. Evidovat původ a licence, AI ilustrace nevydávat za autentické fotografie.
- **Důvod:** Jednotný vizuální jazyk, omezení duplicit a srozumitelná předloha pro tým.
- **Dopad:** Mockupy používají vzorek dat, dostupné obrázky, náhradní obrazové plochy a fallback fonty; nejsou funkční implementací. Tým může návrh přizpůsobit v souladu se specifikací a DEC-035.

### DEC-038 – Datové vazby, navigace a ověření review-ready verze
- **Datum:** 29. 11. 2026
- **Stav:** Přijato jako požadavek; funkční ověření nových stránek dosud neprovedeno
- **Rozhodnutí:** Načítat obsah z existujícího JSON pomocí sdílených funkcí, zachovat shodu obou kopií dat a rozlišovat události podle ID. Zajistit vyhledávání účinkujících, dostupnost detailů interpretů, regionů a degustací, obousměrné propojení s programem a relevantní odkazy z doporučovače. Aktualizovat navigaci a odstranit odkazy na rozpracované sekce až po jejich dokončení.
- **Důvod:** Naplnit uživatelské scénáře specifikace a předejít nefunkčním odkazům a duplicitám.
- **Dopad:** Ověřit podporu parametrů URL a kotev, všechny čtyři scénáře, mobilní i desktopové zobrazení, přístupnost a regresní chování filtrů, oblíbených a localStorage. Nová ID testů přidělit až po kontrole `docs/testing.md`. Skutečné výsledky a známé nedostatky zaznamenat do `docs/progress-04.md`; pro cross review předat `web/` s `project-specification.md`. Offline export aktualizovat a ověřit, pokud je požadován.

## Doplnění evidence implementace a PR review – 1. 12. 2026

### DEC-039 – Dokončení obsahových stránek a propojení katalogů
- **Datum evidence:** 1. 12. 2026
- **Původ:** Commity `1b21fd4` a `8cdb46d` (Polearp); návaznost na DEC-036 až DEC-038.
- **Stav:** Implementováno; interní ověření TEST-011–016 dokončeno, merge nepotvrzen.
- **Rozhodnutí / realizace:** Nahradit rozpracované sekce samostatnými stránkami `ucinkujici.html`, `degustace.html` a `sceny.html`. Obsah generovat z JSON pomocí společných funkcí; nabídnout hledání podle jména, filtry účinkujících podle žánru a dne, filtry degustací podle regionu a dne, detaily účinkujících a regionů a odkazy mezi programem a katalogy. Scény zobrazují údaje a odkaz na příslušný filtrovaný program.
- **Důvod:** Umožnit přístup k festivalovému obsahu z více vstupních bodů a realizovat plán čtvrtého milníku.
- **Dopad:** Aktualizace navigace, karet a sdílených funkcí. Ověřit všechny datové vazby, odkazy, detaily a oblíbené události.

### DEC-040 – Sjednocení perzistence filtrů a obsluhy kotev
- **Datum evidence:** 1. 12. 2026
- **Původ:** Týmové PR review a commit `8cdb46d`.
- **Stav:** Implementováno; ověřeno v TEST-016, krocích 6–8.
- **Rozhodnutí:** Uchovávat hledaný text, žánr a den účinkujících pod klíčem `gurmanfest-filtr-ucinkujici` a region a den degustací pod `gurmanfest-filtr-degustace`. Parametry URL mají při příchodu přednost před uloženým výběrem. Pro detaily účinkujících a regionů použít společnou obsluhu kotev, která nejdříve aktualizuje obsah a následně provede posun na cíl; reagovat i na historii prohlížeče.
- **Důvod:** Reakce na připomínky k chybějícímu ukládání filtrů a občas nefunkčním kotvám; sjednocení s dřívějším řešením DEC-032.
- **Dopad:** Ověřit F5, reset, přechody mezi stránkami, přímé odkazy a tlačítka Zpět/Vpřed. Ojedinělé zaseknutí mobilního zoomu nebylo potvrzeno jako chyba webu.

### DEC-041 – Ilustrační obrazové podklady a transparentní popisky
- **Datum evidence:** 1. 12. 2026
- **Stav:** Obrazové soubory a upravené popisky jsou v předané verzi; původ a licence jednotlivých podkladů zatím nepotvrzeny.
- **Rozhodnutí / realizace:** Používat obrazové podklady přiřazené podle normalizovaného názvu karty, při chybějícím obrázku ponechat barevné pozadí. V katalogu účinkujících jasně uvést, že nejde o autentické fotografie uvedených interpretů. V PR review bylo požadováno omezení duplicit a odstranění zavádějících popisků.
- **Důvod:** Vizuální rozlišení položek a transparentnost fiktivního projektu; návaznost na DEC-037.
- **Dopad:** Autor podkladů musí doložit jejich původ, případné využití AI a licenční podmínky; samotná existence souborů není dokladem jejich původu.

### DEC-042 – Odstranění stránkování katalogu účinkujících
- **Datum:** 1. 12. 2026
- **Stav:** Implementováno; ověřeno izolovaným JS testem a TEST-011 a TEST-016, krokem 6.
- **Rozhodnutí:** Zobrazit všechny výsledky odpovídající filtrům v jednom seznamu namísto šesti položek na stránku. Odstranit navigaci stránkování, její CSS a stav čísla stránky z localStorage; starý údaj při obnově ignorovat. Zachovat řazení, vyhledávání, filtry, počet výsledků a detaily. Obrázkům v katalogu přidat `loading="lazy"` prostřednictvím volitelného parametru společné funkce `fotka()`.
- **Důvod:** Sjednotit chování katalogu s ostatními stránkami a omezit zbytečné klikání; vyhledávání a filtry již umožňují zúžit výsledky.
- **Dopad:** Změny v `web/ucinkujici.html`, `web/js/ucinkujici.js`, `web/js/script.js` a `web/css/style.css`. Ověřit mobilní rozložení, výkon, detaily a zachování filtrů v prohlížeči. Datový soubor ani prototyp se nemění.

### DEC-043 – Sjednocení typografie karet degustací
- **Datum:** 1. 12. 2026
- **Stav:** Implementováno a ověřeno v TEST-016, kroku 9.
- **Rozhodnutí:** Zachovat Playfair Display na fotografii a použít Source Sans 3 s tučným řezem pro název degustace v textové části karty.
- **Důvod:** Sjednocení vizuální hierarchie se sekcí regionů a lepší čitelnost.
- **Dopad:** Pouze cílená úprava CSS karet degustací; ostatní nadpisy a funkce beze změny.

### DEC-044 – Programové karty ve stylu festivalové vstupenky
- **Datum:** 1. 12. 2026
- **Stav:** Implementováno a ověřeno v TEST-016, krocích 1–5, po opravě DEC-046.
- **Rozhodnutí:** Použít společný vzhled vstupenky pro programové karty: vínový časový ústřižek koncertů, zlatý ústřižek degustací, perforaci a skutečně průhledné kruhové výkusy nahoře a dole na rozhraní. Obsah zarovnat vlevo, zachovat typografii, oválná tlačítka a všechny údaje i odkazy. Na úzkém mobilu zmenšit šířku ústřižku.
- **Důvod:** Nahradit generický vzhled karet tematickým vizuálem odpovídajícím festivalu; tým vybral motiv vstupenky z variant návrhu.
- **Dopad:** Společné CSS a změna pořadí data a času v `htmlAkce()`; Program, Můj program, doporučovač a detaily účinkujících a regionů používají stejnou komponentu. Logika filtrů, localStorage a tlačítek se nemění. Ověřit zalamování, výkusy, kontrast, fokus a funkce na mobilu a desktopu.

### DEC-045 – Upřesnění názvu společné žánrové kategorie (UX-007)
- **Datum:** 1. 12. 2026
- **Stav:** Implementováno a ověřeno v TEST-016, kroku 10.
- **Rozhodnutí:** Přejmenovat „Jazz, soul a blues“ na „Jazz, soul, blues a R&B“ ve společném modulu `web/js/zanry.js`.
- **Důvod:** TEST-011 odhalil matoucí název kategorie zahrnující také R&B.
- **Dopad:** Program, Účinkující a Doporučovač přebírají stejný název. ID `jazz`, mapování, data a uložené preference se nemění.

### DEC-046 – Oprava ohraničení festivalových vstupenek (UX-008)
- **Datum:** 1. 12. 2026
- **Stav:** Implementováno a ověřeno v TEST-016, krocích 3 a 4.
- **Rozhodnutí:** Upravit CSS maskování výkusů v `web/css/style.css` tak, aby obě masky pokrývaly celou kartu.
- **Důvod:** V doporučovači chyběl spodní okraj u koncertů Sofian Medjmedj a Sto zvířat; pravděpodobnou příčinou bylo maskování při určitých rozměrech.
- **Dopad:** Zachování průhledných výkusů, perforace a funkcionality bez zásahu do JavaScriptu. Tester potvrdil opravu i responzivitu.

### DEC-047 – Sjednocení navigace z programových vstupenek (UX-009)
- **Datum:** 1. 12. 2026
- **Stav:** Implementováno a ověřeno (TEST-017, 4/4 OK).
- **Rozhodnutí:** Pro koncert s jedním interpretem vytvořit odkaz z nadpisu na jeho detail. Zachovat odkazy degustací a doplňující informace. Cílovou scénu po načtení nebo změně hashe dočasně zvýraznit a zohlednit odsazení od navigace.
- **Důvod:** Nekonzistentní klikatelnost nadpisů a nejednoznačný cíl při omezeném posunu u konce stránky.
- **Dopad:** Společná komponenta `htmlAkce()`, `sceny.js` a CSS; data, filtry a oblíbené beze změny. U případné budoucí akce s více interprety zůstane nadpis textem a jednotlivé odkazy v popisu.

### DEC-048 – Sjednocení ovládání a přesné navigace po interním auditu (UX-010)
- **Datum:** 2. 12. 2026
- **Stav:** Implementováno a ověřeno (TEST-018, 5/5 OK).
- **Rozhodnutí:** Aktualizovat `aria-pressed` nezávisle na textu srdíčka; použít stejnou oválnou komponentu i v Mém programu, po odebrání obnovit seznam a zachovat dostupný fokus. Při změně `mujProgram` v jiné kartě obnovit seznam. Z konkrétní degustace odkazovat na Program parametrem `akce` s jednoznačným ID; režim je viditelně označen, lze jej zrušit změnou filtru nebo resetem. Na úvodu propojit nadpisy a názvy scén a hudebního doprovodu s detaily.
- **Důvod:** Přístupnost, konzistence a odolnost vůči opakovaným názvům či změnám dat.
- **Dopad:** Zachované klíče úložiště, obsah a vzhled vstupenek. Synchronizace mezi kartami předpokládá společný HTTP origin a dostupné localStorage. Ruční kontrolu navigace a ovládání potvrdil koordinátor.

<a id="dec-049"></a>

### DEC-049 – Vyhodnocení [přijatého cross-review](../review/received-review.md)
- **Datum:** 28. 12. 2026
- **Stav:** Všechny tři připomínky zapracovány a ověřeny v [TEST-019](testing.md#test-019).
- **Rozhodnutí:** Zvýraznit detaily, doplnit fotografie a upravit texty párování.
- **Důvod:** Druhý tým při průchodu webem zaznamenal tři nedostatky uvedené v tabulce.
- **Dopad:** Změny se týkají účinkujících, regionů a doporučovače.

| Nález | Rozhodnutí a důvod |
|---|---|
| UX-011 · Významný · Změna detailu snadno unikne pozornosti | Zachovat přesun na nadpis a posun stránky. Název zvýraznit vínovou barvou a při otevření na 1,5 s zvýraznit obrys karty. Při omezení pohybu se animace nespustí. |
| UX-012 · Drobný · Chybějící fotografie | Vedle názvu zobrazit stejnou fotografii jako v seznamu. Menší formát ponechá prostor termínům. Při chybě načtení zůstane název i obsah dostupný. |
| UX-013 · Drobný · Jižní Morava | V obou kopiích dat vysvětlit párování vína a sýra bez poznámky o farmě. V detailu i doporučovači připojit odrůdu jen tehdy, když ji název neobsahuje. Týká se i vín Bourgogne Pinot Noir, Gewürztraminer Alsace a La Mancha Tempranillo. |

### DEC-050 – Okamžité otevření detailu účinkujícího (UX-014)
- **Datum:** 28. 12. 2026
- **Stav:** Implementováno a ověřeno v [TEST-019](testing.md#test-019).
- **Rozhodnutí:** Po vykreslení přesunout fokus na nadpis bez posunu a zarovnat sekci pomocí `scrollIntoView({ block: 'start', behavior: 'instant' })`.
- **Důvod:** Koordinátor zaznamenal nedokončený posun při výběru interpreta na mobilu a později i na desktopu. Přesná příčina nebyla prokázána.
- **Dopad:** Původní opravu pro mobil jsme rozšířili na všechny šířky. Odsazení pod navigací určuje CSS. Rámeček se krátce zvýrazní při povolených animacích. Na DEC-049 a UX-011 navazuje také DEC-052.

### DEC-051 – Návrat na detail přes Zpět a Vpřed (UX-015)
- **Datum:** 28. 12. 2026
- **Stav:** Implementováno a ověřeno v [TEST-019](testing.md#test-019).
- **Rozhodnutí:** Po události `popstate` znovu vykreslit detail. V následujícím `requestAnimationFrame` přesunout fokus na nadpis a zarovnat detail pod navigaci.
- **Důvod:** Při návratu historií se obnovil správný obsah, ale nadpis zůstal mimo viditelnou část stránky.
- **Dopad:** Úprava platí pro účinkující i regiony. Pokud už nadpis na stránce není nebo je sekce skrytá, posun se přeskočí. Návrat do seznamu tak neotevře zavřený detail.

### DEC-052 – Jednotné přesuny a zvýraznění cíle
- **Datum:** 28. 12. 2026
- **Stav:** Ověřeno v závěrečném retestu TEST-019.
- **Rozhodnutí:** Sjednotit okamžité přesuny v rámci stránky a vínové zvýraznění detailů a scén na 1,5 sekundy.
- **Důvod:** Po výběru vzdálené položky má návštěvník hned vidět, kam se dostal.
- **Dopad:** Rozšíření DEC-049 a DEC-050 na regiony a scény. Při omezení pohybu se rámeček neanimuje. Karty při najetí myší mění obrys a zůstávají na místě.

### DEC-053 – Samostatná stránka výsledků vyhledávání
- **Datum:** 28. 12. 2026
- **Stav:** Nahrazeno rozhodnutím DEC-055.
- **Rozhodnutí:** Přidat formulář na úvod a odkaz do patičky všech stránek. Formulář odesílal dotaz metodou GET na `vysledky.html?q=…`.
- **Důvod:** Finální zadání požaduje vyhledávací pole a stránku výsledků.
- **Dopad:** Výsledky využívaly stávající karty programu a srdíčka. Hledání tolerovalo vynechanou diakritiku a zachovalo uložené filtry. Stránka měla značku `noindex`, aby vyhledávače neindexovaly různé varianty dotazu. Ostatní úpravy z návrhu auditu nebyly převzaty.

### DEC-054 – Hledání při psaní
- **Datum:** 28. 12. 2026
- **Stav:** Nahrazeno rozhodnutím DEC-055.
- **Rozhodnutí:** Zobrazovat shody už při psaní stejně jako u filtrů programu.
- **Důvod:** Návštěvník tak viděl výsledky bez potvrzení každé změny dotazu.
- **Dopad:** Na úvodu se zobrazily nejvýše čtyři akce. Enter nebo tlačítko otevřely všechny výsledky. Parametr `q` se měnil přes `replaceState` bez ukládání každého znaku do historie.

### DEC-055 – Zachování vyhledávání v Programu a Účinkujících
- **Datum:** 28. 12. 2026
- **Stav:** Platné. Nahrazuje DEC-053 a DEC-054.
- **Rozhodnutí:** Po prvním kroku TEST-020 odstranit pole na úvodu, odkazy v patičkách a samostatnou stránku výsledků.
- **Důvod:** Stávající stránky už zobrazují shody přímo pod filtry.
- **Dopad:** Odkazy z detailů vedou do filtrovaného programu. Přijetí této podoby stránky s výsledky závisí na posouzení vyučujícího. Rozšířená závěrečná dokumentace zůstává zachována.

### DEC-056 – Sémantika karet regionů
- **Datum:** 28. 12. 2026
- **Stav:** Ověřeno v [TEST-021](testing.md#test-021) u všech deseti karet.
- **Rozhodnutí:** Nahradit obal nadpisu v šabloně regionů prvkem `div`.
- **Důvod:** Nadpis `h3` nemůže být potomkem prvku `span`.
- **Dopad:** Třída `tile-text`, nadpis i odkazy zůstaly zachované.

## Pravidla další evidence

Při významné změně konceptu, datového modelu, navigace nebo funkce pokračovat dalším volným ID (aktuálně od `DEC-057`). Původní rozhodnutí nemažte: při jeho nahrazení změňte stav na **Nahrazeno** a uveďte ID nového rozhodnutí.

**Související soubory:** `project-specification.md`, `data.json`, `README.md`.

---

### Týmový dodatek

**Technologický stack:** HTML, CSS, JavaScript, JSON.  
**Motivační stack:** Pilsner Urquell.  
**Definition of Done:** Funkční web, hotová dokumentace a všichni v hospodě.
