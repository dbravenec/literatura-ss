# SPŠ Mechatronika – Studijní portál

Víceoborový studijní a maturitní portál pro studenty oboru **Mechatronika** (SPŠ a VOŠ Brno, Sokolská, p. o.). Funguje jako rychlá statická webová aplikace na GitHub Pages s plnou offline podporou (PWA), tmavým/světlým/sépiovým motivem a sázením strojírenských vzorců přes **KaTeX**.

🔗 **Živá verze:** https://dbravenec.github.io/sps-mechatronika/

## Obsažené předměty

- **Český jazyk a literatura** (`data/literatura.js`)
  - Osnova 1.–4. ročníku SŠ (Didaktis)
  - Maturitní rozbory děl podle Školního seznamu SPŠ Sokolská 2026/2027
  - Vlastní poznámky, sestavovač a kontrola 20 maturitních knih, kartičky/kvíz a časová osa
- **SPS – Stavba a provoz strojů** (`data/sps.js`)
  - Kompletní zpracování skript **SPS I (Součásti)**, **SPS II (Převody a mechanismy)** a **SPS III (Strojní zařízení)** (Ing. Ladislav Roháček)
  - Klíčové definice, rozdělení, konstrukční zásady, výhody/nevýhody a vzorce vykreslené pomocí **KaTeX**
  - Rozklikávací maturitní karty s osnovou k ústní zkoušce a vlastními poznámkami
- **Elektrotechnika a elektronika** (`data/elektrotechnika.js`)
  - 5 ucelených okruhů (38 prezentací): stejnosměrné obvody, elektrostatika a kondenzátory, magnetismus a cívky, střídavé obvody RLC, výkon, třífázová soustava, transformátor a elektrické stroje
  - Vzorce sázené přes **KaTeX** a maturitní karty s vlastními poznámkami
- **Připravované předměty** (`data/index.js`)
  - Mechanika, Automatizace

## Zpětná vazba

Přímo v portálu je dostupná záložka **Zpětná vazba**, která umožňuje jedním kliknutím otevřít předvyplněný GitHub Issue nebo zkopírovat zprávu pro Discord.

## Lokální spuštění

```bash
python3 -m http.server 8000
```

Pak otevřete `http://localhost:8000`. Zdrojové PDF soubory ve složce `_zdroje/` jsou záměrně ignorovány v `.gitignore`.
