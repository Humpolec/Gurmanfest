# Gurmánfest – 4. milník: Review-ready verze

**Soubor:** `docs/progress-04.md`

**Projekt:** Webová prezentace festivalu Gurmánfest

**Fáze:** Cvičení 5 – Review-ready verze a podklad pro nezávislý cross-review

**Datum:** 1. 12. 2026 (aktualizace 28. 12. 2026)

## 1. Aktuální stav (Review-ready verze)

Aktivní vývojová složka `web/` byla dopracována do kompletní review-ready verze připravené pro nezávislé hodnocení jiným týmem (cross-review) na cvičení 5. Původní složka `prototype/` zůstává nedotčená jako historický archiv 2. milníku a datový soubor `web/data.json` je plně synchronizován s kořenovým `data.json`.

### 1.1 Kompletní přehled stránek ve složce web/

Zástupná stránka `pripravujeme.html` a všechny dočasné štítky „BRZY“ byly odstraněny. Web nyní tvoří 7 plně funkčních, vzájemně provázaných HTML5 stránek:

- **`index.html`:** Úvodní stránka festivalu se sekcí #info (Praktické info), přehledem programu a prokliky do všech hlavních sekcí webu.

- **`program.html` (`js/program.js`):** Kompletní harmonogram 60 festivalových událostí (3 dny, 2 scény) s živým filtrováním podle dne, scény a žánru, fulltextovým vyhledáváním, ukládáním do oblíbených a zpětnými odkazy na detaily účinkujících, regionů a scén.

- **`ucinkujici.html` (`js/ucinkujici.js`, `js/zanry.js`):** Přehled všech 60 účinkujících z data.ucinkujici se slugovými obrázky (s nativním `loading="lazy"`), vyhledáváním podle jména, žánrovým filtrem, zobrazením všech termínů a scén daného interpreta, přístupným detailem a přechodem na odpovídající událost v programu.

- **`degustace.html` (`js/degustace.js`):** Stránka rozdělená do dvou provázaných sekcí s interní navigací:

  - **Vinařské regiony:** Všech 10 regionů z data.regiony včetně země původu, charakteristiky, párovaného vína, sýra, důvodu párování a ilustračních fotografií.

  - **Degustace s živou hudbou:** Všech 30 degustačních událostí z data.program jednoznačně rozlišených podle ID události (nedochází k záměně opakovaných degustací stejného regionu v různé časy, např. Údolí Loiry ve 12:00 a ve 21:00), včetně hudebního doprovodu, detailu a prokliku do programu.

- **`sceny.html` (`js/sceny.js`):** Prezentace obou festivalových scén z data.sceny (Hlavní hudební scéna a Degustační scéna) s popisem, umístěním, obrázky (hlavni-hudebni-scena.jpg, degustacni-scena.jpg), dynamicky vypočteným počtem akcí z data.program a odkazem na vyfiltrovaný program příslušné scény.

- **`muj-program.html` (`js/muj-program.js`):** Osobní harmonogram návštěvníka uložený v `localStorage` pod klíčem mujProgram, synchronizovaný se srdíčky u karet i živým počítadlem v hlavní navigaci.

- **`doporucovac.html` (`js/doporucovac.js`):** Automatický gastro-hudební doporučovač „Co si dát k poslechu?“ (20 logických vazeb), který při každé změně filtrů živě aktualizuje doporučení a nabízí přímé prokliky na detaily regionálních produktů i ukládání do osobního programu.

### 1.2 Průchodnost klíčových uživatelských scénářů

Web bez blokujících chyb umožňuje projít všechny 4 klíčové scénáře z projektové specifikace (pro cvičení 5 je v README uvedeno minimum 2 scénářů):

- **Scénář 1 (Degustace podle regionu):** Návštěvník vyhledá region (např. Burgundsko), otevře jeho detail s párováním vína a sýra, přejde na konkrétní degustaci a uloží si ji do osobního programu.

- **Scénář 2 (Vyhledání interpreta):** Návštěvník v sekci Účinkující vyhledá interpreta (např. Wohnout), zkontroluje jeho termín, scénu a detail a proklikne se přímo na jeho vystoupení v programu.

- **Scénář 3 (Osobní program):** Návštěvník si z různých stránek uloží koncerty i degustace, sleduje aktuální počet v horním menu, obnoví stránku (F5) a v sekci Můj program svůj výběr upravuje.

- **Scénář 4 (Doporučovač):** Návštěvník kombinuje preference (nálada, žánr, nápoj, cílová skupina), prohlíží živě aktualizované tipy, otevře detail doporučeného regionu a přidá si vybranou kombinaci do harmonogramu.

## 2. Známé nedostatky a omezení

V interních testech TEST-011 až TEST-018 nebyly zjištěny blokující funkční chyby. Pro transparentnost při nezávislém cross-review evidujeme následující drobné nedostatky a technická omezení:

- **UX-007 – opraveno a ověřeno:** Kategorie byla přejmenována na „Jazz, soul, blues a R&B“ ve společném modulu `web/js/zanry.js`. ID `jazz` a mapování zůstávají beze změny. Ověřeno v prohlížeči v TEST-016, kroku 10.

- **UX-008 – opraveno a ověřeno:** Chybějící spodní okraj některých vstupenek v doporučovači odstranila úprava CSS masek. Retest v krocích 3 a 4 potvrdil opravu.

- **UX-009 – opraveno a ověřeno:** Klikací nadpisy koncertů a zvýraznění cílových scén (TEST-017).

- **UX-010 – opraveno a ověřeno:** Přístupnost a sjednocení srdíček, přesné odkazy degustací, odkazy z úvodu a synchronizace mezi kartami (TEST-018).

- **Ilustrační charakter obrazových podkladů (drobný):** Všechny fotografie interpretů (60 souborů), regionů (10 souborů) i vizualizace obou fiktivních scén ve `web/images/` jsou ilustrační podklady, nikoli autentické portréty konkrétních umělců či reálných míst. Část interpretů sdílí stejný ilustrační snímek.

- **Nutnost spuštění přes lokální HTTP server (technické omezení vývojové verze):** Protože aplikace načítá festivalová data asynchronně přes `fetch('data.json')`, přímé otevření souborů dvojklikem z disku přes protokol `file://` je v moderních prohlížečích blokováno politikou CORS. Pro testování a review je nutné otevřít složku `web/` přes HTTP server (např. rozšíření Live Server ve VS Code nebo python -m http.server).

## 3. Co jsme testovali a jak

Testování proběhlo lokálně přes VS Code Live Server (`http://127.0.0.1:5500/web/index.html`) kombinací diagnostického JavaScriptového auditu v konzoli prohlížeče (F12), emulace různých šířek obrazovky (Ctrl + Shift + M), ovládání klávesnicí a manuálního průchodu scénáři. Podrobné záznamy jsou vedeny v `docs/testing.md` (TEST-011 až TEST-018).

### 3.1 Automatizovaný audit DOM, obrázků a dat v konzoli (F12)

Na všech 7 stránkách webu byl spuštěn konzolový auditní skript ověřující strukturu dokumentu, obrázky, přístupnost tlačítek a datovou vrstvu:

- **Vodorovné přetékání:** OK na všech stránkách (`scrollWidth <= innerWidth`).

- **Nadpisová hierarchie:** Ověřena přítomnost právě jednoho hlavního nadpisu `<h1>` na každé stránce.

- **Obrázky a atributy alt:** Ověřeno všech 60 obrázků interpretů, 10 obrázků regionů i 2 obrázky scén (0 rozbitých odkazů, 0 obrázků bez atributu alt). Na stránce `ucinkujici.html` bylo doplňkovým testem potvrzeno korektní fungování optimalizace `loading="lazy"` (obrázky mimo úvodní výřez se plynule načítají při odscrollování).

- **Přístupnost ovládacích prvků:** 0 tlačítek `<button>` bez textového popisku nebo `aria-label`; u tlačítek oblíbených ověřen stavový atribut `aria-pressed`.

- **Datová integrita (`data.json`):** Bezchybné načtení všech 60 položek programu, 60 účinkujících, 10 regionů a 2 scén; ověřena také shoda `web/data.json` s kořenovým `data.json`.

### 3.2 Manuální funkční, responzivní a přístupnostní kontrola

- **Obsah a vazby tří nových stránek (TEST-011 až TEST-013):** Ověřeno zobrazení všech 60 interpretů, 10 regionů, 30 degustací (včetně oddělení dvou různých degustací Údolí Loiry podle ID) a 2 scén včetně správného počtu akcí.

- **Navigace, zpětné odkazy a perzistence (TEST-014):** Ověřena funkčnost menu na všech 7 stránkách (včetně kotvy `index.html#info`), zpětné odkazy z `program.html` a `doporucovac.html` na detaily interpretů/regionů/scén, živé přepočítávání doporučovače a zachování uložených událostí i počítadla v `localStorage` po obnovení stránky (F5).

- **Responzivita a klávesnice (TEST-015):** Ověřeno zobrazení na šířkách 320 px, 390 px, 725 px, 768 px a 1440 px. Na stránce `sceny.html` se na mobilu (390 px) obrázek zobrazuje nad textem a na desktopu (1440 px) vedle textu. Ověřeno ovládání všech interaktivních prvků klávesnicí (Tab, Enter/Mezerník) s viditelným :focus.

### 3.3 Závěrečná regresní kontrola (TEST-016)

Koordinátor dne 1. 12. 2026 ručně provedl deset kroků s výsledkem **92/92 OK po opravě UX-008**. Ověřil vstupenky na třech stránkách, šířky 320–1440 px, osobní program, perzistenci filtrů, kotvy, typografii a pojmenování žánrů. UX-007 i UX-008 jsou uzavřeny.

### 3.4 Cílené retesty (TEST-017 a TEST-018)

Koordinátor potvrdil TEST-017 (4/4 OK) a TEST-018 (5/5 OK). Celkový výsledek TEST-016 až TEST-018 je **101/101 OK**. UX-007 až UX-010 jsou uzavřeny. Záznam byl aktualizován s podporou AI (AI-040); nejde o nové nezávislé testování.

## 4. Použití AI a ověření AI výstupů

Veškeré využití nástrojů umělé inteligence v průběhu 4. milníku je transparentně evidováno v `docs/ai-usage.md`:

- **Implementace nových stránek a obrazových podkladů (implementační tým):** AI nástroje (ChatGPT / Gemini) byly využity jako konzultační podpora při návrhu rozvržení stránek `ucinkujici.html`, `degustace.html` a `sceny.html` (mockupy v `docs/design/`), při psaní JavaScriptové logiky pro propojování datových entit z `data.json` (ucinkujiciIds, regionId, parovaniId, scenaId) a při přípravě ilustračních obrazových podkladů uložených lokálně ve `web/images/`.

- **Testování a sestavení dokumentace (Josef):** AI nástroj (Gemini) byl využit k návrhu testovacího checklistu pro 4. milník, vygenerování diagnostického JavaScriptového skriptu pro audit DOM, obrázků (`loading="lazy"`) a dat v konzoli prohlížeče a k sestavení dokumentů `docs/progress-04.md` a `docs/testing.md`.

### 4.1 Způsob ověření AI výstupů

- Podle týmového protokolu byly integrované výstupy ověřovány přes VS Code Live Server.

- Konzolový auditní skript byl reálně spuštěn v DevTools (F12) nad všemi 7 stránkami webu.

- Veškeré počty položek (60 účinkujících, 10 regionů, 30 degustací, 2 scény), prokliky mezi stránkami, responzivní rozvržení (320–1440 px) i průchod 4 klíčovými uživatelskými scénáři byly fyzicky zkontrolovány člověkem v prohlížeči.

## 5. Závěrečné úpravy před předáním

- Programové karty mají podobu festivalových vstupenek (DEC-044), katalog účinkujících je bez stránkování a názvy degustací mají sjednocenou typografii (DEC-042–043).
- UX-007: přejmenování společné kategorie žánru (DEC-045).
- Evidence AI: původní záznamy AI-034 a AI-035 zachovány; závěrečná úprava AI-036 a regresní test s CSS opravou AI-037.
- TEST-016 uzavřen: 92/92 OK po opravě UX-008 (DEC-046). Kontrast ověřen vizuálně, bez měření. Dosavadní kontrola přístupnosti není úplným auditem WCAG 2.0 AA.
- Druhý tým web posoudil. Schválení PR a merge nemáme potvrzené. Offline export se ověří samostatně, pokud jej vyžaduje odevzdání.

- **Následná úprava UX-009 (DEC-047, AI-038):** Klikací názvy koncertů a dočasné zvýraznění cílových scén implementovány. TEST-017 uzavřen 4/4 OK; UX-009 ověřeno.

- **Následná úprava UX-010 (DEC-048, AI-039):** Implementováno sjednocení srdíček včetně `aria-pressed`, synchronizace seznamu mezi kartami, přesné odkazy konkrétních degustací podle ID a klikací odkazy z úvodu. Technická kontrola syntaxe a simulované logiky prošla; ruční TEST-018 uzavřen 5/5 OK; UX-010 ověřeno.


## 6. Výsledek nezávislého hodnocení

Druhý tým dokončil všechny čtyři scénáře. [Posudek](../review/received-review.md) obsahuje jeden významný a dva drobné nálezy. Doplnili jsme fotografie a zvýraznění detailů, upravili popis Jižní Moravy a odstranili opakování odrůd z detailu i doporučovače. Po dodatečném hlášení UX-014 jsme sjednotili okamžitý přesun na detail účinkujícího na všech zařízeních.

[TEST-019](testing.md#test-019) · Po opravě návratu historií a sjednocení animací koordinátor potvrdil všechny čtyři kontroly závěrečného retestu. TEST-019 je uzavřený (UX-011 až UX-015).
