Dokumentace 4. milníku projektu: Review-ready verze webu Gurmánfest (progress-04.md)

Soubor: docs/progress-04.md

Projekt: Webová prezentace festivalu Gurmánfest

Fáze: Cvičení 5 – Review-ready verze a podklad pro nezávislý cross-review

Datum: 1. 12. 2026

1. Aktuální stav (Review-ready verze)

Aktivní vývojová složka web/ byla dopracována do kompletní review-ready verze připravené pro nezávislé hodnocení jiným týmem (cross-review) na cvičení 5. Původní složka prototype/ zůstává nedotčená jako historický archiv 2. milníku a datový soubor web/data.json (57 384 B) je plně synchronizován s kořenovým data.json.

1.1 Kompletní přehled stránek ve složce web/

Zástupná stránka pripravujeme.html a všechny dočasné štítky „BRZY“ byly odstraněny. Web nyní tvoří 7 plně funkčních, vzájemně provázaných HTML5 stránek:

index.html: Úvodní stránka festivalu se sekcí #info (Praktické info), přehledem programu a prokliky do všech hlavních sekcí webu.

program.html (js/program.js): Kompletní harmonogram 60 festivalových událostí (3 dny, 2 scény) s živým filtrováním podle dne, fulltextovým vyhledáváním, ukládáním do oblíbených a zpětnými odkazy na detaily účinkujících, regionů a scén.

ucinkujici.html (js/ucinkujici.js, js/zanry.js): Přehled všech 60 účinkujících z data.ucinkujici se slugovými obrázky (s nativním loading="lazy"), vyhledáváním podle jména, žánrovým filtrem, zobrazením všech termínů a scén daného interpreta, přístupným detailem a přechodem na odpovídající událost v programu.

degustace.html (js/degustace.js): Stránka rozdělená do dvou provázaných sekcí s interní navigací:

Vinařské regiony: Všech 10 regionů z data.regiony včetně země původu, charakteristiky, párovaného vína, sýra, důvodu párování a ilustračních fotografií.

Degustace s živou hudbou: Všech 30 degustačních událostí z data.program jednoznačně rozlišených podle ID události (nedochází k záměně opakovaných degustací stejného regionu v různé časy, např. Údolí Loiry ve 12:00 a ve 21:00), včetně hudebního doprovodu, detailu a prokliku do programu.

sceny.html (js/sceny.js): Prezentace obou festivalových scén z data.sceny (Hlavní hudební scéna a Degustační scéna) s popisem, umístěním, obrázky (hlavni-hudebni-scena.jpg, degustacni-scena.jpg), dynamicky vypočteným počtem akcí z data.program a odkazem na vyfiltrovaný program příslušné scény.

muj-program.html (js/muj-program.js): Osobní harmonogram návštěvníka uložený v localStorage pod klíčem mujProgram, synchronizovaný se srdíčky u karet i živým počítadlem v hlavní navigaci.

doporucovac.html (js/doporucovac.js): Automatický gastro-hudební doporučovač „Co si dát k poslechu?“ (20 logických vazeb), který při každé změně filtrů živě aktualizuje doporučení a nabízí přímé prokliky na detaily regionálních produktů i ukládání do osobního programu.

1.2 Průchodnost klíčových uživatelských scénářů

Web bez blokujících chyb umožňuje projít všechny 4 klíčové scénáře z projektové specifikace (minimum zadání jsou 2 scénáře):

Scénář 1 (Degustace podle regionu): Návštěvník vyhledá region (např. Burgundsko), otevře jeho detail s párováním vína a sýra, přejde na konkrétní degustaci a uloží si ji do osobního programu.

Scénář 2 (Vyhledání interpreta): Návštěvník v sekci Účinkující vyhledá interpreta (např. Wohnout), zkontroluje jeho termín, scénu a detail a proklikne se přímo na jeho vystoupení v programu.

Scénář 3 (Osobní program): Návštěvník si z různých stránek uloží koncerty i degustace, sleduje aktuální počet v horním menu, obnoví stránku (F5) a v sekci Můj program svůj výběr upravuje.

Scénář 4 (Doporučovač): Návštěvník kombinuje preference (nálada, žánr, nápoj, cílová skupina), prohlíží živě aktualizované tipy, otevře detail doporučeného regionu a přidá si vybranou kombinaci do harmonogramu.

2. Známé nedostatky a omezení

Review-ready verze neobsahuje žádné blokující funkční chyby. Pro transparentnost při nezávislém cross-review evidujeme následující drobné nedostatky a technická omezení:

Pojmenování sdruženého žánrového filtru na stránce Účinkující (UX-007 – drobný): V souboru js/zanry.js jsou příbuzné styly R&B zařazeny pod kategorii nazvanou „Jazz, soul a blues“. Při výběru tohoto filtru se proto zobrazí i interpreti s žánrem pop / R&B (např. Ben Cristovao), což může bez zmínky R&B v názvu filtru působit pro uživatele matoucím dojmem.

Ilustrační charakter obrazových podkladů (drobný): Všechny fotografie interpretů (60 souborů), regionů (10 souborů) i vizualizace obou fiktivních scén ve web/images/ jsou ilustrační podklady, nikoli autentické portréty konkrétních umělců či reálných míst. Část interpretů sdílí stejný ilustrační snímek.

Nutnost spuštění přes lokální HTTP server (technické omezení vývojové verze): Protože aplikace načítá festivalová data asynchronně přes fetch('data.json'), přímé otevření souborů dvojklikem z disku přes protokol file:// je v moderních prohlížečích blokováno politikou CORS. Pro testování a review je nutné otevřít složku web/ přes HTTP server (např. rozšíření Live Server ve VS Code nebo python -m http.server).

3. Co jsme testovali a jak

Testování proběhlo lokálně přes VS Code Live Server (http://127.0.0.1:5500/web/index.html) kombinací diagnostického JavaScriptového auditu v konzoli prohlížeče (F12), emulace různých šířek obrazovky (Ctrl + Shift + M), ovládání klávesnicí a manuálního průchodu scénáři. Podrobné záznamy jsou vedeny v docs/testing.md (TEST-011 až TEST-015).

3.1 Automatizovaný audit DOM, obrázků a dat v konzoli (F12)

Na všech 7 stránkách webu byl spuštěn konzolový auditní skript ověřující strukturu dokumentu, obrázky, přístupnost tlačítek a datovou vrstvu:

Vodorovné přetékání: OK na všech stránkách (scrollWidth <= innerWidth).

Nadpisová hierarchie: Ověřena přítomnost právě jednoho hlavního nadpisu <h1> na každé stránce.

Obrázky a atributy alt: Ověřeno všech 60 obrázků interpretů, 10 obrázků regionů i 2 obrázky scén (0 rozbitých odkazů, 0 obrázků bez atributu alt). Na stránce ucinkujici.html bylo doplňkovým testem potvrzeno korektní fungování optimalizace loading="lazy" (obrázky mimo úvodní výřez se plynule načítají při odscrollování).

Přístupnost ovládacích prvků: 0 tlačítek <button> bez textového popisku nebo aria-label; u tlačítek oblíbených ověřen stavový atribut aria-pressed.

Datová integrita (data.json): Bezchybné načtení všech 60 položek programu, 60 účinkujících, 10 regionů a 2 scén; ověřena také shoda web/data.json s kořenovým data.json (57 384 B).

3.2 Manuální funkční, responzivní a přístupnostní kontrola

Obsah a vazby tří nových stránek (TEST-011 až TEST-013): Ověřeno zobrazení všech 60 interpretů, 10 regionů, 30 degustací (včetně oddělení dvou různých degustací Údolí Loiry podle ID) a 2 scén včetně správného počtu akcí.

Navigace, zpětné odkazy a perzistence (TEST-014): Ověřena funkčnost menu na všech 7 stránkách (včetně kotvy index.html#info), zpětné odkazy z program.html a doporucovac.html na detaily interpretů/regionů/scén, živé přepočítávání doporučovače a zachování uložených událostí i počítadla v localStorage po obnovení stránky (F5).

Responzivita a klávesnice (TEST-015): Ověřeno zobrazení na šířkách 320 px, 390 px, 725 px, 768 px a 1440 px. Na stránce sceny.html se na mobilu (390 px) obrázek zobrazuje nad textem a na desktopu (1440 px) vedle textu. Ověřeno ovládání všech interaktivních prvků klávesnicí (Tab, Enter/Mezerník) s viditelným :focus.

4. Použití AI a ověření AI výstupů

Veškeré využití nástrojů umělé inteligence v průběhu 4. milníku je transparentně evidováno v docs/ai-usage.md:

Implementace nových stránek a obrazových podkladů (implementační tým): AI nástroje (ChatGPT / Gemini) byly využity jako konzultační podpora při návrhu rozvržení stránek ucinkujici.html, degustace.html a sceny.html (mockupy v docs/design/), při psaní JavaScriptové logiky pro propojování datových entit z data.json (ucinkujiciIds, regionId, parovaniId, scenaId) a při přípravě ilustračních obrazových podkladů uložených lokálně ve web/images/.

Testování a sestavení dokumentace (Josef): AI nástroj (Gemini) byl využit k návrhu testovacího checklistu pro 4. milník, vygenerování diagnostického JavaScriptového skriptu pro audit DOM, obrázků (loading="lazy") a dat v konzoli prohlížeče a k sestavení dokumentů docs/progress-04.md a docs/testing.md.

Způsob ověření AI výstupů:

Každý vygenerovaný nebo upravený kus kódu i obrazový soubor byl integrován do lokálního repozitáře web/ a ověřen přes VS Code Live Server.

Konzolový auditní skript byl reálně spuštěn v DevTools (F12) nad všemi 7 stránkami webu.

Veškeré počty položek (60 účinkujících, 10 regionů, 30 degustací, 2 scény), prokliky mezi stránkami, responzivní rozvržení (320–1440 px) i průchod 4 klíčovými uživatelskými scénáři byly fyzicky zkontrolovány člověkem v prohlížeči.