
# Gurmánfest – Web Design

**Semestrální projekt | Akademický rok 2026/2027**

Webové stránky fiktivního gastronomického a hudebního festivalu zaměřeného na degustaci vín a sýrů pocházejících ze stejných geografických regionů, doplněného o koncerty českých hudebních skupin.

## Spuštění projektu

Aktuální vývojová verze webu je ve složce `web/`. Spouští se přes **Live Server** ve VS Code (otevřít kořen projektu a stránku `web/index.html`). Web používá načítání dat přes `fetch()`, proto se vývojová verze nespouští přímo přes `file://`.

- `prototype/` – zachovaná verze druhého milníku; také se spouští přes Live Server.
- `web/` – aktuální implementace od třetího milníku; další informace a úkoly jsou v [`web/README.md`](web/README.md).
- Offline export pro spuštění dvojklikem je řešen samostatně mimo běžnou vývojovou složku; do `web/` nezasahuje.
---

## 1. O projektu

| Položka | Hodnota |
|---|---|
| Typ projektu | Semestrální týmový projekt |
| Počet členů | 4 |
| Lokalita festivalu | Mikulov |
| Termín festivalu | 16.–18. 7. 2027 |
| Zaměření | Degustace vín a sýrů, česká hudba |
| Technologie | HTML, CSS, JavaScript, JSON |
| Verzování | Git + GitHub |

### Hlavní funkce webu

- Kompletní festivalový program.
- Filtrování podle dne, scény a žánru, vyhledávání podle textu.
- Doporučovač propojující degustaci s pozdějším koncertem.
- Seznam účinkujících a jejich profily.
- Přehled degustací podle geografických regionů.
- Informace o vínech a sýrech.
- Přehled festivalových scén.
- Osobní program s ukládáním vybraných událostí.
- Praktické informace pro návštěvníky.

## 2. Členové týmu

| Člen | Jméno a příjmení | GitHub | Odpovědnost v milníku 4 |
|---|---|---|---|
| Člen 1 | Daniel Bartoníček | [@Humpolec](https://github.com/Humpolec) | Společná týmová práce |
| Člen 2 | Filip Talián | [@TalosF](https://github.com/TalosF) | Společná týmová práce |
| Člen 3 | Vladislav Zahrabailau | [@Polearp](https://github.com/Polearp) | Společná týmová práce |
| Člen 4 | Josef Kovář | [@PePa24](https://github.com/PePa24) | Společná týmová práce |

V milníku 4 odpovídají všichni členové společně za dokončení všech tří stránek, integraci, testování a dokumentaci. Způsob interního rozdělení práce si tým stanoví sám; jednotlivé stránky nejsou předem přiřazeny konkrétním členům. GitHub Issues slouží ke koordinaci práce podle dohody týmu.

## 3. Harmonogram projektu

Projekt bude postupně realizován podle milníků stanovených v zadání předmětu.

| Milník | Hlavní výstup | Stav |
|---|---|---|
| Cvičení 2 | Projektová specifikace a datová základna | Hotovo |
| Cvičení 3 | Interaktivní prototyp | Hotovo |
| Cvičení 4 | Implementace webu | Hotovo |
| Cvičení 5 | Review-ready verze | Předáno k hodnocení |
| Cross-review | [Přijaté review](review/received-review.md) a [vyhodnocení](docs/decisions.md#dec-049) | Všechny 3 nálezy ověřeny v TEST-019 |
| Finální odevzdání | Web a [závěrečná dokumentace](documentation.md) | Odevzdání nepotvrzeno |

Přesné termíny odevzdání se řídí oficiálním zadáním a pokyny vyučujícího.

## 4. Aktuální stav projektu

### Milník 1 – Projektová specifikace a data

- [x] Koncept festivalu.
- [x] Účel webu.
- [x] Definice cílových skupin.
- [x] Informační architektura.
- [x] Uživatelské scénáře.
- [x] Schválení názvu festivalu.
- [x] Dokončení `data.json`.
- [x] Kontrola konzistence dat.
- [x] Týmová kontrola specifikace.
- [x] Příprava prezentace.
- [x] Odevzdání prvního milníku.

### Milník 2 – Interaktivní prototyp 

- [x] Návrh vzhledu a struktury.
- [x] Prototyp klíčových stránek.
- [x] Tři interaktivní funkce .
- [x] Průchod dvěma scénáři.
- [x] Testování.
- [x] Dokumentace.
- [x] Týmová konzultace nápadů a připomínek .
- [x] Příprava prezentace.
- [x] Odevzdání druhého milníku.

### Milník 3 – První funkční implementace webu

- [x] Založení pracovní verze ve složce `web/` z dokončeného prototypu.
- [x] Dokončení úprav navigace, doporučovače a oblíbených položek.
- [x] Kontrola responzivity, sémantiky a přístupnosti.
- [x] Otestování klíčových uživatelských scénářů v aktuální verzi.
- [x] Zpracování `docs/progress-03.md` včetně konkrétních UX/designových best practices a trendů, změn proti prototypu, testů a ověření výstupů AI.
- [x] Příprava ukázky mobilní a desktopové verze, navigace a interaktivity (případně souboru prezentace).
- [x] Odevzdání třetího milníku.

### Milník 4 – Review-ready verze (Cross Review)

- [x] Analýza aktuálního stavu a požadavků cvičení 5.
- [x] Příprava orientačních mockupů tří zbývajících stránek pro mobil a desktop.
- [x] Společná týmová dohoda o postupu a organizaci práce.
- [x] Dokončení stránky Účinkující.
- [x] Dokončení stránky Degustace a regiony.
- [x] Dokončení stránky Scény.
- [x] Doplnění ilustračních obrázků.
- [ ] Doložení původu a licencí jednotlivých obrazových podkladů.
- [x] Sjednocení navigace, obsahu, dat a vzhledu všech stránek.
- [x] Základní kontrola mobilu, desktopu, přístupnosti a interaktivity (TEST-011–015).
- [x] Závěrečné regresní ověření TEST-016 (92/92 OK; UX-007 a UX-008 opraveny a ověřeny; kontrast posouzen vizuálně).
- [x] Cílený retest UX-009 (TEST-017, 4/4 OK): odkazy z nadpisů koncertů a zvýraznění cílové scény.
- [x] Cílený retest UX-010 (TEST-018, 5/5 OK): stav srdíček, přesné odkazy degustací, odkazy z úvodu a synchronizace osobního programu mezi kartami.
- [ ] Samostatné měření kontrastu a úplná kontrola WCAG 2.0 AA.
- [x] Ověření všech čtyř klíčových scénářů podle specifikace (minimum zadání: dva) a odstranění blokujících chyb.
- [x] Aktualizace dokumentace a vytvoření `docs/progress-04.md`.
- [ ] Týmová kontrola a příprava review-ready verze.
- [x] Předání `web/` a `project-specification.md` druhému týmu na review.
- [ ] Odevzdání čtvrtého milníku (případně prezentace).

Podrobné zadání práce je v [`web/README.md`](web/README.md). Vizuální návrhy jsou v [`docs/design/`](docs/design/).

### Po přijetí cross-review

- [x] Vyhodnocení tří nálezů a úprava obou detailů i doporučovače (DEC-049).
- [x] Okamžitý posun na detail účinkujícího na mobilu i desktopu (DEC-050).
- [x] Technická část [TEST-019](docs/testing.md#test-019) a [závěrečná dokumentace](documentation.md).
- [x] Oprava návratu historií a sjednocení animací (DEC-051 a DEC-052). Závěrečný retest TEST-019 prošel ve všech čtyřech bodech.

Vyhledávání zůstává v Programu a Účinkujících. [TEST-020](docs/testing.md#test-020) byl ukončen po stažení doplňkové varianty.

## 5. Struktura projektu

Pracovní repozitář bude obsahovat povinné výstupy i pomocnou dokumentaci.

```text
Gurmánfest/
├── README.md
├── project-specification.md
├── data.json
├── documentation.md
│
├── prototype/              # zachovaná verze 2. milníku (Live Server)
├── web/                    # aktuální implementace (Live Server)
│   └── README.md
├── review/
│   └── received-review.md
│
├── docs/
│   ├── ai-usage.md
│   ├── decisions.md
│   ├── testing.md
│   ├── progress-02.md
│   ├── progress-03.md
│   ├── progress-04.md      # evidence 4. milníku
│   └── design/            # mockupy 4. milníku
│
└── .github/
```

Soubory a složky budou postupně vytvářeny podle aktuální fáze projektu.

## 6. GitHub workflow

Projekt používá následující systém větví:

| Větev | Účel |
|---|---|
| `main` | Čistá verze povinných výstupů |
| `develop` | Hlavní pracovní větev projektu |
| `feature/*` | Samostatné větve pro jednotlivé úkoly |
| `fix/*` | Opravy chyb |

### Postup práce

1. Vybrat nebo vytvořit GitHub Issue.
2. Vytvořit vlastní větev z `develop`.
3. Zpracovat úkol podle společné dohody týmu.
4. Průběžně dokumentovat práci, použití AI a důležitá rozhodnutí.
5. Provést commit se smysluplným popisem změn.
6. Vytvořit Pull Request do `develop`.
7. Nechat změny zkontrolovat jiným členem týmu.
8. Po schválení sloučit změny do `develop`.

Autor Pull Requestu nesmí být jediným kontrolorem svých vlastních změn.

V milníku 4 koordinaci práce a kontrolu plnění zajišťuje tým společně.

Větev `main` slouží pouze pro připravené odevzdávané výstupy. Ty se do ní přenášejí výběrově, nikoliv automatickým sloučením celé pracovní větve.

## 7. Dokumentace a používání AI

Všichni členové týmu jsou povinni průběžně zaznamenávat použití AI a důležitá projektová rozhodnutí.

Dokumentace musí vznikat současně s řešením jednotlivých úkolů, nikoliv až zpětně před odevzdáním milníku.

### Evidence AI – `docs/ai-usage.md`

U každého významného použití AI zaznamenat:

- Datum a autora.
- Použitý AI nástroj.
- Účel použití.
- Přesné znění promptu.
- Shrnutí získaného výstupu.
- Co bylo převzato, upraveno nebo odmítnuto.
- Způsob ověření výsledku.

### Projektová rozhodnutí – `docs/decisions.md`

Zaznamenávat zejména:

- Změny návrhu a architektury.
- Důvody jednotlivých rozhodnutí.
- Výsledky konzultací a testování.
- Dopady změn na další části projektu.

### Testování – `docs/testing.md`

Zapisovat průběh testů, nalezené problémy, provedené opravy a výsledky ověření.

## 8. Pravidla dokončení úkolu

Úkol lze označit jako dokončený, pokud:

- [ ] Odpovídá požadavkům zadání.
- [ ] Jeho výstup je dokončený.
- [ ] Byl zkontrolován nebo otestován.
- [ ] Použití AI bylo zdokumentováno, pokud byla AI použita.
- [ ] Důležitá rozhodnutí a změny jsou zaznamenány.
- [ ] Změny jsou uložené v Gitu.
- [ ] Pull Request byl zkontrolován jiným členem týmu.

## 9. Odevzdávání projektu

Povinné výstupy se odevzdávají podle aktuálního milníku a oficiálního zadání.

**GitHub `develop`:** Kompletní pracovní projekt včetně pomocných souborů.

**GitHub `main`:** Pouze soubory určené k odevzdání.

**Moodle:** Požadované výstupy konkrétního milníku. Pro cvičení 5 jde o review-ready složku `web/`, dokument `progress-04.md` a případně prezentaci. Druhému týmu se předává `web/` společně s `project-specification.md`. Dokument průběžně vedeme v `docs/`; při odevzdání ověříme požadované umístění a formát podle pokynů vyučujícího.

Pomocné soubory v pracovním repozitáři nejsou automaticky součástí finálního odevzdání.
