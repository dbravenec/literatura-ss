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
    id: 'mechanika',
    zkratka: 'MEC',
    navLabel: 'Mechanika',
    nazev: 'Mechanika',
    podnazev: 'Statika · Pružnost a pevnost · Kinematika · Dynamika',
    popis: 'Soustavy sil, nosníky, vnitřní silové účinky, tah/tlak/smyk/ohyb/krut, vzpěr, pohyb těles a mechanické kmitání.',
    zdroj: 'Připravuje se',
    stav: 'planned'
  },
  {
    id: 'elektrotechnika',
    zkratka: 'ELT',
    navLabel: 'Elektrotechnika',
    nazev: 'Elektrotechnika a elektronika',
    podnazev: 'DC/AC obvody · Pole · 3f soustava · Elektrické stroje',
    popis: 'Kompletní zpracování 5 okruhů: stejnosměrné obvody, elektrostatika a kondenzátory, magnetismus a cívky, střídavé obvody RLC, výkon, 3f soustava, transformátor a elektrické stroje v KaTeX.',
    zdroj: 'Školní podklady ELT (5 okruhů, 38 prezentací)',
    stav: 'ready'
  },
  {
    id: 'automatizace',
    zkratka: 'AUT',
    navLabel: 'Automatizace',
    nazev: 'Automatizace',
    podnazev: 'PLC · Senzory · Pneumatika · Regulace',
    popis: 'Logické řízení, programování PLC, snímače a akční členy, pneumatické a elektropneumatické obvody, zpětnovazební regulace PID.',
    zdroj: 'Připravuje se',
    stav: 'planned'
  }
];
