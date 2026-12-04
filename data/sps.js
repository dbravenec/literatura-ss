/* ==========================================================================
   SPŠ Mechatronika – Stavba a provoz strojů (SPS)
   Zpracováno podle skript Ing. Ladislava Roháčka:
   - SPS I: Součásti
   - SPS II: Převody a mechanismy
   - SPS III: Strojní zařízení

   Struktura:
   dil { dil: 1|2|3, nazev, podnazev, kapitoly[] }
   kapitola {
     id, nazev, podnazev, definice,
     body: [{ nazev, popis }],
     zasady?: [string],
     vyhody?: [string],
     nevyhody?: [string],
     vzorce: [{ nazev, latex, popis }],
     maturita: [{ id, nazev, okruh, shrnuti, osnova: [string], tip }]
   }
   ========================================================================== */

window.SPS_DATA = [
  {
    dil: 1,
    nazev: 'SPS I – Součásti',
    podnazev: 'Normalizace, spoje, pružiny, ložiska, hřídele, spojky, brzdy, potrubí',
    kapitoly: [
      {
        id: 'sps1-uvod',
        nazev: 'Úvod, členění strojních zařízení a normalizace',
        podnazev: 'SPS I · kap. 1 (str. 5–6)',
        definice: 'Stroj je technický systém pracující na základě fyzikálních zákonů, který částečně nebo úplně nahrazuje lidskou práci. Strojní zařízení tvoří více strojů v jednom funkčním celku; přístroj je stroj jemnější konstrukce. Normalizace je tvorba a používání závazných norem za účelem sjednocení výroby, kontroly a vyměnitelnosti součástí.',
        body: [
          {
            nazev: 'Rozdělení strojů podle energetické funkce',
            popis: 'Hnací stroje (motory, např. elektromotor), hnané/pracovní stroje (např. kompresor), kombinované/reverzační (např. reverzační vodní turbína) a stroje/přístroje pro práci s informacemi (měřicí, zkušební, sdělovací).'
          },
          {
            nazev: 'Fyzická skladba strojního zařízení',
            popis: 'Součást (šroub, ložisko) → Podskupina (uložení hřídele) → Skupina (převodovka) → Stroj/Přístroj (soustruh) → Seskupení strojů (výrobní linka, investiční celek).'
          },
          {
            nazev: 'Základní skupiny součástí a celků',
            popis: 'Spoje a spojovací součásti; nádoby, potrubí, armatury a akumulátory; rotující a posuvné součásti; brzdy; optické součásti; převody; mechanismy.'
          },
          {
            nazev: 'Druhy norem',
            popis: 'Podle důležitosti: mezinárodní (ISO), evropské (EN), státní (ČSN), oborové, podnikové. Podle obsahu: normy výrobků, činností a všeobecné normy.'
          }
        ],
        zasady: [
          'Při konstrukci využívat přednostní řady rozměrů a normalizované součásti ze Strojnických tabulek (ST).',
          'Vyměnitelnost součástí je podmíněna normalizovanou soustavou tolerancí a lícování.'
        ],
        vyhody: [
          'Zajištění plné vyměnitelnosti součástí při montáži i servisu',
          'Zvýšení produktivity práce, jakosti a snížení výrobních nákladů',
          'Snadnější mechanizace, automatizace a centralizace výroby'
        ],
        vzorce: [],
        maturita: [
          {
            id: 'mat-sps-normalizace',
            nazev: 'Fyzická skladba stroje a význam normalizace',
            okruh: 'SPS I · Úvod',
            shrnuti: 'Hierarchické členění strojních zařízení a praktický význam technické normalizace (ČSN, EN, ISO) v moderní strojírenské výrobě.',
            osnova: [
              'Definice stroje, strojního zařízení a přístroje; rozdíl mezi hnacím (motor) a hnaným (pracovním) strojem.',
              'Příklad fyzické skladby na konkrétním stroji (např. soustruh: šroub → uložení vřetene → převodovka → soustruh → výrobní linka).',
              'Druhy norem podle závaznosti/důležitosti a podle obsahu; role Strojnických tabulek (ST).',
              'Ekonomický a technický přínos normalizace – zejména vyměnitelnost součástí a sériovost.'
            ],
            tip: 'U maturity uveď konkrétní příklad z praxe (např. ložisko 6204 nebo metrický šroub M10), na kterém vysvětlíš vyměnitelnost bez individuálního dopasování.'
          }
        ]
      },
      {
        id: 'sps1-spoje-rozebiratelne',
        nazev: 'Spoje rozebíratelné (šrouby, kolíky, čepy, pera, klíny, svěrné)',
        podnazev: 'SPS I · kap. 2.1–2.5 (str. 7–45)',
        definice: 'Rozebíratelné spoje umožňují opakovanou montáž a demontáž bez poškození spojovaných součástí. Síly přenášejí tvarovým stykem (normálová napětí), silovým stykem (tření od přítlaku) nebo jejich kombinací.',
        body: [
          {
            nazev: 'Šroubové spoje, druhy a lícování závitů',
            popis: 'Šroub s maticí, do součásti, závrtný. Závity spojovací (M, W, trubkový G/R, oblý Rd) a pohybové (Tr, S, čtvercový); pravý vs. levý (`LH`), vícechodý ($P_h = P\\cdot n$). Lícování dle ČSN (jednotná matice): uložení s vůlí (např. `4H5H/4g`), přechodné i s přesahem (závrtné šrouby). Pevnostní třídy ISO 898 (8.8: $R_m = 800\\,\\text{MPa}$, $R_e = 640\\,\\text{MPa}$).'
          },
          {
            nazev: 'Pojišťování šroubů proti povolení',
            popis: 'Tvarové (závlačka + korunová matice, podložka s nosem, matice KM + podložka MB, drát), silové (pružná podložka, kontramatice, samojistná matice s polyamidovým kroužkem), materiálové (zalakování, lepení, přivaření).'
          },
          {
            nazev: 'Kolíkové a čepové spoje',
            popis: 'Kolíky válcové, kuželové ($1:50$), pružné a rýhované (příčné, podélné, střižné). Čepy (hladké, s hlavou, se závitem, duté, s pojistnou drážkou) umožňují natáčení a počítají se na ohyb + střih + otlačení.'
          },
          {
            nazev: 'Pera, klíny a drážkové spoje',
            popis: 'Pera těsná, výměnná (posuvný náboj) a kotoučová (Woodruffova). Klíny mají úkos $1:100$ (tangenciální $1:100$ až $1:60$) a vytvářejí silový styk. Drážkové spoje (rovnoboké, evolventní, jemné) přenášejí velké krouticí momenty.'
          },
          {
            nazev: 'Svěrné a vzpěrné spoje',
            popis: 'Přenášejí moment třením na válcové ploše (dělený/rozříznutý náboj), kuželové ploše ($K = 1:5$ až $1:10$) nebo přes výměnné rozříznuté kuželové pouzdro; doplňují je **vzpěrné spoje** (stavěcí šroub, rozpěrný kužel).'
          }
        ],
        zasady: [
          'Díry pro válcové a kuželové kolíky se vrtají a vystružují společně přes obě součásti (H7–H11); do slepé díry volit kolík se závitem pro demontáž.',
          'U šroubů namáhaných dynamicky nebo rázy vždy použít vhodné pojištění a sledovat předpětí.',
          'Pero nezpůsobuje radiální házivost náboje (na rozdíl od klínu); rozhodující kontrolou pera bývá otlačení boků v náboji.'
        ],
        vyhody: [
          'Opakovaná rozebíratelnost bez porušení součástí, plná normalizace',
          'Svěrné spoje nezeslabují hřídel drážkou a umožňují snadnou změnu úhlové polohy',
          'Drážkové spoje zvládají velké momenty i axiální posuv náboje pod zatížením'
        ],
        nevyhody: [
          'Vrubový účinek závitů a drážek pro pera snižuje únavovou pevnost hřídele',
          'Riziko samovolného povolení šroubů při vibracích bez pojištění',
          'Klíny mohou vyvolat nesouosost (házivost) náboje'
        ],
        vzorce: [
          {
            nazev: 'Utahovací síla, samosvornost a utahovací moment šroubu',
            latex: 'F_1 = F_0 \\tan(\\psi + \\rho\'), \\quad \\rho\' > \\psi, \\quad M_u = F_0\\frac{d_2}{2}\\tan(\\psi + \\rho\') + F_0\\mu\\frac{d_w+d_a}{4} \\approx 0{,}18 F_0 d',
            popis: '$F_0$ osová síla, $\\psi$ úhel stoupání, $\\rho\'$ redukovaný třecí úhel ($\\tan\\rho\' = \\mu / \\cos(\\alpha/2)$), $d_2$ střední průměr závitu.'
          },
          {
            nazev: 'Pevnostní kontrola šroubu (tah, krut, otlačení, předpětí)',
            latex: '\\sigma_t = \\frac{F}{A_s} \\le \\sigma_{t,D}, \\quad A_j \\ge \\frac{F}{0{,}75\\,\\sigma_D}, \\quad \\sigma_{\\text{red}} = \\sqrt{\\sigma_t^2 + 3\\tau_k^2}, \\quad p = \\frac{F}{\\pi d_2 H_1 z}, \\quad F_s = F_0 + \\chi F',
            popis: '$A_j \\ge F/(0{,}75\\sigma_D)$ zjednodušený návrh šroubu utahovaného pod zatížením; $\\tan\\psi = P_h/(\\pi d_2)$.'
          },
          {
            nazev: 'Kolíkové spoje (střih a otlačení)',
            latex: '\\tau_s = \\frac{4F}{\\pi d^2} \\le \\tau_{s,D} \\;(\\text{jednostřižný}), \\qquad \\tau_s = \\frac{4M_k}{\\pi d^2 D} \\le \\tau_{s,D} \\;(\\text{příčný kolík})',
            popis: '$d$ průměr kolíku, $D$ průměr hřídele, $M_k$ krouticí moment.'
          },
          {
            nazev: 'Těsné pero a drážkový spoj',
            latex: 'F = \\frac{2M_k}{d}, \\quad \\tau_s = \\frac{2M_k}{b\\,l\\,d} \\le \\tau_{s,D}, \\quad p = \\frac{F}{t_1 l} \\le p_D, \\quad p_{\\text{dr}} = \\frac{2M_k}{D_s A\' L} \\le p_D',
            popis: '$b, l$ šířka a nosná délka pera, $t_1$ hloubka drážky v náboji, $A\'$ nosná plocha drážkování na $1\\,\\text{mm}$ délky.'
          },
          {
            nazev: 'Válcový a kuželový svěrný spoj',
            latex: 'F_1 = \\frac{k\\,M_k}{m\\,i\\,d\\,\\mu}, \\qquad F_{\\text{kuž}} \\approx \\pi p d_s l (\\tan\\beta + \\tan\\rho), \\qquad M_{k,\\text{kuž}} \\approx \\frac{\\pi d_s^2 l p_D \\mu}{2 k \\cos\\beta}',
            popis: '$i$ počet šroubů na jedné straně, $k \\ge 2$ bezpečnost proti prokluzu, $m = 1{,}2\\text{–}1{,}4$, $\\tan\\beta = 1/(2K)$.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-srouby',
            nazev: 'Šroubové spoje – druhy, samosvornost a zatěžovací případy',
            okruh: 'SPS I · Rozebíratelné spoje',
            shrnuti: 'Kompletní přehled šroubových spojů, rozklad sil na nakloněné rovině, 5 základních výpočtových případů a zásady pojišťování.',
            osnova: [
              'Rozdělení závitů (spojovací vs. pohybové), značení pevnosti šroubů (např. 8.8, 10.9).',
              'Princip nakloněné roviny: utahování $F_1 = F_0\\tan(\\psi+\\rho\')$, podmínka samosvornosti $\\rho\' > \\psi$.',
              '5 výpočtových případů: 1) nepředepnutý utahovaný bez zatížení (čistý tah), 2) utahovaný pod zatížením (tah + krut $\\sigma_{\\text{red}}$), 3) předepnutý osovou silou ($F_s = F_0 + \\chi F$, zbytkové předpětí a únava), 4) silový spoj kolmý k ose ($F \\le F_0\\mu$), 5) lícovaný šroub (střih + otlačení).',
              'Způsoby pojištění šroubů: tvarové, silové a materiálové.'
            ],
            tip: 'Nezapomeň zmínit, proč se u šroubu utahovaného pod zatížením zjednodušeně uvažuje redukované dovolené napětí $0{,}75\\,\\sigma_D$ – krut ze tření v závitu snižuje rezervu v tahu.'
          },
          {
            id: 'mat-sps-hri-naboj',
            nazev: 'Spojení hřídele s nábojem (pera, klíny, drážky, svěrné spoje)',
            okruh: 'SPS I · Rozebíratelné spoje',
            shrnuti: 'Srovnání tvarového a silového spojení hřídele s nábojem, pevnostní kontrola a pravidla volby podle zatížení.',
            osnova: [
              'Těsné pero: tvarový styk, kontrola na smyk a zejména na otlačení boků v náboji ($t_1 \\cdot l$).',
              'Klíny: úkos $1:100$, silový styk, zajišťují i axiální polohu, ale způsobují házivost.',
              'Drážkové spoje: rovnoboké vs. evolventní, přenos velkých momentů a možnost axiálního posuvu (převodovky).',
              'Svěrné spoje: bez drážky (bez vrubu), snadné seřízení úhlové polohy.'
            ],
            tip: 'Když se komise zeptá na rozdíl mezi perem a klínem, vypíchni, že pero sedí boky (nahoře má vůli) a nepředepíná náboj, kdežto klín sedí horní a dolní plochou s úkosem $1:100$.'
          }
        ]
      },
      {
        id: 'sps1-spoje-nerozebiratelne',
        nazev: 'Spoje nerozebíratelné (nalisované, svarové, lepené, pájené, nýtové)',
        podnazev: 'SPS I · kap. 2.6–2.10 (str. 46–64)',
        definice: 'Nerozebíratelné spoje nelze rozpojit bez porušení spojovacího materiálu nebo poškození stykových ploch spojovaných součástí. Využívají materiálový styk (svařování, pájení, lepení), tvarový styk (nýtování) nebo silový styk s plastickým porušením povrchu při demontáži (nalisování).',
        body: [
          {
            nazev: 'Nalisované spoje',
            popis: 'Lisování za studena nebo za tepla (ohřev náboje, podchlazení hřídele). Doporučená uložení H7/p6, H7/r6, H7/s6, H7/u7; sražení hran $5^\\circ\\text{–}15^\\circ$ proti zadření.'
          },
          {
            nazev: 'Svarové spoje, svařitelnost a přídavné materiály',
            popis: 'Svařování tavné (oblouk, plamen, plazma) a tlakové (odporové, třením, ultrazvukem); přídavné materiály: obalené elektrody (ruční) vs. dráty (poměděné/mořené – automatizace). **Stupně svařitelnosti ocelí:** `1a` zaručená (dynamické), `1b` podmíněně zaručená (statické), `2` dobrá (podřadné/opravy), `3` obtížná; při $C_e > 0{,}45$ nutný předehřev.'
          },
          {
            nazev: 'Lepené spoje',
            popis: 'Založeny na adhezi (přilnutí k povrchu) a kohezi (vnitřní soudržnosti lepidla). Spojují různorodé a tenké materiály bez tepelného ovlivnění; musí být namáhány výhradně smykem.'
          },
          {
            nazev: 'Pájené spoje',
            popis: 'Difúze roztavené pájky do nenataveného základního kovu. Pájky měkké ($t_t < 450\\,{}^\\circ\\text{C}$ – cín, těsnění, elektro) a tvrdé ($t_t > 450\\,{}^\\circ\\text{C}$ – mosaz, stříbro, nosné spoje).'
          },
          {
            nazev: 'Nýtové spoje',
            popis: 'Pevné, nepropustné nebo stehové; za studena (tvarový styk) i za tepla (smrštěním vzniká i třecí svěrná síla). Dnes zejména tam, kde nelze svařovat (hliníkové slitiny v letectví).'
          }
        ],
        zasady: [
          'U svarů odčítat délku koncových kráterů: $l_v = l - 2s$ (tupý), $l_v = l - 2a$ (koutový, kde $a = 0{,}7 t$).',
          'Lepené spoje vždy navrhovat s přeplátováním na čistý smyk – lepidla nesnášejí ohyb ani odlupování.',
          'U nalisovaných spojů navrhovat pozvolné přechody a odlehčovací drážky pro snížení koncentrace napětí.'
        ],
        vyhody: [
          'Svarové spoje jsou lehčí a levnější než odlitky, plynotěsné a dobře automatizovatelné',
          'Lepené a pájené spoje umožňují spojovat nesvařitelné a různorodé materiály bez tepelných deformací'
        ],
        nevyhody: [
          'U svarů vzniká vnitřní pnutí, deformace a tepelně ovlivněná oblast (vruby)',
          'Lepené spoje mají nižší pevnost, stárnou a mají malou tepelnou odolnost',
          'Nýtové spoje zeslabují průřez dírami a zvyšují hmotnost'
        ],
        vzorce: [
          {
            nazev: 'Nalisovaný spoj (moment a osová síla)',
            latex: 'M_k \\approx \\frac{\\pi d^2 l\\, p\\, \\mu}{2k}, \\qquad F \\approx \\frac{\\pi d\\, l\\, p\\, \\mu}{k}',
            popis: '$p$ stykový tlak z přesahu, $\\mu$ součinitel tření, $k$ bezpečnost proti prokluzu.'
          },
          {
            nazev: 'Uhlíkový ekvivalent $C_e$ a tupý svar (tah, smyk, ohyb)',
            latex: 'C_e = \\text{C} + \\frac{\\text{Mn}}{6} + \\frac{\\text{Cr}+\\text{Mo}+\\text{V}}{5} + \\frac{\\text{Cu}+\\text{Ni}}{15}, \\qquad \\sigma_t = \\frac{F_\\perp}{s\\,l_v} \\le 0{,}85\\,\\sigma_D, \\quad \\tau_s = \\frac{F_\\parallel}{s\\,l_v} \\le 0{,}7\\,\\sigma_D, \\quad \\sigma_o = \\frac{6 M_o}{s^2 l_v} \\le 0{,}85\\,\\sigma_D',
            popis: 'Při $C_e > 0{,}45$ nutný předehřev; $s$ tloušťka slabšího plechu, výpočtová délka $l_v = l - 2s$ (bez kráterů).'
          },
          {
            nazev: 'Koutový svar (smyk v krčním průřezu)',
            latex: 'a = 0{,}7\\,t, \\quad \\tau_s = \\frac{F}{2 a\\,l_v} \\le \\tau_{sv,D}, \\quad \\tau = \\sqrt{\\tau_s^2 + \\tau_o^2} \\le \\tau_{sv,D}',
            popis: '$a$ výpočtová výška koutového svaru, $t$ odvěsna svaru; $\\tau_{sv,D} = 0{,}75\\,\\sigma_D$ ($F_\\perp$) nebo $0{,}65\\,\\sigma_D$ ($F_\\parallel$).'
          },
          {
            nazev: 'Lepený, pájený a nýtový spoj',
            latex: 'F_{\\text{lep}} = \\frac{b\\,l\\,R_{ms}}{k}, \\qquad \\tau_{\\text{páj}} = \\frac{F}{b\\,l} \\le \\frac{\\tau_{p,s}}{k_s}, \\qquad n_{\\text{nýt}} \\ge \\max\\!\\left(\\frac{4F}{\\pi d^2\\tau_{s,D}},\\; \\frac{F}{d\\,s\\,p_D}\\right)',
            popis: 'U lepení $R_{ms} = 20\\text{–}35\\,\\text{MPa}$, $k = 3\\text{–}5$; u nýtů $d = 2s$ ($s \\le 12\\,\\text{mm}$).'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-svary',
            nazev: 'Svarové spoje – svařitelnost, druhy svarů a pevnostní výpočet',
            okruh: 'SPS I · Nerozebíratelné spoje',
            shrnuti: 'Rozdělení metod svařování, posouzení svařitelnosti ocelí a postup pevnostní kontroly tupého a koutového svaru.',
            osnova: [
              'Tavné vs. tlakové svařování; základní styky a příprava svarových ploch (V, X, U).',
              'Svařitelnost a uhlíkový ekvivalent $C_e$ (hranice $0{,}45$ – nutnost předehřevu).',
              'Výpočet tupého svaru (tloušťka plechu $s$, redukce o krátery $l_v = l - 2s$) vs. koutového svaru (vždy na smyk v průřezu $a = 0{,}7t$, případně skládání smyku a ohybu $\\sqrt{\\tau_s^2 + \\tau_o^2}$).',
              'Porovnání svařenců s odlitky a nýtovanými konstrukcemi.'
            ],
            tip: 'Zdůrazni, že koutový svar se podle normy počítá vždy jako smykový v nejmenším krčním průřezu $a = 0{,}7 t$, i když je spoj tažen kolmo na osu svaru.'
          }
        ]
      },
      {
        id: 'sps1-pruziny',
        nazev: 'Pružiny (ohýbané, kroucené, torzní tyč)',
        podnazev: 'SPS I · kap. 3 (str. 65–71)',
        definice: 'Pružiny jsou pružné strojní součásti určené k akumulaci mechanické energie, tlumení rázů, vytvoření pružného spoje a vyvození vratného pohybu. Charakteristika pružiny popisuje závislost síly $F$ na deformaci $s$ (lineární, progresivní, degresivní).',
        body: [
          {
            nazev: 'Rozdělení podle druhu namáhání',
            popis: 'Namáhané na krut (šroubovité tlačné, tažné, zkrutné; torzní tyč), na ohyb (listové pružiny, svazky pružnic, spirálové) a na tlak (talířové pružiny).'
          },
          {
            nazev: 'Nekovové pružiny',
            popis: 'Pryžové bloky (silentbloky – tlumí vibrace a hluk) a tekutinové/plynokapalinové pružiny.'
          },
          {
            nazev: 'Materiály pružin',
            popis: 'Patentovaný pružinový drát ($\\tau_{D,m} = 480\\text{–}960\\,\\text{MPa}$), plochá pružinová ocel ($\\sigma_{D,m} = 600\\text{–}1700\\,\\text{MPa}$), pro antikorozní a nemagnetické účely fosforový bronz nebo mosaz.'
          }
        ],
        zasady: [
          'Jednoduchá ohýbaná pružina má ideální tvar trojúhelníku (stejná pevnost); rozřezáním na pásy a složením vzniká kompaktní svazek pružnic.',
          'Tlačná šroubovitá pružina musí mít přihnuté a zabroušené závěrné závity a vůli $a_{\\min} = 0{,}1 d$. Indexy stavů: `0` nezatížený, `1` předpružený, `8` plné zatížení, `9` max. zatížení (nadoraz).',
          'U šroubovitých pružin se volí poměr vinutí $i = D/d$ a uvažuje se korekční součinitel zakřivení $K$.'
        ],
        vzorce: [
          {
            nazev: 'Jednoduchá ohýbaná pružina a svazek pružnic',
            latex: '\\sigma_o = \\frac{6 F l}{b h^2} \\le \\sigma_{o,D}, \\quad s = \\frac{4 F l^3}{E b h^3}, \\qquad \\text{Svazek: } \\sigma_o = \\frac{6 F l}{B h^2}, \\quad s = \\varphi\\frac{F l^3}{3 E J_o}, \\quad k = \\frac{3 E J_o}{\\varphi l^3}',
            popis: '$B$ celková šířka pásů svazku pružnic, $\\varphi$ tvarový součinitel, $E$ modul pružnosti, $k = F/s$ tuhost.'
          },
          {
            nazev: 'Šroubovitá tlačná / tažná pružina (namáhaná na krut)',
            latex: '\\tau_k = \\frac{8 K F D}{\\pi d^3} \\le \\tau_{k,D}, \\qquad K = \\frac{i + 0{,}2}{i - 1} \\;\\left(i = \\frac{D}{d}\\right), \\qquad n = \\frac{G\\,d^4 s}{8 F D^3}',
            popis: '$D$ střední průměr pružiny, $d$ průměr drátu, $K$ součinitel zakřivení, $n$ počet činných závitů, $G$ modul ve smyku.'
          },
          {
            nazev: 'Torzní tyč',
            latex: '\\tau_k = \\frac{16 M_k}{\\pi d^3} \\le \\tau_{k,D}, \\qquad s = \\frac{32 l r^2 F}{\\pi d^4 G}, \\qquad \\varphi = \\frac{M_k l}{G J_p}',
            popis: '$M_k = F\\cdot r$, $l$ činná délka tyče, $J_p = \\frac{\\pi d^4}{32}$ polární kvadratický moment.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-pruziny',
            nazev: 'Šroubovité pružiny a svazek pružnic',
            okruh: 'SPS I · Pružiny',
            shrnuti: 'Princip namáhání vinutých pružin na krut, korekce na zakřivení, charakteristika pružiny a konstrukce listových per.',
            osnova: [
              'Účel pružin, lineární vs. progresivní a degresivní charakteristika (tuhost $k = F/s$).',
              'Proč je tlačná šroubovitá pružina namáhána převážně na krut ($M_k = F\\cdot D/2$) a význam součinitele $K$.',
              'Závěrné závity a minimální vůle mezi závity při max. stlačení ($0{,}1 d$).',
              'Přechod od trojúhelníkové nosníkové pružiny ke svazku pružnic (listovému peru).'
            ],
            tip: 'Častá chytáková otázka: „Jak je namáhán drát tlačné šroubovité pružiny?“ Správná odpověď je krutem (s přídavným příčným smykem), nikoli tlakem!'
          }
        ]
      },
      {
        id: 'sps1-loziska',
        nazev: 'Ložiska kluzná a valivá (uložení, výpočty, mazání, těsnění)',
        podnazev: 'SPS I · kap. 4 (str. 72–91)',
        definice: 'Ložiska umožňují vzájemný rotační nebo posuvný pohyb součástí (nejčastěji hřídele ve skříni) při přenosu radiálních i axiálních sil s minimálním třením a opotřebením.',
        body: [
          {
            nazev: 'Kluzná ložiska a režimy tření',
            popis: 'Plošný styk oddělený mazivem: pouzdra, dělené pánve, segmentová ložiska. Tření suché ($\\mu = 0{,}1\\text{–}0{,}25$), smíšené ($0{,}01\\text{–}0{,}1$) a tekutinové ($0{,}001\\text{–}0{,}01$). Mazání hydrodynamické (olejový klín nad $0{,}5\\,\\text{m/s}$), hydrostatické (tlakový olej) a gazostatické (vzduch).'
          },
          {
            nazev: 'Valivá ložiska a značení',
            popis: 'Bodový nebo čárový styk přes valivá tělíska: kuličková (jednořadá, kosoúhlá, naklápěcí), válečková (N, NU, NJ, NUP), jehlová, kuželíková, soudečková, axiální. Příklad značení `6204`: `6` jednořadé kuličkové, `20` rozměrová řada, `04` vrtání $4 \\times 5 = 20\\,\\text{mm}$.'
          },
          {
            nazev: 'Konstrukční zásady axiálního uložení',
            popis: '3 varianty axiálního uložení páru ložisek: 1) **pevné + posuvné** (dilatace hřídele, např. válečkové NU), 2) **obě opřená s montážní vůlí**, 3) **seřiditelná maticemi KM/MB** (kuželíková do O nebo X). Kroužek s obvodovým zatížením (obvykle rotující vnitřní) se ukládá pevně; s bodovým zatížením posuvně.'
          },
          {
            nazev: 'Mazání, těsnění a montáž',
            popis: 'Maziva: plastická maziva, oleje (odvádí teplo; maznice Staufferova vs. samočinná), **tuhá** (grafit, $\\text{MoS}_2$) a **plynná** (vzduch/$\\text{CO}_2$ pro extrémní otáčky). Těsnění bezdotykové (štěrbinové, labyrintové) a dotykové (gufero, plst, O-kroužek). Při montáži působit silou vždy pouze na nalisovávaný kroužek!'
          }
        ],
        zasady: [
          'Materiál kluzné pánve musí být vždy měkčí než čep (bronz, kompozice, PTFE), aby se opotřebovávala levnější součást.',
          'Axiální zajištění kroužků: matice KM + podložka MB, pojistný kroužek, víčko, upínací pouzdro.',
          'Zápichy a zaoblení u osazení hřídele musí mít menší poloměr, než je sražení hrany kroužku ložiska.'
        ],
        vyhody: [
          'Kluzná: vysoká přesnost, tichý chod, tlumení rázů, malé radiální rozměry, dlouhá životnost',
          'Valivá: malé rozběhové tření, plná normalizace, snadná výměna, menší nároky na mazání'
        ],
        nevyhody: [
          'Kluzná: velké tření při rozběhu (smíšené tření), náročné mazání a menší normalizace',
          'Valivá: vyšší hlučnost, citlivost na rázy a nečistoty, větší radiální zástavbové rozměry'
        ],
        vzorce: [
          {
            nazev: 'Trvanlivost valivého ložiska (90 % spolehlivost)',
            latex: 'L_{10} = \\left(\\frac{C}{P}\\right)^p \\;[10^6\\,\\text{ot.}], \\qquad L_{10h} = \\frac{10^6}{3600\\,n}\\left(\\frac{C}{P}\\right)^p \\;[\\text{hod}]',
            popis: '$C$ dynamická únosnost, $P$ ekvivalentní zatížení, $n$ otáčky ($\\text{s}^{-1}$); $p = 3$ (kuličková) nebo $p = 10/3$ (válečková, kuželíková, soudečková).'
          },
          {
            nazev: 'Ekvivalentní radiální, axiální a statické zatížení',
            latex: 'P_r = X\\,F_r + Y\\,F_a, \\qquad P_a = F_a \\;(\\text{kuličkové}), \\quad P_a = F_a + 1{,}2 F_r \\;(\\text{soudečkové}), \\qquad s_0 = \\frac{C_{0r}}{P_{0r}} = 1\\text{–}1{,}5',
            popis: '$P_{0r} = X_0 F_r + Y_0 F_a$; u soudečkových axiálních platí pro $F_r \\le 0{,}55 F_a$; plocha segmentového kluzného ložiska $A = i\\,l\\,b \\approx 0{,}8\\pi d_s b$.'
          },
          {
            nazev: 'Tření a kontrola axiálního kluzného ložiska',
            latex: 'F_t = \\mu F_N, \\qquad M_t = \\xi F_N, \\qquad p = \\frac{F}{\\pi d_s b} \\le p_D',
            popis: '$\\mu$ součinitel kluzného tření, $\\xi$ rameno valivého odporu, $d_s, b$ střední průměr a šířka plochy patního ložiska.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-loziska',
            nazev: 'Výpočet a konstrukce uložení valivých ložisek',
            okruh: 'SPS I · Ložiska',
            shrnuti: 'Kompletní postup návrhu valivého ložiska na trvanlivost $L_{10h}$ a konstrukční zásady uložení, těsnění a montáže.',
            osnova: [
              'Porovnání kluzných a valivých ložisek; typy valivých ložisek podle směru zatížení ($F_r, F_a$).',
              'Výpočtový postup: reakce $F_r, F_a$ → určení $e, X, Y$ → $P_r = X F_r + Y F_a$ → potřebné $C$ z $L_{10h}$ → volba z ST a statická kontrola $s_0$.',
              'Konstrukce uložení: pevné a posuvné ložisko (dilatace hřídele), pravidlo obvodového vs. bodového zatížení kroužků.',
              'Axiální zajištění, mazání, bezdotykové vs. dotykové těsnění a zásada montáže bez přenosu síly přes valivá tělíska.'
            ],
            tip: 'Pamatuj si rozdíl exponentu $p$: u kuličkových ložisek (bodový styk) je $p = 3$, u čárového styku (válečky, kuželíky, soudečky) je $p = 10/3$.'
          }
        ]
      },
      {
        id: 'sps1-hridele',
        nazev: 'Hřídelové čepy a hřídele',
        podnazev: 'SPS I · kap. 5 (str. 92–105)',
        definice: 'Hřídele jsou rotující nebo nosné součásti přenášející krouticí moment (hybné) nebo nesoucí rotující části (nosné). Hřídelové čepy jsou místa uložení hřídele v ložiskách.',
        body: [
          {
            nazev: 'Rozdělení čepů',
            popis: 'Radiální čepy (válcové čelní a krční, kuželové, kulové) zachycují sílu kolmou k ose; axiální čepy (patní, prstencové, hřebenové) zachycují osovou sílu.'
          },
          {
            nazev: 'Rozdělení hřídelů',
            popis: 'Nosné (nepohyblivé i otočné – jen ohyb; ideální tvar stálé pevnosti je kubická parabola) a hybné (krut, příp. krut + ohyb). Podle tvaru hladké, stupňovité, duté, drážkované, klikové, kloubové, ohebné.'
          },
          {
            nazev: 'Duté hřídele a kritické otáčky',
            popis: 'Dutý hřídel o poloviční hmotnosti plného si zachovává 75 % jeho pevnosti. Provozní otáčky nesmějí ležet v blízkosti kritických otáček $n_{kr}$ (nebezpečí rezonance a destrukce).'
          }
        ],
        zasady: [
          'Volit normalizované průměry (zejména pod ložiska a konce hřídelů) a zaoblovat přechody pro omezení vrubového účinku.',
          'Vypočtený pevnostní průměr je vždy průměr jádra – v místě drážky pro pero je nutné průměr zvětšit.',
          'Kromě pevnosti kontrolovat i tuhost: dovolený průhyb $y_D$ a poměrné zkroucení $\\vartheta_D = 0{,}25\\text{–}1^\\circ/\\text{m}$.'
        ],
        vzorce: [
          {
            nazev: 'Krouticí moment a průměr hřídele na prostý krut',
            latex: 'M_k = \\frac{P}{2\\pi n}, \\qquad d \\ge \\sqrt[3]{\\frac{16 M_k}{\\pi \\tau_{k,D}}}, \\qquad d_{\\text{tuh}} \\ge \\sqrt[4]{\\frac{180\\cdot 32 M_k}{\\pi^2 G \\vartheta_D}}',
            popis: '$P$ výkon ($\\text{W}$), $n$ otáčky ($\\text{s}^{-1}$), $\\vartheta_D$ dovolené poměrné zkroucení ($^\\circ/\\text{m}$).'
          },
          {
            nazev: 'Nosný hřídel (ohyb) a kombinované namáhání (ohyb + krut, HMH)',
            latex: 'd_{\\text{nos}} \\ge \\sqrt[3]{\\frac{32 M_{o,\\max}}{\\pi \\sigma_{o,D}}}, \\qquad M_{o,\\text{red}} = \\sqrt{M_{o,\\max}^2 + 0{,}75(\\alpha_B M_k)^2}, \\qquad d \\ge \\sqrt[3]{\\frac{32 M_{o,\\text{red}}}{\\pi \\sigma_{o,D}}}',
            popis: 'Bachův opravný součinitel $\\alpha_B = \\frac{\\sigma_{o,D}}{\\sqrt{3}\\,\\tau_{k,D}}$ zohledňuje rozdílný charakter ohybu (střídavý) a krutu (míjivý).'
          },
          {
            nazev: 'Radiální čep a kritické otáčky',
            latex: 'd \\ge \\sqrt{\\frac{16 F \\lambda}{\\pi \\sigma_{o,D}}} \\;\\left(\\lambda = \\frac{l}{d}\\right), \\qquad n_{kr} = \\frac{1}{2\\pi}\\sqrt{\\frac{g}{y}}',
            popis: '$y$ max. statický průhyb hřídele od vlastní tíhy; dovolený průhyb $y_D = 0{,}0003\\,l$ (běžně), $0{,}0002\\,l$ (obráběcí stroje).'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-hridele',
            nazev: 'Pevnostní a tuhostní návrh hybného hřídele',
            okruh: 'SPS I · Hřídele',
            shrnuti: 'Kompletní postup návrhu stupňovitého hřídele namáhaného současně ohybem a krutem včetně tuhostních a dynamických kontrol.',
            osnova: [
              'Rozdíl mezi nosným a hybným hřídelem; výhody dutých hřídelů.',
              'Postup výpočtu: $P, n \\to M_k \\to$ síly od kol/řemenic $\\to$ reakce v ložiskách $\\to$ průběhy $M_o$ a $M_k$.',
              'Sloučení ohybu a krutu podle HMH s Bachovým součinitelem $\\alpha_B$, výpočet průměru jádra a konstrukční odstupňování.',
              'Kontrola tuhosti (průhyb $y_D$, zkroucení $\\vartheta_D$), vrubového účinku a kritických otáček $n_{kr}$.'
            ],
            tip: 'Nezapomeň uvést, proč se u rotujícího hřídele uplatňuje Bachův součinitel $\\alpha_B$: ohybové napětí se při každé otáčce mění symetricky (střídavé), zatímco krut bývá stálý nebo míjivý.'
          }
        ]
      },
      {
        id: 'sps1-spojky',
        nazev: 'Hřídelové spojky',
        podnazev: 'SPS I · kap. 6 (str. 106–126)',
        definice: 'Hřídelové spojky slouží k přenosu otáčivého pohybu a krouticího momentu mezi dvěma hřídeli. Podle konstrukce umožňují i vyrovnání nesouososti, tlumení rázů, řazení za chodu nebo jištění proti přetížení.',
        body: [
          {
            nazev: 'Mechanicky neovládané (rozpojení jen za klidu)',
            popis: 'Pevné nepružné (trubková, **korýtková** – bez axiálního posuvu hřídelů při montáži, **kotoučová** – vyžaduje axiální posuv, při rázech lícované šrouby, Hirthova), vyrovnávací (Oldhamova, Hookeův kloub do $45^\\circ$, zubová) a pružné (čepová s pryžovými vložkami, Bibby).'
          },
          {
            nazev: 'Mechanicky ovládané (za klidu i za chodu)',
            popis: 'Výsuvné zubové (vyžadují srovnání otáček a souosost) a výsuvné třecí (čelní, kuželové, lamelové – velké momenty při malých rozměrech).'
          },
          {
            nazev: 'Samočinné spojky',
            popis: 'Rozběhové (odstředivé), volnoběžné (válečkové, západkové) a **pojistné**: s porušitelnými prvky (střižné kolíky, trhací tyčky), vysmekovací (kuličkové, západkové, válečkové, zubové) a prokluzovací (kotoučové, lamelové, kuželové).'
          },
          {
            nazev: 'Ostatní typy',
            popis: 'Hydraulické (hydrodynamické), elektromagnetické a magnetické spojky.'
          }
        ],
        zasady: [
          'Spojka se dimenzuje na výpočtový moment $M_v = K \\cdot M_k$ (provozní součinitel $K$ ze ST dle charakteru pohonu a rázů).',
          'Rotující části musí být zakrytovány, hrany sraženy a při vyšších otáčkách musí být spojka vyvážena.',
          'Pojistný střižný kolík se počítá na mez pevnosti ve smyku $\\tau_{p,s} \\approx 0{,}8 R_m$, nikoli na dovolené napětí.'
        ],
        vzorce: [
          {
            nazev: 'Výpočtový moment a pružná čepová spojka ($i$ čepů)',
            latex: 'M_v = K\\,M_k, \\qquad F_1 = \\frac{2 M_v}{D_s\\,i}, \\qquad p = \\frac{F_1}{d_o l} \\le p_D \\;(0{,}4\\text{–}0{,}8\\,\\text{MPa})',
            popis: '$D_s$ roztečný průměr čepů, $d_o, l$ průměr a délka pryžové vložky.'
          },
          {
            nazev: 'Lamelová třecí spojka ($i$ třecích dvojic)',
            latex: 'F_a = \\frac{M_v}{R_s\\,i\\,\\mu}, \\qquad p = \\frac{F_a}{2\\pi R_s b} \\le p_D, \\qquad P_t = \\mu\\,p\\,v \\le P_{D,t}',
            popis: '$R_s$ střední poloměr lamel, $b = R_{\\max} - R_{\\min}$, $P_t$ měrný třecí výkon (kontrola oteplení).'
          },
          {
            nazev: 'Pojistná spojka se střižnými kolíky',
            latex: 'd = \\sqrt{\\frac{4 M_k}{\\pi\\,\\tau_{p,s}\\,R_s\\,i}}, \\qquad \\tau_{p,s} \\approx 0{,}8\\,R_m',
            popis: '$d$ průměr střižného kolíku, který se při dosažení mezního momentu ustřihne.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-spojky',
            nazev: 'Rozdělení, volba a výpočet hřídelových spojek',
            okruh: 'SPS I · Spojky',
            shrnuti: 'Systematický přehled spojek, kritéria volby pro konkrétní strojní uzel a výpočet pružné čepové, lamelové a pojistné spojky.',
            osnova: [
              'Tři hlavní skupiny: neovládané (pevné, vyrovnávací, pružné), ovládané (zubové, třecí) a samočinné (rozběhové, volnoběžné, pojistné).',
              'Výběr spojky podle úlohy: nesouosost (Oldham, Hookeův kloub), tlumení rázů (pružná čepová, Bibby), řazení za chodu (lamelová), ochrana proti přetížení (pojistná).',
              'Výpočtový moment $M_v = K \\cdot M_k$ a kontrola měrného tlaku i třecího výkonu $P_t$ u lamelové spojky.',
              'Specifikum výpočtu střižného kolíku na mez pevnosti $\\tau_{p,s}$.'
            ],
            tip: 'U Hookeova kloubu nezapomeň dodat, že jeden kloub způsobuje nerovnoměrnost úhlové rychlosti – pro rovnoměrný přenos se používají dva klouby (kardanův hřídel) se shodným úhlem zalomení.'
          }
        ]
      },
      {
        id: 'sps1-brzdy',
        nazev: 'Brzdy',
        podnazev: 'SPS I · kap. 7 (str. 127–138)',
        definice: 'Brzdy zpomalují nebo zastavují pohyb břemen, strojů a vozidel (příp. měří výkon motorů) přeměnou kinetické energie na teplo. Základní podmínkou brzdění je $M_b \\ge M_k$.',
        body: [
          {
            nazev: 'Rozdělení podle funkce',
            popis: 'Stavicí (zajištění klidu), spouštěcí (plynulé brzdění s trvalým vývinem tepla – poloviční dovolený měrný výkon $P_T$) a zatěžovací (měření motorů).'
          },
          {
            nazev: 'Mechanické radiální brzdy',
            popis: 'Čelisťové (jednočelisťová, dvoučelisťová vnější a vnitřní – symetrické síly nenamáhají ložiska bubnu) a pásové (jednoduchá, diferenciální s malou ovládací silou, součtová pro oba smysly otáčení).'
          },
          {
            nazev: 'Mechanické axiální a ostatní brzdy',
            popis: 'Kotoučové (výborný odvod tepla, stejný přítlak z obou stran), kuželové, lamelové, samočinné (u kladkostrojů – moment úměrný břemenu), proudové (hydraulické/pneumatické) a elektrické (vířivé proudy, generátorové, protiproud).'
          }
        ],
        zasady: [
          'U diferenciální pásové brzdy dodržet podmínku proti samosvornému zablokování: $a > b\\,e^{\\mu\\alpha}$ (v praxi $a \\ge 2{,}5 b$ pro ocel, $a \\ge 4 b$ s obložením).',
          'U jednoduché pásové brzdy vzroste při opačném smyslu otáčení ovládací síla $e^{\\mu\\alpha}$-krát ($F\' = F\\cdot e^{\\mu\\alpha}$); ocelový pás má tloušťku $2\\text{–}4\\,\\text{mm}$, šířku $40\\text{–}140\\,\\text{mm}$ ($\\sigma_{t,D} = 30\\text{–}50\\,\\text{MPa}$). Součtová brzda ($a = b$) brzdí stejně v obou směrech.',
          'U vozidel používat dvouokruhové systémy, hlídat odvzdušnění, mrtvý chod a tepelné namáhání obložení (ferodo $0{,}3\\text{–}0{,}5\\,\\text{W/mm}^2$, kovokeramika $3\\text{–}5\\,\\text{W/mm}^2$).'
        ],
        vzorce: [
          {
            nazev: 'Čelisťové brzdy (jednočelisťová a dvoučelisťová)',
            latex: 'F_{\\text{1č}} = \\frac{M_b}{i\\,\\mu\\,R_2}, \\qquad F_{\\text{2č}} = \\frac{M_b}{i\\,\\mu\\,D_2}',
            popis: '$M_b$ brzdný moment, $i$ pákový převod, $\\mu$ součinitel tření, $R_2, D_2$ poloměr/průměr brzdového bubnu.'
          },
          {
            nazev: 'Pásové brzdy (Eulerův vztah)',
            latex: 'F_{s1} = F_{s2} e^{\\mu\\alpha}, \\qquad F_{\\text{jedn}} = \\frac{M_b a}{l R_2 (e^{\\mu\\alpha}-1)}, \\qquad F_{\\text{dif/souč}} = \\frac{M_b (a \\mp b e^{\\mu\\alpha})}{l R_2 (e^{\\mu\\alpha}-1)}',
            popis: '$\\alpha$ úhel opásání v radiánech; znaménko $(-)$ platí pro diferenciální, $(+)$ pro součtovou brzdu.'
          },
          {
            nazev: 'Kontrola tlaku a měrného třecího výkonu',
            latex: 'A = \\pi D b\\frac{\\alpha^\\circ}{360^\\circ}, \\qquad p = \\frac{F_n}{A} \\le p_D, \\qquad P_T = p\\,\\mu\\,v \\le P_{T,D}',
            popis: 'Kontrola na oteplení obložení $P_T$ je rozhodující zejména u spouštěcích brzd.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-brzdy',
            nazev: 'Pásové, čelisťové a kotoučové brzdy',
            okruh: 'SPS I · Brzdy',
            shrnuti: 'Princip třecích brzd, Eulerův vztah u pásových brzd, tepelná kontrola a konstrukční porovnání.',
            osnova: [
              'Rozdělení brzd podle funkce (stavicí, spouštěcí, zatěžovací) a principu.',
              'Pásové brzdy: Eulerův vztah $F_{s1} = F_{s2}e^{\\mu\\alpha}$; srovnání jednoduché, diferenciální (pozor na samosvornost $a > b e^{\\mu\\alpha}$) a součtové ($a = b$).',
              'Výhoda dvoučelisťové brzdy oproti jednočelisťové (vyrušení radiálních sil na hřídeli) a výhody kotoučových brzd (odvod tepla).',
              'Tepelná kontrola měrného třecího výkonu $P_T = p\\mu v$ a třecí materiály (ferodo, kovokeramika).'
            ],
            tip: 'Při výpočtu pásové brzdy si vždy pohlídej, že úhel opásání $\\alpha$ v exponentu $e^{\\mu\\alpha}$ musí být v radiánech!'
          }
        ]
      },
      {
        id: 'sps1-potrubi',
        nazev: 'Potrubí a armatury',
        podnazev: 'SPS I · kap. 8 (str. 139–149)',
        definice: 'Potrubní systémy dopravují kapaliny, plyny a páry; armatury slouží k jejich uzavírání, regulaci průtoku, změně směru a jištění soustavy proti přetlaku či zpětnému toku.',
        body: [
          {
            nazev: 'Základní parametry potrubí',
            popis: 'Jmenovitá světlost $DN$ (vnitřní průměr v mm), jmenovitý tlak $PN$ (pracovní přetlak při $20\\,{}^\\circ\\text{C}$, $10 \\times p_{p,\\max}$ v MPa), pracovní teplota a zkušební přetlak $p_z \\approx 1{,}5\\,p_{p,\\max}$.'
          },
          {
            nazev: 'Druhy trubek, spojů a dna tlakových nádob',
            popis: 'Spoje: **přírubové** (hrdla, závitové s krkem, přivařovací ploché/s krkem, točivé), **hrdlové** (temované, svařované, tužené, lepené), závitové (fitinky) a svařované. **Dna tlakových nádob:** půlkulové, vrchlíkové, kuželové, deskové (tvarový součinitel $\\beta = 1{,}1\\text{–}4{,}3$).'
          },
          {
            nazev: 'Uzavírací a pojistné armatury',
            popis: 'Klapky (malý odpor), kohouty (rychlé uzavření, přímý průtok), ventily (změna směru → větší odpor, vhodné k regulaci), šoupátka (přímý průtok, malý odpor, velký zdvih). Pojistné: pružinový a závažový pojistný ventil, zpětný ventil.'
          },
          {
            nazev: 'Barevné značení médií (ČSN)',
            popis: 'Voda – zelená, pára – stříbrošedá, vzduch – modrá, plyny – žlutý okr, kyseliny/zásady – fialová, hořlavé kapaliny – hnědá.'
          }
        ],
        zasady: [
          'Značení potrubí ve schématech: $D \\times s - \\text{č.m.}$; armatur: $DN - PN / \\text{teplota}$.',
          'S rostoucí pracovní teplotou klesá dovolený pracovní přetlak pro dané $PN$.',
          'Pro dlouhé trasy navrhovat tepelné kompenzátory, odvodnění a odvzdušnění.'
        ],
        vzorce: [
          {
            nazev: 'Světlost potrubí (z rovnice kontinuity)',
            latex: 'Q = A\\,v = \\frac{Q_m}{\\rho} \\implies d = \\sqrt{\\frac{4Q}{\\pi v}} = \\sqrt{\\frac{4Q_m}{\\pi v \\rho}}',
            popis: '$Q$ objemový průtok, $Q_m$ hmotnostní průtok, $v$ směrná rychlost proudění z tabulek.'
          },
          {
            nazev: 'Tloušťka stěny trubky a hluboce klenutého dna ($H/D = 0{,}25$)',
            latex: 's \\ge \\frac{p_p D}{2\\sigma_{t,D} v} + c \\;(\\text{do }120\\,{}^\\circ\\text{C}), \\quad s \\ge \\frac{p_p D}{2\\sigma_{t,D} v + p_p} + c \\;(120\\text{–}600\\,{}^\\circ\\text{C}), \\quad s_{\\text{dno}} = \\frac{p_p D \\beta}{4\\sigma_{t,D}} + c',
            popis: '$D$ vnější průměr, $v$ součinitel zeslabení svarem ($1$ bezešvé, $0{,}5\\text{–}0{,}8$ svařované), $c$ přídavek na korozi.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-potrubi',
            nazev: 'Návrh potrubí a porovnání uzavíracích armatur',
            okruh: 'SPS I · Potrubí a armatury',
            shrnuti: 'Výpočet světlosti $DN$ a tloušťky stěny $s$, vztah $PN$ a teploty a rozdíly mezi ventilem, šoupátkem, kohoutem a klapkou.',
            osnova: [
              'Definice $DN$ a $PN$; postup návrhu od průtoku $Q$ přes rychlost $v$ k normalizovanému $DN$ a tloušťce stěny $s$.',
              'Druhy spojů trubek (přírubové, hrdlové, závitové, svařované).',
              'Srovnání ventilu (velká ztráta, dobrá regulace) a šoupátka (malý odpor, velký zdvih, pouze otevřeno/zavřeno) s kohoutem a pojistnými armaturami.',
              'Barevné značení potrubí podle média.'
            ],
            tip: 'Při srovnání ventilu a šoupátka se vždy zaměř na tvar průtokové dráhy – ventil proud láme dvakrát o $90^\\circ$, šoupátko jej nechává procházet rovně.'
          }
        ]
      }
    ]
  },
  {
    dil: 2,
    nazev: 'SPS II – Převody a mechanismy',
    podnazev: 'Převody silové i tvarové, ozubená soukolí, převodovky, kinematické a tekutinové mechanismy',
    kapitoly: [
      {
        id: 'sps2-prevody-silove',
        nazev: 'Převody se silovým stykem (třecí kola a řemeny)',
        podnazev: 'SPS II · kap. 2.1 (str. 4–24)',
        definice: 'Mechanický převod mění otáčky, jejich smysl a krouticí moment mezi hnacím a hnaným strojem (výkon klesá jen o ztráty účinností). U silového styku se síla přenáší třením mezi koly nebo mezi řemenicí a řemenem, což tlumí rázy a chrání proti přetížení prokluzem.',
        body: [
          {
            nazev: 'Třecí kola',
            popis: 'Kontaktní převod pro malé osové vzdálenosti: vnější, vnitřní, s klínovou drážkou (vyšší třecí síla), kuželové a lícní (plynulé převody). Menší hnací kolo se volí z měkčího materiálu (pryž, plast, fíbr) proti vydírání většího kola.'
          },
          {
            nazev: 'Řemenové převody',
            popis: 'Opásaný převod pro větší osové vzdálenosti: otevřený, zkřížený (opačný smysl), polozkřížený (mimoběžné osy), s napínací kladkou. Řemeny ploché (spojování: lepení, drátěná, háčková, drápková spojka), klínové (klasické, úzké, variátorové, násobné) a kruhové. Náboj řemenice: $d_1 = 2d$ (litina), $1{,}6 d$ (ocel).'
          },
          {
            nazev: 'Napínání řemenů',
            popis: 'Posuvem motoru po lyžinách (zvětšení osové vzdálenosti), napínací kladkou (zvětšuje úhel opásání), samonapínáním (tíha motoru na kolébce) nebo zkrácením (ploché řemeny).'
          }
        ],
        zasady: [
          'Nejmenší úhel opásání u menší řemenice musí být $\\beta > 90^\\circ$; osová vzdálenost klínových řemenů $0{,}7(D_p+d_p) < A < 2(D_p+d_p)$.',
          'Klínový řemen musí dosedat boky v drážce řemenice, nikoli na její dno.'
        ],
        vyhody: [
          'Klidný, tichý chod, tlumení rázů a přirozená pojistná funkce proti přetížení',
          'Levná výroba, možnost pohonu více hřídelů jedním řemenem'
        ],
        nevyhody: [
          'Skluz (nepřesný převodový poměr), vysoké zatížení hřídelů a ložisek napínací/přítlačnou silou',
          'Nutnost napínacího ústrojí, stárnutí a teplotní citlivost řemenů'
        ],
        vzorce: [
          {
            nazev: 'Převodový poměr, složený převod, skluz a účinnost',
            latex: 'i_{1,2} = \\frac{n_1}{n_2} = \\frac{D_2}{D_1}, \\quad i_c = i_{1,2}\\cdot i_{3,4}\\cdots, \\quad \\eta_c = \\eta_{1,2}\\cdot\\eta_{3,4}\\cdots, \\quad n_{2\\text{sk}} = n_2\\psi',
            popis: '$\\psi \\in (0{,}95; 0{,}99)$ součinitel skluzu ($i_{1,2\\text{sk}} = i_{1,2}/\\psi$); $P_2 = P_1\\eta$, $M_{k2\\text{sk}} = M_{k2}\\eta$.'
          },
          {
            nazev: 'Obvodová síla a rychlost',
            latex: 'F = \\frac{2M_{k1}}{D_1} = \\frac{P}{v}, \\qquad v = \\pi D_1 n_1',
            popis: '$F$ obvodová síla ($\\text{N}$), $v$ obvodová rychlost ($\\text{m}\\cdot\\text{s}^{-1}$).'
          },
          {
            nazev: 'Třecí kola (přítlačná síla a šířka)',
            latex: 'F_N = \\frac{k\\,F}{\\mu} \\;(k \\ge 1{,}2), \\qquad b \\ge \\frac{F_N}{p_D}, \\qquad F_n = \\frac{F_v}{2\\sin(\\alpha/2)}',
            popis: '$p_D$ dovolený měrný přítlak ($\\text{N/mm}$), $\\alpha$ vrcholový úhel klínové drážky.'
          },
          {
            nazev: 'Klínový řemen (délka, opásání, počet řemenů)',
            latex: 'L_p \\approx 2a + 1{,}57(d_1+d_2) + \\frac{(d_2-d_1)^2}{4a}, \\qquad \\alpha \\approx 180^\\circ - 57\\frac{d_2-d_1}{a}, \\qquad K = \\frac{N}{N_o C_\\alpha C_L C_p C_k}',
            popis: 'ČSN 02 3111: $L_p$ výpočtová délka, $N_o$ jmenovitý výkon 1 řemene, $C$ korekční součinitele, $F_u \\approx 2F$.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-klinove-remeny',
            nazev: 'Převodový poměr, účinnost a návrh klínového řemenového převodu',
            okruh: 'SPS II · Silové převody',
            shrnuti: 'Základní kinematické a silové vztahy převodů, skladba klínového řemene a postup normového návrhu dle ČSN 02 3111.',
            osnova: [
              'Rozdělení převodů (kontaktní vs. opásané, silový vs. tvarový styk); převodový poměr se skluzem a účinnost.',
              'Skladba klínového řemene (tažná textilní vlákna, pryžové jádro, obal) a správná poloha v drážce.',
              'Postup návrhu: profil a průměry řemenic → délka $L_p$ → skutečná osová vzdálenost → úhel opásání $\\alpha$ → počet řemenů $K$.',
              'Způsoby napínání řemenů a přídavné zatížení ložisek ($F_u \\approx 2F$).'
            ],
            tip: 'Při porovnání plochého a klínového řemene zdůrazni klínový efekt v drážce: při stejné napínací síle vyvodí klínový řemen výrazně vyšší normálový přítlak na bocích.'
          }
        ]
      },
      {
        id: 'sps2-prevody-tvarove',
        nazev: 'Řetězové převody, ozubené řemeny a variátory',
        podnazev: 'SPS II · kap. 2.2.1–2.2.3 (str. 25–36)',
        definice: 'Ohebné převody s tvarovým stykem přenášejí obvodovou sílu bez skluzu na střední až velké osové vzdálenosti (až $5\\,\\text{m}$). Variátory umožňují plynulou změnu převodového poměru za chodu změnou výpočtových průměrů.',
        body: [
          {
            nazev: 'Druhy řetězů',
            popis: 'Článkové/svařované (zdvihadla), kloubové (válečkový jedno/víceřadý $>12\\,\\text{m/s}$, pouzdrový, Ewartův rozebíratelný, Gallův pro pomalé těžké pohony), zubové (Renoldův – tichý v olejové lázni až $30\\,\\text{m/s}$) a lamelové (do variátorů).'
          },
          {
            nazev: 'Ozubené řemeny',
            popis: 'Kaučukový/polyamidový řemen s ocelovými lanky a lichoběžníkovými zuby. Spojuje tichý chod a tlumení rázů řemene s bezskluzovým přenosem až do $80\\,\\text{m/s}$ (např. rozvody spalovacích motorů).'
          },
          {
            nazev: 'Variátory (plynulé převody)',
            popis: 'Třecí (čelní, kuželové, diskové až $800\\,\\text{kW}$), řemenové (široký klínový řemen na stavitelných kuželových kotoučích, $\\eta = 80\\text{–}90\\,\\%$) a řetězové (lamelový řetěz v drážkách kuželových kotoučů, $\\eta = 85\\text{–}95\\,\\%$).'
          }
        ],
        zasady: [
          'Max. převodový poměr řetězu $i_{\\max} = 8$ ($t \\le 9{,}525\\,\\text{mm}$), resp. $6$ ($t > 9{,}525\\,\\text{mm}$); optimální osová vzdálenost $a = 40\\,t$.',
          'Počty zubů volit sudý a lichý ($z_1 \\ge 17$, resp. $19$), počet článků $X$ zaokrouhlit na celé sudé číslo a dopočítat $a_{\\text{sk}}$.',
          'Menší kolo z tvrdšího materiálu; minimální průvěs vodorovného řetězu $y_{\\min} = 0{,}01 a$.'
        ],
        vyhody: [
          'Vysoká účinnost řetězů (až 98 %), bez skluzu, menší zatížení ložisek než u řemenů',
          'Osová vzdálenost až $5\\,\\text{m}$ a možnost pohonu více hřídelů ($\\beta < 90^\\circ$)'
        ],
        nevyhody: [
          'Hlučnost, polygonální efekt (nerovnoměrnost chodu), vyšší cena a nárok na mazání',
          'Nevhodné pro častou reverzaci a citlivé na nesouosost rovin kol'
        ],
        vzorce: [
          {
            nazev: 'Roztečný průměr kola a diagramový výkon (ČSN 01 4809)',
            latex: 'D = \\frac{t}{\\sin(180^\\circ/z)}, \\qquad P_d = \\frac{P}{\\chi\\,\\mu}, \\qquad P_{dk} = \\frac{P_d}{\\rho}',
            popis: '$t$ rozteč řetězu, $\\chi$ činitel výkonu, $\\mu$ činitel mazání, $\\rho$ činitel osové vzdálenosti.'
          },
          {
            nazev: 'Síly v řetězu a pevnostní kontrola',
            latex: 'F_1 = F_o + F_c + F_m \\;\\left(F_c = m_1 v^2\\right), \\qquad k_s = \\frac{F_{pt}}{F_1} \\ge 7, \\qquad k_d \\ge 5, \\qquad p = \\frac{F_1}{A} \\le p_D',
            popis: '$F_o$ obvodová, $F_c$ odstředivá, $F_m$ tíhová síla, $k_s/k_d$ statická/dynamická bezpečnost, $A$ plocha kloubu.'
          },
          {
            nazev: 'Počet článků řetězu',
            latex: 'X \\approx \\frac{2a}{t} + \\frac{z_1+z_2}{2} + \\left(\\frac{z_2-z_1}{2\\pi}\\right)^2\\frac{t}{a}',
            popis: 'Zaokrouhluje se na sudé číslo, aby se nemusel použít přechodový (křivý) článek.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-retezy-variatory',
            nazev: 'Řetězové převody a plynulé převodovky (variátory)',
            okruh: 'SPS II · Tvarové převody',
            shrnuti: 'Typy řetězů, konstrukční pravidla návrhu kol, postup výpočtu dle ČSN 01 4809 a srovnání třecích, řemenových a řetězových variátorů.',
            osnova: [
              'Druhy řetězů podle rychlosti a zatížení (válečkový, pouzdrový, Gallův, Renoldův zubový, lamelový).',
              'Konstrukční zásady ($a = 40 t$, $z_1 \\ge 17/19$, sudý/lichý počet zubů, sudý počet článků $X$, průvěs).',
              'Kontrola řetězu na bezpečnost proti přetržení ($k_s \\ge 7, k_d \\ge 5$) a měrný tlak v kloubu.',
              'Princip variátorů a srovnání třecího, řemenového a řetězového provedení.'
            ],
            tip: 'Proč se počet článků $X$ zaokrouhluje na sudé číslo? Protože válečkový řetěz se střídá z vnitřních a vnějších článků – lichý počet by vyžadoval slabší lomený (přechodový) článek.'
          }
        ]
      },
      {
        id: 'sps2-ozubeni',
        nazev: 'Ozubená soukolí a převodovky',
        podnazev: 'SPS II · kap. 2.2.4–2.3 (str. 37–72)',
        definice: 'Ozubené soukolí je kontaktní převod s tvarovým stykem, přesným převodovým poměrem a vysokou účinností ($\\eta_z = 0{,}9\\text{–}0{,}99$). Převodovka je uzavřený celek se skříní, hřídeli, ložisky a mazáním.',
        body: [
          {
            nazev: 'Evolventní ozubení a základní profil Z',
            popis: 'Evolventa vzniká odvalováním přímky po základní kružnici; základní zákon ozubení vyžaduje, aby společná normála v bodě dotyku vždy procházela valivým bodem $V$. Úhel záběru $\\alpha = 20^\\circ$, hlavová vůle $c = 0{,}25 m$, plynulost záběru $\\varepsilon > 1{,}4$.'
          },
          {
            nazev: 'Rozdělení ozubených soukolí a šnekový převod',
            popis: 'Rovnoběžné osy: čelní (přímé, šikmé – normálový řez odpovídá porovnávacímu přímému kolu $z_n$, šípové). Různoběžné osy: kuželová (přímé, šikmé, Gleason/Klingenberg). Mimoběžné osy: šroubová a **šneková** (typy šneků ZA, ZN, ZI, ZK + globoidní kolo; $i$ až $70$, $\\eta = 45\\text{–}90\\,\\%$; 6 kontrol: modul, pitting, opotřebení, únavový lom, **oteplení** a **průhyb šneku**).'
          },
          {
            nazev: 'Podřezání paty zubu a typy korekcí (N, V0, V)',
            popis: 'Pro $\\alpha = 20^\\circ$ je $z_t = 17$ ($z_p = 14$). Druhy korekcí posunutím profilu ($x\\cdot m$): **nekorigované `N`** ($x_1 = x_2 = 0$), **nulové `V0`** ($x_1 = -x_2$, nemění osovou vzdálenost – např. Merrittova) a **obecné `V`** ($x_1 + x_2 \\ne 0$, mění osovou vzdálenost $a_v$ a zabraňuje podřezání).'
          },
          {
            nazev: 'Konstrukce a mazání převodovek',
            popis: 'Pastorek tvrdší než kolo; kontrola na dotykové napětí (pitting) i ohyb v patě zubu. Mazání broděním (ponoření $2\\text{–}4$ moduly pro $v \\le 12\\,\\text{m/s}$) nebo tlakové. Skříň má dělicí rovinu, olejoznak, odvzdušnění a kontrolní víko.'
          }
        ],
        zasady: [
          'Šikmé a kuželové ozubení vyvolává axiální sílu $F_a$ – ložiska musí být dimenzována na axiální zatížení (často kuželíková) s vymezením vůlí.',
          'U šnekových převodovek kontrolovat oteplení a nepřekročit kritickou kluznou rychlost (kalený šnek + fosforový bronz až $30\\,\\text{m/s}$).'
        ],
        vzorce: [
          {
            nazev: 'Geometrie čelního nekorigovaného kola (profil Z)',
            latex: 'm = \\frac{p}{\\pi}, \\quad d = z\\,m, \\quad h_a = m, \\quad h_f = 1{,}25\\,m, \\quad d_a = d + 2m, \\quad d_f = d - 2{,}5m',
            popis: '$m$ modul ozubení ($\\text{mm}$), $p$ rozteč, $d, d_a, d_f$ roztečný, hlavový a patní průměr.'
          },
          {
            nazev: 'Mezní počet zubů a součinitel záběru',
            latex: 'z_t = \\frac{2}{\\sin^2\\alpha} = 17, \\qquad z_p = \\frac{5}{6}z_t = 14, \\qquad \\varepsilon = \\frac{l_b}{p\\cos\\alpha} > 1{,}4',
            popis: 'Platí pro standardní úhel záběru $\\alpha = 20^\\circ$.'
          },
          {
            nazev: 'Šikmá čelní kola (porovnávací kolo) a síly na čelních kolech',
            latex: 'm_t = \\frac{m_n}{\\cos\\beta}, \\quad d = \\frac{z m_n}{\\cos\\beta}, \\quad z_n = \\frac{z}{\\cos^3\\beta}, \\qquad F_a = F\\tan\\beta, \\quad F_r = \\frac{F\\tan\\alpha_n}{\\cos\\beta}, \\quad F_n = \\frac{F}{\\cos\\alpha_n\\cos\\beta}',
            popis: 'Pro přímé zuby ($\\beta=0$): $F = 2M_k/d$, $F_r = F\\tan\\alpha$; $z_n$ umožňuje vyrábět šikmá kola nástrojem pro přímá.'
          },
          {
            nazev: 'Síly na kuželovém a šnekovém soukolí',
            latex: '\\text{Kuž.: } F_{am} = F_{tm}\\tan\\alpha\\sin\\delta, \\; F_{rm} = F_{tm}\\tan\\alpha\\cos\\delta \\qquad \\text{Šnek: } i = \\frac{z_2}{z_1}, \\; F_{a2}=-F_{t1}, \\; F_{r1,2} = F_{t1}\\frac{\\tan\\alpha_n}{\\sin(\\gamma+\\rho_z)}',
            popis: '$\\delta$ vrcholový úhel kuželu; u šnekového soukolí $F_{tw2} = 2M_{k2}/d_{w2}$, $\\gamma$ úhel stoupání šneku.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-ozubeni',
            nazev: 'Evolventní ozubení, korekce, síly v soukolí a stavba převodovek',
            okruh: 'SPS II · Ozubená soukolí',
            shrnuti: 'Klíčové maturitní téma: geometrie čelního ozubení, podřezání a korekce, rozklad sil u přímých/šikmých/kuželových/šnekových kol a konstrukce převodovky.',
            osnova: [
              'Základní zákon ozubení, geometrie profilu Z ($m, d, d_a, d_f, h_a, h_f, c$) a podmínka plynulosti záběru $\\varepsilon > 1{,}4$.',
              'Mezní počet zubů ($z_t=17, z_p=14$), příčina podřezání a význam korekce $+V$.',
              'Rozklad sil u čelních přímých ($F, F_r$), šikmých ($+F_a$), kuželových a šnekových kol (vysoký převod, ztráty teplem).',
              '4 pevnostní kontroly (pitting a ohyb v patě zubu – únavově i staticky) a konstrukce převodovky (uložení, vymezení vůlí, mazání broděním).'
            ],
            tip: 'Uměj z hlavy nakreslit rozklad sil v zubu šikmého čelního kola ($F, F_r, F_a$) a zdůvodnit, proč se používají šípová kola (axiální síly se uvnitř kola vyruší).'
          }
        ]
      },
      {
        id: 'sps2-kinematicke',
        nazev: 'Kinematické mechanismy',
        podnazev: 'SPS II · kap. 3.1 (str. 73–117)',
        definice: 'Kinematický mechanismus je soustava pohyblivě spojených členů (kinematických dvojic) konající nerovnoměrný periodický pohyb za účelem přeměny druhu, směru a velikosti pohybu nebo síly.',
        body: [
          {
            nazev: 'Kinematické dvojice, šroubový a pákový mechanismus',
            popis: 'Dvojice dle stupňů volnosti: $i=1$ (posuvný, otočný), $i=2$ (křížový, kulisový, valivý, otočně-posuvný), $i=3$ (kulový, dvojice desek); rám se značí `1`. **Šroubový** (Tr, oblý, kuličkový $\\eta$ až 93 %); **pákový** (3 druhy pák – převod síly a dráhy).'
          },
          {
            nazev: 'Klikový a výstředníkový mechanismus',
            popis: 'Mění přímočarý vratný pohyb na rotační (s křižákem u velkých pomaluběžných strojů, zkrácený u motorů a kompresorů). Součásti: píst (s ovalitou a kuželovitostí kvůli dilataci), pístní čep, ojnice, klikový hřídel, setrvačník (přechod úvratí).'
          },
          {
            nazev: 'Kulisový a vačkový mechanismus',
            popis: 'Kulisový (posuvný, kyvný, otáčivý – zrychlený zpětný chod obrážečky). Vačkový (rovinné i prostorové vačky) realizuje libovolný zákon pohybu (lineární, parabolický, sinusový) včetně fází klidu.'
          },
          {
            nazev: 'Mechanismy s přerušovaným pohybem',
            popis: 'Západkový (rohatka + západka), maltézský kříž, krokový (kotva + stoupací kolo), mžikové spínače, odstředivé regulátory a tlumiče.'
          }
        ],
        zasady: [
          'Šroubový mechanismus při větším vysunutí kontrolovat na vzpěr (Tetmajer $\\lambda < 90$, Euler $\\lambda \\ge 90$).',
          'U rychloběžného klikového mechanismu vyvažovat rotující ($m_c$) i posuvné ($m_s$) hmoty; ojnici kontrolovat na vzpěr i ohyb od odstředivé síly.',
          'U vačky hlídat max. úhel tlaku $\\mu_k = 45^\\circ$ a stykový tlak dle Hertze; u západky umístit čep nad tečnu k rohatce.'
        ],
        vyhody: [
          'Velké silové převody, odolnost vůči teplotám, jednoduchá výroba bez tlakových rozvodů',
          'Vačky umožňují libovolný přesně definovaný zákon pohybu'
        ],
        nevyhody: [
          'Velké setrvačné síly, nevyváženost, tření, hlučnost a omezená plynulá regulace rychlosti'
        ],
        vzorce: [
          {
            nazev: 'Kinematika klikového mechanismu ($\\lambda = r/l$)',
            latex: 'x = r\\!\\left(1 - \\cos\\alpha \\pm \\frac{\\lambda}{2}\\sin^2\\alpha\\right), \\quad c = r\\omega\\!\\left(\\sin\\alpha \\pm \\frac{\\lambda}{2}\\sin 2\\alpha\\right), \\quad a = r\\omega^2(\\cos\\alpha \\pm \\lambda\\cos 2\\alpha)',
            popis: 'Extrémy zrychlení: $a_{H\\acute{U}} = r\\omega^2(1+\\lambda)$, $a_{D\\acute{U}} = -r\\omega^2(1-\\lambda)$; střední pístová rychlost $c_s = 2 L n$.'
          },
          {
            nazev: 'Silové poměry klikového mechanismu a ojnice',
            latex: 'F_p = p\\frac{\\pi D^2}{4}, \\quad F_s = m_s r\\omega^2(\\cos\\alpha \\pm \\lambda\\cos 2\\alpha), \\quad F_r = F\\tan\\beta, \\quad F_o = \\frac{F}{\\cos\\beta}',
            popis: '$F_s$ setrvačná síla posuvných hmot (namáhá víko ojniční hlavy a ojniční šrouby v HÚ); $M_{o,\\max} = 0{,}064 A l^2 \\rho r \\omega^2$.'
          },
          {
            nazev: 'Vzpěr šroubu / ojnice (Tetmajer a Euler) a otáčivá kulisa',
            latex: '\\lambda = \\frac{4\\mu l_{\\max}}{d_3}, \\quad \\sigma_{TET} \\approx 350 - 1{,}7\\lambda\\;[\\text{MPa}], \\quad F_{kr} = \\frac{\\pi^2 E J}{(\\mu l)^2}, \\qquad i_{\\text{kul}} = \\frac{r+e}{r-e}',
            popis: 'Tetmajer pro nepružný vzpěr ($\\lambda < 90$, $k_T = \\sigma_{TET}/\\sigma_{vz} \\ge 2{,}5\\text{–}4$), Euler pro $\\lambda \\ge 90$.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-klika',
            nazev: 'Klikový mechanismus – kinematika, síly, vyvažování a součásti',
            okruh: 'SPS II · Mechanismy',
            shrnuti: 'Detailní rozbor zkráceného a křižákového klikového mechanismu, průběhy $x, c, a$, skládání sil a vyvažování hmot.',
            osnova: [
              'Konstrukce s křižákem vs. zkrácený mechanismus; funkce setrvačníku při průchodu HÚ a DÚ.',
              'Průběh dráhy, rychlosti a zrychlení pístu v závislosti na poměru $\\lambda = r/l$.',
              'Skládání sil od tlaku plynu $F_p$ a setrvačných sil $F_s = m_s a$; boční síla $F_r$ a síla v ojnici $F_o$.',
              'Konstrukce pístu (ovalita, kuželovitost), kontrola ojnice na vzpěr a ohyb, vyvažování rotujících a posuvných hmot.'
            ],
            tip: 'Uměj vysvětlit, proč má píst spalovacího motoru za studena mírně oválný a kuželovitý tvar – při provozní teplotě se hlava a oblast pístního čepu roztáhnou nerovnoměrně a píst se stane přesně válcovým.'
          }
        ]
      },
      {
        id: 'sps2-tekutinove',
        nazev: 'Tekutinové mechanismy (hydraulika a pneumatika)',
        podnazev: 'SPS II · kap. 3.2 (str. 118–140)',
        definice: 'Tekutinové mechanismy přenášejí energii mezi generátorem a motorem pomocí kapaliny (hydraulika) nebo stlačeného vzduchu (pneumatika). Hydrostatické a pneumostatické pracují s tlakovou energií (Pascalův zákon), hydrodynamické s pohybovou energií.',
        body: [
          {
            nazev: 'Hydrostatické prvky a obvody (tlaky desítky MPa)',
            popis: 'Obvod **otevřený** (návrat do nádrže s přepážkami, dýchacím filtrem a magnetickými zátkami) vs. **uzavřený** (smyčka s reverzačním generátorem). Generátory: zubové, lamelové, šroubové, pístové ($60+\\,\\text{MPa}$). Řízení: pojistné/redukční/škrticí ventily, regulátory a **děliče průtoku** (synchronizace 2 válců), **multiplikátory tlaku**, akumulátory (závažové, pružinové, plynové), filtry (štěrbinové vs. průlinčité).'
          },
          {
            nazev: 'Hydrodynamické mechanismy',
            popis: 'Hydrodynamická spojka (generátor + turbína) a proudový měnič krouticího momentu (navíc reaktor na volnoběžce – umožňuje násobení momentu $m = 2\\text{–}2{,}5$ při $\\eta \\approx 90\\,\\%$).'
          },
          {
            nazev: 'Pneumatické a hydropneumatické mechanismy',
            popis: 'Pracovní tlak do $1\\,\\text{MPa}$; kompresor, vzdušník ($20\\text{–}50\\times$ zdvihový objem), jednotka úpravy vzduchu (cyklónový odlučovač, filtr, maznice), pneumatické motory (pístové, lamelové, zubové, nárazové, příklepové) a tlumiče výfuku. Hydropneumatické spojuje rychlost vzduchu s přesností oleje.'
          }
        ],
        zasady: [
          'Přípojky z hlavního pneumatického potrubí se vedou vždy směrem vzhůru (ochrana před kondenzátem), v nejnižších bodech jsou odkalovače.',
          'Hydraulické oleje musí mít stálou viskozitu, mazací a antikorozní schopnost a nesmějí pěnit.',
          'Nejčastější příčinou poruch jsou nečistoty v řídicích prvcích a opotřebení těsnění – nutná pravidelná filtrace.'
        ],
        vyhody: [
          'Hydraulika: obrovské síly v malých rozměrech, plynulá regulace, snadná automatizace, přesné polohování',
          'Pneumatika: jednoduchost, bezpečnost ve výbušném prostředí, rychlost, odolnost proti přetížení'
        ],
        nevyhody: [
          'Hydraulika: nutnost zpětného vedení do nádrže, citlivost na nečistoty a teplotu, úniky oleje',
          'Pneumatika: vysoké energetické náklady na stlačení vzduchu, stlačitelnost (nižší přesnost polohy)'
        ],
        vzorce: [
          {
            nazev: 'Průtoky hydrogenerátorů (zubový, lamelový, pístový)',
            latex: 'Q_{\\text{zub}} = \\pi D h b n, \\qquad Q_{\\text{lam}} = 2\\pi e D b n, \\qquad Q_{\\text{píst}} = \\frac{\\pi D^2}{4} z L n',
            popis: 'U axiálního pístového $L = 2 r \\tan\\alpha$ (změnou úhlu $\\alpha$ se plynule reguluje průtok $Q$).'
          },
          {
            nazev: 'Příkon hydrogenerátoru a výkon/moment hydromotoru',
            latex: 'P_{\\text{gen}} = \\frac{p\\,Q}{\\eta}, \\qquad P_{\\text{mot}} = \\Delta p\\,Q\\,\\eta = F\\,v, \\qquad M_k = \\frac{\\Delta p\\,V_g}{2\\pi}\\eta',
            popis: '$p$ tlak, $Q$ objemový průtok, $V_g$ geometrický objem na 1 otáčku.'
          },
          {
            nazev: 'Hydrodynamický měnič momentu a multiplikátor tlaku',
            latex: 'M_2 = M_1 \\pm M_R, \\qquad m = \\frac{M_2}{M_1} = 2\\text{ až }2{,}5, \\qquad p_2 = p_1\\left(\\frac{D_1}{D_2}\\right)^2',
            popis: '$M_R$ reakční moment reaktoru; $p_2$ zesílený tlak přímočarého multiplikátoru (bez ztrát).'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-hydraulika',
            nazev: 'Hydrostatický a pneumatický obvod – prvky, schémata a srovnání',
            okruh: 'SPS II · Tekutinové mechanismy',
            shrnuti: 'Skladba kompletního hydraulického a pneumatického obvodu, funkce řídicích prvků a srovnání obou médií.',
            osnova: [
              'Hlavní části hydrostatického obvodu (nádrž, filtr, hydrogenerátor, pojistný ventil, rozváděč, škrticí/regulační ventil, hydromotor, akumulátor).',
              'Rozdíl mezi škrticím ventilem a regulátorem průtoku (stálá rychlost při změně zatížení).',
              'Srovnání hydrauliky (nestlačitelná, desítky MPa, přesná, zpětné vedení) a pneumatiky (stlačitelná, do $1\\,\\text{MPa}$, výfuk do atmosféry, úprava vzduchu).',
              'Princip proudového měniče (generátor + turbína + reaktor) a hydrostaticko-pneumatických pohonů.'
            ],
            tip: 'Když vysvětluješ úpravu stlačeného vzduchu, vyjmenuj správné pořadí za kompresorem: chladič → vzdušník → filtr s cyklónovým odlučovačem → redukční ventil → maznice.'
          }
        ]
      }
    ]
  },
  {
    dil: 3,
    nazev: 'SPS III – Strojní zařízení',
    podnazev: 'Dopravní stroje, pístové stroje, lopatkové stroje, proudové motory, energetika a TZB',
    kapitoly: [
      {
        id: 'sps3-dopravni',
        nazev: 'Dopravní stroje a zařízení (jeřáby, výtahy, dopravníky, vozidla)',
        podnazev: 'SPS III · kap. 2 (str. 5–46)',
        definice: 'Dopravní stroje zajišťují zvedání, držení a přemísťování břemen, sypkých hmot a osob. V průmyslu představuje doprava 30–70 % všech pracovních výkonů.',
        body: [
          {
            nazev: 'Zdvihadla, jeřáby, lana a bubny',
            popis: 'Jeřáby (únavové skupiny 0–IV: mostové, portálové, věžové, konzolové, automobilové). Ocelová lana ($R_m = 1300\\text{–}2000\\,\\text{MPa}$, značení např. `6×(1+6+12)+v` = 6 pramenů + textilní mazací vložka, vinutí protisměrné vs. stejnosměrné, konce: zapletené oko/klín/svorky; lehčí a tišší než řetězy, ty zas odolnější proti otěru a žáru). Bubny: $z_0 = 2\\text{–}3$ pojistné závity, odklon $\\le 4^\\circ$.'
          },
          {
            nazev: 'Zvedáky, kladkostroje a výtahy',
            popis: 'Zvedáky: šroubový (samosvorný), hřebenový (nutná zdrž), hydraulický (až $200\\,\\text{t}$), pneumatický. Kladkostroje: násobný, diferenciální (samosvorný), šroubový. Výtahy: vyvažovací závaží = klec $+ \\frac{1}{2}$ nosnosti; klínový zachycovač zasáhne při překročení rychlosti o 40 %.'
          },
          {
            nazev: 'Dopravníky a manipulační prostředky',
            popis: 'Pásové dopravníky ($\\varepsilon < \\Psi$), vibrační, šnekové, korečkové elevátory. Manipulace: ruční a vysokozdvižné vozíky, tahače, paletizace (europaleta $800\\times 1200\\,\\text{mm}$) a kontejnerizace (ISO).'
          },
          {
            nazev: 'Silniční motorová vozidla',
            popis: 'Tok výkonu: motor → spojka → převodovka se synchronizací → kloubový hřídel (2 klouby) → rozvodovka se stálým převodem a diferenciálem (vyrovnává otáčky kol v zatáčce). Řízení nesmí být samosvorné.'
          }
        ],
        zasady: [
          'U lan a kladek dodržet minimální poměr průměru bubnu/kladky k průměru lana $D_{\\min} = \\alpha \\cdot d$ podle únavové skupiny.',
          'Při střídavém ohybu lana přes kladky se součinitel bezpečnosti $k$ zvyšuje o $0{,}7$.'
        ],
        vzorce: [
          {
            nazev: 'Návrh ocelového lana a počet závitů na bubnu (ČSN 27 0100)',
            latex: 'F_1 = \\frac{(m_Q + m_G)\\,g}{N\\,\\eta}, \\qquad F_p \\ge k\\,F_1, \\qquad z = \\frac{N\\,h_z}{\\pi D_b} + z_0',
            popis: '$N$ počet nosných průřezů lana, $F_p$ jmenovitá pevnost lana, $z_0 = 2\\text{–}3$ pojistné závity na bubnu.'
          },
          {
            nazev: 'Kladkostroje (násobný a diferenciální)',
            latex: 'F_{\\text{nás}} = \\frac{G}{N\\,\\eta_{kl}}, \\qquad i_{\\text{dif}} = \\frac{2 z_1}{z_1 - z_2}, \\qquad F_{\\text{dif}} = \\frac{G}{i_{\\text{dif}}\\,\\eta_{kl}}',
            popis: '$z_1, z_2$ počty zubů řetězových kladek diferenciálního kladkostroje.'
          },
          {
            nazev: 'Pásový dopravník (výkon a tah v pásu)',
            latex: 'Q_m = A\\,v\\,\\rho, \\qquad P_z = \\pm\\frac{q_1 H v}{\\eta}, \\qquad F_{S1} = F_{S2} e^{\\mu\\alpha}, \\qquad F = F_{S1} - F_{S2} = \\frac{P\\eta}{v}',
            popis: '$H = L\\sin\\varepsilon$ dopravní výška, $q_1 = A\\rho g$ měrná tíha materiálu na $1\\,\\text{m}$ pásu.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-jeraby-vytahy',
            nazev: 'Zdvihadla, výpočet lana, bezpečnost výtahů a pohon vozidel',
            okruh: 'SPS III · Dopravní stroje',
            shrnuti: 'Určení počtu nosných průřezů lana, bezpečnost výtahů (zachycovač) a popis hnacího řetězce automobilu.',
            osnova: [
              'Srovnání ocelových lan (lehká, tichá, rychlá) a řetězů (odolné proti otěru a horku); konstrukce bubnů a pojistné závity $z_0$.',
              'Výpočet síly v laně $F_1$ a vliv počtu nosných průřezů $N$; funkce brzd a zdrží.',
              'Výtahy: vyvažování ($\\text{klec} + \\frac{1}{2}Q$) a princip omezovače rychlosti s klínovým zachycovačem (+40 %).',
              'Hnací ústrojí vozidla včetně vysvětlení funkce diferenciálu v zatáčce.'
            ],
            tip: 'U násobného kladkostroje pozor na $N$: konec lana vybíhající z pevné kladky se do nosných průřezů nepočítá, z volné kladky ano.'
          }
        ]
      },
      {
        id: 'sps3-pistove',
        nazev: 'Pístové stroje (čerpadla, kompresory, spalovací motory)',
        podnazev: 'SPS III · kap. 3 (str. 47–66)',
        definice: 'Pístové stroje pracují s periodickou změnou objemu pracovního prostoru válce vratným pohybem pístu. Zahrnují pracovní stroje (čerpadla, kompresory) i hnací stroje (spalovací motory).',
        body: [
          {
            nazev: 'Pístová čerpadla',
            popis: 'Jednočinná, dvojčinná (pracují oba zdvihy), diferenciální (odstupňovaný píst), zdvižná (hluboké vrty) a membránová (kapalina mimo styk s pohyblivými díly). Nutné: sací koš se zpětným ventilem a vzdušníky pro vyrovnání pulsací.'
          },
          {
            nazev: 'Pístové kompresory',
            popis: 'Vývěvy ($<0{,}1\\,\\text{MPa}$), dmýchadla ($0{,}1\\text{–}0{,}3\\,\\text{MPa}$), kompresory ($>0{,}3\\,\\text{MPa}$). Oběh: sání → adiabatická komprese → výtlak → expanze ze škodlivého prostoru $V_{\\text{š}}$. Při velkém kompresním poměru $K$ se používá vícestupňová komprese s mezichladiči.'
          },
          {
            nazev: 'Pístové spalovací motory a paliva (zážehové vs. vznětové)',
            popis: 'Čtyřdobé (4T – nižší spotřeba o ~30 %) vs. dvoudobé (2T). **Zážehové:** směs ($1:15$, karburátor s difuzorem/vstřik), komprese $K \\approx 7\\text{–}11$, jiskra (tepelná hodnota svíčky), benzin (**oktanové číslo** – odolnost proti detonacím), LPG/CNG. **Vznětové:** stlačení vzduchu ($K \\approx 20$), vstřik nafty ($20\\text{–}30\\,\\text{MPa}$, **cetanové číslo** – vznětlivost).'
          },
          {
            nazev: 'Rozvody, přeplňování, chlazení a mazání',
            popis: 'Rozvody 4T: SV, OHV, OHC/DOHC, desmodromický; ventilová vůle $0{,}1\\text{–}0{,}3\\,\\text{mm}$ a překrytí ventilů v HÚ. Přeplňování zvyšuje výkon o 30–100 %. Chlazení vzduchové nebo kapalinové s termostatem (~$80\\,{}^\\circ\\text{C}$); mazání směsí (2T) nebo tlakové (4T).'
          }
        ],
        zasady: [
          'Kyslíkové kompresory se nikdy nesmějí mazat olejem ani mastnými prostředky (nebezpečí výbuchu)!',
          'Vstřikovací potrubí ke všem válcům vznětového motoru musí mít přesně stejnou délku (stejné časování vstřiku).'
        ],
        vzorce: [
          {
            nazev: 'Objemový průtok pístových čerpadel (jednočinné a dvojčinné)',
            latex: 'Q_{v,1} = \\frac{\\pi d^2}{4} L\\,n\\,\\eta_v, \\qquad Q_{v,2} = \\frac{\\pi}{4}(2D^2 - d^2) L\\,n\\,\\eta_v, \\qquad P = \\frac{Q_v p}{\\eta}',
            popis: '$D$ průměr válce, $d$ průměr pístní tyče, $L$ zdvih, $\\eta_v$ objemová účinnost.'
          },
          {
            nazev: 'Pístový kompresor (kompresní poměr, objemová účinnost, průměr válce)',
            latex: 'K = \\frac{p_v}{p_s}, \\qquad \\eta_v = \\frac{V_s}{V_z} = 1 - \\varepsilon\\!\\left[K^{\\frac{1}{\\chi}} - 1\\right], \\qquad D = \\sqrt{\\frac{8 Q_v}{i\\,\\pi\\,c_s\\,\\eta_d}}, \\qquad c_s = 2 L n',
            popis: '$\\varepsilon = V_{\\text{š}}/V_z = 0{,}05\\text{–}0{,}15$ poměrný škodlivý prostor, $\\chi$ exponent adiabaty, $i$ počet válců.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-kompresor-motor',
            nazev: 'Pracovní oběh kompresoru a porovnání zážehového a vznětového motoru',
            okruh: 'SPS III · Pístové stroje',
            shrnuti: 'Analýza $p\\text{-}v$ diagramu kompresoru se škodlivým prostorem a srovnání spalovacích motorů, rozvodů a příslušenství.',
            osnova: [
              '$p\\text{-}v$ diagram pístového kompresoru, vliv škodlivého prostoru $\\varepsilon$ a kompresního poměru $K = p_v/p_s$ na pokles $\\eta_v$.',
              'Význam vícestupňové komprese s mezichlazením (úspora práce, nižší teplota).',
              'Srovnání zážehového (jiskra, směs, oktanové číslo) a vznětového (samovznícení, vstřik $20\\text{–}30\\,\\text{MPa}$) motoru a oběhů 4T vs. 2T.',
              'Rozvody (OHV, OHC/DOHC), časování a překrytí ventilů, přeplňování, chlazení a tlakové mazání.'
            ],
            tip: 'Při vysvětlování škodlivého prostoru $V_{\\text{š}}$ zdůrazni, že s rostoucím $p_v/p_s$ zabere zpětná expanze stále větší část sacího zdvihu, až by kompresor při kritickém tlaku nenasál vůbec nic.'
          }
        ]
      },
      {
        id: 'sps3-lopatkove',
        nazev: 'Lopatkové stroje (čerpadla, ventilátory, vodní, parní a plynové turbíny)',
        podnazev: 'SPS III · kap. 4 (str. 67–97)',
        definice: 'Lopatkové stroje jsou rotační stroje s oběžným kolem, v nichž se mění mechanická energie hřídele v energii proudící tekutiny (čerpadla, ventilátory, turbokompresory) nebo naopak (vodní, parní a plynové turbíny).',
        body: [
          {
            nazev: 'Proudění, rychlostní trojúhelníky a kavitace',
            popis: 'Tekutina vstupuje na lopatky tečně bez rázů ($\\vec{c} = \\vec{w} + \\vec{u}$). Kavitace je var kapaliny za studena při poklesu tlaku pod tlak sytých par – imploze bublin ničí lopatky hlukem a erozí.'
          },
          {
            nazev: 'Hydrodynamická čerpadla, ventilátory a turbokompresory',
            popis: 'Čerpadla radiální (spirální skříň pro rovnoměrné zatížení kola, větší $H$), axiální (velké $Q$) a diagonální. Ventilátory radiální a axiální (difuzor). **Turbokompresory:** vícestupňové s mezichladiči; riziko **pumpování** (spouštění: zavřený výtlak, přivřené sání, otevřený přepouštěcí ventil).'
          },
          {
            nazev: 'Vodní turbíny (výběr podle spádu)',
            popis: 'Rovnotlaké (akční): Peltonova (vysoké spády $100\\text{–}1000\\,\\text{m}$, tryska s jehlou + odchylovací segment), Bánki. Přetlakové (reakční): Francisova ($1\\text{–}500\\,\\text{m}$), Dériazova (diagonální), Kaplanova (nízké spády, dvojitá regulace lopatek).'
          },
          {
            nazev: 'Parní a plynové turbíny',
            popis: 'Velké parní turbíny jsou kombinované: **VT část rovnotlaká/akční** (de Laval, $p_2=p_1$, větší vůle, parciální ostřik) + **NT část přetlaková/reakční** (Parsons, pokles tlaku i v oběžném kole, malé vůle, úplný ostřik). **Plynové turbíny** ($650\\text{–}850\\,{}^\\circ\\text{C}$, otevřený oběh $\\eta \\approx 0{,}2$ vs. uzavřený $0{,}3\\text{–}0{,}35$): špičkové elektrárny, kompresorové stanice, lodní pohony a **turbodmychadla motorů**.'
          }
        ],
        zasady: [
          'Velké turbokompresory a parní/plynové turbíny se musí po odstavení pomalu protáčet (prevence tepelného prohnutí rotoru).',
          'U vodních turbín chránit přívodní potrubí proti tlakovému rázu při náhlém odlehčení (odchylovací segment u Peltona, odlehčovací ventil u Francise, zavzdušňovací u Kaplana).'
        ],
        vyhody: [
          'Rovnoměrný chod, vysoké otáčky a velký výkon při malých rozměrech oproti pístovým strojům'
        ],
        nevyhody: [
          'Nutnost přesného vyvážení, riziko kavitace (kapaliny) a pumpování (turbokompresory)'
        ],
        vzorce: [
          {
            nazev: 'Eulerova rovnice lopatkových strojů, výkon a příkon',
            latex: 'Y_{\\text{turb}} = u_1 c_{1u} - u_2 c_{2u}, \\qquad Y_{\\text{čerp}} = u_2 c_{2u} - u_1 c_{1u}, \\qquad P_{\\text{mot}} = Q_m Y\\eta, \\qquad P_{\\text{prac}} = \\frac{Q_m Y}{\\eta}',
            popis: '$Q_m = \\rho Q$ hmotnostní průtok; pro parní/plynové turbíny $Y = i_1 - i_2$ (entalpie), pro ventilátory $Y = \\Delta p / \\rho$.'
          },
          {
            nazev: 'Rychlostní trojúhelníky, stupeň reakce a difuzor',
            latex: '\\vec{c} = \\vec{w} + \\vec{u} \\;(u = \\pi D n), \\qquad \\rho_R = \\frac{\\Delta p_{st}}{\\Delta p}, \\qquad \\Delta p_{df} = \\frac{1}{2}\\rho(c_2^2 - c_3^2)',
            popis: 'Lopatky zahnuté dozadu mají $\\rho_R > 0{,}5$, radiální $0{,}5$, zahnuté dopředu $< 0{,}5$.'
          },
          {
            nazev: 'Měrná energie a užitečný spád vodní turbíny',
            latex: 'Y_{\\text{akč}} = \\frac{c_1^2 - c_2^2}{2}, \\qquad Y_{\\text{reak}} = \\frac{c_1^2 - c_2^2}{2} + \\frac{p_1 - p_2}{\\rho}, \\qquad H_{\\text{už}} = \\frac{Y}{g}',
            popis: 'U akční (rovnotlaké) turbíny je $p_1 = p_2$ a mění se pouze kinetická energie.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-turbiny',
            nazev: 'Parní turbíny (akční vs. reakční) a vodní turbíny podle spádu',
            okruh: 'SPS III · Lopatkové stroje',
            shrnuti: 'Principiální rozdíl rovnotlaké a přetlakové parní turbíny, přehled vodních turbín a jev kavitace.',
            osnova: [
              'Rovnotlaká (akční) parní turbína: expanze jen v rozvaděči, $p_2 = p_1$, větší vůle, možný částečný ostřik (VT část).',
              'Přetlaková (reakční) parní turbína: tlak klesá i v oběžném kole ($w_2 > w_1$), nutné minimální vůle a úplný ostřik (NT část).',
              'Vodní turbíny podle spádu: Pelton ($100\\text{–}1000\\,\\text{m}$), Francis ($1\\text{–}500\\,\\text{m}$), Kaplan (nízké spády, dvojitá regulace); přečerpávací elektrárny.',
              'Kavitace – vznik, důsledky a ochrana lopatek.'
            ],
            tip: 'Když u tabule kreslíš průběh tlaku a rychlosti v jednostupňové parní turbíně, pamatuj: u akční tlak klesne jen v rozvaděči a pak je vodorovná čára; u reakční klesá plynule i v oběžném kole.'
          }
        ]
      },
      {
        id: 'sps3-energetika',
        nazev: 'Proudové stroje, energetická zařízení a TZB',
        podnazev: 'SPS III · kap. 5–7 (str. 98–123)',
        definice: 'Závěrečná část skript pokrývá reaktivní pohony (tryskové a raketové motory), výrobu tepla a elektřiny (parní kotle, jaderné reaktory, OZE) a technická zařízení budov (vytápění, větrání, strojní chlazení a tepelná čerpadla).',
        body: [
          {
            nazev: 'Proudové a raketové motory',
            popis: 'Proudové motory berou kyslík z atmosféry (kompresorové, turbovrtulové, dvouproudové, náporové nad $M=1{,}5$; zvýšení tahu forsáží). Raketové nesou vlastní okysličovadlo (tuhá i kapalná paliva) a pracují i ve vakuu.'
          },
          {
            nazev: 'Parní kotle',
            popis: 'Nízkotlaké ($\\le 0{,}15\\,\\text{MPa}$) a vysokotlaké (parametry $10\\text{–}20\\,\\text{MPa}$, přehřátá pára $500\\text{–}600\\,{}^\\circ\\text{C}$). Typy: žárotrubný (spaliny v trubkách), vodotrubný (voda v trubkách, rychlý náběh), průtočný. Součásti: ohřívák vody, výparník, přehřívák, úpravna vody proti kotelnímu kameni, ohniště (roštové, práškové, fluidní).'
          },
          {
            nazev: 'Jaderné reaktory, fúze a obnovitelné zdroje (OZE)',
            popis: 'Štěpení $^{235}\\text{U}/^{239}\\text{Pu}$: tepelné (PWR s moderátorem), rychlé množivé (FBR) a **ADTT** (transmutace vyhořelého paliva pomocí urychlovače). **Termojaderná fúze:** syntéza deuteria a tritia $\\to \\text{He} + n$ (miliony K). **OZE:** geotermální, solární (termická, fotovoltaická) a větrná energie.'
          },
          {
            nazev: 'Vytápění, větrání/klimatizace, chlazení a tepelné čerpadlo',
            popis: '**Vytápění:** lokální, etážové, ústřední (samotížné se spádem vs. nucené s oběhovým čerpadlem a expanzní nádobou). **Klimatizace** (na rozdíl od větrání) upravuje teplotu, vlhkost i čistotu vzduchu. **Kompresní chlazení** (přímé vs. dvouokruhové nepřímé; výparník → kompresor → kondenzátor → škrticí ventil) a absorpční; **tepelné čerpadlo** využívá teplo z kondenzátoru.'
          }
        ],
        zasady: [
          'Napájecí voda pro parní kotle musí být upravena (čiření, změkčení výměnou iontů), aby nevznikal kotelní kámen a koroze.',
          'U rozvodů vody max. rychlost $3\\,\\text{m/s}$, tlaková zkouška $1{,}2\\,\\text{MPa}$, zákaz rychlouzavíracích kohoutů (ochrana před vodním rázem).'
        ],
        vzorce: [
          {
            nazev: 'Tah proudového a raketového motoru (ze zákona hybnosti)',
            latex: 'F_{\\text{prou}} = Q_{mvz}(w - u) + Q_{mp} w, \\qquad F_{\\text{rak}} = (Q_{mp} + Q_{mo}) w = Q_{msp} w',
            popis: '$Q_m$ hmotnostní toky (vzduch, palivo, okysličovadlo, spaliny), $w$ výtoková rychlost spalin, $u$ rychlost letounu.'
          },
          {
            nazev: 'Přirozený tah a výška komína parního kotle',
            latex: '\\Delta p = p_v - p_s, \\qquad H = \\frac{\\Delta p}{(\\rho_v - \\rho_s)\\,g}',
            popis: '$\\rho_v, \\rho_s$ hustota venkovního vzduchu a horkých spalin.'
          },
          {
            nazev: 'Tepelné ztráty budovy (ČSN 06 0210)',
            latex: 'Q = k\\,A\\,(t_1 - t_2), \\qquad Q_p = (0{,}05\\text{–}0{,}25)Q, \\qquad Q_v = (0{,}1\\text{–}0{,}25)Q',
            popis: '$k$ součinitel prostupu tepla, $A$ plocha, $Q_p$ přirážka na světovou stranu, $Q_v$ ztráty větráním.'
          }
        ],
        maturita: [
          {
            id: 'mat-sps-kotle-chlazeni',
            nazev: 'Parní kotle, jaderná elektrárna a oběh chlazení / tepelného čerpadla',
            okruh: 'SPS III · Energetika a TZB',
            shrnuti: 'Princip dvouokruhové jaderné elektrárny, stavba parního kotle a 4 základní prvky kompresního chladicího okruhu.',
            osnova: [
              'Tlakový celek parního kotle (ohřívák → výparník → přehřívák), rozdíl žárotrubný vs. vodotrubný kotel a nutnost úpravy vody.',
              'Jaderný reaktor PWR (moderátor, regulační tyče) vs. FBR; proč je dvouokruhová elektrárna bezpečnější než jednookruhová.',
              'Kompresní chladicí oběh: výparník (odebírá teplo) → kompresor (stlačuje páry) → kondenzátor (odevzdává teplo) → škrticí ventil (snižuje tlak).',
              'Tepelné čerpadlo jako obrácené využití chladicího okruhu a porovnání proudového vs. raketového motoru.'
            ],
            tip: 'U kompresního chlazení a tepelného čerpadla jde o úplně stejný fyzikální okruh – rozdíl je jen v tom, zda využíváš chlad na výparníku (lednička) nebo teplo na kondenzátoru (tepelné čerpadlo).'
          }
        ]
      }
    ]
  }
];
