/* ==========================================================================
   SPŠ Mechatronika – Registr předmětů portálu
   SPŠ a VOŠ Brno, Sokolská, p. o.

   Přidání nového předmětu:
   1. Přidejte záznam do window.PORTAL_SUBJECTS (stav: 'ready' nebo 'planned').
   2. Vytvořte datový modul data/<id>.js a připojte jej v index.html a sw.js.
   ========================================================================== */

window.PORTAL_SUBJECTS = [
  {
    id: 'literatura',
    zkratka: 'ČJL',
    navLabel: 'Čeština',
    nazev: 'Český jazyk a literatura',
    podnazev: '1.–4. ročník · Maturitní seznam',
    popis: 'Osnova 1.–4. ročníku (Didaktis), rozbory maturitních děl SPŠ Sokolská 2026/2027, vlastní poznámky, kartičky, časová osa a sestavovač 20 maturitních knih.',
    zdroj: 'Didaktis + Školní seznam 2026/2027',
    stav: 'ready'
  },
  {
    id: 'sps',
    zkratka: 'SPS',
    navLabel: 'SPS',
    nazev: 'Stavba a provoz strojů',
    podnazev: 'Součásti · Převody · Strojní zařízení',
    popis: 'Kompletní zpracování skript SPS I–III: normalizace, spoje, pružiny, ložiska, hřídele, spojky, brzdy, potrubí, převody, mechanismy, tekutinové systémy a strojní zařízení se vzorci v KaTeX.',
    zdroj: 'Skripta SPS I, II, III (Ing. L. Roháček)',
    stav: 'ready'
  },
  {
    id: 'stt',
    zkratka: 'STT',
    navLabel: 'STT',
    nazev: 'Strojírenská technologie',
    podnazev: 'Materiály · Slévání · Tváření · Obrábění · Svařování',
    popis: 'Externí studijní web pro předmět Strojírenská technologie (STT) od Miroslava Šlaise.',
    zdroj: 'miroslavslais.github.io/stt',
    url: 'https://miroslavslais.github.io/stt',
    stav: 'external'
  },
  {
    id: 'elektrotechnika',
    zkratka: 'ELT',
    navLabel: 'Elektrotechnika',
    nazev: 'Elektrotechnika',
    podnazev: 'DC/AC obvody · Pole · Stroje · Elektrotechnická měření',
    popis: 'Kompletní zpracování 6 okruhů: stejnosměrné a střídavé obvody RLC, elektrostatika, magnetismus, 3f soustava, elektrické stroje a teorie elektrotechnických měření (přístroje, metody, VA charakteristiky, usměrňovače, osciloskop) v KaTeX.',
    zdroj: 'Školní podklady ELT + Elektrotechnická měření (6 okruhů)',
    stav: 'ready'
  },
  {
    id: 'automatizace',
    zkratka: 'AUT',
    navLabel: 'Automatizace',
    nazev: 'Automatizace',
    podnazev: 'Soustavy · Booleova algebra · K-mapy · PLC SIMATIC S7-1200',
    popis: 'Kompletní zpracování 3 okruhů: číselné soustavy a datové typy, Booleova algebra, Karnaughovy mapy, sekvenční obvody, pracovní cyklus PLC, SIMATIC S7-1200, TIA Portal, časovače, čítače, PROFINET a HMI.',
    zdroj: 'Školní podklady AUT + SIMATIC S7-1200 (3 okruhy)',
    stav: 'ready'
  }
];
