/* ==========================================================================
   SPŠ Mechatronika – Technické SVG vizualizace pro SPS, Elektrotechniku a Automatizaci
   Všechny diagramy respektují barevný motiv (tmavý / světlý / sépie) i akcent předmětu.
   ========================================================================== */

window.PORTAL_VISUALS = {
  /* ========================================================================
     SPS – STAVBA A PROVOZ STROJŮ
     ======================================================================== */

  'sps1-spoje-rozebiratelne': {
    title: 'Rozklad sil na závitu (princip nakloněné roviny)',
    caption: 'Samosvornost šroubu platí pro ρ\' > ψ (třecí úhel větší než úhel stoupání závitu).',
    svg: `<svg viewBox="0 0 560 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rozklad sil na nakloněné rovině šroubu">
      <defs>
        <marker id="arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--accent)"/>
        </marker>
        <marker id="arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--text)"/>
        </marker>
      </defs>
      <polygon points="40,180 480,180 480,55" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.5"/>
      <line x1="40" y1="180" x2="480" y2="55" stroke="var(--accent)" stroke-width="2.5"/>
      <path d="M 110 180 A 70 70 0 0 0 107 161" fill="none" stroke="var(--accent-text)" stroke-width="1.5"/>
      <text x="120" y="173" fill="var(--accent-text)" font-size="13" font-weight="600">ψ (úhel stoupání)</text>
      <text x="488" y="122" fill="var(--muted)" font-size="12">P<tspan dy=\"3\" font-size=\"75%\">h</tspan><tspan dy=\"-3\">&#8203;</tspan> (stoupání)</text>
      <text x="235" y="198" fill="var(--muted)" font-size="12">π · d₂ (střední obvod závitu)</text>
      <g transform="translate(270,115) rotate(-15.9)">
        <rect x="-26" y="-28" width="52" height="28" rx="3" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
        <text x="0" y="-10" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="600">matice</text>
      </g>
      <line x1="270" y1="40" x2="270" y2="95" stroke="var(--text)" stroke-width="2.2" marker-end="url(#arr-t)"/>
      <text x="278" y="54" fill="var(--text)" font-size="13" font-weight="600">F₀ (osová síla)</text>
      <line x1="175" y1="100" x2="238" y2="100" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#arr-a)"/>
      <text x="68" y="104" fill="var(--accent-text)" font-size="13" font-weight="600">F₁ = F₀·tg(ψ+ρ')</text>
      <line x1="270" y1="115" x2="294" y2="170" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-t)"/>
      <text x="302" y="168" fill="var(--muted)" font-size="12">F<tspan dy=\"3\" font-size=\"75%\">N</tspan><tspan dy=\"-3\">&#8203;</tspan> (normálová)</text>
    </svg>`
  },

  'sps1-loziska': {
    title: 'Pevné a posuvné uložení hřídele (tepelná dilatace)',
    caption: 'Pevné ložisko (vlevo) zachycuje radiální i axiální sílu; posuvné ložisko (vpravo, např. NU) umožňuje délkovou dilataci hřídele Δl.',
    svg: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pevné a posuvné uložení hřídele v ložiskách">
      <rect x="45" y="78" width="470" height="34" rx="2" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="25" y1="95" x2="535" y2="95" stroke="var(--muted)" stroke-width="1" stroke-dasharray="10 4 2 4"/>
      <!-- Pevné ložisko vlevo -->
      <rect x="110" y="42" width="48" height="36" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <rect x="110" y="112" width="48" height="36" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <line x1="110" y1="42" x2="158" y2="78" stroke="var(--accent)" stroke-width="1.2"/>
      <line x1="158" y1="42" x2="110" y2="78" stroke="var(--accent)" stroke-width="1.2"/>
      <line x1="110" y1="112" x2="158" y2="148" stroke="var(--accent)" stroke-width="1.2"/>
      <line x1="158" y1="112" x2="110" y2="148" stroke="var(--accent)" stroke-width="1.2"/>
      <!-- Axiální dorazy pevného ložiska -->
      <rect x="102" y="34" width="8" height="18" fill="var(--text)"/>
      <rect x="158" y="34" width="8" height="18" fill="var(--text)"/>
      <rect x="102" y="66" width="8" height="12" fill="var(--text)"/>
      <rect x="158" y="66" width="8" height="12" fill="var(--text)"/>
      <text x="134" y="24" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="650">PEVNÉ LOŽISKO</text>
      <text x="134" y="170" text-anchor="middle" fill="var(--muted)" font-size="11">přenáší F<tspan dy=\"3\" font-size=\"75%\">r</tspan><tspan dy=\"-3\">&#8203;</tspan> + F<tspan dy=\"3\" font-size=\"75%\">a</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <!-- Posuvné ložisko vpravo -->
      <rect x="395" y="42" width="48" height="36" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <rect x="395" y="112" width="48" height="36" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <rect x="405" y="50" width="28" height="20" rx="2" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.5"/>
      <rect x="405" y="120" width="28" height="20" rx="2" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="419" y="24" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">POSUVNÉ (NU)</text>
      <text x="419" y="170" text-anchor="middle" fill="var(--muted)" font-size="11">přenáší jen F<tspan dy=\"3\" font-size=\"75%\">r</tspan><tspan dy=\"-3\">&#8203;</tspan> · volná dilatace ↔</text>
      <text x="275" y="100" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">Hřídel</text>
    </svg>`
  },

  'sps1-brzdy': {
    title: 'Jednoduchá pásová brzda (Eulerův vztah)',
    caption: 'Napětí v nabíhající větvi $F_{s1} = F_{s2} \\cdot e^{\\mu\\alpha}$, kde $\\alpha$ je úhel opásání bubnu v radiánech.',
    svg: `<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma pásové brzdy">
      <circle cx="195" cy="105" r="64" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2"/>
      <circle cx="195" cy="105" r="9" fill="var(--bg)" stroke="var(--text)" stroke-width="2"/>
      <!-- Opásání pásem -->
      <path d="M 145 145 A 66 66 0 1 1 255 130" fill="none" stroke="var(--accent)" stroke-width="4"/>
      <!-- Větve pásu k páce -->
      <line x1="145" y1="145" x2="145" y2="188" stroke="var(--accent)" stroke-width="3"/>
      <line x1="255" y1="130" x2="255" y2="188" stroke="var(--accent)" stroke-width="3"/>
      <!-- Páka brzdy -->
      <line x1="125" y1="188" x2="470" y2="188" stroke="var(--text)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="145" cy="188" r="6" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/>
      <circle cx="255" cy="188" r="5" fill="var(--text)"/>
      <!-- Ovládací síla F -->
      <line x1="455" y1="138" x2="455" y2="180" stroke="var(--accent)" stroke-width="2.5"/>
      <polygon points="455,184 449,172 461,172" fill="var(--accent)"/>
      <text x="468" y="160" fill="var(--accent-text)" font-size="13" font-weight="650">F</text>
      <!-- Popisky -->
      <text x="195" y="74" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="600">α (opásání)</text>
      <text x="195" y="138" text-anchor="middle" fill="var(--muted)" font-size="11">buben R₂</text>
      <text x="108" y="168" fill="var(--text)" font-size="12" font-weight="600">F<tspan dy=\"3\" font-size=\"75%\">s1</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <text x="266" y="168" fill="var(--text)" font-size="12" font-weight="600">F<tspan dy=\"3\" font-size=\"75%\">s2</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <text x="200" y="205" text-anchor="middle" fill="var(--muted)" font-size="11">rameno a</text>
      <text x="355" y="205" text-anchor="middle" fill="var(--muted)" font-size="11">rameno l</text>
    </svg>`
  },

  'sps2-ozubeni': {
    title: 'Geometrie čelního evolventního ozubení (profil Z)',
    caption: 'Základní kružnice a rozměry zubu: modul $m = p/\\pi$, výška hlavy $h_a = m$, výška paty $h_f = 1{,}25m$, úhel záběru $\\alpha = 20^\\circ$.',
    svg: `<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Geometrie zubu čelního ozubeného kola">
      <!-- Kružnice (zjednodušeně rovné čáry na výseči) -->
      <line x1="30" y1="50" x2="430" y2="50" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="30" y1="100" x2="430" y2="100" stroke="var(--text)" stroke-width="1.6" stroke-dasharray="9 4 2 4"/>
      <line x1="30" y1="162" x2="430" y2="162" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <!-- Profil 2 zubů -->
      <path d="M 40 162 L 95 162 L 122 50 L 178 50 L 205 162 L 265 162 L 292 50 L 348 50 L 375 162 L 425 162" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2.5"/>
      <!-- Kóty vpravo -->
      <text x="440" y="54" fill="var(--accent-text)" font-size="12" font-weight="600">hlavová d<tspan dy=\"3\" font-size=\"75%\">a</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <text x="440" y="104" fill="var(--text)" font-size="12" font-weight="600">roztečná d = z·m</text>
      <text x="440" y="166" fill="var(--muted)" font-size="12">patní d<tspan dy=\"3\" font-size=\"75%\">f</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <!-- Rozteč p -->
      <line x1="150" y1="30" x2="320" y2="30" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="150" y1="24" x2="150" y2="48" stroke="var(--muted)" stroke-width="1"/>
      <line x1="320" y1="24" x2="320" y2="48" stroke="var(--muted)" stroke-width="1"/>
      <text x="235" y="23" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">rozteč p = π·m</text>
      <!-- Výšky ha, hf -->
      <text x="235" y="80" text-anchor="middle" fill="var(--accent-text)" font-size="11" font-weight="600">h<tspan dy=\"3\" font-size=\"75%\">a</tspan><tspan dy=\"-3\">&#8203;</tspan> = m</text>
      <text x="235" y="135" text-anchor="middle" fill="var(--muted)" font-size="11">h<tspan dy=\"3\" font-size=\"75%\">f</tspan><tspan dy=\"-3\">&#8203;</tspan> = 1,25·m</text>
      <text x="235" y="196" text-anchor="middle" fill="var(--muted)" font-size="11">Celková výška zubu h = 2,25·m · hlavová vůle c = 0,25·m</text>
    </svg>`
  },

  'sps2-tekutinove': {
    title: 'Základní schéma hydrostatického obvodu',
    caption: 'Skladba obvodu: nádrž → filtr → hydrogenerátor (jištěný pojistným ventilem) → rozváděč → přímočarý hydromotor.',
    svg: `<svg viewBox="0 0 580 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma hydrostatického obvodu">
      <!-- Nádrž -->
      <path d="M 35 125 L 35 162 L 105 162 L 105 125" fill="none" stroke="var(--text)" stroke-width="2"/>
      <text x="70" y="150" text-anchor="middle" fill="var(--muted)" font-size="11">Nádrž</text>
      <!-- Čerpadlo -->
      <circle cx="155" cy="115" r="22" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <polygon points="155,95 147,108 163,108" fill="var(--accent)"/>
      <text x="155" y="156" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="600">Hydrogenerátor</text>
      <!-- Pojistný ventil -->
      <rect x="210" y="118" width="32" height="32" fill="var(--surface-2)" stroke="var(--err)" stroke-width="1.8"/>
      <line x1="226" y1="124" x2="226" y2="144" stroke="var(--err)" stroke-width="1.8"/>
      <text x="226" y="168" text-anchor="middle" fill="var(--err)" font-size="10.5">Pojistný v.</text>
      <!-- 4/3 Rozváděč -->
      <rect x="275" y="88" width="108" height="36" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <line x1="311" y1="88" x2="311" y2="124" stroke="var(--accent)" stroke-width="1.5"/>
      <line x1="347" y1="88" x2="347" y2="124" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="329" y="110" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="650">4/3 Rozváděč</text>
      <!-- Hydromotor (válec) -->
      <rect x="425" y="34" width="110" height="44" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2"/>
      <rect x="466" y="36" width="12" height="40" fill="var(--accent)"/>
      <line x1="478" y1="56" x2="562" y2="56" stroke="var(--text)" stroke-width="5"/>
      <text x="480" y="24" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">Hydromotor (válec)</text>
      <!-- Propojovací vedení -->
      <polyline points="70,135 70,115 133,115" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <polyline points="177,115 275,115" fill="none" stroke="var(--accent)" stroke-width="2"/>
      <line x1="226" y1="115" x2="226" y2="118" stroke="var(--err)" stroke-width="1.8"/>
      <polyline points="315,88 315,56 425,56" fill="none" stroke="var(--accent)" stroke-width="2"/>
      <polyline points="345,88 345,70 425,70" fill="none" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="226" y="80" text-anchor="middle" fill="var(--accent-text)" font-size="10.5">Tlak P</text>
    </svg>`
  },

  'sps3-energetika': {
    title: 'Kompresní chladicí oběh a tepelné čerpadlo',
    caption: 'Stejný fyzikální okruh: chlazení využívá odběr tepla ve výparníku, tepelné čerpadlo využívá odvod tepla v kondenzátoru.',
    svg: `<svg viewBox="0 0 560 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma kompresního chlazení a tepelného čerpadla">
      <!-- Kondenzátor nahoře -->
      <rect x="195" y="20" width="170" height="36" rx="5" fill="var(--err-bg)" stroke="var(--err)" stroke-width="2"/>
      <text x="280" y="42" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">Kondenzátor (odvod tepla ↑)</text>
      <!-- Výparník dole -->
      <rect x="195" y="138" width="170" height="36" rx="5" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <text x="280" y="160" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">Výparník (odběr tepla ↓)</text>
      <!-- Kompresor vlevo -->
      <circle cx="95" cy="97" r="28" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2"/>
      <text x="95" y="101" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="650">Kompresor</text>
      <!-- Škrticí ventil vpravo -->
      <polygon points="445,77 485,77 465,97" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
      <polygon points="445,117 485,117 465,97" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
      <text x="465" y="133" text-anchor="middle" fill="var(--muted)" font-size="11">Škrticí ventil</text>
      <!-- Potrubí -->
      <polyline points="95,69 95,38 195,38" fill="none" stroke="var(--err)" stroke-width="2.2"/>
      <polyline points="365,38 465,38 465,77" fill="none" stroke="var(--err)" stroke-width="2.2"/>
      <polyline points="465,117 465,156 365,156" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
      <polyline points="195,156 95,156 95,125" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
      <text x="145" y="31" text-anchor="middle" fill="var(--err)" font-size="10.5">vysoký tlak p₂</text>
      <text x="145" y="172" text-anchor="middle" fill="var(--accent-text)" font-size="10.5">nízký tlak p₁</text>
    </svg>`
  },

  /* ========================================================================
     ELEKTROTECHNIKA (ELT + MĚŘENÍ)
     ======================================================================== */

  'elt1-kirchhoff-delice': {
    title: 'Nezatížený vs. zatížený odporový dělič napětí',
    caption: 'Připojením zátěže $R_Z$ paralelně k $R_2$ klesne výsledný odpor dolní větve a tím i výstupní napětí $U_2$.',
    svg: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nezatížený a zatížený dělič napětí">
      <!-- Levý: Nezatížený -->
      <text x="130" y="20" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="650">Nezatížený dělič</text>
      <line x1="60" y1="36" x2="170" y2="36" stroke="var(--text)" stroke-width="2"/>
      <line x1="60" y1="162" x2="170" y2="162" stroke="var(--text)" stroke-width="2"/>
      <line x1="115" y1="36" x2="115" y2="54" stroke="var(--text)" stroke-width="2"/>
      <rect x="103" y="54" width="24" height="36" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
      <text x="135" y="76" fill="var(--text)" font-size="12">R₁</text>
      <line x1="115" y1="90" x2="115" y2="110" stroke="var(--text)" stroke-width="2"/>
      <rect x="103" y="110" width="24" height="36" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
      <text x="135" y="132" fill="var(--text)" font-size="12">R₂</text>
      <line x1="115" y1="146" x2="115" y2="162" stroke="var(--text)" stroke-width="2"/>
      <line x1="115" y1="100" x2="170" y2="100" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="115" cy="100" r="3.5" fill="var(--accent)"/>
      <text x="48" y="103" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">U</text>
      <text x="180" y="134" fill="var(--accent-text)" font-size="12" font-weight="650">U₂</text>
      <!-- Pravý: Zatížený -->
      <text x="415" y="20" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="650">Zatížený dělič (R₂ ∥ R<tspan dy=\"3\" font-size=\"75%\">Z</tspan><tspan dy=\"-3\">&#8203;</tspan>)</text>
      <line x1="330" y1="36" x2="480" y2="36" stroke="var(--text)" stroke-width="2"/>
      <line x1="330" y1="162" x2="480" y2="162" stroke="var(--text)" stroke-width="2"/>
      <line x1="385" y1="36" x2="385" y2="54" stroke="var(--text)" stroke-width="2"/>
      <rect x="373" y="54" width="24" height="36" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
      <text x="405" y="76" fill="var(--text)" font-size="12">R₁</text>
      <line x1="385" y1="90" x2="385" y2="110" stroke="var(--text)" stroke-width="2"/>
      <rect x="373" y="110" width="24" height="36" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
      <text x="405" y="132" fill="var(--text)" font-size="12">R₂</text>
      <line x1="385" y1="146" x2="385" y2="162" stroke="var(--text)" stroke-width="2"/>
      <polyline points="385,100 465,100 465,110" fill="none" stroke="var(--accent)" stroke-width="2"/>
      <rect x="453" y="110" width="24" height="36" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <line x1="465" y1="146" x2="465" y2="162" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="385" cy="100" r="3.5" fill="var(--accent)"/>
      <text x="486" y="132" fill="var(--accent-text)" font-size="12" font-weight="650">R<tspan dy=\"3\" font-size=\"75%\">Z</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <text x="318" y="103" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">U</text>
    </svg>`
  },

  'elt3-indukce-latky': {
    title: 'Hysterezní smyčka B(H) feromagnetického materiálu',
    caption: '$B_r$ = remanentní indukce (při $H = 0$), $H_k$ = koercitivní intenzita (nutná k odmagnetování). Plocha smyčky odpovídá ztrátám.',
    svg: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hysterezní smyčka B(H)">
      <line x1="70" y1="110" x2="490" y2="110" stroke="var(--muted)" stroke-width="1.5"/>
      <line x1="280" y1="18" x2="280" y2="202" stroke="var(--muted)" stroke-width="1.5"/>
      <text x="496" y="114" fill="var(--text)" font-size="13" font-weight="650">H</text>
      <text x="288" y="28" fill="var(--text)" font-size="13" font-weight="650">B</text>
      <!-- Hysterezní smyčka -->
      <path d="M 135 178 C 190 176 235 162 280 155 C 335 145 365 65 425 42 C 370 44 325 58 280 65 C 225 75 195 155 135 178 Z" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2.6"/>
      <!-- Prvotní křivka -->
      <path d="M 280 110 C 315 104 345 62 425 42" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-dasharray="5 3"/>
      <!-- Body Br, Hk -->
      <circle cx="280" cy="65" r="4.5" fill="var(--accent)"/>
      <text x="290" y="61" fill="var(--accent-text)" font-size="12" font-weight="650">+B<tspan dy=\"3\" font-size=\"75%\">r</tspan><tspan dy=\"-3\">&#8203;</tspan> (remanence)</text>
      <circle cx="222" cy="110" r="4.5" fill="var(--err)"/>
      <text x="155" y="102" fill="var(--err)" font-size="12" font-weight="650">-H<tspan dy=\"3\" font-size=\"75%\">k</tspan><tspan dy=\"-3\">&#8203;</tspan> (koercivita)</text>
      <text x="432" y="45" fill="var(--muted)" font-size="11">nasycení</text>
      <text x="345" y="96" fill="var(--muted)" font-size="10.5">prvotní křivka</text>
    </svg>`
  },

  'elt4-rc': {
    title: 'Fázorový diagram sériového obvodu RC',
    caption: 'Řídicím fázorem je společný proud $I$. Napětí $U_C$ se za proudem opožďuje o $90^\\circ$ (směřuje kolmo dolů).',
    svg: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fázorový diagram sériového RC obvodu">
      <line x1="90" y1="55" x2="365" y2="55" stroke="var(--text)" stroke-width="2.5"/>
      <polygon points="370,55 358,49 358,61" fill="var(--text)"/>
      <text x="378" y="59" fill="var(--text)" font-size="13" font-weight="650">I, U<tspan dy=\"3\" font-size=\"75%\">R</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <line x1="320" y1="55" x2="320" y2="152" stroke="var(--accent)" stroke-width="2.5"/>
      <polygon points="320,158 314,146 326,146" fill="var(--accent)"/>
      <text x="330" y="114" fill="var(--accent-text)" font-size="13" font-weight="650">U<tspan dy=\"3\" font-size=\"75%\">C</tspan><tspan dy=\"-3\">&#8203;</tspan> (-90°)</text>
      <line x1="90" y1="55" x2="314" y2="155" stroke="var(--accent-text)" stroke-width="2.6"/>
      <polygon points="319,157 306,158 311,147" fill="var(--accent-text)"/>
      <text x="180" y="128" fill="var(--accent-text)" font-size="13" font-weight="650">U = √(U<tspan dy=\"3\" font-size=\"75%\">R</tspan><tspan dy=\"-3\">&#8203;</tspan>² + U<tspan dy=\"3\" font-size=\"75%\">C</tspan><tspan dy=\"-3\">&#8203;</tspan>²)</text>
      <path d="M 155 55 A 65 65 0 0 1 149 82" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
      <text x="163" y="75" fill="var(--muted)" font-size="12" font-weight="600">φ</text>
    </svg>`
  },

  'elt4-rl': {
    title: 'Fázorový diagram sériového obvodu RL',
    caption: 'Řídicím fázorem je společný proud $I$. Napětí $U_L$ předbíhá proud o $90^\\circ$ (směřuje kolmo nahoru).',
    svg: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fázorový diagram sériového RL obvodu">
      <line x1="90" y1="145" x2="365" y2="145" stroke="var(--text)" stroke-width="2.5"/>
      <polygon points="370,145 358,139 358,151" fill="var(--text)"/>
      <text x="378" y="149" fill="var(--text)" font-size="13" font-weight="650">I, U<tspan dy=\"3\" font-size=\"75%\">R</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <line x1="320" y1="145" x2="320" y2="45" stroke="var(--accent)" stroke-width="2.5"/>
      <polygon points="320,39 314,51 326,51" fill="var(--accent)"/>
      <text x="330" y="96" fill="var(--accent-text)" font-size="13" font-weight="650">U<tspan dy=\"3\" font-size=\"75%\">L</tspan><tspan dy=\"-3\">&#8203;</tspan> (+90°)</text>
      <line x1="90" y1="145" x2="314" y2="43" stroke="var(--accent-text)" stroke-width="2.6"/>
      <polygon points="319,41 306,40 311,51" fill="var(--accent-text)"/>
      <text x="168" y="80" fill="var(--accent-text)" font-size="13" font-weight="650">U = √(U<tspan dy=\"3\" font-size=\"75%\">R</tspan><tspan dy=\"-3\">&#8203;</tspan>² + U<tspan dy=\"3\" font-size=\"75%\">L</tspan><tspan dy=\"-3\">&#8203;</tspan>²)</text>
      <path d="M 155 145 A 65 65 0 0 0 149 118" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
      <text x="164" y="135" fill="var(--muted)" font-size="12" font-weight="600">φ</text>
    </svg>`
  },

  'elt4-rlc': {
    title: 'Rezonanční křivky sériového obvodu RLC: Z(f) a I(f)',
    caption: 'Při rezonanční frekvenci $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ má impedance ostré minimum $Z = R$ a proud ostré maximum $I_{\\max} = U/R$.',
    svg: `<svg viewBox="0 0 560 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rezonanční křivky Z(f) a I(f)">
      <line x1="55" y1="175" x2="515" y2="175" stroke="var(--muted)" stroke-width="1.5"/>
      <line x1="55" y1="22" x2="55" y2="175" stroke="var(--muted)" stroke-width="1.5"/>
      <!-- Rezonanční osa f0 -->
      <line x1="275" y1="26" x2="275" y2="175" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <text x="275" y="194" text-anchor="middle" fill="var(--accent-text)" font-size="12.5" font-weight="650">f₀ (X<tspan dy=\"3\" font-size=\"75%\">L</tspan><tspan dy=\"-3\">&#8203;</tspan> = X<tspan dy=\"3\" font-size=\"75%\">C</tspan><tspan dy=\"-3\">&#8203;</tspan>)</text>
      <text x="515" y="194" text-anchor="end" fill="var(--muted)" font-size="12">frekvence f</text>
      <!-- Křivka impedance Z(f) -->
      <path d="M 75 40 Q 175 142 275 142 Q 375 142 485 52" fill="none" stroke="var(--err)" stroke-width="2.5"/>
      <text x="452" y="48" fill="var(--err)" font-size="12" font-weight="650">Z(f)</text>
      <circle cx="275" cy="142" r="4" fill="var(--err)"/>
      <text x="285" y="156" fill="var(--err)" font-size="11">Z<tspan dy=\"3\" font-size=\"75%\">min</tspan><tspan dy=\"-3\">&#8203;</tspan> = R</text>
      <!-- Křivka proudu I(f) -->
      <path d="M 75 164 Q 210 158 248 92 Q 275 34 302 92 Q 340 158 485 165" fill="none" stroke="var(--accent)" stroke-width="2.6"/>
      <circle cx="275" cy="36" r="4" fill="var(--accent)"/>
      <text x="286" y="42" fill="var(--accent-text)" font-size="12" font-weight="650">I<tspan dy=\"3\" font-size=\"75%\">max</tspan><tspan dy=\"-3\">&#8203;</tspan> = U/R</text>
      <text x="135" y="168" fill="var(--muted)" font-size="10.5">kapacitní (X<tspan dy=\"3\" font-size=\"75%\">C</tspan><tspan dy=\"-3\">&#8203;</tspan> &gt; X<tspan dy=\"3\" font-size=\"75%\">L</tspan><tspan dy=\"-3\">&#8203;</tspan>)</text>
      <text x="355" y="168" fill="var(--muted)" font-size="10.5">indukční (X<tspan dy=\"3\" font-size=\"75%\">L</tspan><tspan dy=\"-3\">&#8203;</tspan> &gt; X<tspan dy=\"3\" font-size=\"75%\">C</tspan><tspan dy=\"-3\">&#8203;</tspan>)</text>
    </svg>`
  },

  'elt5-vykon': {
    title: 'Trojúhelník výkonů a kompenzace účiníku',
    caption: 'Paralelní kondenzátor dodá $Q_k$, čímž sníží výsledný jalový výkon ($Q \\to Q\'$) i zdánlivý výkon ($S \\to S\'$) při stejném činném výkonu $P$.',
    svg: `<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trojúhelník výkonů a kompenzace účiníku">
      <line x1="80" y1="165" x2="365" y2="165" stroke="var(--text)" stroke-width="2.6"/>
      <text x="220" y="185" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="650">P = U·I·cos φ [W]</text>
      <!-- Původní Q a S -->
      <line x1="365" y1="165" x2="365" y2="35" stroke="var(--err)" stroke-width="2.4" stroke-dasharray="5 3"/>
      <line x1="80" y1="165" x2="365" y2="35" stroke="var(--err)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="192" y="88" fill="var(--err)" font-size="12" font-weight="600">původní S [VA]</text>
      <!-- Kompenzovaný Q' a S' -->
      <line x1="365" y1="165" x2="365" y2="115" stroke="var(--accent)" stroke-width="3"/>
      <line x1="80" y1="165" x2="365" y2="115" stroke="var(--accent)" stroke-width="2.6"/>
      <text x="235" y="150" fill="var(--accent-text)" font-size="12.5" font-weight="650">kompenzovaný S'</text>
      <!-- Šipka Qk -->
      <line x1="388" y1="38" x2="388" y2="112" stroke="var(--accent-text)" stroke-width="2.2"/>
      <polygon points="388,116 383,105 393,105" fill="var(--accent-text)"/>
      <text x="398" y="78" fill="var(--accent-text)" font-size="12" font-weight="650">Q<tspan dy=\"3\" font-size=\"75%\">k</tspan><tspan dy=\"-3\">&#8203;</tspan> (kondenzátor)</text>
      <text x="398" y="144" fill="var(--muted)" font-size="12">Q' [var]</text>
    </svg>`
  },

  'elt5-3f-prenos': {
    title: 'Třífázová soustava: Hvězda (Y) vs. Trojúhelník (Δ)',
    caption: 'V síti NN: fázové napětí $U_f = 230\\,\\text{V}$ ($L$–$N$), sdružené napětí $U_s = \\sqrt{3}\\,U_f \\approx 400\\,\\text{V}$ (mezi fázemi).',
    svg: `<svg viewBox="0 0 560 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zapojení třífázové soustavy do hvězdy a trojúhelníku">
      <!-- Hvězda Y -->
      <text x="145" y="22" text-anchor="middle" fill="var(--accent-text)" font-size="13" font-weight="650">Hvězda (Y) – 4 vodiče</text>
      <line x1="145" y1="108" x2="145" y2="42" stroke="var(--accent)" stroke-width="2.5"/>
      <line x1="145" y1="108" x2="86" y2="152" stroke="var(--accent)" stroke-width="2.5"/>
      <line x1="145" y1="108" x2="204" y2="152" stroke="var(--accent)" stroke-width="2.5"/>
      <line x1="145" y1="108" x2="225" y2="108" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="145" cy="108" r="4.5" fill="var(--text)"/>
      <text x="145" y="36" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">L₁</text>
      <text x="72" y="162" fill="var(--text)" font-size="12" font-weight="600">L₂</text>
      <text x="208" y="162" fill="var(--text)" font-size="12" font-weight="600">L₃</text>
      <text x="232" y="112" fill="var(--muted)" font-size="12" font-weight="600">N (uzel)</text>
      <text x="145" y="188" text-anchor="middle" fill="var(--muted)" font-size="11">cívky na U<tspan dy=\"3\" font-size=\"75%\">f</tspan><tspan dy=\"-3\">&#8203;</tspan> = 230 V</text>
      <!-- Trojúhelník Δ -->
      <text x="415" y="22" text-anchor="middle" fill="var(--accent-text)" font-size="13" font-weight="650">Trojúhelník (Δ) – 3 vodiče</text>
      <polygon points="415,44 352,152 478,152" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2.5"/>
      <circle cx="415" cy="44" r="4" fill="var(--text)"/>
      <circle cx="352" cy="152" r="4" fill="var(--text)"/>
      <circle cx="478" cy="152" r="4" fill="var(--text)"/>
      <text x="415" y="36" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">L₁</text>
      <text x="336" y="162" fill="var(--text)" font-size="12" font-weight="600">L₂</text>
      <text x="484" y="162" fill="var(--text)" font-size="12" font-weight="600">L₃</text>
      <text x="415" y="188" text-anchor="middle" fill="var(--muted)" font-size="11">cívky na U<tspan dy=\"3\" font-size=\"75%\">s</tspan><tspan dy=\"-3\">&#8203;</tspan> = 400 V (vyšší výkon)</text>
    </svg>`
  },

  'elt6-mereni-r-z': {
    title: 'Nepřímá Ohmova metoda: zapojení pro malé vs. velké odpory',
    caption: 'Pro malé odpory je voltmetr přímo na $R_x$ (přesné $U$); pro velké odpory je ampérmetr přímo v sérii s $R_x$ (přesné $I$).',
    svg: `<svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ohmova metoda pro malé a velké odpory">
      <!-- Malé odpory -->
      <text x="140" y="20" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="650">Malé odpory (R<tspan dy=\"3\" font-size=\"75%\">x</tspan><tspan dy=\"-3\">&#8203;</tspan> ≪ R<tspan dy=\"3\" font-size=\"75%\">V</tspan><tspan dy=\"-3\">&#8203;</tspan>)</text>
      <line x1="35" y1="62" x2="245" y2="62" stroke="var(--text)" stroke-width="2"/>
      <line x1="35" y1="142" x2="245" y2="142" stroke="var(--text)" stroke-width="2"/>
      <circle cx="88" cy="62" r="15" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="88" y="67" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">A</text>
      <rect x="155" y="51" width="52" height="22" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <text x="181" y="66" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">R<tspan dy=\"3\" font-size=\"75%\">x</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <polyline points="135,62 135,112 228,112 228,62" fill="none" stroke="var(--muted)" stroke-width="1.8"/>
      <circle cx="181" cy="112" r="14" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="181" y="117" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">V</text>
      <line x1="245" y1="62" x2="245" y2="142" stroke="var(--text)" stroke-width="2"/>
      <text x="140" y="168" text-anchor="middle" fill="var(--muted)" font-size="11">V přímo na R<tspan dy=\"3\" font-size=\"75%\">x</tspan><tspan dy=\"-3\">&#8203;</tspan> → přesné napětí</text>
      <!-- Velké odpory -->
      <text x="420" y="20" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="650">Velké odpory (R<tspan dy=\"3\" font-size=\"75%\">x</tspan><tspan dy=\"-3\">&#8203;</tspan> ≫ R<tspan dy=\"3\" font-size=\"75%\">A</tspan><tspan dy=\"-3\">&#8203;</tspan>)</text>
      <line x1="315" y1="62" x2="525" y2="62" stroke="var(--text)" stroke-width="2"/>
      <line x1="315" y1="142" x2="525" y2="142" stroke="var(--text)" stroke-width="2"/>
      <circle cx="395" cy="62" r="15" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="395" y="67" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">A</text>
      <rect x="438" y="51" width="52" height="22" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <text x="464" y="66" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">R<tspan dy=\"3\" font-size=\"75%\">x</tspan><tspan dy=\"-3\">&#8203;</tspan></text>
      <polyline points="350,62 350,112 508,112 508,62" fill="none" stroke="var(--muted)" stroke-width="1.8"/>
      <circle cx="429" cy="112" r="14" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="429" y="117" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="650">V</text>
      <line x1="525" y1="62" x2="525" y2="142" stroke="var(--text)" stroke-width="2"/>
      <text x="420" y="168" text-anchor="middle" fill="var(--muted)" font-size="11">A přímo s R<tspan dy=\"3\" font-size=\"75%\">x</tspan><tspan dy=\"-3\">&#8203;</tspan> → přesný proud</text>
    </svg>`
  },

  'elt6-va-charakteristiky': {
    title: 'Porovnání statických VA charakteristik I(U)',
    caption: 'Přímka rezistoru, ohnutá křivka žárovky, propustný směr Si diody ($\\approx 0{,}65\\,\\text{V}$) a LED, a stabilizační průraz Zenerovy diody ($U_Z$).',
    svg: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Statické VA charakteristiky prvků">
      <line x1="40" y1="125" x2="520" y2="125" stroke="var(--muted)" stroke-width="1.5"/>
      <line x1="250" y1="18" x2="250" y2="205" stroke="var(--muted)" stroke-width="1.5"/>
      <text x="524" y="129" fill="var(--text)" font-size="12" font-weight="650">U</text>
      <text x="258" y="28" fill="var(--text)" font-size="12" font-weight="650">I</text>
      <!-- Lineární rezistor -->
      <line x1="120" y1="195" x2="430" y2="30" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="436" y="34" fill="var(--muted)" font-size="11">Rezistor (1/R)</text>
      <!-- Si dioda + Zenerova v III. kvadrantu -->
      <path d="M 110 200 L 118 132 L 250 125 L 305 123 Q 320 120 330 30" fill="none" stroke="var(--accent)" stroke-width="2.6"/>
      <text x="336" y="38" fill="var(--accent-text)" font-size="11.5" font-weight="650">Si dioda (~0,65 V)</text>
      <text x="52" y="196" fill="var(--accent-text)" font-size="11.5" font-weight="650">Zenerův průraz (U<tspan dy=\"3\" font-size=\"75%\">Z</tspan><tspan dy=\"-3\">&#8203;</tspan>)</text>
      <!-- LED -->
      <path d="M 250 125 L 368 124 Q 382 120 392 36" fill="none" stroke="var(--err)" stroke-width="2.2"/>
      <text x="398" y="54" fill="var(--err)" font-size="11.5" font-weight="650">LED (1,6–3,6 V)</text>
    </svg>`
  },

  'elt6-usmernovace-osciloskop': {
    title: 'Průběh usměrněného napětí a filtrace kondenzátorem',
    caption: 'Dvoucestný (Graetzův) usměrňovač využívá obě půlvlny ($100\\,\\text{Hz}$); filtrační kondenzátor snižuje zvlnění $\\Delta U = U_{\\max} - U_{\\min}$.',
    svg: `<svg viewBox="0 0 560 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Průběh napětí usměrňovače s filtrací">
      <line x1="40" y1="150" x2="520" y2="150" stroke="var(--muted)" stroke-width="1.5"/>
      <line x1="40" y1="22" x2="40" y2="165" stroke="var(--muted)" stroke-width="1.5"/>
      <text x="524" y="154" fill="var(--text)" font-size="12">t</text>
      <text x="48" y="30" fill="var(--text)" font-size="12">u(t)</text>
      <!-- Dvoucestné půlvlny -->
      <path d="M 40 150 Q 95 20 150 150 Q 205 20 260 150 Q 315 20 370 150 Q 425 20 480 150" fill="none" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Vyhlazený průběh s kondenzátorem -->
      <path d="M 95 85 L 180 112 Q 192 92 205 85 L 290 112 Q 302 92 315 85 L 400 112 Q 412 92 425 85 L 495 108" fill="none" stroke="var(--accent)" stroke-width="2.8"/>
      <!-- Zvlnění ΔU -->
      <line x1="425" y1="85" x2="510" y2="85" stroke="var(--err)" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="400" y1="112" x2="510" y2="112" stroke="var(--err)" stroke-width="1.2" stroke-dasharray="3 3"/>
      <text x="514" y="102" fill="var(--err)" font-size="12" font-weight="650">ΔU</text>
      <text x="155" y="42" fill="var(--muted)" font-size="11">bez filtrace (100 Hz)</text>
      <text x="275" y="72" fill="var(--accent-text)" font-size="11.5" font-weight="650">s filtračním kondenzátorem</text>
    </svg>`
  },

  /* ========================================================================
     AUTOMATIZACE (LOGIKA + PLC SIMATIC S7-1200)
     ======================================================================== */

  'aut2-booleova-algebra': {
    title: 'Základní logická hradla (značky IEC)',
    caption: 'AND (&), OR (≥1), NOT (1 s negací), univerzální hradla NAND a NOR, a nerovnost XOR (=1).',
    svg: `<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IEC značky základních logických hradel">
      <!-- AND -->
      <g transform="translate(20,25)">
        <line x1="0" y1="16" x2="16" y2="16" stroke="var(--text)" stroke-width="1.8"/>
        <line x1="0" y1="40" x2="16" y2="40" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="16" y="4" width="40" height="48" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
        <text x="36" y="33" text-anchor="middle" fill="var(--text)" font-size="15" font-weight="700">&amp;</text>
        <line x1="56" y1="28" x2="74" y2="28" stroke="var(--text)" stroke-width="1.8"/>
        <text x="36" y="72" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">AND</text>
      </g>
      <!-- OR -->
      <g transform="translate(110,25)">
        <line x1="0" y1="16" x2="16" y2="16" stroke="var(--text)" stroke-width="1.8"/>
        <line x1="0" y1="40" x2="16" y2="40" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="16" y="4" width="40" height="48" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
        <text x="36" y="33" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">≥1</text>
        <line x1="56" y1="28" x2="74" y2="28" stroke="var(--text)" stroke-width="1.8"/>
        <text x="36" y="72" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">OR</text>
      </g>
      <!-- NOT -->
      <g transform="translate(200,25)">
        <line x1="0" y1="28" x2="16" y2="28" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="16" y="4" width="40" height="48" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
        <text x="36" y="33" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">1</text>
        <circle cx="60" cy="28" r="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
        <line x1="64" y1="28" x2="76" y2="28" stroke="var(--text)" stroke-width="1.8"/>
        <text x="36" y="72" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">NOT</text>
      </g>
      <!-- NAND -->
      <g transform="translate(290,25)">
        <line x1="0" y1="16" x2="16" y2="16" stroke="var(--text)" stroke-width="1.8"/>
        <line x1="0" y1="40" x2="16" y2="40" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="16" y="4" width="40" height="48" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
        <text x="36" y="33" text-anchor="middle" fill="var(--text)" font-size="15" font-weight="700">&amp;</text>
        <circle cx="60" cy="28" r="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
        <line x1="64" y1="28" x2="76" y2="28" stroke="var(--text)" stroke-width="1.8"/>
        <text x="36" y="72" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">NAND</text>
      </g>
      <!-- NOR -->
      <g transform="translate(380,25)">
        <line x1="0" y1="16" x2="16" y2="16" stroke="var(--text)" stroke-width="1.8"/>
        <line x1="0" y1="40" x2="16" y2="40" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="16" y="4" width="40" height="48" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
        <text x="36" y="33" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">≥1</text>
        <circle cx="60" cy="28" r="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
        <line x1="64" y1="28" x2="76" y2="28" stroke="var(--text)" stroke-width="1.8"/>
        <text x="36" y="72" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">NOR</text>
      </g>
      <!-- XOR -->
      <g transform="translate(470,25)">
        <line x1="0" y1="16" x2="16" y2="16" stroke="var(--text)" stroke-width="1.8"/>
        <line x1="0" y1="40" x2="16" y2="40" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="16" y="4" width="40" height="48" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
        <text x="36" y="33" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">=1</text>
        <line x1="56" y1="28" x2="74" y2="28" stroke="var(--text)" stroke-width="1.8"/>
        <text x="36" y="72" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">XOR</text>
      </g>
      <text x="280" y="142" text-anchor="middle" fill="var(--muted)" font-size="11.5">NAND a NOR jsou univerzální hradla – každým z nich samotným lze postavit libovolný kombinační obvod.</text>
    </svg>`
  },

  'aut2-karnaughova-mapa': {
    title: 'Karnaughova mapa (4 proměnné) – pořadí 00, 01, 11, 10 a smyčky',
    caption: 'Sousední buňky se liší právě v jednom bitu; smyčky mocnin dvou (zde 2×2 a 2×1 přes okraj) redukují měnící se proměnné.',
    svg: `<svg viewBox="0 0 560 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Karnaughova mapa pro 4 proměnné se smyčkami">
      <!-- Popisky os -->
      <text x="148" y="34" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="650">ab \ cd</text>
      <text x="206" y="34" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">00</text>
      <text x="256" y="34" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">01</text>
      <text x="306" y="34" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="700">11</text>
      <text x="356" y="34" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">10</text>
      <text x="164" y="66" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">00</text>
      <text x="164" y="102" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">01</text>
      <text x="164" y="138" text-anchor="end" fill="var(--accent-text)" font-size="12" font-weight="700">11</text>
      <text x="164" y="174" text-anchor="end" fill="var(--text)" font-size="12" font-weight="600">10</text>
      <!-- Mřížka 4x4 -->
      <rect x="181" y="44" width="200" height="144" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.8"/>
      <line x1="231" y1="44" x2="231" y2="188" stroke="var(--border)"/>
      <line x1="281" y1="44" x2="281" y2="188" stroke="var(--border)"/>
      <line x1="331" y1="44" x2="331" y2="188" stroke="var(--border)"/>
      <line x1="181" y1="80" x2="381" y2="80" stroke="var(--border)"/>
      <line x1="181" y1="116" x2="381" y2="116" stroke="var(--border)"/>
      <line x1="181" y1="152" x2="381" y2="152" stroke="var(--border)"/>
      <!-- Smyčka 2x2 -->
      <rect x="236" y="85" width="90" height="62" rx="10" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2.4"/>
      <!-- Smyčka přes okraj -->
      <path d="M 181 49 L 224 49 Q 228 49 228 62 Q 228 75 224 75 L 181 75" fill="none" stroke="var(--err)" stroke-width="2.2"/>
      <path d="M 381 49 L 338 49 Q 334 49 334 62 Q 334 75 338 75 L 381 75" fill="none" stroke="var(--err)" stroke-width="2.2"/>
      <!-- Hodnoty -->
      <text x="206" y="67" text-anchor="middle" fill="var(--err)" font-size="13" font-weight="700">1</text>
      <text x="356" y="67" text-anchor="middle" fill="var(--err)" font-size="13" font-weight="700">1</text>
      <text x="256" y="103" text-anchor="middle" fill="var(--accent-text)" font-size="13" font-weight="700">1</text>
      <text x="306" y="103" text-anchor="middle" fill="var(--accent-text)" font-size="13" font-weight="700">1</text>
      <text x="256" y="139" text-anchor="middle" fill="var(--accent-text)" font-size="13" font-weight="700">1</text>
      <text x="306" y="139" text-anchor="middle" fill="var(--accent-text)" font-size="13" font-weight="700">1</text>
      <!-- Legenda vpravo -->
      <text x="405" y="72" fill="var(--err)" font-size="12" font-weight="650">smyčka přes okraj</text>
      <text x="405" y="89" fill="var(--muted)" font-size="11">→ ā·b̄·d̄ (vypadá c)</text>
      <text x="405" y="124" fill="var(--accent-text)" font-size="12" font-weight="650">smyčka 2×2 (4×1)</text>
      <text x="405" y="141" fill="var(--muted)" font-size="11">→ b·d (vypadá a, c)</text>
    </svg>`
  },

  'aut3-zaklady-plc': {
    title: 'Pracovní cyklus PLC (Scan)',
    caption: 'PLC vykonává 4 fáze cyklicky (řádově v ms); obraz procesních vstupů zaručuje konzistenci hodnot po celý běh OB1.',
    svg: `<svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pracovní cyklus PLC ve 4 fázích">
      <rect x="20" y="55" width="115" height="58" rx="6" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="77" y="79" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="650">1. System scan</text>
      <text x="77" y="97" text-anchor="middle" fill="var(--muted)" font-size="10">self-test, kom.</text>
      <line x1="135" y1="84" x2="155" y2="84" stroke="var(--accent)" stroke-width="2.2"/>
      <polygon points="160,84 150,79 150,89" fill="var(--accent)"/>
      <rect x="160" y="55" width="115" height="58" rx="6" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <text x="217" y="79" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">2. Input scan</text>
      <text x="217" y="97" text-anchor="middle" fill="var(--muted)" font-size="10">čtení vstupů (I)</text>
      <line x1="275" y1="84" x2="295" y2="84" stroke="var(--accent)" stroke-width="2.2"/>
      <polygon points="300,84 290,79 290,89" fill="var(--accent)"/>
      <rect x="300" y="55" width="115" height="58" rx="6" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
      <text x="357" y="79" text-anchor="middle" fill="var(--accent-text)" font-size="11.5" font-weight="650">3. Program</text>
      <text x="357" y="97" text-anchor="middle" fill="var(--muted)" font-size="10">běh Main [OB1]</text>
      <line x1="415" y1="84" x2="435" y2="84" stroke="var(--accent)" stroke-width="2.2"/>
      <polygon points="440,84 430,79 430,89" fill="var(--accent)"/>
      <rect x="440" y="55" width="105" height="58" rx="6" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="492" y="79" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="650">4. Output scan</text>
      <text x="492" y="97" text-anchor="middle" fill="var(--muted)" font-size="10">zápis výstupů (Q)</text>
      <!-- Zpětná smyčka -->
      <path d="M 492 113 L 492 152 L 77 152 L 77 119" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 3"/>
      <polygon points="77,114 72,124 82,124" fill="var(--accent)"/>
      <text x="285" y="168" text-anchor="middle" fill="var(--muted)" font-size="11">opakování dalšího cyklu (typicky jednotky ms)</text>
    </svg>`
  },

  'aut3-s7-hardware': {
    title: 'Hardwarová sestava PLC SIMATIC S7-1200',
    caption: 'Komunikační moduly CM se řadí vlevo od CPU (max. 3), signální deska SB na čelo CPU (max. 1) a signálové moduly SM vpravo (až 8).',
    svg: `<svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rozmístění modulů SIMATIC S7-1200">
      <!-- CM vlevo -->
      <rect x="35" y="34" width="46" height="106" rx="4" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.8"/>
      <text x="58" y="85" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="650">CM 1</text>
      <rect x="86" y="34" width="46" height="106" rx="4" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.8"/>
      <text x="109" y="85" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="650">CM 2</text>
      <text x="84" y="162" text-anchor="middle" fill="var(--muted)" font-size="11">vlevo: max. 3× CM</text>
      <!-- CPU + SB -->
      <rect x="142" y="26" width="144" height="114" rx="5" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2.5"/>
      <text x="214" y="48" text-anchor="middle" fill="var(--accent-text)" font-size="13" font-weight="700">CPU 1214C</text>
      <rect x="184" y="58" width="60" height="44" rx="3" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 2"/>
      <text x="214" y="84" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="650">SB (1×)</text>
      <rect x="186" y="114" width="56" height="18" rx="2" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.2"/>
      <text x="214" y="127" text-anchor="middle" fill="var(--accent-text)" font-size="9.5">PROFINET</text>
      <text x="214" y="162" text-anchor="middle" fill="var(--accent-text)" font-size="11" font-weight="600">CPU + SB na čele</text>
      <!-- SM vpravo -->
      <rect x="296" y="34" width="54" height="106" rx="4" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.8"/>
      <text x="323" y="85" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="650">SM 1</text>
      <rect x="355" y="34" width="54" height="106" rx="4" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.8"/>
      <text x="382" y="85" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="650">SM 2</text>
      <rect x="414" y="34" width="54" height="106" rx="4" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="441" y="85" text-anchor="middle" fill="var(--muted)" font-size="11">… SM 8</text>
      <text x="382" y="162" text-anchor="middle" fill="var(--muted)" font-size="11">vpravo: až 8× SM (DI/DO/AI/AQ)</text>
    </svg>`
  },

  'aut3-instrukce': {
    title: 'Časové diagramy časovačů PLC (TP, TON, TOF)',
    caption: 'TP generuje přesný impuls délky T; TON zpožďuje zapnutí o T (při trvání IN); TOF zpožďuje vypnutí o T po sestupné hraně IN.',
    svg: `<svg viewBox="0 0 560 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Časové diagramy TP, TON a TOF">
      <!-- IN -->
      <text x="22" y="38" fill="var(--text)" font-size="12" font-weight="700">IN</text>
      <polyline points="65,44 115,44 115,18 265,18 265,44 355,44 355,18 395,18 395,44 525,44" fill="none" stroke="var(--text)" stroke-width="2.2"/>
      <!-- TP -->
      <text x="22" y="86" fill="var(--accent-text)" font-size="12" font-weight="700">TP</text>
      <polyline points="65,92 115,92 115,66 195,66 195,92 355,92 355,66 435,66 435,92 525,92" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      <text x="155" y="83" text-anchor="middle" fill="var(--accent-text)" font-size="10.5">T</text>
      <text x="395" y="83" text-anchor="middle" fill="var(--accent-text)" font-size="10.5">T</text>
      <!-- TON -->
      <text x="22" y="136" fill="var(--accent-text)" font-size="12" font-weight="700">TON</text>
      <polyline points="65,142 195,142 195,116 265,116 265,142 525,142" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      <line x1="115" y1="142" x2="195" y2="142" stroke="var(--err)" stroke-width="2.5" stroke-dasharray="4 3"/>
      <text x="155" y="136" text-anchor="middle" fill="var(--muted)" font-size="10">zpoždění T</text>
      <text x="415" y="136" text-anchor="middle" fill="var(--muted)" font-size="10">krátký IN &lt; T → nezapne</text>
      <!-- TOF -->
      <text x="22" y="186" fill="var(--accent-text)" font-size="12" font-weight="700">TOF</text>
      <polyline points="65,192 115,192 115,166 345,166 345,192 355,192 355,166 475,166 475,192 525,192" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      <text x="305" y="184" text-anchor="middle" fill="var(--muted)" font-size="10">+T</text>
      <text x="435" y="184" text-anchor="middle" fill="var(--muted)" font-size="10">+T</text>
      <!-- Svislé pomocné čáry -->
      <line x1="115" y1="18" x2="115" y2="196" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="265" y1="18" x2="265" y2="196" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="355" y1="18" x2="355" y2="196" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>
    </svg>`
  }
};
