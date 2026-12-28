# Gurmánfest – web (4. milník a další vývoj)

**Stav k 28. 12. 2026** · Všechny tři připomínky druhého týmu jsou zapracované. Detail účinkujícího se otevírá okamžitě na všech zařízeních. Po opravě návratu historií a sjednocení animací koordinátor potvrdil všechny čtyři kontroly závěrečného retestu. TEST-019 je uzavřený (UX-011 až UX-015). Viz [TEST-019](../docs/testing.md#test-019) a [závěrečná dokumentace](../documentation.md). Checklisty 3. a 4. milníku zachycují tehdejší postup.

## 1. Účel složky

`web/` je od 3. milníku **jediné místo pro aktivní úpravy webu**. Vzniklo jako kopie dokončeného prototypu 2. milníku. Původní `../prototype/` ponecháváme jako historickou, dále neupravovanou verzi.

## 2. Spuštění ve VS Code

1. Otevřít **kořen projektu** ve VS Code.
2. Spustit **Live Server** nebo jiný lokální HTTP server.
3. Otevřít `/web/index.html` na adrese serveru.
4. V konzoli (F12) zkontrolovat případné chyby načítání dat a skriptů.

`file://` není podporovaný způsob testování vývojové verze. Offline balíček se připravuje zvlášť, až z ověřeného zdrojového webu.

## 3. Orientace v souborech

| Soubor / adresář | Popis |
|---|---|
| `index.html` | úvodní stránka, sekce `#info` |
| `program.html` | festivalový program a filtrování |
| `muj-program.html` | osobní program návštěvníka |
| `doporucovac.html` | doporučování vína, sýra a hudebního programu |
| `ucinkujici.html`, `degustace.html`, `sceny.html` | katalogy, detaily a scény |
| `css/style.css` | společné styly a responzivita |
| `js/script.js` | sdílená navigace, práce s daty a oblíbenými (ověřit při zásahu do kódu) |
| `js/home.js`, `program.js`, `muj-program.js`, `doporucovac.js` | skripty příslušných stránek |
| `images/` | obrázky a ikony |
| `data.json` | pracovní datová kopie při zachování současného `fetch('data.json')` |

Zdrojovou autoritou pro festivalová data je `../data.json`. Existující kód prototypu využíval i lokální `prototype/data.json`, proto při kopírování do `web/` ověřit přítomnost `web/data.json` a jeho **shodu s kořenovým souborem**. Při každé změně dat obě místa synchronizovat; případné odstranění duplicity vyžaduje cílenou změnu cest a opětovné otestování.

## 4. UX úpravy pro třetí milník

- [ ] **UX-003 – Aktivní navigace / kotva:** po otevření `index.html#info` z jakékoli stránky je zvýrazněno „Praktické info“; ostatní nesprávná aktivní označení se odeberou. Ověřit také načtení přímo přes URL a navigaci zpět/vpřed.
- [ ] **UX-004 – Automatický doporučovač:** odstranit tlačítko pro ruční spuštění doporučení; výsledky se aktualizují při změně filtrů. Ponechat ovládání pro reset/odstranění filtrů a správné prázdné stavy.
- [ ] **UX-005 – Vizuální oblíbené:** srdíčko u každé události zřetelně odlišuje uložené a neuložené. Aktualizovat přístupný název tlačítka a `aria-pressed`; nezáviset jen na barvě.
- [ ] **UX-006 – Počítadlo v menu:** u odkazu „Můj program“ se při 1+ uložených položkách zobrazí srdce s přesným počtem, při nule se indikátor skryje. Změna se propsuje po přidání, odebrání i načtení jiné stránky / F5.

## 5. Technické zásady

- Zachovat jednu konzistentní práci se seznamem uložených událostí v `localStorage` napříč stránkami.
- Zpracovat chybějící / poškozená uložená data bezpečně; nezobrazovat chybné hodnoty počítadla.
- Kliknutí na srdíčko musí fungovat myší i klávesnicí; fokus musí být vidět.
- Nevložit duplicitní ID události opakovaným klikáním. Počítadlo ukazuje počet **unikátních uložených událostí**, nikoli počet kliknutí.
- Při testování měnit data jen řízeně a nepovažovat fiktivní údaje o festivalu za skutečné.
- Neprovádět změny uvnitř `../prototype/`.

## 6. Ověření funkčnosti před dokončením

1. **Navigace:** `index.html → program.html → index.html#info`; ověřit aktivní položku na každé stránce i přímý odkaz.
2. **Doporučovač:** měnit více filtrů za sebou, resetovat, ověřit výsledky bez dalšího kliknutí.
3. **Oblíbené:** přidat degustaci a koncert na různých stránkách, ověřit oba stavy srdíček i počítadlo `2`.
4. **Perzistence:** F5, přechod na `muj-program.html`, odebrání jedné a pak poslední události; indikátor při nule zmizí.
5. **Responzivita:** šířky alespoň 320, 375, 390, 768 a 1024 px; zkontrolovat mobilní navigaci a přetékání.
6. **Přístupnost:** klávesnice, focus, popisky tlačítek, kontrast, sémantika a základní orientace čtečky.
7. **Regrese:** znovu projít scénáře TEST-001 a TEST-002 z `../docs/testing.md`.

Výsledky a případné chyby zapisovat do `../docs/testing.md`. U změn využívajících AI doplňovat `../docs/ai-usage.md`, u důležitých rozhodnutí `../docs/decisions.md`.

## 7. Třetí milník – rozdělení práce

**Cíl:** dokončit první funkční implementaci v `web/` a připravit podklady pro cvičení 4. Níže uvedené rozdělení je pracovní dohoda pro třetí milník. Stav úkolů se aktualizuje průběžně; žádný nedokončený úkol se neoznačuje za hotový bez funkčního ověření.

| Část práce | Odpovědný | Stav |
|---|---|---|
| Udržovat oddělený `prototype/` a vývojový `web/`, koordinovat integraci a odevzdání | Daniel | Probíhá |
| Opravit zvýraznění navigace a kotvy `#info` (UX-003) | Filip + Vladislav | K realizaci |
| Odebrat tlačítko spuštění doporučení, zachovat automatické přepočty a reset (UX-004) | Filip + Vladislav | K realizaci |
| Zvýraznit aktivní/neaktivní srdíčka událostí (UX-005) | Filip + Vladislav | K realizaci |
| Doplnit srdíčko s počtem událostí u „Můj program“ (UX-006) | Filip + Vladislav | K realizaci |
| Doladit responzivitu, sémantiku HTML, CSS a ovládání klávesnicí | Filip + Vladislav | K realizaci |
| Zapsat výsledky testů a případné nalezené chyby do `docs/testing.md` | Josef | K realizaci |
| Připravit `docs/progress-03.md`, aktualizovat evidenci AI a rozhodnutí | Josef | K realizaci |
| Sjednotit změny, zajistit podklady pro ukázku mobilu a desktopu a odevzdání | Daniel | K realizaci |

## 8. Postup prací

1. **Příprava:** Daniel ověří spuštění `web/` v Live Serveru a zachování `prototype/`.
2. **Vývoj UX:** Filip a Vladislav společně implementují UX-003 až UX-006 a související úpravy responzivity a přístupnosti. Změny ve společných JS/CSS souborech koordinují mezi sebou.
3. **Testování a dokumentace:** Josef zaznamená výsledky ověření, připraví `progress-03.md` a doplní příslušné záznamy. Technické podklady k implementaci dodají autoři změn.
4. **Integrace a předvedení:** Daniel zajistí sjednocení změn do `develop` a připraví demonstraci navigace, interaktivity a mobilního i desktopového zobrazení.

## 9. Povinný výstup `progress-03.md`

- Co je skutečně implementováno (stránky, funkce, data).
- **Aktuální best practices a trendy UX/designu a jak byly skutečně implementovány** (u každého bodu konkrétní součást webu, přínos a způsob ověření). Nezaměňovat plánovanou funkci za implementovanou.
- Co se změnilo oproti prototypu 2. milníku a proč.
- Jaké testy proběhly a s jakými výsledky.
- Jak byla využita AI, co bylo převzato/upraveno a **jak byly ověřeny její výstupy**.

Dokument průběžně vzniká jako `../docs/progress-03.md`; pro odevzdání na cvičení 4 se předá spolu se složkou `web/` a případným souborem prezentace podle pokynů vyučujícího.

## 10. Minimální požadavky ze zadání cvičení 4

Před odevzdáním musí být v `web/` **skutečně funkční** úvodní stránka, alespoň jedna obsahově odlišná stránka, hlavní navigace, responzivní mobile-first zobrazení, smysluplná interaktivita, sémantické HTML a odpovídající CSS/JavaScript. Na cvičení musí jít předvést mobil i desktop, navigaci a interaktivní funkce.

**Kritéria předání podle odpovědnosti:**

- **Filip + Vladislav:** dodat funkční UX-003 až UX-006 (viz oddíl 4), projít kontrolní scénáře z oddílu 6, upravit chyby, doložit provedené úpravy a testy Josefovi. Zkontrolovat nadpisovou hierarchii, významové HTML prvky, ovládání klávesnicí, focus, kontrast, popisky ovládacích prvků a zobrazení na mobilu i desktopu.
- **Josef:** doplnit ke každému testu výsledek do `../docs/testing.md` včetně problémů a oprav; připravit všech pět povinných částí `../docs/progress-03.md`, konkrétně zdokumentovat implementované UX/designové postupy a ověření AI; nepřisuzovat funkcím stav „hotovo“ bez podkladů.
- **Daniel:** sladit práci týmu, zajistit integraci na `develop`, ověřit přítomnost požadovaných souborů a připravit předvedení v rozsahu zadání. Zkontrolovat, že `prototype/` zůstal beze změn.

**Předání úkolu:** k Pull Requestu uvést stručně *co se změnilo, jak to spustit, co bylo otestováno a zda zbývá chyba*. Významné změny zapsat do `../docs/decisions.md`, případné použití AI do `../docs/ai-usage.md`. Testování patří do povinností všech autorů změn; Josef sjednocuje záznamy.

## 11. Pravidla spolupráce

Vývoj probíhá na větvích `feature/*` nebo `fix/*` založených z `develop`. Hotové změny se předávají přes Pull Request s krátkým popisem. `prototype/` zůstává nedotčený; offline export vznikne samostatně až z ověřené verze `web/`. Stav projektu sledujeme také v [hlavním README](../README.md).


## 12. Milník 4 – Review-ready verze

### Cíl a rozdělení práce

Dokončit tři obsahové stránky tak, aby jiný tým mohl nezávisle projít web, jeho obsah a klíčové scénáře. Všichni čtyři členové týmu pracují společně na všech třech stránkách a nesou společnou odpovědnost za jejich dokončení, integraci, testování, dokumentaci a přípravu odevzdání. Konkrétní organizaci práce, případné dílčí rozdělení úkolů a pořadí realizace si tým určí sám. Žádná stránka není předem přiřazena konkrétnímu členovi. Autoři změn dokumentují a testují vlastní práci a tým společně ověřuje výsledný web.

| Úkol | Navržené soubory | Odpovědnost | Stav |
|---|---|---|---|
| Účinkující | `ucinkujici.html`, `js/ucinkujici.js` | Celý tým | Implementováno |
| Degustace a regiony | `degustace.html`, `js/degustace.js` | Celý tým | Implementováno |
| Scény | `sceny.html`, `js/sceny.js` | Celý tým | Implementováno |
| Integrace, testování a dokumentace | společné soubory, `../docs/` | Celý tým | TEST-011–015 OK; TEST-016–018 101/101 OK; merge zbývá |

### Vizuální návrhy

| Stránka | Desktop (1440 px) | Mobil (390 px) |
|---|---|---|
| Účinkující | [Mockup](../docs/design/ucinkujici-desktop.png) | [Mockup](../docs/design/ucinkujici-mobil.png) |
| Degustace a regiony | [Mockup](../docs/design/degustace-a-regiony-desktop.png) | [Mockup](../docs/design/degustace-a-regiony-mobil.png) |
| Scény | [Mockup](../docs/design/sceny-desktop.png) | [Mockup](../docs/design/sceny-mobil.png) |

Návrhy jsou orientační, vycházejí ze současného HTML/CSS, dostupných obrázků a skutečných dat. Zobrazují jen vzorek obsahu. Ovládací prvky v obrázcích nejsou funkční; jde o návrh, nikoli implementaci. Chybějící fotografie jsou zastoupeny gradienty nebo označenými ilustračními obrázky. Externí webfonty nejsou v náhledech načteny, používají se náhradní fonty. Finální web zachová aktuální fonty a jednotný styl. Rozložení lze upravit po dohodě, pokud zůstane použitelné.

### 12.1 Účinkující

- [x] Vytvořit stránku se všemi 60 účinkujícími z `data.ucinkujici`.
- [x] Použít styl dlaždic z homepage (`.tile`, `.artist`, `.tile-text`, `.tiles-3`).
- [x] Doplnit reprezentativní obrázek každého účinkujícího (soubor podle normalizovaného názvu interpreta).
- [x] Uvést jméno, žánr, den, čas a scénu podle vazby `program[].ucinkujiciIds` a `scenaId`; zobrazit všechny relevantní termíny, pokud jich je více.
- [x] Umožnit přechod na odpovídající událost nebo vyfiltrovaný program; ověřit cílový odkaz.
- [x] Implementovat vyhledávání podle jména (scénář 2 ve specifikaci); filtry podle žánru a dne; všechny výsledky bez stránkování.
- [x] Zpřístupnit základní informace o interpretovi v detailu (např. rozbalovací karta, samostatný detail nebo jiná přístupná forma); nepřidávat neověřené biografické údaje.

### 12.2 Degustace a regiony (jedna stránka)

- [x] Vytvořit dvě logicky propojené sekce s navigací mezi nimi: regiony a degustace.
- [x] Zobrazit všech 10 regionů z `data.regiony`, jejich zemi, charakteristiku, víno, sýr a důvod párování.
- [x] Zobrazit všech 30 degustačních událostí z `data.program` podle typu `degustace_s_zivou_hudbou`; uvést region, datum, začátek/konec, scénu a hudební doprovod.
- [x] Propojit `parovaniId`, `regionId`, `vinoId`, `syrId` a `ucinkujiciIds`; neopakovat datový obsah ručně v HTML.
- [x] Použít regionální karty z homepage (`.tile`, `.tiles-4`) a navazující informační bloky; degustace vizuálně sladit s kartami programu.
- [x] Doplnit obrázky všech 10 regionů (soubor podle názvu regionu) a reprezentativní obrázky degustací. U opakovaného párování lze použít stejný obrázek, např. `par-01.jpg`, s jasnou vazbou na ID a zachováním existujících `event-XX.jpg`.
- [x] Umožnit přechod z regionu na související degustace a z degustace do programu. Zpřístupnit detail regionu a degustace podle scénáře 1 (forma detailu je na týmu). Doporučené filtry: region a den.
- [x] Nezaměnit opakované degustace stejného regionu za jednu událost: rozhoduje ID události.

### 12.3 Scény

- [x] Zobrazit obě scény z `data.sceny` (Hlavní hudební scéna a Degustační scéna).
- [x] Doplnit reprezentativní obrázky `hlavni-hudebni-scena.jpg` a `degustacni-scena.jpg`.
- [x] Uvést název, popis a umístění podle JSON; případný počet událostí vypočítat z `data.program`.
- [x] Použít větší prezentační bloky: desktop obrázek vedle textu, mobil obrázek nad textem.
- [x] Doplnit funkční odkaz na program příslušné scény. Areál je fiktivní, nevydávat vizualizace za reálné fotografie.

### 12.4 Společná pravidla

- [x] Zachovat společné barvy, typografii, navigaci, patičku, tlačítka a mobilní menu z `index.html`; opakovaně využívat `css/style.css`.
- [x] Zachovat mobile-first přístup; žádné vodorovné přetékání ani nečitelné texty. Zkontrolovat minimálně šířky 320, 390, 768 a 1440 px.
- [ ] Používat sémantické HTML, jeden hlavní nadpis, logickou hierarchii nadpisů, viditelný focus, ovládání klávesnicí, vhodné alt texty a kontrast odpovídající WCAG 2.0 AA.
- [x] Využívat `nactiData()` a existující sdílené funkce; změny společného JS/CSS koordinovat. Zachovat shodu `web/data.json` s kořenovým `data.json`.
- [ ] Obrázky ukládat lokálně do `images/`, optimalizovat velikost, používat konzistentní poměry stran a ořez. Existující obrázky znovu nevytvářet bez důvodu. Každá položka musí mít reprezentativní obrazový podklad a bezpečný fallback při chybě načtení.
- [ ] Evidovat zdroj, autora a licenci externích obrázků; u AI uvést nástroj, prompt, úpravy a ověření v `../docs/ai-usage.md`. AI ilustrace konkrétních interpretů nesmí být vydávány za jejich autentické fotografie. Nejasná licence není oprávnění k použití.
- [x] Aktualizovat navigaci na všech aktivních stránkách, odkazy z homepage a aktivní označení stránky; zajistit také zpětné odkazy z programu na účinkující, regiony/degustace a scény a z doporučovače na regionální produkty podle oddílu 4.4 specifikace. Ověřit a případně doplnit podporu parametrů URL či kotev v cílových stránkách; odstranit „brzy“ až po dokončení. Zachovat `prototype/`.
- [x] Nezavádět backend ani build proces; neměnit klíče localStorage nebo funkce osobního programu bez koordinace.

### 12.5 Kontrola před předáním

- [ ] Každá nová stránka funguje přes Live Server, nevykazuje chyby v konzoli, chybějící data nebo rozbité odkazy.
- [x] Ověřit počty a vazby zobrazených položek proti JSON, funkčnost navigace, filtrů a nulové výsledky, pokud jsou filtry implementovány.
- [ ] Ověřit mobil i desktop, klávesnici, kontrast, obrázky a případné dlouhé názvy.
- [x] Ověřit všechny čtyři klíčové scénáře ze specifikace: vyhledání degustace podle regionu (např. Burgundsko), vyhledání interpreta (např. Wohnout), osobní program a doporučovač. Minimum zadání jsou dva scénáře. Ověřit také synchronizaci srdíček, uložené preference, stav po F5 a filtrování programu.
- [x] Aktualizovat `../docs/testing.md` s jednoznačnými, dosud nepoužitými ID testů; nové ID přidělit až po kontrole existujících záznamů.
- [x] Zapsat rozhodnutí a AI evidenci.
- [x] Dokončit regresní ověření TEST-016 (92/92 OK, UX-007 a UX-008 uzavřeny).
- [x] Cílený retest UX-009 (TEST-017, 4/4 OK): odkazy z nadpisů koncertů a zvýraznění cílové scény.
- [x] Cílený retest UX-010 (TEST-018, 5/5 OK): stav srdíček, přesné odkazy degustací, odkazy z úvodu a synchronizace osobního programu mezi kartami.
- [ ] Doložit zdroje obrázků.
- [ ] Každý autor vytvoří PR do `develop`, popíše změny, provedené testy a zbývající nedostatky; jiný člen jej zkontroluje.
- [ ] Po integraci znovu otestovat celý web; připravit aktualizovaný offline export a ověřit spuštění dvojklikem, pokud je požadován. Vývojovou verzi nadále testovat přes HTTP.

**Stav k 2. 12. 2026:** TEST-011–015 prošly podle týmového protokolu. TEST-016 uzavřen 92/92 OK po opravě UX-008; TEST-017 a TEST-018 uzavřeny (4/4 a 5/5 OK); UX-007 až UX-010 ověřeny. Celkem TEST-016–018: 101/101 OK. Kontrast posouzen vizuálně, úplné měření WCAG zbývá. Nezaškrtnuté kontroly nejsou prohlášeny za dokončené.

### 12.6 Odevzdání cvičení 5

- Review-ready složka `web/`; druhému týmu ji předat spolu s `project-specification.md`.
- `../docs/progress-04.md`: aktuální stav, známé nedostatky, co a jak bylo testováno, použití AI a ověření jejích výstupů.
- Případně prezentace.

Web musí obsahovat všechny hlavní části, umožnit projít alespoň dva klíčové scénáře, mít funkční požadovanou interaktivitu, být použitelný na mobilu i desktopu, mít dostatečně kompletní obsah a data a nemít známé blokující chyby. Úkoly označujeme jako hotové až po skutečné implementaci a kontrole.
