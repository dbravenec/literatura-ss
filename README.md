# Literatura SŠ – Přehled učiva

Přehledný statický studijní průvodce středoškolskou literaturou od 1. do 4. ročníku SŠ určený k přípravě na maturitní zkoušku z českého jazyka a literatury. Osnova odpovídá edici **Literatura pro 1.–4. ročník středních škol – zkrácená verze (Didaktis)**.

## Funkce

- **Kompletní osnova 1.–4. ročníku SŠ** – od literární teorie a starověku přes národní obrození a světovou modernu až po současnou českou literaturu.
- **Okamžité fulltextové vyhledávání bez diakritiky** (např. `capek` najde *Karel Čapek*), aktivovatelné klávesou `/` nebo `Ctrl+K`.
- **Filtry podle ročníku a oblasti** (*Česká literatura*, *Světová literatura*, *Teorie*).
- **Maturitní seznam a rozbory SPŠ a VOŠ Brno, Sokolská (2026/2027)** – všech 114 děl ze školního seznamu obsahuje podrobný rozbor v modálním okně (druh a žánr, téma a motivy, děj, jazykové a kompoziční prostředky, okruh, formu a doporučený překlad) a filtr *Pouze maturita SPŠ Sokolská*.
- **Sestavovač vlastních 20 maturitních knih** – ukládá výběr do `localStorage`, živě hlídá všechna kritéria SPŠ Sokolská (okruhy, formy, limity autorů) a umožňuje seznam jedním kliknutím zkopírovat nebo vytisknout.
- **Sledování pokroku** – označování kapitol jako *Probráno / Umím* s ukládáním do `localStorage` a ukazatelem v horní liště.
- **Tmavý a světlý režim** s ukládáním volby do `localStorage`.
- **Bez frameworků a build stepu** – čisté HTML5, CSS3 s proměnnými a vanilla ES6+ JavaScript.

## Struktura projektu

- `index.html` – sémantická struktura aplikace a modálního okna
- `style.css` – styly (tmavý i světlý režim, responzivní rozvržení pro desktop i mobil)
- `data.js` – kompletní strukturovaná data učiva pro 1.–4. ročník
- `app.js` – vykreslování, vyhledávání bez diakritiky, filtry, `IntersectionObserver`, správa pokroku a modálu

## Spuštění lokálně

```bash
python3 -m http.server 8000
```

Poté otevřete `http://localhost:8000` v prohlížeči.
