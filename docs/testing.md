# Gurmánfest – protokol testování

Aktuální záznam je [TEST-021](#test-021). Starší záznamy uvádějí výsledky platné pro jednotlivé verze.

## Výchozí testování prototypu (milník 2)

**Projekt:** Gurmánfest – Web Design 2026/2027  
**Datum evidence:** 1. 11. 2026  
**Testovaná část:** funkční web v `prototype/`  
**Typ testování:** manuální průchod dvěma uživatelskými scénáři  
**Provedení:** koordinátor projektu, průběžné zaznamenání skutečných výsledků a konzultace postupu s ChatGPT (OpenAI)  
**Podklady:** pozorování při ovládání prototypu a snímky obrazovky doporučovače

## 1. Cíl a rozsah

Ověřit, zda návštěvník dokáže:

1. vyhledat programovou událost, sestavit osobní program a následně jej upravovat;
2. získat gastronomicko-hudební doporučení podle preferencí a přenést zvolené události do osobního programu.

Testování se zaměřilo na filtrování a vyhledávání programu, práci s uloženými událostmi, zachování stavu po obnovení stránky, změny preferencí doporučovače a návaznost doporučení na program. Po přesunu implementace do `prototype/` bylo samostatně pozorováno, že se načítají obrázky a doporučovač funguje.

**Metoda:** Kroky vykonal uživatel ručně ve webovém prohlížeči. Výsledky uváděné jako „OK“ vycházejí z jeho potvrzení, nikoli z automatizovaných testů nebo nezávislého auditu zdrojového kódu. Přesná verze prohlížeče, operační systém a způsob spuštění nebyly v záznamu výslovně potvrzeny.

## 2. Souhrn výsledků

| ID | Scénář | Výsledek | Poznámka |
|---|---|---|---|
| TEST-001 | Sestavení a správa osobního festivalového programu | **8/8 kroků OK** | Zjištěn UX-001 |
| TEST-002 | Doporučovač „Co si dát k poslechu?“ | **6/6 kroků OK** | Zjištěn UX-002 |
| **Celkem** | **2 uživatelské scénáře** | **14/14 kroků OK** | **2 neblokující UX poznatky** |

V provedených krocích nebyla nahlášena funkční chyba bránící dokončení scénáře. Výsledek nelze vykládat jako úplné otestování webu, všech jeho dat ani splnění přístupnostních kritérií.

## 3. TEST-001 – Sestavení osobního festivalového programu

**Cíl:** Najít koncert a degustaci, uložit je, ověřit trvalost uložení, zabránit duplicitám a umožnit odebrání událostí.  
**Výchozí stav:** Osobní program vyprázdněný před zahájením testu.  
**Výsledek:** **Úspěšný – 8/8 kroků.**

| Krok | Akce / testovaná funkce | Skutečně pozorovaný výsledek | Stav |
|---|---|---|---|
| 1 | Filtrovat Program na pátek 16. 7. 2027 | Zobrazen správný páteční program. | OK |
| 2 | Vyhledat interpreta Jelen | Nalezena správná událost a odpovídající datum, čas a scéna. Hledání fungovalo i pro `JELEN` a `jELEN`. | OK |
| 3 | Uložit koncert Jelen pomocí srdíčka | Srdíčko změnilo stav a koncert se objevil v „Můj program“. | OK |
| 4 | Vyhledat Burgundsko a přidat degustaci | Nalezena degustace; v osobním programu byly koncert Jelen i degustace Burgundsko. Při návratu do Programu se resetoval filtr (viz UX-001). | OK |
| 5 | Obnovit stránku (F5), zavřít a znovu otevřít web | Obě uložené události zůstaly dostupné. | OK |
| 6 | Odebrat koncert Jelen | Jelen zmizel, degustace Burgundsko zůstala; stav přetrval po F5. | OK |
| 7 | Opakovaně přepnout srdíčko Jelena | Přepínání mezi uložením a odebráním fungovalo; v osobním programu byly právě dvě různé události bez duplicit i po F5. | OK |
| 8 | Odebrat obě události a zkontrolovat prázdný stav | Program byl prázdný, zobrazila se informační zpráva, po F5 zůstal prázdný a srdíčka v Programu byla neaktivní. | OK |

**Závěr TEST-001:** Návštěvník v testovaném postupu dokázal vybrat, uložit, zachovat a odebrat koncert i degustaci. Práce s osobním programem byla funkční také po obnovení stránky a opětovném otevření webu ve stejném prostředí.

## 4. TEST-002 – Doporučovač „Co si dát k poslechu?“

**Cíl:** Ověřit použitelnost formuláře, filtrování doporučení, správnost vybraných vazeb na program a synchronizaci s osobním programem.  
**Výsledek:** **Úspěšný – 6/6 kroků.**

| Krok | Akce / testovaná funkce | Skutečně pozorovaný výsledek | Stav |
|---|---|---|---|
| 1 | Otevřít doporučovač a ovládat jeho nabídky | Všechny nabídky se zobrazily a bylo možné s nimi pracovat. | OK |
| 2 | Zadat preference a spustit doporučení | Doporučení se zobrazila. Následný snímek obrazovky doložil kombinaci „Klid a pohoda / pop / Nezáleží / Nezáleží“ se **7 tipy**. | OK |
| 3 | Porovnat vybrané doporučené události s Programem | Potvrzena shoda čtyř událostí: degustace Údolí Loiry ve 12:00, koncert Ben Cristovao v 18:00, degustace Toskánsko ve 14:00 a koncert Mirai v 17:00 (pátek 16. 7. 2027). | OK |
| 4 | Resetovat formulář a změnit preference | Reset fungoval; při dvou dalších kombinacích se zobrazil **1 tip** a **0 tipů**. Prázdný výsledek byl srozumitelně oznámen. Po návratu na stránku se volby resetují (viz UX-002). | OK |
| 5 | Z doporučovače uložit degustaci Údolí Loiry 12:00 a koncert Bena Cristovaa 18:00 | Do „Můj program“ se uložily správné dvě události a přetrvaly po F5. Nezaměnily se s druhou degustací Údolí Loiry v 21:00. | OK |
| 6 | Zkontrolovat uložený stav v doporučovači a odebrat koncert | Srdíčka odpovídala uloženému stavu. Ben Cristovao byl odebrán, degustace Údolí Loiry zůstala a změna přetrvala po F5. | OK |

### 4.1 Konkrétní ověřené doporučené vazby

**Testovaná volba:** nálada „Klid a pohoda“, žánr „pop“, nápoj „Nezáleží“, cílová skupina „Nezáleží“. Rozhraní vrátilo **7 tipů**; detailně byly vůči Programu ověřeny následující dvě kombinace:

| Doporučení | Regionální párování | Degustace | Následný koncert | Ověření |
|---|---|---|---|---|
| Jazz Loiry a večerní R&B | Údolí Loiry: Sancerre blanc + Crottin de Chavignol | Údolí Loiry, pá 16. 7., **12:00–12:45**, Dan Bárta | Ben Cristovao, pá 16. 7., **18:00–18:45** | Události a časy odpovídají Programu. |
| Toskánsko s akustikou a popem | Toskánsko: Chianti Classico + Pecorino Toscano | Toskánsko, pá 16. 7., **14:00–14:45**, Iva Bittová | Mirai, pá 16. 7., **17:00–17:45** | Události a časy odpovídají Programu. |

**Doplňující test kombinací:**

- „Chci se bavit / folk / Bílé víno / Dospělí návštěvníci“ → **1 tip**, „Moravský pátek a pop“ (Jižní Morava, degustace 15:00; Mirai, koncert 17:00).
- „Chci se bavit / folk / Bílé víno / Starší publikum“ → **0 tipů**, zobrazeno sdělení: „Nic jsme nenašli. Zkus vybrat méně věcí, třeba jen náladu.“

Tyto dvě kombinace dokládají reakci rozhraní na změnu jedné preference. Neprokazují vyčerpávající správnost všech kombinací v `data.json`.

### 4.2 Poznámka k opakovanému názvu regionu

Při vyhledávání **Údolí Loiry** v Programu byly nalezeny **dvě různé degustace**, jedna se začátkem **12:00**, druhá **21:00**. Samotná shoda názvu regionu není důkazem duplicitního datového záznamu. Test kroku 5 potvrdil, že doporučovač ukládá správnou konkrétní událost ve 12:00; nedošlo k záměně za večerní položku.

**Závěr TEST-002:** V provedených krocích doporučovač reagoval na preference, zobrazoval relevantní tipy nebo informační hlášení o nulovém výsledku a umožnil správné uložení i odebrání konkrétních programových položek.

## 5. Zjištěné nedostatky a UX poznatky

| ID | Oblast | Pozorování | Závažnost | Doporučení |
|---|---|---|---|---|
| UX-001 | Program | Po opuštění stránky „Program“ a návratu z „Můj program“ se zvolené filtry a hledání vrátí do výchozího stavu. | Nízká; neblokuje scénář | Zvážit uchovávání filtrů při navigaci, např. v parametrech URL nebo `sessionStorage`; ověřit očekávané chování. |
| UX-002 | Doporučovač | Po opuštění stránky doporučovače a návratu se nastavené preference resetují. Tlačítko „Zrušit výběr“ přitom funguje správně. | Nízká; neblokuje scénář | Zvážit uchovávání preferencí a posledního výsledku při návratu; odlišit záměrný reset tlačítkem od nové návštěvy stránky. |

**Status:** Oba poznatky jsou doporučení pro další iteraci, nikoli chyby znemožňující dokončení testovaných scénářů.

## 6. Omezení testování a další kontrola

- Testování provedl jeden člen projektu; neproběhl samostatný test s externími uživateli.
- Nebyly doloženy automatizované testy ani úplná kontrola všech doporučení, všech 60 programových položek nebo všech kombinací filtrů.
- Nebyla v rámci těchto scénářů provedena kompletní kontrola WCAG 2.0 AA, ovládání klávesnicí, kontrastu, sémantiky HTML, SEO ani všech šířek obrazovek.
- Není tímto protokolem potvrzeno, že web funguje při přímém otevření přes `file://` bez HTTP serveru. Pro odevzdání je vhodné ověřit konkrétní způsob spuštění uvedený v `prototype/README.md`.
- Způsob uchování osobního programu byl ověřen z hlediska chování rozhraní; přímá kontrola obsahu `localStorage` ve vývojářských nástrojích nebyla součástí protokolu.

## 7. Celkové vyhodnocení

Dva plánované průchody funkčním prototypem Gurmánfestu byly **úspěšně dokončeny (14/14 kroků)**. Testy podložily základní použitelnost programu, osobního programu a doporučovače a jejich vzájemné propojení. Dva zjištěné UX poznatky nebránily dokončení scénářů.

**Doporučený další postup:** doplnit tento protokol do repozitáře jako `docs/testing.md`, použít stručné výsledky v `progress-02.md` a před odevzdáním samostatně ověřit požadovaný způsob spuštění prototypu a základní responzivitu/přístupnost.

## 8. Evidence využití AI při testování

ChatGPT (OpenAI) byl použit k návrhu struktury dvou scénářů, postupnému předkládání testovacích kroků, formulaci očekávaných výsledků a redakčnímu sestavení tohoto protokolu. **Vlastní interakce s webem a potvrzení skutečných výsledků provedl uživatel.** AI sama web nespouštěla a výsledky funkčních kroků nezávisle neověřovala.

Pro úplnost evidence lze tento krok doplnit také jako nový záznam do `docs/ai-usage.md`.

## 9. Testování 3. milníku – Implementace `web/` a UX úpravy (průběžný protokol)

### 9.1 Prostředí a metoda ověření
**Testovaná verze:** Složka `web/` spuštěná přes lokální HTTP server (VS Code Live Server, `http://127.0.0.1:5500/web/index.html`).
**Metoda:** Kombinace diagnostického auditního skriptu spuštěného v konzoli DevTools (`F12`), emulace mobilních šířek (`Ctrl + Shift + M`) a manuálního průchodu scénáři (myš i klávesnice).
**Tester:** Josef.

### 9.2 Přehled testovacích případů (17. 11. 2026)

**Testování provedl Josef (Pepa)** ve vývojové verzi přes Live Server. Výsledky níže vycházejí z jeho evidence; závěrečnou kontrolu provede koordinátor projektu.

| ID | Oblast | Ověřované chování | Výsledek |
| :--- | :--- | :--- | :--- |
| **TEST-003** | Navigace a kotva `#info` (`UX-003`) | Přechod na `index.html#info`, správné zvýraznění *Praktické info* místo *Úvodu*, historie prohlížeče. | **OK** (Josef) |
| **TEST-004** | Automatický doporučovač (`UX-004`) | Automatické přepočítávání při změně filtrů, reset, informace při nulovém počtu výsledků. | **OK** (Josef) |
| **TEST-005** | Oblíbené a počítadlo (`UX-005`, `UX-006`) | Ukládání/odebírání z různých stránek, stav srdíčka, `aria-pressed`, počítadlo a jeho skrytí při nule. | **OK** (Josef) |
| **TEST-006** | Perzistence a odolnost úložiště | Zachování osobního programu a počítadla po `F5`, prevence duplicit, bezpečné načtení neplatného záznamu `mujProgram`. | **OK** (Josef) |
| **TEST-007** | Responzivita, přístupnost, datová integrita | Šířky `320`, `375`, `390`, `768`, `931`, `1024 px`; mobilní menu, klávesnice, fokus, přístupné popisky, 60 programových položek. | **OK** (Josef) |
| **TEST-008** | Regrese druhého milníku | Filtry programu, vyhledávání, doporučovač, ukládání a odebírání akcí v osobním programu. | **OK** (Josef) |

### 9.3 Původní výstup diagnostického auditu (doložený Josefem)

```text
=== AUDIT ===
1. Vodorovné přetékání (931px): OK
2. Tlačítka bez popisku: OK (0)
   Srdíčka s aria-pressed: nalezeno 4
3. Načtení data.json: OK (položek: 60)
4. Odolnost při poškozeném localStorage: OK (původní záznam)
```

**Upřesnění:** Kontrola zdrojového kódu později odhalila, že původní implementace `nactiMujProgram()` volala `JSON.parse()` bez ošetření výjimky. Původní výsledek auditu proto nebyl pro tento dílčí bod dostatečným důkazem. Implementace byla opravena; viz následující oddíl.

### 9.4 Následná technická oprava

- `web/js/script.js`: `nactiMujProgram()` ošetřuje nevalidní JSON, nečekané typy dat a nedostupné úložiště. Zpracovává pouze řetězcové identifikátory a odstraňuje duplicity.
- `ulozMujProgram()` při zápisu odstraňuje duplicity a ošetřuje případný zákaz zápisu do `localStorage`.
- Doporučené ověření na cílovém zařízení: při otevřené stránce nastavit v konzoli `localStorage.setItem('mujProgram', '{poskozeny_json')` a znovu načíst stránku; potom ověřit přidání a odebrání události.

### 9.5 Souhrn

Scénáře `TEST-003` až `TEST-008` jsou **OK podle testování Josefa (Pepy)**. Ochrana proti poškozeným datům v `localStorage` byla následně opravena v kódu; závěrečnou kontrolu provede koordinátor projektu.


## 10. Testování úprav filtrů před 4. milníkem (29. 11. 2026)

**Testovaná část:** vývojový web `web/` (program a doporučovač, VS Code Live Server).  
**Tester:** koordinátor projektu; jednotlivé výsledky potvrzeny při ručním průchodu webem.  
**Metoda:** ChatGPT navrhl testovací kroky a sestavil zápis; ovládání webu a hodnocení „OK“ provedl tester. Nejde o nezávislý automatizovaný test prohlížeče.

### 10.1 TEST-009 – Zjednodušené filtry programu

**Výsledek: 13/13 OK – uzavřeno.**

| Krok | Ověřené chování | Výsledek |
|---|---|---|
| 1 – Základní kontrola | Odstraněný filtr Typ; přítomné Den, Scéna, Žánr a hledání; šest kategorií žánrů; načtené programové události (4 kontroly). | **4/4 OK** |
| 2 – Dynamické filtrování | Správné výsledky pro den a degustační scénu; nedostupné žánry nelze zvolit; dostupnost se mění při přepnutí scény; žádné nesouvisející události (4 kontroly). | **4/4 OK** |
| 3 – Perzistence a hledání | Zachování výběru po F5 a po navigaci; reset filtrů; nalezení existujícího interpreta; informace o nenalezeném výrazu (5 kontrol). | **5/5 OK** |

**Závěr:** Ve všech ručně provedených scénářích se program choval podle očekávání. Neexistující textové dotazy nadále mohou legitimně vrátit prázdný výsledek; dynamické omezení se týká nabídek filtrů.

### 10.2 TEST-010 – Zjednodušený doporučovač a nejbližší shoda

**Výsledek: 16/16 OK – uzavřeno.**

| Krok | Ověřené chování | Výsledek |
|---|---|---|
| 1 – Základní funkce | Čtyři skupiny preferencí; čtyři nálady; šest společných kategorií žánrů; nápoje a cílové skupiny; automatický přepočet; výsledek po výběru preferencí (6 kontrol). | **6/6 OK** |
| 2 – Doporučení podle preferencí | Jedna preference; více preferencí; obtížná kombinace s nejbližší shodou; automatické přepočítání při změně žánru (4 kontroly). | **4/4 OK** |
| 3 – Perzistence a osobní program | Zachování čtyř voleb po F5 i po navigaci; uložení doporučené události; zobrazení v osobním programu; synchronizace srdíček; reset (6 kontrol). | **6/6 OK** |

**Závěr:** Všechny vyzkoušené kombinace zobrazily doporučení. Při nepřítomnosti přesné shody doporučovač nabízí nejbližší tipy. Ruční průchod sám o sobě neprokazuje vyčerpávající prověření všech teoretických kombinací.

### 10.3 Souhrn a návaznost číslování

| Rozsah ID | Milník / oblast | Výsledek | Původ výsledků |
|---|---|---|---|
| TEST-001–002 | 2. milník | **14/14 OK** | Dřívější ruční testování koordinátora |
| TEST-003–008 | 3. milník | **OK dle evidence Josefa** | Josef (Pepa); podrobnosti v oddílu 9 |
| TEST-009 | Před 4. milníkem – program | **13/13 OK** | Ruční průchod koordinátora, 29. 11. 2026 |
| TEST-010 | Před 4. milníkem – doporučovač | **16/16 OK** | Ruční průchod koordinátora, 29. 11. 2026 |

**Nově provedené kontroly: 29/29 OK.** Původní čísla TEST-001 až TEST-008 zůstávají beze změny. Redesign karet koncertů a degustací není součástí tohoto testování; je předán týmu jako samostatný návrhový úkol.

## 11. Testování 4. milníku – Review-ready verze `web/` (1. 12. 2026)

### 11.1 Prostředí, rozsah a metoda ověření
* **Testovaná verze:** Složka `web/` (review-ready verze připravená pro cvičení 5 a nezávislý cross-review) spuštěná přes lokální HTTP server (VS Code Live Server, `http://127.0.0.1:5500/web/index.html`).
* **Metoda:** Konzolový audit DOM, obrázků a datové vrstvy (`F12`), kontrola načítání s atributem `loading="lazy"`, emulace mobilních a desktopových šířek (`320`, `390`, `768`, `1440 px`), ovládání klávesnicí a manuální průchod všemi 4 klíčovými uživatelskými scénáři.
* **Tester:** Josef.

### 11.2 Přehled testovacích případů 4. milníku

| ID | Oblast / Scénář | Ověřované chování a kontrolované soubory | Výsledek |
| :--- | :--- | :--- | :--- |
| **TEST-011** | Stránka Účinkující (`ucinkujici.html`) – Scénář 2 | Zobrazení všech 60 interpretů z `data.json`, ověření všech 60 slugových obrázků (včetně `loading="lazy"` po odscrollování), fulltextové vyhledávání podle jména (např. *Wohnout*) i prázdný stav, zobrazení detailu interpreta a přechod na událost v programu. Zjištěn neblokující UX poznatek `UX-007` (zařazení *R&B* pod filtr *Jazz, soul a blues*). | **OK** *(s poznámkou UX-007)* |
| **TEST-012** | Stránka Degustace a regiony (`degustace.html`) – Scénář 1 | Přepínání mezi sekcemi regionů (10 položek) a degustací (30 položek `degustace_s_zivou_hudbou`), rozlišení opakovaných degustací stejného regionu podle ID (např. *Údolí Loiry* 12:00 vs. 21:00), zobrazení detailu (víno, sýr, důvod párování) a přechod do programu. | **OK** |
| **TEST-013** | Stránka Scény (`sceny.html`) | Zobrazení obou scén (*Hlavní hudební scéna*, *Degustační scéna*) s popisem, umístěním, obrázky (`hlavni-hudebni-scena.jpg`, `degustacni-scena.jpg`), vypočteným počtem událostí z `data.program` a funkčním odkazem na vyfiltrovaný program scény. | **OK** |
| **TEST-014** | Navigace, zpětné odkazy a synchronizace oblíbených (Scénáře 3 a 4) | Odstranění zástupné stránky `pripravujeme.html` a odkazů „BRZY“, aktivní stav položky menu na všech 7 stránkách (včetně `index.html#info`), zpětné odkazy z `program.html` a `doporucovac.html` na detaily účinkujících/regionů/scén, živý doporučovač, synchronizace srdíček a počítadla v `localStorage` po `F5`. | **OK** |
| **TEST-015** | Responzivita (`320–1440 px`), přístupnost a integrita dat | Kontrola bez vodorovného přetékání na šířkách `320`, `390`, `725`, `768` a `1440 px`, rozložení scén (mobil obrázek nad textem, desktop obrázek vedle textu), ovládání klávesnicí (`Tab`, `Enter`/`Mezerník`), viditelný `:focus`, `1` prvek `<h1>` na stránku, `0` rozbitých obrázků, `0` prvků bez `alt` či popisku a shoda `web/data.json` s kořenovým `data.json` (57 384 B). | **OK** |

### 11.3 Výstup diagnostického auditu z konzole prohlížeče (`F12`)
```text
Stránka: program.html (725px)
1. Vodorovné přetékání: OK
2. Počet <h1> nadpisů: 1 (má být 1)
3. Obrázky: celkem 65 | rozbité: 0 | bez alt: 0
4. Tlačítka bez popisku: 0
5. data.json: OK (program: 60, účinkující: 60, regiony: 10, scény: 2)
```
*(Poznámka: Shodný konzolový audit prošel bez chyb i na úvodní stránce, v doporučovači, osobním programu i na nových stránkách `ucinkujici.html`, `degustace.html` a `sceny.html`, kde bylo doplňkovým příkazem ověřeno korektní fungování atributu `loading="lazy"`.)*

### 11.4 Zjištěný neblokující poznatek z testování 4. milníku
* **`UX-007` (Žánrový filtr na stránce `ucinkujici.html`):** Při výběru kategorie *„Jazz, soul a blues“* se ve výsledcích zobrazují i interpreti s žánrem *pop / R&B* (např. Ben Cristovao), protože modul `js/zanry.js` mapuje R&B do této sdružené skupiny, aniž by to bylo uvedeno v názvu filtru. Jde o drobný obsahově-názvoslovný detail, který nebrání průchodu scénáři.

**Následná oprava UX-007 (1. 12. 2026):** Ve společném `web/js/zanry.js` byl název změněn na „Jazz, soul, blues a R&B“. ID a mapování žánrů zůstaly stejné. Staticky ověřeno sdílení modulu stránkami Program, Účinkující a Doporučovač. Výsledek původního TEST-011 se nemění; ruční potvrzení opravy proběhlo úspěšně v TEST-016, kroku 10.

### 11.5 TEST-016 – Závěrečná regresní kontrola

**Datum:** 1. 12. 2026  
**Tester:** koordinátor projektu  
**Prostředí:** vývojový web `web/` přes Live Server; manuální kontrola v prohlížeči a emulace šířek. Přesná verze prohlížeče nebyla zaznamenána.  
**Výsledek:** **92/92 OK po opravě UX-008 – uzavřeno.**

| Krok | Ověřené chování | Výsledek |
|---|---|---|
| 1 | Program: barvy ústřižků, výkusy, perforace, zarovnání, úplnost údajů, oválná tlačítka a rozložení. | **7/7 OK** |
| 2 | Můj program: shodný design a údaje, uložený stav srdíček, rozložení a zachování událostí po F5. | **8/8 OK** |
| 3 | Doporučovač: design obou typů akcí, údaje, odkazy, tlačítka a automatická aktualizace; po opravě UX-008. | **8/8 OK** po opravě |
| 4 | Program, Můj program a Doporučovač: šířky 320, 390, 768, 1024 a 1440 px, přetékání, zalamování, výkusy, perforace, okraje, tlačítka, čitelnost a úplnost obsahu. | **9/9 OK** |
| 5 | Srdíčka: přidání a odebrání, synchronizace mezi stránkami, počítadlo, F5, prevence duplicit, mobilní ovládání a prázdný stav. | **10/10 OK** |
| 6 | Účinkující: všech 60 položek bez stránkování, hledání, žánr, kombinace filtrů, nulový výsledek, F5, navigace a reset. | **10/10 OK** |
| 7 | Degustace: všech 30 položek, region a den, kombinace filtrů, F5, navigace, rozlišení opakovaných degustací, uložení a reset. | **10/10 OK** |
| 8 | Kotvy a odkazy mezi programem, katalogy a doporučovačem; tlačítko „Zobrazit v programu“ v detailu interpreta, předvyplněné hledání, opakované přechody, historie Zpět/Vpřed, aktivní filtry, viditelnost cíle a mobil. | **12/12 OK** |
| 9 | Typografie: Playfair Display na fotografii, tučný Source Sans 3 v textu, jednotnost, zalamování, zachování dalších prvků a nadpisů vstupenek, mobil 320 a 390 px. | **8/8 OK** |
| 10 | UX-007: nový název ve všech třech filtrech, Ben Cristovao a Dan Bárta, ostatní žánry, kombinace, F5, reset a mobil 320 a 390 px. | **10/10 OK** |
| **Celkem** | **10 kroků** | **92/92 OK** |

### 11.6 UX-008 – Chybějící spodní ohraničení vstupenek

- **Nález:** V kroku 3 chyběla spodní linka u koncertů Sofian Medjmedj a Sto zvířat v doporučovači; doloženo snímkem obrazovky. Krok byl dočasně neuzavřen (7/8 OK).
- **Pravděpodobná příčina:** Původní CSS maskování výkusů při určitých rozměrech karty.
- **Oprava:** V `web/css/style.css` byly upraveny masky tak, aby pokrývaly celou kartu; výkusy, perforace a funkce zůstaly zachovány (DEC-046).
- **Retest:** Tester potvrdil opravu původního projevu; krok 3 uzavřen 8/8 OK. Krok 4 potvrdil kompletní okraje i při změnách šířky.
- **Stav:** Opraveno a ověřeno.

### 11.7 Závěr a omezení

UX-007 byl ověřen v kroku 10 (10/10 OK), UX-008 v krocích 3 a 4. V rozsahu TEST-016 nezůstala blokující chyba. Celkový počet 92 zahrnuje konečné výsledky kontrol, nikoli opakované pokusy navíc. TEST-011 až TEST-015 zůstávají zachovány jako původní týmové výsledky.

ChatGPT připravil kroky, pomohl diagnostikovat UX-008, navrhl CSS opravu a sestavil evidenci (AI-037). Vlastní ovládání a potvrzení všech výsledků provedl koordinátor. Kontrast byl hodnocen vizuálně, nikoli měřením WCAG; nejde o úplný audit přístupnosti. Nezávislé cross-review, doložení původu obrazových podkladů a případný offline export zůstávají samostatnými úkoly.

### 11.8 UX-009 – Sjednocení navigace z programových vstupenek

Po uzavření TEST-016 koordinátor upozornil na neklikací nadpis koncertu Jelen oproti klikacímu názvu regionu Údolí Loiry a na nejednoznačný cíl odkazu na scénu. Odkazy v doplňujících informacích byly zachovány. U scény může být posun omezen koncem stránky.

**Oprava:** `htmlAkce()` odkazuje nadpis koncertu s jediným interpretem na jeho detail; po vykreslení scény a při změně hashe se cílová karta posune a zvýrazní na 2,4 s. Stav: opraveno a ověřeno v TEST-017 (4/4 OK).

### 11.9 TEST-017 – Cílený retest UX-009

| Krok | Kontrola | Výsledek |
|---|---|---|
| 1 | Nadpis Jelen a další koncerty vedou na správný detail interpreta; nadpis degustace stále vede na region. | OK |
| 2 | Odkazy na obě scény zvýrazní správnou kartu, která není zakrytá navigací; zvýraznění zmizí. | OK |
| 3 | Opakovaný přechod, Zpět/Vpřed a otevření Scén z menu bez hashe. | OK |
| 4 | Stejné odkazy v Mém programu, doporučovači a detailu interpreta; ovládání klávesnicí a mobil 390 px. | OK |

**Výsledek: 4/4 OK – uzavřeno.** Koordinátor potvrdil úspěšnost všech čtyř kontrol. Výsledky TEST-016 zůstávají historickým záznamem.


### 11.10 UX-010 – Následná kontrola společných komponent

Interní kontrola odhalila neaktualizovaný atribut `aria-pressed` u textových srdíček, nepřesné odkazy konkrétních degustací podle interpreta, neklikací názvy a scény na úvodu, neobnovený seznam Mého programu při změně v jiné kartě a odlišné tlačítko Odebrat. Všechny položky byly upraveny (DEC-048, AI-039); ruční ověření potvrzeno v TEST-018 (5/5 OK).

### 11.11 TEST-018 – Cílená kontrola UX-010

| Krok | Kontrola | Výsledek |
|---|---|---|
| 1 | Srdíčka s textem i bez textu: `aria-pressed` odpovídá uloženému stavu před/po kliknutí, po F5 a po navigaci. | OK |
| 2 | Z konkrétní degustace otevřít Program; zobrazena právě jedna správná událost (Loira 12:00 vs. 21:00), i po F5 a při původně aktivních filtrech; Zobrazit celý program, změna filtru a reset režim ukončí. | OK |
| 3 | Vybrané akce na úvodu: nadpisy koncertů/degustací, scény a hudební doprovod vedou na správné detaily. | OK |
| 4 | Dvě karty stejného HTTP originu: přidání i odebrání události a vyprázdnění seznamu aktualizují Můj program, počet a srdíčka bez F5. | OK |
| 5 | Můj program: oválná aktivní srdíčka, odebrání jednotlivých i poslední události, ovládání klávesnicí, smysluplný fokus a mobil 320/390 px. | OK |

Technická kontrola: syntaxe všech JS OK, simulovaný test 60 karet, změn stavu srdíčka a přesného ID filtru všech 30 degustací OK. **Výsledek: 5/5 OK – uzavřeno.** Koordinátor potvrdil všech pět kontrol; UX-010 je opraveno a ověřeno. Historický výsledek TEST-016 92/92 se nemění.

### 11.12 Souhrn uzavření interních testů

| Test | Výsledek | Stav |
|---|---:|---|
| TEST-016 | 92/92 OK | Uzavřeno po opravě UX-008 |
| TEST-017 | 4/4 OK | Uzavřeno, UX-009 ověřeno |
| TEST-018 | 5/5 OK | Uzavřeno, UX-010 ověřeno |
| **Celkem** | **101/101 OK** | **Uzavřeno** |

Výsledky TEST-017 a TEST-018 byly potvrzeny koordinátorem souhrnně v návaznosti na předložené checklisty. ChatGPT sestavil evidenci, neprovedl nové nezávislé testy v prohlížeči (AI-040). Počet 101 se vztahuje pouze k TEST-016 až TEST-018; zahrnuje konečné výsledky po opravách. UX-007 až UX-010 jsou opraveny a ověřeny v rozsahu uvedených testů. Úplný audit WCAG, původ a licence obrázků, offline export a nezávislý cross-review zůstávají samostatnými úkoly. Následující záznam navazuje na tuto sérii.


<a id="test-019"></a>

### 11.13 TEST-019 – Cross-review a oprava posunu (UX-011 až UX-015)

- **Datum:** 28. 12. 2026
- **Výsledek:** **Uzavřeno po opravě UX-015.** Technické kontroly prošly. Koordinátor potvrdil všechny čtyři body závěrečného ručního ověření.

| Kontrola | Výsledek |
|---|---|
| Syntaxe všech souborů v `web/js/` a shoda obou kopií `data.json` | OK |
| Simulace DOM v Node.js pro 60 účinkujících a 10 regionů | OK. Každý detail obsahoval správný název a odkaz na existující soubor fotografie. Počet volání fokusu a posunu odpovídal počtu detailů. Zavření v obou sekcích detail skrylo. |
| Výpis vína v 10 regionech a výchozí výpis 20 doporučení | OK. Odrůda se v detailu neopakuje, u Jižní Moravy se správně zobrazí i v doporučovači. Poznámka o farmě ve výpisu není. |
| Posun po opravě UX-014 | OK v simulaci. U všech 60 detailů jsme ověřili požadavek na okamžitý posun po nastavení fokusu. Simulace neměří skutečnou polohu stránky. |
| Statická kontrola sedmi HTML stránek | OK. Každá obsahuje právě jeden hlavní nadpis, prvek main, titulek a meta popis. ID jsou v rámci stránky jedinečná. Lokální cesty v HTML vedou na existující soubory. |
| Datové vazby | OK. U 60 akcí existují cílové scény, interpreti a párování. U deseti párů sedí region vína i sýra. Každý z 20 tipů propojuje odpovídající degustaci s následujícím koncertem ve stejný den. |

**UX-014 · Přerušený posun**  
Koordinátor pozoroval občasné zastavení posunu na mobilu i desktopu. Oprava je popsaná v DEC-050. Jde o dodatečný interní nález, nikoliv čtvrtou připomínku druhého týmu.

**První ruční průchod po opravě UX-014 · 28. 12. 2026**

Výsledky vycházejí z pozorování koordinátora v prohlížeči. Pomocná stránka `TEST-019.html` se při tomto průchodu nepoužila.

| Krok | Pozorování | Výsledek |
|---|---|---|
| 1 · Účinkující | Na desktopu i při šířkách 320 a 390 px se po opakovaném výběru interpretů z různých částí seznamu posun vždy dokončil. Název, fotografie i krátké zvýraznění odpovídaly výběru. Navigace nezakrývala detail, obsah nepřetékal a zavření fungovalo. | OK · UX-014 ověřeno |
| 2 · Regiony | Při přepínání mezi Burgundskem, Jižní Moravou a dalšími regiony se změnily názvy i fotografie. Posun, zvýraznění a zavření fungovaly bez přetečení obsahu. Obrázek otevírá detail, tlačítko „Degustace regionu“ vede na filtrovaný seznam. Rozdíl v chování je záměrný. | OK |
| 3 · Klávesnice a historie | Výběr pomocí Tab a otevření přes Enter fungovaly. Alt + šipka vlevo obnovila obsah předchozího detailu, ale stránka zůstala posunutá mimo jeho začátek. | Původně částečně · po opravě UX-015 OK |
| 4 · Doporučovač | Odkaz na Jižní Moravu otevřel správný detail. Popis párování souhlasil na obou stránkách, odrůda se neopakovala a poznámka o farmě se nezobrazila. | OK |

**Doplňková kontrola ke kroku 3 · omezení pohybu**

**OK** · Koordinátor potvrdil, že při nastavení `prefers-reduced-motion: reduce` zůstal rámeček bez animace u detailu účinkujícího i regionu.

**UX-015 · Poloha stránky po návratu historií · opraveno a ověřeno**

Po otevření dvou různých detailů a návratu přes Alt + šipku vlevo se zobrazil obsah prvního detailu, ale uživatel viděl prostřední část stránky. Pozorování se týká polohy zobrazení. Samo o sobě nedokládá ztrátu klávesnicového fokusu.

Po změně historie web znovu vykreslí detail a před dalším vykreslením stránky zarovná jeho začátek pod navigaci. Pokud už uživatel detail zavřel nebo mezitím vybral jiný, předchozí požadavek na posun se přeskočí.

**Závěrečný retest · 28. 12. 2026**

V simulaci v Node.js prošlo 140 přechodů historií (120 u účinkujících a 20 u regionů). Koordinátor následně potvrdil výsledky těchto čtyř kontrol v prohlížeči.

| Oblast | Pozorování po úpravě | Výsledek |
|---|---|---|
| Účinkující | Zpět i Vpřed obnovily správný detail. Nadpis byl viditelný pod navigací. | OK |
| Degustace a regiony | Po výběru obrázku i při procházení historie se zobrazil správný region. Přesun byl okamžitý a rámeček se krátce zvýraznil. | OK |
| Scény | Odkaz z programu vedl přímo na správnou scénu. Zvýraznění odpovídalo detailům účinkujících a regionů. | OK |
| Jednotné chování | Navigace fungovala na mobilu i desktopu. Stránka přecházela na cíl bez plynulého rolování, karty při najetí neposkakovaly a při omezení pohybu se rámečky neanimovaly. | OK |

**Výsledek TEST-019 · 4/4 kontroly závěrečného retestu OK.** Nálezy z cross-review UX-011 až UX-013 i interní nálezy UX-014 a UX-015 jsou v rozsahu provedených kontrol uzavřené.

<a id="test-020"></a>

### 11.14 TEST-020 – Ukončeno po odstranění doplňkového vyhledávání

- **Datum:** 28. 12. 2026
- **Výsledek:** Koordinátor potvrdil krok 1 ze 3. Hledání na úvodu reagovalo při psaní, Wohnout vrátil jednu akci a vymazání obnovilo původní karty. U dotazu „pop“ se zobrazil omezený náhled s počtem výsledků a Enter otevřel úplný výpis.

Po rozhodnutí DEC-055 jsme kroky 2 a 3 dále nehodnotili. Test se nevykazuje jako úspěšně dokončený. Po odebrání této varianty jsme obnovili web z TEST-019.

<a id="test-021"></a>

### 11.15 TEST-021 – Struktura karet regionů

- **Datum:** 28. 12. 2026
- **Výsledek:** **10/10 karet OK** · DEC-056

Po změně obalu nadpisu ze `span` na `div` jsme v Node.js spustili funkci `vypisRegiony()` nad daty projektu. U všech deseti karet jsme pomocí HTML parseru porovnali název v `h3`, zemi, odkaz na detail a identifikátor filtru s daty regionu. Žádný nadpis nezůstal uvnitř `span`.

Prošla také kontrola syntaxe a simulace 140 přechodů historií. Tento test neposuzoval vzhled v prohlížeči ani úplnou validitu webu.

Další volná ID jsou TEST-022 a UX-016.
