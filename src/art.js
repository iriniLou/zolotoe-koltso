/* Рисунки-наклейки (SVG). Если позже появятся картинки от дизайнера,
   их можно положить в src/img/ — см. README. */
(function () {
  const face = (cx, cy, s = 1) => `
    <circle cx="${cx - 5 * s}" cy="${cy}" r="${1.7 * s}" fill="#2d1a14"/><circle cx="${cx + 5 * s}" cy="${cy}" r="${1.7 * s}" fill="#2d1a14"/>
    <circle cx="${cx - 7.5 * s}" cy="${cy + 5 * s}" r="${2.6 * s}" fill="#f08a8a" opacity=".65"/><circle cx="${cx + 7.5 * s}" cy="${cy + 5 * s}" r="${2.6 * s}" fill="#f08a8a" opacity=".65"/>
    <path d="M${cx - 3 * s} ${cy + 6 * s}q${3 * s} ${2.6 * s} ${6 * s} 0" stroke="#a3262f" stroke-width="${1.6 * s}" fill="none" stroke-linecap="round"/>`;

  const gate = (dome, doors, line) => `
    <rect x="14" y="42" width="72" height="48" rx="2" fill="#fbf2df"/>
    <rect x="70" y="42" width="16" height="48" fill="#eadcbf"/>
    <rect x="10" y="38" width="80" height="7" rx="2" fill="#e3d1ad"/>
    <rect x="36" y="25" width="28" height="15" fill="#fbf2df"/><rect x="56" y="25" width="8" height="15" fill="#eadcbf"/>
    <path d="M36 27c0-10 7-16 14-20 7 4 14 10 14 20z" fill="${dome}"/>
    <path d="M42 22c1-5 4-9 8-12" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M50 0v9m-4-5h8" stroke="${line}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M34 90V64a16 16 0 0 1 32 0v26z" fill="${doors}"/>
    <path d="M50 49v41M34 70h32M34 80h32" stroke="${line}" stroke-width="2"/>
    <rect x="20" y="52" width="8" height="12" rx="4" fill="#d9c6a0"/><rect x="72" y="52" width="8" height="12" rx="4" fill="#cdb791"/>`;

  window.ART = {
    /* ─── Символы городов / сувениры ─── */
    matr: `
      <path d="M50 7c-14 0-22 11-22 23 0 6 2 10 4 13-8 7-13 18-13 30 0 15 13 21 31 21s31-6 31-21c0-12-5-23-13-30 2-3 4-7 4-13C72 18 64 7 50 7z" fill="#c8323a"/>
      <path d="M50 7c-14 0-22 11-22 23 0 4 1 8 3 11 5-6 11-9 19-9s14 3 19 9c2-3 3-7 3-11C72 18 64 7 50 7z" fill="#e0aa3e"/>
      <circle cx="50" cy="33" r="13.5" fill="#fde7cf"/>
      <path d="M36.5 30c2-8 8-12 13.5-12s11.5 4 13.5 12c-4-3-8-5-13.5-5s-9.5 2-13.5 5z" fill="#7a3b1e"/>
      ${face(50, 33, 1)}
      <path d="M35 53c4-3 9-5 15-5s11 2 15 5c4 6 6 13 6 20 0 10-9 15-21 15s-21-5-21-15c0-7 2-14 6-20z" fill="#fdf2dc"/>
      <circle cx="50" cy="66" r="8" fill="#d1352b"/><circle cx="50" cy="66" r="3.2" fill="#f3c24a"/>
      <circle cx="41" cy="58" r="3" fill="#e0aa3e"/><circle cx="59" cy="58" r="3" fill="#e0aa3e"/>
      <path d="M39 75c5-4 8-4 11 0 3-4 6-4 11 0" stroke="#4f9a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`,

    boat: `
      <path d="M6 88q8-6 16 0t16 0 16 0 16 0 16 0 16 0" stroke="#4a90c8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M12 62h76l-10 17c-2 3-5 5-9 5H31c-4 0-7-2-9-5z" fill="#8a5a33"/>
      <path d="M12 62h76l-2.5 5h-71z" fill="#6e4423"/>
      <circle cx="34" cy="72" r="2.6" fill="#e0aa3e"/><circle cx="50" cy="72" r="2.6" fill="#e0aa3e"/><circle cx="66" cy="72" r="2.6" fill="#e0aa3e"/>
      <rect x="48" y="12" width="4.5" height="51" rx="2" fill="#5a3a20"/>
      <path d="M53 17c15 7 23 22 25 41H53z" fill="#fff8ea"/>
      <path d="M53 33h19c2 3 3.6 6 4.4 9H53z" fill="#d1352b"/>
      <path d="M48 20c-11 7-18 19-20 38h20z" fill="#f1e3c4"/>
      <path d="M53 6h16l-2.67 2.67H53z" fill="#fff"/>
      <path d="M53 8.67h13.33L65 10l1.33 1.33H53z" fill="#2b5fa8"/>
      <path d="M53 11.33h13.33L69 14H53z" fill="#d52b1e"/>
      <path d="M53 6h16l-4 4 4 4H53z" fill="none" stroke="#c9b48c" stroke-width=".7" stroke-linejoin="round"/>`,

    bell: `
      <path d="M50 10a5.5 5.5 0 0 1 5.5 5.5V19C69 22 76 34 76 50v14l8 10H16l8-10V50c0-16 7-28 20.5-31v-3.5A5.5 5.5 0 0 1 50 10z" fill="#e0aa3e"/>
      <path d="M16 74h68l2 6H14z" fill="#b9832a"/>
      <path d="M26 63h48" stroke="#b9832a" stroke-width="3"/>
      <path d="M26 57h48" stroke="#b9832a" stroke-width="1.6"/>
      <circle cx="50" cy="86" r="7.5" fill="#a87425"/>
      <path d="M35 32c-4 5-6 12-6 20v8" stroke="#f9e3a3" stroke-width="5" fill="none" stroke-linecap="round"/>`,

    bear: `
      <circle cx="25" cy="28" r="13" fill="#7c4f2c"/><circle cx="75" cy="28" r="13" fill="#7c4f2c"/>
      <circle cx="25" cy="28" r="6.5" fill="#c99a6b"/><circle cx="75" cy="28" r="6.5" fill="#c99a6b"/>
      <circle cx="50" cy="56" r="34" fill="#94623a"/>
      <ellipse cx="50" cy="68" rx="17" ry="13" fill="#e2c29b"/>
      <ellipse cx="50" cy="61" rx="6.5" ry="4.8" fill="#3a2418"/>
      <path d="M50 65v5m-7 2q7 5 14 0" stroke="#3a2418" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="36" cy="48" r="4" fill="#2a1a10"/><circle cx="64" cy="48" r="4" fill="#2a1a10"/>
      <circle cx="37.3" cy="46.6" r="1.3" fill="#fff"/><circle cx="65.3" cy="46.6" r="1.3" fill="#fff"/>`,

    sneg: `
      <path d="M67 54c7 9 7 22 2 32" stroke="#e8b84a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M67 62l5 3m-5 6l5 3m-6 6l5 2" stroke="#c9952e" stroke-width="2" stroke-linecap="round"/>
      <path d="M20 98c2-19 14-28 30-28s28 9 30 28z" fill="#3d7cc9"/>
      <path d="M28 78q22 11 44 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="50" cy="53" r="18.5" fill="#fde7cf"/>
      <path d="M32 49c4-7 10-9 18-9s14 2 18 9c-5-2-11-3-18-3s-13 1-18 3z" fill="#e8b84a"/>
      ${face(50, 55, 0.95)}
      <path d="M19 46C19 22 33 7 50 7s31 15 31 39z" fill="#3d7cc9"/>
      <path d="M19 46C19 22 33 7 50 7s31 15 31 39" fill="none" stroke="#fff" stroke-width="4.5"/>
      <g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M50 17v20M41 22l18 10M59 22L41 32"/></g>
      <circle cx="32" cy="34" r="2" fill="#fff"/><circle cx="68" cy="34" r="2" fill="#fff"/>`,

    fabric: `
      <path d="M16 60h56l14 26H30z" fill="#2b5fa8"/>
      <g fill="#fff" opacity=".9"><circle cx="40" cy="70" r="2.4"/><circle cx="54" cy="68" r="2.4"/><circle cx="48" cy="79" r="2.4"/><circle cx="64" cy="78" r="2.4"/><circle cx="70" cy="70" r="2.4"/></g>
      <rect x="12" y="22" width="62" height="42" rx="5" fill="#d1352b"/>
      <ellipse cx="74" cy="43" rx="9" ry="21" fill="#a8261f"/><ellipse cx="74" cy="43" rx="3.4" ry="8" fill="#6e1712"/>
      <g fill="#fdf2dc"><circle cx="24" cy="32" r="3.4"/><circle cx="40" cy="30" r="3.4"/><circle cx="56" cy="33" r="3.4"/><circle cx="31" cy="46" r="3.4"/><circle cx="48" cy="45" r="3.4"/><circle cx="63" cy="50" r="3.4"/><circle cx="22" cy="57" r="3.4"/><circle cx="40" cy="57" r="3.4"/></g>
      <g fill="#f3c24a"><circle cx="24" cy="32" r="1.3"/><circle cx="40" cy="30" r="1.3"/><circle cx="56" cy="33" r="1.3"/><circle cx="31" cy="46" r="1.3"/><circle cx="48" cy="45" r="1.3"/><circle cx="63" cy="50" r="1.3"/><circle cx="22" cy="57" r="1.3"/><circle cx="40" cy="57" r="1.3"/></g>`,

    cucumber: `
      <path d="M18 76c-7-9 1-23 17-34s36-21 45-14c7 7-2 23-18 34S27 85 18 76z" fill="#4f9a3a"/>
      <path d="M26 70c4-9 16-19 30-27" stroke="#8ccf64" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g fill="#2f6b22"><circle cx="34" cy="58" r="2"/><circle cx="46" cy="50" r="2"/><circle cx="58" cy="43" r="2"/><circle cx="70" cy="37" r="2"/><circle cx="40" cy="70" r="2"/><circle cx="54" cy="62" r="2"/><circle cx="66" cy="54" r="2"/></g>
      <path d="M79 27c3-11 13-15 19-12-1 9-9 15-19 12z" fill="#6cb84a"/>
      <path d="M76 26c-1-6-5-9-10-9" stroke="#4f9a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <g transform="translate(16 79)"><circle r="7" fill="#f3c24a"/><circle r="2.6" fill="#e08a1e"/></g>`,

    gate: gate("#e0aa3e", "#e0aa3e", "#b9832a"),
    gateSilver: gate("#c3cad3", "#c3cad3", "#8e98a5"),
    gateChoco: gate("#7a4526", "#7a4526", "#4d2a15"),

    /* ─── Неверные варианты для 1–4 ─── */
    top: `
      <rect x="46" y="8" width="8" height="18" rx="3" fill="#8a5a33"/>
      <path d="M14 46c0-14 16-22 36-22s36 8 36 22c0 16-18 34-36 46C32 80 14 62 14 46z" fill="#e8742a"/>
      <path d="M16 44c8 6 20 9 34 9s26-3 34-9" stroke="#fff" stroke-width="6" fill="none"/>
      <path d="M22 60c8 5 17 7 28 7s20-2 28-7" stroke="#2b5fa8" stroke-width="6" fill="none"/>`,
    ball: `
      <circle cx="50" cy="52" r="38" fill="#2b5fa8"/>
      <path d="M50 14a38 38 0 0 1 0 76" fill="#f3c24a"/>
      <path d="M14 42q36 18 72 0" stroke="#d1352b" stroke-width="9" fill="none"/>
      <path d="M30 26c6-5 13-7 20-7" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    plane: `
      <path d="M10 56l78-20c6-2 8 4 2 7L56 60z" fill="#dfe7f1"/>
      <path d="M10 56l46 4-6 8z" fill="#b8c6d8"/>
      <path d="M44 47L30 20h10l22 23z" fill="#2b5fa8"/>
      <path d="M48 60L38 86h10l18-30z" fill="#2b5fa8"/>
      <path d="M16 54L8 36h7l10 15z" fill="#d1352b"/>
      <g fill="#2b5fa8"><circle cx="62" cy="47" r="2"/><circle cx="70" cy="45" r="2"/><circle cx="78" cy="43" r="2"/></g>`,
    castle: `
      <rect x="22" y="40" width="56" height="50" fill="#d9c9e8"/>
      <rect x="12" y="30" width="18" height="60" fill="#c3aedb"/><rect x="70" y="30" width="18" height="60" fill="#c3aedb"/>
      <path d="M10 32L21 12l11 20z" fill="#d1352b"/><path d="M68 32l11-20 11 20z" fill="#d1352b"/>
      <path d="M40 40l10-18 10 18z" fill="#2b5fa8"/>
      <path d="M40 90V72a10 10 0 0 1 20 0v18z" fill="#7c4f2c"/>
      <rect x="17" y="46" width="8" height="10" rx="4" fill="#fff"/><rect x="75" y="46" width="8" height="10" rx="4" fill="#fff"/>`,
    drum: `
      <path d="M20 24l20 22M80 24L60 46" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>
      <circle cx="19" cy="22" r="5" fill="#e0aa3e"/><circle cx="81" cy="22" r="5" fill="#e0aa3e"/>
      <path d="M16 50v26c0 8 15 14 34 14s34-6 34-14V50z" fill="#d1352b"/>
      <path d="M16 56l11 26 11-26 12 30 12-30 11 26 11-26" stroke="#f3c24a" stroke-width="3.5" fill="none"/>
      <ellipse cx="50" cy="50" rx="34" ry="12" fill="#fdf2dc" stroke="#e0aa3e" stroke-width="3"/>`,
    pipe: `
      <rect x="44" y="6" width="13" height="88" rx="6" fill="#c99a6b" transform="rotate(30 50 50)"/>
      <rect x="44" y="6" width="13" height="16" rx="5" fill="#8a5a33" transform="rotate(30 50 50)"/>
      <g fill="#5a3a20" transform="rotate(30 50 50)"><circle cx="50.5" cy="38" r="2.6"/><circle cx="50.5" cy="50" r="2.6"/><circle cx="50.5" cy="62" r="2.6"/><circle cx="50.5" cy="74" r="2.6"/></g>`,
    fox: `
      <path d="M14 14l22 22-14 8z" fill="#e8742a"/><path d="M86 14L64 36l14 8z" fill="#e8742a"/>
      <path d="M18 20l10 12-6 4z" fill="#3a2418"/><path d="M82 20L72 32l6 4z" fill="#3a2418"/>
      <path d="M16 40c6-10 20-14 34-14s28 4 34 14c-4 22-18 40-34 48-16-8-30-26-34-48z" fill="#e8742a"/>
      <path d="M18 44c10 4 20 10 24 22-2 10-6 16-8 18C24 76 19 58 18 44zM82 44c-10 4-20 10-24 22 2 10 6 16 8 18 10-8 15-26 16-40z" fill="#fdf2dc"/>
      <circle cx="50" cy="82" r="5" fill="#2a1a10"/>
      <circle cx="37" cy="52" r="3.6" fill="#2a1a10"/><circle cx="63" cy="52" r="3.6" fill="#2a1a10"/>`,
    hare: `
      <ellipse cx="36" cy="26" rx="8" ry="24" fill="#b8b2a8"/><ellipse cx="64" cy="26" rx="8" ry="24" fill="#b8b2a8"/>
      <ellipse cx="36" cy="28" rx="3.6" ry="17" fill="#f2c4c4"/><ellipse cx="64" cy="28" rx="3.6" ry="17" fill="#f2c4c4"/>
      <circle cx="50" cy="64" r="28" fill="#cfc9be"/>
      <ellipse cx="50" cy="74" rx="12" ry="9" fill="#f4f0e8"/>
      <ellipse cx="50" cy="69" rx="4" ry="3" fill="#d1758a"/>
      <circle cx="39" cy="58" r="3.4" fill="#2a1a10"/><circle cx="61" cy="58" r="3.4" fill="#2a1a10"/>`,
    redhood: `
      <path d="M14 98c0-28 12-44 36-44s36 16 36 44z" fill="#c8323a"/>
      <path d="M18 60C18 30 31 12 50 12s32 18 32 48c-6-10-18-16-32-16S24 50 18 60z" fill="#d1352b"/>
      <circle cx="50" cy="52" r="17" fill="#fde7cf"/>
      <path d="M33 48c3-8 10-11 17-11s14 3 17 11c-5-3-11-4-17-4s-12 1-17 4z" fill="#8a5a33"/>
      ${face(50, 54, 0.95)}
      <path d="M40 72l10 8 10-8" fill="#fff"/>`,
    flower: `
      <path d="M50 96V66" stroke="#4f9a3a" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 86c-10-10-22-8-26-4 6 6 18 8 26 4zM50 80c10-10 22-8 26-4-6 6-18 8-26 4z" fill="#6cb84a"/>
      <path d="M27 50c-6-12 0-22 10-23 3 9 3 18-2 25zM73 50c6-12 0-22-10-23-3 9-3 18 2 25z" fill="#e57aa3"/>
      <path d="M38 33c-3 8-3 16-1 22M62 33c3 8 3 16 1 22" stroke="#e8b84a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M39 58c0-7 5-11 11-11s11 4 11 11z" fill="#7fb64a"/>
      <circle cx="50" cy="35" r="12.5" fill="#fde7cf"/>
      <path d="M37.5 34c0-9 6-14.5 12.5-14.5S62.5 25 62.5 34c-3-4-7.5-6-12.5-6s-9.5 2-12.5 6z" fill="#e8b84a"/>
      <circle cx="61" cy="24" r="3.2" fill="#f08ab0"/>
      ${face(50, 36, 0.75)}
      <path d="M23 48c4 15 14 23 27 23s23-8 27-23c-8 4-17 6-27 6s-19-2-27-6z" fill="#f08ab0"/>
      <path d="M37 52c2 9 7 15 13 19 6-4 11-10 13-19-4 2-8 3-13 3s-9-1-13-3z" fill="#f7a8c6"/>`,

    rocket: `
      <path d="M50 6c16 12 22 32 18 58H32C28 38 34 18 50 6z" fill="#eef2f7"/>
      <path d="M50 6c7 5 12 12 15 20H35c3-8 8-15 15-20z" fill="#d1352b"/>
      <circle cx="50" cy="40" r="8" fill="#2b5fa8" stroke="#c3cad3" stroke-width="3"/>
      <path d="M32 50L18 70l14-2zM68 50l14 20-14-2z" fill="#d1352b"/>
      <path d="M38 64h24l-4 10H42z" fill="#8e98a5"/>
      <path d="M42 74c0 10 4 16 8 20 4-4 8-10 8-20z" fill="#f3a23a"/><path d="M46 74c0 6 2 10 4 13 2-3 4-7 4-13z" fill="#f3c24a"/>`,
    candy: `
      <path d="M26 50L8 34v32zM74 50l18-16v32z" fill="#e8742a"/>
      <ellipse cx="50" cy="50" rx="27" ry="19" fill="#d1352b"/>
      <path d="M32 38q18 12 36 24M30 50q20 12 30 18M42 33q16 10 30 20" stroke="#fdf2dc" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    pumpkin: `
      <path d="M50 26c-2-8 2-14 8-16" stroke="#4f9a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="32" cy="58" rx="20" ry="30" fill="#e8742a"/><ellipse cx="68" cy="58" rx="20" ry="30" fill="#e8742a"/>
      <ellipse cx="50" cy="58" rx="18" ry="32" fill="#f3913a"/>
      <path d="M50 28v60" stroke="#d0621e" stroke-width="2.5"/>`,
    carrot: `
      <g transform="translate(50 52) rotate(28) scale(.92) translate(-50 -52)">
        <path d="M50 26c-2-10-8-17-17-19 0 9 6 16 17 19z" fill="#4f9a3a"/>
        <path d="M50 26c4-9 12-13 21-12-3 9-11 13-21 12z" fill="#5aa843"/>
        <path d="M50 26c0-12 4-20 10-24 2 10-2 18-10 24z" fill="#6cb84a"/>
        <path d="M35 32c0-5 7-8 15-8s15 3 15 8c0 18-7 40-13 58-1 3-3 3-4 0C42 72 35 50 35 32z" fill="#f08a2a"/>
        <path d="M58 26c4 2 7 4 7 6 0 16-6 36-11 52 2-18 5-38 4-58z" fill="#d9701a" opacity=".55"/>
        <path d="M40 36c0 10 2 22 5 32" stroke="#f7b25e" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M37 44h7M53 52h8M41 63h6M51 72h6M46 81h4" stroke="#c9641a" stroke-width="2.4" stroke-linecap="round"/>
      </g>`,


    /* ─── Значки режимов ─── */
    book: `
      <path d="M8 24c14-4 28-2 42 8v58c-14-10-28-12-42-8z" fill="#fdf2dc"/>
      <path d="M92 24c-14-4-28-2-42 8v58c14-10 28-12 42-8z" fill="#fffaf0"/>
      <path d="M50 32v58" stroke="#c9b48c" stroke-width="2"/>
      <g stroke="#b9a37a" stroke-width="2.4" stroke-linecap="round"><path d="M16 38q14-2 26 4M16 48q14-2 26 4M16 58q14-2 26 4M58 42q12-6 26-4M58 52q12-6 26-4"/></g>
      <path d="M58 62q12-6 26-4" stroke="#d1352b" stroke-width="3" stroke-linecap="round"/>
      <path d="M66 6l14 14-30 30-16 4 4-16z" fill="#e0aa3e"/><path d="M38 38l-4 16 16-4z" fill="#fdf2dc"/><path d="M34 54l3-8 5 5z" fill="#2d1a14"/>`,
    hourglass: `
      <rect x="20" y="8" width="60" height="9" rx="4" fill="#8a5a33"/><rect x="20" y="83" width="60" height="9" rx="4" fill="#8a5a33"/>
      <path d="M28 17h44c0 18-14 24-18 33 4 9 18 15 18 33H28c0-18 14-24 18-33-4-9-18-15-18-33z" fill="#e8f1f8" stroke="#c3cad3" stroke-width="2"/>
      <path d="M34 24h32c-2 10-10 14-16 22-6-8-14-12-16-22z" fill="#e0aa3e"/>
      <path d="M50 52v14M34 80c2-8 8-12 16-12s14 4 16 12z" fill="#e0aa3e" stroke="#e0aa3e" stroke-width="2"/>`,
    team: `
      <circle cx="26" cy="40" r="12" fill="#e8b84a"/><path d="M8 84c0-18 8-28 18-28s18 10 18 28z" fill="#2b5fa8"/>
      <circle cx="74" cy="40" r="12" fill="#8a5a33"/><path d="M56 84c0-18 8-28 18-28s18 10 18 28z" fill="#4f9a3a"/>
      <circle cx="50" cy="34" r="14" fill="#fde7cf"/><path d="M36 30c2-8 8-12 14-12s12 4 14 12c-4-3-9-4-14-4s-10 1-14 4z" fill="#5a3a20"/>
      <path d="M28 90c0-22 10-34 22-34s22 12 22 34z" fill="#d1352b"/>`,

    /* ─── Профессии (СПО) ─── */
    brush: `
      <path d="M12 64c0-26 18-46 42-46 20 0 34 12 34 28 0 12-10 16-18 14-8-2-12 4-10 10 3 10-6 18-18 18-18 0-30-10-30-24z" fill="#f1dfb9"/>
      <circle cx="34" cy="38" r="6" fill="#d1352b"/><circle cx="54" cy="30" r="6" fill="#2b5fa8"/><circle cx="72" cy="38" r="6" fill="#4f9a3a"/><circle cx="28" cy="58" r="6" fill="#e0aa3e"/>
      <circle cx="44" cy="72" r="6" fill="#fffaf0"/>
      <path d="M90 6L60 54" stroke="#8a5a33" stroke-width="6" stroke-linecap="round"/>
      <path d="M62 50l-6 10c-2 4 0 8 4 6l8-8z" fill="#2d1a14"/>`,
    key: `
      <circle cx="30" cy="34" r="20" fill="none" stroke="#e0aa3e" stroke-width="10"/>
      <path d="M44 48l40 40" stroke="#e0aa3e" stroke-width="10" stroke-linecap="round"/>
      <path d="M70 74l8-8M78 82l8-8" stroke="#e0aa3e" stroke-width="9" stroke-linecap="round"/>
      <circle cx="30" cy="34" r="20" fill="none" stroke="#b9832a" stroke-width="2"/>`,
    enamel: `
      <circle cx="50" cy="50" r="40" fill="#e0aa3e"/><circle cx="50" cy="50" r="40" fill="none" stroke="#b9832a" stroke-width="3" stroke-dasharray="3 4"/>
      <circle cx="50" cy="50" r="31" fill="#fffaf0"/>
      <g fill="#d1352b"><circle cx="50" cy="38" r="8"/><circle cx="39" cy="48" r="8"/><circle cx="61" cy="48" r="8"/><circle cx="43" cy="60" r="8"/><circle cx="57" cy="60" r="8"/></g>
      <circle cx="50" cy="50" r="6" fill="#f3c24a"/>
      <path d="M26 54c6-2 10 0 12 4M74 54c-6-2-10 0-12 4" stroke="#4f9a3a" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    flag: `
      <rect x="22" y="8" width="6" height="86" rx="3" fill="#8a5a33"/>
      <path d="M28 12h56l-12 16 12 16H28z" fill="#e0aa3e"/>
      <circle cx="52" cy="28" r="8" fill="#fffaf0"/><circle cx="52" cy="28" r="3.4" fill="#d1352b"/>
      <circle cx="25" cy="8" r="6" fill="#d1352b"/>`,
    cheese: `
      <path d="M8 64L74 26l18 24v32H8z" fill="#f3c24a"/>
      <path d="M8 64h84v18H8z" fill="#e0aa3e"/>
      <path d="M8 64L74 26l18 24z" fill="#f8d873"/>
      <g fill="#d99a26"><circle cx="30" cy="74" r="5"/><circle cx="60" cy="76" r="4"/><ellipse cx="56" cy="50" rx="6" ry="3.5"/><ellipse cx="76" cy="44" rx="4" ry="2.6"/><circle cx="80" cy="70" r="3"/></g>`,
    party: `
      <path d="M6 20q44 26 88 0" stroke="#8a5a33" stroke-width="2.4" fill="none"/>
      <path d="M14 24l4 18 10-14z" fill="#d1352b"/><path d="M34 32l2 18 12-12z" fill="#2b5fa8"/><path d="M56 32l6 17 8-15z" fill="#e0aa3e"/><path d="M76 26l8 16 6-17z" fill="#4f9a3a"/>
      <path d="M50 56l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#e0aa3e"/>
      <circle cx="20" cy="70" r="4" fill="#d1352b"/><circle cx="82" cy="72" r="4" fill="#2b5fa8"/><circle cx="26" cy="88" r="3" fill="#4f9a3a"/><circle cx="78" cy="90" r="3" fill="#d1352b"/>`,
    hammer: `
      <rect x="10" y="66" width="44" height="26" rx="3" fill="#efe6d4"/>
      <path d="M14 80c6-4 10 2 16-2s10 2 16-2" stroke="#c9b48c" stroke-width="2.6" fill="none"/>
      <path d="M56 58l26-26" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/>
      <rect x="66" y="8" width="16" height="30" rx="3" fill="#8e98a5" transform="rotate(45 74 23)"/>
      <path d="M30 60l18-34" stroke="#c3cad3" stroke-width="6" stroke-linecap="round"/><path d="M30 60l-4 8" stroke="#8e98a5" stroke-width="4" stroke-linecap="round"/>`,

    /* ─── Разное ─── */
    suitcase: `
      <rect x="36" y="10" width="28" height="14" rx="6" fill="none" stroke="#7a2a1e" stroke-width="6"/>
      <rect x="10" y="22" width="80" height="66" rx="10" fill="#c8323a"/>
      <rect x="10" y="22" width="80" height="66" rx="10" fill="none" stroke="#8f1f24" stroke-width="3"/>
      <path d="M30 22v66M70 22v66" stroke="#8f1f24" stroke-width="5"/>
      <rect x="40" y="44" width="22" height="16" rx="3" fill="#fdf2dc"/><path d="M44 56l5-7 4 4 3-3 4 6z" fill="#4f9a3a"/>
      <circle cx="22" cy="92" r="4" fill="#3a2418"/><circle cx="78" cy="92" r="4" fill="#3a2418"/>`,
    pin: `<path d="M50 6c-18 0-30 13-30 29 0 22 30 55 30 55s30-33 30-55C80 19 68 6 50 6z" fill="#d1352b"/><circle cx="50" cy="35" r="12" fill="#fffaf0"/>`
  };

  /* Нейтральный значок города (храм) — показывается, пока загадка не отгадана */
  window.churchArt = function (dome, stars) {
    return `
      <path d="M8 90c10-6 24-8 42-8s32 2 42 8z" fill="#8dba68"/>
      <rect x="24" y="48" width="52" height="40" fill="#fbf2df"/>
      <rect x="62" y="48" width="14" height="40" fill="#eadcbf"/>
      <rect x="20" y="44" width="60" height="6" rx="2" fill="#e3d1ad"/>
      <rect x="37" y="30" width="26" height="16" fill="#fbf2df"/><rect x="55" y="30" width="8" height="16" fill="#eadcbf"/>
      <path d="M35 32c0-12 8-19 15-25 7 6 15 13 15 25z" fill="${dome}"/>
      <path d="M41 26c1-6 4-10 8-14" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${stars ? '<g fill="#f3c24a"><circle cx="45" cy="25" r="1.8"/><circle cx="55" cy="22" r="1.8"/><circle cx="51" cy="29" r="1.8"/><circle cx="58" cy="29" r="1.6"/></g>' : ""}
      <path d="M50 0v8m-3.5-4.5h7" stroke="#b9832a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M42 88V72a8 8 0 0 1 16 0v16z" fill="#8a5a33"/>
      <rect x="29" y="56" width="7" height="11" rx="3.5" fill="#d9c6a0"/><rect x="66" y="56" width="7" height="11" rx="3.5" fill="#cdb791"/>
      <rect x="46" y="35" width="8" height="8" rx="4" fill="#d9c6a0"/>`;
  };

  window.icon = function (name, cls) {
    const body = window.ART[name] || window.ART.pin;
    return `<svg viewBox="0 0 100 100" class="${cls || "ic"}" aria-hidden="true" focusable="false">${body}</svg>`;
  };

  /* Веточка рябины с листьями — украшение, как на доске */
  window.rowan = function (cls) {
    return `<svg viewBox="0 0 120 90" class="${cls || "rowan"}" aria-hidden="true">
      <path d="M8 70c22-6 36-18 46-34M54 36c10 10 24 14 40 12" stroke="#5a7a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M10 70c-2-10 4-18 14-20-2 10-6 16-14 20zM22 64c2-10 10-16 20-14-4 8-10 14-20 14zM34 54c0-10 6-18 16-18-2 10-8 16-16 18z" fill="#6aa43c"/>
      <path d="M94 48c8-6 18-6 22-2-6 6-14 6-22 2zM84 48c4-10 14-14 20-12-4 8-12 12-20 12zM74 46c6-8 16-10 22-6-6 6-14 8-22 6z" fill="#7fb64a"/>
      <g fill="#d1352b"><circle cx="54" cy="40" r="6"/><circle cx="64" cy="44" r="6"/><circle cx="58" cy="51" r="6"/><circle cx="47" cy="48" r="6"/><circle cx="69" cy="54" r="5.4"/><circle cx="52" cy="58" r="5.4"/><circle cx="62" cy="61" r="5"/></g>
      <g fill="#fff" opacity=".6"><circle cx="52" cy="38" r="1.6"/><circle cx="62" cy="42" r="1.6"/><circle cx="56" cy="49" r="1.6"/><circle cx="45" cy="46" r="1.6"/><circle cx="67" cy="52" r="1.4"/><circle cx="50" cy="56" r="1.4"/></g>
    </svg>`;
  };
})();
