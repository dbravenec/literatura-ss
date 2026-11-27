/* ==========================================================================
   Literatura SŠ – Přehled učiva
   Osnova podle edice Literatura pro 1.–4. ročník SŠ – zkrácená verze (Didaktis).
   Maturitní seznam a rozbory podle Školního seznamu literárních děl 2026/2027
   (SPŠ a VOŠ Brno, Sokolská, p. o.).

   Struktura:
   ročník { rocnik, nazev, kapitoly[] }
   kapitola { id, nazev, obdobi, znaky[], skupiny[] }
   skupina { nazev, oblast: "ceska" | "svetova" | "teorie", poznamka?, autori[] | pojmy[] }
   autor { jmeno, zivot, popis, dila[] }
   dílo { nazev, zanr, poznamka?, maturita? { okruh, oblast, forma, preklad? }, detail? { druh, tema, dej, prostredky } }
   pojem { nazev, popis, priklad? }
   ========================================================================== */

window.LITERATURA_DATA = [
  {
    "rocnik": 1,
    "nazev": "Od starověku po baroko",
    "kapitoly": [
      {
        "id": "r1-teorie",
        "nazev": "Úvod do literatury a literární teorie",
        "obdobi": "základní pojmy",
        "znaky": [
          "Funkce literatury: estetická (umělecký zážitek), poznávací, výchovná (formativní), zábavní (oddechová) a společenská.",
          "Literatura (krásné písemnictví) je umění slova; dělí se na poezii (vázaná řeč – verš) a prózu (nevázaná řeč).",
          "Tři literární druhy: lyrika (pocity a nálady), epika (děj a vyprávění) a drama (děj předváděný dialogem na jevišti).",
          "Každé dílo má svou kompozici – uspořádání tématu, motivů, postav, prostoru a času.",
          "Verš je založen na rytmu; v češtině převládá verš sylabotonický, v antice časoměrný.",
          "Básnické pojmenování tvoří tropy (přenesení významu) a figury (neobvyklé uspořádání slov ve větě).",
          "Teoretické pojmy jsou základem každého maturitního rozboru výchozího textu."
        ],
        "skupiny": [
          {
            "nazev": "Funkce literatury",
            "oblast": "teorie",
            "pojmy": [
              {
                "nazev": "Estetická funkce",
                "popis": "Hlavní funkce umělecké literatury – působí na city a vkus čtenáře, přináší umělecký zážitek z formy i obsahu.",
                "priklad": "krása jazyka, obraznost, rytmus básně"
              },
              {
                "nazev": "Poznávací (kognitivní) funkce",
                "popis": "Zprostředkovává poznání historie, cizích kultur, lidské psychiky i společenských jevů.",
                "priklad": "historický román, cestopis, společenský román"
              },
              {
                "nazev": "Výchovná (formativní) funkce",
                "popis": "Formuje mravní postoje, hodnoty a empatii čtenáře, nabízí vzory i varování.",
                "priklad": "bajky, pohádky, sociální a antiutopická próza"
              },
              {
                "nazev": "Zábavní (oddechová) funkce",
                "popis": "Přináší uvolnění, napětí a rozptýlení ve volném čase.",
                "priklad": "detektivka, dobrodružná literatura, humoristický román"
              },
              {
                "nazev": "Společenská funkce",
                "popis": "Vyjadřuje dobové názory, kritizuje nedostatky společnosti a spojuje čtenáře v kulturní tradici.",
                "priklad": "satira, politická lyrika, národní eposy"
              }
            ]
          },
          {
            "nazev": "Literární druhy a jejich základní žánry",
            "oblast": "teorie",
            "pojmy": [
              {
                "nazev": "Lyrika",
                "popis": "Literární druh vyjadřující pocity, nálady a myšlenky lyrického subjektu; chybí v ní souvislý děj.",
                "priklad": "žánry: óda, hymnus, elegie, píseň, sonet, epigram, žalm"
              },
              {
                "nazev": "Epika",
                "popis": "Literární druh, jehož základem je děj zprostředkovaný vypravěčem; postavy jednají v čase a prostoru.",
                "priklad": "žánry: epos, román, novela, povídka, bajka, pohádka, pověst, legenda, kronika"
              },
              {
                "nazev": "Drama",
                "popis": "Literární druh určený k předvádění na jevišti; děj je vyjádřen dialogem a monologem postav, autor vstupuje jen scénickými poznámkami.",
                "priklad": "žánry: tragédie, komedie, činohra, fraška, melodram, absurdní drama"
              },
              {
                "nazev": "Lyricko-epické žánry",
                "popis": "Spojují děj s výrazným citovým zabarvením.",
                "priklad": "balada (tragický konec), romance (šťastný konec), poema, lyricko-epická skladba"
              },
              {
                "nazev": "Óda a hymnus",
                "popis": "Oslavné básně – óda velebí osobnost, událost či ideu, hymnus oslavuje božstvo, vlast nebo vznešený ideál.",
                "priklad": "F. Schiller: Óda na radost"
              },
              {
                "nazev": "Elegie",
                "popis": "Žalozpěv, smutná báseň o ztrátě, stesku a pomíjivosti.",
                "priklad": "K. H. Borovský: Tyrolské elegie"
              },
              {
                "nazev": "Sonet",
                "popis": "Pevná básnická forma o 14 verších (dvě čtyřverší a dvě trojverší) s myšlenkovým zlomem.",
                "priklad": "F. Petrarca: Zpěvník; W. Shakespeare: Sonety"
              },
              {
                "nazev": "Epos",
                "popis": "Rozsáhlá veršovaná epická skladba o hrdinských činech, často s účastí bohů.",
                "priklad": "Homér: Ilias, Odysseia"
              },
              {
                "nazev": "Román, novela, povídka",
                "popis": "Prozaické epické žánry lišící se rozsahem a složitostí děje – román je nejrozsáhlejší s více dějovými liniemi, novela má jednu dějovou linii s pointou, povídka je kratší a jednodušší.",
                "priklad": "B. Němcová: Babička (obrazy ze života); K. Čapek: Povídky z jedné kapsy"
              },
              {
                "nazev": "Tragédie a komedie",
                "popis": "Základní dramatické žánry – tragédie končí zánikem hrdiny ve střetu s mocnější silou, komedie zesměšňuje lidské vlastnosti a končí šťastně.",
                "priklad": "Sofoklés: Antigona; Molière: Lakomec"
              }
            ]
          },
          {
            "nazev": "Kompozice a výstavba díla",
            "oblast": "teorie",
            "pojmy": [
              {
                "nazev": "Téma a motiv",
                "popis": "Téma je hlavní předmět sdělení díla; motiv je nejmenší tematická jednotka (např. motiv smrti, cesty, lásky).",
                "priklad": "téma Máje: vztah člověka a smrti, pomíjivost života"
              },
              {
                "nazev": "Kompozice",
                "popis": "Uspořádání díla. Chronologická (časová posloupnost), retrospektivní (návraty do minulosti), rámcová (příběh v příběhu), řetězová, paralelní (souběžné dějové linie).",
                "priklad": "rámcová: G. Boccaccio – Dekameron"
              },
              {
                "nazev": "Vnější kompozice",
                "popis": "Členění textu na kapitoly, části, zpěvy, sloky, v dramatu na dějství (akty), výstupy a scény.",
                "priklad": "Máj – 4 zpěvy a 2 intermezza"
              },
              {
                "nazev": "Fáze dramatické stavby",
                "popis": "Expozice (úvod), kolize (zápletka), krize (vyvrcholení), peripetie (obrat), katastrofa (rozuzlení).",
                "priklad": "W. Shakespeare: Romeo a Julie"
              },
              {
                "nazev": "Vypravěč",
                "popis": "Er-forma (vyprávění ve 3. osobě, vypravěč vševědoucí či nezúčastněný) a ich-forma (vyprávění v 1. osobě, vypravěč je postavou příběhu).",
                "priklad": "ich-forma: J. D. Salinger – Kdo chytá v žitě"
              },
              {
                "nazev": "Postava",
                "popis": "Hlavní a vedlejší postavy; charakteristika přímá (popis vlastností) a nepřímá (z jednání a řeči).",
                "priklad": "protagonista × antagonista"
              },
              {
                "nazev": "Typy promluv",
                "popis": "Přímá řeč, nepřímá řeč, polopřímá řeč (splývá s řečí vypravěče), nevlastní přímá řeč, vnitřní monolog, proud vědomí.",
                "priklad": "proud vědomí: J. Joyce – Odysseus"
              }
            ]
          },
          {
            "nazev": "Verš a veršové systémy",
            "oblast": "teorie",
            "pojmy": [
              {
                "nazev": "Verš, strofa, rým",
                "popis": "Verš je rytmická jednotka básně (řádek), strofa (sloka) je skupina veršů. Rým je zvuková shoda slabik na konci veršů.",
                "priklad": "rým sdružený (aabb), střídavý (abab), obkročný (abba), přerývaný (abcb)"
              },
              {
                "nazev": "Časoměrný (kvantitativní) verš",
                "popis": "Rytmus je založen na pravidelném střídání dlouhých a krátkých slabik; typický pro antickou poezii.",
                "priklad": "hexametr, pentametr, elegické distichon (Homér, Vergilius)"
              },
              {
                "nazev": "Sylabický verš",
                "popis": "Verše mají stejný počet slabik, přízvuk není pravidelně rozložen; typický pro starší českou poezii.",
                "priklad": "Dalimilova kronika, Alexandreis"
              },
              {
                "nazev": "Sylabotonický verš",
                "popis": "Pravidelné střídání přízvučných a nepřízvučných slabik při stejném počtu slabik ve verši; v češtině nejrozšířenější.",
                "priklad": "stopy: trochej (– U), jamb (U –), daktyl (– U U); Mácha: Máj (jamb)"
              },
              {
                "nazev": "Tonický verš",
                "popis": "Stejný počet přízvuků ve verši, počet slabik se může měnit.",
                "priklad": "germánská a anglická poezie"
              },
              {
                "nazev": "Volný verš",
                "popis": "Verš bez pravidelného rytmu a často bez rýmu, řídí se intonací a významem.",
                "priklad": "W. Whitman: Stébla trávy; G. Apollinaire: Pásmo"
              }
            ]
          },
          {
            "nazev": "Tropy (obrazná pojmenování)",
            "oblast": "teorie",
            "pojmy": [
              {
                "nazev": "Metafora",
                "popis": "Přenesení významu na základě vnější podobnosti.",
                "priklad": "„noha stolu“, „zlaté slunce dětství“"
              },
              {
                "nazev": "Metonymie",
                "popis": "Přenesení významu na základě vnitřní (věcné) souvislosti – autor za dílo, nádoba za obsah, místo za lidi.",
                "priklad": "„čtu Máchu“, „vypil sklenici“, „celá škola se smála“"
              },
              {
                "nazev": "Synekdocha",
                "popis": "Druh metonymie – záměna části a celku nebo jednotného a množného čísla.",
                "priklad": "„nemít střechu nad hlavou“ (dům)"
              },
              {
                "nazev": "Personifikace",
                "popis": "Zosobnění – přisouzení lidských vlastností neživým věcem, zvířatům či jevům.",
                "priklad": "„vítr zpívá“, „mlha se plíží krajinou“"
              },
              {
                "nazev": "Hyperbola",
                "popis": "Nadsázka, záměrné zveličení.",
                "priklad": "„říkal jsem ti to stokrát“"
              },
              {
                "nazev": "Oxymóron",
                "popis": "Spojení slov s protikladným, logicky neslučitelným významem.",
                "priklad": "„živá mrtvola“, „hlasité ticho“"
              },
              {
                "nazev": "Epiteton",
                "popis": "Básnický přívlastek; stálý (ustálený) nebo ozdobný (neobvyklý).",
                "priklad": "„širé pole“, „růžovoprstá Éós“"
              },
              {
                "nazev": "Přirovnání",
                "popis": "Pojmenování vlastnosti na základě podobnosti, s výrazem jako, jak, podobný.",
                "priklad": "„silný jako býk“"
              },
              {
                "nazev": "Ironie",
                "popis": "Vyjádření opaku toho, co se myslí, často s výsměšným podtextem.",
                "priklad": "„To se ti tedy povedlo!“ (při nezdaru)"
              }
            ]
          },
          {
            "nazev": "Figury (básnické prostředky ve stavbě textu)",
            "oblast": "teorie",
            "pojmy": [
              {
                "nazev": "Anafora",
                "popis": "Opakování stejného slova nebo slovního spojení na začátku po sobě jdoucích veršů či vět.",
                "priklad": "„Byl pozdní večer – první máj – / večerní máj – byl lásky čas.“ (opakování „byl“)"
              },
              {
                "nazev": "Epifora",
                "popis": "Opakování stejného slova na konci po sobě jdoucích veršů či vět.",
                "priklad": "„Kdo za to může? Ty. Kdo lhal? Ty.“"
              },
              {
                "nazev": "Epanastrofa",
                "popis": "Opakování slova z konce verše na začátku verše následujícího.",
                "priklad": "„… a dálky tiše zvou, / zvou k pouti nekonečné“"
              },
              {
                "nazev": "Apostrofa",
                "popis": "Básnické oslovení nepřítomné osoby, neživé věci nebo abstraktního pojmu.",
                "priklad": "„Ó vlasti má!“, „Ó krásný máji!“"
              },
              {
                "nazev": "Řečnická otázka",
                "popis": "Otázka, na kterou se neočekává odpověď; slouží k zdůraznění myšlenky.",
                "priklad": "„Kde domov můj?“"
              },
              {
                "nazev": "Aliterace",
                "popis": "Opakování stejných hlásek na začátku slov.",
                "priklad": "„Vy vranní vrahové…“"
              },
              {
                "nazev": "Inverze",
                "popis": "Neobvyklý (obrácený) slovosled.",
                "priklad": "„Byl lásky čas“ místo „Byl čas lásky“"
              },
              {
                "nazev": "Elipsa a gradace",
                "popis": "Elipsa je výpustka slova snadno domyslitelného; gradace je stupňování významu.",
                "priklad": "„Přišel, viděl, zvítězil.“ (gradace)"
              }
            ]
          }
        ]
      },
      {
        "id": "r1-starovek",
        "nazev": "Starověká literatura",
        "obdobi": "4. tis. př. n. l. – 5. stol. n. l.",
        "znaky": [
          "Vznik písma (klínové písmo v Mezopotámii, hieroglyfy v Egyptě) umožnil zapsat dosud ústně šířené mýty, modlitby a zákony.",
          "Orientální literatura je převážně anonymní a úzce spjatá s náboženstvím; vrcholem je Bible – základ evropské kultury.",
          "Antické Řecko a Řím položily základy evropské literatury, filozofie, divadla i literární teorie (Aristotelés – Poetika: mimésis, katarze).",
          "Vznikají základní literární žánry: epos, bajka, óda, elegie, tragédie a komedie.",
          "Antické drama vzniklo z dionýsovských slavností: chór, masky, mužští herci, zásada tří jednot (místa, času a děje).",
          "Básně se psaly časoměrným veršem (hexametr, elegické distichon); řecká mytologie se stala zdrojem motivů pro celou evropskou kulturu."
        ],
        "skupiny": [
          {
            "nazev": "Orientální literatura",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Epos o Gilgamešovi",
                "zivot": "Mezopotámie, 3.–2. tis. př. n. l.",
                "popis": "Nejstarší dochované literární dílo světa, zapsané klínovým písmem na dvanácti hliněných tabulkách.",
                "dila": [
                  {
                    "nazev": "Epos o Gilgamešovi",
                    "zanr": "hrdinský epos"
                  }
                ]
              },
              {
                "jmeno": "Bible",
                "zivot": "vznik asi 13. stol. př. n. l. – 2. stol. n. l.",
                "popis": "Soubor posvátných textů judaismu a křesťanství; nejpřekládanější kniha světa a zdroj námětů pro evropské umění.",
                "dila": [
                  {
                    "nazev": "Starý zákon (5 knih Mojžíšových)",
                    "zanr": "soubor hebrejských knih (mýty, kroniky, zákony, proroctví, poezie)",
                    "poznamka": "Genesis – stvoření světa, Adam a Eva, Kain a Ábel, potopa; Exodus – Mojžíš, Desatero; Píseň písní",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "český ekumenický překlad"
                    },
                    "detail": {
                      "druh": "Epika (s prvky lyriky a naučné literatury); pět základních knih Starého zákona (Pentateuch / Tóra: Genesis, Exodus, Leviticus, Numeri, Deuteronomium).",
                      "tema": "Stvoření světa a člověka, prvotní hřích, smlouva Boha s vyvoleným izraelským národem, vyvedení z egyptského otroctví a předání Božího zákona (Desatera).",
                      "dej": "Genesis líčí stvoření světa za šest dní, vyhnání Adama a Evy z ráje, bratrovraždu Kaina, potopu světa a Noemovu archu, stavbu Babylonské věže a příběhy patriarchů Abraháma, Izáka, Jákoba a Josefa. Exodus vypráví o Mojžíšovi, deseti ranách egyptských, přechodu přes Rudé moře, čtyřicetiletém putování pouští a přijetí Desatera přikázání na hoře Sinaj. Další tři knihy obsahují náboženské předpisy, dějiny putování a Mojžíšovy řeči před vstupem do země zaslíbené.",
                      "prostredky": "Vznešený, slavnostní a obrazný styl, časté paralely a opakování, symbolika čísel (7, 40), alegorie, mravní ponaučení, archetypální příběhy a přímé promluvy Boha."
                    }
                  },
                  {
                    "nazev": "Žalmy",
                    "zanr": "lyrické modlitby a chvalozpěvy",
                    "poznamka": "připisovány králi Davidovi"
                  },
                  {
                    "nazev": "Nový zákon – evangelia",
                    "zanr": "životopisná vyprávění o Ježíši Kristu",
                    "poznamka": "čtyři evangelisté: Matouš, Marek, Lukáš, Jan; dále Skutky apoštolů, listy a Zjevení Janovo (Apokalypsa)"
                  },
                  {
                    "nazev": "Podobenství",
                    "zanr": "krátké alegorické příběhy s mravním poučením",
                    "poznamka": "o marnotratném synovi, o milosrdném Samaritánovi, o rozsévači"
                  }
                ]
              },
              {
                "jmeno": "Korán",
                "zivot": "Arábie, 7. stol. n. l.",
                "popis": "Posvátná kniha islámu obsahující zjevení, která podle tradice přijal prorok Muhammad; psána rýmovanou prózou.",
                "dila": [
                  {
                    "nazev": "Korán",
                    "zanr": "náboženský text (114 súr)"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Antické Řecko",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Homér",
                "zivot": "8. stol. př. n. l.",
                "popis": "Legendární slepý pěvec, jemuž jsou připisovány dva nejstarší evropské eposy o trojské válce a jejích důsledcích.",
                "dila": [
                  {
                    "nazev": "Ilias",
                    "zanr": "hrdinský epos",
                    "poznamka": "51 dní desátého roku trojské války; hněv Achilleův, souboj s Hektorem"
                  },
                  {
                    "nazev": "Odyssea",
                    "zanr": "hrdinský epos",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "poezie",
                      "preklad": "O. Vaňorný"
                    },
                    "detail": {
                      "druh": "Epika; hrdinský epos o 24 zpěvech psaný daktylským hexametrem.",
                      "tema": "Návrat Odyssea z trojské války na rodnou Ithaku; motivy lsti a důvtipu, věrnosti (Pénelopé), touhy po domově, odplaty a zásahů bohů do lidských osudů.",
                      "dej": "Po pádu Troje bloudí Odysseus deset let po moři kvůli hněvu Poseidóna, jehož syna, kyklopa Polyféma, oslepil. Prožívá dobrodružství u čarodějky Kirké, v podsvětí, u Sirén, mezi Skyllou a Charybdou a sedm let u nymfy Kalypsó. Mezitím na Ithace jeho věrnou ženu Pénelopé obtěžují nápadníci. Odysseus se vrací v přestrojení za žebráka, se synem Télemachem nápadníky pobije a shledá se s manželkou.",
                      "prostredky": "Daktylský hexametr, invokace Múzy na začátku, stálá epiteta („důmyslný Odysseus“, „růžovoprstá Éós“), rozsáhlá homérská přirovnání, retrospektivní kompozice (Odysseus vypráví svá bloudění u Faiaků), opakované formule."
                    }
                  }
                ]
              },
              {
                "jmeno": "Ezop",
                "zivot": "6. stol. př. n. l.",
                "popis": "Legendární otrok, považovaný za zakladatele bajky jako žánru, v němž zvířata představují lidské vlastnosti.",
                "dila": [
                  {
                    "nazev": "Bajky",
                    "zanr": "bajka",
                    "poznamka": "např. Liška a čáp, Želva a zajíc, Vlk a beránek",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Žáček"
                    },
                    "detail": {
                      "druh": "Epika; soubor krátkých prozaických (i veršovaných) bajek s mravním ponaučením (6. stol. př. n. l.).",
                      "tema": "Kritika lidských neřestí a vlastností – hlouposti, pýchy, lakoty, závisti, přetvářky i práva silnějšího; oslava důvtipu, píle a skromnosti.",
                      "dej": "Krátké alegorické příběhy, v nichž zvířata jednají a mluví jako lidé (např. Liška a vrána – lichotky připraví vránu o sýr; Želva a zajíc – vytrvalost porazí namyšlenost; Vlk a beránek – silnější si vždy najde záminku; Liška a hrozny – co nemůžeme mít, to zlehčujeme). Každý příběh vrcholí jasným mravním ponaučením.",
                      "prostredky": "Alegorie a personifikace (zvířata jako ustálené typy lidských vlastností), stručnost a jasná pointa, dialogy, satira a ironie, didaktické (výchovné) zakončení."
                    }
                  }
                ]
              },
              {
                "jmeno": "Sapfó",
                "zivot": "asi 630–570 př. n. l.",
                "popis": "Nejvýznamnější antická básnířka z ostrova Lesbos, autorka milostné lyriky; podle ní je pojmenována sapfická strofa.",
                "dila": [
                  {
                    "nazev": "Písně a ódy",
                    "zanr": "milostná lyrika (dochováno ve zlomcích)",
                    "poznamka": "Óda na Afroditu"
                  }
                ]
              },
              {
                "jmeno": "Aischylos",
                "zivot": "525–456 př. n. l.",
                "popis": "„Otec tragédie“, zavedl na scénu druhého herce a rozvinul dialog.",
                "dila": [
                  {
                    "nazev": "Oresteia",
                    "zanr": "tragická trilogie (Agamemnón, Úlitba u hrobu, Laskavé bohyně)"
                  },
                  {
                    "nazev": "Upoutaný Prométheus",
                    "zanr": "tragédie"
                  }
                ]
              },
              {
                "jmeno": "Sofoklés",
                "zivot": "asi 496–406 př. n. l.",
                "popis": "Nejvýznamnější řecký tragéd; zavedl třetího herce a soustředil se na střet jedince s osudem a mocí.",
                "dila": [
                  {
                    "nazev": "Král Oidipus",
                    "zanr": "tragédie",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "R. Mertlík"
                    },
                    "detail": {
                      "druh": "Drama; antická tragédie (součást thébského cyklu spolu s Antigonou a Oidipem na Kolónu).",
                      "tema": "Marný boj člověka proti osudu; motivy viny a trestu, hledání pravdy, slepoty a prozření, věštby.",
                      "dej": "Thébám vládne Oidipus, který kdysi rozluštil hádanku Sfingy a oženil se s ovdovělou královnou Iokastou. Město sužuje mor a podle věštby je nutné najít vraha bývalého krále Láia. Oidipus pátrá a postupně zjišťuje, že on sám je Láiovým synem, který byl jako dítě pohozen, otce nevědomky zabil a s vlastní matkou zplodil děti. Iokasta se oběsí, Oidipus se oslepí a odchází do vyhnanství.",
                      "prostredky": "Dodržení tří jednot (místa, času a děje), chór komentující děj, analytická (odhalovací) kompozice, tragická ironie – divák ví víc než hrdina, symbolika zraku a slepoty, katarze (očištění diváka soucitem a strachem)."
                    }
                  },
                  {
                    "nazev": "Antigona",
                    "zanr": "tragédie"
                  },
                  {
                    "nazev": "Élektra",
                    "zanr": "tragédie"
                  }
                ]
              },
              {
                "jmeno": "Eurípidés",
                "zivot": "asi 480–406 př. n. l.",
                "popis": "Nejmladší z velké trojice tragédů; zaměřil se na psychologii postav, zejména silných ženských hrdinek.",
                "dila": [
                  {
                    "nazev": "Médea",
                    "zanr": "tragédie",
                    "poznamka": "pomsta opuštěné ženy, která zabije vlastní děti",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "R. Mertlík"
                    },
                    "detail": {
                      "druh": "Drama; antická řecká tragédie (431 př. n. l.).",
                      "tema": "Zrazená láska, žárlivost a krutá pomsta silné, hrdé ženy; střet vášně s rozumem a postavení cizinky v řecké společnosti.",
                      "dej": "Kolchidská princezna a kouzelnice Médea pomohla Iásonovi získat zlaté rouno a odešla s ním do Korintu. Iáson ji však opustí, aby si z vypočítavosti vzal dceru korintského krále Kreonta. Král vyžene Médeu i s dětmi. Médea předstírá smíření a pošle nevěstě otrávené roucho a čelenku, které zabijí ji i Kreonta. Aby Iásonovi zasadila nejhlubší ránu, zabije vlastní dva syny a odletí na voze taženém draky.",
                      "prostredky": "Dodržení jednoty místa, času a děje, hluboká psychologická kresba titulní hrdinky, dramatické monology a vnitřní boj matky, chór korintských žen komentující děj, vznešený veršovaný jazyk."
                    }
                  },
                  {
                    "nazev": "Trójanky",
                    "zanr": "tragédie"
                  }
                ]
              },
              {
                "jmeno": "Aristofanés",
                "zivot": "asi 446–386 př. n. l.",
                "popis": "Nejvýznamnější autor starořecké komedie, satiricky zesměšňoval politiky, válku i filozofy.",
                "dila": [
                  {
                    "nazev": "Lysistrata",
                    "zanr": "komedie",
                    "poznamka": "ženy stávkují, aby muži ukončili válku"
                  },
                  {
                    "nazev": "Oblaka",
                    "zanr": "komedie",
                    "poznamka": "satira na Sókrata"
                  },
                  {
                    "nazev": "Žáby",
                    "zanr": "komedie"
                  },
                  {
                    "nazev": "Ptáci",
                    "zanr": "komedie"
                  }
                ]
              },
              {
                "jmeno": "Aristotelés",
                "zivot": "384–322 př. n. l.",
                "popis": "Filozof, zakladatel literární teorie; definoval tragédii, mimésis (napodobení skutečnosti) a katarzi.",
                "dila": [
                  {
                    "nazev": "Poetika",
                    "zanr": "teoretický spis o básnictví"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Antický Řím",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Titus Maccius Plautus",
                "zivot": "asi 254–184 př. n. l.",
                "popis": "Autor oblíbených římských komedií, z nichž čerpali Shakespeare i Molière.",
                "dila": [
                  {
                    "nazev": "Komedie o hrnci",
                    "zanr": "komedie",
                    "poznamka": "předloha Molièrova Lakomce"
                  },
                  {
                    "nazev": "Lišák Pseudolus",
                    "zanr": "komedie"
                  }
                ]
              },
              {
                "jmeno": "Publius Vergilius Maro",
                "zivot": "70–19 př. n. l.",
                "popis": "Největší římský básník, autor národního eposu oslavujícího původ Říma.",
                "dila": [
                  {
                    "nazev": "Aeneis",
                    "zanr": "hrdinský epos",
                    "poznamka": "putování Trójana Aenea do Itálie, láska s kartáginskou královnou Dídó"
                  },
                  {
                    "nazev": "Zpěvy pastýřské (Bukolika)",
                    "zanr": "idylická poezie"
                  },
                  {
                    "nazev": "Zpěvy rolnické (Georgika)",
                    "zanr": "naučná poezie"
                  }
                ]
              },
              {
                "jmeno": "Publius Ovidius Naso",
                "zivot": "43 př. n. l. – 17 n. l.",
                "popis": "Básník lásky a mýtů, kterého císař Augustus poslal do vyhnanství k Černému moři.",
                "dila": [
                  {
                    "nazev": "Proměny (Metamorfózy)",
                    "zanr": "soubor veršovaných mýtů",
                    "poznamka": "Daidalos a Ikaros, Pyramus a Thisbé, Orfeus a Eurydika"
                  },
                  {
                    "nazev": "Umění milovat",
                    "zanr": "didaktická (naučná) milostná poezie"
                  },
                  {
                    "nazev": "Žalozpěvy (Tristia)",
                    "zanr": "elegie z vyhnanství"
                  }
                ]
              },
              {
                "jmeno": "Quintus Horatius Flaccus",
                "zivot": "65–8 př. n. l.",
                "popis": "Lyrik a satirik, autor hesla „carpe diem“ (užívej dne) a ideálu „zlaté střední cesty“.",
                "dila": [
                  {
                    "nazev": "Ódy (Písně)",
                    "zanr": "lyrika"
                  },
                  {
                    "nazev": "Satiry",
                    "zanr": "satirické básně"
                  },
                  {
                    "nazev": "List Pisonům (O umění básnickém)",
                    "zanr": "veršovaný teoretický spis"
                  }
                ]
              },
              {
                "jmeno": "Gaius Julius Caesar",
                "zivot": "100–44 př. n. l.",
                "popis": "Římský vojevůdce a státník, autor věcné a stylisticky vzorové latinské prózy.",
                "dila": [
                  {
                    "nazev": "Zápisky o válce galské",
                    "zanr": "historický spis (memoáry)"
                  },
                  {
                    "nazev": "Zápisky o válce občanské",
                    "zanr": "historický spis"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r1-stredovek",
        "nazev": "Středověká literatura",
        "obdobi": "5. – 15. stol.",
        "znaky": [
          "Literatura je pod silným vlivem křesťanství a církve; vzdělanost soustředěna v klášterech, jazykem vzdělanců je latina.",
          "Teocentrismus – středem zájmu je Bůh, pozemský život je jen přípravou na posmrtný; autoři jsou často anonymní.",
          "Žánry duchovní (legendy, modlitby, duchovní písně, kázání) i světské (hrdinské eposy, rytířská epika, kroniky, satiry).",
          "Rytířská epika oslavuje statečnost, věrnost a dvorskou lásku k vznešené dámě.",
          "Česká literatura prochází fázemi: staroslověnská (9. stol.), latinská (10.–13. stol.), česky psaná (od konce 13. stol.).",
          "Husitství (15. stol.) přináší reformní kazatelskou a polemickou literaturu, důraz na srozumitelnou češtinu a husitské písně."
        ],
        "skupiny": [
          {
            "nazev": "Evropská středověká literatura",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Píseň o Rolandovi",
                "zivot": "Francie, kolem 1100",
                "popis": "Nejznámější francouzská hrdinská píseň (chanson de geste) o boji křesťanů s Maury.",
                "dila": [
                  {
                    "nazev": "Píseň o Rolandovi",
                    "zanr": "hrdinský epos",
                    "poznamka": "smrt věrného rytíře Rolanda v průsmyku Roncevaux kvůli zradě Ganelona"
                  }
                ]
              },
              {
                "jmeno": "Beowulf",
                "zivot": "Anglie, 8.–10. stol.",
                "popis": "Nejstarší dochovaný staroanglický epos s pohanskými i křesťanskými prvky.",
                "dila": [
                  {
                    "nazev": "Beowulf",
                    "zanr": "hrdinský epos",
                    "poznamka": "hrdina Beowulf přemůže netvora Grendela, jeho matku a nakonec draka"
                  }
                ]
              },
              {
                "jmeno": "Píseň o Nibelunzích",
                "zivot": "Německo, kolem 1200",
                "popis": "Germánský hrdinský epos o pokladu Nibelungů, zradě a krvavé pomstě.",
                "dila": [
                  {
                    "nazev": "Píseň o Nibelunzích",
                    "zanr": "hrdinský epos",
                    "poznamka": "hrdina Siegfried, pomsta jeho ženy Kriemhildy"
                  }
                ]
              },
              {
                "jmeno": "Tristan a Isolda",
                "zivot": "Francie, 12. stol.",
                "popis": "Keltská pověst zpracovaná v mnoha verzích; vzor rytířské milostné epiky.",
                "dila": [
                  {
                    "nazev": "Tristan a Isolda",
                    "zanr": "rytířský román (rytířská epika)",
                    "poznamka": "osudová láska způsobená kouzelným nápojem"
                  }
                ]
              },
              {
                "jmeno": "Artušovská legenda",
                "zivot": "12.–15. stol.",
                "popis": "Cyklus příběhů o králi Artušovi a rytířích kulatého stolu, hledání svatého grálu.",
                "dila": [
                  {
                    "nazev": "Artušova smrt",
                    "zanr": "rytířský román",
                    "poznamka": "Thomas Malory, 1485"
                  }
                ]
              },
              {
                "jmeno": "François Villon",
                "zivot": "1431 – po 1463",
                "popis": "Francouzský básník, student a tulák, první „prokletý básník“; ve svých závětích ironicky odkazuje svůj majetek a vyznává se z hříšného života.",
                "dila": [
                  {
                    "nazev": "Malý testament (Odkazy)",
                    "zanr": "lyrickoepická skladba"
                  },
                  {
                    "nazev": "Velký testament (Závěť)",
                    "zanr": "lyrickoepická skladba s vloženými baladami",
                    "poznamka": "Balada o paních dávných časů"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Staroslověnské písemnictví (Velká Morava, 9. stol.)",
            "oblast": "ceska",
            "poznamka": "Roku 863 přišli na Velkou Moravu na pozvání knížete Rastislava byzantští věrozvěstové Konstantin a Metoděj. Vytvořili písmo hlaholici a staroslověnštinu jako první spisovný slovanský jazyk.",
            "autori": [
              {
                "jmeno": "Konstantin (Cyril) a Metoděj",
                "zivot": "827–869 a asi 815–885",
                "popis": "Soluňští bratři, překladatelé liturgických textů do staroslověnštiny a tvůrci hlaholice.",
                "dila": [
                  {
                    "nazev": "Proglas",
                    "zanr": "předmluva ke staroslověnskému překladu evangelií (veršovaná)",
                    "poznamka": "obhajoba bohoslužby v národním jazyce, připisována Konstantinovi"
                  },
                  {
                    "nazev": "Zakon sudnyj ljudem",
                    "zanr": "první slovanský právní zákoník"
                  }
                ]
              },
              {
                "jmeno": "Panonské legendy",
                "zivot": "konec 9. stol.",
                "popis": "Staroslověnské životopisy obou věrozvěstů, sepsané pravděpodobně jejich žáky (Metodějem a Klimentem).",
                "dila": [
                  {
                    "nazev": "Život Konstantinův",
                    "zanr": "legenda"
                  },
                  {
                    "nazev": "Život Metodějův",
                    "zanr": "legenda"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Latinské písemnictví (10. – 13. stol.)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Kristián",
                "zivot": "konec 10. stol.",
                "popis": "Mnich, pravděpodobně příbuzný knížecího rodu, autor nejstarší latinské legendy z českého prostředí.",
                "dila": [
                  {
                    "nazev": "Kristiánova legenda (Život a umučení sv. Václava a jeho báby sv. Ludmily)",
                    "zanr": "legenda",
                    "poznamka": "obsahuje i pověst o Přemyslu Oráči a Libuši"
                  }
                ]
              },
              {
                "jmeno": "Kosmas",
                "zivot": "asi 1045–1125",
                "popis": "Děkan pražské kapituly, první český kronikář; spojuje pověsti s historickými událostmi.",
                "dila": [
                  {
                    "nazev": "Kronika česká (Chronica Boemorum)",
                    "zanr": "kronika (latinsky)",
                    "poznamka": "od praotce Čecha po rok 1125"
                  }
                ]
              },
              {
                "jmeno": "Karel IV.",
                "zivot": "1316–1378",
                "popis": "Český král a římský císař, zakladatel pražské univerzity (1348) a mecenáš umění; autor prvního středověkého panovnického vlastního životopisu.",
                "dila": [
                  {
                    "nazev": "Vita Caroli (Život Karlův)",
                    "zanr": "vlastní životopis (latinsky)",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; středověký vlastní životopis (autobiografie), původně psaný latinsky (polovina 14. stol.), brzy přeložený do staročeštiny.",
                      "tema": "Výchova, politické zrání a mravní zásady ideálního křesťanského panovníka; vděčnost Bohu a poučení pro následníky trůnu.",
                      "dej": "Karel IV. v prvních 14 kapitolách sám popisuje své dětství na francouzském dvoře, pobyty v Itálii (včetně zázračného snu v Terenzu), návrat do zpustošených Čech a první státnické kroky po boku otce Jana Lucemburského. Závěrečné kapitoly (15.–20.) dopsal jiný autor ve 3. osobě až po Karlovu zvolení římským králem roku 1346.",
                      "prostredky": "Přechod z ich-formy do er-formy v závěru, mravoučné a biblické vsuvky (výklady evangelií), věcný kronikářský styl, kontrast světské politiky a hluboké středověké zbožnosti."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Staročeská česky psaná literatura (13. – 14. stol.)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Nejstarší duchovní písně",
                "zivot": "10.–13. stol.",
                "popis": "Nejstarší česky psané památky, dodnes zpívané.",
                "dila": [
                  {
                    "nazev": "Hospodine, pomiluj ny",
                    "zanr": "duchovní píseň"
                  },
                  {
                    "nazev": "Svatý Václave",
                    "zanr": "duchovní píseň"
                  }
                ]
              },
              {
                "jmeno": "Dalimilova kronika",
                "zivot": "kolem 1314",
                "popis": "První česky psaná veršovaná kronika neznámého autora, výrazně protiněmecky a vlastenecky zaměřená.",
                "dila": [
                  {
                    "nazev": "Dalimilova kronika",
                    "zanr": "veršovaná kronika (sylabický verš)"
                  }
                ]
              },
              {
                "jmeno": "Alexandreis",
                "zivot": "konec 13. stol.",
                "popis": "Staročeský rytířský epos o Alexandru Velikém s narážkami na soudobé české poměry.",
                "dila": [
                  {
                    "nazev": "Alexandreis",
                    "zanr": "rytířský epos"
                  }
                ]
              },
              {
                "jmeno": "Mastičkář",
                "zivot": "14. stol.",
                "popis": "Zlomek nejstaršího českého dramatu; komická vsuvka do velikonoční hry.",
                "dila": [
                  {
                    "nazev": "Mastičkář",
                    "zanr": "fraška (duchovní drama s komickými prvky)",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; zlomek nejstaršího českého dramatu (polovina 14. stol.) – světská fraška vložená do latinské velikonoční hry.",
                      "tema": "Satirický obraz středověkého tržiště, lidského šarlatánství, chvástavosti a každodenního života obyčejných lidí.",
                      "dej": "Tři Marie přicházejí na trh koupit vonné masti k balzamování Kristova těla. Dostanou se ke krámu podvodného mastičkáře Severína a jeho přidrzlých pacholků Rubína a Pustrpalka, kteří vychvalují nesmyslné a nechutné lektvary, handrkují se a zesměšňují zákazníky. Závěr scény se vrací k vážnému náboženskému ději.",
                      "prostredky": "Staročeský osmislabičný verš se sdruženým rýmem, drsný lidový humor, vulgarismy, slovní hříčky, živé dialogy, kontrast posvátného biblického rámce a profánní tržištní frašky."
                    }
                  }
                ]
              },
              {
                "jmeno": "Podkoní a žák",
                "zivot": "konec 14. stol.",
                "popis": "Humorná veršovaná skladba – hádka chudého podkoního se studentem o to, kdo se má lépe.",
                "dila": [
                  {
                    "nazev": "Podkoní a žák",
                    "zanr": "satirická skladba (spor, disputace)",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; staročeská satirická veršovaná skladba – žánr sporu (disputace), konec 14. století.",
                      "tema": "Stavovská satira na chudobu a těžký úděl dvou společenských vrstev – šlechtického podkoního a chudého studenta (žáka).",
                      "dej": "Vypravěč v hospodě vyslechne hádku mezi podkoním a žákem o to, čí povolání je lepší a vznešenější. Oba se nejdříve chlubí a vzájemně si posmívají, ale postupně odhalují jen vlastní bídu, hlad, bití a ponižování – podkoní spí u koní a snáší vrtochy pána, žák žebrá o jídlo a mrzne ve škole. Spor se vyhrotí ve rvačku a končí nerozhodně.",
                      "prostredky": "Osmislabičný sylabický verš se sdruženým rýmem, dialogická stavba, drsný humor, ironie, satira, hovorová a expresivní staročeština, realistické detaily středověkého života."
                    }
                  }
                ]
              },
              {
                "jmeno": "Tkadleček",
                "zivot": "kolem 1407",
                "popis": "Prozaický spor nešťastného milence (tkalce) s Neštěstím, které mu vzalo milou Adlétu.",
                "dila": [
                  {
                    "nazev": "Tkadleček",
                    "zanr": "próza – spor (hádka, disputace)"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Husitská literatura (15. stol.)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Jan Hus",
                "zivot": "asi 1371–1415",
                "popis": "Kněz, kazatel v Betlémské kapli a rektor pražské univerzity, kritik církve; upálen v Kostnici.",
                "dila": [
                  {
                    "nazev": "O církvi (De ecclesia)",
                    "zanr": "teologický spis (latinsky)"
                  },
                  {
                    "nazev": "Knížky o svatokupectví",
                    "zanr": "kritický spis (česky)"
                  },
                  {
                    "nazev": "Výklad Viery, Desatera a Páteře",
                    "zanr": "výkladový náboženský spis"
                  },
                  {
                    "nazev": "Postila",
                    "zanr": "soubor výkladů evangelií (kázání)"
                  },
                  {
                    "nazev": "Listy z Kostnice",
                    "zanr": "dopisy"
                  }
                ]
              },
              {
                "jmeno": "Husitské písně",
                "zivot": "15. stol.",
                "popis": "Bojové a duchovní písně husitů, dochované v Jistebnickém kancionálu.",
                "dila": [
                  {
                    "nazev": "Ktož jsú boží bojovníci",
                    "zanr": "bojová chorální píseň"
                  }
                ]
              },
              {
                "jmeno": "Petr Chelčický",
                "zivot": "asi 1390–1460",
                "popis": "Laický myslitel, odpůrce násilí a válek; jeho učení se stalo základem Jednoty bratrské.",
                "dila": [
                  {
                    "nazev": "Sieť viery pravé",
                    "zanr": "filozoficko-náboženský traktát"
                  },
                  {
                    "nazev": "O trojím lidu",
                    "zanr": "traktát o společenském uspořádání"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r1-renesance",
        "nazev": "Renesance a humanismus",
        "obdobi": "14. – 16. stol.",
        "znaky": [
          "Renesance (znovuzrození) vznikla v Itálii a navazuje na antickou kulturu; humanismus je její myšlenkový a vzdělanecký proud.",
          "Antropocentrismus – středem zájmu je člověk, jeho rozum, cit a pozemský život; důraz na vzdělání a individualitu.",
          "Vynález knihtisku (J. Gutenberg, kolem 1450) umožnil rychlé šíření knih; rozvíjí se národní jazyky.",
          "Nové žánry: sonet, novela, renesanční román a drama (alžbětinské divadlo, Globe Theatre).",
          "Český humanismus se zaměřuje na naučnou literaturu, překlady, cestopisy a péči o jazyk (Bible kralická jako vzor češtiny).",
          "V Čechách převládá spíše humanismus než renesanční umělecká literatura, vliv mají i reformační myšlenky Jednoty bratrské."
        ],
        "skupiny": [
          {
            "nazev": "Světová renesance",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Dante Alighieri",
                "zivot": "1265–1321",
                "popis": "Florentský básník a politik na přelomu středověku a renesance, tvůrce spisovné italštiny.",
                "dila": [
                  {
                    "nazev": "Božská komedie",
                    "zanr": "alegorická epická skladba"
                  },
                  {
                    "nazev": "Nový život",
                    "zanr": "lyrika s prozaickým komentářem",
                    "poznamka": "oslava Beatrice"
                  }
                ]
              },
              {
                "jmeno": "Francesco Petrarca",
                "zivot": "1304–1374",
                "popis": "Italský básník a humanista, zdokonalitel sonetu; korespondoval s Karlem IV.",
                "dila": [
                  {
                    "nazev": "Zpěvník (Canzoniere)",
                    "zanr": "sbírka milostné lyriky (sonety)",
                    "poznamka": "básně o nenaplněné lásce k Lauře"
                  }
                ]
              },
              {
                "jmeno": "Giovanni Boccaccio",
                "zivot": "1313–1375",
                "popis": "Italský prozaik, zakladatel evropské novely.",
                "dila": [
                  {
                    "nazev": "Dekameron",
                    "zanr": "soubor novel s rámcovou kompozicí"
                  }
                ]
              },
              {
                "jmeno": "François Rabelais",
                "zivot": "asi 1494–1553",
                "popis": "Francouzský lékař a humanista, autor groteskně satirického románu.",
                "dila": [
                  {
                    "nazev": "Gargantua a Pantagruel",
                    "zanr": "satirický román",
                    "poznamka": "příběh dvou obrů zesměšňující středověkou scholastiku a církev"
                  }
                ]
              },
              {
                "jmeno": "Miguel de Cervantes y Saavedra",
                "zivot": "1547–1616",
                "popis": "Španělský spisovatel a voják, autor prvního moderního evropského románu.",
                "dila": [
                  {
                    "nazev": "Důmyslný rytíř Don Quijote de la Mancha",
                    "zanr": "román (parodie na rytířské romány)",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "V. Černý"
                    },
                    "detail": {
                      "druh": "Epika; román – parodie na rytířské romány, považovaný za první moderní román.",
                      "tema": "Střet ideálu a skutečnosti; motivy snu a iluze, cti, šílenství a moudrosti, přátelství pána a sluhy.",
                      "dej": "Chudý venkovský šlechtic Alonso Quijano se začte do rytířských románů natolik, že se sám stane potulným rytířem Donem Quijotem. Na vyzáblé kobyle Rocinantě a se zbrojnošem, prostým sedlákem Sanchem Panzou, vyráží bojovat s křivdami ke cti své vysněné dámy Dulciney. Větrné mlýny pokládá za obry a stáda ovcí za vojska; vše končí výprasky a výsměchem. Nakonec je poražen, vrací se domů, před smrtí prozře a své bláznovství odvolá.",
                      "prostredky": "Ich-forma vypravěče s ironickým odstupem, kontrast dvou hlavních postav (idealista × realista), epizodická kompozice, humor, ironie a parodie, vložené novely; z díla vznikl pojem donkichotství."
                    }
                  }
                ]
              },
              {
                "jmeno": "William Shakespeare",
                "zivot": "1564–1616",
                "popis": "Anglický dramatik, herec a básník alžbětinské doby, spolumajitel divadla Globe; nejhranější dramatik světa.",
                "dila": [
                  {
                    "nazev": "Romeo a Julie",
                    "zanr": "tragédie",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "E. A. Saudek"
                    },
                    "detail": {
                      "druh": "Drama; tragédie o pěti dějstvích (psána převážně blankversem, s prozaickými pasážemi).",
                      "tema": "Osudová láska mladých lidí zmařená nenávistí jejich rodů; motivy lásky a smrti, nenávisti, osudu a náhody.",
                      "dej": "Ve Veroně se znepřátelily rody Monteků a Kapuletů. Romeo Monteka a Julie Kapuletová se zamilují na plese a tajně se vezmou s pomocí otce Vavřince. Romeo v souboji zabije Juliina bratrance Tybalta, který předtím zabil jeho přítele Mercutia, a je vyhoštěn. Julie má být provdána za hraběte Parise, proto vypije uspávací nápoj. Romeo se nedozví o lsti, myslí si, že je mrtvá, a v hrobce se otráví. Julie se probudí a probodne se jeho dýkou. Nad mrtvými dětmi se rody usmíří.",
                      "prostredky": "Blankvers (nerýmovaný pětistopý jamb) střídaný prózou, prolog chóru ve formě sonetu, kontrast lyrických milostných scén a dramatických soubojů, metafory světla a tmy, slovní hříčky, porušení jednoty místa a času."
                    }
                  },
                  {
                    "nazev": "Hamlet",
                    "zanr": "tragédie",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "E. A. Saudek"
                    },
                    "detail": {
                      "druh": "Drama; tragédie o pěti dějstvích.",
                      "tema": "Pomsta za vraždu otce a mravní dilema jednání; motivy zrady, pochybností, šílenství (skutečného i předstíraného), smrti a smyslu bytí.",
                      "dej": "Dánskému princi Hamletovi se zjeví duch zavražděného otce a prozradí mu, že ho otrávil jeho bratr Claudius, který se stal králem a oženil se s Hamletovou matkou Gertrudou. Hamlet předstírá šílenství a pomocí hry herců (scéna Myšlenky) si potvrdí strýcovu vinu. Omylem zabije Poloniova, otce své milé Ofélie, která se pak utopí. V závěrečném souboji s Oféliiným bratrem Laertem umírají otráveni Gertruda, Laertes, Claudius i Hamlet. Vládu přebírá norský princ Fortinbras.",
                      "prostredky": "Blankvers i próza, slavné monology (Být, či nebýt – to je otázka), divadlo na divadle, tragická ironie, metafory rozkladu („Je něco shnilého ve státě dánském“), komické scény hrobníků, dramatický kontrast postav."
                    }
                  },
                  {
                    "nazev": "Othello",
                    "zanr": "tragédie",
                    "poznamka": "žárlivost zneužitá úskočným Jagem"
                  },
                  {
                    "nazev": "Macbeth",
                    "zanr": "tragédie",
                    "poznamka": "touha po moci, věštba čarodějnic"
                  },
                  {
                    "nazev": "Král Lear",
                    "zanr": "tragédie",
                    "poznamka": "nevděk dcer, starý král v bouři"
                  },
                  {
                    "nazev": "Zkrocení zlé ženy",
                    "zanr": "komedie",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "M. Hilský"
                    },
                    "detail": {
                      "druh": "Drama; renesanční komedie o předehře a pěti dějstvích (kolem 1594).",
                      "tema": "Vztah muže a ženy, boj o nadvládu v manželství, přetvářka a pravá láska, sňatky z rozumu versus vášeň.",
                      "dej": "Padovský kupec Baptista odmítá provdat mladší, mírnou dceru Bianku dříve, než se vdá její starší, popudlivá a ostrá sestra Kateřina. O Kateřinu se uchází sebevědomý veronský šlechtic Petruccio, který ji po svatbě „krotí“ tím, že jedná ještě svéhlavěji než ona – odpírá jí jídlo, spánek i nové šaty, vše pod záminkou péče o ni. Nakonec Kateřina přijme jeho hru a na hostině se ukáže jako nejposlušnější ze všech novomanželek.",
                      "prostredky": "Rámcová kompozice (předehra s opilým kotlářem Christopherem Slyem – divadlo na divadle), blankvers střídaný prózou, jiskřivé slovní přestřelky, slovní hříčky, situační komika a převleky."
                    }
                  },
                  {
                    "nazev": "Sen noci svatojánské",
                    "zanr": "komedie"
                  },
                  {
                    "nazev": "Sonety",
                    "zanr": "lyrika (154 sonetů)"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Český humanismus",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Hynek z Poděbrad",
                "zivot": "1452–1492",
                "popis": "Syn krále Jiřího z Poděbrad, první český renesanční básník a překladatel Boccacciových novel.",
                "dila": [
                  {
                    "nazev": "Májový sen",
                    "zanr": "alegorická báseň"
                  },
                  {
                    "nazev": "Překlady Dekameronu",
                    "zanr": "překlady novel"
                  }
                ]
              },
              {
                "jmeno": "Viktorin Kornel ze Všehrd",
                "zivot": "asi 1460–1520",
                "popis": "Právník a humanista, zastánce psaní odborných textů v češtině.",
                "dila": [
                  {
                    "nazev": "O práviech, o súdiech i o dskách země české knihy devatery",
                    "zanr": "právnický spis"
                  }
                ]
              },
              {
                "jmeno": "Václav Hájek z Libočan",
                "zivot": "? – 1553",
                "popis": "Katolický kněz a kronikář; jeho čtivá, ale nespolehlivá kronika byla oblíbená v době obrození.",
                "dila": [
                  {
                    "nazev": "Kronika česká",
                    "zanr": "kronika (1541)"
                  }
                ]
              },
              {
                "jmeno": "Jan Blahoslav",
                "zivot": "1523–1571",
                "popis": "Biskup Jednoty bratrské, gramatik a překladatel; jeho překlad Nového zákona se stal základem Bible kralické.",
                "dila": [
                  {
                    "nazev": "Filipika proti misomusům",
                    "zanr": "polemický spis",
                    "poznamka": "obrana vzdělanosti proti jejím nepřátelům"
                  },
                  {
                    "nazev": "Gramatika česká",
                    "zanr": "mluvnice"
                  },
                  {
                    "nazev": "Musica",
                    "zanr": "hudební teorie"
                  }
                ]
              },
              {
                "jmeno": "Bible kralická",
                "zivot": "1579–1594 (6 dílů), 1613 jednosvazkové vydání",
                "popis": "Překlad Bible z původních jazyků pořízený Jednotou bratrskou v Kralicích nad Oslavou; vzor spisovné češtiny pro obrozence.",
                "dila": [
                  {
                    "nazev": "Bible kralická",
                    "zanr": "překlad Písma svatého"
                  }
                ]
              },
              {
                "jmeno": "Daniel Adam z Veleslavína",
                "zivot": "1546–1599",
                "popis": "Pražský nakladatel a tiskař, zakladatel tzv. veleslavínské doby – vrcholu českého humanismu.",
                "dila": [
                  {
                    "nazev": "Kalendář historický",
                    "zanr": "historická příručka (ke každému dni události)"
                  },
                  {
                    "nazev": "Slovníky",
                    "zanr": "vícejazyčné slovníky"
                  }
                ]
              },
              {
                "jmeno": "Kryštof Harant z Polžic a Bezdružic",
                "zivot": "1564–1621",
                "popis": "Šlechtic, cestovatel a hudební skladatel; účastník stavovského povstání, popraven na Staroměstském náměstí.",
                "dila": [
                  {
                    "nazev": "Cesta z Království českého do Benátek, odtud do Země svaté…",
                    "zanr": "cestopis"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r1-baroko",
        "nazev": "Baroko",
        "obdobi": "17. – polovina 18. stol.",
        "znaky": [
          "Umělecký sloh spjatý s protireformací a třicetiletou válkou (1618–1648); po Bílé hoře (1620) nastává v Čechách rekatolizace.",
          "Pocit nejistoty, marnosti a pomíjivosti pozemského života, touha po spáse; kontrast mezi duchovním a tělesným.",
          "Typické je napětí protikladů, smyslovost, dynamika, bohatá obraznost, metafory a hyperboly.",
          "Žánry: duchovní poezie, epos, kázání, meditace, drama; rozvíjí se i lidová slovesnost (kramářské písně, pověsti, interludia).",
          "Česká literatura se dělí na domácí (katolickou) a exulantskou (nekatolíci v exilu – J. A. Komenský).",
          "Vrcholí zájem o vzdělání a pedagogiku, ale zároveň dochází k úpadku češtiny ve vyšších vrstvách."
        ],
        "skupiny": [
          {
            "nazev": "Světové baroko",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Torquato Tasso",
                "zivot": "1544–1595",
                "popis": "Italský básník na přechodu renesance a baroka.",
                "dila": [
                  {
                    "nazev": "Osvobozený Jeruzalém",
                    "zanr": "epos",
                    "poznamka": "první křížová výprava"
                  }
                ]
              },
              {
                "jmeno": "Pedro Calderón de la Barca",
                "zivot": "1600–1681",
                "popis": "Španělský barokní dramatik, autor filozofických a náboženských her.",
                "dila": [
                  {
                    "nazev": "Život je sen",
                    "zanr": "filozofické drama"
                  }
                ]
              },
              {
                "jmeno": "John Milton",
                "zivot": "1608–1674",
                "popis": "Anglický puritánský básník, ke konci života slepý.",
                "dila": [
                  {
                    "nazev": "Ztracený ráj",
                    "zanr": "biblický epos",
                    "poznamka": "vzpoura Satana, pád Adama a Evy"
                  }
                ]
              },
              {
                "jmeno": "Hans Jakob Christoffel von Grimmelshausen",
                "zivot": "asi 1621–1676",
                "popis": "Německý prozaik, sám účastník třicetileté války.",
                "dila": [
                  {
                    "nazev": "Dobrodružný Simplicius Simplicissimus",
                    "zanr": "pikareskní (dobrodružný) román",
                    "poznamka": "hrůzy třicetileté války očima prostého chlapce"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "České baroko – exulantská literatura",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Jan Amos Komenský",
                "zivot": "1592–1670",
                "popis": "Poslední biskup Jednoty bratrské, „učitel národů“; po Bílé hoře odešel do exilu (Lešno, Amsterdam), kde zemřel.",
                "dila": [
                  {
                    "nazev": "Labyrint světa a ráj srdce",
                    "zanr": "alegorický filozofický román",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; alegorická próza (filozoficko-náboženský román), napsáno 1623, vydáno 1631.",
                      "tema": "Hledání smyslu života a pravých hodnot; marnost a zmatek světa oproti vnitřnímu míru ve víře; kritika společnosti.",
                      "dej": "Poutník se vydá do světa hledat životní povolání. Provázejí ho Všezvěd Všudybud a Mámení, kteří mu nasadí brýle mámení, aby svět viděl zkresleně. Poutník prochází městem – labyrintem se stavy (rodiče, řemeslníci, učenci, duchovní, rytíři, vrchnost) a všude nachází podvod, marnost, utrpení a smrt. Na hradě Fortuny vidí, že ani bohatství a sláva nepřinášejí štěstí. Zoufalý uslyší hlas Boží, vrátí se „do domu srdce svého“ a nalezne pokoj v Kristu.",
                      "prostredky": "Alegorie (město = svět, brýle mámení = zkreslené vidění), ich-forma, kontrastní dvoudílná kompozice (labyrint × ráj srdce), barokní výčty a hromadění slov, personifikace, satira, bohatá a rytmická čeština."
                    }
                  },
                  {
                    "nazev": "Kšaft umírající matky Jednoty bratrské",
                    "zanr": "alegorická próza (závěť)",
                    "poznamka": "obsahuje slavné proroctví o návratu vlády věcí do rukou českého lidu"
                  },
                  {
                    "nazev": "Didactica magna (Velká didaktika)",
                    "zanr": "pedagogický spis"
                  },
                  {
                    "nazev": "Orbis pictus (Svět v obrazech)",
                    "zanr": "obrázková učebnice"
                  },
                  {
                    "nazev": "Informatorium školy mateřské",
                    "zanr": "pedagogický spis o výchově dětí do 6 let"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "České baroko – domácí literatura",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Bohuslav Balbín",
                "zivot": "1621–1688",
                "popis": "Jezuitský kněz, historik a vlastenec, obhájce českého jazyka.",
                "dila": [
                  {
                    "nazev": "Rozprava na obranu jazyka slovanského, zvláště pak českého",
                    "zanr": "obranný spis (latinsky)",
                    "poznamka": "vydána až roku 1775"
                  },
                  {
                    "nazev": "Rozmanitosti z historie Království českého",
                    "zanr": "vlastivědné dílo"
                  }
                ]
              },
              {
                "jmeno": "Bedřich Bridel",
                "zivot": "1619–1680",
                "popis": "Jezuitský kněz a básník, který zemřel při ošetřování nemocných morem.",
                "dila": [
                  {
                    "nazev": "Co Bůh? Člověk?",
                    "zanr": "meditativní duchovní báseň",
                    "poznamka": "kontrast nekonečného Boha a nicotného člověka"
                  }
                ]
              },
              {
                "jmeno": "Adam Michna z Otradovic",
                "zivot": "asi 1600–1676",
                "popis": "Básník a hudební skladatel duchovních písní.",
                "dila": [
                  {
                    "nazev": "Česká mariánská muzika",
                    "zanr": "sbírka duchovních písní"
                  },
                  {
                    "nazev": "Loutna česká",
                    "zanr": "sbírka duchovních písní",
                    "poznamka": "píseň Chtíc, aby spal"
                  }
                ]
              },
              {
                "jmeno": "Lidová a pololidová slovesnost",
                "zivot": "17.–18. stol.",
                "popis": "Literatura pro nejširší vrstvy, šířená ústně a tiskem na jarmarcích; uchovala český jazyk na venkově.",
                "dila": [
                  {
                    "nazev": "Kramářské písně",
                    "zanr": "zpívané zprávy o neštěstích, zločinech a zázracích"
                  },
                  {
                    "nazev": "Interludia",
                    "zanr": "krátké komické mezihry mezi jednáními vážných her"
                  },
                  {
                    "nazev": "Lidové písně, pohádky a pověsti",
                    "zanr": "ústní lidová slovesnost"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "rocnik": 2,
    "nazev": "Od klasicismu po český realismus 19. století",
    "kapitoly": [
      {
        "id": "r2-klasicismus",
        "nazev": "Klasicismus, osvícenství a preromantismus",
        "obdobi": "17. – 18. stol.",
        "znaky": [
          "Klasicismus (2. pol. 17. stol., centrum Francie Ludvíka XIV.) navazuje na antiku: řád, harmonie, rozum, dodržování přísných pravidel.",
          "Dělení žánrů na vysoké (óda, epos, tragédie – vznešené postavy) a nízké (bajka, satira, komedie – měšťané); v dramatu zásada tří jednot.",
          "Osvícenství (18. stol.) věří v rozum, vědu, pokrok a vzdělání, kritizuje absolutismus a církev; vrcholí Velkou francouzskou revolucí (1789).",
          "Encyklopedisté (Diderot, d’Alembert) shrnují soudobé vědění; rozvíjí se román (dobrodružný, filozofický, cestopisný).",
          "Preromantismus klade proti rozumu cit, přírodu a individualitu (Rousseau, německé hnutí Sturm und Drang – Goethe, Schiller).",
          "Výmarská klasika (Goethe, Schiller) spojuje klasicistní ideál harmonie s hlubokým citem."
        ],
        "skupiny": [
          {
            "nazev": "Francouzský klasicismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Pierre Corneille",
                "zivot": "1606–1684",
                "popis": "Zakladatel francouzské klasicistní tragédie; jeho hrdinové volí mezi citem a povinností.",
                "dila": [
                  {
                    "nazev": "Cid",
                    "zanr": "tragédie (tragikomedie)",
                    "poznamka": "Rodrigo musí pomstít otce na otci své milé Chiméně"
                  }
                ]
              },
              {
                "jmeno": "Molière",
                "zivot": "1622–1673",
                "popis": "Vlastním jménem Jean-Baptiste Poquelin, herec, režisér a největší autor klasicistní komedie charakterů.",
                "dila": [
                  {
                    "nazev": "Lakomec",
                    "zanr": "komedie",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "E. A. Saudek"
                    },
                    "detail": {
                      "druh": "Drama; klasicistní komedie (komedie charakterů) o pěti dějstvích, psaná prózou (1668).",
                      "tema": "Zesměšnění chamtivosti a lakoty, která ničí rodinné vztahy; motivy peněz, lásky, generačního konfliktu a lsti.",
                      "dej": "Bohatý vdovec Harpagon je posedlý penězi a chce výhodně provdat dceru Elišku za starého Anselma a syna Kleanta oženit s bohatou vdovou, zatímco sám si chce vzít mladou Mariannu, do níž je zamilován Kleant. Eliška miluje Valéra, který se kvůli ní nechal zaměstnat jako Harpagonův správce. Sluha Čipera ukradne Harpagonovu kasičku s penězi zakopanou v zahradě a Kleant ji využije jako nástroj vydírání. Nakonec se ukáže, že Anselm je otcem Valéra a Marianny; mladí se mohou vzít a Harpagonovi zůstane jen jeho milovaná kasička.",
                      "prostredky": "Dodržení tří jednot, komika situační (záměny, nedorozumění) i charakterová, hyperbola (přehnaná lakota), monology (Harpagonův zoufalý monolog po krádeži), hovorový jazyk, mluvící jména, šťastný konec; námět převzat z Plautovy Komedie o hrnci."
                    }
                  },
                  {
                    "nazev": "Tartuffe",
                    "zanr": "komedie",
                    "poznamka": "satira na náboženské pokrytectví"
                  },
                  {
                    "nazev": "Zdravý nemocný",
                    "zanr": "komedie",
                    "poznamka": "satira na hypochondrii a lékaře"
                  },
                  {
                    "nazev": "Misantrop",
                    "zanr": "komedie"
                  }
                ]
              },
              {
                "jmeno": "Jean de La Fontaine",
                "zivot": "1621–1695",
                "popis": "Básník, který zpracoval ezopské náměty do veršovaných bajek se satirou na soudobou společnost.",
                "dila": [
                  {
                    "nazev": "Bajky",
                    "zanr": "veršované bajky",
                    "poznamka": "Lišák a havran, Cvrček a mravenec"
                  }
                ]
              },
              {
                "jmeno": "Jean Racine",
                "zivot": "1639–1699",
                "popis": "Vrcholný tvůrce klasicistní tragédie, mistr psychologie vášní.",
                "dila": [
                  {
                    "nazev": "Faidra",
                    "zanr": "tragédie",
                    "poznamka": "zakázaná láska macechy k nevlastnímu synovi Hippolytovi"
                  },
                  {
                    "nazev": "Andromacha",
                    "zanr": "tragédie"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Osvícenství",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Daniel Defoe",
                "zivot": "1660–1731",
                "popis": "Anglický novinář a spisovatel, zakladatel realistického dobrodružného románu.",
                "dila": [
                  {
                    "nazev": "Robinson Crusoe",
                    "zanr": "dobrodružný román",
                    "poznamka": "28 let na pustém ostrově, sluha Pátek; oslava lidské práce a rozumu",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. V. Pleva"
                    },
                    "detail": {
                      "druh": "Epika; osvícenský dobrodružný román (1719) s prvky deníku.",
                      "tema": "Oslava lidského rozumu, pracovitosti, vytrvalosti a vynalézavosti; soužití člověka s přírodou, samota, víra a přátelství (vztah Robinsona a Pátka).",
                      "dej": "Mladý Angličan Robinson Crusoe proti vůli rodičů uteče na moře. Po bouři ztroskotá a jako jediný se zachrání na pustém ostrově. Z vraku lodi zachrání nářadí, zbraně a zásoby, postaví si obydlí, začne pěstovat obilí a chovat kozy. Po letech zachrání domorodce před lidojedy, pojmenuje ho Pátek a naučí ho anglicky. Po 28 letech na ostrově pomůže kapitánovi anglické lodi potlačit vzpouru posádky a vrátí se domů do Anglie.",
                      "prostredky": "Ich-forma, chronologická kompozice s vloženými deníkovými záznamy, detailní realistický popis každodenní práce a výroby předmětů, osvícenská víra v pokrok a rozum."
                    }
                  }
                ]
              },
              {
                "jmeno": "Jonathan Swift",
                "zivot": "1667–1745",
                "popis": "Irský duchovní a satirik, kritik anglické společnosti a politiky.",
                "dila": [
                  {
                    "nazev": "Gulliverovy cesty",
                    "zanr": "satirický fantastický román",
                    "poznamka": "cesty do Liliputu, Brobdingnagu, Laputy a země Hvajninů",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "A. Skoumal"
                    },
                    "detail": {
                      "druh": "Epika; osvícenský satirický a utopický cestopisný román (1726).",
                      "tema": "Ostrá satira na anglickou společnost, politiku, vědu, války i lidskou povahu; relativita velikosti a lidské pýchy.",
                      "dej": "Lodní lékař Lemuel Gulliver podnikne čtyři fantastické výpravy: 1. do Liliputu (země trpaslíků – parodie malicherných politických a náboženských sporů o to, z kterého konce rozbíjet vejce), 2. do Brobdingnagu (země obrů – z jejich perspektivy vypadají evropské války odpudivě), 3. na létající ostrov Laputa (výsměch odtržené vědě) a 4. do země ušlechtilých koní Hvajninů, kterým slouží zdivočelí lidé Jahuové. Gulliver po návratu cítí k lidstvu odpor.",
                      "prostredky": "Ich-forma, věcný cestopisný styl vytvářející iluzi pravdivosti, alegorie, hyperbola, ironie, parodie dobových cestopisů a politických poměrů, čtyři samostatné díly."
                    }
                  }
                ]
              },
              {
                "jmeno": "Voltaire",
                "zivot": "1694–1778",
                "popis": "Vlastním jménem François-Marie Arouet, filozof a spisovatel, kritik církve a netolerance.",
                "dila": [
                  {
                    "nazev": "Candide aneb Optimismus",
                    "zanr": "filozofická povídka (román)",
                    "poznamka": "parodie na myšlenku, že žijeme v nejlepším z možných světů"
                  }
                ]
              },
              {
                "jmeno": "Denis Diderot",
                "zivot": "1713–1784",
                "popis": "Filozof a spisovatel, hlavní organizátor a redaktor Encyklopedie.",
                "dila": [
                  {
                    "nazev": "Encyklopedie aneb Racionální slovník věd, umění a řemesel",
                    "zanr": "encyklopedie (spolu s d’Alembertem)"
                  },
                  {
                    "nazev": "Jeptiška",
                    "zanr": "román",
                    "poznamka": "kritika klášterního života"
                  },
                  {
                    "nazev": "Jakub fatalista a jeho pán",
                    "zanr": "filozofický román"
                  }
                ]
              },
              {
                "jmeno": "Carlo Goldoni",
                "zivot": "1707–1793",
                "popis": "Benátský dramatik, reformátor italské komedie (commedia dell’arte) směrem k realistické komedii.",
                "dila": [
                  {
                    "nazev": "Sluha dvou pánů",
                    "zanr": "komedie",
                    "poznamka": "sluha Truffaldino slouží současně dvěma pánům",
                    "maturita": {
                      "okruh": 1,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "E. Bezděková"
                    },
                    "detail": {
                      "druh": "Drama; klasicistní komedie o třech dějstvích (1745), reforma italské commedie dell'arte.",
                      "tema": "Důvtip prostého člověka, touha po lásce a penězích, komické zmatky a záměny v benátské měšťanské společnosti.",
                      "dej": "Vychytralý a věčně hladový sluha Truffaldino se v Benátkách nechá najmout ke dvěma pánům najednou, aby měl dvojí plat i jídlo – k Beatrici (přestrojené za jejího zabitého bratra Federiga) a k jejímu milému Florindovi, kteří se navzájem hledají. Truffaldino plete dopisy, zavazadla i obědy, ale vždy se z průšvihu dokáže vtipně vylhat. Nakonec se Beatrice a Florindo shledají, Clarice si vezme Silvia a Truffaldino získá ruku služky Smeraldiny.",
                      "prostredky": "Situační i jazyková komika, rychlý spád a řetězení nedorozumění, typy postav převzaté z commedie dell'arte (chytrý sluha, lakomý otec Pantalone, učený doktor), živé dialogy, šťastný konec."
                    }
                  },
                  {
                    "nazev": "Poprask na laguně",
                    "zanr": "komedie"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Preromantismus a výmarská klasika",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Jean-Jacques Rousseau",
                "zivot": "1712–1778",
                "popis": "Filozof a spisovatel, hlásal návrat k přírodě a přirozenosti; předchůdce romantismu.",
                "dila": [
                  {
                    "nazev": "Emil čili O vychování",
                    "zanr": "pedagogický román"
                  },
                  {
                    "nazev": "Nová Heloisa",
                    "zanr": "román v dopisech"
                  }
                ]
              },
              {
                "jmeno": "Johann Wolfgang Goethe",
                "zivot": "1749–1832",
                "popis": "Největší německý básník, dramatik a vědec, představitel hnutí Sturm und Drang a výmarské klasiky.",
                "dila": [
                  {
                    "nazev": "Utrpení mladého Werthera",
                    "zanr": "román v dopisech",
                    "poznamka": "nešťastná láska k Lottě končí sebevraždou"
                  },
                  {
                    "nazev": "Faust",
                    "zanr": "filozofické drama (dvě části)",
                    "poznamka": "učenec upíše duši ďáblu Mefistofelovi výměnou za poznání"
                  }
                ]
              },
              {
                "jmeno": "Friedrich Schiller",
                "zivot": "1759–1805",
                "popis": "Německý básník a dramatik, Goethův přítel, bojovník za svobodu jednotlivce.",
                "dila": [
                  {
                    "nazev": "Loupežníci",
                    "zanr": "drama",
                    "poznamka": "vzpoura Karla Moora proti nespravedlivé společnosti"
                  },
                  {
                    "nazev": "Óda na radost",
                    "zanr": "óda",
                    "poznamka": "zhudebněna L. van Beethovenem v 9. symfonii, hymna EU"
                  },
                  {
                    "nazev": "Úklady a láska",
                    "zanr": "měšťanská tragédie"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r2-obrozeni",
        "nazev": "České národní obrození",
        "obdobi": "konec 18. stol. – polovina 19. stol.",
        "znaky": [
          "Snaha obnovit český jazyk, literaturu a národní vědomí po období germanizace; podnětem byly reformy Marie Terezie a Josefa II. (zrušení nevolnictví 1781, toleranční patent).",
          "1. fáze (obranná, asi 1770–1805): obrana jazyka, vědecké zkoumání češtiny a historie, psáno často německy a latinsky.",
          "2. fáze (ofenzivní, asi 1805–1830): Jungmannova generace – rozvoj spisovné češtiny, slovníky, překlady, myšlenka slovanské vzájemnosti.",
          "3. fáze (vrcholná, asi 1830–1848): rozvoj umělecké literatury, romantismus (Mácha, Erben), divadlo (Tyl) a počátky realismu (Němcová).",
          "Klíčovou roli hrají noviny, časopisy, divadlo, Matice česká (1831) a Národní muzeum (1818).",
          "Typický je zájem o lidovou slovesnost, sběr písní a pohádek; vznikají i padělané Rukopisy, které měly dokázat starobylost české kultury."
        ],
        "skupiny": [
          {
            "nazev": "1. fáze – obranná",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Josef Dobrovský",
                "zivot": "1753–1829",
                "popis": "Kněz a zakladatel slavistiky; vědecky zpracoval češtinu, psal německy a latinsky.",
                "dila": [
                  {
                    "nazev": "Dějiny české řeči a literatury",
                    "zanr": "jazykovědné a literárněhistorické dílo (německy)"
                  },
                  {
                    "nazev": "Zevrubná mluvnice jazyka českého",
                    "zanr": "mluvnice (německy)",
                    "poznamka": "kodifikace spisovné češtiny podle jazyka Bible kralické"
                  },
                  {
                    "nazev": "Německo-český slovník",
                    "zanr": "slovník"
                  }
                ]
              },
              {
                "jmeno": "Václav Matěj Kramerius",
                "zivot": "1753–1808",
                "popis": "Novinář a nakladatel, zakladatel moderní české žurnalistiky.",
                "dila": [
                  {
                    "nazev": "Česká expedice",
                    "zanr": "nakladatelství a knihkupectví",
                    "poznamka": "vydávala lidové knihy, kalendáře a české texty"
                  },
                  {
                    "nazev": "Krameriusovy c. k. pražské poštovské noviny",
                    "zanr": "noviny"
                  }
                ]
              },
              {
                "jmeno": "Václav Thám",
                "zivot": "1765–1816",
                "popis": "Básník, herec a dramatik, organizátor českého divadla.",
                "dila": [
                  {
                    "nazev": "Básně v řeči vázané",
                    "zanr": "almanach (1785)",
                    "poznamka": "první novočeský almanach poezie"
                  }
                ]
              },
              {
                "jmeno": "Divadlo Bouda",
                "zivot": "1786–1789",
                "popis": "Dřevěné divadlo na Koňském trhu (Václavské náměstí), kde se hrálo česky; působil zde Thám i Kramerius.",
                "dila": [
                  {
                    "nazev": "Česká divadelní představení",
                    "zanr": "původní hry a překlady (např. Shakespeare)"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "2. fáze – ofenzivní (Jungmannova generace)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Josef Jungmann",
                "zivot": "1773–1847",
                "popis": "Jazykovědec a překladatel, hlavní osobnost 2. fáze; dokázal, že čeština unese náročnou literaturu.",
                "dila": [
                  {
                    "nazev": "Slovník česko-německý",
                    "zanr": "pětidílný slovník (1834–1839)"
                  },
                  {
                    "nazev": "Historie literatury české",
                    "zanr": "literární historie"
                  },
                  {
                    "nazev": "Překlady",
                    "zanr": "překlady",
                    "poznamka": "Miltonův Ztracený ráj, Chateaubriandova Atala"
                  }
                ]
              },
              {
                "jmeno": "Pavel Josef Šafařík",
                "zivot": "1795–1861",
                "popis": "Slovenský rodák, slavista a historik starých Slovanů.",
                "dila": [
                  {
                    "nazev": "Slovanské starožitnosti",
                    "zanr": "historické dílo"
                  }
                ]
              },
              {
                "jmeno": "František Palacký",
                "zivot": "1798–1876",
                "popis": "Historik a politik, „otec národa“; zakladatel Časopisu Českého musea.",
                "dila": [
                  {
                    "nazev": "Dějiny národu českého v Čechách a v Moravě",
                    "zanr": "historické dílo (do roku 1526)"
                  }
                ]
              },
              {
                "jmeno": "Jan Kollár",
                "zivot": "1793–1852",
                "popis": "Slovenský evangelický kněz a básník, hlasatel slovanské vzájemnosti.",
                "dila": [
                  {
                    "nazev": "Slávy dcera",
                    "zanr": "lyricko-epická sbírka sonetů s Předzpěvem",
                    "poznamka": "básník provázen dívkou Mínou prochází slovanským rájem a peklem"
                  },
                  {
                    "nazev": "O literární vzájemnosti mezi kmeny a nářečími slávskými",
                    "zanr": "programový spis"
                  }
                ]
              },
              {
                "jmeno": "František Ladislav Čelakovský",
                "zivot": "1799–1852",
                "popis": "Básník a sběratel lidové slovesnosti, autor ohlasové poezie.",
                "dila": [
                  {
                    "nazev": "Ohlas písní ruských",
                    "zanr": "ohlasová poezie (epická)"
                  },
                  {
                    "nazev": "Ohlas písní českých",
                    "zanr": "ohlasová poezie (lyrická)"
                  },
                  {
                    "nazev": "Růže stolistá",
                    "zanr": "lyrika"
                  }
                ]
              },
              {
                "jmeno": "Rukopis královédvorský a zelenohorský",
                "zivot": "„nalezeny“ 1817 a 1818",
                "popis": "Padělky údajně středověkých básní, za jejichž autory jsou považováni V. Hanka a J. Linda; pravost vyvrátili ve sporu z let 1886–1887 J. Gebauer a T. G. Masaryk.",
                "dila": [
                  {
                    "nazev": "Rukopis královédvorský",
                    "zanr": "soubor lyrických a epických básní"
                  },
                  {
                    "nazev": "Rukopis zelenohorský",
                    "zanr": "Libušin soud, Sněmy"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "3. fáze – vyvrcholení (romantismus a počátky realismu)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Václav Kliment Klicpera",
                "zivot": "1792–1859",
                "popis": "Dramatik a pedagog, zakladatel původní české veselohry.",
                "dila": [
                  {
                    "nazev": "Rohovín Čtverrohý",
                    "zanr": "parodie na rytířské drama"
                  },
                  {
                    "nazev": "Zlý jelen",
                    "zanr": "veselohra"
                  },
                  {
                    "nazev": "Divotvorný klobouk",
                    "zanr": "veselohra"
                  }
                ]
              },
              {
                "jmeno": "Josef Kajetán Tyl",
                "zivot": "1808–1856",
                "popis": "Dramatik, herec a novinář; zakladatel českého profesionálního divadla.",
                "dila": [
                  {
                    "nazev": "Fidlovačka aneb Žádný hněv a žádná rvačka",
                    "zanr": "fraška se zpěvy",
                    "poznamka": "zazněla zde poprvé píseň Kde domov můj (hudba F. Škroup)"
                  },
                  {
                    "nazev": "Strakonický dudák aneb Hody divých žen",
                    "zanr": "dramatická báchorka",
                    "poznamka": "dudák Švanda hledá štěstí ve světě, kouzelné dudy od matky – víly",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; romantická dramatická báchorka se zpěvy o třech jednáních (1847).",
                      "tema": "Láska k rodné zemi a domovu, varování před zaslepenou touhou po penězích a slávě, síla věrné lásky (Dorotka) a mateřské obětavosti (Rosava).",
                      "dej": "Chudý dudák Švanda se chce oženit s Dorotkou, ale její otec Trnka mu ji nedá bez jmění. Švanda se vydá do světa; jeho matka – lesní panna Rosava – mu očaruje dudy, aby jejich hudba každého okouzlila. Ve světě se Švanda dostane pod vliv podvodníka Vocílky, zpychne a zapomene na Dorotku, až se málem ožení s princeznou Zulikou. Dorotka s věrným Kalafunou ho však najdou a Rosava za cenu vlastního trestu zachrání syna před polednicemi. Švanda se vrací domů, poznává cenu vlasti a bere si Dorotku.",
                      "prostredky": "Prolínání reálného světa českého venkova a pohádkového světa víl a polednic, písňové vložky, lidový jazyk a humor (komické postavy Kalafuny a Vocílky), vlastenecké a mravní poselství."
                    }
                  },
                  {
                    "nazev": "Paličova dcera",
                    "zanr": "sociální drama"
                  },
                  {
                    "nazev": "Kutnohorští havíři",
                    "zanr": "historické drama"
                  }
                ]
              },
              {
                "jmeno": "Karel Hynek Mácha",
                "zivot": "1810–1836",
                "popis": "Vrcholný představitel českého romantismu; jeho dílo bylo současníky odmítnuto a doceněno až Májovci.",
                "dila": [
                  {
                    "nazev": "Máj",
                    "zanr": "lyricko-epická skladba",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; lyricko-epická básnická skladba (romantická poema), vydaná 1836 – 4 zpěvy a 2 intermezza.",
                      "tema": "Vztah člověka a smrti, nesmyslnost lidského osudu, láska a zrada; kontrast krásné jarní přírody a tragického lidského údělu; motivy vlasti, otcovraždy a pomíjivosti.",
                      "dej": "1. zpěv: Jarmila čeká na jezeře na milého Viléma a dozvídá se, že je ve vězení. 2. zpěv: Vilém, „strašný lesů pán“ (vůdce loupežníků), v kobce čeká na popravu, protože zabil svůdce Jarmily, o němž se dozvěděl, že byl jeho vlastním otcem, který ho jako dítě vyhnal z domu. 1. intermezzo: duchové oplakávají Vilémovu smrt. 3. zpěv: Vilém se loučí s přírodou a zemí a je popraven (lámán kolem); Jarmila se utopila. 2. intermezzo: loupežníci truchlí. 4. zpěv: Po sedmi letech přichází na místo poutník Hynek (autor) a smutně uvažuje o pomíjivosti mládí: „Hynku! – Viléme!! – Jarmilo!!!“",
                      "prostredky": "Jambický čtyřstopý verš, bohatá obraznost – kontrasty (život × smrt, světlo × tma, krása přírody × utrpení), oxymóra („bílé tmy“), personifikace, metafory, epiteta, anafory („Byl pozdní večer – první máj“), zvukomalba a aliterace, apostrofy, kompozice s rámcem a lyrickými intermezzy, autor vstupuje do díla."
                    }
                  },
                  {
                    "nazev": "Cikáni",
                    "zanr": "romantický román"
                  },
                  {
                    "nazev": "Márinka",
                    "zanr": "povídka",
                    "poznamka": "osud dívky ze sociálně slabého prostředí pražských předměstí"
                  },
                  {
                    "nazev": "Křivoklad",
                    "zanr": "historická povídka"
                  }
                ]
              },
              {
                "jmeno": "Karel Jaromír Erben",
                "zivot": "1811–1870",
                "popis": "Básník, historik a archivář, sběratel lidové slovesnosti (písně, pohádky, říkadla).",
                "dila": [
                  {
                    "nazev": "Kytice z pověstí národních",
                    "zanr": "sbírka balad",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; sbírka 13 lyricko-epických balad (1. vydání 1853, rozšířené 1861).",
                      "tema": "Vina a trest – porušení řádu (mravního či přírodního) je potrestáno nadpřirozenou silou; motivy vztahu matky a dítěte, viny, pokání, osudu, smrti a víry.",
                      "dej": "Balady: Kytice, Poklad, Svatební košile, Polednice, Zlatý kolovrat, Štědrý den, Holoubek, Záhořovo lože, Vodník, Vrba, Lilie, Dceřina kletba, Věštkyně. Např. ve Vodníkovi dívka neuposlechne matčina varování, jde k jezeru, propadne se do vodní říše a stane se vodníkovou ženou; když se po letech vrátí k matce a nechce se vrátit, vodník jí za trest zabije dítě. V Polednici matka v hněvu přivolá na zlobivé dítě polednici a dítě ve stresu z jejího příchodu zemře.",
                      "prostredky": "Zrcadlová (souměrná) kompozice – první a poslední báseň (Kytice – Věštkyně), druhá a předposlední atd. si odpovídají; dramatičnost, úsečné dialogy, gradace děje, zvukomalba, lidový jazyk inspirovaný lidovou slovesností, střídání veršových rytmů (trochej, jamb, daktyl), symboly, personifikace, tragický konec."
                    }
                  },
                  {
                    "nazev": "Prostonárodní české písně a říkadla",
                    "zanr": "sbírka lidové slovesnosti"
                  },
                  {
                    "nazev": "České pohádky",
                    "zanr": "pohádky",
                    "poznamka": "Dlouhý, Široký a Bystrozraký; Zlatovláska; Tři zlaté vlasy děda Vševěda"
                  }
                ]
              },
              {
                "jmeno": "Božena Němcová",
                "zivot": "1820–1862",
                "popis": "Zakladatelka moderní české prózy, sběratelka pohádek; prožila těžký život v chudobě a policejním dohledu.",
                "dila": [
                  {
                    "nazev": "Babička",
                    "zanr": "próza – obrazy venkovského života"
                  },
                  {
                    "nazev": "Divá Bára",
                    "zanr": "povídka",
                    "poznamka": "nespoutaná dívka bojující s předsudky vesnice",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; povídka z venkovského prostředí (1856).",
                      "tema": "Střet svobodomyslného, přirozeného člověka s vesnickými předsudky a pověrami; téma přátelství, odvahy a ženské nezávislosti.",
                      "dej": "Bára, dcera obecního pastýře Jakuba, je urostlá, divoká a nebojácná dívka, o níž pověrčiví vesničané tvrdí, že ji matce podstrčila polednice. Její jedinou blízkou přítelkyní je jemná farářova neteř Eliška. Když se má Eliška proti své vůli provdat za namyšleného správce Slámu, Bára se v noci převleče za strašidlo a správce v lese vystraší, takže ze zásnub sejde. Za trest musí Bára strávit noc v kostnici, odkud ji ale vysvobodí statečný myslivec, který ji miluje a vezme si ji za ženu.",
                      "prostredky": "Er-forma, kontrast dvou ženských postav (silná, samostatná Bára × něžná Eliška), realistické vykreslení vesnických zvyků a pověr spojené s romantickou idealizací hlavní hrdinky, lidová mluva."
                    }
                  },
                  {
                    "nazev": "V zámku a v podzámčí",
                    "zanr": "povídka",
                    "poznamka": "kontrast chudoby a bohatství"
                  },
                  {
                    "nazev": "Národní báchorky a pověsti",
                    "zanr": "pohádky"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r2-romantismus",
        "nazev": "Světový romantismus",
        "obdobi": "konec 18. stol. – 1. polovina 19. stol.",
        "znaky": [
          "Reakce na zklamání z výsledků Velké francouzské revoluce a na racionalismus osvícenství; důraz na cit, fantazii a individualitu.",
          "Romantický hrdina je výjimečný, osamělý vyděděnec a rebel, který se nesmiřuje se společností (byronský hrdina).",
          "Rozpor mezi ideálem a skutečností (romantický „světobol“), útěk do exotiky, přírody, minulosti (středověk) či snu.",
          "Zájem o lidovou slovesnost, národní historii a folklor (sběr pohádek, pověstí a písní), boj za národní svobodu.",
          "Oblíbené žánry: lyricko-epická poema, balada, historický román, gotický (hororový) román, povídka s tajemstvím.",
          "Kontrasty, tajemno, hrůza a bohatá obraznost; vznikají první detektivky (Poe) a vědecko-fantastické prvky (Frankenstein)."
        ],
        "skupiny": [
          {
            "nazev": "Anglický romantismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Walter Scott",
                "zivot": "1771–1832",
                "popis": "Skotský spisovatel, zakladatel historického románu.",
                "dila": [
                  {
                    "nazev": "Ivanhoe",
                    "zanr": "historický román",
                    "poznamka": "Anglie 12. stol., spory Sasů a Normanů, Richard Lví srdce"
                  }
                ]
              },
              {
                "jmeno": "George Gordon Byron",
                "zivot": "1788–1824",
                "popis": "Anglický básník a rebel, zemřel při podpoře řeckého boje za nezávislost; jeho jméno dalo název byronismu.",
                "dila": [
                  {
                    "nazev": "Childe Haroldova pouť",
                    "zanr": "lyricko-epická poema",
                    "poznamka": "znuděný mladý šlechtic putuje Evropou"
                  },
                  {
                    "nazev": "Don Juan",
                    "zanr": "satirická poema"
                  },
                  {
                    "nazev": "Džaur",
                    "zanr": "poema"
                  }
                ]
              },
              {
                "jmeno": "Percy Bysshe Shelley",
                "zivot": "1792–1822",
                "popis": "Anglický básník revolučních ideálů, utonul v Itálii.",
                "dila": [
                  {
                    "nazev": "Odpoutaný Prométheus",
                    "zanr": "lyrické drama"
                  },
                  {
                    "nazev": "Óda na západní vítr",
                    "zanr": "óda"
                  }
                ]
              },
              {
                "jmeno": "Mary Shelleyová",
                "zivot": "1797–1851",
                "popis": "Manželka P. B. Shelleyho, autorka gotického románu, který je považován za první sci-fi.",
                "dila": [
                  {
                    "nazev": "Frankenstein aneb Moderní Prométheus",
                    "zanr": "gotický (hororový) román",
                    "poznamka": "vědec Viktor Frankenstein oživí bytost složenou z mrtvých těl"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Francouzský a německý romantismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Bratři Grimmové",
                "zivot": "Jacob 1785–1863, Wilhelm 1786–1859",
                "popis": "Němečtí jazykovědci a sběratelé lidových pohádek.",
                "dila": [
                  {
                    "nazev": "Dětské a domácí pohádky",
                    "zanr": "sbírka pohádek",
                    "poznamka": "Sněhurka, Popelka, Šípková Růženka, Perníková chaloupka"
                  }
                ]
              },
              {
                "jmeno": "Victor Hugo",
                "zivot": "1802–1885",
                "popis": "Vůdčí osobnost francouzského romantismu, básník, dramatik a prozaik, odpůrce Napoleona III.",
                "dila": [
                  {
                    "nazev": "Chrám Matky Boží v Paříži",
                    "zanr": "historický román"
                  },
                  {
                    "nazev": "Ubožáci (Bídníci)",
                    "zanr": "sociální román",
                    "poznamka": "trestanec Jean Valjean, inspektor Javert, Cosetta",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "M. Majerová"
                    },
                    "detail": {
                      "druh": "Epika; romantický sociální a historický román (1862).",
                      "tema": "Sociální nespravedlnost, lidské utrpení, síla milosrdenství a mravní proměny; střet práva (inspektor Javert) s lidskostí a svědomím (Jean Valjean).",
                      "dej": "Jean Valjean stráví 19 let na galejích za krádež chleba a útěky. Po propuštění ho promění laskavost biskupa Myriela. Pod změněným jménem se stane úspěšným podnikatelem a starostou, ale vytrvale ho pronásleduje neúprosný policista Javert. Valjean se ujme malé Cosetty, dcery zemřelé Fantine, a obětavě ji vychová. Za pařížského povstání roku 1832 zachrání život jejímu milému Mariovi i samotnému Javertovi, který rozpor ve svém svědomí řeší sebevraždou. Valjean umírá klidně a usmířen.",
                      "prostredky": "Romantický kontrast a vypjaté emoce, monumentální rozsah s historickými a filozofickými odbočkami (bitva u Waterloo, pařížské stoky), er-forma, silně idealizované i temné postavy."
                    }
                  },
                  {
                    "nazev": "Cromwell",
                    "zanr": "drama",
                    "poznamka": "předmluva je manifestem romantismu"
                  }
                ]
              },
              {
                "jmeno": "Hans Christian Andersen",
                "zivot": "1805–1875",
                "popis": "Dánský autor umělých (autorských) pohádek.",
                "dila": [
                  {
                    "nazev": "Pohádky",
                    "zanr": "autorské pohádky",
                    "poznamka": "Malá mořská víla, Ošklivé káčátko, Sněhová královna"
                  }
                ]
              },
              {
                "jmeno": "Edmond Rostand",
                "zivot": "1868–1918",
                "popis": "Francouzský novoromantický dramatik a básník, proslulý veršovaným hrdinským dramatem.",
                "dila": [
                  {
                    "nazev": "Cyrano z Bergeracu",
                    "zanr": "veršovaná hrdinská komedie (drama)",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "J. Vrchlický"
                    },
                    "detail": {
                      "druh": "Drama; novoromantická veršovaná hrdinská komedie o pěti jednáních (1897).",
                      "tema": "Vnitřní krása, čest, duchaplnost a obětavá nenaplněná láska; kontrast mezi vzhledem a duší, odpor k pokrytectví a podlézavosti.",
                      "dej": "Gaskoňský šermíř a básník Cyrano má neobyčejný duch, odvahu i výřečnost, ale trápí ho obrovský nos, kvůli němuž se neodvažuje vyznat lásku své sestřenici Roxaně. Ta se zamiluje do pohledného, avšak neobratného kadeta Kristiána. Cyrano mu z lásky k Roxaně píše vášnivé dopisy a pod balkonem mu našeptává verše. Kristián padne ve válce a Cyrano si tajemství nechá pro sebe. Teprve po čtrnácti letech, když smrtelně raněný Cyrano zpaměti „čte“ Kristiánův poslední dopis za tmy, Roxana pochopí, koho celou dobu milovala.",
                      "prostredky": "Veršovaný jazyk (alexandrín), vtipné slovní hříčky, slavná tiráda o nose, kontrast komiky a tragiky, romantické hrdinství, historické kulisy Francie 17. století."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Ruský a americký romantismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Alexandr Sergejevič Puškin",
                "zivot": "1799–1837",
                "popis": "Zakladatel moderní ruské literatury, zemřel v souboji.",
                "dila": [
                  {
                    "nazev": "Evžen Oněgin",
                    "zanr": "román ve verších",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "poezie",
                      "preklad": "O. Mašková"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; román ve verších o osmi kapitolách (1833).",
                      "tema": "Nenaplněná láska a typ „zbytečného člověka“ – znuděného šlechtice, který nenachází smysl života; kritika ruské šlechtické společnosti.",
                      "dej": "Petrohradský dandy Evžen Oněgin zdědí venkovské sídlo a spřátelí se s mladým básníkem Lenským, zasnoubeným s Olgou Larinovou. Do Oněgina se zamiluje Olžina sestra Taťána a vyzná se mu v dopise, on ji však chladně odmítne. Na plese ze vzdoru dvoří Olze, Lenskij ho vyzve na souboj a Oněgin ho zabije. Odjede na cesty. Po letech potká Taťánu jako vznešenou manželku generála a zamiluje se do ní; ona ho stále miluje, ale zůstane věrná manželovi.",
                      "prostredky": "Oněginská strofa (14 veršů jambického čtyřstopého verše), digrese (odbočky) vypravěče, ironie, lyrické pasáže, kontrast postav (Oněgin × Lenskij, Taťána × Olga), zrcadlová kompozice (dopis a odmítnutí se opakují s obrácenými rolemi), otevřený konec."
                    }
                  },
                  {
                    "nazev": "Kapitánská dcerka",
                    "zanr": "historická novela",
                    "poznamka": "Pugačovovo povstání"
                  },
                  {
                    "nazev": "Boris Godunov",
                    "zanr": "historické drama"
                  },
                  {
                    "nazev": "Piková dáma",
                    "zanr": "romantická povídka (novela)",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "B. Mathesius"
                    },
                    "detail": {
                      "druh": "Epika; romantická psychologická novela / povídka s fantastickými prvky (1834).",
                      "tema": "Posedlost penězi, hazardem a rychlým zbohatnutím; morální pád člověka, osud a vina.",
                      "dej": "Ctižádostivý a spořivý ženijní důstojník Heřman se doslechne, že stará hraběnka zná tajemství tří zaručeně výherních karet. Aby se dostal do jejího domu, předstírá lásku k její schovance Lize. V noci se vplíží k hraběnce a pod hrozbou pistole po ní žádá tajemství; hraběnka hrůzou zemře. V noci se mu zjeví její duch a prozradí karty – trojku, sedmičku a eso – pod podmínkou, že si vezme Lizu. Heřman dvakrát vyhraje, ale třetí večer místo esa vytáhne pikovou dámu, která se mu vysměje podobou staré hraběnky. Heřman zešílí a skončí v blázinci.",
                      "prostredky": "Er-forma, strohý a napínavý styl, prolínání realistického obrazu petrohradské společnosti s tajemnými prvky, dramatická pointa, psychologická kresba posedlosti."
                    }
                  }
                ]
              },
              {
                "jmeno": "Michail Jurjevič Lermontov",
                "zivot": "1814–1841",
                "popis": "Ruský básník a prozaik, Puškinův následovník, rovněž zemřel v souboji.",
                "dila": [
                  {
                    "nazev": "Hrdina naší doby",
                    "zanr": "psychologický román (cyklus novel)",
                    "poznamka": "důstojník Pečorin jako další „zbytečný člověk“"
                  },
                  {
                    "nazev": "Démon",
                    "zanr": "poema"
                  }
                ]
              },
              {
                "jmeno": "Edgar Allan Poe",
                "zivot": "1809–1849",
                "popis": "Americký básník a prozaik, zakladatel detektivky a hororové povídky.",
                "dila": [
                  {
                    "nazev": "Havran",
                    "zanr": "lyricko-epická báseň",
                    "poznamka": "refrén „Nikdy víc“",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "poezie",
                      "preklad": "V. Nezval"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; romantická lyricko-epická báseň / balada (1845).",
                      "tema": "Hluboký žal ze ztráty milované ženy (Lenory), beznaděj, samota, temná melancholie a postupné podléhání šílenství.",
                      "dej": "Za ponuré prosincové půlnoci sedí zarmoucený vypravěč ve své pracovně a snaží se v knihách zapomenout na mrtvou Lenoru. Ozve se zaklepání a oknem vletí černý havran, který usedne na bustu Pallas Athény. Muž se ho ptá na svůj osud i na to, zda se s Lenorou ještě někdy setká, ale havran na vše odpovídá jediným slovem: „Nikdy víc“ (Nevermore). Havran neodlétá a stává se věčným symbolem marného žalu.",
                      "prostredky": "Pravidelný trochejský rytmus, vnitřní rýmy, aliterace, zvukomalba a hypnotický refrén „Nikdy víc“, temná noční symbolika, postupná gradace zoufalství (autor postup popsal v eseji Filozofie básnické skladby)."
                    }
                  },
                  {
                    "nazev": "Jáma a kyvadlo a jiné povídky",
                    "zanr": "hororová povídka",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Schwarz"
                    },
                    "detail": {
                      "druh": "Epika; soubor romantických hororových a detektivních povídek (titulní povídka Jáma a kyvadlo, 1842; dále např. Černý kocour, Zánik domu Usherů, Vraždy v ulici Morgue).",
                      "tema": "Strach, úzkost, šílenství, smrt, mučení a hraniční psychické stavy člověka; v detektivních povídkách síla logického uvažování.",
                      "dej": "V titulní povídce je bezejmenný vypravěč odsouzen španělskou inkvizicí a uvržen do temné kobky v Toledu. Při ohledávání vězení jen těsně nespadne do hluboké jámy uprostřed cely. Poté je připoután k lavici pod pomalu se spouštějícím ostrým kyvadlem. Zachrání se tím, že potře pouta masem a nechá je přehryzat krysami. Vzápětí se rozžhavené stěny cely začnou stahovat k jámě, ale na poslední chvíli ho zachrání příchod francouzské armády.",
                      "prostredky": "Ich-forma, sugestivní popis smyslových vjemů a stupňované psychické hrůzy (gradace), temná gotická atmosféra, detailní analýza vědomí, nečekané zvraty."
                    }
                  },
                  {
                    "nazev": "Zánik domu Usherů",
                    "zanr": "hororová povídka"
                  },
                  {
                    "nazev": "Vraždy v ulici Morgue",
                    "zanr": "detektivní povídka",
                    "poznamka": "detektiv Auguste Dupin"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r2-realismus",
        "nazev": "Světový realismus a naturalismus",
        "obdobi": "2. polovina 19. stol.",
        "znaky": [
          "Realismus usiluje o pravdivé, objektivní zobrazení skutečnosti a společnosti; inspiruje se rozvojem přírodních věd a pozitivismem.",
          "Kritický realismus odhaluje nedostatky společnosti – sociální nerovnost, pokrytectví, moc peněz; autor stojí v pozadí (objektivní vypravěč).",
          "Typizace – postavy zastupují určitou společenskou vrstvu či lidský typ; důležitá je psychologie postav a vliv prostředí.",
          "Převládá próza, zejména román (společenský, psychologický, historický) a povídka; v dramatu realistická činohra.",
          "Naturalismus (É. Zola) zobrazuje člověka jako biologickou bytost určenou dědičností a prostředím, ukazuje i ošklivé a drsné stránky života.",
          "Jazyk je střízlivý, blízký běžné řeči, s podrobnými popisy prostředí a psychologickou analýzou postav."
        ],
        "skupiny": [
          {
            "nazev": "Francouzský realismus a naturalismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Stendhal",
                "zivot": "1783–1842",
                "popis": "Vlastním jménem Henri Beyle, průkopník psychologického realistického románu.",
                "dila": [
                  {
                    "nazev": "Červený a černý",
                    "zanr": "psychologický román",
                    "poznamka": "ctižádostivý Julien Sorel"
                  }
                ]
              },
              {
                "jmeno": "Honoré de Balzac",
                "zivot": "1799–1850",
                "popis": "Zakladatel kritického realismu; v rozsáhlém cyklu zachytil francouzskou společnost ovládanou penězi.",
                "dila": [
                  {
                    "nazev": "Lidská komedie",
                    "zanr": "cyklus asi 90 románů a povídek"
                  },
                  {
                    "nazev": "Otec Goriot",
                    "zanr": "román",
                    "poznamka": "otec obětuje vše nevděčným dcerám",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "B. Zimová"
                    },
                    "detail": {
                      "druh": "Epika; realistický společenský román (1835), součást cyklu Lidská komedie.",
                      "tema": "Slepá otcovská láska a nevděk dcer, všemocnost peněz v pařížské společnosti a morální proměna mladého kariéristy.",
                      "dej": "V chudém pařížském penzionu paní Vauquerové žije bývalý bohatý těstovinář Goriot, chudý student práv Evžen de Rastignac a záhadný trestanec Vautrin. Goriot rozdal celé jmění svým dvěma dcerám Anastázii a Delfíně, které se provdaly do vyšší společnosti a za otce se stydí. Zatímco Rastignac proniká do pařížských salonů a ztrácí ideály, Goriot v bídě umírá a na jeho pohřeb přijde jen Rastignac. Ten pak z kopce vyzve Paříž: „Teď na nás dva!“",
                      "prostredky": "Er-forma, vševědoucí vypravěč, podrobný realistický popis prostředí (penzion charakterizuje své obyvatele), typizace postav, kontrast chudoby penzionu a lesku salonů, prolínání tří dějových linií."
                    }
                  },
                  {
                    "nazev": "Evženie Grandetová",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Gustave Flaubert",
                "zivot": "1821–1880",
                "popis": "Mistr objektivního stylu a dokonalé formy, kritik maloměšťáctví.",
                "dila": [
                  {
                    "nazev": "Paní Bovaryová",
                    "zanr": "psychologický román",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "M. Jirda"
                    },
                    "detail": {
                      "druh": "Epika; realistický psychologický román (1857).",
                      "tema": "Rozpor mezi romantickými představami a nudnou maloměstskou skutečností; motivy nevěry, iluzí, dluhů a citové prázdnoty.",
                      "dej": "Emma, vychovaná v klášteře na sentimentálních románech, se provdá za venkovského lékaře Charlese Bovaryho. Manželství s dobráckým, ale nudným mužem ji nenaplňuje. Hledá vášeň v milostných poměrech s bohatým statkářem Rodolphem a s písařem Léonem, kteří ji však opustí. Kvůli přepychu se zadluží u lichváře Lheureuxe. Když hrozí exekuce a nikdo jí nepomůže, otráví se arzenikem. Charles brzy umírá zlomený žalem.",
                      "prostredky": "Objektivní, neosobní vypravěč (autor nehodnotí), polopřímá řeč, detailní popisy prostředí, ironie, psychologická kresba postav, kontrast snů a reality; z díla vznikl pojem bovarysmus."
                    }
                  },
                  {
                    "nazev": "Citová výchova",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Émile Zola",
                "zivot": "1840–1902",
                "popis": "Teoretik a hlavní představitel naturalismu; zasáhl do Dreyfusovy aféry otevřeným dopisem Žaluji!",
                "dila": [
                  {
                    "nazev": "Zabiják",
                    "zanr": "naturalistický román",
                    "poznamka": "úpadek pradleny Gervaisy v důsledku alkoholismu",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "L. Kárl"
                    },
                    "detail": {
                      "druh": "Epika; naturalistický sociální román (1877), součást dvacetidílného cyklu Rougon-Macquartové.",
                      "tema": "Zničující vliv chudoby, prostředí a alkoholismu na lidský život; determinismus dědičnosti a sociální bezvýchodnost pařížské dělnické čtvrti.",
                      "dej": "Pracovitá pradlena Gervaise přijíždí do Paříže s milencem Lantierem, který ji brzy opustí. Vdá se za poctivého klempíře Coupeaua a díky píli si otevře vlastní prádelnu. Zlom nastane, když Coupeau spadne ze střechy, ztratí chuť k práci a začne propadat alkoholu v hospodě U Zabijáka. K tomu se vrátí příživnický Lantier. Gervaise postupně ztrácí morální sílu, zadluží se, sama začne pít, přijde o prádelnu a umírá v naprosté bídě pod schody. Coupeau zemře v blázinci na delirium tremens.",
                      "prostredky": "Naturalistická objektivita a detailní, až drsné popisy bídy, alkoholismu a rozkladu, hovorový jazyk a argot pařížské chudiny, symbolika destilačního přístroje v hospodě, neúprosná sestupná kompozice."
                    }
                  },
                  {
                    "nazev": "Nana",
                    "zanr": "naturalistický román",
                    "poznamka": "kurtizána v Paříži Druhého císařství"
                  },
                  {
                    "nazev": "Germinal",
                    "zanr": "sociální román",
                    "poznamka": "stávka horníků"
                  }
                ]
              },
              {
                "jmeno": "Guy de Maupassant",
                "zivot": "1850–1893",
                "popis": "Mistr novely a povídky s ostrou pointou, Flaubertův žák.",
                "dila": [
                  {
                    "nazev": "Kulička",
                    "zanr": "novela",
                    "poznamka": "pokrytectví měšťanů vůči prostitutce za prusko-francouzské války",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "M. Drápal"
                    },
                    "detail": {
                      "druh": "Epika; realistická povídka / novela (1880).",
                      "tema": "Odhalení pokrytectví, sobectví a falešné morálky „ctihodných“ měšťanů ve srovnání se šlechetností opovrhované prostitutky.",
                      "dej": "Za prusko-francouzské války cestuje v dostavníku z okupovaného Rouenu skupina měšťanů, šlechticů, jeptišek a prostitutka Alžběta Roussetová zvaná Kulička. Zpočátku jí všichni opovrhují, ale když vyhladoví, ochotně přijmou její bohaté zásoby jídla. V zájezdním hostinci zadrží vůz pruský důstojník, který požaduje, aby se mu Kulička oddala. Ta z vlastenectví odmítá, ale ostatní cestující ji pokrytecky přemluví, aby se obětovala pro společné dobro. Když druhý den pokračují v cestě, znovu jí všichni opovrhují a nikdo jí nenabídne ani sousto.",
                      "prostredky": "Objektivní er-forma, ostrá ironie a satira, kontrast chování postav před obětí a po ní, realistická psychologie a typizace společenských vrstev, silná pointa."
                    }
                  },
                  {
                    "nazev": "Miláček",
                    "zanr": "román",
                    "poznamka": "bezohledný kariérista Georges Duroy"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Anglický a americký realismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Charles Dickens",
                "zivot": "1812–1870",
                "popis": "Anglický spisovatel, kritik sociální bídy viktoriánské Anglie s humorem a sentimentem.",
                "dila": [
                  {
                    "nazev": "Oliver Twist",
                    "zanr": "sociální román",
                    "poznamka": "osud sirotka v chudobinci a mezi zloději",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "E. Tilsch"
                    },
                    "detail": {
                      "druh": "Epika; kritickorealistický sociální román (1838).",
                      "tema": "Kritika sociální bídy, nelidských poměrů v anglických chudobincích a dětské kriminality ve viktoriánském Londýně; vítězství dobrého srdce nad zlem.",
                      "dej": "Sirotek Oliver Twist vyrůstá v drsném chudobinci, odkud uteče do Londýna. Zde se dostane do bandy dětských kapsářů vedené starým Faginem a surovým Billem Sikesem. Přes nucené krádeže si Oliver uchová poctivost. Ujme se ho laskavý pan Brownlow, ale zločinci Olivera unesou, protože jeho nevlastní bratr Monks ho chce připravit o dědictví. Prostitutka Nancy se pokusí Oliverovi pomoci, za což ji Sikes zabije. Zločinci jsou dopadeni, vyjde najevo Oliverův původ a pan Brownlow ho adoptuje.",
                      "prostredky": "Er-forma, černobílé rozdělení postav (dobro × zlo), humor i sentiment, detailní popis londýnského podsvětí, napínavá zápletka s tajemstvím původu, šťastný konec."
                    }
                  },
                  {
                    "nazev": "Kronika Pickwickova klubu",
                    "zanr": "humoristický román"
                  },
                  {
                    "nazev": "David Copperfield",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Vánoční koleda",
                    "zanr": "novela"
                  }
                ]
              },
              {
                "jmeno": "Charlotte Brontëová",
                "zivot": "1816–1855",
                "popis": "Nejstarší ze sester Brontëových, autorka románů o silných a nezávislých ženách.",
                "dila": [
                  {
                    "nazev": "Jana Eyrová",
                    "zanr": "román",
                    "poznamka": "sirotek a vychovatelka, láska k panu Rochesterovi"
                  }
                ]
              },
              {
                "jmeno": "Emily Brontëová",
                "zivot": "1818–1848",
                "popis": "Básnířka a prozaička, autorka jediného, dnes slavného románu o vášnivé a ničivé lásce.",
                "dila": [
                  {
                    "nazev": "Na Větrné hůrce",
                    "zanr": "román",
                    "poznamka": "Heathcliff a Catherine"
                  }
                ]
              },
              {
                "jmeno": "Mark Twain",
                "zivot": "1835–1910",
                "popis": "Vlastním jménem Samuel Langhorne Clemens, americký humorista a satirik.",
                "dila": [
                  {
                    "nazev": "Dobrodružství Toma Sawyera",
                    "zanr": "dobrodružný román pro mládež"
                  },
                  {
                    "nazev": "Dobrodružství Huckleberryho Finna",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Princ a chuďas",
                    "zanr": "román"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Ruský realismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Nikolaj Vasiljevič Gogol",
                "zivot": "1809–1852",
                "popis": "Zakladatel ruského kritického realismu, satirik ruské byrokracie.",
                "dila": [
                  {
                    "nazev": "Revizor",
                    "zanr": "satirická komedie",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "B. Mathesius"
                    },
                    "detail": {
                      "druh": "Drama; satirická komedie o pěti dějstvích (1836).",
                      "tema": "Zesměšnění korupce, úplatkářství, hlouposti a strachu carských úředníků; motivy záměny, lži a pokrytectví.",
                      "dej": "Hejtman zapadlého ruského městečka se dozví, že má incognito přijet revizor z Petrohradu. Úředníci v panice usoudí, že revizorem je mladý, bezvýznamný a zadlužený úředníček Chlestakov ubytovaný v hostinci. Ten záměnu rychle pochopí a využije – nechá se hostit, půjčuje si (bere úplatky) a dvoří se hejtmanově ženě i dceři, s níž se dokonce zasnoubí. Pak včas odjede. Z dopisu se úředníci dozvědí pravdu, v tu chvíli četník ohlásí příjezd skutečného revizora.",
                      "prostredky": "Komika situační (záměna) i charakterová, satira, ironie, groteska, mluvící jména, typizované postavy, hejtmanova věta do publika „Čemu se smějete? Sami sobě se smějete!“, závěrečná němá scéna."
                    }
                  },
                  {
                    "nazev": "Mrtvé duše",
                    "zanr": "satirický román",
                    "poznamka": "Čičikov skupuje zemřelé nevolníky"
                  },
                  {
                    "nazev": "Plášť",
                    "zanr": "povídka"
                  }
                ]
              },
              {
                "jmeno": "Fjodor Michajlovič Dostojevskij",
                "zivot": "1821–1881",
                "popis": "Mistr psychologického románu; za účast v revolučním kroužku odsouzen k smrti, omilostněn a poslán na Sibiř.",
                "dila": [
                  {
                    "nazev": "Zločin a trest",
                    "zanr": "psychologický román",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Hulák"
                    },
                    "detail": {
                      "druh": "Epika; psychologický román (1866).",
                      "tema": "Morální odpovědnost člověka, vina a trest, utrpení a vykoupení; teorie o výjimečných lidech, kteří smějí překročit zákon; motivy chudoby, svědomí a víry.",
                      "dej": "Chudý petrohradský student Rodion Raskolnikov uvěří teorii, že výjimečný člověk smí pro vyšší cíl překročit morální zákony. Zabije sekerou starou lichvářku Aljonu Ivanovnu a nečekaně i její sestru Lizavetu. Po činu trpí horečkami a výčitkami svědomí. Vyšetřovatel Porfirij Petrovič ho psychologicky dostává do úzkých. Raskolnikov se svěří Soně Marmeladovové, která se z bídy živí prostitucí, a ta ho přiměje k přiznání. Je odsouzen na osm let na Sibiř; Soňa jde s ním a díky její lásce a víře začíná jeho mravní obroda.",
                      "prostredky": "Er-forma s důrazem na vnitřní svět postavy, vnitřní monology, sny a horečné vize, polyfonie (střet různých názorů postav), dramatické dialogy, kontrast postav (Raskolnikov × Soňa), detailní popisy chudého Petrohradu, děj soustředěn do krátkého času."
                    }
                  },
                  {
                    "nazev": "Bratři Karamazovi",
                    "zanr": "filozofický román"
                  },
                  {
                    "nazev": "Idiot",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Lev Nikolajevič Tolstoj",
                "zivot": "1828–1910",
                "popis": "Ruský spisovatel a myslitel, hlásal mravní sebezdokonalování a odpor proti násilí.",
                "dila": [
                  {
                    "nazev": "Vojna a mír",
                    "zanr": "historický román (epopej)",
                    "poznamka": "Rusko v době napoleonských válek"
                  },
                  {
                    "nazev": "Anna Kareninová",
                    "zanr": "psychologický román",
                    "poznamka": "nevěra a tragický osud ženy ve společnosti",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "V. Očadlíková"
                    },
                    "detail": {
                      "druh": "Epika; realistický psychologický a společenský román (1877).",
                      "tema": "Vášnivá zakázaná láska a pokrytectví vyšší ruské společnosti; kontrast nešťastné vášně a klidného rodinného štěstí; hledání smyslu života.",
                      "dej": "Vdaná petrohradská dáma Anna Kareninová se bezhlavě zamiluje do mladého důstojníka Alexeje Vronského. Opustí chladného a uhlazeného manžela Karenina i milovaného synka Serjožu a žije s Vronským. Vyšší společnost ji však zavrhne, Anna postupně propadá žárlivosti, pocitu viny a zoufalství, až svůj život ukončí skokem pod vlak. Paralelní dějovou linii tvoří příběh statkáře Konstantina Levina a Kitty, kteří nacházejí naplnění v prostém rodinném životě a práci na venkově.",
                      "prostredky": "Paralelní kompozice (kontrast dvou párů – Anna a Vronskij × Levin a Kitty), hluboká psychologická analýza a vnitřní monology, er-forma, symbolika vlaku a železnice, slavná úvodní věta o šťastných a nešťastných rodinách."
                    }
                  },
                  {
                    "nazev": "Kreutzerova sonáta",
                    "zanr": "novela"
                  }
                ]
              },
              {
                "jmeno": "Anton Pavlovič Čechov",
                "zivot": "1860–1904",
                "popis": "Lékař, mistr krátké povídky a tvůrce moderního dramatu nálad.",
                "dila": [
                  {
                    "nazev": "Višňový sad",
                    "zanr": "drama (komedie)",
                    "poznamka": "úpadek šlechtické rodiny, prodej sadu"
                  },
                  {
                    "nazev": "Racek",
                    "zanr": "drama"
                  },
                  {
                    "nazev": "Tři sestry",
                    "zanr": "drama"
                  },
                  {
                    "nazev": "Chameleon",
                    "zanr": "humoristická povídka"
                  }
                ]
              },
              {
                "jmeno": "Henryk Sienkiewicz",
                "zivot": "1846–1916",
                "popis": "Polský spisovatel, autor velkých historických románů a nositel Nobelovy ceny za literaturu (1905).",
                "dila": [
                  {
                    "nazev": "Quo vadis",
                    "zanr": "historický román",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "E. Sojka"
                    },
                    "detail": {
                      "druh": "Epika; historický román (1896), za nějž a další díla získal autor Nobelovu cenu.",
                      "tema": "Střet upadajícího pohanského Říma za císaře Nerona s nastupujícím křesťanstvím; proměna člověka skrze lásku a víru.",
                      "dej": "Mladý římský patricij Marcus Vinicius se zamiluje do křesťanky Lygie. Zpočátku ji chce získat silou s pomocí svého strýce, vytříbeného estéta Petronia, ale pod vlivem Lygie a apoštola Petra postupně přijímá křesťanství. Když šílený císař Nero nechá zapálit Řím a svede vinu na křesťany, Lygie je zatčena a předhozena v aréně rozlícenému turovi. Zachrání ji její věrný obr Ursus a lid si vynutí její milost. Apoštol Petr se při útěku z Říma setká s vidinou Krista (otázka „Quo vadis, Domine?“ – Kam kráčíš, Pane?) a vrací se k mučednické smrti. Petronius volí důstojnou sebevraždu.",
                      "prostredky": "Er-forma, barvité a historicky věrné popisy antického Říma, kontrast zhýralosti císařského dvora a prostoty křesťanů, dramatický děj, spojení fiktivních a historických postav."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Severský realismus",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Henrik Ibsen",
                "zivot": "1828–1906",
                "popis": "Norský dramatik, tvůrce realistického společenského dramatu.",
                "dila": [
                  {
                    "nazev": "Nora (Domeček pro panenky)",
                    "zanr": "drama",
                    "poznamka": "žena opouští manžela, aby našla sama sebe"
                  },
                  {
                    "nazev": "Peer Gynt",
                    "zanr": "dramatická báseň"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r2-cesky-realismus-19",
        "nazev": "Český realismus a generace 2. poloviny 19. století",
        "obdobi": "2. polovina 19. stol.",
        "znaky": [
          "Počátky českého realismu představuje satira a novinářství K. H. Borovského v době Bachova absolutismu.",
          "Májovci (50.–60. léta, almanach Máj 1858) se hlásili k odkazu K. H. Máchy, usilovali o světovost a zobrazení současného života (Neruda, Hálek, Světlá, Arbes).",
          "Ruchovci (škola národní – S. Čech) zdůrazňovali vlastenectví, historii a venkov; Lumírovci (škola kosmopolitní – Vrchlický, Zeyer, Sládek) překládali světovou literaturu a pěstovali dokonalou básnickou formu.",
          "Český kritický realismus 80. a 90. let pravdivě zobrazuje venkov, regiony i národní historii (Jirásek, Winter, Rais, Nováková).",
          "Realistické venkovské drama (Stroupežnický, Preissová, bratři Mrštíkové) se stalo pevnou součástí repertoáru Národního divadla."
        ],
        "skupiny": [
          {
            "nazev": "Počátky českého realismu",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Karel Havlíček Borovský",
                "zivot": "1821–1856",
                "popis": "Novinář, politik a satirik, zakladatel české žurnalistiky; za kritiku Bachova absolutismu internován v Brixenu (Tyrolsko).",
                "dila": [
                  {
                    "nazev": "Král Lávra",
                    "zanr": "satirická báseň (alegorie)",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; satirická veršovaná skladba (alegorie na monarchii), napsána 1854, vydána 1870.",
                      "tema": "Satira na absolutistickou moc, která skrývá své nedostatky, a na policejní cenzuru; motivy pravdy, strachu a tajemství.",
                      "dej": "Irský král Lávra si dává jednou ročně stříhat vlasy a každý holič je pak popraven. Tajemstvím je, že král má oslí uši. Los padne na mladého holiče Kukulína, kterého král ušetří na prosby jeho matky pod podmínkou mlčení. Kukulín však tajemství neunese, poradí mu, aby je pošeptal do vrby. Z vrbového dřeva si muzikant Červíček udělá basu a na královské slavnosti basa místo hry zpívá: „Král Lávra má dlouhé uši, král je ušatec!“ Král své uši ukáže a lid ho přijme i s nimi; holič se stane dvorním holičem.",
                      "prostredky": "Alegorie (oslí uši = nedostatky moci), ironie a satira, humor, prvky pohádky a pověsti, jednoduchý trochejský verš, hovorový jazyk, pointa, inspirace irskou pověstí."
                    }
                  },
                  {
                    "nazev": "Tyrolské elegie",
                    "zanr": "satirická báseň",
                    "poznamka": "odvoz do Brixenu, apostrofa k Měsíci"
                  },
                  {
                    "nazev": "Křest svatého Vladimíra",
                    "zanr": "satirická skladba (nedokončená)",
                    "poznamka": "satira na carskou moc a církev",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; nedokončená satirická veršovaná skladba o deseti zpěvech (psána 1848–1854, vydána posmrtně 1876).",
                      "tema": "Ostrá satira na absolutistickou moc, církev, policejní stát a úřednickou poslušnost, maskovaná historickým námětem z ruských dějin.",
                      "dej": "Kyjevský car Vladimír poručí slovanskému bohu Perunovi, aby mu k svátku zahřměl. Perun odmítne, a tak ho car nechá zatknout, soudit vojenským soudem a utopit v Dněpru. Země však bez boha nefunguje – ubývá výběr daní a roste nespokojenost. Car proto vypíše konkurs na nového boha; do Kyjeva se sjíždějí zástupci různých církví a hádají se o to, jakou víru car přijme (zde skladba zůstala nedokončena).",
                      "prostredky": "Alegorie a historická maska pro kritiku rakouského absolutismu, lidový a hovorový jazyk, ironie, parodie úřední a vojenské mluvy, svižný rytmický verš a humor."
                    }
                  },
                  {
                    "nazev": "Epigramy",
                    "zanr": "epigramy",
                    "poznamka": "oddíly Církvi, Králi, Vlasti, Múzám, Světu"
                  },
                  {
                    "nazev": "Obrazy z Rus",
                    "zanr": "cestopisné črty"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Májovci",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Jan Neruda",
                "zivot": "1834–1891",
                "popis": "Vůdčí osobnost Májovců, básník, prozaik, novinář Národních listů a mistr fejetonu.",
                "dila": [
                  {
                    "nazev": "Povídky malostranské",
                    "zanr": "soubor povídek",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; soubor 13 realistických povídek (1877, knižně 1878).",
                      "tema": "Život obyvatel pražské Malé Strany v 1. polovině 19. století; motivy maloměšťácké omezenosti, pomluv, lidské lhostejnosti i dobroty, humoru a nostalgické vzpomínky na dětství.",
                      "dej": "Povídky zachycují různé typy malostranských obyvatel: Týden v tichém domě (život domu očima obyvatel), Pan Ryšánek a pan Schlégl (letitá nevraživost dvou štamgastů), Přivedla žebráka na mizinu (pomluva zničí žebráka vojtíška), Jak si nakouřil pan Vorel pěnovku (sousedé zničí obchod přistěhovalého kupce), O měkkém srdci paní Rusky (paní chodí na cizí pohřby), Doktor Kazisvět, Hastrman, U tří lilií, Svatováclavská mše, Figurky (deník mladého koncipienta) a další.",
                      "prostredky": "Realistický popis prostředí a postav, střídání ich-formy a er-formy, humor, ironie i satira, hovorový jazyk a germanismy dobové Prahy, autobiografické prvky (vypravěč – dítě či mladý muž), různorodé formy (deník, dopis, vyprávění), pointa."
                    }
                  },
                  {
                    "nazev": "Hřbitovní kvítí",
                    "zanr": "sbírka lyriky",
                    "poznamka": "první sbírka, pesimistická"
                  },
                  {
                    "nazev": "Knihy veršů",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Písně kosmické",
                    "zanr": "sbírka lyriky",
                    "poznamka": "vesmírná tematika, víra v pokrok"
                  },
                  {
                    "nazev": "Balady a romance",
                    "zanr": "sbírka lyricko-epických básní",
                    "poznamka": "Balada horská, Romance o Karlu IV.",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; sbírka lyricko-epických básní (1883).",
                      "tema": "Vztah matky a syna, česká historie a tradice, biblické motivy přenesené do lidového prostředí a úcta k obyčejnému člověku.",
                      "dej": "Sbírka obrací tradiční význam pojmů balada a romance – některé „balady“ končí smírně a „romance“ mohou mít vážný či tragický tón. Patří sem např. Romance o Karlu IV. (císař a Bušek z Velhartic hodnotí české víno jako symbol povahy českého lidu), Balada horská (truchlivý příběh chudé vdovy), Romance štědrovečerní, Balada česká či Balada o duši Karla Borovského.",
                      "prostredky": "Hovorový, prostý a civilní jazyk, humor a jemná ironie, dialogy, pravidelný zpěvný verš, lidové a biblické motivy zbavené patosu."
                    }
                  },
                  {
                    "nazev": "Prosté motivy",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Zpěvy páteční",
                    "zanr": "sbírka vlastenecké lyriky"
                  },
                  {
                    "nazev": "Trhani",
                    "zanr": "novela"
                  }
                ]
              },
              {
                "jmeno": "Vítězslav Hálek",
                "zivot": "1835–1874",
                "popis": "Nejpopulárnější básník své doby, tvůrce optimistické přírodní a milostné lyriky.",
                "dila": [
                  {
                    "nazev": "Večerní písně",
                    "zanr": "sbírka milostné lyriky"
                  },
                  {
                    "nazev": "V přírodě",
                    "zanr": "sbírka přírodní lyriky"
                  },
                  {
                    "nazev": "Muzikantská Liduška",
                    "zanr": "povídka"
                  },
                  {
                    "nazev": "Na statku a v chaloupce",
                    "zanr": "povídka"
                  }
                ]
              },
              {
                "jmeno": "Karolina Světlá",
                "zivot": "1830–1899",
                "popis": "Vlastním jménem Johanna Mužáková, zakladatelka českého vesnického románu z Podještědí, zastánkyně ženské emancipace.",
                "dila": [
                  {
                    "nazev": "Vesnický román",
                    "zanr": "román",
                    "poznamka": "nešťastné manželství Antoše a Sylvie"
                  },
                  {
                    "nazev": "Kříž u potoka",
                    "zanr": "román",
                    "poznamka": "Evička Rojovská a kletba rodu"
                  },
                  {
                    "nazev": "Frantina",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Jakub Arbes",
                "zivot": "1840–1914",
                "popis": "Novinář a prozaik, tvůrce romaneta – krátkého románu s tajemným a fantastickým dějem, který se nakonec rozumově vysvětlí.",
                "dila": [
                  {
                    "nazev": "Svatý Xaverius",
                    "zanr": "romaneto",
                    "poznamka": "hledání pokladu podle obrazu"
                  },
                  {
                    "nazev": "Newtonův mozek",
                    "zanr": "romaneto",
                    "poznamka": "vynález umožňující vidět minulost"
                  },
                  {
                    "nazev": "Ďábel na skřipci",
                    "zanr": "romaneto"
                  }
                ]
              },
              {
                "jmeno": "Adolf Heyduk",
                "zivot": "1835–1923",
                "popis": "Básník, inspirovaný lidovou písní a slovenskou přírodou.",
                "dila": [
                  {
                    "nazev": "Cymbál a husle",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Dědův odkaz",
                    "zanr": "lyricko-epická skladba"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Ruchovci – škola národní",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Svatopluk Čech",
                "zivot": "1846–1908",
                "popis": "Básník a prozaik, nejvýraznější představitel Ruchovců, autor vlastenecké epiky i satirických próz.",
                "dila": [
                  {
                    "nazev": "Písně otroka",
                    "zanr": "sbírka alegorické politické lyriky",
                    "poznamka": "otrok jako symbol utlačovaného národa"
                  },
                  {
                    "nazev": "Pravý výlet pana Broučka do Měsíce",
                    "zanr": "satirický román",
                    "poznamka": "satira na maloměšťáka"
                  },
                  {
                    "nazev": "Nový epochální výlet pana Broučka, tentokrát do XV. století",
                    "zanr": "satirický román",
                    "poznamka": "pan Brouček mezi husity"
                  },
                  {
                    "nazev": "Ve stínu lípy",
                    "zanr": "veršovaná epická skladba"
                  },
                  {
                    "nazev": "Hanuman",
                    "zanr": "satirická epická báseň"
                  }
                ]
              },
              {
                "jmeno": "Eliška Krásnohorská",
                "zivot": "1847–1926",
                "popis": "Básnířka, kritička a libretistka, bojovnice za vzdělání žen – založila první dívčí gymnázium Minerva (1890).",
                "dila": [
                  {
                    "nazev": "Svéhlavička",
                    "zanr": "dívčí román"
                  },
                  {
                    "nazev": "Hubička; Tajemství; Čertova stěna",
                    "zanr": "libreta k operám B. Smetany"
                  },
                  {
                    "nazev": "Z máje žití",
                    "zanr": "sbírka lyriky"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Lumírovci – škola kosmopolitní",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Jaroslav Vrchlický",
                "zivot": "1853–1912",
                "popis": "Vlastním jménem Emil Frída, nejplodnější český básník a překladatel (Dante, Goethe, Hugo), mistr básnických forem.",
                "dila": [
                  {
                    "nazev": "Noc na Karlštejně",
                    "zanr": "veselohra",
                    "poznamka": "Karel IV. a zákaz vstupu žen na hrad",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; historická veselohra o třech dějstvích (1884).",
                      "tema": "Láska, věrnost a lidská stránka panovníka; vtipné porušení královského zákazu vstupu žen na hrad Karlštejn.",
                      "dej": "Císař Karel IV. zakázal ženám přenocovat na hradě Karlštejně, aby tam mohl v klidu rozjímat a věnovat se státnickým záležitostem. Jeho mladá manželka Eliška Pomořanská se však na hrad tajně dostane v převlečení za páže, protože se jí po muži stýská. Současně na hradě v přestrojení za panoše pobývá i neteř purkrabího Alena, která se vsadila se svým otcem o svatbu s šenkýřem Peškem. Po řadě komických záměn a nočních setkání s cizími panovníky Karel IV. vše prokoukne, s moudrým nadhledem ženám odpustí a mladým požehná.",
                      "prostredky": "Svižné dialogy, situační komika založená na převlecích a záměnách, uhlazený spisovný jazyk s lehkou dobovou stylizací, laskavý humor a idealizovaný obraz Karla IV."
                    }
                  },
                  {
                    "nazev": "Zlomky epopeje",
                    "zanr": "cyklus epických básní o vývoji lidstva"
                  },
                  {
                    "nazev": "Okna v bouři",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Hippodamie",
                    "zanr": "scénický melodram (trilogie)"
                  }
                ]
              },
              {
                "jmeno": "Julius Zeyer",
                "zivot": "1841–1901",
                "popis": "Novoromantický básník a prozaik, čerpající náměty z mýtů, legend a dávné minulosti různých národů.",
                "dila": [
                  {
                    "nazev": "Radúz a Mahulena",
                    "zanr": "dramatická pohádka",
                    "poznamka": "hudba J. Suk"
                  },
                  {
                    "nazev": "Román o věrném přátelství Amise a Amila",
                    "zanr": "román (zpracování středověké legendy)"
                  },
                  {
                    "nazev": "Vyšehrad",
                    "zanr": "cyklus epických básní"
                  },
                  {
                    "nazev": "Jan Maria Plojhar",
                    "zanr": "psychologický román"
                  }
                ]
              },
              {
                "jmeno": "Josef Václav Sládek",
                "zivot": "1845–1912",
                "popis": "Básník a překladatel Shakespeara, stojící mezi oběma skupinami; žil dva roky v Americe.",
                "dila": [
                  {
                    "nazev": "Selské písně a české znělky",
                    "zanr": "sbírka lyriky",
                    "poznamka": "oslava venkovského lidu"
                  },
                  {
                    "nazev": "Zvony a zvonky",
                    "zanr": "poezie pro děti"
                  },
                  {
                    "nazev": "Překlady Shakespearových her",
                    "zanr": "překlady"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Historická próza",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Alois Jirásek",
                "zivot": "1851–1930",
                "popis": "Gymnaziální profesor, nejvýznamnější autor české historické prózy, zobrazil celé národní dějiny.",
                "dila": [
                  {
                    "nazev": "Staré pověsti české",
                    "zanr": "soubor pověstí",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; soubor historických pověstí (1894), rozdělený do tří oddílů: Staré pověsti české, Pověsti doby křesťanské a Ze starobylých proroctví.",
                      "tema": "Oživení dávné české minulosti, národní hrdost, statečnost, víra v budoucnost národa a úcta k tradici.",
                      "dej": "Kniha převypravuje nejznámější české pověsti od příchodu praotce Čecha na Říp přes Kroka a jeho dcery, Bivoje, Libuši a Přemysla Oráče, dívčí válku, Horymíra a Šemíka či luckou válku až po pověsti doby křesťanské (Svatý Václav, Bruncvík, O Daliborovi, Staroměstský orloj, Golem, Žižka, Kutnohorští havíři) a proroctví o blanických rytířích.",
                      "prostredky": "Er-forma, vznešený a slavnostní jazyk s archaismy a přechodníky, čerpání ze starých kronik (Kosmas, Dalimil, Hájek), idealizace národních dějin, epická šíře."
                    }
                  },
                  {
                    "nazev": "Psohlavci",
                    "zanr": "historický román",
                    "poznamka": "vzpoura Chodů, Jan Sladký Kozina"
                  },
                  {
                    "nazev": "F. L. Věk",
                    "zanr": "historický román (kronika)",
                    "poznamka": "národní obrození, předloha F. V. Heka z Dobrušky"
                  },
                  {
                    "nazev": "Temno",
                    "zanr": "historický román",
                    "poznamka": "doba pobělohorská"
                  },
                  {
                    "nazev": "Proti všem",
                    "zanr": "historický román",
                    "poznamka": "husitství"
                  },
                  {
                    "nazev": "Lucerna",
                    "zanr": "dramatická pohádka"
                  },
                  {
                    "nazev": "Jan Hus; Jan Žižka; Jan Roháč",
                    "zanr": "historická dramata"
                  }
                ]
              },
              {
                "jmeno": "Zikmund Winter",
                "zivot": "1846–1912",
                "popis": "Historik a prozaik, odborník na kulturní dějiny 16. a 17. století.",
                "dila": [
                  {
                    "nazev": "Mistr Kampanus",
                    "zanr": "historický román",
                    "poznamka": "rektor pražské univerzity v době Bílé hory"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Venkovská realistická próza",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Karel Václav Rais",
                "zivot": "1859–1926",
                "popis": "Učitel a prozaik, zobrazoval drsný život na podhorském venkově a osudy venkovských učitelů.",
                "dila": [
                  {
                    "nazev": "Kalibův zločin",
                    "zanr": "román",
                    "poznamka": "chamtivost a vražda kvůli majetku"
                  },
                  {
                    "nazev": "Zapadlí vlastenci",
                    "zanr": "román",
                    "poznamka": "venkovský učitel jako obrozenec v podhůří"
                  },
                  {
                    "nazev": "Západ",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Teréza Nováková",
                "zivot": "1853–1912",
                "popis": "Spisovatelka a národopisná pracovnice, zobrazila Litomyšlsko a Proseč, zastánkyně ženské emancipace.",
                "dila": [
                  {
                    "nazev": "Jiří Šmatlán",
                    "zanr": "román",
                    "poznamka": "sociální bída a hledání víry"
                  },
                  {
                    "nazev": "Na Librové gruntě",
                    "zanr": "román"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Realistické drama",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Ladislav Stroupežnický",
                "zivot": "1850–1892",
                "popis": "Dramaturg Národního divadla, autor první realistické veselohry z vesnického prostředí.",
                "dila": [
                  {
                    "nazev": "Naši furianti",
                    "zanr": "realistická veselohra",
                    "poznamka": "spor o místo ponocného ve vsi Honice"
                  },
                  {
                    "nazev": "Paní mincmistrová",
                    "zanr": "veselohra"
                  }
                ]
              },
              {
                "jmeno": "Gabriela Preissová",
                "zivot": "1862–1946",
                "popis": "Dramatička a prozaička, zobrazila tragické osudy žen na moravském Slovácku.",
                "dila": [
                  {
                    "nazev": "Gazdina roba",
                    "zanr": "drama"
                  },
                  {
                    "nazev": "Její pastorkyňa",
                    "zanr": "drama",
                    "poznamka": "předloha opery L. Janáčka Jenůfa"
                  }
                ]
              },
              {
                "jmeno": "Alois a Vilém Mrštíkové",
                "zivot": "Alois 1861–1925, Vilém 1863–1912",
                "popis": "Bratři z Moravy, autoři vrcholného českého realistického dramatu; Alois napsal kroniku Rok na vsi, Vilém román Pohádka máje.",
                "dila": [
                  {
                    "nazev": "Maryša",
                    "zanr": "realistické drama",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; realistické (venkovské) drama o pěti jednáních (1894).",
                      "tema": "Tragédie vynuceného sňatku z majetkových důvodů; střet citu s majetkovými zájmy a tradicí; motivy lásky, peněz, rodičovské moci a viny.",
                      "dej": "Bohatý sedlák Lízal provdá svou dceru Maryšu za staršího zámožného mlynáře a vdovce Vávru, ačkoli Maryša miluje chudého Francka, který musí na vojnu. Vávra je hrubý, pije a Maryšu bije, protože mu Lízal nevyplatil slíbené věno. Po návratu z vojny chce Francek s Maryšou utéct do Brna, ona však odmítne. Když Vávra Francka ohrožuje puškou a Maryša ztratí veškerou naději, nasype manželovi do kávy jed (otrušík). Vávra zemře a Maryša se přizná.",
                      "prostredky": "Realistické zobrazení prostředí moravského Slovácka (obec Vracov), hanácké a slovácké nářečí, typizované postavy, krátké dramatické dialogy, gradace napětí k tragickému vyvrcholení, lidové zvyky (odvod rekrutů), symbolika kávy."
                    }
                  },
                  {
                    "nazev": "Rok na vsi",
                    "zanr": "kronika (Alois Mrštík)"
                  },
                  {
                    "nazev": "Pohádka máje",
                    "zanr": "lyrický román (Vilém Mrštík)"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "rocnik": 3,
    "nazev": "Moderna a literatura 1. poloviny 20. století",
    "kapitoly": [
      {
        "id": "r3-moderna",
        "nazev": "Světová a česká moderna přelomu 19. a 20. století",
        "obdobi": "80. léta 19. stol. – 1914",
        "znaky": [
          "Reakce na krizi společnosti na konci století (fin de siècle), na pozitivismus a realismus; pocit úpadku, únavy a skepse.",
          "Dekadence – pocit konce civilizace, morbidnost, erotika, kult krásy, únik do umělých světů, odpor k maloměšťákům.",
          "Symbolismus – zobrazení skryté podstaty světa pomocí symbolů, důraz na hudebnost verše, sugesci a mnohoznačnost.",
          "Impresionismus – zachycení prchavých dojmů, nálad a smyslových vjemů; prokletí básníci (Baudelaire, Verlaine, Rimbaud) jako vzor.",
          "Česká moderna se ohlásila Manifestem České moderny (1895); generace anarchistických buřičů (kolem 1900) se vzpírala autoritám a oslavovala život, přírodu a mládí.",
          "Rozvoj volného verše (Whitman), individualismu a nových uměleckých forem; vznik časopisů Moderní revue a Nový kult."
        ],
        "skupiny": [
          {
            "nazev": "Prokletí básníci a světová moderna",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Walt Whitman",
                "zivot": "1819–1892",
                "popis": "Americký básník demokracie a člověka, zakladatel volného verše.",
                "dila": [
                  {
                    "nazev": "Stébla trávy",
                    "zanr": "sbírka lyriky (volný verš)",
                    "poznamka": "Zpěv o sobě"
                  }
                ]
              },
              {
                "jmeno": "Charles Baudelaire",
                "zivot": "1821–1867",
                "popis": "Předchůdce prokletých básníků, zakladatel moderní poezie; spojoval krásu s ošklivostí a hříchem.",
                "dila": [
                  {
                    "nazev": "Květy zla",
                    "zanr": "sbírka lyriky",
                    "poznamka": "soudně stíhána pro nemravnost; báseň Zdechlina",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "poezie",
                      "preklad": "O. Fischer"
                    },
                    "detail": {
                      "druh": "Lyrika; básnická sbírka moderní (dekadentní a symbolistní) poezie (1857), rozdělená do šesti oddílů (např. Spleen a ideál, Pařížské obrazy, Květy zla).",
                      "tema": "Hledání krásy v ošklivosti, rozkladu a hříchu; rozpor mezi touhou po ideálu a pocitem splínu (životní únavy, hnusu), smrt, láska, velkoměsto a samota básníka.",
                      "dej": "Sbírka nemá souvislý děj; vyjadřuje vnitřní stavy a vidění prokletého básníka. Slavné básně zahrnují Zdechlinu (naturalistický popis rozkládajícího se těla propojený s vyznáním lásky a pomíjivosti), Albatrosa (básník je mezi lidmi nemotorný stejně jako vznešený pták na palubě lodi) či Vztahy (souvztažnost smyslových vjemů).",
                      "prostredky": "Oxymóron už v názvu (Květy zla), kontrast vznešeného a odpudivého, synaestezie (propojení smyslů), symboly, pravidelná klasická forma (často sonet, alexandrín) v kontrastu s provokativním obsahem."
                    }
                  },
                  {
                    "nazev": "Pařížský spleen",
                    "zanr": "básně v próze"
                  }
                ]
              },
              {
                "jmeno": "Paul Verlaine",
                "zivot": "1844–1896",
                "popis": "Impresionistický a symbolistní básník, autor pojmu „prokletí básníci“; důraz na hudebnost verše.",
                "dila": [
                  {
                    "nazev": "Saturnské básně",
                    "zanr": "sbírka lyriky",
                    "poznamka": "Podzimní píseň"
                  },
                  {
                    "nazev": "Básnické umění",
                    "zanr": "programová báseň („Hudbu především“)"
                  }
                ]
              },
              {
                "jmeno": "Arthur Rimbaud",
                "zivot": "1854–1891",
                "popis": "Geniální básník, který veškerou tvorbu vytvořil do 20 let; poté s psaním skončil a stal se obchodníkem v Africe.",
                "dila": [
                  {
                    "nazev": "Opilý koráb",
                    "zanr": "symbolistní báseň"
                  },
                  {
                    "nazev": "Iluminace",
                    "zanr": "básně v próze"
                  },
                  {
                    "nazev": "Sezóna v pekle",
                    "zanr": "básnická próza"
                  }
                ]
              },
              {
                "jmeno": "Oscar Wilde",
                "zivot": "1854–1900",
                "popis": "Irský spisovatel, představitel esteticismu a dandysmu; pro homosexualitu odsouzen k nuceným pracím.",
                "dila": [
                  {
                    "nazev": "Obraz Doriana Graye",
                    "zanr": "román",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Z. Novák"
                    },
                    "detail": {
                      "druh": "Epika; dekadentní (filozofický) román s prvky hororu (1890).",
                      "tema": "Kult krásy a mládí a jeho morální důsledky; motivy rozdvojení osobnosti, hříchu, svědomí, hedonismu a umění.",
                      "dej": "Malíř Basil Hallward namaluje portrét krásného mladíka Doriana Graye. Pod vlivem cynického lorda Henryho Wottona si Dorian přeje, aby místo něj stárnul obraz – a přání se splní. Dorian krutě odmítne mladou herečku Sibylu Vaneovou, která spáchá sebevraždu, a na obraze se objeví první rys krutosti. Následují léta hříšného života; Dorian zůstává mladý, zatímco portrét se mění v odporného starce. Zabije Basila, který obraz spatří. Nakonec chce zničit obraz – svědomí – a bodne do něj nožem. Sluhové najdou mrtvého zestárlého muže a portrét v původní kráse.",
                      "prostredky": "Er-forma, symbolika (obraz jako svědomí a duše), aforismy a paradoxy lorda Henryho, vytříbený a ozdobný jazyk, rozsáhlé dialogy, popisy luxusu, fantastický motiv v realistickém prostředí, předmluva s myšlenkou „umění pro umění“."
                    }
                  },
                  {
                    "nazev": "Jak je důležité míti Filipa",
                    "zanr": "konverzační komedie"
                  },
                  {
                    "nazev": "Strašidlo cantervillské",
                    "zanr": "humoristická povídka"
                  },
                  {
                    "nazev": "Šťastný princ a jiné pohádky",
                    "zanr": "pohádky"
                  },
                  {
                    "nazev": "Balada o žaláři v Readingu",
                    "zanr": "balada"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Česká moderna",
            "oblast": "ceska",
            "poznamka": "Manifest České moderny (1895) podepsali mj. J. S. Machar, A. Sova, O. Březina a F. X. Šalda; požadoval svobodu umělecké tvorby, individualitu a kritičnost.",
            "autori": [
              {
                "jmeno": "Josef Svatopluk Machar",
                "zivot": "1864–1942",
                "popis": "Básník realistické a satirické poezie, kritik maloměšťáctví a církve; autor manifestu.",
                "dila": [
                  {
                    "nazev": "Confiteor",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Tristium Vindobona",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Svědomím věků",
                    "zanr": "cyklus epických skladeb"
                  },
                  {
                    "nazev": "Magdalena",
                    "zanr": "veršovaný román"
                  }
                ]
              },
              {
                "jmeno": "Antonín Sova",
                "zivot": "1864–1928",
                "popis": "Impresionistický a symbolistní básník přírodní a intimní lyriky.",
                "dila": [
                  {
                    "nazev": "Květy intimních nálad",
                    "zanr": "sbírka lyriky (impresionismus)"
                  },
                  {
                    "nazev": "Ještě jednou se vrátíme",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Údolí nového království",
                    "zanr": "sbírka lyriky"
                  }
                ]
              },
              {
                "jmeno": "Otokar Březina",
                "zivot": "1868–1929",
                "popis": "Vlastním jménem Václav Jebavý, vrcholný český symbolista, autor meditativní a mystické poezie.",
                "dila": [
                  {
                    "nazev": "Tajemné dálky",
                    "zanr": "sbírka symbolistní lyriky"
                  },
                  {
                    "nazev": "Svítání na západě",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Větry od pólů",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Stavitelé chrámu",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Ruce",
                    "zanr": "sbírka lyriky",
                    "poznamka": "bratrství všech lidí"
                  }
                ]
              },
              {
                "jmeno": "Karel Hlaváček",
                "zivot": "1874–1898",
                "popis": "Dekadentní básník a výtvarník, zemřel mladý na tuberkulózu.",
                "dila": [
                  {
                    "nazev": "Pozdě k ránu",
                    "zanr": "sbírka dekadentní lyriky"
                  },
                  {
                    "nazev": "Mstivá kantiléna",
                    "zanr": "sbírka lyriky",
                    "poznamka": "vzpoura gézů"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Generace anarchistických buřičů a jejich současníci",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Petr Bezruč",
                "zivot": "1867–1958",
                "popis": "Vlastním jménem Vladimír Vašek, básník jediné sbírky o národním a sociálním útlaku slezského lidu.",
                "dila": [
                  {
                    "nazev": "Slezské písně",
                    "zanr": "sbírka sociální a národní lyriky",
                    "poznamka": "Ostrava, Maryčka Magdónova, Kantor Halfar, Sedmdesát tisíc, Ja",
                    "maturita": {
                      "okruh": 2,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; jediná básnická sbírka sociální a národní poezie (poprvé 1903 jako Slezské číslo, rozšířena 1909).",
                      "tema": "Národní útisk (poněmčování a popolšťování) a tvrdá sociální bída havířů a chudých lidí na Těšínsku a Ostravsku; vzdor, pomsta a bolest vymírajícího lidu.",
                      "dej": "Sbírka spojuje sociální balady a bouřlivou lyriku: Maryčka Magdónova (osiřelá dívka ukradne dřevo z panského lesa, a když ji vede četník, skočí ze skály do Ostravice), Kantor Halfar (český učitel se nedočká vlastního místa a oběsí se), Ostrava (výkřik havíře kopajícího sto roků v šachtě), Sedmdesát tisíc (varování před zánikem českého Slezska) či osobní básně (Červený květ).",
                      "prostredky": "Stylizace autora do role jediného pěvce – barda lidu, drsný, úsečný a rytmický verš, kontrasty, hyperboly, apostrofy, řečnické otázky, dialektismy ze slezského nářečí, baladická dramatičnost."
                    }
                  }
                ]
              },
              {
                "jmeno": "Stanislav Kostka Neumann",
                "zivot": "1875–1947",
                "popis": "Básník, který prošel od dekadence přes anarchismus a civilismus k proletářské poezii.",
                "dila": [
                  {
                    "nazev": "Kniha lesů, vod a strání",
                    "zanr": "sbírka přírodní lyriky"
                  },
                  {
                    "nazev": "Nový zpěvník",
                    "zanr": "sbírka lyriky (civilismus)"
                  },
                  {
                    "nazev": "Rudé zpěvy",
                    "zanr": "sbírka proletářské poezie"
                  }
                ]
              },
              {
                "jmeno": "Karel Toman",
                "zivot": "1877–1946",
                "popis": "Vlastním jménem Antonín Bernášek, tulácký a melancholický básník.",
                "dila": [
                  {
                    "nazev": "Měsíce",
                    "zanr": "cyklus 12 básní"
                  }
                ]
              },
              {
                "jmeno": "Viktor Dyk",
                "zivot": "1877–1931",
                "popis": "Básník, prozaik, dramatik a nacionalistický politik; za 1. světové války vězněn.",
                "dila": [
                  {
                    "nazev": "Krysař",
                    "zanr": "novela",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; novela (1915, knižně v definitivní podobě), inspirovaná středověkou pověstí o krysaři z Hammeln.",
                      "tema": "Vzpoura umělce – výjimečného jedince – proti prospěchářské maloměšťácké společnosti; motivy lásky, pomsty, svobody, nevděku a touhy po zemi zaslíbené.",
                      "dej": "Do města Hammeln přichází tajemný krysař a svou kouzelnou píšťalou vyžene z města krysy. Měšťané mu však odmítnou zaplatit dohodnutou odměnu. Krysař se zamiluje do krásné Agnes, láska však nemá budoucnost a zoufalá Agnes skočí do řeky. Krysař v bolesti zahraje na píšťalu svou nejmocnější píseň a odvede obyvatele města za vidinou země zaslíbené do propasti hory Koppelberg, kam se nakonec vrhne i sám. Přežije jen prostoduchý rybář Sepp Jörgen, kterého zastaví pláč nemluvněte, a vrací se s dítětem zpět k životu.",
                      "prostredky": "Krátké, úsečné kapitoly, er-forma, symbolika (píšťala jako síla umění, krysy, propast, země zaslíbená), baladická atmosféra, lyrizace prózy, kontrast výjimečného krysaře a průměrných měšťanů, otevřený symbolický závěr s nadějí (dítě)."
                    }
                  },
                  {
                    "nazev": "Milá sedmi loupežníků",
                    "zanr": "lyricko-epická skladba"
                  },
                  {
                    "nazev": "Zmoudření Dona Quijota",
                    "zanr": "drama"
                  },
                  {
                    "nazev": "Země mluví",
                    "zanr": "báseň z válečné tetralogie",
                    "poznamka": "„Opustíš-li mne, nezahynu. Opustíš-li mne, zahyneš!“"
                  }
                ]
              },
              {
                "jmeno": "Fráňa Šrámek",
                "zivot": "1877–1952",
                "popis": "Básník, prozaik a dramatik mládí, lásky a vzdoru, antimilitarista.",
                "dila": [
                  {
                    "nazev": "Stříbrný vítr",
                    "zanr": "impresionistický román",
                    "poznamka": "dospívání Jana Ratkina"
                  },
                  {
                    "nazev": "Splav",
                    "zanr": "sbírka impresionistické lyriky"
                  },
                  {
                    "nazev": "Měsíc nad řekou",
                    "zanr": "lyrické drama"
                  },
                  {
                    "nazev": "Raport",
                    "zanr": "antimilitaristická báseň"
                  }
                ]
              },
              {
                "jmeno": "Jiří Mahen",
                "zivot": "1882–1939",
                "popis": "Vlastním jménem Antonín Vančura, básník, dramatik, prozaik a brněnský knihovník.",
                "dila": [
                  {
                    "nazev": "Janošík",
                    "zanr": "drama"
                  },
                  {
                    "nazev": "Kamarádi svobody",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Rybářská knížka",
                    "zanr": "fejetony"
                  }
                ]
              },
              {
                "jmeno": "František Gellner",
                "zivot": "1881–1914",
                "popis": "Anarchistický buřič, básník, prozaik a karikaturista; nezvěstný na haličské frontě na začátku 1. světové války.",
                "dila": [
                  {
                    "nazev": "Po nás ať přijde potopa!",
                    "zanr": "sbírka dekadentní a buřičské lyriky",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika; básnická sbírka generace anarchistických buřičů (1901).",
                      "tema": "Vzdor proti měšťácké morálce, cynismus, bohémský život, deziluze z lásky a touha po opravdovém citu skrytá za ironickou maskou.",
                      "dej": "Sbírka nemá souvislý děj; jednotlivé básně zachycují zpověď mladého muže, který se vysmívá pokrytectví společnosti, tráví noci v hospodách a za drsnou, provokativní pózou skrývá zklamání, samotu a bolest (např. Přetékající pohár, Perspektiva, Má milá rozmilá, neplakej!).",
                      "prostredky": "Jednoduchý, písňový a pravidelný verš, hovorový až vulgární jazyk (záměrné „odpoetizování“ poezie), sarkasmus, sebeironie, kontrasty, krátké úderné strofy."
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r3-svetova-20",
        "nazev": "Světová literatura 1. poloviny 20. století",
        "obdobi": "1900 – 1945",
        "znaky": [
          "Doba velkých otřesů: 1. světová válka (1914–1918), revoluce v Rusku, hospodářská krize (1929), nástup totalitních režimů.",
          "Avantgarda rozbíjí tradiční umělecké formy: futurismus (kult techniky a rychlosti), kubismus, dadaismus (nesmysl, náhoda) a surrealismus (podvědomí, sen, automatický text).",
          "Ztracená generace – autoři poznamenaní válkou (Hemingway, Remarque) zobrazují její hrůzy a nemožnost návratu do normálního života.",
          "Meziválečný román se proměňuje: vnitřní monolog, proud vědomí, rozbití chronologie, absurdita a odcizení (Kafka, Joyce, Proust).",
          "Vznikají antiutopie varující před totalitou (Orwell) a epické divadlo (Brecht).",
          "Vliv psychoanalýzy (S. Freud) – důraz na nevědomí, sny a vnitřní svět postav."
        ],
        "skupiny": [
          {
            "nazev": "Avantgarda (futurismus, kubismus, dadaismus, surrealismus)",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Christian Morgenstern",
                "zivot": "1871–1914",
                "popis": "Německý básník grotesky a jazykových hříček, předchůdce dadaismu.",
                "dila": [
                  {
                    "nazev": "Šibeniční písně",
                    "zanr": "sbírka groteskní poezie"
                  }
                ]
              },
              {
                "jmeno": "Filippo Tommaso Marinetti",
                "zivot": "1876–1944",
                "popis": "Italský básník, zakladatel futurismu, oslavoval techniku, rychlost a válku.",
                "dila": [
                  {
                    "nazev": "Manifest futurismu",
                    "zanr": "programový manifest (1909)"
                  },
                  {
                    "nazev": "Osvobozená slova",
                    "zanr": "experimentální poezie"
                  }
                ]
              },
              {
                "jmeno": "Guillaume Apollinaire",
                "zivot": "1880–1918",
                "popis": "Francouzský básník polského původu, zakladatel kubistické poezie, zemřel na následky zranění a španělské chřipky.",
                "dila": [
                  {
                    "nazev": "Alkoholy (Pásmo)",
                    "zanr": "sbírka lyriky",
                    "poznamka": "Pásmo – volný verš, chybí interpunkce, simultánnost; přeložil K. Čapek"
                  },
                  {
                    "nazev": "Kaligramy",
                    "zanr": "obrazové básně"
                  }
                ]
              },
              {
                "jmeno": "Tristan Tzara",
                "zivot": "1896–1963",
                "popis": "Rumunsko-francouzský básník, zakladatel dadaismu (Curych, 1916).",
                "dila": [
                  {
                    "nazev": "Sedm manifestů Dada",
                    "zanr": "manifesty"
                  }
                ]
              },
              {
                "jmeno": "André Breton",
                "zivot": "1896–1966",
                "popis": "Francouzský básník, teoretik a zakladatel surrealismu.",
                "dila": [
                  {
                    "nazev": "Manifest surrealismu",
                    "zanr": "programový manifest (1924)"
                  },
                  {
                    "nazev": "Nadja",
                    "zanr": "surrealistický román"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Reakce na 1. světovou válku",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Romain Rolland",
                "zivot": "1866–1944",
                "popis": "Francouzský humanista a pacifista, nositel Nobelovy ceny (1915).",
                "dila": [
                  {
                    "nazev": "Petr a Lucie",
                    "zanr": "novela",
                    "poznamka": "láska dvou mladých lidí za války v Paříži",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "A. Michel"
                    },
                    "detail": {
                      "druh": "Epika; lyrická protiválečná novela (1920).",
                      "tema": "Čistá láska dvou mladých lidí jako jediný ostrov krásy a lidskosti uprostřed nesmyslné krutosti 1. světové války.",
                      "dej": "V bombardované Paříži na jaře roku 1918 se v metru náhodně setkají osmnáctiletý student Petr Aubier, který má za půl roku narukovat, a chudá malířka Lucie. Vznikne mezi nimi hluboký, čistý cit, díky němuž na chvíli zapomínají na hrůzy války a vytvářejí si vlastní svět snů. Na Velký pátek zajdou do kostela sv. Gervasia na varhanní koncert. Při německém ostřelování Paříže se však zřítí pilíř kostela a oba milence v objetí zasype.",
                      "prostredky": "Er-forma, silný kontrast mezi křehkou intimní láskou a brutalitou války, lyrický a poetický jazyk, paralela s Romeem a Julií, časové vymezení několika týdnů, symbolika Velkého pátku."
                    }
                  },
                  {
                    "nazev": "Jan Kryštof",
                    "zanr": "románová epopej"
                  },
                  {
                    "nazev": "Dobrý člověk ještě žije (Colas Breugnon)",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Henri Barbusse",
                "zivot": "1873–1935",
                "popis": "Francouzský spisovatel, který prošel frontou; jeho kniha je jedním z prvních pravdivých obrazů války.",
                "dila": [
                  {
                    "nazev": "Oheň (Deník bojového družstva)",
                    "zanr": "válečný román"
                  }
                ]
              },
              {
                "jmeno": "Erich Maria Remarque",
                "zivot": "1898–1970",
                "popis": "Německý spisovatel, příslušník ztracené generace; po nástupu nacismu emigroval, jeho knihy byly páleny.",
                "dila": [
                  {
                    "nazev": "Na západní frontě klid",
                    "zanr": "protiválečný román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "F. Gel"
                    },
                    "detail": {
                      "druh": "Epika; protiválečný román (1929).",
                      "tema": "Hrůza a nesmyslnost války, zničená generace mladých mužů; motivy kamarádství, smrti, strachu, ztráty iluzí a odcizení od domova.",
                      "dej": "Devatenáctiletý Paul Bäumer se se spolužáky pod vlivem vlasteneckých řečí učitele Kantorka dobrovolně přihlásí do armády. Na západní frontě poznávají drill, zákopy, plyn, hlad a umírání. Jediné jistoty jsou kamarádi – zkušený Katczinsky (Kat), Kropp, Müller a další. Paul zabije v kráteru francouzského vojáka a uvědomí si, že nepřítel je stejný člověk jako on. Na dovolené doma se cítí cizí. Kamarádi postupně umírají, nakonec i Kat. Paul padne v říjnu 1918, v den, kdy armádní zpráva hlásila jen: „Na západní frontě klid.“",
                      "prostredky": "Ich-forma v přítomném čase (deníkový charakter), na konci er-forma oznamující Paulovu smrt, naturalistické popisy bojů a zranění, kontrast fronty a domova, vojenský slang, prostý a úsečný jazyk, ironický název."
                    }
                  },
                  {
                    "nazev": "Tři kamarádi",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Vítězný oblouk",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Ernest Hemingway",
                "zivot": "1899–1961",
                "popis": "Americký spisovatel, válečný reportér a dobrodruh, představitel ztracené generace, nositel Nobelovy ceny (1954); tvůrce stylu „ledovce“.",
                "dila": [
                  {
                    "nazev": "Sbohem, armádo!",
                    "zanr": "protiválečný román",
                    "poznamka": "americký dobrovolník Frederic Henry na italské frontě"
                  },
                  {
                    "nazev": "Komu zvoní hrana",
                    "zanr": "román",
                    "poznamka": "občanská válka ve Španělsku",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Valja"
                    },
                    "detail": {
                      "druh": "Epika; protiválečný román (1940), inspirovaný autorovou zkušeností reportéra ve španělské občanské válce.",
                      "tema": "Boj proti fašismu, odvaha, lidská solidarita, láska na prahu smrti a vědomí, že ztráta každého lidského života zasahuje celé lidstvo (motto J. Donna).",
                      "dej": "Americký dobrovolník a profesor španělštiny Robert Jordan dostane úkol vyhodit do povětří strategický most v týlu fašistů, čímž má podpořit republikánský útok. Během tří dnů a nocí žije v horách se skupinou španělských partyzánů (rozhodná Pilar, rozporuplný Pablo, věrný Anselmo) a prožije intenzivní lásku s traumatizovanou Marií. Přes zradu a ztráty se most podaří zničit, ale Jordan je při ústupu těžce zraněn. Posílá ostatní do bezpečí a sám čeká se samopalem na nepřítele, aby jim kryl záda.",
                      "prostredky": "Er-forma, děj soustředěný do tří dnů, vnitřní monology a retrospektivy, střídání napjaté akce s intimními a úvahovými pasážemi, stylizace španělské mluvy do angličtiny, úsporný dialog."
                    }
                  },
                  {
                    "nazev": "Stařec a moře",
                    "zanr": "novela",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "F. Vrba"
                    },
                    "detail": {
                      "druh": "Epika; novela (1952), za niž autor získal Pulitzerovu cenu.",
                      "tema": "Boj člověka s přírodou a s vlastními silami, lidská důstojnost a vytrvalost i v prohře; motivy samoty, stáří, odvahy a přátelství.",
                      "dej": "Starý kubánský rybář Santiago už 84 dní nic nechytil a ostatní ho považují za smolaře; věrný mu zůstává jen chlapec Manolin. Pětaosmdesátý den vypluje daleko na moře a na háček se mu chytí obrovský marlín. Tři dny a noci s rybou zápasí, až ji vyčerpaný zabije a přiváže k loďce. Cestou zpět rybu napadají žraloci; stařec s nimi bojuje, ale do přístavu doveze jen obrovskou kostru. Unavený usne a zdá se mu o lvech na africkém pobřeží. Myšlenka: „Člověk může být zničen, ale ne poražen.“",
                      "prostredky": "Er-forma s vnitřními monology (stařec mluví sám se sebou a s rybou), styl ledovce – krátké věty, úsporný jazyk, podstatné je skryto v podtextu, symbolika (marlín, žraloci, lvi), rybářská terminologie, jednoduchá chronologická kompozice."
                    }
                  },
                  {
                    "nazev": "Fiesta (I slunce vychází)",
                    "zanr": "román"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Meziválečná próza a drama",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Marcel Proust",
                "zivot": "1871–1922",
                "popis": "Francouzský prozaik, mistr psychologické analýzy, paměti a plynutí času.",
                "dila": [
                  {
                    "nazev": "Hledání ztraceného času",
                    "zanr": "románový cyklus (7 dílů)",
                    "poznamka": "motiv madlenky namočené v čaji vyvolávající vzpomínky"
                  }
                ]
              },
              {
                "jmeno": "Thomas Mann",
                "zivot": "1875–1955",
                "popis": "Německý prozaik, nositel Nobelovy ceny (1929), za nacismu v exilu (získal i československé občanství).",
                "dila": [
                  {
                    "nazev": "Buddenbrookovi",
                    "zanr": "rodinná kronika (román)",
                    "poznamka": "úpadek obchodnické rodiny"
                  },
                  {
                    "nazev": "Kouzelný vrch",
                    "zanr": "filozofický román",
                    "poznamka": "plicní sanatorium v Davosu"
                  },
                  {
                    "nazev": "Smrt v Benátkách",
                    "zanr": "novela"
                  }
                ]
              },
              {
                "jmeno": "James Joyce",
                "zivot": "1882–1941",
                "popis": "Irský spisovatel, průkopník moderního románu a metody proudu vědomí.",
                "dila": [
                  {
                    "nazev": "Odysseus",
                    "zanr": "experimentální román",
                    "poznamka": "jeden den (16. 6. 1904) Leopolda Blooma v Dublinu"
                  },
                  {
                    "nazev": "Dubliňané",
                    "zanr": "soubor povídek"
                  }
                ]
              },
              {
                "jmeno": "Franz Kafka",
                "zivot": "1883–1924",
                "popis": "Pražský německy píšící židovský spisovatel, zobrazoval úzkost, odcizení a bezmoc člověka; většina díla vydána posmrtně přítelem M. Brodem.",
                "dila": [
                  {
                    "nazev": "Proměna",
                    "zanr": "povídka (novela)",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "V. Kafka"
                    },
                    "detail": {
                      "druh": "Epika; povídka (novela) z roku 1915 s prvky absurdity a fantastiky.",
                      "tema": "Odcizení člověka, jeho osamělost a bezmoc; vztah jedince a rodiny, která ho přijímá jen jako zdroj příjmu; motivy viny, úzkosti a absurdity.",
                      "dej": "Obchodní cestující Řehoř Samsa, který živí rodiče a sestru Markétu, se jednoho rána probudí proměněn v obrovského brouka. Jeho starostí je zprvu jen to, že nestihne vlak do práce. Rodina je zděšena, zamkne ho v pokoji a postupně se mu odcizuje; jen sestra se o něj zpočátku stará. Otec ho zraní hozeným jablkem, které mu zůstane v krunýři. Rodina začne pracovat a pronajímá pokoje podnájemníkům. Když Řehoř vyleze za sestřinou hrou na housle, i ona prohlásí, že se ho musí zbavit. Řehoř v noci umírá. Rodina s úlevou odjíždí na výlet a plánuje budoucnost.",
                      "prostredky": "Er-forma s pohledem hlavní postavy, absurdní situace líčená věcným, úředně střízlivým jazykem, groteska, symbolika (proměna jako odcizení, jablko, zamčené dveře), chronologická kompozice ve třech částech, autobiografické prvky (vztah s otcem)."
                    }
                  },
                  {
                    "nazev": "Proces",
                    "zanr": "román",
                    "poznamka": "Josef K. je zatčen a odsouzen, aniž zná svou vinu"
                  },
                  {
                    "nazev": "Zámek",
                    "zanr": "román",
                    "poznamka": "zeměměřič K. se marně snaží proniknout do zámku"
                  },
                  {
                    "nazev": "Amerika (Nezvěstný)",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Michail Bulgakov",
                "zivot": "1891–1940",
                "popis": "Ruský prozaik a dramatik, lékař; jeho dílo bylo v SSSR zakazováno.",
                "dila": [
                  {
                    "nazev": "Mistr a Markétka",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Psí srdce",
                    "zanr": "satirická novela"
                  }
                ]
              },
              {
                "jmeno": "Francis Scott Fitzgerald",
                "zivot": "1896–1940",
                "popis": "Americký spisovatel jazzového věku, představitel ztracené generace.",
                "dila": [
                  {
                    "nazev": "Velký Gatsby",
                    "zanr": "román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "L. Dorůžka"
                    },
                    "detail": {
                      "druh": "Epika; společenský román (1925).",
                      "tema": "Rozpad amerického snu, prázdnota bohaté společnosti jazzového věku; motivy lásky, iluze, touhy po minulosti, peněz a společenského postavení.",
                      "dej": "Vypravěč Nick Carraway se roku 1922 přestěhuje do West Egg na Long Islandu. Jeho sousedem je záhadný boháč Jay Gatsby, který pořádá okázalé večírky jen proto, aby znovu získal svou dávnou lásku Daisy, nyní manželku hrubého boháče Toma Buchanana. Gatsby, který zbohatl pochybným způsobem, se s Daisy znovu sblíží, ta však nakonec zůstane u manžela. Daisy v Gatsbyho autě přejede Tomovu milenku Myrtle. Její manžel George Wilson, přesvědčen, že řidičem byl Gatsby, ho zastřelí a sám spáchá sebevraždu. Na Gatsbyho pohřeb téměř nikdo nepřijde.",
                      "prostredky": "Ich-forma vypravěče, který je zároveň účastníkem i pozorovatelem, retrospektiva, symbolika (zelené světlo na konci Daisyina mola, oči doktora Eckleburga, údolí popela), lyrické popisy, kontrast bohatství a morální prázdnoty."
                    }
                  }
                ]
              },
              {
                "jmeno": "William Faulkner",
                "zivot": "1897–1962",
                "popis": "Americký prozaik amerického Jihu, nositel Nobelovy ceny (1949), mistr proudu vědomí a rozbité chronologie.",
                "dila": [
                  {
                    "nazev": "Hluk a vřava",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Když jsem umírala",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Světlo v srpnu",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Bertolt Brecht",
                "zivot": "1898–1956",
                "popis": "Německý dramatik a režisér, tvůrce epického divadla se zcizovacím efektem, který má diváka nutit k přemýšlení.",
                "dila": [
                  {
                    "nazev": "Matka Kuráž a její děti",
                    "zanr": "epické drama",
                    "poznamka": "markytánka za třicetileté války ztratí všechny děti"
                  },
                  {
                    "nazev": "Třígrošová opera",
                    "zanr": "hra se zpěvy"
                  },
                  {
                    "nazev": "Kavkazský křídový kruh",
                    "zanr": "drama"
                  }
                ]
              },
              {
                "jmeno": "Antoine de Saint-Exupéry",
                "zivot": "1900–1944",
                "popis": "Francouzský letec a spisovatel, nezvěstný od průzkumného letu roku 1944.",
                "dila": [
                  {
                    "nazev": "Malý princ",
                    "zanr": "filozofická pohádka",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "Z. Stavinohová"
                    },
                    "detail": {
                      "druh": "Epika; filozofická pohádka (novela) s autorovými ilustracemi (1943).",
                      "tema": "Hledání pravých hodnot – přátelství, lásky a odpovědnosti; kritika světa dospělých, kteří zapomněli na podstatné věci.",
                      "dej": "Pilot nouzově přistane na Sahaře a potká malého prince z planetky B 612, kde zanechal svou milovanou, ale ješitnou růži. Princ vypráví o své cestě po planetkách, na nichž potkal podivné dospělé – krále, domýšlivce, pijana, byznysmena, lampáře a zeměpisce. Na Zemi se setká s hadem a liškou, která ho naučí, co znamená někoho si ochočit: „Správně vidíme jen srdcem. Co je důležité, je očím neviditelné.“ Princ pochopí odpovědnost za svou růži, nechá se uštknout hadem a vrátí se domů. Pilot opraví letadlo a vzpomíná.",
                      "prostredky": "Ich-forma vypravěče (pilota) a rámcová kompozice s vloženým vyprávěním prince, alegorie a symboly (růže = láska, liška = přátelství, planetky = lidské vlastnosti), jednoduchý jazyk, aforismy, epizodická stavba, ilustrace."
                    }
                  },
                  {
                    "nazev": "Noční let",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Země lidí",
                    "zanr": "soubor úvah a vzpomínek"
                  }
                ]
              },
              {
                "jmeno": "John Steinbeck",
                "zivot": "1902–1968",
                "popis": "Americký prozaik sociální tematiky, nositel Nobelovy ceny (1962).",
                "dila": [
                  {
                    "nazev": "O myších a lidech",
                    "zanr": "novela",
                    "poznamka": "přátelství dvou námezdních dělníků George a Lennieho",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Vendyš"
                    },
                    "detail": {
                      "druh": "Epika; sociálně-psychologická novela (1937).",
                      "tema": "Přátelství, osamělost a nenaplněný americký sen chudých námezdních dělníků za hospodářské krize; odpovědnost za druhého člověka.",
                      "dej": "Dva sezonní zemědělští dělníci – bystrý George Milton a obrovitý, ale mentálně zaostalý Lennie Small, který miluje hladit jemné věci a nezná vlastní sílu – sní o tom, že si jednou koupí vlastní malou farmu a budou chovat králíky. Nastoupí na ranč v Kalifornii, kde se však Lennie dostane do konfliktu s agresivním synem majitele Curleym. Když si Curleyova mladá žena nechá od Lennieho pohladit vlasy a vyděsí se, Lennie jí nechtěně zlomí vaz. Aby uchránil přítele před krutým lynčem, George mu naposledy vypráví o jejich vysněné farmě a sám ho z milosti zastřelí.",
                      "prostredky": "Kompozice připomínající divadelní hru (6 krátkých kapitol s výraznými dialogy a úspornými popisy), er-forma, hovorový jazyk a slang dělníků, kontrast dvou hlavních postav, tragická pointa."
                    }
                  },
                  {
                    "nazev": "Hrozny hněvu",
                    "zanr": "sociální román",
                    "poznamka": "rodina Joadových v době hospodářské krize"
                  },
                  {
                    "nazev": "Na východ od ráje",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "George Orwell",
                "zivot": "1903–1950",
                "popis": "Vlastním jménem Eric Arthur Blair, anglický novinář a spisovatel, bojovník proti totalitě (účastník španělské občanské války).",
                "dila": [
                  {
                    "nazev": "Farma zvířat",
                    "zanr": "alegorická novela (bajka)",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "G. Gossel"
                    },
                    "detail": {
                      "druh": "Epika; alegorická satirická novela – politická bajka (1945).",
                      "tema": "Zrada ideálů revoluce a vznik totalitní diktatury; alegorie na sovětský stalinismus; motivy moci, manipulace, propagandy a nerovnosti.",
                      "dej": "Zvířata na farmě pana Jonese se pod vlivem myšlenek starého kance Majora vzbouří a farmáře vyženou. Vedení převezmou prasata a zavedou sedm přikázání zvířetismu. Kanec Napoleon s pomocí psů vyžene svého soupeře Kuliše a nastolí diktaturu; propagandista Pištík obratně přepisuje dějiny i pravidla. Pracovitého koně Boxera, jehož heslem je „Budu pracovat ještě víc“, nechají prasata nakonec odvézt na jatka. Z přikázání zbude jediné: „Všechna zvířata jsou si rovna, ale některá jsou si rovnější.“ Prasata nakonec chodí po dvou a nelze je rozeznat od lidí.",
                      "prostredky": "Alegorie a bajka (zvířata představují historické postavy – Napoleon = Stalin, Kuliš = Trockij), satira, ironie, jednoduchý jazyk, hesla a přikázání, kruhová kompozice (od vlády lidí k vládě prasat, které se lidem podobají)."
                    }
                  },
                  {
                    "nazev": "1984",
                    "zanr": "antiutopický román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "E. Šimečková"
                    },
                    "detail": {
                      "druh": "Epika; antiutopický (dystopický) román (1949).",
                      "tema": "Varování před totalitní společností, která ovládá myšlení, jazyk, minulost i soukromí; motivy dozoru, manipulace, strachu, lásky a ztráty identity.",
                      "dej": "Winston Smith žije v Londýně ve státě Oceánie, kde vládne Strana a všudypřítomný Velký bratr sleduje občany přes obrazovky. Winston pracuje na Ministerstvu pravdy, kde přepisuje dějiny. Tajně si vede deník a naváže zakázaný milostný vztah s Julií. Důvěřuje O'Brienovi, kterého považuje za člena odboje, ten je však agentem Myšlenkové policie. Winston a Julie jsou zatčeni, na Ministerstvu lásky je Winston mučen a v místnosti 101 ze strachu z krys zradí Julii. Propuštěn jako zlomený člověk nakonec „miluje Velkého bratra“.",
                      "prostredky": "Er-forma, chmurná atmosféra, newspeak (oficiální zjednodušený jazyk), doublethink (dvojí myšlení), hesla Strany („Válka je mír, svoboda je otroctví, nevědomost je síla“), vložený text Goldsteinovy knihy, symbolika, pesimistický závěr."
                    }
                  }
                ]
              },
              {
                "jmeno": "Arthur Conan Doyle",
                "zivot": "1859–1930",
                "popis": "Skotský lékař a spisovatel, tvůrce slavného detektiva Sherlocka Holmese a doktora Watsona.",
                "dila": [
                  {
                    "nazev": "Pes baskervillský",
                    "zanr": "detektivní román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "F. Gel"
                    },
                    "detail": {
                      "druh": "Epika; detektivní román s prvky gotického hororu (1902).",
                      "tema": "Odhalení zločinu pomocí logiky a dedukce; střet pověry a nadpřirozena s racionálním rozumem; chamtivost po dědictví.",
                      "dej": "Po záhadné smrti sira Charlese Baskervilla na ponurých dartmoorských blatech hrozí nebezpečí jeho dědici siru Henrymu, neboť nad rodem podle pověsti visí kletba obřího pekelného psa. Sherlock Holmes pošle na zámek doktora Watsona, zatímco sám tajně vyšetřuje v přestrojení. Zjistí, že za kletbou stojí zdánlivě přátelský soused a přírodovědec Stapleton – tajný příbuzný Baskervillů, který chtěl získat dědictví a použil obřího psa natřeného fosforem. Holmes s Watsonem psa zastřelí a Stapleton zahyne v bažinách.",
                      "prostredky": "Ich-forma (vypravěč dr. Watson, vloženy jeho dopisy a deník), temná tajemná atmosféra blat, stupňované napětí, deduktivní metoda, logické rozuzlení na konci."
                    }
                  }
                ]
              },
              {
                "jmeno": "George Bernard Shaw",
                "zivot": "1856–1950",
                "popis": "Irský dramatik, kritik a satirik, nositel Nobelovy ceny za literaturu (1925), mistr duchaplných společenských komedií.",
                "dila": [
                  {
                    "nazev": "Pygmalion",
                    "zanr": "satirická konverzační komedie",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "K. Mušek a J. Čep"
                    },
                    "detail": {
                      "druh": "Drama; satirická konverzační komedie o pěti dějstvích (1913), předloha slavného muzikálu My Fair Lady.",
                      "tema": "Kritika britského třídního systému a společenských předsudků; síla jazyka a vzdělání, lidská důstojnost a nezávislost ženy.",
                      "dej": "Výstřední profesor fonetiky Henry Higgins se vsadí s plukovníkem Pickeringem, že během šesti měsíců naučí chudou, nevzdělanou londýnskou květinářku Lízu Doolittlovou mluvit a vystupovat tak dokonale, že ji na plese budou považovat za vévodkyni. Experiment se podaří, ale Higgins se k Líze chová bezohledně jako k pouhému předmětu sázky. Líza si uvědomí vlastní hodnotu, vzepře se mu a rozhodne se začít samostatný život.",
                      "prostredky": "Mytologická paralela s antickým sochařem Pygmalionem, vtipné a břitké dialogy, kontrast spisovné angličtiny a pouličního slangu (cockney), satira na snobství, otevřený konec."
                    }
                  }
                ]
              },
              {
                "jmeno": "Jean Giono",
                "zivot": "1895–1970",
                "popis": "Francouzský spisovatel z Provence, oslavující přírodu, prostý život a harmonii člověka s krajinou.",
                "dila": [
                  {
                    "nazev": "Muž, který sázel stromy",
                    "zanr": "filozofická povídka (podobenství)",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Reynek"
                    },
                    "detail": {
                      "druh": "Epika; filozofická povídka / podobenství (1953).",
                      "tema": "Síla vytrvalé, tiché a nezištné lidské práce; odpovědnost člověka za přírodu a schopnost jednotlivce proměnit svět k lepšímu.",
                      "dej": "Vypravěč při pěší cestě pustou, vyschlou krajinou francouzské Provence roku 1913 potká osamělého pastýře Elzéarda Bouffiera. Ten po ztrátě ženy a syna žije prostý život a každý den trpělivě zasadí sto žaludů a dalších semen stromů. Vypravěč se do kraje vrací po první i druhé světové válce a žasne nad proměnou: na místě vyprahlé pustiny vyrostly mohutné lesy, do potoků se vrátila voda a do opuštěných vesnic přišli zpět spokojení lidé – aniž tuší, že celý zázrak je dílem jediného skromného muže.",
                      "prostredky": "Ich-forma, klidný, poetický a věcný styl připomínající skutečnou reportáž, chronologické časové skoky přes desítky let, kontrast lidského ničení (války) a tiché tvořivosti."
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r3-ceska-mezivalecna",
        "nazev": "Česká literatura 1. poloviny 20. století",
        "obdobi": "1918 – 1945",
        "znaky": [
          "Po vzniku Československa (1918) nastává mimořádný rozkvět poezie: proletářská poezie (Wolker), původní český poetismus (Nezval, Seifert, Biebl), surrealismus i meditativní a spirituální lyrika (Halas, Holan, Zahradníček, Orten).",
          "Demokratický proud prózy (okruh Lidových novin – bratři Čapkové, Poláček, Bass) hájí humanismus, demokracii a varuje před zneužitím techniky a fašismem.",
          "Válečnou zkušenost zachycuje satirický román J. Haška (Švejk) i legionářská literatura (Medek, Kopta).",
          "Imaginativní próza (Vančura) pracuje s bohatým archaizujícím jazykem; psychologická (Havlíček, Hostovský) a sociální próza (Olbracht, Majerová) zkoumají nitro člověka i společenskou bídu.",
          "Avantgardní divadlo (Osvobozené divadlo V+W, D 34 E. F. Buriana) spojuje humor, hudbu, improvizaci a protifašistickou satiru."
        ],
        "skupiny": [
          {
            "nazev": "Proletářská poezie, poetismus a surrealismus",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Jiří Wolker",
                "zivot": "1900–1924",
                "popis": "Nejčelnější představitel proletářské poezie, autor sociálních balad; zemřel mladý na tuberkulózu.",
                "dila": [
                  {
                    "nazev": "Host do domu",
                    "zanr": "sbírka lyriky",
                    "poznamka": "pokorný, laskavý pohled na svět a obyčejné věci; Poštovní schránka",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika; básnická prvotina (1921), přechod od vitalismu k proletářské poezii.",
                      "tema": "Pokorná, chlapecky laskavá láska ke světu, obyčejným věcem, domovu a lidem; víra v dobro, bratrství a soucit s chudými.",
                      "dej": "Sbírka nemá souvislý děj; oslavuje všední předměty a okamžiky (Poštovní schránka, Kamna, Pokora, Věci, Svatý Kopeček). Závěrečná polytematická báseň Svatý Kopeček zachycuje návštěvu u prarodičů a představuje zlom směrem k sociálně angažované poezii.",
                      "prostredky": "Personifikace a oživování obyčejných věcí, jednoduché a něžné metafory, zdrobněliny, pravidelný i volný verš (v Svatém Kopečku vliv G. Apollinaira – pásmo), dětská naivita a optimismus."
                    }
                  },
                  {
                    "nazev": "Těžká hodina",
                    "zanr": "sbírka sociálních balad a lyriky",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; básnická sbírka proletářské poezie (1922).",
                      "tema": "Sociální nespravedlnost, chudoba, úděl dělníků a přerod chlapce v muže bojujícího za spravedlivý svět.",
                      "dej": "Sbírka spojuje sociální balady s tragickým koncem, v nichž viníkem není osud, ale společenská bída: Balada o očích topičových (topič Antonín ztratí při práci v elektrárně zrak, jeho oči se přemění ve světlo), Balada o nenarozeném dítěti (chudí milenci si nemohou dovolit dítě), Balada o snu (sen o lepším světě je třeba uskutečnit činem).",
                      "prostredky": "Žánr sociální balady, personifikace a oživování věcí, výrazné metafory, dialogy, kontrast chudoby a bohatství, pravidelný i nepravidelný verš, patos a apelativnost."
                    }
                  },
                  {
                    "nazev": "O milionáři, který ukradl slunce",
                    "zanr": "moderní pohádka"
                  }
                ]
              },
              {
                "jmeno": "Vítězslav Nezval",
                "zivot": "1900–1958",
                "popis": "Mimořádně plodný básník, zakladatel poetismu a hlavní představitel českého surrealismu, autor dramat i próz.",
                "dila": [
                  {
                    "nazev": "Pantomima",
                    "zanr": "sbírka poetistické poezie",
                    "poznamka": "obsahuje básnický cyklus Abeceda"
                  },
                  {
                    "nazev": "Edison",
                    "zanr": "lyricko-epická skladba (poetismus)",
                    "poznamka": "oslava lidské tvořivosti a vynalézavosti, motiv stesku a radosti",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; lyricko-epická básnická skladba – pásmo o pěti zpěvech (1928), vrchol českého poetismu.",
                      "tema": "Oslava lidské tvořivosti, práce, vynalézavosti a radosti ze života v kontrastu s pocitem stesku, úzkosti a sebevražednými myšlenkami.",
                      "dej": "Básník se v noci vrací přes pražský most domů a potkává přízrak – vlastního dvojníka, hráče a sebevraha. Jako protiklad této temné tísně si vybavuje život vynálezce Thomase Alvy Edisona, jeho vytrvalost, dobrodružství práce a chvíli, kdy rozsvítil žárovku a přemohl tmu. V závěru básník stín zapudí a vítězí vůle žít a tvořit.",
                      "prostredky": "Polytematické pásmo (volný proud asociací), pravidelný šestistopý trochej se sdruženým rýmem, absence interpunkce, refrénovité opakování veršů („Bylo tu však něco těžkého co drtí / smutek stesk a úzkost z života i smrti“), kontrasty světla a tmy."
                    }
                  },
                  {
                    "nazev": "Žena v množném čísle",
                    "zanr": "sbírka surrealistické poezie"
                  },
                  {
                    "nazev": "Praha s prsty deště",
                    "zanr": "sbírka surrealistické poezie"
                  },
                  {
                    "nazev": "Manon Lescaut",
                    "zanr": "veršované drama",
                    "poznamka": "volné zpracování románu abbé Prévosta, napsáno za okupace"
                  }
                ]
              },
              {
                "jmeno": "Jaroslav Seifert",
                "zivot": "1901–1986",
                "popis": "Jediný český nositel Nobelovy ceny za literaturu (1984); prošel proletářskou poezií a poetismem k intimní, vzpomínkové a občanské lyrice.",
                "dila": [
                  {
                    "nazev": "Město v slzách",
                    "zanr": "sbírka proletářské poezie"
                  },
                  {
                    "nazev": "Na vlnách TSF",
                    "zanr": "sbírka poetistické poezie",
                    "poznamka": "bezdrátová telegrafie, hravost, typografické experimenty",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika; básnická sbírka vrcholného českého poetismu (1925; TSF = bezdrátová telegrafie).",
                      "tema": "Hravost, radost ze života, láska, cestování, exotika, technické vynálezy a moderní velkoměsto (Paříž, přístavy, kavárny, cirkus).",
                      "dej": "Sbírka nemá souvislý děj; jednotlivé básně (např. Počítadlo, Rébus, Svatební cesta, Abeceda) jsou založeny na volných asociacích, obraznosti a smyslovém prožitku světa, zbaveném tíhy sociálních problémů.",
                      "prostredky": "Hravé experimenty s typografií a grafickou úpravou (spolupráce s K. Teigem), volný i pravidelný verš, slovní hříčky, nečekané metafory a přirovnání, lehkost a hudebnost."
                    }
                  },
                  {
                    "nazev": "Maminka",
                    "zanr": "sbírka intimní vzpomínkové lyriky"
                  },
                  {
                    "nazev": "Zhasněte světla",
                    "zanr": "sbírka lyriky (reakce na rok 1938)"
                  },
                  {
                    "nazev": "Všecky krásy světa",
                    "zanr": "memoáry"
                  }
                ]
              },
              {
                "jmeno": "Konstantin Biebl",
                "zivot": "1898–1951",
                "popis": "Básník proletářské poezie, poetismu a surrealismu, inspirovaný cestou do Indonésie (Jáva).",
                "dila": [
                  {
                    "nazev": "S lodí, jež dováží čaj a kávu",
                    "zanr": "sbírka poetistické lyriky",
                    "poznamka": "exotické motivy, vzpomínky na plavbu"
                  },
                  {
                    "nazev": "Nový Ikaros",
                    "zanr": "polytematická báseň (pásmo)",
                    "poznamka": "vzpomínky na válku, dětství a cesty"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Meditativní, spirituální a existenciální poezie",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "František Halas",
                "zivot": "1901–1949",
                "popis": "Básník melancholie, smrti, pomíjivosti a mravního vzdoru; osobitý drsný a hudebně neuhlazovaný verš.",
                "dila": [
                  {
                    "nazev": "Sépie",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Staré ženy",
                    "zanr": "lyrická skladba",
                    "poznamka": "litanie nad stářím a samotou"
                  },
                  {
                    "nazev": "Torzo naděje",
                    "zanr": "sbírka lyriky",
                    "poznamka": "reakce na mnichovskou zradu 1938"
                  }
                ]
              },
              {
                "jmeno": "Vladimír Holan",
                "zivot": "1905–1980",
                "popis": "Solitér české poezie, autor filozoficky náročné, tajemné a tragické lyriky; léta žil v ústraní na pražské Kampě.",
                "dila": [
                  {
                    "nazev": "Noc s Hamletem",
                    "zanr": "filozofická básnická skladba",
                    "poznamka": "noční dialog s Hamletem o smyslu umění a života"
                  },
                  {
                    "nazev": "Září 1938",
                    "zanr": "sbírka občanské lyriky"
                  },
                  {
                    "nazev": "Bolest",
                    "zanr": "sbírka lyriky"
                  }
                ]
              },
              {
                "jmeno": "Jan Zahradníček",
                "zivot": "1905–1960",
                "popis": "Významný katolický (spirituální) básník; v 50. letech komunistickým režimem odsouzen ve vykonstruovaném procesu.",
                "dila": [
                  {
                    "nazev": "Znamení moci",
                    "zanr": "básnická skladba",
                    "poznamka": "odpor proti totalitní moci, vydána až po roce 1989"
                  },
                  {
                    "nazev": "La Saletta",
                    "zanr": "básnická skladba"
                  },
                  {
                    "nazev": "Čtyři léta",
                    "zanr": "sbírka vězeňské poezie"
                  }
                ]
              },
              {
                "jmeno": "Jiří Orten",
                "zivot": "1919–1941",
                "popis": "Vlastním jménem Jiří Ohrenstein, židovský básník úzkosti, samoty a touhy po lásce; za okupace psal pod pseudonymy, zemřel po srážce s německou sanitkou.",
                "dila": [
                  {
                    "nazev": "Elegie",
                    "zanr": "cyklus devíti básní",
                    "poznamka": "Sedmá elegie (Píšu vám, Karino…)"
                  },
                  {
                    "nazev": "Čítanka jaro",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Ohnice",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Deníky (Modrá, Žíhaná, Červená kniha)",
                    "zanr": "deníky"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Demokratický proud (okruh Lidových novin)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Karel Čapek",
                "zivot": "1890–1938",
                "popis": "Nejvýznamnější český spisovatel meziválečné doby, dramatik, novinář a filozof pragmatismu, přítel T. G. Masaryka.",
                "dila": [
                  {
                    "nazev": "R.U.R. (Rossum's Universal Robots)",
                    "zanr": "vědeckofantastické drama (utopie)",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; kolektivní sci-fi drama o předehře a třech dějstvích (1920), které proslavilo slovo „robot“.",
                      "tema": "Varování před nekontrolovaným technickým pokrokem, odlidštěním a touhou člověka nahradit Boha; co činí člověka člověkem.",
                      "dej": "Továrna R.U.R. na dalekém ostrově vyrábí umělé lidi – Roboty, kteří vykonávají veškerou práci. Ředitel Domin přesvědčí Helenu Gloryovou, aby si ho vzala; Helena pak přiměje doktora Galla, aby Robotům vylepšil duši. Roboti se vzbouří, vyhladí lidstvo a ušetří jen stavitele Alquista, protože pracuje rukama. Recept na výrobu Robotů Helena spálila, takže i jim hrozí zánik. Alquist však na konci pozoruje dva Roboty, Primuse a Helenu, kteří k sobě cítí lásku – život bude pokračovat.",
                      "prostredky": "Spisovný dialogický jazyk, dynamické střídání scén, kontrast postav (racionální Domin × citlivá Helena × pokorný Alquist), alegorie, biblické motivy (nový Adam a Eva), humanistické vyznění."
                    }
                  },
                  {
                    "nazev": "Bílá nemoc",
                    "zanr": "protifašistické drama",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; protifašistická hra o třech dějstvích (1937).",
                      "tema": "Střet jednotlivce – humanisty – s totalitní válečnou diktaturou; motivy fanatismu, moci, zbrojení a mravní odpovědnosti.",
                      "dej": "Zemi ohrožuje smrtelná „bílá nemoc“ postihující lidi nad 45 let. Lékař chudých doktor Galén objeví lék, ale odmítá ho vydat bohatým a mocným, dokud státy nezaručí věčný mír. Diktátor Maršál připravuje útočnou válku, sám však onemocní. Pod tlakem dcery nakonec mír slíbí a povolá Galéna. Cestou k Maršálovi je ale doktor Galén ušlapán zfanatizovaným davem provolávajícím slávu válce a lahvičky s lékem jsou rozbity.",
                      "prostredky": "Kontrast dvou světů (lidský Galén × mocný Maršál a zbrojař baron Krüg), symbolika nemoci (nákaza fašismu a lhostejnosti), hovorové i řečnické pasáže, tragický a varovný závěr."
                    }
                  },
                  {
                    "nazev": "Matka",
                    "zanr": "protiválečné drama",
                    "poznamka": "matka, která přišla o muže i syny, nakonec posílá do obrany vlasti i nejmladšího Toniho"
                  },
                  {
                    "nazev": "Válka s mloky",
                    "zanr": "satirický sci-fi román (antiutopie)",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; satirický vědeckofantastický a antiutopický román (1936).",
                      "tema": "Alegorické varování před fašismem, lidskou chamtivostí, kolonialismem a lhostejností mocností k rostoucí hrozbě.",
                      "dej": "Kapitán van Toch objeví u tichomořského ostrova učenlivé mloky, kteří loví perly. Lidstvo je začne masově využívat jako levnou pracovní sílu, učí je mluvit a vyzbrojuje je. Mloků přibývá, sjednotí se pod vůdcem Chief Salamanderem a začnou odstřelovat pevniny, aby získali mělká moře pro svůj životní prostor. Lidé jim v touze po zisku ještě sami dodávají výbušniny. Román končí úvahou autora se sebou samým, zda mloky zastaví jejich vlastní rozkol.",
                      "prostredky": "Mozaiková (kolážová) kompozice – střídání vyprávění, novinových výstřižků, vědeckých zpráv a diplomatických protokolů, satira, ironie, parodie dobové politiky a rasových teorií, otevřený konec."
                    }
                  },
                  {
                    "nazev": "Krakatit",
                    "zanr": "román (utopie)",
                    "poznamka": "inženýr Prokop vynalezne ničivou trhavinu"
                  },
                  {
                    "nazev": "Povídky z jedné kapsy, Povídky z druhé kapsy",
                    "zanr": "soubor detektivních a psychologických povídek",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; dva soubory krátkých detektivních a psychologických povídek (1929).",
                      "tema": "Hledání pravdy, lidské spravedlnosti, zločinu a trestu v obyčejném životě; relativita lidského poznání a soucit s drobnými hříšníky.",
                      "dej": "Soubory obsahují přes 40 krátkých příběhů, často vyprávěných u stolu v přátelské společnosti (např. Případ dr. Mejzlíka – o roli náhody při dopadení zloděje; Jasnovidec; Šlépěj; Poslední soud – o rozdílu mezi lidským a božím soudem; Ukradený kaktus; Případ s dítětem). Místo geniálního detektiva tu záhady řeší obyčejní policisté, soudci i náhoda.",
                      "prostredky": "Často rámcová kompozice (vyprávění v hospodě či u krbu), živý hovorový jazyk, humor, ironie, noetický relativismus (každý vidí pravdu jinak), překvapivá a lidsky laskavá pointa."
                    }
                  },
                  {
                    "nazev": "Hordubal",
                    "zanr": "psychologický román",
                    "poznamka": "první díl noetické trilogie (dále Povětroň, Obyčejný život)"
                  }
                ]
              },
              {
                "jmeno": "Josef Čapek",
                "zivot": "1887–1945",
                "popis": "Malíř, grafik, spisovatel a bratr Karla Čapka; tvůrce slova „robot“, zahynul v koncentračním táboře Bergen-Belsen.",
                "dila": [
                  {
                    "nazev": "Povídání o pejskovi a kočičce",
                    "zanr": "pohádky pro děti"
                  },
                  {
                    "nazev": "Stín kapradiny",
                    "zanr": "baladická novela",
                    "poznamka": "dva pytláci na útěku po zabití hajného"
                  },
                  {
                    "nazev": "Kulhavý poutník",
                    "zanr": "filozofická próza"
                  },
                  {
                    "nazev": "Básně z koncentračního tábora",
                    "zanr": "sbírka lyriky (posmrtně)"
                  }
                ]
              },
              {
                "jmeno": "Eduard Bass",
                "zivot": "1888–1946",
                "popis": "Novinář Lidových novin, kabaretiér (Červená sedma) a prozaik.",
                "dila": [
                  {
                    "nazev": "Klapzubova jedenáctka",
                    "zanr": "humoristický román",
                    "poznamka": "jedenáct synů chalupníka tvoří neporazitelné fotbalové mužstvo"
                  },
                  {
                    "nazev": "Cirkus Humberto",
                    "zanr": "románová kronika",
                    "poznamka": "osudy cirkusové rodiny a zedníka Vaška Karase"
                  },
                  {
                    "nazev": "Lidé z maringotek",
                    "zanr": "soubor povídek"
                  }
                ]
              },
              {
                "jmeno": "Karel Poláček",
                "zivot": "1892–1945",
                "popis": "Novinář a humorista, mistr maloměstské satiry; zahynul v závěru války v nacistickém táboře.",
                "dila": [
                  {
                    "nazev": "Bylo nás pět",
                    "zanr": "humoristický román",
                    "poznamka": "klukovská dobrodružství Petra Bajzy a jeho kamarádů",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; humoristický román (napsán 1943 před autorovým odchodem do Terezína, vydán posmrtně 1946).",
                      "tema": "Laskavý pohled na dětství, klukovská přátelství a život na českém maloměstě za první republiky očima malého chlapce.",
                      "dej": "Syn majitele koloniálu Petr Bajza vypráví o svých každodenních dobrodružstvích se čtyřmi kamarády (Čeněk Jirsák, Antonín Bejval, Éda Kemlink a Josef Zilvar z chudobince). Kluci chodí do školy, vedou války s habrováky, chodí do biografu, sledují návštěvu cirkusu a tropí různé lumpárny, za které Petr dostává výprask od přísného, ale spravedlivého tatínka. V závěru Petr onemocní spálou a v horečce sní o fantastické cestě do Indie.",
                      "prostredky": "Ich-forma malého chlapce, mistrovský jazykový humor – směs dětské naivity, hovorové mluvy, nářečí a přebíraných knižních či dospělých frází, epizodická kompozice, jemná ironie maloměstských poměrů."
                    }
                  },
                  {
                    "nazev": "Muži v ofsajdu",
                    "zanr": "humoristický román",
                    "poznamka": "fanoušci fotbalových klubů Slavia a Viktoria Žižkov"
                  },
                  {
                    "nazev": "Okresní město",
                    "zanr": "románová pentalogie"
                  }
                ]
              },
              {
                "jmeno": "Zdeněk Jirotka",
                "zivot": "1911–2003",
                "popis": "Spisovatel, fejetonista Lidových novin a rozhlasový autor, mistr suchého anglického humoru v české literatuře.",
                "dila": [
                  {
                    "nazev": "Saturnin",
                    "zanr": "humoristický román",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; humoristický román (1942).",
                      "tema": "Oslava důvtipu, nadhledu a laskavého humoru v kontrastu s maloměšťáckým pokrytectvím a nudnými konvencemi.",
                      "dej": "Mladý pražský úředník si najme svérázného sluhu Saturnina, který mu převrátí klidný život naruby – přestěhuje ho na hausbót a svými nečekanými kousky mu pomáhá zbavit se vypočítavé tety Kateřiny a jejího nesnesitelného syna Milouše. Společně se slečnou Barborou, doktorem Vlachem a dědečkem stráví léto na venkovské vile, kterou odřízne povodeň. Všichni si krátí čas vyprávěním historek, dědeček odhalí tetinu chamtivost a vypravěč získá lásku slečny Barbory.",
                      "prostredky": "Ich-forma, suchý britský humor (inspirace J. K. Jeromem a P. G. Wodehousem), ironie, hyperbola, vtipné aforismy a přísloví tety Kateřiny, vložené příběhy, Kancelář pro uvádění románových příběhů na pravou míru."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Legionářská a válečná próza",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Jaroslav Hašek",
                "zivot": "1883–1923",
                "popis": "Bohém, novinář a satirik; prošel 1. světovou válkou, ruským zajetím i legiemi, autor světově proslulého protiválečného románu.",
                "dila": [
                  {
                    "nazev": "Osudy dobrého vojáka Švejka za světové války",
                    "zanr": "satirický protiválečný román (nedokončený – 4 díly)",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; humoristický a satirický protiválečný román (1921–1923, nedokončen pro autorovu smrt).",
                      "tema": "Zesměšnění absurdity války, rakousko-uherské armády, byrokracie a mocenského aparátu.",
                      "dej": "Obchodník se psy Josef Švejk, úředně prohlášený za „blba“, nadšeně rukuje do 1. světové války. Dostává se do blázince, do vězení, stane se sluhou opilého polního kuráta Katze a později nadporučíka Lukáše. Absurdní rozkazy plní s přehnanou, doslovnou horlivostí, čímž je obrací v nesmysl. Proslavila se jeho „budějovická anabáze“, kdy pěšky putuje kolem Českých Budějovic, i nekonečné historky ze života, kterými přivádí nadřízené k šílenství.",
                      "prostredky": "Epizodická (řetězová) kompozice, hovorová a obecná čeština, vulgarismy, německé výrazy a vojenský slang, satira, ironie, hyperbola, groteska, kontrasty vznešených frází a přízemní reality; slavné ilustrace Josefa Lady."
                    }
                  }
                ]
              },
              {
                "jmeno": "Rudolf Medek",
                "zivot": "1890–1940",
                "popis": "Generál československých legií v Rusku, spisovatel oslavující hrdinství legionářů.",
                "dila": [
                  {
                    "nazev": "Ohnivý drak",
                    "zanr": "román (první díl pentalogie Anabase)"
                  },
                  {
                    "nazev": "Plukovník Švec",
                    "zanr": "drama"
                  }
                ]
              },
              {
                "jmeno": "Josef Kopta",
                "zivot": "1894–1962",
                "popis": "Bývalý ruský legionář, prozaik zobrazující všední i tragickou stránku války.",
                "dila": [
                  {
                    "nazev": "Třetí rota",
                    "zanr": "legionářský román (trilogie)"
                  },
                  {
                    "nazev": "Hlídač č. 47",
                    "zanr": "psychologický román"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Imaginativní, psychologická a sociální próza",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Vladislav Vančura",
                "zivot": "1891–1942",
                "popis": "Lékař, vůdčí osobnost imaginativní prózy a první předseda Devětsilu; za účast v odboji popraven nacisty za heydrichiády.",
                "dila": [
                  {
                    "nazev": "Rozmarné léto",
                    "zanr": "humoristická novela",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; humoristická novela (1926), vrchol české imaginativní prózy.",
                      "tema": "Úsměvný pohled na klidný život tří přátel narušený příchodem kouzelníka a jeho krásné asistentky; motivy léta, snu, poklidné maloměstské nudy a lidské touhy.",
                      "dej": "V lázeňském městečku Krokovy Vary panuje deštivý červen. Tři stárnoucí přátelé – majitel říčních lázní Antonín Důra, kanovník Roch a major Hugo – tráví dny koupáním a vznešenými rozmluvami. Jejich poklid naruší příjezd potulného kouzelníka Arnoštka a jeho půvabné společnice Anny. Každý z přátel se jí postupně a neúspěšně dvoří, což vede ke komickým nehodám, zatímco paní Kateřina Důrová na oplátku krátce uteče s Arnoštkem. Když kouzelník odjede, vše se vrátí do starých kolejí.",
                      "prostredky": "Záměrný kontrast mezi banálními situacemi a vznešeným, archaizujícím, téměř biblickým jazykem (přechodníky, inverze, bohatá souvětí), humor a jemná ironie, er-forma, úvodní věta „Tento způsob léta zdá se mi poněkud nešťastným.“"
                    }
                  },
                  {
                    "nazev": "Markéta Lazarová",
                    "zanr": "baladický historický román",
                    "poznamka": "loupeživí rytíři ve středověku, divoká vášeň a láska",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; baladický historický román (1931), zfilmovaný Františkem Vláčilem.",
                      "tema": "Střet drsného pohanského pudového světa a křesťanské pokory; vášnivá láska, čest, loupežnictví a pomsta v raném středověku.",
                      "dej": "V zimní krajině středověkých Čech spolu soupeří loupeživé rody Kozlíka z Roháčku a chudého zemana Lazara. Kozlíkův syn Mikoláš unese Lazarovu dceru Markétu, původně zaslíbenou klášteru. Přes počáteční strach mezi nimi vzplane hluboká, divoká láska. Královské vojsko však Kozlíkův rod vyhubí – Kozlík i Mikoláš umírají. Markéta se vrací s dítětem k otci a vychovává syna spolu s dítětem Mikolášovy sestry Alexandry.",
                      "prostredky": "Imaginativní, poetizovaný a archaický jazyk, bohaté metafory, přechodníky a inverze, vypravěč přímo vstupující do děje a oslovující čtenáře i postavy, drsná a smyslná baladická atmosféra."
                    }
                  },
                  {
                    "nazev": "Pekař Jan Marhoul",
                    "zanr": "sociální román",
                    "poznamka": "dobrácký pekař rozdá vše potřebným a zchudne"
                  },
                  {
                    "nazev": "Obrazy z dějin národa českého",
                    "zanr": "historická próza (nedokončená)"
                  }
                ]
              },
              {
                "jmeno": "Jaroslav Havlíček",
                "zivot": "1896–1943",
                "popis": "Mistr české psychologické prózy, zobrazoval osudy lidí na maloměstě a duševní či rodové poruchy.",
                "dila": [
                  {
                    "nazev": "Petrolejové lampy",
                    "zanr": "psychologický román",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; psychologický román s prvky naturalismu (1935, definitivně 1944).",
                      "tema": "Nenaplněná touha po lásce a mateřství, manželství bez citu, dědičná a pohlavní nemoc, maloměstská morálka na přelomu 19. a 20. století.",
                      "dej": "Štěpa Kiliánová, energická, ale nepříliš pohledná dcera bohatého stavitele z Jilemnice, marně čeká na ženicha. Nakonec se provdá za svého bratrance, zkrachovalého a cynického bývalého důstojníka Pavla Malinu. Pavel si ji bere jen pro peníze, navíc trpí pokročilou syfilidou. Štěpa se o něj přes jeho krutost a postupující šílenství obětavě stará až do jeho smrti a smiřuje se se svým nelehkým osudem.",
                      "prostredky": "Er-forma s hlubokou psychologickou analýzou, kontrast vitální Štěpy a fyzicky i duševně rozpadajícího se Pavla, realisticko-naturalistické popisy, atmosféra podkrkonošského maloměsta."
                    }
                  },
                  {
                    "nazev": "Neviditelný",
                    "zanr": "psychologický román",
                    "poznamka": "rodinné prokletí a duševní choroba"
                  },
                  {
                    "nazev": "Helimadoe",
                    "zanr": "psychologický román"
                  }
                ]
              },
              {
                "jmeno": "Egon Hostovský",
                "zivot": "1908–1973",
                "popis": "Česko-židovský autor psychologických románů o vykořenění, samotě a cizincích; žil v emigraci v USA.",
                "dila": [
                  {
                    "nazev": "Žhář",
                    "zanr": "psychologický román"
                  },
                  {
                    "nazev": "Cizinec hledá byt",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Dobročinný večírek",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Ivan Olbracht",
                "zivot": "1882–1952",
                "popis": "Vlastním jménem Kamil Zeman, prozaik a novinář sociální a psychologické prózy, inspirovaný Podkarpatskou Rusí.",
                "dila": [
                  {
                    "nazev": "Nikola Šuhaj loupežník",
                    "zanr": "baladický román",
                    "poznamka": "legenda o nezranitelném zbojníkovi z Koločavy, který bohatým bral a chudým dával",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; baladický román (1933), inspirovaný skutečným zbojníkem z Podkarpatské Rusi.",
                      "tema": "Touha po svobodě, sociální bída Podkarpatské Rusi, vznik lidové legendy a zrada nejbližších pro peníze.",
                      "dej": "Nikola Šuhaj z horské vesnice Koločavy uteče za 1. světové války z rakouské armády. Podle lidové pověsti mu stará čarodějnice dala zázračnou větvičku, díky níž je nezranitelný kulkou. Po válce se vrací ke své krásné ženě Eržice, ale kvůli pronásledování četníky se stane zbojníkem, který bohatým bere a chudým dává. Když četníci vypíší vysokou odměnu, Nikolu i jeho bratra Juru zradí a sekerami zabijí jeho vlastní kamarádi.",
                      "prostredky": "Prolínání realistického obrazu drsné bídy s mýtem a lidovou legendou, lyrické popisy karpatské přírody, baladický tón, er-forma, ukrajinské a místní výrazy."
                    }
                  },
                  {
                    "nazev": "Golet v údolí",
                    "zanr": "soubor tří povídek",
                    "poznamka": "život ortodoxních Židů na Podkarpatské Rusi; O smutných očích Hany Karadžičové",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; soubor tří próz (dvě povídky – Zázrak s Julčou, Událost v mikve – a novela O smutných očích Hany Karadžičové, 1937).",
                      "tema": "Zanikající svět chudých ortodoxních Židů na Podkarpatské Rusi; střet přísných náboženských tradic s moderním světem a láskou.",
                      "dej": "V nejznámější novele O smutných očích Hany Karadžičové odejde židovská dívka Hana z chudé vesnice Polana do Ostravy, kde pozná moderní život a zamiluje se do nevěřícího Žida Ivo Karadžiče. Když se vrátí domů oznámit sňatek, ortodoxní komunita včetně její rodiny ji zavrhne a truchlí za ni jako za mrtvou. Hana odjíždí se svým mužem – získala svobodu, ale v jejích očích zůstává navždy smutek ze ztráty kořenů.",
                      "prostredky": "Er-forma, laskavý humor i tragický podtext, bohatý jazyk s výrazy z jidiš a hebrejštiny (golet = vyhnanství, mikve = rituální lázeň), plastický obraz zaniklé kultury."
                    }
                  },
                  {
                    "nazev": "Anna proletářka",
                    "zanr": "sociální román"
                  }
                ]
              },
              {
                "jmeno": "Marie Majerová",
                "zivot": "1882–1967",
                "popis": "Prozaička sociální a dělnické tematiky z Kladenska.",
                "dila": [
                  {
                    "nazev": "Siréna",
                    "zanr": "románová kronika",
                    "poznamka": "několik generací dělnické rodiny Hudcových na Kladně"
                  },
                  {
                    "nazev": "Havířská balada",
                    "zanr": "novela"
                  }
                ]
              },
              {
                "jmeno": "Marie Pujmanová",
                "zivot": "1893–1958",
                "popis": "Prozaička sociální a psychologické prózy.",
                "dila": [
                  {
                    "nazev": "Lidé na křižovatce",
                    "zanr": "sociální román (první díl trilogie)"
                  },
                  {
                    "nazev": "Předtucha",
                    "zanr": "psychologická novela"
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Avantgardní divadlo",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Osvobozené divadlo – Jiří Voskovec a Jan Werich",
                "zivot": "J. Voskovec 1905–1981, J. Werich 1905–1980",
                "popis": "Tvůrčí dvojice V+W (hudba Jaroslav Ježek); proslavili se improvizovanými předscénami, inteligentním humorem a protifašistickou satirou. Roku 1938 bylo divadlo zavřeno.",
                "dila": [
                  {
                    "nazev": "Vest pocket revue",
                    "zanr": "revue (1927)",
                    "poznamka": "první společný úspěch"
                  },
                  {
                    "nazev": "Osel a stín",
                    "zanr": "satirická hra",
                    "poznamka": "varování před demagogií a nástupem nacismu"
                  },
                  {
                    "nazev": "Balada z hadrů",
                    "zanr": "hra se zpěvy",
                    "poznamka": "inspirována F. Villonem"
                  },
                  {
                    "nazev": "Těžká Barbora",
                    "zanr": "protifašistická satirická hra"
                  },
                  {
                    "nazev": "Kat a blázen",
                    "zanr": "protifašistická satirická hra"
                  },
                  {
                    "nazev": "Caesar",
                    "zanr": "protifašistická satirická hra",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; avantgardní protifašistická satirická revue se zpěvy (1932), hudba Jaroslav Ježek.",
                      "tema": "Zesměšnění diktatury, válečného štváčství a politického populismu; varování před nástupem fašismu v Evropě 30. let.",
                      "dej": "V antickém Římě se stárnoucí diktátor Julius Caesar chystá vyvolat válku a nechat se korunovat císařem, zatímco spiklenci chystají atentát. Do vysoké politiky omylem zasahují dva prosťáčci – otroci Bulva a Papulus (hraní V+W), kteří se snaží přežít, vtipně komentují dění a nevědomky hatí plány mocných.",
                      "prostredky": "Historická maska pro aktuální politickou satiru (narážky na Mussoliniho a Hitlera), slovní hříčky, improvizované předscény, jazzové písně J. Ježka (Ezop a brabenec, Evropa volá), inteligentní dadaistický humor."
                    }
                  }
                ]
              },
              {
                "jmeno": "Emil František Burian (divadlo D 34)",
                "zivot": "1904–1959",
                "popis": "Režisér, hudební skladatel a dramatik, zakladatel avantgardního divadla D 34 (název se měnil podle roku – D 35 atd.), tvůrce voicebandu.",
                "dila": [
                  {
                    "nazev": "Inscenace a dramatizace v D 34",
                    "zanr": "avantgardní divadlo",
                    "poznamka": "Máj, Vojna, Krysař, Žebrácká opera; spojení slova, hudby, světla a projekce (theatergraph)"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "rocnik": 4,
    "nazev": "Světová a česká literatura po roce 1945",
    "kapitoly": [
      {
        "id": "r4-svetova-po-1945",
        "nazev": "Světová literatura 2. poloviny 20. století a současnost",
        "obdobi": "po roce 1945",
        "znaky": [
          "Literatura se vyrovnává s traumatem 2. světové války, holokaustem, atomovou hrozbou i sovětskými gulagy a studenou válkou.",
          "Existencialismus (Sartre, Camus) zkoumá svobodu, úzkost, odpovědnost a absurditu lidského bytí v hraničních situacích.",
          "Absurdní drama (Beckett, Ionesco) rozbíjí tradiční děj i dialog – jazyk ztrácí schopnost dorozumění, postavy uvízly v nesmyslném světě.",
          "Beat generation v USA (Kerouac, Ginsberg) a rozhněvaní mladí muži v Británii (Amis) se bouří proti konzumní a pokrytecké společnosti 50. let.",
          "Magický realismus (Márquez) propojuje každodenní realitu s mýtem a zázračnem; postmoderna (Eco, Nabokov) hraje s citacemi, žánry a více vrstvami čtení.",
          "Mohutný rozvoj sci-fi (Bradbury), fantasy (Tolkien) a hororu (King), které často nesou závažná společenská a filozofická témata."
        ],
        "skupiny": [
          {
            "nazev": "Reakce na 2. světovou válku a totalitu",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Boris Pasternak",
                "zivot": "1890–1960",
                "popis": "Ruský básník a prozaik, nositel Nobelovy ceny (1958), kterou byl sovětským režimem donucen odmítnout.",
                "dila": [
                  {
                    "nazev": "Doktor Živago",
                    "zanr": "román",
                    "poznamka": "osud lékaře a básníka na pozadí ruské revoluce a občanské války"
                  }
                ]
              },
              {
                "jmeno": "Robert Merle",
                "zivot": "1908–2004",
                "popis": "Francouzský spisovatel, autor psychologických a historických románů.",
                "dila": [
                  {
                    "nazev": "Smrt je mým řemeslem",
                    "zanr": "psychologický román",
                    "poznamka": "fiktivní zpověď velitele Osvětimi Rudolfa Langa (podle R. Hösse)",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "A. J. Liehm"
                    },
                    "detail": {
                      "druh": "Epika; psychologický válečný román (1952), inspirovaný životopisem velitele Osvětimi Rudolfa Hösse.",
                      "tema": "Zrod masového vraha skrze bezvýhradnou poslušnost, autoritářskou výchovu a byrokratické myšlení („banalita zla“).",
                      "dej": "Román sleduje život Rudolfa Langa od dětství pod krutým, fanaticky přísným otcem přes účast v 1. světové válce a vstup do NSDAP a SS až po jmenování velitelem koncentračního tábora Osvětim. Lang dostane rozkaz vybudovat továrnu na masové vyhlazování Židů. K úkolu přistupuje bez osobní nenávisti, čistě technicky a „svědomitě“ jako úředník plnící rozkaz, přičemž doma je vzorným otcem rodiny. Po válce je odsouzen a popraven, aniž do konce pochopí svou morální vinu.",
                      "prostredky": "Ich-forma (fiktivní zpověď), věcný, chladný a bezcitný styl zdůrazňující děsivý kontrast mezi technickou mluvou a rozsahem zločinů, chronologická kompozice."
                    }
                  }
                ]
              },
              {
                "jmeno": "Alexandr Solženicyn",
                "zivot": "1918–2008",
                "popis": "Ruský spisovatel a disident, vězeň sovětských pracovních táborů, nositel Nobelovy ceny (1970).",
                "dila": [
                  {
                    "nazev": "Jeden den Ivana Děnisoviče",
                    "zanr": "novela",
                    "poznamka": "všední den vězně v sovětském gulagu",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "S. Machonin"
                    },
                    "detail": {
                      "druh": "Epika; novela s autobiografickými prvky (1962), první otevřené svědectví o sovětských gulazích vydané v SSSR.",
                      "tema": "Přežití a uchování lidské důstojnosti v nelidských podmínkách sovětského pracovního tábora; nespravedlnost totalitního systému.",
                      "dej": "Novela zachycuje od budíčku po večerku jeden běžný, mrazivý zimní den vězně Ivana Děnisoviče Šuchova, který byl za války nespravedlivě odsouzen na deset let za údajnou špionáž po útěku z německého zajetí. Šuchov usiluje o každodenní drobnosti: vyhnout se korekci, sehnat přídavek kaše, uchránit kus chleba a dobře odvést zednickou práci na stavbě v krutém mrazu. Večer usíná spokojený – prožil „skoro šťastný“ den z tisíců podobných.",
                      "prostredky": "Er-forma těsně spjatá s vnitřním pohledem hlavní postavy, jednota času a místa (jeden den v táboře), syrový hovorový jazyk a táborový slang, nepatetický a věcný tón."
                    }
                  },
                  {
                    "nazev": "Souostroví Gulag",
                    "zanr": "literatura faktu (svědectví)",
                    "poznamka": "rozsáhlý obraz sovětského táborového systému"
                  }
                ]
              },
              {
                "jmeno": "Norman Mailer",
                "zivot": "1923–2007",
                "popis": "Americký prozaik a novinář, účastník bojů v Tichomoří.",
                "dila": [
                  {
                    "nazev": "Nazí a mrtví",
                    "zanr": "válečný román",
                    "poznamka": "americká četa na tichomořském ostrově za 2. světové války"
                  }
                ]
              },
              {
                "jmeno": "Joseph Heller",
                "zivot": "1923–1999",
                "popis": "Americký spisovatel, sám za 2. světové války letec v Itálii, autor proslulé černé válečné satiry.",
                "dila": [
                  {
                    "nazev": "Hlava XXII",
                    "zanr": "satirický protiválečný román"
                  }
                ]
              },
              {
                "jmeno": "William Styron",
                "zivot": "1925–2006",
                "popis": "Americký prozaik zabývající se otázkami viny, zla a morálního rozhodování.",
                "dila": [
                  {
                    "nazev": "Sophiina volba",
                    "zanr": "psychologický román",
                    "poznamka": "Polka Sophie poznamenaná hrůznou volbou mezi dvěma dětmi v Osvětimi",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "R. Nenadál"
                    },
                    "detail": {
                      "druh": "Epika; psychologický román s tématem holokaustu (1979).",
                      "tema": "Ničivý pocit viny přeživších holokaustu, absolutní zlo nacismu, zničující láska a otázka lidské paměti.",
                      "dej": "Mladý americký spisovatel Stingo se v roce 1947 v Brooklynu spřátelí s krásnou Polkou Sophií Zawistowskou, která přežila Osvětim, a jejím židovským milencem, geniálním, ale paranoidně schizofrenním Nathanem. Postupně se odhaluje Sophiina minulost až k nejstrašnějšímu tajemství: při příjezdu do Osvětimi ji sadistický esesman donutil vybrat si, které ze dvou dětí smí žít a které půjde do plynu – Sophie obětovala malou dceru Evu, a později přišla i o syna. Neschopna unést vinu a Nathanovo šílenství, spáchá s ním společnou sebevraždu.",
                      "prostredky": "Ich-forma vypravěče Stinga, prolínání časových rovin (poválečný New York × válka v Polsku a Osvětimi), postupné odkrývání tajemství (analytická kompozice), detailní psychologická analýza."
                    }
                  }
                ]
              },
              {
                "jmeno": "Patrick Ryan",
                "zivot": "1916–1997",
                "popis": "Britský spisovatel a humorista, autor slavné satirické parodie na válečné memoáry.",
                "dila": [
                  {
                    "nazev": "Jak jsem vyhrál válku",
                    "zanr": "humoristický protiválečný román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "F. Vrba"
                    },
                    "detail": {
                      "druh": "Epika; humoristický a satirický protiválečný román (1963).",
                      "tema": "Zesměšnění vojenského hrdinství, armádní byrokracie, tupého velení a absurdity 2. světové války.",
                      "dej": "Neschopný, naivní a směšně horlivý britský poručík Ernest Goodbody vede svou četu přes severní Afriku, Itálii, Francii až do Německa. Díky své neuvěřitelné hlouposti a sérii groteskních omylů neustále ohrožuje vlastní muže, ale shodou bláznivých náhod vždy přežije a nakonec se mu dokonce připíše zásluha za dobytí posledního neporušeného mostu přes Rýn.",
                      "prostredky": "Ich-forma (parodie patetických válečných memoárů generálů), typický britský suchý a černý humor, ironie, groteska, komický kontrast mezi Goodbodyho přesvědčením o vlastní genialitě a skutečností."
                    }
                  }
                ]
              },
              {
                "jmeno": "John Boyne",
                "zivot": "nar. 1971",
                "popis": "Irský spisovatel, proslulý románem zachycujícím hrůzy holokaustu dětskýma očima.",
                "dila": [
                  {
                    "nazev": "Chlapec v pruhovaném pyžamu",
                    "zanr": "válečný román (podobenství)",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Stuchlíková"
                    },
                    "detail": {
                      "druh": "Epika; válečný román s prvky podobenství (2006).",
                      "tema": "Hrůzy holokaustu nahlížené očima nevinného dítěte; přátelství přes hranice nenávisti a tragický kontrast dětské naivity a reality vyhlazovacího tábora.",
                      "dej": "Devítiletý Bruno, syn nacistického důstojníka, se z Berlína přestěhuje k domu u plotu, za kterým žijí lidé v „pruhovaných pyžamech“ (koncentrační tábor Osvětim, kterému Bruno říká Ou-Svíč). U plotu se tajně spřátelí se stejně starým židovským chlapcem Šmuelem. Před odjezdem rodiny se Bruno převlékne do pruhovaného mundúru a podleze plot, aby Šmuelovi pomohl hledat ztraceného otce. Oba chlapci se dostanou do pochodu vězňů a ruku v ruce zahynou v plynové komoře.",
                      "prostredky": "Er-forma z perspektivy dítěte, naivní jazyk a dětské komolení pojmů (Fýrer, Ou-Svíč), dramatická ironie (čtenář chápe hrůzu, kterou Bruno nechápe), silná kontrastní pointa."
                    }
                  }
                ]
              },
              {
                "jmeno": "Eva Weaverová",
                "zivot": "nar. 1966",
                "popis": "Německo-britská spisovatelka zabývající se lidskými osudy za 2. světové války.",
                "dila": [
                  {
                    "nazev": "Loutkář z ghetta",
                    "zanr": "historický válečný román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Balek"
                    },
                    "detail": {
                      "druh": "Epika; historický válečný román (2013).",
                      "tema": "Naděje, lidskost a síla umění uprostřed hrůz varšavského ghetta a války; dopad válečného traumatu na další generace a odpuštění.",
                      "dej": "První dějová linie sleduje nadaného židovského chlapce Miku, který po dědečkovi zdědí kabát s loutkami a ve varšavském ghettu svými představeními přináší radost dětem. Později je donucen hrát pro německého důstojníka Maxe. Druhá linie sleduje samotného Maxe na východní frontě, v sovětském zajetí a po letech jeho vnuka, který se snaží rozluštit dědečkovo tajemství a spojit minulost obou rodin.",
                      "prostredky": "Střídání dvou časových rovin a vypravěčských perspektiv (Mika a Max), silná symbolika loutek a kabátu jako nositelů paměti a naděje, emotivní a přístupný styl."
                    }
                  }
                ]
              },
              {
                "jmeno": "Bernhard Schlink",
                "zivot": "nar. 1944",
                "popis": "Německý právník a spisovatel, tematizující vyrovnávání poválečné generace s nacistickou vinou.",
                "dila": [
                  {
                    "nazev": "Předčítač",
                    "zanr": "psychologický román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "T. Kafka"
                    },
                    "detail": {
                      "druh": "Epika; psychologický román (1995).",
                      "tema": "Vina, hanba a vyrovnávání poválečné německé generace s holokaustem; střet lásky a morálního odsouzení, význam gramotnosti.",
                      "dej": "Patnáctiletý Michael Berg prožije v 50. letech vášnivý milostný poměr se starší tramvajovou průvodčí Hannou Schmitzovou, jíž musí před milováním nahlas předčítat knihy. Hanna náhle zmizí. Po letech ji student práv Michael znovu spatří na lavici obžalovaných jako bývalou dozorkyni koncentračního tábora. Michael pochopí její tajemství – Hanna je negramotná a ze studu raději přijme doživotní trest, než aby se přiznala, že zprávu nemohla napsat. Michael jí do vězení roky posílá nahrané kazety s literaturou, díky nimž se Hanna naučí číst; před propuštěním však spáchá sebevraždu.",
                      "prostredky": "Ich-forma, třídílná kompozice sledující velký časový oblouk, střízlivý, věcný a citově zdrženlivý styl, hluboké morální a právní otázky bez jednoduchých soudů."
                    }
                  }
                ]
              },
              {
                "jmeno": "Simon Mawer",
                "zivot": "1948–2025",
                "popis": "Britský spisovatel, autor mezinárodně úspěšného románu inspirovaného brněnskou vilou Tugendhat.",
                "dila": [
                  {
                    "nazev": "Skleněný pokoj",
                    "zanr": "historický a společenský román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "L. Novák"
                    },
                    "detail": {
                      "druh": "Epika; historický a společenský román (2009), inspirovaný historií brněnské vily Tugendhat.",
                      "tema": "Osudy střední Evropy 20. století (první republika, nacismus, holokaust, komunismus, rok 1989) zrcadlící se v historii jednoho výjimečného modernistického domu.",
                      "dej": "Na sklonku 20. let si bohatý židovský průmyslník Viktor Landauer a jeho žena Liesel nechají v československém městě (Brně) postavit avantgardní funkcionalistickou vilu od německého architekta von Abta s velkolepým Skleněným pokojem. Poklidný život a složité milostné vztahy (Liesel a její přítelkyně Hana) přeruší nástup nacismu – rodina musí uprchnout do exilu. Vila postupně slouží nacistickému ústavu, sovětským vojákům i socialistickému rehabilitačnímu středisku, až se do ní po pádu komunismu vrací stará Liesel a Hana.",
                      "prostredky": "Er-forma, prolnutí fiktivních osudů se skutečnými dějinami Československa, dům a jeho skleněná stěna jako hlavní symbol otevřenosti, paměti a dějinných zvratů, střídání časových rovin."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Existencialismus a absurdní drama",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Jean-Paul Sartre",
                "zivot": "1905–1980",
                "popis": "Francouzský filozof a spisovatel, hlavní představitel existencialismu; odmítl Nobelovu cenu (1964).",
                "dila": [
                  {
                    "nazev": "Zeď",
                    "zanr": "soubor povídek",
                    "poznamka": "titulní povídka o španělském republikánovi čekajícím na popravu"
                  },
                  {
                    "nazev": "Nevolnost",
                    "zanr": "filozofický román"
                  },
                  {
                    "nazev": "S vyloučením veřejnosti",
                    "zanr": "drama",
                    "poznamka": "„Peklo jsou ti druzí.“"
                  }
                ]
              },
              {
                "jmeno": "Albert Camus",
                "zivot": "1913–1960",
                "popis": "Francouzský spisovatel narozený v Alžírsku, nositel Nobelovy ceny (1957), autor filozofie absurdity a revolty.",
                "dila": [
                  {
                    "nazev": "Cizinec",
                    "zanr": "existenciální novela (román)"
                  },
                  {
                    "nazev": "Mor",
                    "zanr": "filozofický román",
                    "poznamka": "alegorie boje proti zlu a nacismu v městě Oranu"
                  },
                  {
                    "nazev": "Mýtus o Sisyfovi",
                    "zanr": "filozofický esej"
                  }
                ]
              },
              {
                "jmeno": "Samuel Beckett",
                "zivot": "1906–1989",
                "popis": "Irský dramatik a prozaik píšící francouzsky a anglicky, zakladatel absurdního dramatu, nositel Nobelovy ceny (1969).",
                "dila": [
                  {
                    "nazev": "Čekání na Godota",
                    "zanr": "absurdní drama"
                  },
                  {
                    "nazev": "Konec hry",
                    "zanr": "absurdní drama"
                  }
                ]
              },
              {
                "jmeno": "Eugène Ionesco",
                "zivot": "1909–1994",
                "popis": "Francouzský dramatik rumunského původu, průkopník absurdního dramatu, autor „antidramat“.",
                "dila": [
                  {
                    "nazev": "Plešatá zpěvačka",
                    "zanr": "absurdní drama",
                    "poznamka": "rozkad jazyka v banální anglické konverzaci"
                  },
                  {
                    "nazev": "Nosorožec",
                    "zanr": "absurdní drama",
                    "poznamka": "alegorie masového podlehnutí totalitě"
                  },
                  {
                    "nazev": "Židle",
                    "zanr": "absurdní drama"
                  }
                ]
              },
              {
                "jmeno": "Friedrich Dürrenmatt",
                "zivot": "1921–1990",
                "popis": "Švýcarský dramatik a prozaik, mistr groteskních a mravně provokativních her.",
                "dila": [
                  {
                    "nazev": "Návštěva staré dámy",
                    "zanr": "tragikomedie",
                    "poznamka": "miliardářka nabízí zchudlému městu bohatství výměnou za smrt bývalého milence"
                  },
                  {
                    "nazev": "Fyzikové",
                    "zanr": "groteskní komedie",
                    "poznamka": "odpovědnost vědců za zneužití objevů, děj v blázinci"
                  }
                ]
              },
              {
                "jmeno": "Tennessee Williams",
                "zivot": "1911–1983",
                "popis": "Americký dramatik z amerického Jihu, autor psychologických her o rodinných konfliktech a iluzích, dvojnásobný držitel Pulitzerovy ceny.",
                "dila": [
                  {
                    "nazev": "Kočka na rozpálené plechové střeše",
                    "zanr": "psychologické drama",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "drama",
                      "preklad": "M. Lukeš"
                    },
                    "detail": {
                      "druh": "Drama; americké psychologické drama o třech dějstvích (1955), oceněné Pulitzerovou cenou.",
                      "tema": "Rodinná přetvářka a lež („přelud“), chamtivost po dědictví, citová osamělost, potlačovaná sexualita a strach ze smrti.",
                      "dej": "Na bohaté jižanské plantáži se schází rodina k narozeninám umírajícího otce (Taťky), který netuší, že má nevyléčitelnou rakovinu. O jeho dědictví usiluje starší syn Gooper s manželkou Mae. Mladší, oblíbený syn Brick je však zlomený sebevraždou svého nejlepšího přítele Skippera, pije a odmítá svou vášnivou manželku Maggie („Kočku“). Během jediné dusné noci prasknou všechny rodinné lži a Maggie ve snaze zachránit manželství i dědictví oznámí smyšlené těhotenství.",
                      "prostredky": "Jednota místa a času (jeden pokoj během jednoho večera), vypjaté psychologické dialogy a dlouhé monology, dusná atmosféra amerického Jihu, symbolika „kočky na rozpálené plechové střeše“ (boj o přežití a lásku)."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Beat generation a rozhněvaní mladí muži",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Jack Kerouac",
                "zivot": "1922–1969",
                "popis": "Hlavní prozaik americké beat generation, zastánce spontánní prózy, cestování, jazzu a svobody.",
                "dila": [
                  {
                    "nazev": "Na cestě",
                    "zanr": "román",
                    "poznamka": "cesty Sala Paradise a Deana Moriartyho napříč Amerikou"
                  },
                  {
                    "nazev": "Dharmoví tuláci",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Allen Ginsberg",
                "zivot": "1926–1997",
                "popis": "Americký básník beat generation, kritik konzumu a konformismu; roku 1965 zvolen v Praze králem majálesu.",
                "dila": [
                  {
                    "nazev": "Kvílení",
                    "zanr": "básnická skladba (sbírka)",
                    "poznamka": "volný verš, dlouhé rytmické řádky, otevřenost a vzdor"
                  }
                ]
              },
              {
                "jmeno": "Lawrence Ferlinghetti",
                "zivot": "1919–2021",
                "popis": "Básník a nakladatel beatníků (knihkupectví a nakladatelství City Lights v San Franciscu).",
                "dila": [
                  {
                    "nazev": "Lunapark v hlavě",
                    "zanr": "sbírka lyriky"
                  },
                  {
                    "nazev": "Obrazy zmizelého světa",
                    "zanr": "sbírka lyriky"
                  }
                ]
              },
              {
                "jmeno": "Jerome David Salinger",
                "zivot": "1919–2010",
                "popis": "Americký prozaik, autor kultovního románu o dospívání a odporu proti přetvářce dospělých.",
                "dila": [
                  {
                    "nazev": "Kdo chytá v žitě",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Kingsley Amis",
                "zivot": "1922–1995",
                "popis": "Britský prozaik, nejznámější představitel skupiny rozhněvaných mladých mužů (Angry Young Men).",
                "dila": [
                  {
                    "nazev": "Šťastný Jim",
                    "zanr": "satirický román",
                    "poznamka": "mladý univerzitní asistent Jim Dixon proti akademickému snobství"
                  }
                ]
              },
              {
                "jmeno": "Ken Elton Kesey",
                "zivot": "1935–2001",
                "popis": "Americký spisovatel blízký beatnikům a kontrakultuře 60. let, kritik manipulace a potlačování svobody.",
                "dila": [
                  {
                    "nazev": "Vyhoďme ho z kola ven",
                    "zanr": "psychologický román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Kořán"
                    },
                    "detail": {
                      "druh": "Epika; psychologický román (1962), slavně zfilmovaný Milošem Formanem jako Přelet nad kukaččím hnízdem.",
                      "tema": "Střet svobodného jedince s represivní a manipulativní institucí (alegorie totalitní společnosti); lidská důstojnost, odvaha a přátelství.",
                      "dej": "Do psychiatrické léčebny ovládané chladnou a panovačnou vrchní sestrou Ratchedovou přichází živelný buřič Randle Patrick McMurphy, který předstírá duševní chorobu, aby unikl pracovnímu táboru. McMurphy postupně probouzí v ustrašených pacientech sebevědomí, organizuje výlet na ryby i tajný noční večírek. Po tragické sebevraždě mladého Billyho Bibbitana napadne sestru Ratchedovou a za trest podstoupí lobotomii. Jeho indiánský přítel, „hluchoněmý“ náčelník Bromden, ho z milosti udusí, vyrazí těžkým pultem okno a uteče na svobodu.",
                      "prostredky": "Ich-forma vypravěče náčelníka Bromdena (halucinace a metafora „Kombajnu“ jako odlidštěného systému), hovorový a expresivní jazyk, tragikomický tón, symbolika svobody."
                    }
                  }
                ]
              },
              {
                "jmeno": "William Golding",
                "zivot": "1911–1993",
                "popis": "Britský spisovatel a nositel Nobelovy ceny (1983), zkoumající temné stránky lidské přirozenosti.",
                "dila": [
                  {
                    "nazev": "Pán much",
                    "zanr": "antiutopický psychologický román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "H. Kovályová"
                    },
                    "detail": {
                      "druh": "Epika; antiutopický psychologický román – anti-robinsonáda (1954).",
                      "tema": "Křehkost lidské civilizace a demokracie; skrytá krutost a temná stránka lidské povahy, boj rozumu a řádu se surovou touhou po moci.",
                      "dej": "Během války ztroskotá na pustém tropickém ostrově letadlo s anglickými školáky. Chlapci si nejprve zvolí za vůdce rozumného Ralpha, který s pomocí chytrého, ale šikanovaného Čuňase prosazuje pořádek a udržování signálního ohně. Postupně však získává převahu agresivní Jack a jeho lovci. Strach z domnělé „obludy“ rozloží společenství; chlapci propadnou divošství, zabijí citlivého Simona i Čuňase a uspořádají štvanici na Ralpha. V poslední chvíli je na pláži zachrání britský námořní důstojník.",
                      "prostredky": "Er-forma, silná symbolika (lastura = demokracie a řád, Čuňasovy brýle = rozum, prasečí hlava na kůlu = Pán much / Belzebub – zlo v člověku), postupná gradace napětí a násilí, parodie dobrodružných románů pro mládež."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Magický realismus, postmoderna a sci-fi / fantasy",
            "oblast": "svetova",
            "autori": [
              {
                "jmeno": "Vladimir Nabokov",
                "zivot": "1899–1977",
                "popis": "Rusko-americký spisovatel, mistr jazykové virtuozity a literární hry, předchůdce postmoderny.",
                "dila": [
                  {
                    "nazev": "Lolita",
                    "zanr": "psychologický román",
                    "poznamka": "zpověď profesora Humberta Humberta posedlého dospívající dívkou"
                  }
                ]
              },
              {
                "jmeno": "Gabriel García Márquez",
                "zivot": "1927–2014",
                "popis": "Kolumbijský spisovatel, hlavní představitel magického realismu, nositel Nobelovy ceny (1982).",
                "dila": [
                  {
                    "nazev": "Sto roků samoty",
                    "zanr": "románová kronika",
                    "poznamka": "sedm generací rodu Buendíů ve fiktivním městečku Macondo"
                  },
                  {
                    "nazev": "Láska za časů cholery",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Kronika ohlášené smrti",
                    "zanr": "novela"
                  }
                ]
              },
              {
                "jmeno": "Umberto Eco",
                "zivot": "1932–2016",
                "popis": "Italský sémiotik, filozof a spisovatel, vůdčí představitel postmoderního románu.",
                "dila": [
                  {
                    "nazev": "Jméno růže",
                    "zanr": "postmoderní historický a detektivní román",
                    "poznamka": "františkán Vilém z Baskervillu vyšetřuje vraždy ve středověkém klášteře",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "Z. Frýbort"
                    },
                    "detail": {
                      "druh": "Epika; postmoderní historický a detektivní román (1980).",
                      "tema": "Hledání pravdy, moc vědění a cenzury, spor rozumu a dogmatismu (smích jako hrozba autoritě), středověké náboženské spory.",
                      "dej": "Roku 1327 přijíždí do severoitalského benediktinského opatství učený františkán Vilém z Baskervillu se svým mladým žákem Adsonem z Melku. Během sedmi dnů zde za záhadných okolností zemře několik mnichů. Vilém za pomoci logiky odhalí, že všechny vraždy souvisejí s tajným labyrintem klášterní knihovny a ztraceným druhým dílem Aristotelovy Poetiky o komedii a smíchu. Slepý knihovník Jorge z Burgosu knihu otrávil, aby ji skryl před lidmi; při konfrontaci strhne lampu a celá knihovna shoří.",
                      "prostredky": "Postmoderní mnohovrstevnost (detektivka + historický román + filozofický traktát), ich-forma (vzpomínky starého Adsona), rámcová kompozice rukopisu, latinské citace a intertextovost (odkazy na Sherlocka Holmese i Borgese), členění podle sedmi dnů a klášterních hodinek."
                    }
                  },
                  {
                    "nazev": "Foucaultovo kyvadlo",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Ray Bradbury",
                "zivot": "1920–2012",
                "popis": "Americký spisovatel sci-fi a fantasy s výrazným humanistickým poselstvím.",
                "dila": [
                  {
                    "nazev": "451 stupňů Fahrenheita",
                    "zanr": "antiutopický sci-fi román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "J. Emmerová"
                    },
                    "detail": {
                      "druh": "Epika; vědeckofantastický antiutopický román (1953); název udává teplotu, při níž hoří papír.",
                      "tema": "Varování před cenzurou, ztrátou kritického myšlení a pasivním konzumem masové zábavy; hodnota knih a lidské paměti.",
                      "dej": "V totalitní společnosti budoucnosti požárníci ohně nehasí, ale pálí zakázané knihy. Požárník Guy Montag vykonává práci bez přemýšlení, dokud nepotká zvídavou dívku Clarissu a nezažije upálení staré ženy s její knihovnou. Sám začne knihy tajně číst a schovávat. Když ho udá vlastní manželka Mildred, musí spálit svůj dům, zabije velitele Beattyho a uprchne z města. Přidá se k tulákům – „živým knihám“, z nichž si každý pamatuje jedno literární dílo, aby po zničení města válkou uchovali kulturu.",
                      "prostredky": "Er-forma, bohaté metafory ohně a světla, kontrast přetechnizovaného prázdného života a svobodného myšlení, dynamický děj, symbolika fénixe."
                    }
                  },
                  {
                    "nazev": "Marťanská kronika",
                    "zanr": "soubor sci-fi povídek"
                  }
                ]
              },
              {
                "jmeno": "John Ronald Reuel Tolkien",
                "zivot": "1892–1973",
                "popis": "Anglický jazykovědec a spisovatel, zakladatel moderní epické fantasy.",
                "dila": [
                  {
                    "nazev": "Hobit aneb Cesta tam a zase zpátky",
                    "zanr": "fantasy román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "F. Vrba"
                    },
                    "detail": {
                      "druh": "Epika; dobrodružný fantasy román (1937), úvod do mytologického světa Středozemě.",
                      "tema": "Proměna obyčejného, pohodlného jedince v odvážného hrdinu; přátelství, důvtip, varování před chamtivostí (dračí nemoc) a válkou.",
                      "dej": "Čaroděj Gandalf a třináct trpaslíků vedených Thorinem Pavézou přesvědčí poklidného hobita Bilba Pytlíka, aby se stal jejich „lupičem“ na výpravě k Osamělé hoře, kterou obsadil drak Šmak. Cestou Bilbo čelí zlobrům, skřetům a obřím pavoukům, v hádankovém souboji s Glumem získá kouzelný Prsten neviditelnosti a lstí přelstí lesní elfy. U Osamělé hory odhalí drakovo slabé místo, snaží se odvrátit krvavou Bitvu pěti armád a po všech zkouškách se vrací domů do Kraje jako změněný hobit.",
                      "prostredky": "Er-forma s laskavým, pohádkově vypravěčským tónem, propracovaná mytologie (mapy, runy, písně a hádanky), postupný přechod od lehčího pohádkového úvodu k vážnému epickému vyvrcholení."
                    }
                  },
                  {
                    "nazev": "Pán prstenů",
                    "zanr": "epická fantasy trilogie (Společenstvo Prstenu, Dvě věže, Návrat krále)"
                  },
                  {
                    "nazev": "Silmarillion",
                    "zanr": "mytologický cyklus Středozemě"
                  }
                ]
              },
              {
                "jmeno": "Stephen King",
                "zivot": "nar. 1947",
                "popis": "Americký spisovatel, nejúspěšnější moderní autor hororu, thrilleru a psychologické prózy.",
                "dila": [
                  {
                    "nazev": "Osvícení",
                    "zanr": "hororový román"
                  },
                  {
                    "nazev": "To",
                    "zanr": "hororový román"
                  },
                  {
                    "nazev": "Zelená míle",
                    "zanr": "román s prvky magického realismu"
                  },
                  {
                    "nazev": "Vykoupení z věznice Shawshank",
                    "zanr": "novela"
                  }
                ]
              },
              {
                "jmeno": "John Irving",
                "zivot": "nar. 1942",
                "popis": "Americký prozaik, mistr rozsáhlých humanistických románů s prvky černého humoru a závažnými etickými otázkami.",
                "dila": [
                  {
                    "nazev": "Pravidla moštárny",
                    "zanr": "společenský a psychologický román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "M. Košťál"
                    },
                    "detail": {
                      "druh": "Epika; rozsáhlý společenský a psychologický román (1985).",
                      "tema": "Hledání vlastního místa ve světě, etické dilema interrupcí, otcovství a odpovědnost; střet psaných pravidel s realitou lidského života.",
                      "dej": "Sirotek Homer Wells vyrůstá v sirotčinci v St. Cloud's v Maine pod vedením svérázného lékaře Wilbura Larche, který kromě porodů provádí tajné, tehdy nezákonné potraty a chce z Homera vychovat svého nástupce. Homer se s jeho praxí neztotožňuje, opustí sirotčinec a odejde pracovat na jablečnou farmu s mladým párem Candy a Wallym. Když Wally odejde do války a vrátí se ochrnutý, Homer s Candy prožije dlouhý tajný vztah. Po smrti doktora Larche a bolestných životních zkušenostech se Homer vrací do St. Cloud's, aby převzal jeho místo.",
                      "prostredky": "Er-forma, bohatá kronikářská stavba přes několik desetiletí, laskavý i černý humor, silná psychologie postav, opakující se motivy a symbolika pravidel vyvěšených v moštárně (která nikdo nečetl a nedodržoval)."
                    }
                  }
                ]
              },
              {
                "jmeno": "Paulo Coelho",
                "zivot": "nar. 1947",
                "popis": "Brazilský spisovatel, autor celosvětově populárních filozofických a duchovně laděných próz.",
                "dila": [
                  {
                    "nazev": "Alchymista",
                    "zanr": "filozofický alegorický román",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "P. Lidmilová"
                    },
                    "detail": {
                      "druh": "Epika; filozofický alegorický román / pohádka pro dospělé (1988).",
                      "tema": "Hledání vlastního životního poslání („Osobního příběhu“), odvaha jít za svým snem, naslouchání srdci a znamením světa.",
                      "dej": "Andaluský pastýř Santiago má opakující se sen o pokladu u egyptských pyramid. Prodá své stádo a vydá se do Afriky. Cestou je okraden, pracuje u obchodníka s křišťálem, pozná Angličana hledajícího alchymistu, v pouštní oáze se zamiluje do Fatimy a setká se se skutečným Alchymistou, který ho učí rozumět „Duši světa“. U pyramid zjistí, že skutečný poklad je zakopán doma ve Španělsku u kostelíka, kde sen poprvé měl – pravou hodnotou však byla samotná cesta.",
                      "prostredky": "Er-forma, jednoduchý a srozumitelný styl plný aforismů a životních mouder, alegorie, pohádkové a duchovní motivy, kruhová kompozice (cesta zpět domů)."
                    }
                  }
                ]
              },
              {
                "jmeno": "Arkadij a Boris Strugačtí",
                "zivot": "Arkadij 1925–1991, Boris 1933–2012",
                "popis": "Ruští bratři, nejvýznamnější autoři sovětské filozofické sci-fi.",
                "dila": [
                  {
                    "nazev": "Piknik u cesty (Stalker)",
                    "zanr": "filozofický sci-fi román (novela)",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "M. Uhlířová"
                    },
                    "detail": {
                      "druh": "Epika; filozofický sci-fi román / novela (1972), předloha kultovního filmu Andreje Tarkovského Stalker.",
                      "tema": "Setkání lidstva s nepochopitelným tajemstvím, lidská chamtivost a touha po štěstí; bezvýznamnost člověka ve vesmíru.",
                      "dej": "Po záhadné „Návštěvě“ mimozemšťanů zůstalo na Zemi šest nebezpečných Pásem plných smrtících anomálií a podivných artefaktů – jako odpadky po „pikniku u cesty“. Nelegální průvodci zvaní stalkeři do Pásma pronikají a vynášejí cenné předměty. Zkušený stalker Redrick Schuhart (Ryšoun) se nakonec vydá k legendární Zlaté kouli, která prý plní nejskrytější přání, aby vyléčil svou zmutovanou dceru. Za cenu smrti mladého společníka ke kouli dojde a v zoufalství vysloví jediné přání: „Štěstí pro všechny, zadarmo, a ať nikdo neodejde s prázdnou!“",
                      "prostredky": "Střídání ich-formy a er-formy, syrový hovorový jazyk, temná tajemná atmosféra Pásma, filozofická metafora (mimozemšťané si lidí vůbec nevšimli), otevřený závěr."
                    }
                  }
                ]
              },
              {
                "jmeno": "Andrzej Sapkowski",
                "zivot": "nar. 1948",
                "popis": "Polský spisovatel fantasy, autor světoznámé ságy o zaklínači Geraltovi z Rivie.",
                "dila": [
                  {
                    "nazev": "Zaklínač I. – Poslední přání",
                    "zanr": "soubor fantasy povídek",
                    "maturita": {
                      "okruh": 3,
                      "oblast": "svetova",
                      "forma": "proza",
                      "preklad": "S. Komárek a J. Pilch"
                    },
                    "detail": {
                      "druh": "Epika; soubor fantasy povídek s rámcovým příběhem (1993), úvodní kniha ságy o zaklínači.",
                      "tema": "Relativita dobra a zla („menší zlo“), lidská intolerance vůči odlišnosti, osud, láska a přátelství; dekonstrukce klasických pohádek.",
                      "dej": "Rámcový příběh Hlas rozumu zachycuje zaklínače Geralta z Rivie – mutanta a nájemného lovce nestvůr – jak se zotavuje ve svatyni bohyně Melitelé a vzpomíná na své zakázky. V jednotlivých povídkách (Zaklínač, Zrnko pravdy, Menší zlo, Otázka ceny, Konec světa, Poslední přání) se střetává se strigou, prokletým netvorem, čarodějkou Yennefer i lidskou krutostí, která často převyšuje zrůdnost samotných monster.",
                      "prostredky": "Rámcová kompozice, er-forma, spojení epické fantasy s ironií a moderními dialogy, parodické parafráze známých pohádek (Kráska a zvíře, Sněhurka), slovanské mytologické motivy, morální nejednoznačnost postav."
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r4-ceska-1945-1989",
        "nazev": "Česká literatura 2. poloviny 20. století (1945–1989)",
        "obdobi": "1945 – 1989",
        "znaky": [
          "Po roce 1945 dominuje reflexe války, okupace a holokaustu (Drda, Weil, Lustig, Fuks, Ota Pavel); po únoru 1948 nastupuje cenzura a socialistický realismus.",
          "V 60. letech nastává uvolnění: vrcholná díla české prózy (Hrabal, Kundera, Škvorecký) i rozkvět divadel malých forem (Na zábradlí, Semafor, Divadlo Járy Cimrmana).",
          "Po srpnu 1968 a nástupu normalizace se literatura dělí na tři proudy: oficiální, samizdatovou (Edice Petlice, Expedice) a exilovou (68 Publishers v Torontu, Index).",
          "Významnou roli v odporu proti totalitě hrají absurdní drama a Charta 77 (Havel, Vaculík), písničkáři (Kryl) a underground (Jirous, Bondy)."
        ],
        "skupiny": [
          {
            "nazev": "Reakce na 2. světovou válku a holokaust (40. – 60. léta)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Jan Drda",
                "zivot": "1915–1970",
                "popis": "Prozaik a dramatik; po válce zachytil hrdinství obyčejných lidí za okupace.",
                "dila": [
                  {
                    "nazev": "Němá barikáda",
                    "zanr": "soubor povídek",
                    "poznamka": "Vyšší princip, Včelař, Němá barikáda"
                  },
                  {
                    "nazev": "Hrátky s čertem",
                    "zanr": "pohádková komedie"
                  }
                ]
              },
              {
                "jmeno": "Jiří Weil",
                "zivot": "1900–1959",
                "popis": "Česko-židovský prozaik; za války přežil v ilegalitě poté, co předstíral sebevraždu.",
                "dila": [
                  {
                    "nazev": "Život s hvězdou",
                    "zanr": "psychologický román",
                    "poznamka": "úředník Josef Roubíček v okupované Praze před transportem"
                  },
                  {
                    "nazev": "Na střeše je Mendelssohn",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Arnošt Lustig",
                "zivot": "1926–2011",
                "popis": "Spisovatel, který přežil Terezín, Osvětim a Buchenwald; celoživotním tématem byl holokaust a lidská důstojnost v krajní situaci.",
                "dila": [
                  {
                    "nazev": "Modlitba pro Kateřinu Horovitzovou",
                    "zanr": "novela",
                    "poznamka": "skupina bohatých židovských zajatců a mladá tanečnice, která se v posledním okamžiku vzepře",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; psychologická novela s tématem holokaustu (1964), inspirovaná skutečnou událostí z roku 1943.",
                      "tema": "Cynismus a podvod nacistické mašinerie, strach a iluze obětí versus morální hrdinství jedince v posledním okamžiku života.",
                      "dej": "Skupina dvaceti bohatých židovských obchodníků s americkým pasem je zajata v Itálii. Nacistický důstojník Bedřich Brenske jim slibuje výměnu za německé zajatce a postupně z nich pod různými záminkami vyláká veškeré jejich peníze ze švýcarských bank. V Osvětimi se ke skupině na přímluvu jednoho z nich připojí krásná mladá tanečnice Kateřina Horovitzová. Vlak však nakonec končí v plynových komorách. Zatímco muži pasivně doufají v zázrak, Kateřina v šatně před smrtí vytrhne esesmanovi pistoli a zastřelí ho, čímž se vzepře ponížení.",
                      "prostredky": "Er-forma, napínavé a zdvořile chladné dialogy skrývající děsivou lež (Brenske), symbolika židovských modliteb a rituálů, dramatická gradace k závěrečné vzpouře."
                    }
                  },
                  {
                    "nazev": "Démanty noci",
                    "zanr": "soubor povídek"
                  },
                  {
                    "nazev": "Noc a naděje",
                    "zanr": "soubor povídek"
                  }
                ]
              },
              {
                "jmeno": "Ladislav Fuks",
                "zivot": "1923–1994",
                "popis": "Mistr psychologické prózy s groteskními a hororovými prvky, tematizoval strach, manipulaci a holokaust.",
                "dila": [
                  {
                    "nazev": "Spalovač mrtvol",
                    "zanr": "psychologický hororový román (novela)",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; psychologický román s prvky hororu a černé grotesky (1967).",
                      "tema": "Proměna zdánlivě spořádaného maloměšťáka ve fanatického nacistického vraha; manipulace, pokrytectví a zlo skryté za zdvořilou maskou.",
                      "dej": "Zaměstnanec pražského krematoria Karel Kopfrkingl je navenek vzorný manžel a otec dvou dětí, který mluví něžně o „spáse duší“ v pecích. Na sklonku 30. let podlehne nacistické ideologii a příteli Willimu. Aby si zajistil kariéru a „očistil“ rodinu s částečně židovským původem, oběsí svou ženu Lakmé a ubije syna Miliho; dceru Zinu jen těsně nezabije. Zcela propadá šílené představě, že je vyvoleným spasitelem lidstva, a je pověřen řízením vyhlazovacích pecí.",
                      "prostredky": "Er-forma prolnutá polopřímou řečí Kopfrkingla, děsivý kontrast mezi jeho uhlazeným, zdrobnělinami nabitým jazykem a zrůdnými činy, opakující se motivy (panoptikum, tibetská kniha, černovlasý muž), gradace šílenství."
                    }
                  },
                  {
                    "nazev": "Pan Theodor Mundstock",
                    "zanr": "psychologický román",
                    "poznamka": "židovský úředník se systematicky připravuje na transport"
                  }
                ]
              },
              {
                "jmeno": "Ota Pavel",
                "zivot": "1930–1973",
                "popis": "Vlastním jménem Otto Popper, sportovní novinář a laskavý vypravěč autobiografických povídek z dětství a přírody.",
                "dila": [
                  {
                    "nazev": "Smrt krásných srnců",
                    "zanr": "soubor autobiografických povídek",
                    "poznamka": "tatínek Leo Popper, Křivoklátsko, válka a transport bratrů",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; soubor sedmi autobiografických vzpomínkových povídek (1971).",
                      "tema": "Láska k rodině a české přírodě (Křivoklátsko, řeka Berounka), tatínkova životní vitalita a krutý zásah nacistické okupace a holokaustu do šťastného dětství.",
                      "dej": "Vypravěč vzpomíná na své dětství před válkou a za protektorátu v rodině židovského obchodního cestujícího Lea Poppera – nezkrotného snílka, nadšeného rybáře a obchodníka firmy Elektrolux (povídky Nejdražší ve střední Evropě, Ve službách Švédska, Kapři pro wehrmacht). V titulní povídce tatínek s nasazením života a s pomocí psa Holana upytlačí v německé oboře srnce, aby dobře nakrmil své starší syny Huga a Jiřího před jejich odjezdem do koncentračního tábora.",
                      "prostredky": "Ich-forma, laskavý humor prolínající se s hlubokým smutkem a tragikou, prostý, poetický a citově vřelý jazyk, živá přímá řeč, oslava přírody."
                    }
                  },
                  {
                    "nazev": "Jak jsem potkal ryby",
                    "zanr": "soubor povídek"
                  },
                  {
                    "nazev": "Dukla mezi mrakodrapy",
                    "zanr": "sportovní reportáž"
                  }
                ]
              },
              {
                "jmeno": "František Hrubín",
                "zivot": "1910–1971",
                "popis": "Básník, dramatik, překladatel a autor literatury pro děti; v 60. letech významná osobnost kulturního uvolnění.",
                "dila": [
                  {
                    "nazev": "Romance pro křídlovku",
                    "zanr": "lyricko-epická skladba",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika a epika; lyricko-epická básnická skladba (1962).",
                      "tema": "První milostné vzplanutí, mládí, vzpomínka a kontrast mezi krásou lásky a blízkostí smrti.",
                      "dej": "Básník vzpomíná na léto roku 1930 v Posázaví, kdy jako dvacetiletý student (František) prožil krátkou, vášnivou lásku ke krásné světské dívce Terině od kolotočů. Zatímco doma se stará o umírajícího dědečka a čelí náklonnosti zralé Tonky, bojuje o Terinu se žárlivým Viktorem. Terina nakonec odjíždí a za války umírá; po letech se básníkovi celá vzpomínka vrací při zvuku křídlovky.",
                      "prostredky": "Mnohovrstevná retrospektivní kompozice (prolínání tří časových rovin – 1930, 1933 a 1961), hudebnost verše, střídání pravidelného a volného verše, bohaté smyslové metafory, symbolika křídlovky a letní noci."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "60. léta a normalizace (oficiální, samizdatová a exilová literatura)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Bohumil Hrabal",
                "zivot": "1914–1997",
                "popis": "Jeden z nejvýznamnějších českých prozaiků 20. století; tvůrce postav „pábitelů“ a proudu řeči inspirovaného hospodským vyprávěním.",
                "dila": [
                  {
                    "nazev": "Ostře sledované vlaky",
                    "zanr": "novela",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; novela (1965); filmová adaptace Jiřího Menzela získala Oscara.",
                      "tema": "Dospívání mladého muže, první láska a nečekané hrdinství v závěru 2. světové války; prolínání všední intimity s velkými dějinami.",
                      "dej": "Mladý výpravčí Miloš Hrma pracuje na malé železniční stanici v únoru 1945. Trápí ho vlastní nejistota a neúspěch s dívkou Mášou, kvůli němuž se pokusil o sebevraždu. Na stanici působí také záletný výpravčí Hubička, který udržuje styk s odbojem. Po noci se spojkou Viktorií Freie Miloš získá sebevědomí a rozhodne se splnit sabotážní úkol za Hubičku: shodí ze semaforu bombu na německý muniční vlak. Německý voják ho při tom postřelí a Miloš umírá v okamžiku výbuchu vlaku.",
                      "prostredky": "Ich-forma, retrospektivní pasáže o rodině, hovorový a ironický jazyk, kontrast komických a tragických motivů, civilní a nepatetické pojetí hrdinství."
                    }
                  },
                  {
                    "nazev": "Postřižiny",
                    "zanr": "vzpomínková novela",
                    "poznamka": "nymburský pivovar, maminka a strýc Pepin"
                  },
                  {
                    "nazev": "Obsluhoval jsem anglického krále",
                    "zanr": "román",
                    "poznamka": "číšník Jan Dítě na pozadí proměn 20. století",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; pikareskní společenský román (napsán 1971, oficiálně v ČSSR až 1989).",
                      "tema": "Touha malého člověka po bohatství a uznání na pozadí velkých dějin 20. století; marnost majetku a pozdní nalezení vnitřního klidu.",
                      "dej": "Malý, ctižádostivý číšník Jan Dítě postupuje z venkovských hospod až do luxusních pražských hotelů, obdivuje bohatství a sbírá zkušenosti. Za protektorátu se ožení s fanatickou Němkou Lízou, získá obrovské jmění v podobě cenných známek a po válce si koupí vlastní vysněný hotel. Po únoru 1948 mu jej komunisté znárodní a pošlou ho do vězení mezi bývalé milionáře. Po propuštění pracuje jako cestář v opuštěném pohraničí, kde konečně pochopí pravý smysl života a sepíše svůj příběh.",
                      "prostredky": "Ich-forma, charakteristický hrabalovský proud řeči a dlouhá souvětí („pábitelské“ vyprávění), prolínání humoru, erotiky a tragiky, refrénovité oslovení čtenáře („Dávejte pozor, co vám teďka řeknu“)."
                    }
                  },
                  {
                    "nazev": "Příliš hlučná samota",
                    "zanr": "novela",
                    "poznamka": "balič starého papíru Haňťa zachraňuje vzácné knihy před lisem"
                  }
                ]
              },
              {
                "jmeno": "Milan Kundera",
                "zivot": "1929–2023",
                "popis": "Světově proslulý prozaik a esejista; od roku 1975 žil v exilu ve Francii, pozdní díla psal francouzsky.",
                "dila": [
                  {
                    "nazev": "Žert",
                    "zanr": "román",
                    "poznamka": "Ludvík Jahn zničený v 50. letech kvůli neuvážené pohlednici",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; psychologický a společenský román (1967).",
                      "tema": "Absurdita a krutost komunistické totality 50. let, ztráta iluzí, marnost pomsty a ironie dějin.",
                      "dej": "Student Ludvík Jahn pošle své vážné, politicky zapálené přítelkyni Markétě z legrace provokativní pohlednici: „Optimismus je opium lidstva! Zdravý duch páchne blbostí. Ať žije Trockij!“ Kvůli tomuto žertu je vyloučen ze strany i z vysoké školy a stráví roky v trestném pracovním praporu (PTP). Po patnácti letech se rozhodne pomstít hlavnímu viníkovi svého vyloučení, Pavlu Zemánkovi, tím, že svede jeho ženu Helenu. Pomsta se ale obrátí v trapnou grotesku – Zemánek už manželku dávno nemiluje a Ludvíkova pomsta mu jen pomůže.",
                      "prostredky": "Polyfonní kompozice – čtyři vypravěči v ich-formě (Ludvík, Helena, Jaroslav, Kostka) ukazují stejné události z různých úhlů, esejistické úvahy o folkloru a dějinách, ironie a skepticismus."
                    }
                  },
                  {
                    "nazev": "Směšné lásky",
                    "zanr": "soubor povídek"
                  },
                  {
                    "nazev": "Nesnesitelná lehkost bytí",
                    "zanr": "filozofický román",
                    "poznamka": "Tomáš, Tereza, Sabina a Franz v období pražského jara a normalizace"
                  },
                  {
                    "nazev": "Nesmrtelnost",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Josef Škvorecký",
                "zivot": "1924–2012",
                "popis": "Prozaik, milovník jazzu a zakladatel exilového nakladatelství 68 Publishers v Torontu (se ženou Zdenou Salivarovou).",
                "dila": [
                  {
                    "nazev": "Zbabělci",
                    "zanr": "román",
                    "poznamka": "konec války v květnu 1945 očima mladého jazzmana Dannyho Smiřického"
                  },
                  {
                    "nazev": "Tankový prapor",
                    "zanr": "satirický román",
                    "poznamka": "nesmyslnost komunistické vojny v 50. letech"
                  },
                  {
                    "nazev": "Prima sezóna",
                    "zanr": "soubor povídek"
                  },
                  {
                    "nazev": "Příběh inženýra lidských duší",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Ludvík Vaculík",
                "zivot": "1926–2015",
                "popis": "Prozaik, fejetonista, autor manifestu Dva tisíce slov (1968) a zakladatel samizdatové Edice Petlice.",
                "dila": [
                  {
                    "nazev": "Sekyra",
                    "zanr": "román",
                    "poznamka": "střet syna s otcem – přesvědčeným komunistou"
                  },
                  {
                    "nazev": "Český snář",
                    "zanr": "deníkový román",
                    "poznamka": "obraz života českých disidentů na přelomu 70. a 80. let"
                  }
                ]
              },
              {
                "jmeno": "Pavel Kohout",
                "zivot": "nar. 1928",
                "popis": "Dramatik a prozaik, původně nadšený stoupenec režimu, později disident, signatář Charty 77 a exulant.",
                "dila": [
                  {
                    "nazev": "Katyně",
                    "zanr": "groteskní román"
                  },
                  {
                    "nazev": "Kde je zakopán pes",
                    "zanr": "memoáry"
                  },
                  {
                    "nazev": "August August, august",
                    "zanr": "drama"
                  }
                ]
              },
              {
                "jmeno": "Václav Kaplický",
                "zivot": "1895–1982",
                "popis": "Prozaik a publicista, autor historických románů s tématem boje proti fanatismu a bezpráví.",
                "dila": [
                  {
                    "nazev": "Kladivo na čarodějnice",
                    "zanr": "historický román",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; historický román (1963), inspirovaný skutečnými čarodějnickými procesy na Šumpersku a Velkolosinsku v 17. století.",
                      "tema": "Fanatismus, zneužití moci, manipulace a vykonstruované procesy (zároveň skrytá alegorie na komunistické politické procesy 50. let); osobní statečnost v boji proti bezpráví.",
                      "dej": "Na panství ve Velkých Losinách a v Šumperku je roku 1678 povolán zchudlý, chamtivý a sadistický inkvizitor Jindřich František Boblig z Edelstadtu, aby vyšetřil údajné čarodějnictví. Pomocí krutého mučení si vynucuje nesmyslná doznání a posílá na hranici nevinné obyvatele, jejichž majetek zabavuje. Proti tomuto běsnění se statečně postaví šumperský děkan Kryštof Alois Lautner – Boblig však zničí i jeho a Lautner po letech věznění umírá na hranici.",
                      "prostredky": "Er-forma, opora v dobových soudních protokolech a kronikách, kontrast ušlechtilého děkana Lautnera a bezskrupulózního inkvizitora Bobliga, dramatické líčení výslechů, archaismy a dobová právní terminologie."
                    }
                  }
                ]
              },
              {
                "jmeno": "Vladimír Körner",
                "zivot": "nar. 1939",
                "popis": "Prozaik a filmový scenárista, autor baladických psychologických a historických novel (Údolí včel, Adelheid).",
                "dila": [
                  {
                    "nazev": "Adelheid",
                    "zanr": "psychologická novela",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; psychologická poválečná novela (1967), zfilmovaná Františkem Vláčilem.",
                      "tema": "Poválečná vina, pomsta, osamělost a nemožnost lásky mezi dvěma lidmi z opačných stran války v době odsunu Němců.",
                      "dej": "Na podzim roku 1945 přichází bývalý západní letec Viktor Chotovický jako národní správce do zpustlého zámečku v moravském pohraničí. Jako služka tam zůstala Adelheid, dcera bývalého nacistického majitele. Mezi oběma vykořeněnými lidmi vzniká zvláštní, mlčenlivý a bolestný cit. Zámeček se však stane skrýší Adelheidina bratra, mladého nacisty. Když se vše prozradí, bratr je zatčen a Adelheid ze zoufalství a pocitu bezvýchodnosti spáchá sebevraždu.",
                      "prostredky": "Er-forma, pochmurná baladická atmosféra rozpadajícího se sídla, úsporné dialogy (jazyková bariéra umocňuje odcizení), silný psychologický podtext, kontrast války a touhy po lidské blízkosti."
                    }
                  }
                ]
              },
              {
                "jmeno": "Eduard Petiška",
                "zivot": "1924–1987",
                "popis": "Spisovatel, básník a překladatel, proslulý přístupným převyprávěním antických i světových mýtů.",
                "dila": [
                  {
                    "nazev": "Staré řecké báje a pověsti",
                    "zanr": "soubor převyprávěných antických mýtů",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; soubor převyprávěných antických řeckých mýtů a pověstí (1958).",
                      "tema": "Nadčasové lidské vlastnosti – odvaha, touha po poznání, pýcha, láska, oběť i trest za překročení lidských mezí; klíč k porozumění evropské kultuře.",
                      "dej": "Kniha srozumitelně a poutavě vypráví nejznámější antické báje: Prométheus (dar ohně lidstvu), Potopa, Faethón, Orfeus a Eurydika, Daidalos a Ikaros, Tantalos, Sisyfos, Oidipus, Héraklés, Zlaté rouno, Perseus, Théseus, Trójská válka a Orestes.",
                      "prostredky": "Er-forma, kultivovaný, čtivý a obrazný spisovný jazyk bez složitých archaismů, dramatické pojetí děje, etické a humanistické vyznění příběhů."
                    }
                  }
                ]
              },
              {
                "jmeno": "Jan Skácel",
                "zivot": "1922–1989",
                "popis": "Moravský básník tiché, úsporné a mravně pevné lyriky, šéfredaktor časopisu Host do domu; za normalizace zakázaný.",
                "dila": [
                  {
                    "nazev": "Co zbylo z anděla",
                    "zanr": "sbírka lyriky",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika; básnická sbírka meditativní a přírodní lyriky (1960).",
                      "tema": "Plynutí času, ticho, paměť, lidská pokora, krása všedního dne, moravská krajina a mravní odpovědnost člověka.",
                      "dej": "Sbírka neobsahuje děj; skládá se z krátkých, koncentrovaných lyrických básní, v nichž se prosté každodenní motivy (déšť, vítr, tma, chléb, stromy, dětství) stávají obrazem hlubokých existenciálních otázek.",
                      "prostredky": "Úsporný, křišťálově čistý jazyk, krátké verše, nenápadná hudebnost a rytmus, tiché metafory a paradoxy, inspirace lidovou písní a moravským prostředím."
                    }
                  }
                ]
              }
            ]
          },
          {
            "nazev": "Divadlo malých forem a underground",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Václav Havel",
                "zivot": "1936–2011",
                "popis": "Dramatik absurdního divadla (Divadlo Na zábradlí), esejista, vůdčí osobnost disentu a Charty 77, první porevoluční prezident.",
                "dila": [
                  {
                    "nazev": "Audience",
                    "zanr": "absurdní jednoaktová hra",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "drama"
                    },
                    "detail": {
                      "druh": "Drama; absurdní jednoaktovka (1975), první z cyklu tzv. vaňkovských her (dále Vernisáž, Protest).",
                      "tema": "Absurdita normalizačního režimu, morální rozklad, strach a vynucená spolupráce s mocí.",
                      "dej": "Zakázaný spisovatel Ferdinand Vaněk pracuje jako dělník v pivovaru (autobiografický motiv). Sládek si ho pozve do kanceláře, pije jedno pivo za druhým a žoviálně mu nabízí přeložení na lepší místo skladníka – má to však háček: Vaněk by musel sám na sebe psát udání pro Státní bezpečnost, protože sládek si s tím neví rady. Zdvořilý, ale zásadový Vaněk to odmítá. Sládek se rozčílí, pak usne a po probuzení se celý rozhovor vrací na začátek.",
                      "prostredky": "Kruhová kompozice, absurdní a opakující se dialogy, kontrast jazyka (zdvořilý, strohý, spisovný Vaněk × vulgární, hovorový, žoviální Sládek), ironie a černý humor, jednota místa a času."
                    }
                  },
                  {
                    "nazev": "Zahradní slavnost",
                    "zanr": "absurdní drama",
                    "poznamka": "Hugo Pludek a vyprázdněný byrokratický jazyk"
                  },
                  {
                    "nazev": "Vyrozumění",
                    "zanr": "absurdní drama",
                    "poznamka": "umělý úřední jazyk ptydepe"
                  },
                  {
                    "nazev": "Moc bezmocných",
                    "zanr": "politický esej"
                  }
                ]
              },
              {
                "jmeno": "Divadlo Semafor (Jiří Suchý a Jiří Šlitr)",
                "zivot": "založeno 1959; J. Suchý nar. 1931, J. Šlitr 1924–1969",
                "popis": "Nejznámější divadlo malých forem 60. let (SEdm MAlých FORem); spojení poezie, humoru, slovních hříček a moderních písniček.",
                "dila": [
                  {
                    "nazev": "Člověk z půdy",
                    "zanr": "hra se zpěvy"
                  },
                  {
                    "nazev": "Jonáš a tingl-tangl",
                    "zanr": "pásmo dialogů a písní"
                  },
                  {
                    "nazev": "Kytice",
                    "zanr": "hudební parodie na Erbenovu Kytici"
                  }
                ]
              },
              {
                "jmeno": "Divadlo Járy Cimrmana (Zdeněk Svěrák a Ladislav Smoljak)",
                "zivot": "založeno 1967; Z. Svěrák nar. 1936, L. Smoljak 1931–2010",
                "popis": "Fenomén české kultury založený na mystifikaci o fiktivním českém géniovi; každá hra má úvodní „vědecký“ seminář a samotné drama.",
                "dila": [
                  {
                    "nazev": "Vyšetřování ztráty třídní knihy",
                    "zanr": "komedie"
                  },
                  {
                    "nazev": "Hospoda Na mýtince",
                    "zanr": "opereta"
                  },
                  {
                    "nazev": "Dobytí severního pólu",
                    "zanr": "komedie"
                  },
                  {
                    "nazev": "České nebe",
                    "zanr": "komedie"
                  }
                ]
              },
              {
                "jmeno": "Karel Kryl",
                "zivot": "1944–1994",
                "popis": "Písničkář a básník, symbol odporu proti srpnové okupaci 1968 a normalizaci; od roku 1969 žil v exilu v Německu.",
                "dila": [
                  {
                    "nazev": "Kníška Karla Kryla",
                    "zanr": "sbírka písňových textů a básní",
                    "poznamka": "Bratříčku, zavírej vrátka; Morituri te salutant; Anděl",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "poezie"
                    },
                    "detail": {
                      "druh": "Lyrika; sbírka písňových textů a básní (vydána v exilu 1972, v ČR 1990).",
                      "tema": "Protest proti srpnové okupaci 1968 a normalizační nesvobodě, kritika lidské zbabělosti a lhostejnosti, touha po svobodě, pravdě a lásce.",
                      "dej": "Sbírka shrnuje nejznámější Krylovy protestsongy i intimní básně (Bratříčku, zavírej vrátka; Morituri te salutant; Anděl; Král a klaun; Salome; Nevidomá dívka; Karavana mraků), které spojují dobovou politickou reflexi s nadčasovou výpovědí o lidské důstojnosti.",
                      "prostredky": "Bohatá metaforika a symbolika (zbořený kostel, anděl s polámanými křídly), biblické a historické aluze, kontrasty něhy a hořké ironie, písňová rytmika a refrény, výrazné zvukové rýmy."
                    }
                  }
                ]
              },
              {
                "jmeno": "Ivan Martin Jirous (Magor)",
                "zivot": "1944–2011",
                "popis": "Básník, historik umění a duchovní vůdce českého undergroundu (okruh kapely The Plastic People of the Universe); opakovaně vězněn.",
                "dila": [
                  {
                    "nazev": "Magorovy labutí písně",
                    "zanr": "sbírka vězeňské lyriky",
                    "poznamka": "spojení drsného jazyka, křesťanské pokory a vzdoru"
                  }
                ]
              },
              {
                "jmeno": "Egon Bondy",
                "zivot": "1930–2007",
                "popis": "Vlastním jménem Zbyněk Fišer, filozof, básník a prozaik, klíčová postava českého undergroundu a tzv. totálního realismu.",
                "dila": [
                  {
                    "nazev": "Invalidní sourozenci",
                    "zanr": "antiutopický román"
                  },
                  {
                    "nazev": "Totální realismus",
                    "zanr": "sbírka poezie"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "r4-ceska-soucasna",
        "nazev": "Současná česká literatura",
        "obdobi": "po roce 1989",
        "znaky": [
          "Po sametové revoluci v listopadu 1989 padá cenzura a spojují se dříve oddělené proudy (oficiální, samizdatová a exilová literatura).",
          "Vznikají nová soukromá nakladatelství, literatura je žánrově, tematicky i jazykově zcela svobodná.",
          "Častým tématem je vyrovnávání se s minulostí 20. století – holokaustem, poválečným odsunem Němců a normalizací (Tučková, Mornštajnová, Denemarková, Viewegh).",
          "Vedle čtivých společenských a rodinných románů vznikají experimentální, esejistické a postmoderní prózy (Ouředník, Topol, Hůlová)."
        ],
        "skupiny": [
          {
            "nazev": "Současná česká literatura (po roce 1989)",
            "oblast": "ceska",
            "autori": [
              {
                "jmeno": "Michal Viewegh",
                "zivot": "nar. 1962",
                "popis": "Jeden z nejčtenějších porevolučních prozaiků, spojuje čtivost, humor a společenskou satiru.",
                "dila": [
                  {
                    "nazev": "Báječná léta pod psa",
                    "zanr": "humoristický generační román",
                    "poznamka": "dospívání Kvida v době normalizace",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; humoristický a satirický generační román s autobiografickými prvky (1992).",
                      "tema": "Život obyčejné české rodiny v době normalizace (1962–1991), kompromisy s komunistickým režimem, dospívání a hledání vlastního hlasu.",
                      "dej": "Román sleduje dospívání nadaného, trochu zakřiknutého chlapce Kvida od jeho narození během divadelního představení Čekání na Godota přes přestěhování rodiny z Prahy do Sázavy až po sametovou revoluci. Kvidův otec, vzdělaný ekonom odmítající vstoupit do KSČ, je odsunut na podřadné místo a postupně se psychicky hroutí z ponížení a tlaku šéfa Šperka. Kvido se vyrovnává s první láskou k Jarušce, píše svůj první román a po roce 1989 se rodina vrací k normálnímu životu.",
                      "prostredky": "Rámcová kompozice (rozhovor dospělého Kvida s redaktorem), střídání vyprávění, deníkových záznamů a dialogů, lehký čtivý styl, ironie, nadsázka a hořký humor."
                    }
                  },
                  {
                    "nazev": "Výchova dívek v Čechách",
                    "zanr": "román"
                  },
                  {
                    "nazev": "Účastníci zájezdu",
                    "zanr": "humoristický román"
                  }
                ]
              },
              {
                "jmeno": "Patrik Ouředník",
                "zivot": "nar. 1957",
                "popis": "Česko-francouzský spisovatel a překladatel, autor jazykově a formálně originálních próz.",
                "dila": [
                  {
                    "nazev": "Europeana. Stručné dějiny dvacátého věku",
                    "zanr": "esejistická a ironická próza",
                    "poznamka": "přeloženo do desítek jazyků; absurdní inventura dějin 20. století"
                  }
                ]
              },
              {
                "jmeno": "Jáchym Topol",
                "zivot": "nar. 1962",
                "popis": "Spisovatel spjatý s undergroundem, vyznačuje se expresivním, rytmickým a syrovým jazykem.",
                "dila": [
                  {
                    "nazev": "Sestra",
                    "zanr": "román",
                    "poznamka": "divoká atmosféra porevoluční Prahy počátku 90. let"
                  },
                  {
                    "nazev": "Chladnou zemí",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Petra Hůlová",
                "zivot": "nar. 1979",
                "popis": "Prozaička zaměřená na ženské osudy, kulturní odlišnosti a společenské stereotypy.",
                "dila": [
                  {
                    "nazev": "Paměť mojí babičce",
                    "zanr": "román",
                    "poznamka": "život tří generací žen v Mongolsku"
                  },
                  {
                    "nazev": "Umělohmotný třípokoj",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Radka Denemarková",
                "zivot": "nar. 1968",
                "popis": "Spisovatelka a překladatelka, několikanásobná držitelka ceny Magnesia Litera, otevírá bolestná historická a společenská témata.",
                "dila": [
                  {
                    "nazev": "Peníze od Hitlera",
                    "zanr": "román",
                    "poznamka": "návrat židovské dívky Gity Lauschmannové z koncentračního tábora a poválečný odsun"
                  },
                  {
                    "nazev": "Hodiny z olova",
                    "zanr": "román"
                  }
                ]
              },
              {
                "jmeno": "Kateřina Tučková",
                "zivot": "nar. 1980",
                "popis": "Spisovatelka a historička umění, propojuje archivní výzkum s beletristickým vyprávěním o osudech žen ve 20. století.",
                "dila": [
                  {
                    "nazev": "Žítkovské bohyně",
                    "zanr": "román",
                    "poznamka": "lidové léčitelky z Bílých Karpat a jejich pronásledování nacisty i StB",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; společenský román s prvky detektivního pátrání (2012), oceněný cenou Magnesia Litera.",
                      "tema": "Osudy lidových léčitelek („bohyní“) z Bílých Karpat, střet tradičního lidového vědění s totalitními režimy (nacismus i StB) a hledání vlastní identity.",
                      "dej": "Etnoložka Dora Idesová, kterou vychovala její teta – poslední žítkovská bohyně Surmena – zpracovává vědeckou studii o tradici „bohování“ na Moravských Kopanicích. Po roce 1989 získá přístup do archivů Státní bezpečnosti a odhaluje, jak byly tyto ženy pronásledovány církví, za války zkoumány nacisty a za komunismu systematicky ničeny agenty StB (včetně zavření Surmeny do psychiatrické léčebny). Dora postupně rozplétá i tragické tajemství vlastní rodiny.",
                      "prostredky": "Prolínání vyprávění (er-forma) s fiktivními i autenticky stylizovanými archivními dokumenty (protokoly StB, zprávy nacistů, záznamy kronik), napínavá detektivní linka, moravské nářeční prvky."
                    }
                  },
                  {
                    "nazev": "Bílá Voda",
                    "zanr": "román",
                    "poznamka": "internace řeholnic v pohraničním klášteře za komunismu"
                  },
                  {
                    "nazev": "Vyhnání Gerty Schnirch",
                    "zanr": "román",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; historický a společenský román (2009), oceněný cenou Magnesia Litera (cena čtenářů).",
                      "tema": "Kolektivní vina, poválečný divoký odsun brněnských Němců („brněnský pochod smrti“ v květnu 1945), rodinné trauma a obtížná cesta ke smíření.",
                      "dej": "Gerta Schnirch pochází ze smíšeného česko-německého brněnského manželství. Její otec a bratr propadnou nacismu; Gerta trpí zneužíváním ze strany otce a narodí se jí dcera Barbora. Po válce je Gerta bez ohledu na osobní nevinu zařazena do nočního pochodu brněnských Němců směrem na Pohořelice. Přežije díky nuceným pracím na jižní Moravě, později se vrací do Brna, ale po celý život nese stigma „Němky“. Teprve její dcera a vnučka se pokoušejí pochopit bolestnou minulost.",
                      "prostredky": "Er-forma, rozsáhlý časový oblouk (1939–2001), opora v historických pramenech a dobových dokumentech, emotivní a syrový realismus, vyvážený pohled na vinu obou stran."
                    }
                  }
                ]
              },
              {
                "jmeno": "Alena Mornštajnová",
                "zivot": "nar. 1963",
                "popis": "Autorka čtenářsky úspěšných psychologických a generačních románů zasazených do 20. století.",
                "dila": [
                  {
                    "nazev": "Hana",
                    "zanr": "psychologický a historický román"
                  },
                  {
                    "nazev": "Slepá mapa",
                    "zanr": "rodinný román"
                  },
                  {
                    "nazev": "Tiché roky",
                    "zanr": "psychologický román"
                  }
                ]
              },
              {
                "jmeno": "Květa Legátová",
                "zivot": "1919–2012",
                "popis": "Vlastním jménem Věra Hofmanová, brněnská učitelka a spisovatelka, která literárně prorazila až ve vysokém věku.",
                "dila": [
                  {
                    "nazev": "Jozova Hanule",
                    "zanr": "novela",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; novela (2002), předloha filmu Želary.",
                      "tema": "Hledání bezpečí, proměna člověka v drsném prostředí, tichá síla lásky a kontrast mezi městským životem a zapadlou horskou vesnicí za protektorátu.",
                      "dej": "Mladá městská lékařka Eliška se zapojí do protinacistického odboje, který je prozrazen. Aby unikla gestapu, přijme novou totožnost jako Hana a provdá se za svého bývalého pacienta – dobráckého, mlčenlivého horala Jozu. Odchází s ním do zaostalé beskydské vesnice Želary, kde zpočátku trpí drsnými poměry i nedůvěrou sousedů. Postupně si však k prostému a laskavému Jozovi najde hlubokou lásku a stane se součástí obce. Na konci války ale Jozu nešťastně zastřelí sovětský voják.",
                      "prostredky": "Ich-forma, kontrast spisovného jazyka hlavní hrdinky a drsného nářečí vesničanů, baladický tón, sugestivní popisy horské přírody, nepatetické líčení citu."
                    }
                  }
                ]
              },
              {
                "jmeno": "Petr Šabach",
                "zivot": "1951–2017",
                "popis": "Prozaik a humorista, autor populárních povídek a novel ze života 60.–80. let (předlohy filmů Pelíšky, Pupendo).",
                "dila": [
                  {
                    "nazev": "Babičky",
                    "zanr": "humoristický román",
                    "maturita": {
                      "okruh": 4,
                      "oblast": "ceska",
                      "forma": "proza"
                    },
                    "detail": {
                      "druh": "Epika; humoristický vzpomínkový román (1998).",
                      "tema": "Dospívání v komunistickém Československu 60. let, generační rozdíly a úsměvný obraz obyčejných rodinných situací a svérázných postaviček.",
                      "dej": "Vypravěč vzpomíná na své mládí v Praze, na svého otce – bývalého vojáka – a především na dvě naprosto rozdílné babičky, jejichž svérázné názory, hádky a životní příběhy vytvářejí mozaiku drobných, humorných i dojemných epizod ze života běžné rodiny v době totality.",
                      "prostredky": "Ich-forma, volná epizodická stavba plná hospodských a rodinných historek, laskavý humor, ironie, živý hovorový jazyk a autentické dialogy."
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
