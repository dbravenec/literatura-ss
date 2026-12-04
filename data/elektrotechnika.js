/* ==========================================================================
   SPŠ Mechatronika – Elektrotechnika (ELT)
   Zpracováno podle školních podkladů (_zdroje/Elektrotechnika a _zdroje/Elektrotechnicka mereni):
   - Okruh 1: Stejnosměrné obvody a základy elektrotechniky
   - Okruh 2: Elektrostatické pole a kondenzátory
   - Okruh 3: Magnetické pole, indukce a cívky
   - Okruh 4: Střídavé obvody (R, L, C, RC, RL, RLC)
   - Okruh 5: Výkon, třífázová soustava, přenos energie a elektrické stroje
   - Okruh 6: Elektrotechnická měření (teorie měření, přístroje, metody, VA, usměrňovače)
   ========================================================================== */

window.ELEKTROTECHNIKA_DATA = [
  {
    dil: 1,
    nazev: '1 · Stejnosměrné obvody',
    podnazev: 'Veličiny, náboj, Ohmův zákon, rezistory, Kirchhoffovy zákony, děliče a řešení obvodů',
    kapitoly: [
      {
        id: 'elt1-zaklady',
        nazev: 'Veličiny, stavba hmoty, elektrický náboj a elektrické pole',
        podnazev: 'ELT 1.0–1.03 · Základy elektrotechniky',
        definice: 'Elektrický náboj $Q$ je základní vlastnost elementárních částic (proton $+$, elektron $-$). Kolem náboje vzniká elektrické pole (v klidu elektrostatické, v pohybu elektromagnetické). Elektrické napětí $U$ je práce $W$ potřebná k přemístění jednotkového náboje mezi dvěma body pole.',
        body: [
          {
            nazev: 'Soustava SI a dekadické předpony',
            popis: '7 základních jednotek ($\\text{m, kg, s, A, K, mol, cd}$) a doplňkové ($\\text{rad, sr}$). Předpony: $\\text{p}\\,(10^{-12})$, $\\text{n}\\,(10^{-9})$, $\\mu\\,(10^{-6})$, $\\text{m}\\,(10^{-3})$, $\\text{k}\\,(10^{3})$, $\\text{M}\\,(10^{6})$, $\\text{G}\\,(10^{9})$, $\\text{T}\\,(10^{12})$.'
          },
          {
            nazev: 'Bohrův model atomu a valenční vrstva',
            popis: 'Jádro tvoří protony a neutrony, obal záporné elektrony ve vrstvách. O elektrické vodivosti látky rozhoduje vazba elektronů v poslední neuzavřené (valenční) vrstvě.'
          },
          {
            nazev: 'Vodiče, izolanty a polovodiče',
            popis: 'Vodiče ($\\text{Cu, Al, Ag, Au}$) mají volný elektronový plyn. Izolanty (sklo, plasty, vzduch, olej) mají elektrony pevně vázány; při překročení elektrické pevnosti nastává průraz. Polovodiče ($\\text{Si, Ge}$) uvolňují dodáním energie páry elektron–díra (při zániku nastává rekombinace).'
          }
        ],
        zasady: [
          'Zákon zachování, kvantování a invariantnosti náboje: náboj nelze vytvořit ani zničit, je celočíselným násobkem $e$ a nezávisí na rychlosti nosiče.',
          'Souhlasné náboje se odpuzují, opačné se přitahují; při výpočtech vždy převádět předpony do základních jednotek SI.'
        ],
        vzorce: [
          {
            nazev: 'Kvantování náboje a vztah k proudu',
            latex: 'Q = n\\cdot e, \\qquad Q = I\\cdot t \\quad (1\\,\\text{Ah} = 3\\,600\\,\\text{C})',
            popis: 'Elementární náboj $e = 1{,}602\\cdot 10^{-19}\\,\\text{C}$, $Q$ náboj ($\\text{C}$), $I$ proud ($\\text{A}$), $t$ čas ($\\text{s}$).'
          },
          {
            nazev: 'Elektrické napětí a práce pole',
            latex: 'U = \\frac{W}{Q} \\implies W = U\\cdot Q',
            popis: '$U$ napětí ($\\text{V}$), $W$ práce ($\\text{J}$), $Q$ přenesený náboj ($\\text{C}$).'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-zaklady',
            nazev: 'Stavba hmoty, elektrická vodivost látek a základní zákony náboje',
            okruh: 'ELT 1 · Základy',
            shrnuti: 'Vysvětlení elektrické vodivosti přes valenční vrstvu atomu, rozdíl vodič/izolant/polovodič a definice náboje a napětí.',
            osnova: [
              'Soustava SI, základní elektrotechnické veličiny a dekadické předpony.',
              'Bohrův model atomu a role valenčních elektronů.',
              'Vodiče (elektronový plyn), izolanty (průraz pevný vs. plynný/kapalný), polovodiče (elektron–díra, rekombinace).',
              'Tři zákony náboje ($Q = n\\cdot e$, $Q = I\\cdot t$) a definice napětí ($U = W/Q$).'
            ],
            tip: 'Zdůrazni rozdíl průrazu u pevného izolantu (nevratné propálení) oproti plynnému či kapalnému (po odeznění výboje se izolační schopnost obnoví).'
          }
        ]
      },
      {
        id: 'elt1-ohm-rezistor',
        nazev: 'Ohmův zákon, rezistor, práce a výkon elektrického proudu',
        podnazev: 'ELT 1.04–1.06 · Rezistory, Jouleovo teplo a účinnost',
        definice: 'Elektrický proud $I$ je uspořádaný pohyb nosičů náboje (dohodnutý směr od $+$ k $-$, elektrony od $-$ k $+$). Ohmův zákon říká, že při konstantní teplotě je proud vodičem přímo úměrný napětí ($I = U/R$). Veškerá energie zmařená na odporu se mění v Jouleovo-Lenzovo teplo.',
        body: [
          {
            nazev: 'Druhy rezistorů',
            popis: 'Pevné (drátové, uhlíkové/vrstvové – značení kódem nebo 4/5 barevnými proužky), proměnné (potenciometry, reostaty, trimry) a speciální senzorové (termistor, varistor, fotorezistor).'
          },
          {
            nazev: 'Vlastnosti reálného rezistoru',
            popis: 'Odpor závisí na materiálu a geometrii ($R = \\rho l/S$) i na teplotě. Reálný rezistor má omezenou výkonovou zatížitelnost, elektrickou pevnost a při vysokých frekvencích parazitní sériovou indukčnost a paralelní kapacitu.'
          },
          {
            nazev: 'Teplotní závislost odporu',
            popis: 'U kovů odpor s teplotou roste ($\\alpha > 0$) kvůli silnějšímu kmitání krystalické mřížky; u uhlíku, polovodičů a elektrolytů odpor s teplotou klesá ($\\alpha < 0$).'
          }
        ],
        zasady: [
          'Ztráty na vedení rostou s druhou mocninou proudu ($P_z = R_v I^2$), proto se energie na dálku přenáší při vysokém napětí a malém proudu.',
          'Účinnost $\\eta = P_2 / P_1$ je u reálných zařízení vždy menší než $1$ ($100\\,\\%$).'
        ],
        vyhody: [
          'Přenos při vysokém napětí výrazně snižuje tepelné ztráty ($P_z \\sim I^2$), úbytek napětí i průřez vodičů',
          'Teplotní závislost odporu lze využít u odporových teploměrů a termistorů'
        ],
        nevyhody: [
          'Vysoké napětí vyžaduje nákladnou izolaci a přísná bezpečnostní opatření',
          'Zahřívání vodičů v obvodu mění jejich odpor a může poškodit součástku při překročení výkonové zatížitelnosti'
        ],
        vzorce: [
          {
            nazev: 'Ohmův zákon, odpor a vodivost vodiče',
            latex: 'I = \\frac{U}{R}, \\qquad R = \\rho\\frac{l}{S}, \\qquad G = \\frac{1}{R} = \\gamma\\frac{S}{l} \\quad \\left(\\gamma = \\frac{1}{\\rho}\\right)',
            popis: '$\\rho$ rezistivita ($\\Omega\\cdot\\text{m}$), $\\gamma$ měrná vodivost ($\\text{S}\\cdot\\text{m}^{-1}$), $G$ vodivost ($\\text{S}$).'
          },
          {
            nazev: 'Teplotní závislost odporu',
            latex: 'R = R_0\\,(1 + \\alpha\\,\\Delta t)',
            popis: '$\\alpha$ teplotní součinitel odporu ($\\text{K}^{-1}$), $\\Delta t = t - t_0$ změna teploty ($\\text{K}$ nebo $\\,{}^\\circ\\text{C}$).'
          },
          {
            nazev: 'Práce, výkon, ztráty vedení a účinnost',
            latex: 'W = U I t = R I^2 t, \\qquad P = U I = R I^2 = \\frac{U^2}{R}, \\qquad P_z = R_v I^2, \\qquad \\eta = \\frac{P_2}{P_1}',
            popis: '$1\\,\\text{kWh} = 3{,}6\\,\\text{MJ}$, $U_v = R_v I$ úbytek napětí na vedení.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-ohm',
            nazev: 'Ohmův zákon, rezistory, teplotní závislost a elektrický výkon',
            okruh: 'ELT 1 · Stejnosměrné obvody',
            shrnuti: 'Základní zákon obvodů, konstrukce a parazitní vlastnosti rezistorů, Jouleovo teplo a význam přenosu při VN.',
            osnova: [
              'Elektrický obvod, konvenční směr proudu vs. pohyb elektronů, Ohmův zákon (podmínka stálé teploty).',
              'Druhy rezistorů (pevné, proměnné, speciální), výpočet $R = \\rho l/S$ a teplotní závislost ($\\alpha > 0$ vs. $\\alpha < 0$).',
              'Práce, výkon, Jouleovo-Lenzovo teplo ($P = RI^2$), účinnost $\\eta$ a důvod přenosu při vysokém napětí.'
            ],
            tip: 'Při definici Ohmova zákona vždy vyslov podmínku „při konstantní teplotě“ – bez ní má například žárovka nelineární VA charakteristiku.'
          }
        ]
      },
      {
        id: 'elt1-kirchhoff-delice',
        nazev: 'Kirchhoffovy zákony, spojení rezistorů a děliče',
        podnazev: 'ELT 1.07–1.09 · Uzly, smyčky, předřadník a bočník',
        definice: '1. Kirchhoffův zákon (zachování náboje): algebraický součet proudů v uzlu je nula. 2. Kirchhoffův zákon (zachování energie): algebraický součet napětí v uzavřené smyčce je nula. Sériové a paralelní spojení rezistorů tvoří základ děličů napětí a proudu.',
        body: [
          {
            nazev: 'Sériové vs. paralelní spojení rezistorů',
            popis: 'Sériově: stejný proud ($I = I_1 = I_2$), napětí se dělí, výsledný odpor je větší než největší dílčí. Paralelně: stejné napětí ($U = U_1 = U_2$), proud se dělí, výsledný odpor je menší než nejmenší dílčí.'
          },
          {
            nazev: 'Dělič napětí (nezatížený a zatížený) a dělič proudu',
            popis: 'V sériovém děliči se napětí dělí v přímém poměru odporů; připojení zátěže $R_Z$ paralelně k $R_2$ snižuje výstupní napětí $U_2$. V paralelním děliči se proud dělí v obráceném poměru odporů.'
          },
          {
            nazev: 'Předřadník voltmetru a bočník ampérmetru',
            popis: 'Předřadník $R_P$ připojený sériově k voltmetru zvětšuje napěťový rozsah $n$-krát. Bočník $R_B$ připojený paralelně k ampérmetru zvětšuje proudový rozsah $n$-krát.'
          }
        ],
        vyhody: [
          'Odporový dělič je jednoduchý a levný způsob získání referenčního napětí'
        ],
        nevyhody: [
          'Odporový dělič se nehodí pro napájení větších zátěží – má tepelné ztráty a jeho výstupní napětí klesá se zátěží'
        ],
        vzorce: [
          {
            nazev: '1. a 2. Kirchhoffův zákon',
            latex: '\\sum_{k} I_k = 0 \\;\\left(\\sum I_{\\text{vst}} = \\sum I_{\\text{vyst}}\\right), \\qquad \\sum_{k} U_k = 0',
            popis: '1. KZ platí pro každý uzel, 2. KZ pro každou uzavřenou smyčku.'
          },
          {
            nazev: 'Sériové a paralelní spojení rezistorů',
            latex: 'R_s = \\sum_{i=1}^{n} R_i, \\qquad \\frac{1}{R_p} = \\sum_{i=1}^{n} \\frac{1}{R_i}, \\qquad R_{12} = \\frac{R_1 R_2}{R_1 + R_2}',
            popis: 'Zjednodušený vzorec $R_{12}$ platí pro dvojici paralelně spojených rezistorů.'
          },
          {
            nazev: 'Dělič napětí (nezatížený, zatížený) a dělič proudu',
            latex: 'U_2 = U\\frac{R_2}{R_1+R_2}, \\qquad U_{2,\\text{zat}} = U\\frac{R_2 R_Z}{R_1 R_2 + R_1 R_Z + R_2 R_Z}, \\qquad I_2 = I\\frac{R_1}{R_1+R_2}',
            popis: 'U zatíženého děliče stačí nahradit $R_2 \\parallel R_Z$ jedním odporem $R_{2Z}$.'
          },
          {
            nazev: 'Předřadník voltmetru ($R_P$) a bočník ampérmetru ($R_B$)',
            latex: 'n_U = \\frac{U}{U_V} = \\frac{R_P + R_V}{R_V}, \\qquad n_I = \\frac{I}{I_A} = \\frac{R_A + R_B}{R_B}',
            popis: '$R_V, R_A$ vnitřní odpory přístrojů, $n_U, n_I$ násobek rozšíření rozsahu.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-kirchhoff',
            nazev: 'Kirchhoffovy zákony, odporové děliče a rozšiřování rozsahů měřidel',
            okruh: 'ELT 1 · Stejnosměrné obvody',
            shrnuti: 'Fyzikální význam 1. a 2. KZ, výpočty děličů napětí a proudu a návrh předřadníku a bočníku.',
            osnova: [
              '1. KZ (uzel, zachování náboje) a 2. KZ (smyčka, zachování energie).',
              'Odvození výsledného odporu pro sériové a paralelní zapojení.',
              'Nezatížený vs. zatížený dělič napětí; dělič proudu.',
              'Rozšíření rozsahu voltmetru sériovým předřadníkem a ampérmetru paralelním bočníkem.'
            ],
            tip: 'Pamatuj si jednoduchou kontrolu: paralelní kombinace rezistorů musí vyjít vždy menší než nejmenší z nich; u děliče proudu teče větší proud menším odporem.'
          }
        ]
      },
      {
        id: 'elt1-metody-reseni',
        nazev: 'Metody řešení stejnosměrných obvodů',
        podnazev: 'ELT 1.10–1.11 · Zjednodušování sítě a soustavy KZ',
        definice: 'Pro výpočet proudů a napětí v rozvětvených obvodech se používá metoda postupného zjednodušování (obvody s jedním zdrojem) nebo metoda přímé aplikace Kirchhoffových zákonů (obecné sítě s více zdroji).',
        body: [
          {
            nazev: 'Metoda zjednodušování obvodu (1 zdroj)',
            popis: '1. Najít čistě sériové a paralelní skupiny (příp. překreslit přes uzly A, B, C). 2. Zredukovat na jediný odpor $R_{\\text{celk}}$. 3. Spočítat $I_{\\text{celk}} = U / R_{\\text{celk}}$. 4. Postupně se vracet zpět pomocí Ohmova zákona a KZ.'
          },
          {
            nazev: 'Metoda Kirchhoffových zákonů (více zdrojů)',
            popis: '1. Libovolně zvolit směry proudů větvemi. 2. Napsat $u - 1$ nezávislých uzlových rovnic (1. KZ). 3. Zvolit směr obíhání smyček a zapsat $v - (u - 1)$ nezávislých smyčkových rovnic (2. KZ). 4. Vyřešit soustavu rovnic.'
          }
        ],
        zasady: [
          'Znaménková konvence v 2. KZ: směr obíhání shodný se směrem proudu v rezistoru dává $+R_i I_i$, opačný dává $-R_i I_i$.',
          'Vyjde-li některý proud záporný ($I_k < 0$), má ve skutečnosti opačný směr než zvolený – výpočet je v pořádku.'
        ],
        vyhody: [
          'Zjednodušování je rychlé bez soustav rovnic; metoda KZ je univerzální pro libovolnou síť s více zdroji'
        ],
        nevyhody: [
          'Zjednodušování nelze použít na obecné obvody s více zdroji v různých větvích; metoda KZ vede u velkých sítí na rozsáhlé soustavy rovnic'
        ],
        vzorce: [
          {
            nazev: 'Počet nezávislých rovnic (uzly $u$, větve $v$)',
            latex: 'n_{\\text{1.KZ}} = u - 1, \\qquad n_{\\text{2.KZ}} = v - (u - 1), \\qquad \\sum \\pm R_i I_i + \\sum \\pm U_{0j} = 0',
            popis: 'Celkový počet rovnic se rovná počtu větví (neznámých proudů) $v$.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-metody',
            nazev: 'Řešení rozvětvených stejnosměrných obvodů',
            okruh: 'ELT 1 · Metody řešení',
            shrnuti: 'Výběr vhodné metody podle topologie sítě a přesný algoritmus sestavení rovnic 1. a 2. KZ.',
            osnova: [
              'Kdy volit metodu zjednodušování a kdy metodu Kirchhoffových zákonů.',
              'Algoritmus zjednodušování a zpětného výpočtu (označení uzlů A, B, C).',
              'Algoritmus metody KZ: $u-1$ uzlových rovnic, $v-(u-1)$ smyčkových rovnic, znaménková konvence.',
              'Význam záporného výsledku proudu a kontrola správnosti součtem výkonů.'
            ],
            tip: 'Vždy si před psaním rovnic spočítej $u$ (uzly) a $v$ (větve) – přesně tím víš, kolik rovnic 1. KZ a kolik 2. KZ potřebuješ.'
          }
        ]
      }
    ]
  },
  {
    dil: 2,
    nazev: '2 · Elektrostatika a kondenzátory',
    podnazev: 'Elektrostatické pole, Coulombův zákon, dielektrikum, kapacita a zapojení kondenzátorů',
    kapitoly: [
      {
        id: 'elt2-elektrostatika',
        nazev: 'Elektrostatické pole, indukce a dielektrikum',
        podnazev: 'ELT 2.1–2.2 · Siločáry, Coulombův zákon a polarizace',
        definice: 'Elektrostatické pole je silové pole v nevodivém prostoru kolem nepohyblivých nábojů. Ve vodiči vyvolává elektrostatickou indukci (přesun volných elektronů, uvnitř je pole nulové), v dielektriku vyvolává polarizaci (vznik vázaných dipólů).',
        body: [
          {
            nazev: 'Siločáry elektrostatického pole',
            popis: 'Vystupují z kladného náboje, vstupují do záporného a na povrch těles dopadají vždy kolmo. Homogenní pole (mezi rovnoběžnými deskami) má všude stejnou velikost a směr; nehomogenní se mění.'
          },
          {
            nazev: 'Elektrostatická indukce vs. polarizace dielektrika',
            popis: 'Na vodiči se přesunou volné elektrony a indukované náboje lze rozdělením vodiče oddělit. V dielektriku nastává atomová (deformační) nebo orientační polarizace – povrchové náboje jsou vázané a nelze je odvést.'
          },
          {
            nazev: 'Izolant vs. dielektrikum',
            popis: 'U izolantu sledujeme hlavně vysokou rezistivitu $\\rho$ (brání proudu). U dielektrika je klíčová schopnost polarizace a relativní permitivita $\\varepsilon_r$ (běžně $2\\text{–}300$, u feroelektrik až $10^6$). Dělení: pevná, kapalná, plynná; organická a anorganická.'
          }
        ],
        zasady: [
          'Čím vyšší je relativní permitivita $\\varepsilon_r$ prostředí, tím více zeslabuje elektrické pole a zmenšuje sílu mezi náboji.',
          'Vakuum má $\\varepsilon_r = 1$, vzduch přibližně $\\varepsilon_r \\approx 1{,}00054 \\approx 1$.'
        ],
        vzorce: [
          {
            nazev: 'Coulombův zákon a permitivita prostředí',
            latex: 'F = \\frac{1}{4\\pi\\varepsilon_0\\varepsilon_r}\\cdot\\frac{Q_1 Q_2}{r^2}, \\qquad \\varepsilon = \\varepsilon_0\\,\\varepsilon_r',
            popis: 'Permitivita vakua $\\varepsilon_0 = 8{,}854\\cdot 10^{-12}\\,\\text{F}\\cdot\\text{m}^{-1}$, $r$ vzdálenost nábojů ($\\text{m}$).'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-elektrostatika',
            nazev: 'Elektrostatické pole, vodič a dielektrikum v elektrickém poli',
            okruh: 'ELT 2 · Elektrostatika',
            shrnuti: 'Vlastnosti siločar, Coulombův zákon a zásadní rozdíl mezi chováním vodiče a dielektrika v elektrickém poli.',
            osnova: [
              'Elektrostatické pole, siločáry, homogenní vs. nehomogenní pole.',
              'Coulombův zákon a fyzikální význam permitivity $\\varepsilon_0, \\varepsilon_r$.',
              'Vodič v poli (elektrostatická indukce, nulové pole uvnitř) vs. dielektrikum (atomová a orientační polarizace, vázané náboje).',
              'Rozdíl pojmů izolant ($\\rho$) a dielektrikum ($\\varepsilon_r$), druhy dielektrik.'
            ],
            tip: 'Jasně odliš: indukovaný náboj na vodiči lze po rozdělení vodiče odvést, kdežto polarizační náboj na dielektriku je vázaný na dipóly.'
          }
        ]
      },
      {
        id: 'elt2-kondenzator',
        nazev: 'Kondenzátor – kapacita, zapojení, nabíjení a energie',
        podnazev: 'ELT 2.3 · Deskový kondenzátor, časová konstanta a energie',
        definice: 'Kondenzátor je pasivní součástka tvořená dvěma vodivými elektrodami oddělenými dielektrikem. Slouží k hromadění náboje a akumulaci energie v elektrostatickém poli; charakterizuje jej kapacita $C$ ($\\text{F}$).',
        body: [
          {
            nazev: 'Konstrukce a faktory ovlivňující kapacitu',
            popis: 'Deskové a svitkové konstrukce (dielektrika: vzduch, papír, slída, keramika, plasty, oleje). Kapacita roste s plochou elektrod $S$ a permitivitou $\\varepsilon_r$ a klesá se vzdáleností desek $l$.'
          },
          {
            nazev: 'Paralelní vs. sériové spojení kondenzátorů',
            popis: 'Paralelně: stejné napětí, zvětšuje se plocha → kapacity se sčítají ($C = C_1 + C_2$). Sériově: stejný náboj, napětí se dělí → výsledná kapacita je menší než nejmenší z nich, ale baterie snese vyšší celkové napětí.'
          },
          {
            nazev: 'Nabíjení v stejnosměrném obvodu',
            popis: 'Po připojení na DC zdroj roste napětí a klesá proud exponenciálně s časovou konstantou $\\tau = RC$ (plné nabití cca $5\\tau$). V ustáleném stavu kondenzátor stejnosměrný proud nepropouští ($I_C = 0$).'
          }
        ],
        vyhody: [
          'Schopnost uvolnit uloženou energii téměř okamžitě ve velkém výkonovém impulzu (např. fotoblesk)'
        ],
        nevyhody: [
          'Malá celková zásoba energie oproti akumulátorům a pokles napětí při vybíjení'
        ],
        vzorce: [
          {
            nazev: 'Definice kapacity a deskový kondenzátor',
            latex: 'C = \\frac{Q}{U}, \\qquad C = \\varepsilon_0\\varepsilon_r\\frac{S}{l}',
            popis: '$S$ účinná plocha elektrod ($\\text{m}^2$), $l$ vzdálenost desek ($\\text{m}$).'
          },
          {
            nazev: 'Paralelní a sériové spojení kondenzátorů',
            latex: 'C_p = \\sum_{i=1}^{n} C_i, \\qquad \\frac{1}{C_s} = \\sum_{i=1}^{n} \\frac{1}{C_i}',
            popis: 'Pozor: vzorce pro řazení kondenzátorů jsou přesně opačné než u rezistorů!'
          },
          {
            nazev: 'Časová konstanta nabíjení a energie kondenzátoru',
            latex: '\\tau = R\\cdot C, \\qquad t_{\\text{nab}} \\approx 5\\tau, \\qquad W = \\frac{1}{2}C U^2',
            popis: 'Za dobu $\\tau$ se kondenzátor nabije přibližně na $63\\,\\%$ napětí zdroje.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-kondenzator',
            nazev: 'Kondenzátor v stejnosměrném obvodu, řazení a energie pole',
            okruh: 'ELT 2 · Kondenzátory',
            shrnuti: 'Závislost kapacity na geometrii a dielektriku, paralelní/sériové řazení, přechodný děj nabíjení a energie.',
            osnova: [
              'Stavba deskového/svitkového kondenzátoru a vzorec $C = \\varepsilon_0\\varepsilon_r S / l$.',
              'Paralelní (zvýšení kapacity) vs. sériové (zvýšení dovoleného napětí) zapojení.',
              'Průběh nabíjení v RC obvodu ($\\tau = RC$, $5\\tau$, nulový proud v ustáleném DC stavu).',
              'Energie elektrostatického pole $W = \\frac{1}{2}CU^2$ a praktické využití.'
            ],
            tip: 'U zkoušky zdůrazni, proč se někdy kondenzátory řadí sériově, i když celková kapacita klesne – umožňuje to bezpečně rozdělit vyšší provozní napětí.'
          }
        ]
      }
    ]
  },
  {
    dil: 3,
    nazev: '3 · Magnetismus, indukce a cívky',
    podnazev: 'Magnetické pole, Lorentzova síla, Faradayův a Lenzův zákon, feromagnetika, cívky',
    kapitoly: [
      {
        id: 'elt3-mag-pole',
        nazev: 'Magnetické pole, veličiny a silové působení',
        podnazev: 'ELT 3.1–3.3 · H, B, Φ, Lorentzova síla a princip DC motoru',
        definice: 'Magnetické pole vzniká kolem pohybujících se nábojů (vodiče s proudem) a permanentních magnetů. Jeho indukční čáry jsou vždy uzavřené křivky (vně od N k S). Na vodič s proudem v magnetickém poli působí Lorentzova síla.',
        body: [
          {
            nazev: 'Základní veličiny magnetického pole',
            popis: 'Magnetomotorické napětí $F_m = N I$ ($\\text{A}$), intenzita pole $H$ ($\\text{A}\\cdot\\text{m}^{-1}$, nezávisí na prostředí), magnetická indukce $B$ ($\\text{T}$, závisí na permeabilitě prostředí $\\mu$) a magnetický indukční tok $\\Phi$ ($\\text{Wb}$).'
          },
          {
            nazev: 'Pravidla pro určení směru',
            popis: 'Ampérovo pravidlo pravé ruky: u přímého vodiče palec = proud, prsty = indukční čáry; u cívky prsty = proud, palec = severní pól N. Flemingovo pravidlo levé ruky (motorové): čáry do dlaně, prsty = proud, palec = síla $F$.'
          },
          {
            nazev: 'Dva rovnoběžné vodiče a proudová smyčka',
            popis: 'Souhlasné proudy se přitahují, opačné se odpuzují (kritické při zkratech v rozvodnách). Dvojice sil na smyčce vytváří otáčivý moment $M$ – základ elektromotoru s komutátorem.'
          }
        ],
        vzorce: [
          {
            nazev: 'Intenzita pole $H$ (vodič, smyčka, solenoid) a indukce $B$',
            latex: 'H_{\\text{vod}} = \\frac{I}{2\\pi r}, \\quad H_{\\text{sol}} = \\frac{N I}{l}, \\qquad B = \\mu_0\\mu_r H, \\qquad \\Phi = B\\,S\\cos\\alpha',
            popis: '$\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H}\\cdot\\text{m}^{-1}$; úhel $\\alpha$ je mezi vektorem $\\vec{B}$ a normálou plochy $S$.'
          },
          {
            nazev: 'Lorentzova síla a síla mezi dvěma vodiči',
            latex: 'F = B I l\\sin\\alpha, \\qquad F = B Q v\\sin\\alpha, \\qquad F_{12} = \\frac{\\mu_0\\mu_r}{2\\pi}\\frac{I_1 I_2 l}{d}',
            popis: 'Úhel $\\alpha$ je mezi vodičem (rychlostí $v$) a magnetickými indukčními čarami.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-magpole',
            nazev: 'Veličiny magnetického pole a silové působení na vodič s proudem',
            okruh: 'ELT 3 · Magnetické pole',
            shrnuti: 'Rozdíl mezi $H$ a $B$, Ampérovo a Flemingovo pravidlo, Lorentzova síla a princip otáčivého momentu.',
            osnova: [
              'Vlastnosti magnetických indukčních čar a Ampérovo pravidlo pravé ruky.',
              'Veličiny $F_m, H, B, \\Phi$ a vztah $B = \\mu_0\\mu_r H$.',
              'Lorentzova síla ($F = BIl\\sin\\alpha$), Flemingovo pravidlo levé ruky a síla mezi dvěma vodiči.',
              'Otáčivý moment na proudové smyčce a funkce komutátoru v DC motoru.'
            ],
            tip: 'Nepleť si úhly: v magnetickém toku $\\Phi = BS\\cos\\alpha$ je $\\alpha$ od normály k ploše, v Lorentzově síle $F = BIl\\sin\\alpha$ je $\\alpha$ přímo mezi vodičem a vektorem $\\vec{B}$.'
          }
        ]
      },
      {
        id: 'elt3-indukce-latky',
        nazev: 'Elektromagnetická indukce a magnetické vlastnosti látek',
        podnazev: 'ELT 3.4–3.5 · Faradayův a Lenzův zákon, hysterezní smyčka',
        definice: 'Elektromagnetická indukce je vznik indukovaného napětí v obvodu při časové změně magnetického toku $\\Phi$. Podle Lenzova zákona působí indukovaný proud vždy proti změně toku, která jej vyvolala.',
        body: [
          {
            nazev: 'Podmínka indukce a vznik střídavého napětí',
            popis: 'Tok $\\Phi = BS\\cos\\alpha$ se může měnit změnou $B$, plochy $S$ nebo natáčením smyčky ($\\alpha = \\omega t$) – otáčení smyčky v homogenním poli vytváří sinusové napětí (generátor AC).'
          },
          {
            nazev: 'Rozdělení látek podle permeability $\\mu_r$',
            popis: 'Diamagnetické ($\\mu_r < 1$: $\\text{Cu, Ag, Au, H}_2\\text{O}$ – slabě zeslabují pole), paramagnetické ($\\mu_r > 1$: $\\text{Al, O}_2, \\text{Pt}$ – slabě zesilují) a feromagnetické ($\\mu_r \\gg 1$: $\\text{Fe, Ni, Co}$ – tvoří Weissovy domény, silně zesilují až do nasycení).'
          },
          {
            nazev: 'Hysterezní smyčka – magneticky tvrdé vs. měkké materiály',
            popis: 'Charakterizuje ji remanentní indukce $B_r$ (zbytková při $H=0$) a koercitivní intenzita $H_k$ (nutná k odmagnetování). Tvrdé (široká smyčka) → permanentní magnety; měkké (úzká smyčka, malé ztráty, $\\text{Fe-Si}$) → jádra transformátorů a motorů. Nad Curieovou teplotou $T_c$ feromagnetismus mizí.'
          }
        ],
        vyhody: [
          'Feromagnetická jádra mnohonásobně zesilují magnetickou indukci ($\\mu_r \\gg 1$)'
        ],
        nevyhody: [
          'Nelinearita, magnetické sycení při velkých proudech a hysterezní ztráty úměrné ploše smyčky'
        ],
        vzorce: [
          {
            nazev: 'Faradayův zákon elektromagnetické indukce',
            latex: 'u_i = -N\\frac{\\Delta\\Phi}{\\Delta t}',
            popis: 'Znaménko mínus vyjadřuje Lenzův zákon (působení proti změně toku).'
          },
          {
            nazev: 'Sinusové napětí generátoru a efektivní hodnota',
            latex: 'u = U_{\\max}\\sin(\\omega t), \\qquad f = \\frac{1}{T}, \\qquad \\omega = 2\\pi f, \\qquad U_{\\text{ef}} = \\frac{U_{\\max}}{\\sqrt{2}}',
            popis: 'V síti ČR: $U_{\\text{ef}} = 230\\,\\text{V} \\implies U_{\\max} \\approx 325\\,\\text{V}$, $f = 50\\,\\text{Hz}$, $T = 20\\,\\text{ms}$.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-hystereze',
            nazev: 'Elektromagnetická indukce a hysterezní smyčka feromagnetik',
            okruh: 'ELT 3 · Indukce a materiály',
            shrnuti: 'Faradayův a Lenzův zákon, rozdělení látek (dia/para/fero) a čtení hysterezní smyčky ($B_r, H_k$).',
            osnova: [
              'Faradayův a Lenzův zákon; 3 způsoby změny magnetického toku $\\Phi$.',
              'Rozdělení látek podle $\\mu_r$ a vysvětlení Weissových domén u feromagnetik.',
              'Prvotní magnetizační křivka, nasycení a hysterezní smyčka ($B_r$, $H_k$, ztráty = plocha smyčky).',
              'Magneticky tvrdé vs. měkké materiály a Curieova teplota $T_c$.'
            ],
            tip: 'U tabule nezapomeň při kreslení hysterezní smyčky označit osy ($H$ vodorovná, $B$ svislá), remanenci $B_r$ na svislé ose a koercitivitu $H_k$ na vodorovné ose.'
          }
        ]
      },
      {
        id: 'elt3-civka',
        nazev: 'Vlastní indukce, cívka a vířivé proudy',
        podnazev: 'ELT 3.6–3.7 · Indukčnost L, vzájemná indukce a Foucaultovy proudy',
        definice: 'Vlastní indukce je vznik napětí přímo v cívce při změně proudu, který jí protéká. Charakterizuje ji vlastní indukčnost $L$ ($\\text{H}$). V masivních vodičích v proměnném poli vznikají vířivé (Foucaultovy) proudy.',
        body: [
          {
            nazev: 'Druhy cívek a řazení (bez vzájemné vazby)',
            popis: 'Solenoid (válcová cívka) a toroid (prstencová – pole uzavřeno uvnitř jádra), se vzduchovým nebo feromagnetickým jádrem. Sériové řazení: $L = L_1 + L_2$; paralelní: $1/L = 1/L_1 + 1/L_2$.'
          },
          {
            nazev: 'Cívka v stejnosměrném obvodu (přechodný děj)',
            popis: 'Při zapnutí brání vlastní indukce okamžitému nárůstu proudu – proud roste exponenciálně s časovou konstantou $\\tau = L/R$. V ustáleném DC stavu se cívka chová jen jako odpor vinutí $R$.'
          },
          {
            nazev: 'Vířivé (Foucaultovy) proudy',
            popis: 'V jádrech transformátorů a motorů způsobují nežádoucí ohřev a ztráty → potlačují se skládáním jader z tenkých vzájemně izolovaných křemíkových plechů. Naopak užitečně se využívají k indukčnímu ohřevu/vaření a tlumení měřidel.'
          }
        ],
        vyhody: [
          'Vířivé proudy umožňují bezkontaktní indukční ohřev, vaření i tlumení ručkových měřidel'
        ],
        nevyhody: [
          'V jádrech strojů a transformátorů způsobují tepelné ztráty a snižují účinnost'
        ],
        vzorce: [
          {
            nazev: 'Vlastní indukce a indukčnost dlouhé cívky',
            latex: '\\Phi = L\\,I, \\qquad u_i = -L\\frac{\\Delta I}{\\Delta t}, \\qquad L = \\mu_0\\mu_r\\frac{N^2 S}{l}',
            popis: 'Indukčnost roste s druhou mocninou počtu závitů $N^2$ a permeabilitou jádra $\\mu_r$.'
          },
          {
            nazev: 'Vzájemná indukčnost a časová konstanta RL obvodu',
            latex: 'M = k\\sqrt{L_1 L_2} \\;(0 \\le k \\le 1), \\qquad \\tau = \\frac{L}{R}',
            popis: '$k$ činitel vazby dvou magneticky spřažených cívek.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-civka',
            nazev: 'Vlastní indukce, cívka v DC obvodu a vířivé proudy',
            okruh: 'ELT 3 · Cívky',
            shrnuti: 'Princip vlastní a vzájemné indukce, konstrukční vzorec $L$, přechodný děj v RL a potlačení vířivých proudů.',
            osnova: [
              'Definice vlastní indukce a jednotky $1\\,\\text{H}$; konstrukční vzorec $L = \\mu N^2 S/l$.',
              'Srovnání cívky a kondenzátoru v ustáleném DC obvodu ($\\tau = L/R$ vs. $\\tau = RC$).',
              'Vzájemná indukčnost $M = k\\sqrt{L_1 L_2}$ a řazení cívek.',
              'Vířivé proudy – nežádoucí účinky (lamelování plechů) vs. užitečné aplikace.'
            ],
            tip: 'Pamatuj si přímý kontrast pro DC obvod: kondenzátor DC proud blokuje ($U_C$ nabíhá), cívka DC proud propouští ($I$ nabíhá).'
          }
        ]
      }
    ]
  },
  {
    dil: 4,
    nazev: '4 · Střídavé obvody (R, L, C, RLC)',
    podnazev: 'Fázory, reaktance, impedance, obvody RC, RL, RLC a sériová rezonance',
    kapitoly: [
      {
        id: 'elt4-ac-rezistor',
        nazev: 'Střídavý proud, fázory a rezistor v AC obvodu',
        podnazev: 'ELT 4.1 · Harmonický průběh, efektivní hodnota a ideální rezistor',
        definice: 'Střídavý proud (AC) periodicky mění velikost i směr (harmonický sinusový průběh). Efektivní hodnota odpovídá DC proudu se stejným tepelným účinkem. Fázor je otáčivý vektor délky amplitudy, který převádí goniometrické operace na jednoduchou vektorovou geometrii.',
        body: [
          {
            nazev: 'Okamžité, maximální a efektivní hodnoty',
            popis: 'Okamžité hodnoty značíme malými písmeny ($u, i$), amplitudy ($U_{\\max}, I_{\\max}$) vidíme na osciloskopu, běžný multimetr měří efektivní hodnoty ($U = U_{\\max}/\\sqrt{2}$).'
          },
          {
            nazev: 'Ideální rezistor v AC obvodu',
            popis: 'Napětí a proud jsou přesně ve fázi ($\\varphi = 0^\\circ$). Platí Ohmův zákon pro okamžité, maximální i efektivní hodnoty. Výkon na rezistoru je vždy kladný a pulzuje s dvojnásobnou frekvencí.'
          }
        ],
        vzorce: [
          {
            nazev: 'Okamžité a efektivní hodnoty AC',
            latex: 'u = U_{\\max}\\sin(\\omega t), \\quad i = I_{\\max}\\sin(\\omega t), \\quad U = \\frac{U_{\\max}}{\\sqrt{2}}, \\quad I = \\frac{I_{\\max}}{\\sqrt{2}}',
            popis: 'Úhlová rychlost $\\omega = 2\\pi f$; pro rezistor platí $R = U/I$ a $P = U I = R I^2$.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-ac-rezistor',
            nazev: 'Střídavý proud, fázorové znázornění a rezistor v AC',
            okruh: 'ELT 4 · Střídavé obvody',
            shrnuti: 'Popis harmonického AC průběhu, význam efektivní hodnoty, princip fázoru a chování ideálního rezistoru.',
            osnova: [
              'Rozdíl DC vs. AC; okamžitá, maximální a efektivní hodnota.',
              'Fázor a fázorový diagram (průmět otáčivého vektoru na svislou osu).',
              'Ideální rezistor v AC: nulový fázový posun ($\\varphi = 0$), Ohmův zákon a výkon.'
            ],
            tip: 'Zdůrazni, že efektivní hodnota je definována přes tepelný účinek – právě proto pro sinusový průběh vychází poměr $\\sqrt{2}$.'
          }
        ]
      },
      {
        id: 'elt4-rc',
        nazev: 'Kondenzátor a sériový obvod RC ve střídavém obvodu',
        podnazev: 'ELT 4.2–4.3 · Kapacitní reaktance a fázorový diagram RC',
        definice: 'V AC obvodu se kondenzátor periodicky nabíjí a vybíjí, takže obvodem trvale protéká proud. Jeho zdánlivý odpor je kapacitní reaktance $X_C$, která s rostoucí frekvencí klesá. Na samotném kondenzátoru proud předbíhá napětí o $90^\\circ$.',
        body: [
          {
            nazev: 'Samotný kondenzátor v AC',
            popis: 'Proud předbíhá napětí o čtvrt periody ($\\varphi = 90^\\circ$, tj. $\\pi/2$). Čím vyšší je frekvence $f$ nebo kapacita $C$, tím menší je $X_C$ a větší proud.'
          },
          {
            nazev: 'Sériový a paralelní obvod RC',
            popis: 'V sériovém RC teče oběma prvky stejný proud $I$ (řídicí fázor); $U_R$ je ve fázi s $I$, $U_C$ míří kolmo dolů ($-90^\\circ$) a celkové napětí $U$ se opožďuje za proudem o $\\varphi \\in (0^\\circ, 90^\\circ)$. V paralelním RC je řídicím fázorem napětí $U$ a proudy se sčítají vektorově.'
          }
        ],
        vzorce: [
          {
            nazev: 'Kapacitní reaktance a susceptance',
            latex: 'X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}, \\qquad B_C = \\frac{1}{X_C} = 2\\pi f C, \\qquad I = \\frac{U}{X_C}',
            popis: '$X_C$ ($\\Omega$) nepřímo úměrná frekvenci $f$ a kapacitě $C$.'
          },
          {
            nazev: 'Sériový obvod RC (napětí, impedance, fázový posun)',
            latex: 'U = \\sqrt{U_R^2 + U_C^2} = I Z, \\qquad Z = \\sqrt{R^2 + X_C^2}, \\qquad \\tan\\varphi = \\frac{X_C}{R}, \\qquad \\cos\\varphi = \\frac{R}{Z}',
            popis: '2. KZ v AC obvodu platí vektorově ($\\vec{U} = \\vec{U}_R + \\vec{U}_C$).'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-rc',
            nazev: 'Kondenzátor a sériový obvod RC ve střídavém proudu',
            okruh: 'ELT 4 · Střídavé obvody',
            shrnuti: 'Frekvenční závislost $X_C$, fázový posun na kondenzátoru a kompletní řešení sériového RC obvodu.',
            osnova: [
              'Rozdíl chování kondenzátoru v DC vs. AC obvodu.',
              'Kapacitní reaktance $X_C = 1/(2\\pi f C)$ a fázový posun ($I$ předbíhá $U$ o $90^\\circ$).',
              'Fázorový diagram sériového RC (řídicí fázor $I$, $U_C$ kolmo dolů), trojúhelník odporů a výpočet $Z, U, \\varphi$.'
            ],
            tip: 'Při kreslení fázorového diagramu sériového RC vždy nakresli nejdříve vodorovně proud $I$, na něj $U_R$ a od jeho konce svisle dolů $U_C$.'
          }
        ]
      },
      {
        id: 'elt4-rl',
        nazev: 'Cívka a sériový obvod RL ve střídavém obvodu',
        podnazev: 'ELT 4.4–4.5 · Induktivní reaktance a fázorový diagram RL',
        definice: 'Skutečná cívka se v AC obvodu modeluje jako sériové spojení odporu vinutí $R_V$ a ideální indukčnosti $L$. Induktivní reaktance $X_L$ roste přímo úměrně s frekvencí. Na samotné ideální cívce napětí předbíhá proud o $90^\\circ$.',
        body: [
          {
            nazev: 'Samotná cívka v AC',
            popis: 'Podle Lenzova zákona brání vlastní indukce změnám proudu → proud se opožďuje za napětím o $90^\\circ$ ($T/4$). Energie se nemění v teplo, ale periodicky se ukládá do magnetického pole a vrací zdroji.'
          },
          {
            nazev: 'Sériový obvod RL',
            popis: 'Řídicím fázorem je společný proud $I$; $U_R$ je ve fázi s $I$, $U_L$ směřuje kolmo nahoru ($+90^\\circ$). Celkové napětí $U$ předbíhá proud o úhel $\\varphi \\in (0^\\circ, 90^\\circ)$.'
          }
        ],
        vzorce: [
          {
            nazev: 'Induktivní reaktance a susceptance',
            latex: 'X_L = \\omega L = 2\\pi f L, \\qquad B_L = \\frac{1}{X_L} = \\frac{1}{2\\pi f L}, \\qquad I = \\frac{U}{X_L}',
            popis: '$X_L$ ($\\Omega$) roste lineárně s frekvencí $f$ a indukčností $L$.'
          },
          {
            nazev: 'Sériový obvod RL (napětí, impedance, fázový posun)',
            latex: 'U = \\sqrt{U_R^2 + U_L^2} = I Z, \\qquad Z = \\sqrt{R^2 + X_L^2}, \\qquad \\tan\\varphi = \\frac{X_L}{R}, \\qquad \\cos\\varphi = \\frac{R}{Z}',
            popis: 'Okamžité průběhy: $i = I_{\\max}\\sin(\\omega t)$, $u = U_{\\max}\\sin(\\omega t + \\varphi)$.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-rl',
            nazev: 'Cívka a sériový obvod RL ve střídavém proudu',
            okruh: 'ELT 4 · Střídavé obvody',
            shrnuti: 'Model skutečné cívky, induktivní reaktance $X_L(f)$, fázorový diagram a impedance sériového RL obvodu.',
            osnova: [
              'Ideální vs. skutečná cívka ($R_V + L$), chování v AC vlivem Lenzova zákona.',
              'Induktivní reaktance $X_L = 2\\pi f L$ a fázový posun ($U$ předbíhá $I$ o $90^\\circ$).',
              'Fázorový diagram sériového RL ($U_L$ kolmo nahoru), trojúhelník napětí/impedancí a výpočet $Z, \\varphi$.'
            ],
            tip: 'Pomůcka proti záměně: „Cívka – proud se Coudá“ (zaostává za napětím → fázor $U_L$ směřuje nahoru).'
          }
        ]
      },
      {
        id: 'elt4-rlc',
        nazev: 'Sériové zapojení RLC a rezonance',
        podnazev: 'ELT 4.6 · Výsledná reaktance a Thomsonův vztah',
        definice: 'V sériovém obvodu RLC směřují fázory $U_L$ ($+90^\\circ$) a $U_C$ ($-90^\\circ$) přesně proti sobě a odčítají se. Při rezonanční frekvenci $f_0$ se vyrovnají ($X_L = X_C$), nastává sériová (napěťová) rezonance.',
        body: [
          {
            nazev: 'Tři režimy sériového RLC obvodu',
            popis: 'Indukční charakter ($X_L > X_C$, napětí předbíhá proud), kapacitní charakter ($X_C > X_L$, proud předbíhá napětí) a rezonance ($X_L = X_C$, $\\varphi = 0^\\circ$).'
          },
          {
            nazev: 'Vlastnosti sériové rezonance',
            popis: 'Impedance je minimální ($Z = R$), obvodem teče maximální proud ($I_{\\max} = U/R$) ve fázi s napětím zdroje. Napětí $U_L = U_C$ mohou mnohonásobně převýšit napětí zdroje (riziko průrazu izolace).'
          }
        ],
        vzorce: [
          {
            nazev: 'Impedance, napětí a fázový posun sériového RLC',
            latex: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad U = \\sqrt{U_R^2 + (U_L - U_C)^2}, \\qquad \\tan\\varphi = \\frac{X_L - X_C}{R}',
            popis: 'Výsledná reaktance obvodu je $X = X_L - X_C$.'
          },
          {
            nazev: 'Podmínka rezonance a Thomsonův vzorec',
            latex: 'X_L = X_C \\implies 2\\pi f_0 L = \\frac{1}{2\\pi f_0 C} \\implies f_0 = \\frac{1}{2\\pi\\sqrt{L C}}',
            popis: '$f_0$ rezonanční frekvence ($\\text{Hz}$); při $f_0$ platí $Z = R$ a $\\cos\\varphi = 1$.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-rlc',
            nazev: 'Sériový obvod RLC a sériová (napěťová) rezonance',
            okruh: 'ELT 4 · Rezonance',
            shrnuti: 'Fázorový diagram RLC, tři režimy obvodu, odvození Thomsonova vzorce a rezonanční křivky $Z(f), I(f)$.',
            osnova: [
              'Protisměrnost fázorů $U_L$ a $U_C$ a výsledná reaktance $X = X_L - X_C$.',
              'Indukční, kapacitní a rezonanční režim obvodu.',
              'Odvození Thomsonova vzorce $f_0 = 1/(2\\pi\\sqrt{LC})$ z podmínky $X_L = X_C$.',
              'Průběh křivek $Z(f)$ (minimum $R$) a $I(f)$ (maximum $U/R$) a riziko přepětí na $L$ a $C$.'
            ],
            tip: 'Vždy u zkoušky načrtni grafy $Z(f)$ a $I(f)$ – při $f_0$ má $Z$ ostré minimum rovné $R$ a proud $I$ ostré maximum.'
          }
        ]
      }
    ]
  },
  {
    dil: 5,
    nazev: '5 · Výkon, 3f soustava a elektrické stroje',
    podnazev: 'Výkony AC, kompenzace účiníku, 3f soustava, přenos energie, transformátor, DC/AC stroje',
    kapitoly: [
      {
        id: 'elt5-vykon',
        nazev: 'Výkon střídavého proudu a kompenzace účiníku',
        podnazev: 'ELT 5.0 · Činný, jalový a zdánlivý výkon, účiník',
        definice: 'Ve střídavém obvodu rozlišujeme činný výkon $P$ (mění se v užitečnou práci/teplo, $\\text{W}$), jalový výkon $Q$ (pendluje mezi zdrojem a magnetickým/elektrickým polem, $\\text{var}$) a zdánlivý výkon $S$ (celkový výkon, $\\text{VA}$). Jejich poměr udává účiník $\\cos\\varphi = P/S$.',
        body: [
          {
            nazev: 'Účiník vs. účinnost',
            popis: 'Účiník $\\cos\\varphi$ závisí na charakteru zátěže (fázovém posunu $U$ a $I$); u čistého $R$ je $\\cos\\varphi = 1$, u čisté $L/C$ je $0$. Účinnost $\\eta = P_2/P_1$ naproti tomu vyjadřuje podíl ztrát v zařízení.'
          },
          {
            nazev: 'Kompenzace účiníku',
            popis: 'Indukční spotřebiče (motory, transformátory) odebírají velký jalový proud a zatěžují síť. Paralelním připojením kondenzátorů dodáme kapacitní $Q_k$, který jalový výkon vykompenzuje lokálně → klesá proud v síti i ztráty.'
          }
        ],
        vyhody: [
          'Kompenzace snižuje proud vedením, tepelné ztráty ($RI^2$) i úbytky napětí a eliminuje pokuty za nízký účiník'
        ],
        nevyhody: [
          'Pořizovací náklady na kompenzační baterie kondenzátorů a riziko překompenzování či rezonance'
        ],
        vzorce: [
          {
            nazev: 'Činný, jalový, zdánlivý výkon a trojúhelník výkonů',
            latex: 'P = U I\\cos\\varphi\\;[\\text{W}], \\qquad Q = U I\\sin\\varphi\\;[\\text{var}], \\qquad S = U I\\;[\\text{VA}]',
            popis: 'Platí Pythagorova věta $S^2 = P^2 + Q^2$ a účiník $\\cos\\varphi = P / S$.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-vykon',
            nazev: 'Výkony ve střídavém obvodu a kompenzace účiníku',
            okruh: 'ELT 5 · Výkon AC',
            shrnuti: 'Trojúhelník výkonů ($P, Q, S$), přesné jednotky, rozdíl účiník vs. účinnost a princip kompenzace kondenzátorem.',
            osnova: [
              'Definice a jednotky činného ($\\text{W}$), jalového ($\\text{var}$) a zdánlivého ($\\text{VA}$) výkonu.',
              'Trojúhelník výkonů a význam účiníku $\\cos\\varphi$ (vs. účinnost $\\eta$).',
              'Proč je nízký indukční účiník v síti nežádoucí.',
              'Princip kompenzace paralelním kondenzátorem (snížení $Q$ a $S$ při zachování činného výkonu $P$).'
            ],
            tip: 'Zdůrazni, že kompenzací se nemění činný výkon $P$ spotřebiče – zmenší se pouze $Q$, a tím přepona $S$ i proud tekoucí přívodním vedením.'
          }
        ]
      },
      {
        id: 'elt5-3f-prenos',
        nazev: 'Třífázová soustava a přenos elektrické energie',
        podnazev: 'ELT 5.1–5.2 · Hvězda (Y), trojúhelník (Δ) a elektrizační soustava',
        definice: 'Třífázová soustava je tvořena třemi střídavými napětími stejné amplitudy a frekvence posunutými navzájem o $120^\\circ$ ($2\\pi/3$). Umožňuje efektivní přenos energie, snadnou tvorbu točivého pole pro motory a získání dvou napětí ($230/400\\,\\text{V}$).',
        body: [
          {
            nazev: 'Fázové a sdružené napětí, zapojení Y a Δ',
            popis: 'Fázové napětí $U_f = 230\\,\\text{V}$ (mezi fází $L$ a nulovým vodičem $N$), sdružené $U_s = \\sqrt{3}\\,U_f \\approx 400\\,\\text{V}$ (mezi dvěma fázemi). V zapojení do hvězdy (Y) jsou cívky na $U_f$, v trojúhelníku ($\\Delta$) na $U_s$ (vyšší výkon spotřebiče).'
          },
          {
            nazev: 'Elektrizační soustava ČR',
            popis: 'Přenosová soustava: $400\\,\\text{kV}$ a $220\\,\\text{kV}$ (velké vzdálenosti, vyvedení z elektráren, přeshraniční propojení). Distribuční soustava: $110\\,\\text{kV}$, VN ($22\\,\\text{kV}$) a NN ($400/230\\,\\text{V}$).'
          },
          {
            nazev: 'Význam transformace na VVN při přenosu',
            popis: 'Zvýšením přenosového napětí $n$-krát klesne při stejném výkonu proud $n$-krát a tepelné ztráty ve vedení ($P_z = R_v I^2$) klesnou $n^2$-krát (např. ze $100\\,\\text{kV}$ na $400\\,\\text{kV}$ klesnou ztráty $16\\times$).'
          }
        ],
        vzorce: [
          {
            nazev: 'Okamžitá 3f napětí a vztah sdruženého a fázového napětí',
            latex: 'u_1 + u_2 + u_3 = 0, \\qquad U_s = \\sqrt{3}\\,U_f \\approx 400\\,\\text{V} \\;(\\text{pro } U_f = 230\\,\\text{V})',
            popis: 'Fáze jsou posunuty o $0^\\circ$, $-120^\\circ$ ($-2\\pi/3$) a $-240^\\circ$ ($-4\\pi/3$).'
          },
          {
            nazev: 'Odpor vedení, úbytek napětí a ztráty',
            latex: 'R_v = 2\\rho\\frac{l}{S}, \\qquad U_v = R_v I, \\qquad P_z = R_v I^2',
            popis: 'Dvouvodičové vedení délky $l$ má celkovou délku vodiče $2l$.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-3f',
            nazev: 'Třífázová soustava (Y/Δ) a struktura elektrizační soustavy',
            okruh: 'ELT 5 · 3f soustava a přenos',
            shrnuti: 'Vznik 3f soustavy, rozdíl fázového a sdruženého napětí, zapojení Y a Δ a ekonomika přenosu VVN.',
            osnova: [
              'Vznik 3f napětí v alternátoru (3 cívky po $120^\\circ$, souměrnost $u_1+u_2+u_3=0$).',
              'Fázové ($230\\,\\text{V}$) vs. sdružené ($400\\,\\text{V}$) napětí a zapojení Y vs. $\\Delta$.',
              'Důvod přenosu při vysokých napětích ($n\\times$ vyšší $U \\Rightarrow n^2\\times$ nižší ztráty).',
              'Napěťové hladiny přenosové ($400/220\\,\\text{kV}$) a distribuční ($110/22/0{,}4\\,\\text{kV}$) soustavy.'
            ],
            tip: 'Příklad ze skript: zvýšení napětí $4\\times$ (ze $100\\,\\text{kV}$ na $400\\,\\text{kV}$) sníží tepelné ztráty na vedení přesně $16\\times$.'
          }
        ]
      },
      {
        id: 'elt5-transformator',
        nazev: 'Transformátor',
        podnazev: 'ELT 5.3 · Princip, konstrukce a transformační poměr',
        definice: 'Transformátor je netočivý elektrický stroj bez pohyblivých částí, který na principu elektromagnetické indukce mění velikost střídavého napětí, proudu a impedance při zachování frekvence a zajišťuje galvanické oddělení obvodů.',
        body: [
          {
            nazev: 'Hlavní části transformátoru',
            popis: 'Železné jádro (složené ze vzájemně izolovaných elektrotechnických plechů proti vířivým proudům; pro VF ferit), primární vinutí ($N_1$ závitů – vstup energie) a sekundární vinutí ($N_2$ závitů – výstup pro zátěž).'
          },
          {
            nazev: 'Princip činnosti a funkce',
            popis: 'Střídavý proud v primáru budí proměnný magnetický tok v jádru, který indukuje napětí v sekundáru. Transformace nahoru ($p > 1$) vs. dolů ($p < 1$). Funguje výhradně na střídavý proud!'
          }
        ],
        vyhody: [
          'Velmi vysoká účinnost (bez mechanického tření), vysoká spolehlivost a bezpečné galvanické oddělení'
        ],
        nevyhody: [
          'Nefunguje pro stejnosměrný proud; v praxi má ztráty v železe (hystereze, vířivé proudy) a v mědi (odpor vinutí)'
        ],
        vzorce: [
          {
            nazev: 'Transformační poměr a rovnost výkonů (ideální transformátor)',
            latex: 'p = \\frac{N_2}{N_1} = \\frac{U_2}{U_1} = \\frac{I_1}{I_2}, \\qquad U_1 I_1 = U_2 I_2',
            popis: 'Pozor na nepřímou úměru u proudů: vyšší napětí znamená menší proud (tenčí vodiče).'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-trafo',
            nazev: 'Princip, konstrukce a využití transformátoru',
            okruh: 'ELT 5 · Transformátor',
            shrnuti: 'Elektromagnetická indukce v transformátoru, omezení ztrát v jádru, transformační poměr a galvanické oddělení.',
            osnova: [
              'Definice a princip činnosti (proč nefunguje na stejnosměrný proud).',
              'Konstrukce: jádro ze vzájemně izolovaných plechů (potlačení vířivých proudů), primární a sekundární vinutí.',
              'Transformační poměr $p = N_2/N_1 = U_2/U_1 = I_1/I_2$ a rovnost výkonů.',
              'Využití v energetice, napájecích zdrojích a galvanickém oddělení (zdravotnictví).'
            ],
            tip: 'Pamatuj, proč by se transformátor připojený na DC napětí spálil: bez proměnného toku nevzniká protinapětí vlastní indukce a proud je omezen jen malým odporem vinutí.'
          }
        ]
      },
      {
        id: 'elt5-stroje-dc',
        nazev: 'Rozdělení elektrických strojů a stejnosměrné stroje',
        podnazev: 'ELT 5.4–5.5 · Společné části strojů, dynamo a DC motory',
        definice: 'Elektrické stroje mění na principu elektromagnetické indukce mechanickou energii v elektrickou (generátory) nebo elektrickou v mechanickou (motory). Stejnosměrný stroj využívá mechanický komutátor a může pracovat jako dynamo nebo DC motor.',
        body: [
          {
            nazev: 'Rozdělení elektrických strojů',
            popis: 'Netočivé (transformátor, lineární motor, reproduktor) a točivé (stator + rotor): generátory (dynamo DC, alternátor AC) a motory (stejnosměrné s cizím/vlastním buzením; střídavé asynchronní, synchronní, komutátorové).'
          },
          {
            nazev: 'Společné konstrukční prvky',
            popis: 'Magnetický obvod z izolovaných křemíkových plechů ($0{,}35\\text{–}0{,}5\\,\\text{mm}$, $0{,}8\\text{–}4{,}5\\,\\%$ Si proti vířivým proudům a hysterezi), vinutí (Cu/Al), izolace (určuje životnost ~20 let), krytí IP, chlazení a výrobní štítek.'
          },
          {
            nazev: 'Buzení stejnosměrných motorů a funkce komutátoru',
            popis: 'Komutátor s uhlíkovými kartáči dvakrát za otáčku přepíná směr proudu v kotvě (u dynama usměrňuje). Buzení: sériové (velký záběrný moment – tramvaje, startéry), derivační (stálé otáčky – obráběcí stroje), kompaundní a cizí.'
          }
        ],
        vyhody: [
          'Snadná regulace otáček, velký záběrný moment (sériový motor) a přímé napájení z baterií (aku nářadí, startéry)'
        ],
        nevyhody: [
          'Komutátor a uhlíkové kartáče se mechanicky opotřebovávají, jiskří a vyžadují pravidelnou údržbu'
        ],
        vzorce: [
          {
            nazev: 'Základní princip indukce v elektrickém stroji',
            latex: 'u_i = -N\\frac{\\Delta\\Phi}{\\Delta t}',
            popis: 'Ve vodičích kotvy se indukuje střídavé napětí, které komutátor mechanicky usměrňuje.'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-dc-stroje',
            nazev: 'Rozdělení elektrických strojů, konstrukce a stejnosměrné stroje',
            okruh: 'ELT 5 · Elektrické stroje',
            shrnuti: 'Systematika elektrických strojů, společné konstrukční prvky a princip i druhy buzení DC strojů.',
            osnova: [
              'Rozdělení strojů (netočivé/točivé, generátory/motory, AC/DC).',
              'Společné části: křemíkové plechy (ztráty v železe), vinutí, izolace, IP krytí, štítek.',
              'Princip dynama a DC motoru – úloha komutátoru a kartáčů.',
              'Typy buzení DC motorů (sériové, derivační, kompaundní, cizí) a typické aplikace.'
            ],
            tip: 'Uměj odlišit sériový DC motor (obrovský rozběhový moment, nesmí běžet naprázdno – roztočil by se do destrukce) od derivačního (tvrdá charakteristika, drží otáčky).'
          }
        ]
      },
      {
        id: 'elt5-ac-stroje',
        nazev: 'Asynchronní motory, synchronní stroje a krokové motory',
        podnazev: 'ELT 5.6–5.7 · Skluz, spouštění Y/Δ, alternátory a krokování',
        definice: 'Asynchronní (indukční) motor je nejrozšířenější průmyslový motor – jeho rotor se otáčí vždy pomaleji než točivé pole statoru (se skluzem $s$). Synchronní stroj má otáčky rotoru přesně shodné s polem statoru ($n = n_s$, skluz $0$).',
        body: [
          {
            nazev: 'Asynchronní motor (konstrukce, spouštění, regulace)',
            popis: 'Stator s 3f vinutím vytváří točivé pole $n_s$; rotor obvykle klecový (kotva nakrátko – bez kartáčů) nebo kroužkový. Režimy: generátor ($s<0$), motor ($0<s<1$), brzda ($s>1$). Rozběhový proud až $7\\times I_n$ → přepínač Y/$\\Delta$ (nad ~3 kW). Regulace otáček frekvenčním měničem ($f$) nebo počtem pólů ($p$).'
          },
          {
            nazev: 'Synchronní stroje a alternátory',
            popis: 'Rotor buzen stejnosměrným proudem (nebo permanentním magnetem) se „zaklesne“ do pole statoru. Alternátory: turboalternátor (hladký štíhlý rotor, vysoké otáčky, parní/plynové turbíny) a hydroalternátor (vyniklé póly, velký průměr, vodní elektrárny).'
          },
          {
            nazev: 'Krokové motory',
            popis: 'Rotor se posouvá o přesné úhlové kroky postupným spínáním cívek (permanentní magnet, reluktanční, hybridní). Režimy driveru: celý krok (Full Step), půlkrok (Half Step) a mikrokrok (Microstep – plynulý chod).'
          }
        ],
        zasady: [
          'Zapojení 3f motoru na síť $3\\times 400\\,\\text{V}$: štítek $230/400\\,\\text{V}$ zapojit do Y; štítek $400/690\\,\\text{V}$ zapojit do $\\Delta$ (a lze spouštět přepínačem Y/$\\Delta$).',
          'Brzdění asynchronního motoru: reverzací (prohození 2 fází), rekuperací nebo DC proudem.'
        ],
        vyhody: [
          'Asynchronní motor nakrátko: jednoduchý, robustní, levný, bez kartáčů a téměř bezúdržbový',
          'Krokový motor: přesné polohování bez zpětnovazebního snímače a plný moment i v klidu'
        ],
        nevyhody: [
          'Asynchronní motor: vysoký záběrný proud a složitější regulace otáček bez frekvenčního měniče',
          'Krokový motor: ztráta kroku při přetížení, pokles momentu při vysokých otáčkách a zahřívání v klidu'
        ],
        vzorce: [
          {
            nazev: 'Synchronní otáčky točivého pole a otáčky rotoru',
            latex: 'n_s = \\frac{60 f}{p}\\;[\\text{min}^{-1}], \\qquad s = \\frac{n_s - n}{n_s}\\cdot 100\\,\\%, \\qquad n = \\frac{60 f}{p}(1 - s)',
            popis: '$p$ je počet pólových dvojic (např. 4pólový motor má $p=2 \\implies n_s = 1\\,500\\,\\text{min}^{-1}$ při $50\\,\\text{Hz}$).'
          },
          {
            nazev: 'Orientační vztah účinnosti a skluzu',
            latex: '\\eta \\approx 1 - s, \\qquad P = \\eta\\,P_p',
            popis: 'Běžný skluz asynchronních motorů v provozu je $1\\text{–}15\\,\\%$ (typicky okolo $5\\,\\%$).'
          }
        ],
        maturita: [
          {
            id: 'mat-elt-ac-stroje',
            nazev: 'Asynchronní motor (skluz, Y/Δ), synchronní alternátory a krokové motory',
            okruh: 'ELT 5 · Střídavé stroje',
            shrnuti: 'Princip točivého pole, nutnost skluzu u asynchronního motoru, spouštění Y/Δ, porovnání s alternátory a krokovými motory.',
            osnova: [
              'Vznik točivého pole ($n_s = 60f/p$) a proč se rotor asynchronního motoru nemůže točit synchronními otáčkami.',
              'Konstrukce kotvy nakrátko, režimy skluzu, spouštění Y/$\\Delta$ a regulace otáček frekvenčním měničem.',
              'Synchronní stroje: rozdíl turboalternátoru a hydroalternátoru.',
              'Krokové motory: typy, režimy řízení (celý/půl/mikrokrok) a použití v mechatronice.'
            ],
            tip: 'Klasická otázka komise: „Proč asynchronní motor nemůže běžet při $s = 0$?“ Protože by vymizel relativní pohyb pole vůči rotoru, neindukovalo by se napětí ani proud v kotvě a zanikl by točivý moment.'
          }
        ]
      }
    ]
  },
  {
    dil: 6,
    nazev: '6 · Elektrotechnická měření',
    podnazev: 'Teorie měření, chyby a přístroje, měření U/I/R/Z, VA charakteristiky, usměrňovače a osciloskop',
    kapitoly: [
      {
        id: 'elt6-zaklady-mereni',
        nazev: 'Základní pojmy měření, chyby, třída přesnosti a měřicí přístroje',
        podnazev: 'ELM 1 · Teorie měření a analogové vs. digitální přístroje',
        definice: 'Měření je proces určení číselné hodnoty fyzikální veličiny jejím porovnáním s měřicí jednotkou. Související činnosti jsou kalibrování (zjištění odchylky), justování (seřízení odchylky), cejchování (úřední ověření) a zkoušení.',
        body: [
          {
            nazev: 'Rozdělení měřicích metod',
            popis: 'Podle podstaty: absolutní a porovnávací. Podle způsobu určení: přímé (odečet přímo na přístroji, např. ohmmetr) a nepřímé (výpočet z jiných změřených veličin). Podle funkce přístroje: výchylkové a nulové (můstky, kompenzátory).'
          },
          {
            nazev: 'Druhy chyb měření a vlastní spotřeba',
            popis: 'Soustavné (dány přístrojem nebo metodou – lze početně korigovat), nahodilé (nepravidelné vlivy – omezují se opakováním a průměrováním) a omyly (hrubé chyby obsluhy). Vlastní spotřeba přístroje ovlivňuje měřený obvod (odběr proudu u voltmetru, úbytek napětí u ampérmetru).'
          },
          {
            nazev: 'Analogové měřicí soustavy',
            popis: 'Magnetoelektrická (otočná cívka v poli permanentního magnetu – jen ss, lineární stupnice, vysoká přesnost, malá spotřeba), elektromagnetická/feromagnetická (otočné železo – ss i st efektivní hodnota, nelineární stupnice, odolná), elektrodynamická (pevná a pohyblivá cívka, $M_p \\sim I_1 I_2$ – wattmetry), indukční (jen st – elektroměry), elektrostatická (vysoká napětí bez spotřeby) a rezonanční (frekvence).'
          },
          {
            nazev: 'Číselník, třída přesnosti a digitální multimetr',
            popis: 'Na číselníku jsou značky druhu proudu ($=$, $\\sim$), měřicího systému, pracovní polohy, zkušebního napětí a třídy přesnosti (dovolená chyba v % z rozsahu). Digitální multimetr převádí napětí na šířku impulsu a čítá hodinové impulsy; má konstantní vysoký vstupní odpor ($1\\text{–}10\\,\\text{M}\\Omega$) bez chyby paralaxy.'
          }
        ],
        vyhody: [
          'Magnetoelektrická soustava: vysoká přesnost (tř. 0,5), lineární stupnice, nepatrná spotřeba ($1\\text{–}100\\,\\mu\\text{W}$)',
          'Digitální multimetry: snadný odečet bez paralaxy, konstantní vysoký vstupní odpor nezávislý na rozsahu'
        ],
        nevyhody: [
          'Magnetoelektrická soustava měří bez usměrňovače jen ss veličiny a je citlivá na přetížení',
          'Feromagnetická soustava má nelineární stupnici, větší spotřebu a při ss chybu vlivem hystereze'
        ],
        vzorce: [
          {
            nazev: 'Absolutní, relativní a procentní chyba měření',
            latex: '\\Delta a = N - S, \\qquad \\Delta_r = \\frac{\\Delta a}{S} = \\frac{N - S}{S}, \\qquad \\delta_s = \\frac{N - S}{S}\\cdot 100\\,\\%',
            popis: '$N$ naměřená hodnota, $S$ skutečná (správná) hodnota.'
          },
          {
            nazev: 'Konstanta měřicího přístroje a citlivost',
            latex: 'K = \\frac{M}{\\alpha_{\\max}}, \\qquad K_p = n\\cdot K, \\qquad C = \\frac{1}{K} = \\frac{\\alpha_{\\max}}{M}',
            popis: '$M$ měřicí rozsah, $\\alpha_{\\max}$ počet dílků stupnice, $n$ násobek zvětšení rozsahu příslušenstvím.'
          }
        ],
        maturita: [
          {
            id: 'mat-elm-zaklady',
            nazev: 'Chyby měření, třída přesnosti a analogové měřicí systémy',
            okruh: 'ELT 6 · Elektrotechnická měření',
            shrnuti: 'Klasifikace měřicích metod a chyb, značky na přístrojích a porovnání hlavních analogových soustav s digitálním multimetrem.',
            osnova: [
              'Definice měření, kalibrace, justování, cejchování; metody přímé/nepřímé a výchylkové/nulové.',
              'Chyby soustavné, nahodilé a omyly; absolutní, relativní a procentní chyba.',
              'Porovnání magnetoelektrické, feromagnetické, elektrodynamické a indukční soustavy.',
              'Údaje na číselníku (třída přesnosti, poloha, zkušební napětí) a princip digitálního voltmetru.'
            ],
            tip: 'Zdůrazni rozdíl mezi magnetoelektrickým systémem (jen ss, lineární stupnice, malá spotřeba) a feromagnetickým (ss i st efektivní hodnota, nelineární stupnice, odolný).'
          }
        ]
      },
      {
        id: 'elt6-mereni-u-i',
        nazev: 'Měření elektrického napětí a proudu',
        podnazev: 'ELM 2 · Voltmetr, ampérmetr, MTP/MTN a klešťový ampérmetr',
        definice: 'Měření napětí (voltmetr) a proudu (ampérmetr) musí co nejméně ovlivňovat poměry v obvodu. Pro velké rozsahy se v DC používají předřadníky a bočníky, v AC silnoproudu měřicí transformátory napětí (MTN) a proudu (MTP).',
        body: [
          {
            nazev: 'Voltmetr a ampérmetr – zapojení a vnitřní odpor',
            popis: 'Voltmetr se zapojuje vždy paralelně a má mít co největší vnitřní odpor ($R_V \\to \\infty$; digitální $1\\text{–}10\\,\\text{M}\\Omega$). Ampérmetr se zapojuje vždy sériově a má mít co nejmenší vnitřní odpor ($R_A \\to 0\\,\\Omega$). Zvětšení rozsahu: sériový předřadník $R_p$ (V), paralelní bočník $R_B$ (A).'
          },
          {
            nazev: 'Měřicí transformátory napětí (MTN) a proudu (MTP)',
            popis: 'Používají se jen v AC obvodech pro velké proudy a vysoká napětí (galvanické oddělení a bezpečnost). MTN má normované sekundární napětí $U_{2N} = 100\\,\\text{V}$ (výjimečně $110\\,\\text{V}$); MTP má normovaný sekundární proud $I_{2N} = 5\\,\\text{A}$ nebo $1\\,\\text{A}$.'
          },
          {
            nazev: 'Klešťový ampérmetr a Hallova sonda',
            popis: 'Měří proud bez rozpojení obvodu (rozevírací jádro obepne vodič). Klasické transformátorové kleště měří jen AC proud; kleště s Hallovou sondou měří i DC proud.'
          }
        ],
        zasady: [
          'Před měřením nastavit vždy největší rozsah a postupně jej snižovat; ampérmetr se nesmí nikdy připojit paralelně na zdroj (zkrat!).',
          'Sekundární vinutí MTN i MTP musí být jednopólově uzemněno. Sekundár MTP se za provozu nesmí nikdy rozpojit (hrozí nebezpečné přepětí), sekundár MTN se nesmí zkratovat.',
          'Magnetoelektrický přístroj s usměrňovačem je cejchován v efektivní hodnotě pro sinusový průběh – u nesinusových signálů vzniká chyba tvaru.'
        ],
        vyhody: [
          'MTP/MTN zajišťují galvanické oddělení od VN, malé ztráty a možnost umístit měřidlo daleko od vodiče',
          'Klešťový ampérmetr umožňuje měření za provozu bez rozpojení obvodu'
        ],
        nevyhody: [
          'MTP/MTN fungují jen pro střídavý proud a vnášejí chybu převodu i fázovou chybu',
          'Klešťový ampérmetr má nižší přesnost než klasický sériový ampérmetr'
        ],
        vzorce: [
          {
            nazev: 'Předřadník voltmetru ($R_p$) a bočník ampérmetru ($R_B$)',
            latex: 'R_p = R_V\\,(n - 1) \\;\\left(n = \\frac{U}{U_V}\\right), \\qquad R_B = \\frac{R_A}{n - 1} \\;\\left(n = \\frac{I}{I_A}\\right)',
            popis: '$R_V, R_A$ vnitřní odpory měřidel, $n$ násobek rozšíření měřicího rozsahu.'
          },
          {
            nazev: 'Převody MTN, MTP a Hallovo napětí',
            latex: 'k_U = \\frac{U_{1N}}{U_{2N}}, \\; U_1 = k_U U_2, \\qquad k_I = \\frac{I_{1N}}{I_{2N}}, \\; I_1 = k_I I_2, \\qquad U_H = k\\,I\\,B',
            popis: '$k_U, k_I$ jmenovité převody měřicích transformátorů; $U_H$ napětí Hallovy sondy.'
          }
        ],
        maturita: [
          {
            id: 'mat-elm-u-i',
            nazev: 'Měření napětí a proudu, zvětšování rozsahů a měřicí transformátory',
            okruh: 'ELT 6 · Elektrotechnická měření',
            shrnuti: 'Zapojení V-metru a A-metru, návrh předřadníku a bočníku, bezpečnostní pravidla MTP/MTN a princip klešťového ampérmetru.',
            osnova: [
              'Zapojení a požadavky na vnitřní odpor voltmetru ($R_V \\to \\infty$) a ampérmetru ($R_A \\to 0$).',
              'Výpočet předřadníku $R_p$ a bočníku $R_B$.',
              'Měřicí transformátory MTN ($100\\,\\text{V}$) a MTP ($5\\,\\text{A} / 1\\,\\text{A}$) a klíčové bezpečnostní zásady.',
              'Klešťový ampérmetr (AC transformátorový vs. DC/AC s Hallovou sondou).'
            ],
            tip: 'Klasická maturitní dvojice bezpečnostních otázek: nikdy nerozpojovat sekundár MTP (vznikne vysoké přepětí a přesycení jádra) a nikdy nezkratovat sekundár MTN!'
          }
        ]
      },
      {
        id: 'elt6-mereni-r-z',
        nazev: 'Měření elektrického odporu, impedance, L a C',
        podnazev: 'ELM 3 · Ohmova metoda, můstky, izolace a AC měření',
        definice: 'Elektrické odpory se měří v rozsahu $10^{-6}\\,\\Omega$ až $10^{14}\\,\\Omega$ (malé do $1\\,\\Omega$, střední $1\\,\\Omega\\text{–}10^6\\,\\Omega$, velké nad $10^6\\,\\Omega$) přímými, nepřímými (Ohmova metoda), porovnávacími nebo přesnými můstkovými metodami.',
        body: [
          {
            nazev: 'Přímé měření ohmmetrem',
            popis: 'Analogový ohmmetr (baterie + měřidlo, nutnost seřízení elektrické nuly při zkratu) nebo digitální ohmmetr (měří úbytek napětí při konstantním proudu). Měří se zásadně při vypnutém napájení mimo obvod.'
          },
          {
            nazev: 'Nepřímá Ohmova metoda (malé vs. velké odpory)',
            popis: 'Pro malé odpory ($R_x \\ll R_V$) připojujeme voltmetr přímo paralelně k $R_x$ (měří přesné napětí). Pro velké odpory ($R_x \\gg R_A$) připojujeme ampérmetr přímo do série s $R_x$ (měří přesný proud). Pro velmi malé odpory se užívá čtyřsvorkové zapojení (vyloučí odpor přívodů).'
          },
          {
            nazev: 'Můstkové (nulové) metody a měření izolace/zemnění',
            popis: 'Wheatstoneův můstek (střední odpory $0{,}1\\,\\Omega\\text{–}10^6\\,\\Omega$, přesnost až $\\pm 0{,}06\\,\\%$, v rovnováze teče indikátorem nulový proud $I_G = 0$). Thomsonův můstek (přesné měření malých odporů). Izolační odpory se měří vysokým ss napětím ($500\\text{–}5000\\,\\text{V}$, odečet po 1 min); zemní odpor s pomocnými sondami.'
          },
          {
            nazev: 'Měření impedance, indukčnosti L a kapacity C v AC',
            popis: 'VA metodou změříme $Z = U_{\\text{stř}}/I_{\\text{stř}}$; u cívky navíc ss proudem změříme činný odpor vinutí $R$ a vypočteme $X_L$ a $L$. Přesněji střídavými můstky (Maxwellův-Wienův, Owenův).'
          }
        ],
        vyhody: [
          'Wheatstoneův můstek: velmi vysoká přesnost díky nulovému odběru indikátoru v rovnováze',
          'Ohmova metoda: umožňuje měřit odpor za provozního zatížení (vliv proudu a teploty)'
        ],
        nevyhody: [
          'Ohmmetr: nižší přesnost a nutnost odpojit součástku od napájení',
          'Ohmova metoda: chyba vlastní spotřeby měřidel vyžadující správnou volbu zapojení nebo korekci'
        ],
        vzorce: [
          {
            nazev: 'Ohmova metoda s korekcí vlastní spotřeby',
            latex: 'R_x = \\frac{U}{I_A - \\frac{U}{R_V}} \\;(\\text{malé }R), \\qquad R_x = \\frac{U_V}{I} - R_A \\;(\\text{velké }R)',
            popis: 'Korekce odčítá proud tekoucí voltmetrem (u malých $R$) nebo odpor ampérmetru (u velkých $R$).'
          },
          {
            nazev: 'Wheatstoneův můstek a porovnávací metoda',
            latex: 'R_1 R_4 = R_2 R_3 \\implies R_x = R_2\\frac{R_3}{R_4}, \\qquad R_x = R_N\\frac{U_x}{U_N}',
            popis: 'Rovnovážná podmínka Wheatstoneova můstku (při $I_G = 0$).'
          },
          {
            nazev: 'VA metoda pro indukčnost $L$ a kapacitu $C$',
            latex: 'Z = \\frac{U_{\\text{stř}}}{I_{\\text{stř}}}, \\quad X_L = \\sqrt{Z^2 - R^2}, \\quad L = \\frac{X_L}{2\\pi f}, \\qquad C = \\frac{I}{2\\pi f U}',
            popis: 'Činný odpor cívky $R = U_{\\text{ss}}/I_{\\text{ss}}$ se musí změřit stejnosměrným proudem.'
          }
        ],
        maturita: [
          {
            id: 'mat-elm-odpor',
            nazev: 'Metody měření odporu (Ohmova metoda, můstky) a impedance',
            okruh: 'ELT 6 · Elektrotechnická měření',
            shrnuti: 'Dvě varianty Ohmovy metody, Wheatstoneův a Thomsonův můstek, měření izolačního odporu a určení $L, C$ v AC.',
            osnova: [
              'Rozdělení odporů dle velikosti a přímé měření ohmmetrem (pravidlo odpojeného napájení).',
              'Nepřímá Ohmova metoda – schéma pro malé vs. velké odpory, korekce vlastní spotřeby, čtyřsvorkové měření.',
              'Wheatstoneův (střední $R$) a Thomsonův (malé $R$) můstek.',
              'Měření izolačních/zemních odporů a měření $Z, L, C$ v AC obvodu.'
            ],
            tip: 'Pamatuj jednoduché pravidlo pro Ohmovu metodu: u malého odporu chci změřit přesně malé napětí (voltmetr přímo na $R_x$); u velkého odporu chci změřit přesně malý proud (ampérmetr přímo u $R_x$).'
          }
        ]
      },
      {
        id: 'elt6-va-charakteristiky',
        nazev: 'Teorie měření VA charakteristik a polovodičové diody',
        podnazev: 'ELM 4 · PN přechod, parametry diod, Si/Ge, Schottky, Zener, LED, fotodioda, varikap',
        definice: 'Voltampérová charakteristika je grafická závislost proudu dvojpólem na přiloženém napětí $I = f(U)$ (při ustáleném ss měření bod po bodu jde o statickou VA charakteristiku). Polovodičová dioda je nelineární dvojpól s jedním PN přechodem (anoda A = polovodič P, katoda K = polovodič N), který vede proud jednosměrně.',
        body: [
          {
            nazev: 'Lineární rezistor vs. nelineární žárovka',
            popis: 'Lineární rezistor má přímkovou charakteristiku procházející počátkem se strmostí $1/R$. U žárovky roste teplota wolframového vlákna a s ní odpor ($11\\text{–}13\\times$ vyšší než za studena) → křivka se ohýbá a její strmost s napětím klesá.'
          },
          {
            nazev: 'Princip PN přechodu a hradlové vrstvy',
            popis: 'Na rozhraní polovodičů typu P (díry) a N (elektrony) vzniká difúzí vyprázdněná **hradlová vrstva** bez volných nosičů. V **propustném směru** ($+$ na A, $-$ na K) se hradlová vrstva zužuje a po překročení prahového (difuzního) napětí $U_T$ proud strmě roste. V **závěrném směru** ($-$ na A, $+$ na K) se hradlová vrstva rozšiřuje a teče jen zanedbatelný proud minoritních nosičů $I_R$ až do průrazného napětí.'
          },
          {
            nazev: 'Katalogové a mezní parametry diod',
            popis: '`U_F` (úbytek napětí v propustném směru), `I_FAV` (max. střední propustný proud), `I_FSM` (max. jednorázový špičkový nárazový proud), `U_RRM` (max. opakovatelné závěrné napětí), `I_R` (závěrný proud), `P_tot` (max. ztrátový výkon pouzdra bez/s chladičem) a `t_rr` (zotavovací doba – rychlost přechodu z vodivého do závěrného stavu).'
          },
          {
            nazev: 'Usměrňovací a univerzální diody (Si vs. Ge)',
            popis: 'Křemíkové (Si): prahové napětí $U_T \\approx 0{,}65\\text{–}0{,}7\\,\\text{V}$, velmi malý závěrný proud ($I_R < 1\\,\\mu\\text{A}$), vysoké $U_{RRM}$ (stovky až tisíce V) a teplotní odolnost (do $150\\text{–}175\\,{}^\\circ\\text{C}$). Germaniové (Ge): nižší $U_T \\approx 0{,}2\\text{–}0{,}3\\,\\text{V}$, ale výrazně větší $I_R$ (desítky $\\mu\\text{A}$) a nízká teplotní odolnost (dnes jen speciální VF/detekční účely).'
          },
          {
            nazev: 'Schottkyho dioda (přechod kov–polovodič)',
            popis: 'Využívá přechod kov–polovodič a vede pouze majoritními nosiči → nemá akumulaci minoritního náboje, má extrémně krátkou zotavovací dobu $t_{rr}$ (ideální pro rychlé spínané zdroje a DC-DC měniče) a nízký úbytek $U_F \\approx 0{,}2\\text{–}0{,}4\\,\\text{V}$. Nevýhodou je větší závěrný proud $I_R$ a nižší max. závěrné napětí $U_{RRM}$ (typicky $20\\text{–}100\\,\\text{V}$).'
          },
          {
            nazev: 'Zenerova (stabilizační) dioda',
            popis: 'Plošný PN přechod navržený pro trvalý **nedestruktivní průraz v závěrném směru** (pod cca $5\\,\\text{V}$ Zenerův jev, nad cca $6\\,\\text{V}$ lavinový průraz). Od dosažení Zenerova napětí $U_Z$ roste proud prudce při téměř konstantním napětí → používá se v závěrném směru (vždy se sériovým srážecím rezistorem) pro stabilizaci a tvorbu referenčního napětí.'
          },
          {
            nazev: 'LED (svítivá dioda)',
            popis: 'Při rekombinaci elektronů a děr v propustném směru vyzařuje světlo (elektroluminiscence); barva a prahové napětí závisí na materiálu polovodiče (IR $\\approx 1{,}2\\,\\text{V}$, červená $1{,}6\\text{–}2{,}0\\,\\text{V}$, zelená $\\approx 2{,}2\\,\\text{V}$, modrá a bílá $3{,}2\\text{–}3{,}6\\,\\text{V}$). Má velmi nízkou závěrnou odolnost (obvykle jen ~$5\\,\\text{V}$) a musí se vždy napájet proudovým zdrojem nebo přes sériový srážecí rezistor.'
          },
          {
            nazev: 'Další speciální diody (fotodioda, varikap, TVS)',
            popis: '**Fotodioda:** pracuje zpravidla v závěrném směru – fotoproud je přímo úměrný intenzitě dopadajícího světla (optické snímače, optočleny). **Varikap (kapacitní dioda):** využívá závislost kapacity hradlové vrstvy na velikosti závěrného napětí k elektronickému ladění oscilačních obvodů. **TVS / Transil:** rychlá ochranná dioda ořezávající přepěťové špičky a ESD impulsy.'
          },
          {
            nazev: 'Značení vývodů a testování diody multimetrem',
            popis: 'Katoda (K) je na pouzdře klasické diody označena barevným proužkem; u LED je katoda kratší vývod a zploštělá hrana pouzdra. V režimu testu diod na multimetru zobrazí dobrá Si dioda v propustném směru ($+$ na A) hodnotu cca `0.55–0.70 V` a v závěrném `OL` (nekonečno).'
          }
        ],
        zasady: [
          'Měření VA charakteristiky vychází z nepřímé Ohmovy metody (nastavitelný ss zdroj + voltmetr + ampérmetr).',
          'Při měření a provozu diod (zejména LED a Zenerovy diody) je nezbytné proudové omezení (sériový rezistor nebo zdroj proudu), protože malý nárůst napětí nad $U_T$ způsobí strmý, destrukční nárůst proudu.',
          'U výkonových diod kontrolovat ztrátový výkon $P = U_F \\cdot I_F$ a podle potřeby zajistit chlazení.'
        ],
        vyhody: [
          'Polovodičové diody mají malé rozměry, dlouhou životnost bez pohyblivých částí, rychlé spínání (Schottky) a vysokou účinnost (LED)'
        ],
        nevyhody: [
          'Úbytek napětí $U_F$ způsobuje ztrátový výkon a zahřívání; citlivost na překročení mezního proudu $I_{FAV}$, závěrného napětí $U_{RRM}$ a teploty přechodu'
        ],
        vzorce: [
          {
            nazev: 'Statický a dynamický odpor diody, ztrátový výkon',
            latex: 'R_S = \\frac{U_F}{I_F}, \\qquad r_d = \\frac{\\Delta U_F}{\\Delta I_F}, \\qquad P_D = U_F\\cdot I_F \\le P_{\\text{tot}}',
            popis: 'Statický odpor $R_S$ platí pro daný pracovní bod; dynamický odpor $r_d$ vyjadřuje sklon tečny k VA charakteristice.'
          },
          {
            nazev: 'Výpočet srážecího rezistoru pro LED a Zenerovu diodu',
            latex: 'R_{\\text{LED}} = \\frac{U - U_F}{I_F}, \\qquad R_Z = \\frac{U_{\\text{vst}} - U_Z}{I_Z + I_{\\text{zát}}}',
            popis: '$U$ napájecí napětí, $U_F$ propustné napětí LED, $I_F$ požadovaný proud (běžně $10\\text{–}20\\,\\text{mA}$); u Zenerovy diody $I_Z$ proud diodou a $I_{\\text{zát}}$ proud zátěží.'
          }
        ],
        maturita: [
          {
            id: 'mat-elm-va',
            nazev: 'Polovodičové diody – princip PN přechodu, druhy a VA charakteristiky',
            okruh: 'ELT 6 · Elektrotechnická měření',
            shrnuti: 'Detailní rozbor PN přechodu, katalogových parametrů diod, rozdílů mezi jednotlivými druhy diod a měření jejich VA charakteristik.',
            osnova: [
              'Princip PN přechodu a chování hradlové vrstvy v propustném a závěrném směru.',
              'Statická VA charakteristika rezistoru, žárovky a diody; statický ($R_S$) vs. dynamický ($r_d$) odpor a mezní parametry (`U_RRM`, `I_FAV`, `P_tot`, `t_rr`).',
              'Srovnání diod: Si vs. Ge, Schottkyho (kov–polovodič, rychlá, nízký $U_F$), Zenerova (průraz v III. kvadrantu, stabilizace $U_Z$), LED (výpočet srážecího rezistoru), fotodioda, varikap, TVS.',
              'Značení katody na pouzdře, test diody multimetrem a zásada proudového omezení při měření.'
            ],
            tip: 'Uměj nakreslit do jednoho grafu křivku Si diody ($U_T \\approx 0{,}65\\,\\text{V}$), Schottkyho diody (nižší $U_T \\approx 0{,}3\\,\\text{V}$, vyšší $I_R$), LED ($1{,}6\\text{–}3{,}6\\,\\text{V}$) a Zenerovy diody (strmý zlom v III. kvadrantu při $U_Z$) a z hlavy spočítat rezistor k LED ($R = (U - U_F)/I_F$).'
          }
        ]
      },
      {
        id: 'elt6-usmernovace-osciloskop',
        nazev: 'Teorie usměrňovačů, měření výkonu a osciloskop',
        podnazev: 'ELM 5 · Teorie: jednocestný/Graetzův usměrňovač, filtrace, wattmetr a osciloskop',
        definice: 'Diodový usměrňovač přeměňuje střídavé napětí na tepavé stejnosměrné napětí (základ napájecích zdrojů). Osciloskop zobrazuje časový průběh napěťových signálů; wattmetr a indukční elektroměr měří výkon a elektrickou práci.',
        body: [
          {
            nazev: 'Jednocestný a dvoucestný (Graetzův) usměrňovač',
            popis: 'Jednocestný (1 dioda): propouští jen jednu půlvlnu ($f_{\\text{výst}} = f_{\\text{vst}}$), silné zvlnění. Dvoucestný můstkový – Graetzův (4 diody): využívá obě půlvlny ($f_{\\text{výst}} = 2 f_{\\text{vst}}$), dvojnásobná ss složka, ale úbytek na 2 diodách a nemá společnou zem vstupu a výstupu. Dvoucestný se 2 diodami vyžaduje transformátor se středovou odbočkou.'
          },
          {
            nazev: 'Filtrace kondenzátorem a diodový omezovač',
            popis: 'Paralelní filtrační (elektrolytický) kondenzátor dodává proud zátěži v poklesech půlvln, zvyšuje střední hodnotu $U_{AV}$ a zmenšuje zvlnění $\\Delta U = U_{\\max} - U_{\\min}$. Diodový omezovač ořezává špičky signálu na definovanou úroveň.'
          },
          {
            nazev: 'Měření výkonu (wattmetr) a práce (indukční elektroměr)',
            popis: 'Činný výkon měří elektrodynamický wattmetr (svorky s tečkou se spojují na přívodu od zdroje). Indukční elektroměr pracuje jako asynchronní motor s hliníkovým kotoučem a brzdným magnetem; otáčky jsou úměrné výkonu (konstanta udává otáčky na $1\\,\\text{kWh}$).'
          },
          {
            nazev: 'Osciloskop – princip a zásady měření',
            popis: 'Analogový osciloskop má vakuovou Braunovu obrazovku (katoda, Wehneltův válec, vychylovací destičky X a Y), Y-zesilovač a časovou základnu (pilové napětí na osu X). Má vysoký vstupní odpor ($1\\,\\text{M}\\Omega$, se sondou $10:1$ pak $10\\,\\text{M}\\Omega$).'
          }
        ],
        zasady: [
          'Běžný osciloskop měří napětí proti společné zemi (kostře) – u Graetzova můstku proto nelze současně měřit vstup i výstup bez oddělovacího transformátoru nebo izolovaných vstupů!',
          'U filtračního elektrolytického kondenzátoru je nutné striktně dodržet polaritu.'
        ],
        vyhody: [
          'Graetzův usměrňovač: využívá obě půlvlny, dvojnásobná frekvence zvlnění (stačí menší filtrační kondenzátor) a symetrické zatížení transformátoru'
        ],
        nevyhody: [
          'Graetzův usměrňovač: dvojnásobný úbytek napětí (2 diody v sérii) a chybějící společná zem vstupu a výstupu',
          'Jednocestný usměrňovač: velké zvlnění a nesymetrické zatížení transformátoru ss složkou'
        ],
        vzorce: [
          {
            nazev: 'Efektivní a střední hodnota usměrněného napětí (bez filtrace)',
            latex: '\\text{Jednocestný: } U_{EF} = \\frac{U_M}{2}, \\; U_{AV} = \\frac{U_M}{\\pi} \\qquad \\text{Dvoucestný: } U_{EF} = \\frac{U_M}{\\sqrt{2}}, \\; U_{AV} = \\frac{2 U_M}{\\pi}',
            popis: 'U čistého sinusu je $U_{AV} = 0$; zvlnění po filtraci $\\Delta U = U_{\\max} - U_{\\min}$.'
          },
          {
            nazev: 'Odečet napětí a frekvence z obrazovky osciloskopu',
            latex: 'U_{\\text{šš}} = d_Y\\cdot K_{VZ}, \\qquad U_{\\max} = \\frac{U_{\\text{šš}}}{2}, \\qquad T = d_X\\cdot K_{\\text{ČZ}}, \\qquad f = \\frac{1}{T}',
            popis: '$d_Y, d_X$ počet dílků na svislé a vodorovné ose, $K_{VZ}$ citlivost ($\\text{V/dílek}$), $K_{\\text{ČZ}}$ časová základna ($\\text{s/dílek}$).'
          }
        ],
        maturita: [
          {
            id: 'mat-elm-usmernovace',
            nazev: 'Diodové usměrňovače, filtrace kondenzátorem a měření osciloskopem',
            okruh: 'ELT 6 · Elektrotechnická měření',
            shrnuti: 'Porovnání jednocestného a dvoucestného usměrňovače, funkce filtračního kondenzátoru, wattmetr/elektroměr a odečet na osciloskopu.',
            osnova: [
              'Efektivní ($U_{EF}$) vs. střední ($U_{AV}$) hodnota časově proměnného signálu.',
              'Jednocestný vs. Graetzův usměrňovač vs. dvoucestný se středovou odbočkou (schémata, výstupní frekvence, úbytky).',
              'Vyhlazování kondenzátorem a definice zvlnění $\\Delta U$.',
              'Princip osciloskopu, odečet $U_{\\text{šš}}$ a $f$ z rastru a problém společné země u Graetzova můstku.'
            ],
            tip: 'Pamatuj si chyták s osciloskopem: zemní svorky kanálů CH1 a CH2 jsou uvnitř osciloskopu propojené s ochranným vodičem PE – zapojení obou zemí na různá místa Graetzova můstku způsobí zkrat diody!'
          }
        ]
      }
    ]
  }
];
