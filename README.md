# Literatura SŠ – Přehled učiva

Přehledný statický studijní průvodce středoškolskou literaturou od 1. do 4. ročníku SŠ určený k přípravě na maturitní zkoušku z českého jazyka a literatury. Osnova odpovídá edici **Literatura pro 1.–4. ročník středních škol – zkrácená verze (Didaktis)**.

## Funkce

- **Kompletní osnova 1.–4. ročníku SŠ** – od literární teorie a starověku přes národní obrození a světovou modernu až po současnou českou literaturu.
- **Okamžité fulltextové vyhledávání bez diakritiky** (např. `capek` najde *Karel Čapek*), aktivovatelné klávesou `/` nebo `Ctrl+K`.
- **Filtry podle ročníku, oblasti, formy a stavu** (*Česká*, *Světová*, *Teorie*; *Próza*, *Poezie [P]*, *Drama [D]*; *Jen neprobrané*) + sbalitelné skupiny autorů.
- **Maturitní seznam a rozbory SPŠ a VOŠ Brno, Sokolská (2026/2027)** – všech 114 děl ze školního seznamu obsahuje podrobný rozbor v modálním okně, filtr *Pouze maturita SPŠ Sokolská* a pole pro **vlastní poznámky k dílu** (`localStorage`).
- **Sestavovač vlastních 20 maturitních knih** – ukládá výběr do `localStorage`, tvrdě hlídá všechna kritéria SPŠ Sokolská (okruhy, formy, limity autorů), nabízí 2 hotové **předvolby (šablony)**, **sdílení seznamu přes URL odkaz** a **tiskový formulář** se jménem a třídou.
- **Kartičky / Kvíz (Flashcards)** – interaktivní opakování z vlastního seznamu, celého seznamu SPŠ Sokolská nebo jednotlivých ročníků (podle názvu díla i podle tématu, s klávesovými zkratkami `Mezerník`, `1`, `2`).
- **Časová osa období** – paralelní přehled světové a české literatury 1.–4. ročníku s proklikem do kapitol.
- **Sledování pokroku a vzhled** – označování kapitol *Probráno / Umím*, 3 barevné motivy (*Tmavý*, *Světlý*, *Sépie*) a 3 režimy zobrazení (*Výchozí*, *Kompaktní*, *Čtecí* s patkovým písmem).
- **PWA a offline režim** – lze nainstalovat na plochu telefonu i počítače (`manifest.webmanifest`, ikony + Service Worker `sw.js`), po prvním načtení funguje celý web i bez připojení k internetu.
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
