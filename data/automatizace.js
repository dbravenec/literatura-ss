/* ==========================================================================
   SPŠ Mechatronika – Automatizace (AUT)
   Zpracováno podle školních podkladů (_zdroje/Automatizace):
   - Okruh 1: Číselné soustavy a datové typy
   - Okruh 2: Booleova algebra, Karnaughova mapa a sekvenční obvody
   - Okruh 3: PLC a SIMATIC S7-1200 (hardware, TIA Portal, instrukce, PROFINET, HMI)
   ========================================================================== */

window.AUTOMATIZACE_DATA = [
  {
    dil: 1,
    nazev: '1 · Číselné soustavy a datové typy',
    podnazev: 'Soustavy 10/2/8/16, převody a datové typy v PLC',
    kapitoly: [
      {
        id: 'aut1-soustavy',
        nazev: 'Číselné soustavy a jejich převody',
        podnazev: 'AUT 1.1 · Desítková, dvojková, osmičková a šestnáctková soustava',
        definice: 'Číselná soustava je množina symbolů s pravidly pro jednoznačné zobrazení čísel. V poziční soustavě o základu $z$ je hodnota každé číslice určena její pozicí a příslušnou váhou $z^i$.',
        body: [
          {
            nazev: 'Přehled základních pozičních soustav',
            popis: 'Desítková ($z=10$, symboly $0\\text{–}9$), dvojková / binární ($z=2$, symboly $0, 1$, nejmenší jednotka bit – základ číslicové techniky), osmičková ($z=8$, $0\\text{–}7$) a šestnáctková / hexadecimální ($z=16$, $0\\text{–}9, \\text{A–F}$, kde $\\text{A}=10, \\dots, \\text{F}=15$).'
          },
          {
            nazev: 'Převody mezi soustavami',
            popis: 'Z desítkové do soustavy $z$: metoda postupného dělení základem $z$ (zbytky čteme odzadu/zespodu) nebo metoda mocnin. Ze soustavy $z$ do desítkové: rozpis součtu číslic krát jejich váhy $z^i$ (příp. **Hornerovo schéma**). Blokové převody: $2 \\leftrightarrow 8$ ($8 = 2^3$) po **3 bitech**, $2 \\leftrightarrow 16$ ($16 = 2^4$) po **4 bitech** od řádové čárky.'
          },
          {
            nazev: 'MSB, LSB a praktické dekódování (RC-2000)',
            popis: 'MSB (Most Significant Bit) je bit s největší váhou vlevo, LSB (Least Significant Bit) má nejmenší váhu vpravo. 4bitové slovo se dekóduje na 1 HEX znak: `A=10 (1010)`, `B=11 (1011)`, `C=12 (1100)`, `D=13 (1101)`, `E=14 (1110)`, `F=15 (1111)`.'
          }
        ],
        vyhody: [
          'Dvojková soustava přímo odpovídá dvoustavové logice (0/1); šestnáctková umožňuje velmi kompaktní zápis dlouhých binárních slov s okamžitým převodem po 4 bitech'
        ],
        nevyhody: [
          'Binární zápis větších čísel je dlouhý a nepřehledný (vyžaduje zhruba $3{,}3\\times$ více číslic než desítkový)'
        ],
        vzorce: [
          {
            nazev: 'Obecný poziční rozvoj čísla o základu $z$',
            latex: 'X_z = \\sum_{i=-M}^{N} c_i \\cdot z^i',
            popis: '$c_i$ číslice na $i$-té pozici, $z$ základ soustavy ($2, 8, 10, 16$).'
          },
          {
            nazev: 'Příklady převodů ($16 \\to 10$ a $2 \\leftrightarrow 16$)',
            latex: '(\\text{E9A})_{16} = 14\\cdot 16^2 + 9\\cdot 16^1 + 10\\cdot 16^0 = (3738)_{10}, \\qquad (1011\\,0111)_2 = (\\text{B7})_{16}',
            popis: 'Každé 4 bity v bináru odpovídají právě jedné hexadecimální číslici.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-soustavy',
            nazev: 'Poziční číselné soustavy a rychlé převody ($10, 2, 8, 16$)',
            okruh: 'AUT 1 · Číselné soustavy',
            shrnuti: 'Princip pozičního zápisu, význam dvojkové a šestnáctkové soustavy v automatizaci a algoritmy převodů.',
            osnova: [
              'Definice poziční soustavy, základ $z$, váhy $z^i$, význam MSB a LSB.',
              'Převod $10 \\to 2$ (postupné dělení, zbytky odzadu) a $2/16 \\to 10$ (mocninný rozpis).',
              'Blokový převod $2 \\leftrightarrow 16$ po čtveřicích bitů a proč se v PLC používá HEX.'
            ],
            tip: 'Při převodu $2 \\to 16$ vždy rozděluj celé číslo po 4 bitech **zprava doleva** a chybějící bity vlevo doplň nulami.'
          }
        ]
      },
      {
        id: 'aut1-datove-typy',
        nazev: 'Datové typy v automatizaci a PLC',
        podnazev: 'AUT 1.2 · BOOL, BYTE, WORD, INT, DINT, REAL, TIME a STRING',
        definice: 'Datový typ určuje paměťovou velikost, způsob binárního uložení a číselný rozsah proměnné v paměti PLC. Správná volba typu zabraňuje přetečení a šetří paměť.',
        body: [
          {
            nazev: 'Bitové a neznaménkové typy',
            popis: '`BOOL` (1 bit: `0/1`, tlačítko, čidlo, relé), `BYTE` (8 bitů: $0\\text{–}255$), `WORD` / `UINT` (16 bitů: $0\\text{–}65\\,535$), `DWORD` / `UDINT` (32 bitů: $0\\text{–}4\\,294\\,967\\,295$).'
          },
          {
            nazev: 'Znaménková celá a desetinná čísla',
            popis: '`INT` (16 bitů: $-32\\,768$ až $+32\\,767$), `DINT` (32 bitů: cca $\\pm 2{,}1\\text{ mld.}$). Pro spojité fyzikální veličiny (teplota, tlak, průtok): `REAL` (32 bitů, IEEE 754, rozsah $\\pm 1{,}18\\cdot 10^{-38}$ až $\\pm 3{,}40\\cdot 10^{38}$) a `LREAL` (64 bitů).'
          },
          {
            nazev: 'Textové, časové typy a zápis konstant (TIA Portal)',
            popis: '`CHAR` (1 znak), `STRING[n]` (řetězec o max. délce $n$, např. `STRING[20]`). Čas: `TIME` (32b DWord, krok $1\\,\\text{ms}$, cca $\\pm 24\\text{ d }20\\text{ h }31\\text{ m}$, např. `T#5s`), `S5TIME` (`S5T#...`, 16b, krok $10\\,\\text{ms}$), `DATE` (`D#1990-1-1`), `TIME_OF_DAY` (`TOD#0:0:0.0`). Literály: binárně `2#0000_0000`, HEX `B#16#FF` / `W#16#FFFF` / `DW#16#FFFF_FFFF`, BCD `C#0`–`C#999`.'
          }
        ],
        vzorce: [
          {
            nazev: 'Číselné rozsahy pro $N$ bitů',
            latex: '\\text{Bez znaménka: } [0,\\; 2^N - 1], \\qquad \\text{Se znaménkem: } [-2^{N-1},\\; 2^{N-1} - 1]',
            popis: 'Pro 16 bitů ($N=16$): `WORD` $[0, 65\\,535]$, `INT` $[-32\\,768, +32\\,767]$.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-datove-typy',
            nazev: 'Přehled a volba datových typů v PLC',
            okruh: 'AUT 1 · Datové typy',
            shrnuti: 'Bitové, celočíselné, reálné, textové a časové datové typy v PLC včetně velikostí a praktického použití.',
            osnova: [
              'Role datového typu (paměťová velikost, rozsah, interpretace bitů).',
              'Rozdíl mezi bitovým shlukem (`WORD`/`DWORD`) a znaménkovým číslem (`INT`/`DINT`).',
              'Desetinná čísla `REAL`, časový typ `TIME` (`T#5s`) a text `STRING`.',
              'Konkrétní přiřazení k prvkům stroje (koncový spínač → `BOOL`, teplota → `REAL`, čítač kusů → `INT`/`DINT`).'
            ],
            tip: 'Nikdy nezaměňuj `WORD` (16 bitů jako bitová maska / neznaménkové číslo) a `INT` (16bitové znaménkové číslo pro matematiku).'
          }
        ]
      }
    ]
  },
  {
    dil: 2,
    nazev: '2 · Logické a sekvenční obvody',
    podnazev: 'Booleova algebra, Karnaughova mapa, klopné obvody RS/RST/D a sekvenční logika',
    kapitoly: [
      {
        id: 'aut2-booleova-algebra',
        nazev: 'Booleova algebra a základní logické funkce',
        podnazev: 'AUT 2.1 · AND, OR, NOT, NAND, NOR, XOR a De Morganovy zákony',
        definice: 'Booleova algebra pracuje s logickými proměnnými na dvouprvkové množině $\\{0, 1\\}$. Základní úplný soubor tvoří součet (OR), součin (AND) a negace (NOT), ze kterých lze složit libovolnou kombinační funkci.',
        body: [
          {
            nazev: 'Základní a odvozené logické funkce',
            popis: 'OR ($a+b$: výstup $1$, je-li alespoň jeden vstup $1$), AND ($a\\cdot b$: výstup $1$, jsou-li všechny vstupy $1$), NOT ($\\overline{a}$: negace). Univerzální hradla NAND ($\\overline{a\\cdot b}$) a NOR ($\\overline{a+b}$) – každým z nich samotným lze realizovat libovolný kombinační obvod. XOR ($a\\oplus b$: výstup $1$, pokud se vstupy liší).'
          },
          {
            nazev: 'Zákony Booleovy algebry a vyjádření funkcí',
            popis: 'Kombinační funkci lze vyjádřit 4 způsoby: **pravdivostní tabulkou** (se stavovým indexem $N$), **algebraickým výrazem**, **K-mapou** nebo **logickým schématem**. Zákony: doplněk, neutrálnost ($a+0=a, a\\cdot 1=a$), agresivnost ($a+1=1, a\\cdot 0=0$), dvojitá negace, absorpce ($a+ab=a$), distributivita a De Morganovy zákony (převod na čisté NAND nebo NOR).'
          }
        ],
        vzorce: [
          {
            nazev: 'De Morganovy zákony a dvojitá negace',
            latex: '\\overline{a + b} = \\overline{a}\\cdot\\overline{b}, \\qquad \\overline{a\\cdot b} = \\overline{a} + \\overline{b}, \\qquad \\overline{\\overline{a}} = a',
            popis: 'Pomůcka: „roztrhni pruh negace a změň znaménko ($+ \\leftrightarrow \\cdot$)“.'
          },
          {
            nazev: 'Realizace základních funkcí z univerzálních hradel NAND / NOR',
            latex: '\\text{NAND: } \\overline{a}=\\overline{a\\cdot a},\\; a\\cdot b=\\overline{\\overline{a\\cdot b}},\\; a+b=\\overline{\\overline{a}\\cdot\\overline{b}} \\qquad \\text{NOR: } \\overline{a}=\\overline{a+a},\\; a+b=\\overline{\\overline{a+b}},\\; a\\cdot b=\\overline{\\overline{a}+\\overline{b}}',
            popis: 'Pro $n$ vstupů má pravdivostní tabulka $2^n$ řádků; $a\\oplus b = \\overline{a}\\cdot b + a\\cdot\\overline{b}$.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-boole',
            nazev: 'Booleova algebra, De Morganovy zákony a univerzální hradla',
            okruh: 'AUT 2 · Kombinační logika',
            shrnuti: 'Základní logické funkce, pravdivostní tabulky, zákony úprav a realizace obvodů výhradně z NAND nebo NOR.',
            osnova: [
              'Úplný soubor logických funkcí (AND, OR, NOT) a odvozené funkce (NAND, NOR, XOR).',
              'Zákony Booleovy algebry (doplněk, absorpce, distributivita, De Morgan).',
              'Důkaz univerzálnosti hradel NAND a NOR (realizace NOT, AND, OR z jednoho typu hradla).'
            ],
            tip: 'U zkoušky uměj z hlavy nakreslit NOT z hradla NAND (spojením obou vstupů dohromady) a pomocí dvojité negace + De Morgana převést součet součinů na čistou NAND síť.'
          }
        ]
      },
      {
        id: 'aut2-karnaughova-mapa',
        nazev: 'Minimalizace logických funkcí – Karnaughova mapa',
        podnazev: 'AUT 2.2 · DNF/KNF, pravidlo sousednosti, smyčky a neurčité stavy',
        definice: 'Karnaughova mapa (K-mapa) je grafická metoda zápisu a minimalizace kombinačních logických funkcí (prakticky do 4 proměnných, tj. $2^4 = 16$ políček), která zjednodušuje logický obvod bez zdlouhavých algebraických úprav.',
        body: [
          {
            nazev: 'Úplná DNF, KNF a sekvenční K-mapa',
            popis: 'DNF (součet součinů): vypisuje se z řádků s $y = 1$ ($1$ přímá, $0$ negovaná; např. XOR: $\\overline{a}b + a\\overline{b}$). KNF (součin součtů): z řádků s $y = 0$ ($0$ přímá, $1$ negovaná; XOR: $(a+b)(\\overline{a}+\\overline{b})$). Pro **sekvenční úlohy** (např. řízení hladiny) se do vstupů K-mapy přidá předchozí stav $Y_n$ a minimalizuje se nový stav $Y_{n+1}$.'
          },
          {
            nazev: 'Pravidlo sousednosti a neurčité stavy X',
            popis: 'Při posunu o 1 políčko vodorovně či svisle se smí změnit právě jedna proměnná – pořadí na osách je `00, 01, 11, 10` (Grayův princip). Neurčitý stav `X` (kombinace nemůže nastat) můžeme podle potřeby zahrnout do smyčky jako `1` nebo vynechat jako `0`.'
          },
          {
            nazev: 'Pravidla tvorby smyček a čtení výsledku',
            popis: 'Smyčky jsou obdélníky/čtverce o rozměrech mocnin dvou ($1, 2, 4, 8$), volíme co největší smyčky i přes okraje/rohy mapy; smyčky se mohou překrývat, ale žádná nesmí být zbytečná. Proměnná, která se ve smyčce mění ($0 \\leftrightarrow 1$), vypadává.'
          }
        ],
        vzorce: [
          {
            nazev: 'Redukce proměnných ve smyčce velikosti $2^k$',
            latex: 'N_{\\text{buněk}} = 2^n, \\qquad \\text{smyčka } 2^k \\implies \\text{zůstává } (n - k)\\text{ proměnných}',
            popis: 'Např. u 4 proměnných dává smyčka 4 jedniček ($k=2$) jednoduchý člen o 2 proměnných.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-kmapa',
            nazev: 'Minimalizace logické funkce pomocí Karnaughovy mapy',
            okruh: 'AUT 2 · Minimalizace',
            shrnuti: 'Postup od pravdivostní tabulky přes sestavení K-mapy a tvorbu smyček až po minimální DNF a logické schéma.',
            osnova: [
              'Rozdíl mezi DNF (z jedniček) a KNF (z nul) a využití neurčitých stavů `X`.',
              'Podmínka sousednosti na osách (`00, 01, 11, 10`) a sousednost přes okraje mapy.',
              'Pravidla smyček mocnin 2 a pravidlo vypadávání proměnných.',
              'Ukázka kompletní minimalizace pro 3 nebo 4 proměnné.'
            ],
            tip: 'Nejčastější chyba u tabule je napsat na osu `00, 01, 10, 11` – vždy si pohlídej pořadí **`00, 01, 11, 10`**!'
          }
        ]
      },
      {
        id: 'aut2-sekvencni-obvody',
        nazev: 'Sekvenční obvody a klopné obvody (RS, RST, D)',
        podnazev: 'AUT 2.3 · Paměťové prvky, zpětná vazba, hrany, registry a děličky',
        definice: 'Výstup sekvenčního obvodu závisí nejen na okamžitých vstupech, ale i na jejich předchozí historii (vnitřním stavu $Y_n \\to Y_{n+1}$). Obvod obsahuje paměťovou část tvořenou zpětnými vazbami (klopné obvody).',
        body: [
          {
            nazev: 'Asynchronní vs. synchronní klopné obvody',
            popis: 'Asynchronní reagují okamžitě na změnu vstupů; synchronní jsou řízeny hodinovým vstupem `CL`/`C` (reagují na úroveň nebo přesněji na náběžnou/sestupnou hranu hodinového signálu).'
          },
          {
            nazev: 'Klopné obvody RS, RST a synchronní D',
            popis: '**RS:** `S=0, R=0` → $Q_n$ (paměť), `S=1, R=0` → `1`, `S=0, R=1` → `0`, `S=1, R=1` → zakázaný/hazardní (`X`). **RST:** při $C=0$ odpojí vstupy (paměť), ale **při $C=1$ se chová jako RS a hazard $R=S=1$ neodstraňuje**. Teprve **KO D** (invertor mezi $S$ a $R$, např. IO `MH 7474` s přídavnými asynchronními vstupy $R, S$) vyloučí $RS=00$ i $RS=11$; při aktivní hraně přepíše $Q_{n+1} = D$ (asynchronní D funguje jako zpožďovací člen ~20 ns).'
          },
          {
            nazev: 'Aplikace KO D a sekvenční funkce v PLC',
            popis: 'KO D tvoří 1bitový registr, kaskádou vzniká posuvný registr a zpětnou vazbou $\\overline{Q} \\to D$ vzniká dělička kmitočtu dvěma (T). Typické PLC aplikace: `TON` (zpožděný start ventilátoru VZT po nahřátí výměníku / rozložení rozběhu zátěží), `TOF` (doběh oběhového čerpadla / ventilátoru), `TP` (schodišťový automat).'
          }
        ],
        vzorce: [
          {
            nazev: 'Přechodové rovnice synchronního KO D a děličky kmitočtu',
            latex: 'Q_{n+1} = D \\;(\\text{při hraně } CL), \\qquad D = \\overline{Q}_n \\implies Q_{n+1} = \\overline{Q}_n',
            popis: 'Zpětná vazba $\\overline{Q} \\to D$ překlápí výstup při každém hodinovém impulsu ($f_{\\text{výst}} = f_{CL}/2$).'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-sekvencni',
            nazev: 'Sekvenční obvody, klopné obvody RS/RST/D a jejich využití',
            okruh: 'AUT 2 · Sekvenční logika',
            shrnuti: 'Rozdíl kombinačního a sekvenčního obvodu, odstranění zakázaného stavu u KO D a stavba registrů i děliček.',
            osnova: [
              'Kombinační vs. sekvenční obvod (zpětná vazba, stav $Y_n \\to Y_{n+1}$).',
              'Tabulka stavů KO RS a problém zakázaného stavu $R=S=1$.',
              'Princip synchronního KO D (invertor mezi $S$ a $R$, řízení hranou hodin).',
              'Praktické aplikace: paměťový a posuvný registr, dělička kmitočtu / bistabilní KO.'
            ],
            tip: 'Zdůrazni, proč je řízení **hranou** hodinového signálu (edge-triggered) bezpečnější než řízením úrovní – přepis proběhne v jediném přesném okamžiku bez zákmitů.'
          }
        ]
      }
    ]
  },
  {
    dil: 3,
    nazev: '3 · PLC a SIMATIC S7-1200',
    podnazev: 'Princip PLC, pracovní cyklus, HW S7-1200, TIA Portal (LAD/FBD), časovače, čítače, PROFINET a HMI',
    kapitoly: [
      {
        id: 'aut3-zaklady-plc',
        nazev: 'Základy automatizace, princip a pracovní cyklus PLC',
        podnazev: 'AUT 3.1 · Druhy PLC, cyklus Scan a výhody oproti reléové logice',
        definice: 'PLC (Programmable Logic Controller) je průmyslový počítač pro řízení technologických procesů v reálném čase, který pracuje v rychlých opakujících se cyklech (řádově milisekundy).',
        body: [
          {
            nazev: 'Rozdělení, odolnost a komponenty PLC',
            popis: 'Teoretickým základem je **technická kybernetika** (N. Wiener); první PLC byl **MODICON 084**. Oproti řídicím PC má PLC velký podíl binárních I/O a průmyslovou odolnost ($0\\text{–}55\\,{}^\\circ\\text{C}$, spec. $-25\\text{–}60\\,{}^\\circ\\text{C}$, vibrace, EMC, krytí až IP65, Ex). Stavba: sběrnice, zdroj, CPU, paměť, V/V moduly (po 8/16, stavové LED, výstupy reléové vs. tranzistorové), komunikační modul. Dělení: **mikro** (Mitsubishi Alpha 2, do ~16 I/O), **kompaktní** (S7-200, SIMATIC S7-1200) a **modulární** (SIMATIC S7-1500 – ns operace, failsafe `S7-1500F`, redundance).'
          },
          {
            nazev: '4 fáze pracovního cyklu PLC (Scan)',
            popis: '1. System scan (self-test, komunikace, časovače, přerušení) → 2. Input scan (synchronní načtení fyzických vstupů do obrazu procesních vstupů) → 3. Program scan (sekvenční vyhodnocení uživatelského programu shora dolů) → 4. Output scan (zápis výsledků na fyzické výstupy).'
          },
          {
            nazev: 'Standardní jazyky dle normy IEC',
            popis: 'Grafické: LAD (příčkový/kontaktní diagram), FBD (funkční bloky), SFC/GRAFCET (sekvenční krokové schéma – prvky: **kroky**, **přechodové podmínky**, **akce**). Textové: IL/STL (seznam instrukcí) a ST/SCL (strukturovaný text).'
          }
        ],
        vyhody: [
          'Změna logiky pouhým přeprogramováním bez přepojování vodičů, malé rozměry, simulace, online diagnostika a vysoká průmyslová odolnost oproti reléové logice'
        ],
        vzorce: [
          {
            nazev: 'Cyklické zpracování PLC',
            latex: '\\text{System scan} \\longrightarrow \\text{Input scan (I)} \\longrightarrow \\text{Program scan (OB1)} \\longrightarrow \\text{Output scan (Q)}',
            popis: 'Procesní obraz vstupů zaručuje, že vstupy mají po celou dobu jednoho cyklu jednoznačnou hodnotu.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-plc-cyklus',
            nazev: 'Architektura PLC, pracovní cyklus a výhody oproti reléové logice',
            okruh: 'AUT 3 · Základy PLC',
            shrnuti: 'Dělení PLC, podrobný popis 4 fází pracovního cyklu a význam obrazu procesních vstupů/výstupů.',
            osnova: [
              'Definice PLC a porovnání s klasickou reléovou/stykačovou logikou.',
              'Dělení PLC (mikro, kompaktní, modulární) a typy signálů (DI/DO 24 V DC, AI/AQ 0–10 V / 4–20 mA).',
              '4 fáze cyklu PLC a proč program pracuje s obrazem vstupů (Process Input Image).',
              'Přehled 5 standardních jazyků podle IEC.'
            ],
            tip: 'U cyklu PLC vždy zdůrazni význam *Process Input Image* – kdyby se fyzický vstup četl průběžně, mohl by se změnit uprostřed cyklu a vyvolat rozpor v logice.'
          }
        ]
      },
      {
        id: 'aut3-s7-hardware',
        nazev: 'Hardware, moduly a adresování paměti SIMATIC S7-1200',
        podnazev: 'AUT 3.2 · CPU 1211C–1214C, SM, SB, CM a adresování I/Q/M/DB',
        definice: 'SIMATIC S7-1200 je kompaktní modulární PLC řada Siemens s integrovaným napájením, portem PROFINET, digitálními V/V i 2 analogovými vstupy přímo na CPU, rozšiřitelná signálovými a komunikačními moduly.',
        body: [
          {
            nazev: 'Sestava hardwarových modulů a modely CPU S7-1200',
            popis: '**CPU 1211C** (6 DI / 4 DO / 2 AI, 25 kB RAM, 0 SM, 3 HSC), **1212C** (8/6/2, 25 kB, max. 2 SM, 4 HSC), **1214C** (14/10/2, 50 kB, max. 8 SM, 6 HSC); všechny mají napájení 24 V DC ($20{,}4\\text{–}28{,}8\\,\\text{V}$), 2× PWM (jen DC výstupy), 2 kB remanence, RTC (~10 dnů) a slot MC. Rozšíření: **CM** (max. 3 vlevo – RS232/485), **SB** (max. 1 na čele), **SM** (vpravo). Režimy **RUN** (zelená) / **STOP** (žlutá) a reset paměti **MRES** se ovládají v TIA Portal (bez HW přepínače).'
          },
          {
            nazev: 'Paměťové oblasti, systémové bity a bajtové adresování',
            popis: 'Jednotky: Bit (1 b), Byte (8 b), Word (16 b), DWord (32 b). Oblasti: `I/Q` (`I x.y, IB, IW, ID`), `PI/PQ` (periferie, jen `PIB/PIW/PID` – ne bitově!), `M` (`M x.y, MB, MW, MD`; remanentní uloženy do EEPROM/MMC), `DB/DI` (`DBX/DBB/DBW/DBD`), `L` (lokální). V konfiguraci CPU lze povolit **System Memory** (`FirstScan`, `AlwaysTRUE`, `AlwaysFALSE`) a **Clock Memory (CMB)** (periodické pulsy v merkerovém bajtu).'
          }
        ],
        zasady: [
          'Adresování je bajtové – při práci s 16bitovými (`MW`) nebo 32bitovými (`MD`) proměnnými hlídat nepřekrývání adres (např. `MW4` zabírá `MB4` a `MB5`, další volný Word je `MW6`).',
          'Při montáži na DIN lištu ponechat min. $25\\,\\text{mm}$ nad a pod PLC pro chlazení.'
        ],
        vzorce: [
          {
            nazev: 'Syntaxe adresování paměti SIMATIC S7-1200',
            latex: '\\text{Bit: } \\text{I}0.0,\\; \\text{Q}4.2,\\; \\text{M}5.1 \\qquad \\text{Word/DWord: } \\text{MW}4 = \\text{MB}4 \\parallel \\text{MB}5, \\quad \\text{MD}0 = \\text{MB}0\\dots\\text{MB}3',
            popis: 'Po `MW4` následuje nejdříve `MW6`, po `MD0` následuje nejdříve `MD4`.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-s7-hw',
            nazev: 'Hardwarová sestava a adresování paměti SIMATIC S7-1200',
            okruh: 'AUT 3 · SIMATIC S7-1200',
            shrnuti: 'Rozmístění modulů kolem CPU (CM vlevo, SB na CPU, SM vpravo), paměťové oblasti a pravidlo nepřekrývání bajtů.',
            osnova: [
              'Přehled modelů CPU 1211C / 1212C / 1214C a jejich integrovaných rozhraní (PROFINET, HSC, PWM, 2×AI).',
              'Rozšiřující moduly: CM (vlevo, max. 3), SB (na čele, max. 1), SM (vpravo, až 8).',
              'Paměťové oblasti (`I`, `Q`, `PI/PQ`, `M` včetně remanence, `DB`, `L`).',
              'Bajtové adresování a ukázka, proč se `MW4` a `MW5` překrývají.'
            ],
            tip: 'Pamatuj si orientaci kolem CPU: **CM vlevo** (komunikace), **SB na čele** (malé rozšíření bez šířky), **SM vpravo** (signálové moduly).'
          }
        ]
      },
      {
        id: 'aut3-tia-jazyky',
        nazev: 'Programování v TIA Portal – jazyky LAD/FBD a bloky OB/FC/FB/DB',
        podnazev: 'AUT 3.3 · RLO, PLC Tags, Watch table a struktura bloků',
        definice: 'TIA Portal (STEP 7 Basic) je jednotné prostředí pro HW konfiguraci, programování PLC i návrh HMI. Program se člení na sítě (Networks) a bloky; tok signálu v logice řídí bitový výsledek RLO (Result of Logic Operation).',
        body: [
          {
            nazev: 'Grafické jazyky LAD a FBD',
            popis: 'LAD (Ladder Diagram): kontaktní schéma s levou napájecí lištou, kontakty NO/NC, negací `NOT` (invertuje RLO) a cívkami (včetně samostatných `S`/`R`; XOR se skládá z NO a NC). FBD (Function Block Diagram): propojené funkční bloky (`AND`, `OR`, časovače, čítače).'
          },
          {
            nazev: 'Programové bloky (OB, DB, FB, FC)',
            popis: '`OB` (Organization Block) je rozhraní OS a programu – povinný `Main [OB1]` běží 1× za cyklus. `FC` (Function) nemá vlastní instanční paměť; `FB` (Function Block) má vlastní instanční `IDB` uchovávající statické proměnné mezi cykly. Globální `DB` ukládá sdílená data.'
          },
          {
            nazev: 'Pohledy TIA Portal, ladění a simulace',
            popis: 'Dva pohledy: **Portálový** (dle úloh) a **Projektový** (strom projektu, pracovní plocha, inspektor). Nástroje: `PLC Tags`, `Download` (PC → PLC) vs. `Upload` (PLC → PC, nemusí stáhnout HW konfiguraci), `Watch table`, `Cross-references` (`F8`), Online monitoring (zelená = `1`, modrá čárkovaná = `0`). V simulaci PLCSIM nelze přímo měnit fyzické vstupy `I` (testuje se přes `M` / Force table).'
          }
        ],
        vzorce: [
          {
            nazev: 'Realizace logických struktur v LAD',
            latex: 'Q_{\\text{OR-AND}} = (A + B)\\cdot(C + D), \\qquad Q_{\\text{XOR}} = (A\\cdot\\overline{B}) + (\\overline{A}\\cdot B)',
            popis: 'Sériové kontakty v LAD tvoří AND, paralelní větve tvoří OR.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-tia',
            nazev: 'TIA Portal, jazyky LAD/FBD a bloková struktura programu',
            okruh: 'AUT 3 · Programování PLC',
            shrnuti: 'Vývojový cyklus v TIA Portal, princip RLO v LAD/FBD a funkce organizačních, datových a funkčních bloků.',
            osnova: [
              'Prostředí TIA Portal: PLC Tags, Download vs. Upload, Watch table, Cross-references, Online monitoring.',
              'Porovnání LAD a FBD a význam RLO (Result of Logic Operation).',
              'Bloky: `Main [OB1]`, globální DB vs. instanční DB (IDB) přiřazený k `FB`, význam `FC`.'
            ],
            tip: 'Vysvětli jasně rozdíl mezi globálním DB (přístupný odkudkoli, strukturu tvoří programátor) a instančním DB (vzniká automaticky k FB a uchovává jeho interní stav mezi cykly).'
          }
        ]
      },
      {
        id: 'aut3-instrukce',
        nazev: 'Standardní instrukce PLC: časovače, čítače, SR/RS, MOVE a matematika',
        podnazev: 'AUT 3.4 · TP/TON/TOF, CU/CD, SR/RS, hrany (P)/(N), MOVE, komparátory a matematika',
        definice: 'Standardní instrukce realizují časové zpoždění, čítání událostí, paměťové klopné funkce s definovanou prioritou a jednocylkovou detekci změny logického stavu.',
        body: [
          {
            nazev: 'Časovače (TP, TON, TOF)',
            popis: '`TP` (Generate pulse): vygeneruje na výstupu $Q$ impuls přesné délky $T$. `TON` (zpožděné zapnutí): $Q=1$ až po uplynutí času $T$, pokud `IN` zůstává v `1`. `TOF` (zpožděné vypnutí): po přechodu `IN` $1\\to 0$ drží výstup $Q=1$ ještě po dobu $T$. Čas se zadává formátem `TIME` (`T#5s`, krok $1\\,\\text{ms}$).'
          },
          {
            nazev: 'Čítače (CU, CD, CUD)',
            popis: 'Náběžná hrana na `CU` přičte $1$, na `CD` odečte $1$; aktuální hodnota se čte na výstupu `CV` (ve skriptech rozsah $0\\text{–}999$). Výstup je `0` při nulové hodnotě a `1` při nenulové.'
          },
          {
            nazev: 'Klopné obvody SR/RS a detekce hran (P)/(N)',
            popis: '`SR` (Set-Reset) vyhodnocuje `R` jako poslední → při `S=R=1` má prioritu **Reset** ($Q=0$). `RS` (Reset-Set) vyhodnocuje `S` jako poslední → při `S=R=1` má prioritu **Set** ($Q=1$). Detekce náběžné `(P)` ($0\\to 1$) a sestupné `(N)` ($1\\to 0$) hrany trvá přesně 1 cyklus PLC a pomocný bit je nutné ukládat do merkeru `M` (bit v globálním DB může selhávat).'
          },
          {
            nazev: 'Přesun dat (MOVE), komparátory a matematické instrukce',
            popis: '**`MOVE`**: kopíruje `BYTE/WORD/DWORD` mezi operandy shodného typu. **Komparátory**: `==`, `<>`, `>`, `<`, `>=`, `<=` nad shodnými typy `INT`/`DINT`/`REAL` (při splnění `RLO = 1`). **Matematika**: `ADD`, `SUB`, `MUL`, `DIV` (`INT/DINT/REAL`), dále `MOD` (zbytek, `DINT`), `ABS`, `SQRT` a goniometrické `SIN/COS/TAN` + `ASIN/ACOS/ATAN` (`REAL`, **úhly v radiánech**). Typické úlohy: rozběh motoru $Y/\\Delta$, pulzní generátor, semafor.'
          }
        ],
        zasady: [
          'Do pomocného merkeru detekce hrany (např. `M5.0`) se nesmí nikde jinde v programu zapisovat.',
          'Prioritu bloků `SR` a `RS` určuje poslední písmeno (v důsledku cyklického vyhodnocení).'
        ],
        vzorce: [
          {
            nazev: 'Priorita klopných obvodů SR / RS a detekce hran',
            latex: '\\text{SR: } Q_k = \\overline{R}\\cdot(S + Q_{k-1}), \\qquad \\text{RS: } Q_k = S + (\\overline{R}\\cdot Q_{k-1})',
            popis: 'Náběžná hrana `(P)`: $(X_k = 1) \\land (X_{k-1} = 0)$; sestupná `(N)`: $(X_k = 0) \\land (X_{k-1} = 1)$.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-instrukce',
            nazev: 'Časovače (TP/TON/TOF), čítače, SR/RS a detekce hran v PLC',
            okruh: 'AUT 3 · Instrukce PLC',
            shrnuti: 'Časové diagramy časovačů, princip čítání, priorita SR vs. RS a jednocylková detekce hran.',
            osnova: [
              'Časové diagramy `TP`, `TON` a `TOF` (včetně přerušení vstupu `IN` před vypršením času).',
              'Čítače nahoru/dolů (`CU`, `CD`, `CUD`) a výstup `CV`.',
              'Porovnání `SR` (priorita Reset) a `RS` (priorita Set) na základě cyklu PLC.',
              'Detekce náběžné `(P)` a sestupné `(N)` hrany – proč potřebuje pomocný bit `M`.'
            ],
            tip: 'Skvělá mnemotechnická pomůcka: u **`SR`** i **`RS`** vyhrává při současné jedničce na obou vstupech vždy **druhé písmeno** (`SR` → Reset, `RS` → Set).'
          }
        ]
      },
      {
        id: 'aut3-analog-profinet-hmi',
        nazev: 'Analogové vstupy, komunikace PROFINET a panely HMI',
        podnazev: 'AUT 3.5 · Integrované AI, IP adresování PROFINET a SIMATIC HMI Basic PN',
        definice: 'SIMATIC S7-1200 zpracovává spojité analogové signály přes integrované vstupy AI či moduly SM/SB a komunikuje s programovacím PC, dalšími PLC i dotykovými operátorskými panely HMI přes jednotné rozhraní PROFINET/LAN.',
        body: [
          {
            nazev: 'Analogové signály, škálování a funkce HSC / PWM',
            popis: 'Standardní průmyslové signály jsou $0\\text{–}10\\,\\text{V}$ (2 integrované AI na CPU S7-1200) a $4\\text{–}20\\,\\text{mA}$; surová hodnota ($0\\text{–}27\\,648$) se převádí na fyzikální veličinu bloky **`NORM_X`** a **`SCALE_X`**. Vestavěné technologické funkce: **HSC** (rychlý čítač až 100 kHz pro enkodéry nezávisle na cyklu PLC) a **PWM** (2 generátory s nastavitelnou střídou u CPU s DC výstupy).'
          },
          {
            nazev: 'Síťová komunikace PROFINET/LAN a sériové protokoly',
            popis: 'Integrovaný Ethernet/PROFINET port slouží pro programování, diagnostiku, HMI i výměnu dat mezi CPU (**T-bloky**: TCP/IP, ISO-on-TCP). Přes moduly `CM 1241` (RS232/RS485) podporuje **PtP**, **USS** (měniče Siemens) a **Modbus RTU** (Master/Slave). V `Devices & Networks` se nastavuje IP adresa a maska podsítě (`Accessible devices`).'
          },
          {
            nazev: 'Operátorské panely SIMATIC HMI Basic PN',
            popis: 'Dotykové/tlačítkové panely řady Basic PN (`KTP 400`, `KTP 600`, `KTP 1000`, `TP 1500` s krytím IP65) slouží k vizualizaci, ovládání a signalizaci poruch. V TIA Portal sdílejí společnou databázi proměnných (`PLC Tags`) s PLC.'
          }
        ],
        zasady: [
          'Všichni účastníci v síti PROFINET (PC, PLC, HMI) musí mít jedinečnou IP adresu ve stejné podsíti – kolize IP znemožní komunikaci.',
          'U analogových vstupů v průmyslovém prostředí aktivovat HW filtraci rušení.'
        ],
        vzorce: [
          {
            nazev: 'Podmínka komunikace v síti PROFINET',
            latex: '(\\text{IP}_{\\text{PLC}} \\neq \\text{IP}_{\\text{PC}} \\neq \\text{IP}_{\\text{HMI}}) \\land \\text{shodná maska podsítě}',
            popis: 'Jediné rozhraní PROFINET a jeden software (TIA Portal) obsluhují programování, diagnostiku i HMI.'
          }
        ],
        maturita: [
          {
            id: 'mat-aut-profinet-hmi',
            nazev: 'Analogové V/V, síť PROFINET a integrace HMI v TIA Portal',
            okruh: 'AUT 3 · Komunikace a HMI',
            shrnuti: 'Zpracování analogových signálů, zásady adresování v síti PROFINET a propojení PLC s operátorským panelem HMI.',
            osnova: [
              'Analogové kanály S7-1200 (2×AI na CPU, SM/SB) a nastavení filtrace rušení v HW konfiguraci.',
              'Role rozhraní PROFINET/LAN, nastavení unikátních IP adres a vyhledání `Accessible devices`.',
              'Panely SIMATIC HMI Basic PN (KTP/TP, IP65) a výhoda sdílených `PLC Tags` v jednom projektu TIA Portal.'
            ],
            tip: 'Zdůrazni hlavní výhodu ekosystému TIA Portal: PLC i HMI se konfigurují v jednom projektu, sdílejí stejnou tabulku tagů a komunikují po stejném PROFINET kabelu.'
          }
        ]
      }
    ]
  }
];
