# Gurmánfest 2027 – závěrečná dokumentace

**Web Design · 2026/2027 · stav k 28. 12. 2026**  
Daniel Bartoníček, Filip Talián, Vladislav Zahrabailau a Josef Kovář

Gurmánfest je fiktivní festival v Mikulově ve dnech 16.–18. července 2027. Návštěvníci mohou vyhledat koncert, poznat regionální kombinace vína a sýra a sestavit si vlastní plán. Festival, areál, kontakty i rozpis vystoupení jsou součástí školního projektu. Fotografie jsou ilustrační.

## Spuštění a údržba

V kořeni projektu spusťte ve VS Code přes Live Server soubor `web/index.html`. Alternativně v kořenovém adresáři spusťte `python -m http.server 8000` a otevřete [úvodní stránku](http://localhost:8000/web/index.html). Web nevyžaduje sestavení ani aplikační server. Přes HTTP načítá JavaScript soubor `web/data.json`. Přímé otevření HTML z disku může blokovat načtení JSON. Pro zachování osobního programu používejte stejnou adresu a port.

[Specifikace](project-specification.md) popisuje cílové skupiny, informační architekturu a scénáře. [Prototyp](prototype/README.md) zachycuje druhý milník. Aktuální implementace je ve složce `web/`.

## Jak návštěvník používá web

| Scénář | Cesta a očekávaný výsledek |
|---|---|
| Vybrat degustaci | V sekci Degustace a regiony otevře Burgundsko. Uvidí víno, sýr, vysvětlení jejich kombinace a termíny degustací. |
| Najít skupinu | V Účinkujících vyhledá Wohnout. Detail ukáže fotografii, žánr a vystoupení. Odkaz vede do filtrovaného programu. |
| Sestavit osobní plán | V Programu zvolí den a srdíčkem uloží událost. V sekci Můj program ji najde i po obnovení stránky a může ji odebrat. |
| Získat doporučení | V části Co si dát k poslechu? vybere náladu, hudební žánr, nápoj nebo cílovou skupinu. Výsledek propojí region, degustaci a pozdější koncert téhož dne. Při chybějící přesné shodě web nabídne tři nejbližší tipy. |

V Programu návštěvník zadá jméno interpreta, region, víno nebo sýr a výsledky může dále omezit podle dne, scény a žánru. Na stránce Účinkující může hledat podle jména a otevřít detail interpreta.

Úvod obsahuje také vstupné a praktické informace. Stránka Scény vysvětluje umístění obou pódií a odkazuje na jejich program.

## Implementace a data

Sedm stránek používá HTML, společné styly v `web/css/style.css` a JavaScript bez sestavovacího procesu. Soubor `web/js/script.js` zajišťuje načítání dat, navigaci, programové karty a ukládání výběru. Modul `zanry.js` sjednocuje hudební kategorie. Jednotlivé stránky mají vlastní skripty.

- [Data festivalu](data.json) pokrývají 3 dny, 2 scény, 60 účinkujících, 30 koncertů a 30 degustací s živou hudbou. Deset regionů má po jedné kombinaci vína a sýra. Doporučovač pracuje s 20 tipy.
- Událost odkazuje na scénu a účinkující pomocí identifikátorů. Vazba `parovaniId` určuje region, víno a sýr. Odkaz na konkrétní událost používá parametr `akce`, aby se nezaměnily opakované degustace.
- Web čte [web/data.json](web/data.json). Kořenový soubor a webová kopie jsou shodné. Při změně programu je nutné upravit obě kopie.
- Filtry a seznam ID vybraných akcí se ukládají do `localStorage`. Výběr je vázaný na prohlížeč a adresu webu včetně portu. Otevřené karty na stejné adrese si změny osobního programu předávají přes událost `storage`.

## Návrh, přístupnost a dohledatelnost

Rozvržení vychází z úzkého displeje. Na širších obrazovkách přibývají sloupce karet. Web používá orientační prvky `nav` a `main`, odkaz pro přeskočení navigace, popisky formulářů a stav srdíček `aria-pressed`. Po otevření detailu přejde fokus na nadpis. Při omezení pohybu se zvýraznění rámečku nespustí.

### SEO, AEO a GEO

Při kontrole 28. 12. 2026 jsme porovnali zdrojové HTML bez JavaScriptu a obsah generovaný z JSON s doporučeními [Google pro generativní vyhledávání](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) a [Google pro weby s JavaScriptem](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

| Zjištění | Uplatnění na webu |
|---|---|
| Vyhledávače a asistenti mohou zpracovat různé fáze stránky. Bez spuštění skriptů byly v úvodu místo data a místa jen výpustky. | Titulek a popis úvodu uvádějí název, místo a datum už ve zdrojovém HTML. Samotné údaje v úvodním bloku, ceny a praktické informace doplňuje JavaScript z JSON. |
| Konkrétní a dohledatelné odpovědi pomáhají lidem i automatickým nástrojům. | Titulky a popisy se liší podle stránky. Každá stránka má jeden hlavní nadpis. Praktické informace člení nadpisy o místě, dopravě a otevírací době. Běžné odkazy s `href` vedou i na konkrétní scény a interprety. |
| Návštěvníci mohou hledat několika cestami. | Program a Účinkující zobrazují výsledky přímo pod filtry. Odkaz z detailu interpreta může otevřít Program předem filtrovaný pomocí parametru `hledat`. |
| Strojový popis musí souhlasit se skutečným obsahem. | Jedná se o fiktivní akci. Web to uvádí v patičce a nepublikuje fiktivní nabídky vstupenek jako reálné události v JSON-LD. |

Program a výsledky hledání potřebují JavaScript. Kontrolovali jsme obsah a odkazy, bez měření skutečné indexace nebo citování v odpovědích AI.

## Vývoj a spolupráce

| Etapa | Co se změnilo a proč |
|---|---|
| Specifikace a data | Ze čtyř scénářů vychází členění programu, interpretů a regionů. Jednoznačná ID umožnila spojit hudební a gastronomický program bez duplicity událostí. |
| Prototyp | Na mobilním rozložení se ověřilo sestavení osobního programu a získání doporučení. TEST-001 a TEST-002 ukázaly, že oba postupy šlo dokončit. |
| První implementace | Po kontrolách prototypu se doporučení začala měnit přímo při změně voleb. Počítadlo v navigaci a stav srdíček ukazují, co se uložilo. Předvolby se obnovují po návratu. |
| Příprava review | Přibyly dokončené stránky interpretů, regionů a scén. Společná programová karta sjednotila čas, místo i uložení akce. TEST-016 až TEST-018 odhalily mimo jiné problém s okrajem vstupenek a odkazy na opakované degustace. Odkaz na konkrétní blok nyní používá ID akce. |
| Po cvičení 6 | Tři připomínky v tabulce níže vedly ke změně detailů. Vlastní retest odhalil přerušené rolování a chybnou polohu při návratu historií. Po opravě byly znovu prověřeny také scény a omezení pohybu. |
| Kontrola finálního zadání | Vyzkoušeli jsme další vyhledávací pole na úvodu. Po prvním ručním průchodu jsme ho spolu se samostatnou stránkou výsledků odstranili, protože se překrývalo s hledáním v Programu a Účinkujících. |

Zůstaly stejné téma, místo, termín, regionální párování, čtyři scénáře a tři hlavní funkce. Zadání uvádí přibližnou hranici změn 15 % bez metody výpočtu. Uvádíme konkrétní rozdíly a jejich důvody.

Čtyřčlenný tým používal VS Code a Live Server. Úpravy v GitHubu procházely přes pracovní větve a pull requesty do `develop`, pro odevzdání slouží `main`. Ve čtvrtém milníku členové společně odpovídali za propojení stránek. Koordinátor ověřoval výsledky v prohlížeči. Kromě týmové kontroly proběhlo nezávislé hodnocení druhým týmem.

## Vyhodnocení cross-review

Druhý tým použil kognitivní průchod a Nielsenovy heuristiky. Dokončil všechny čtyři scénáře a nenašel kritickou chybu. [Původní posudek](review/received-review.md) zachycuje stav před úpravami.

| Připomínka | Závažnost | Rozhodnutí | Provedená změna / zdůvodnění odmítnutí |
|---|---|---|---|
| UX-011 · Není zřejmé, že se změnil vybraný interpret. | Významná | Přijato | Vínový název a zvýraznění rámečku na 1,5 s odlišují nový detail. Okamžitý posun zůstává funkční i při omezení animací. |
| UX-012 · Chybí obrázek skupiny nebo regionu. | Drobná | Přijato | Vedle názvu se používá stejná ilustrace jako v seznamu. Menší formát ponechává prostor pro termíny. |
| UX-013 · Poznámka o farmě a opakování odrůdy. | Drobná | Přijato | Text vysvětluje párování Ryzlinku vlašského s kozím sýrem. Detail i doporučovač vynechají odrůdu v závorce, pokud ji už obsahuje název. |

## Ověření a omezení

Tým v TEST-016 až TEST-018 potvrdil 92, 4 a 5 úspěšných kontrol. Součet 101 se vztahuje pouze k těmto třem testům. TEST-019 ověřil následné změny z cross-review včetně opravy posunu. Po opravě návratu historií a sjednocení animací koordinátor potvrdil všechny čtyři kontroly závěrečného retestu. TEST-019 je uzavřený (UX-011 až UX-015).

### Technická kontrola webu

Na sedmi stránkách jsme skriptem prověřili hlavní nadpisy, jazyk, metadata, místní odkazy, jedinečnost ID a popisky 13 polí. Při kontrole dat jsme ověřili vazby událostí na scény a interprety.

Podle [WCAG 2.0](https://www.w3.org/TR/WCAG20/) jsme z relativního jasu barev spočítali kontrast běžného textu. Tmavý text na krémové má 14,49 ∶ 1, doplňkový text na béžové 5,27 ∶ 1 a bílý na vínové 10,20 ∶ 1. U textů přes fotografie se může kontrast měnit podle obrázku a výřezu. Tyto hodnoty pro jednolité podklady tedy nelze vztáhnout na celý web.

Po TEST-019 jsme v kartách regionů nahradili obal nadpisu prvkem `div`. V TEST-021 jsme u všech deseti vygenerovaných karet ověřili strukturu nadpisu, zemi a návaznost na detail i filtr. Úplná validace HTML, ověření při zvětšení na 200 % a průchod se čtečkou obrazovky zůstávají otevřené. Z dílčích kontrol nelze vyvodit úplnou shodu s WCAG 2.0 AA.

## Použití AI

ChatGPT a Gemini pomáhaly s návrhem obsahu a ilustrací, strukturou dat, kódem, kontrolními scénáři a dokumentací. Příklady zadání jsou stručné parafráze průběžné práce.

| Zadání pro AI | Co jsme přijali, změnili a ověřili |
|---|---|
| Navrhni tři interaktivní funkce pro návštěvníky festivalu. | Vybrali jsme filtr, osobní program a doporučovač. Menu jsme do počtu funkcí nezahrnuli. Užitečnost jsme ověřovali průchodem scénáři. |
| Připrav návrh úvodu pro mobil i desktop. | Převzali jsme kompozici karet. Ilustrační ceny a názvy v mockupu jsme nahradili hodnotami ze specifikace a JSON. |
| Vyhodnoť připomínky k detailům a navrhni opravu posunu. | Původní návrh řešil jen mobil. Po opakování chyby na desktopu jsme jej rozšířili. Skutečné chování ověřil koordinátor včetně tlačítek Zpět a Vpřed. |
| Porovnej projekt se zadáním a prověř přístupnost. | Doplnili jsme dokumentaci a vyzkoušeli nové hledání. Po ručním průchodu jsme návrh dalšího pole a samostatné stránky nepřevzali. |

AI pomohla najít stejné opakování odrůdy na více místech. U posunu naproti tomu simulace ověřila volání funkce, ale nezachytila, kde po návratu skončil uživatel. Pro tento typ chyby má rozhodující váhu průchod v prohlížeči.
