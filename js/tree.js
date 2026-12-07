/**
 * ============================================================================
 * BỘ HIỂN THỊ CÂY LỄ HỘI TRUNG TÂM & VẬT PHẨM TREO TƯƠNG TÁC
 * ============================================================================
 * - Giáng Sinh: Cây thông Noel lung linh ánh đèn + Lò sưởi ấm cúng + Hộp quà.
 * - Tết Nguyên Đán: Cây mai vàng rực rỡ + Nồi bánh chưng đỏ lửa nghi ngút khói + Đèn lồng.
 */

window.FestiveApp = window.FestiveApp || {};

(function () {
  const CONFIG = window.FestiveApp.CONFIG;
  const Ornaments = window.FestiveApp.Ornaments;

  function buildChristmasSceneSvg() {
    return `
      <svg class="tree-scene-svg" viewBox="0 0 600 660" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cây thông Noel và lò sưởi ấm cúng">
        <defs>
          <radialGradient id="xmasGlow" cx="50%" cy="42%" r="50%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="0.28"/>
            <stop offset="65%" stop-color="#10b981" stop-opacity="0.08"/>
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="pineLayer1" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#15803d"/>
            <stop offset="100%" stop-color="#064e3b"/>
          </linearGradient>
          <linearGradient id="pineLayer2" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#16a34a"/>
            <stop offset="100%" stop-color="#065f46"/>
          </linearGradient>
          <linearGradient id="pineLayer3" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#22c55e"/>
            <stop offset="100%" stop-color="#15803d"/>
          </linearGradient>
          <linearGradient id="goldStarTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="50%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>

        <!-- Hào quang nền phía sau cây thông -->
        <circle cx="300" cy="300" r="265" fill="url(#xmasGlow)"/>

        <!-- Tuyết phủ mặt đất -->
        <ellipse cx="300" cy="618" rx="255" ry="28" fill="#e2e8f0" opacity="0.22"/>
        <ellipse cx="300" cy="614" rx="215" ry="20" fill="#f8fafc" opacity="0.88"/>

        <!-- Thân cây thông -->
        <rect x="274" y="532" width="52" height="72" rx="6" fill="#5c3317"/>
        <rect x="282" y="532" width="12" height="72" fill="#7c4724" opacity="0.55"/>
        <ellipse cx="300" cy="604" rx="48" ry="11" fill="#b45309" opacity="0.4"/>

        <!-- Tán lá tầng dưới cùng -->
        <path d="M300 325 L108 552 Q180 572 300 564 Q420 572 492 552 Z" fill="url(#pineLayer1)" stroke="#064e3b" stroke-width="2"/>
        <!-- Viền tuyết tầng dưới -->
        <path d="M122 536 Q165 554 208 542 Q255 562 300 546 Q345 562 392 542 Q435 554 478 536 L492 552 Q420 572 300 564 Q180 572 108 552 Z" fill="#f1f5f9" opacity="0.85"/>

        <!-- Tán lá tầng thứ 3 -->
        <path d="M300 232 L138 446 Q210 468 300 458 Q390 468 462 446 Z" fill="url(#pineLayer2)" stroke="#065f46" stroke-width="2"/>
        <path d="M150 431 Q192 448 232 436 Q268 452 300 440 Q332 452 368 436 Q408 448 450 431 L462 446 Q390 468 300 458 Q210 468 138 446 Z" fill="#f8fafc" opacity="0.82"/>

        <!-- Tán lá tầng thứ 2 -->
        <path d="M300 152 L175 344 Q235 362 300 354 Q365 362 425 344 Z" fill="url(#pineLayer2)" stroke="#047857" stroke-width="2"/>
        <path d="M188 330 Q222 346 258 335 Q282 348 300 338 Q318 348 342 335 Q378 346 412 330 L425 344 Q365 362 300 354 Q235 362 175 344 Z" fill="#ffffff" opacity="0.82"/>

        <!-- Tán lá đỉnh -->
        <path d="M300 78 L215 242 Q258 256 300 250 Q342 256 385 242 Z" fill="url(#pineLayer3)" stroke="#15803d" stroke-width="2"/>
        <path d="M225 229 Q254 242 280 234 Q300 244 320 234 Q346 242 375 229 L385 242 Q342 256 300 250 Q258 256 215 242 Z" fill="#ffffff" opacity="0.86"/>

        <!-- Dây kim tuyến vàng uốn lượn -->
        <path d="M242 192 Q300 226 362 196" stroke="#fde047" stroke-width="3.2" stroke-dasharray="6 4" stroke-linecap="round" opacity="0.9"/>
        <path d="M200 296 Q300 342 406 296" stroke="#fbbf24" stroke-width="3.6" stroke-dasharray="7 4" stroke-linecap="round" opacity="0.9"/>
        <path d="M162 408 Q300 462 440 406" stroke="#fde047" stroke-width="4" stroke-dasharray="8 4" stroke-linecap="round" opacity="0.88"/>
        <path d="M132 512 Q300 572 470 508" stroke="#fbbf24" stroke-width="4.2" stroke-dasharray="8 5" stroke-linecap="round" opacity="0.85"/>

        <!-- Đèn nháy lấp lánh -->
        <g class="fairy-lights">
          <circle class="fairy-light delay-1" cx="268" cy="176" r="4.5" fill="#fef08a"/>
          <circle class="fairy-light delay-2" cx="332" cy="182" r="4.5" fill="#f87171"/>
          <circle class="fairy-light delay-3" cx="236" cy="264" r="5" fill="#60a5fa"/>
          <circle class="fairy-light delay-4" cx="300" cy="274" r="5" fill="#fde047"/>
          <circle class="fairy-light delay-1" cx="364" cy="268" r="5" fill="#fb7185"/>
          <circle class="fairy-light delay-2" cx="204" cy="370" r="5" fill="#fde047"/>
          <circle class="fairy-light delay-3" cx="266" cy="382" r="5" fill="#34d399"/>
          <circle class="fairy-light delay-4" cx="342" cy="386" r="5" fill="#f87171"/>
          <circle class="fairy-light delay-1" cx="404" cy="372" r="5" fill="#60a5fa"/>
          <circle class="fairy-light delay-2" cx="164" cy="488" r="5.5" fill="#fb7185"/>
          <circle class="fairy-light delay-3" cx="235" cy="500" r="5.5" fill="#fde047"/>
          <circle class="fairy-light delay-4" cx="312" cy="508" r="5.5" fill="#38bdf8"/>
          <circle class="fairy-light delay-1" cx="385" cy="498" r="5.5" fill="#fde047"/>
          <circle class="fairy-light delay-2" cx="445" cy="486" r="5.5" fill="#4ade80"/>
        </g>

        <!-- Ngôi sao đỉnh cây (có thể bấm để tạo hiệu ứng ánh sao) -->
        <g class="tree-topper-star" data-topper="true">
          <circle cx="300" cy="58" r="34" fill="#fde047" opacity="0.22"/>
          <polygon points="300,22 309,44 333,46 315,61 320,85 300,72 280,85 285,61 267,46 291,44" fill="url(#goldStarTop)" stroke="#fef9c3" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="300" cy="56" r="5" fill="#ffffff" opacity="0.75"/>
        </g>

        <!-- Hộp quà dưới gốc cây (bên trái) -->
        <g transform="translate(154, 558)">
          <rect x="0" y="10" width="52" height="42" rx="4" fill="#dc2626" stroke="#fca5a5" stroke-width="1.5"/>
          <rect x="22" y="10" width="8" height="42" fill="#facc15"/>
          <rect x="0" y="26" width="52" height="8" fill="#facc15"/>
          <path d="M26 10 C18 0 12 6 19 11 Z" fill="#fde047"/>
          <path d="M26 10 C34 0 40 6 33 11 Z" fill="#facc15"/>
        </g>
        <g transform="translate(212, 574)">
          <rect x="0" y="8" width="40" height="32" rx="4" fill="#2563eb" stroke="#93c5fd" stroke-width="1.4"/>
          <rect x="17" y="8" width="6" height="32" fill="#f8fafc"/>
          <rect x="0" y="21" width="40" height="6" fill="#f8fafc"/>
          <circle cx="20" cy="7" r="4" fill="#ef4444"/>
        </g>

        <!-- LÒ SƯỞI ẤM CÚNG (bên phải gốc cây) -->
        <g transform="translate(382, 488)" aria-label="Lò sưởi Giáng Sinh">
          <!-- Ống khói & thân lò gạch -->
          <rect x="22" y="-12" width="96" height="24" rx="3" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1"/>
          <rect x="10" y="12" width="120" height="106" rx="6" fill="#991b1b" stroke="#7f1d1d" stroke-width="2"/>
          <!-- Đường gạch trang trí -->
          <line x1="12" y1="36" x2="128" y2="36" stroke="#7f1d1d" stroke-width="2" opacity="0.65"/>
          <line x1="12" y1="62" x2="128" y2="62" stroke="#7f1d1d" stroke-width="2" opacity="0.65"/>
          <line x1="12" y1="88" x2="128" y2="88" stroke="#7f1d1d" stroke-width="2" opacity="0.65"/>
          <!-- Mặt đá bệ lò sưởi -->
          <rect x="2" y="6" width="136" height="12" rx="4" fill="#78350f" stroke="#fbbf24" stroke-width="1.2"/>
          <rect x="4" y="114" width="132" height="10" rx="3" fill="#475569"/>
          <!-- Vòng lá thông & tất nhỏ trên lò sưởi -->
          <path d="M16 14 Q42 26 70 16 Q98 26 124 14" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
          <circle cx="38" cy="20" r="3" fill="#ef4444"/>
          <circle cx="70" cy="18" r="3" fill="#fde047"/>
          <circle cx="102" cy="20" r="3" fill="#ef4444"/>
          <path d="M26 18 L34 18 L34 32 C34 35 39 36 39 39 C39 42 34 43 29 43 L25 43 Z" fill="#dc2626"/>
          <rect x="25" y="16" width="10" height="4" rx="1.5" fill="#f8fafc"/>
          <path d="M104 18 L112 18 L112 32 C112 35 117 36 117 39 C117 42 112 43 107 43 L103 43 Z" fill="#16a34a"/>
          <rect x="103" y="16" width="10" height="4" rx="1.5" fill="#f8fafc"/>

          <!-- Khoang lửa -->
          <path d="M32 114 L32 64 C32 45 108 45 108 64 L108 114 Z" fill="#1c1917"/>
          <ellipse cx="70" cy="108" rx="32" ry="10" fill="#ea580c" opacity="0.35"/>
          <!-- Khúc củi -->
          <rect x="42" y="102" width="56" height="9" rx="4" fill="#5c3317" transform="rotate(-6 70 106)"/>
          <rect x="44" y="104" width="52" height="8" rx="4" fill="#7c2d12" transform="rotate(7 70 108)"/>
          <!-- Ngọn lửa bập bùng -->
          <g class="animated-flame">
            <path d="M52 106 C45 86 58 72 68 58 C73 74 88 82 86 106 Z" fill="#f97316"/>
            <path d="M58 106 C54 90 64 80 70 70 C75 82 82 88 80 106 Z" fill="#facc15"/>
            <path d="M64 106 C62 96 67 90 70 84 C73 90 76 96 74 106 Z" fill="#fef9c3"/>
          </g>
        </g>
      </svg>
    `;
  }

  function buildTetSceneSvg() {
    return `
      <svg class="tree-scene-svg" viewBox="0 0 600 660" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cây mai vàng ngày Tết và nồi bánh chưng đỏ lửa">
        <defs>
          <radialGradient id="tetGlow" cx="50%" cy="40%" r="52%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="0.28"/>
            <stop offset="65%" stop-color="#f97316" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#450a0a" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="tetPot" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="55%" stop-color="#b91c1c"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </linearGradient>
          <linearGradient id="maiTrunk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#78350f"/>
            <stop offset="100%" stop-color="#451a03"/>
          </linearGradient>
        </defs>

        <!-- Hào quang vàng xuân -->
        <circle cx="300" cy="280" r="265" fill="url(#tetGlow)"/>

        <!-- Đèn lồng treo hai góc trên -->
        <g class="swaying-lantern delay-1" transform="translate(84, 34)">
          <line x1="22" y1="-34" x2="22" y2="8" stroke="#fde047" stroke-width="2"/>
          <rect x="13" y="8" width="18" height="5" rx="2" fill="#eab308"/>
          <ellipse cx="22" cy="30" rx="20" ry="18" fill="#dc2626" stroke="#fde047" stroke-width="1.5"/>
          <ellipse cx="22" cy="30" rx="11" ry="18" fill="none" stroke="#facc15" stroke-width="1" opacity="0.75"/>
          <rect x="13" y="48" width="18" height="5" rx="2" fill="#eab308"/>
          <line x1="19" y1="53" x2="18" y2="70" stroke="#ef4444" stroke-width="2"/>
          <line x1="22" y1="53" x2="22" y2="73" stroke="#fde047" stroke-width="2"/>
          <line x1="25" y1="53" x2="26" y2="70" stroke="#ef4444" stroke-width="2"/>
        </g>

        <g class="swaying-lantern delay-2" transform="translate(472, 38)">
          <line x1="22" y1="-38" x2="22" y2="8" stroke="#fde047" stroke-width="2"/>
          <rect x="13" y="8" width="18" height="5" rx="2" fill="#eab308"/>
          <ellipse cx="22" cy="30" rx="20" ry="18" fill="#dc2626" stroke="#fde047" stroke-width="1.5"/>
          <ellipse cx="22" cy="30" rx="11" ry="18" fill="none" stroke="#facc15" stroke-width="1" opacity="0.75"/>
          <rect x="13" y="48" width="18" height="5" rx="2" fill="#eab308"/>
          <line x1="19" y1="53" x2="18" y2="70" stroke="#ef4444" stroke-width="2"/>
          <line x1="22" y1="53" x2="22" y2="73" stroke="#fde047" stroke-width="2"/>
          <line x1="25" y1="53" x2="26" y2="70" stroke="#ef4444" stroke-width="2"/>
        </g>

        <!-- Nền sân gạch ấm -->
        <ellipse cx="300" cy="618" rx="255" ry="26" fill="#7f1d1d" opacity="0.45"/>

        <!-- Thân & cành cây mai cổ thụ uốn lượn nghệ thuật -->
        <path d="M294 504 C288 446 270 402 292 346 C312 296 318 242 295 162" stroke="url(#maiTrunk)" stroke-width="24" stroke-linecap="round"/>
        <path d="M296 420 C248 394 185 378 126 322" stroke="url(#maiTrunk)" stroke-width="14" stroke-linecap="round"/>
        <path d="M210 374 C180 326 168 278 156 230" stroke="url(#maiTrunk)" stroke-width="9" stroke-linecap="round"/>
        <path d="M174 348 C134 352 104 334 86 300" stroke="url(#maiTrunk)" stroke-width="7" stroke-linecap="round"/>
        <path d="M296 370 C355 342 422 330 478 274" stroke="url(#maiTrunk)" stroke-width="14" stroke-linecap="round"/>
        <path d="M388 334 C418 286 436 244 452 194" stroke="url(#maiTrunk)" stroke-width="9" stroke-linecap="round"/>
        <path d="M428 308 C466 312 496 298 518 268" stroke="url(#maiTrunk)" stroke-width="7" stroke-linecap="round"/>
        <path d="M300 286 C252 246 232 204 222 146" stroke="url(#maiTrunk)" stroke-width="10" stroke-linecap="round"/>
        <path d="M302 244 C346 212 374 176 388 128" stroke="url(#maiTrunk)" stroke-width="9" stroke-linecap="round"/>
        <path d="M296 184 C284 140 294 108 312 84" stroke="url(#maiTrunk)" stroke-width="7" stroke-linecap="round"/>

        <!-- Tán hoa mai vàng & nụ hồng đào nở rộ -->
        <g id="tet-blossoms">
          <!-- Cụm đỉnh -->
          <g transform="translate(306 94)">
            <circle cx="0" cy="-9" r="7" fill="#fde047"/><circle cx="8.5" cy="-2.5" r="7" fill="#facc15"/><circle cx="5.2" cy="7.2" r="7" fill="#fde047"/><circle cx="-5.2" cy="7.2" r="7" fill="#facc15"/><circle cx="-8.5" cy="-2.5" r="7" fill="#fde047"/><circle cx="0" cy="0" r="4" fill="#ea580c"/>
          </g>
          <g transform="translate(232 148)">
            <circle cx="0" cy="-8" r="6" fill="#fde047"/><circle cx="7.6" cy="-2.4" r="6" fill="#facc15"/><circle cx="4.7" cy="6.4" r="6" fill="#fde047"/><circle cx="-4.7" cy="6.4" r="6" fill="#facc15"/><circle cx="-7.6" cy="-2.4" r="6" fill="#fde047"/><circle cx="0" cy="0" r="3.4" fill="#ea580c"/>
          </g>
          <g transform="translate(384 134)">
            <circle cx="0" cy="-8" r="6.5" fill="#fde047"/><circle cx="8" cy="-2.4" r="6.5" fill="#facc15"/><circle cx="5" cy="6.6" r="6.5" fill="#fde047"/><circle cx="-5" cy="6.6" r="6.5" fill="#facc15"/><circle cx="-8" cy="-2.4" r="6.5" fill="#fde047"/><circle cx="0" cy="0" r="3.5" fill="#ea580c"/>
          </g>
          <!-- Cụm trái -->
          <g transform="translate(160 228)">
            <circle cx="0" cy="-8" r="6.5" fill="#fde047"/><circle cx="8" cy="-2.4" r="6.5" fill="#facc15"/><circle cx="5" cy="6.6" r="6.5" fill="#fde047"/><circle cx="-5" cy="6.6" r="6.5" fill="#facc15"/><circle cx="-8" cy="-2.4" r="6.5" fill="#fde047"/><circle cx="0" cy="0" r="3.5" fill="#ea580c"/>
          </g>
          <g transform="translate(106 306)">
            <circle cx="0" cy="-7" r="5.5" fill="#f9a8d4"/><circle cx="6.8" cy="-2" r="5.5" fill="#f472b6"/><circle cx="4.2" cy="5.8" r="5.5" fill="#f9a8d4"/><circle cx="-4.2" cy="5.8" r="5.5" fill="#f472b6"/><circle cx="-6.8" cy="-2" r="5.5" fill="#f9a8d4"/><circle cx="0" cy="0" r="3" fill="#fde047"/>
          </g>
          <g transform="translate(216 286)">
            <circle cx="0" cy="-7" r="5.8" fill="#fde047"/><circle cx="7" cy="-2" r="5.8" fill="#facc15"/><circle cx="4.4" cy="6" r="5.8" fill="#fde047"/><circle cx="-4.4" cy="6" r="5.8" fill="#facc15"/><circle cx="-7" cy="-2" r="5.8" fill="#fde047"/><circle cx="0" cy="0" r="3.2" fill="#ea580c"/>
          </g>
          <!-- Cụm phải -->
          <g transform="translate(454 198)">
            <circle cx="0" cy="-8" r="6.2" fill="#fde047"/><circle cx="7.6" cy="-2.4" r="6.2" fill="#facc15"/><circle cx="4.8" cy="6.5" r="6.2" fill="#fde047"/><circle cx="-4.8" cy="6.5" r="6.2" fill="#facc15"/><circle cx="-7.6" cy="-2.4" r="6.2" fill="#fde047"/><circle cx="0" cy="0" r="3.2" fill="#ea580c"/>
          </g>
          <g transform="translate(504 274)">
            <circle cx="0" cy="-7" r="5.5" fill="#f9a8d4"/><circle cx="6.8" cy="-2" r="5.5" fill="#f472b6"/><circle cx="4.2" cy="5.8" r="5.5" fill="#f9a8d4"/><circle cx="-4.2" cy="5.8" r="5.5" fill="#f472b6"/><circle cx="-6.8" cy="-2" r="5.5" fill="#f9a8d4"/><circle cx="0" cy="0" r="3" fill="#fde047"/>
          </g>
          <g transform="translate(366 254)">
            <circle cx="0" cy="-7" r="5.8" fill="#fde047"/><circle cx="7" cy="-2" r="5.8" fill="#facc15"/><circle cx="4.4" cy="6" r="5.8" fill="#fde047"/><circle cx="-4.4" cy="6" r="5.8" fill="#facc15"/><circle cx="-7" cy="-2" r="5.8" fill="#fde047"/><circle cx="0" cy="0" r="3.2" fill="#ea580c"/>
          </g>
          <!-- Lá lộc non xanh biếc & nụ hoa -->
          <ellipse cx="264" cy="128" rx="9" ry="4" transform="rotate(-28 264 128)" fill="#4ade80"/>
          <ellipse cx="348" cy="166" rx="9" ry="4" transform="rotate(25 348 166)" fill="#22c55e"/>
          <ellipse cx="186" cy="264" rx="9" ry="4" transform="rotate(-22 186 264)" fill="#4ade80"/>
          <ellipse cx="418" cy="236" rx="9" ry="4" transform="rotate(20 418 236)" fill="#4ade80"/>
          <circle cx="136" cy="264" r="4" fill="#fde047"/>
          <circle cx="268" cy="204" r="4.5" fill="#f9a8d4"/>
          <circle cx="332" cy="212" r="4" fill="#fde047"/>
          <circle cx="472" cy="234" r="4" fill="#fde047"/>
          <circle cx="404" cy="316" r="4" fill="#f472b6"/>
          <circle cx="192" cy="364" r="4" fill="#fde047"/>
        </g>

        <!-- Chậu gốm đỏ viền vàng đặt cây mai -->
        <g transform="translate(226, 494)">
          <rect x="8" y="0" width="132" height="14" rx="5" fill="#dc2626" stroke="#fde047" stroke-width="2"/>
          <path d="M18 14 L130 14 L114 84 C112 92 104 96 96 96 L52 96 C44 96 36 92 34 84 Z" fill="url(#tetPot)" stroke="#fde047" stroke-width="2"/>
          <!-- Chữ Phúc / hoa văn trên chậu -->
          <circle cx="74" cy="52" r="16" fill="#eab308" opacity="0.22" stroke="#fde047" stroke-width="1.5"/>
          <path d="M66 52 L82 52 M74 44 L74 60" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Đôn gỗ -->
          <rect x="26" y="96" width="96" height="14" rx="4" fill="#451a03" stroke="#92400e" stroke-width="1.4"/>
        </g>

        <!-- Mẹt bánh chưng & dưa hấu (góc trái dưới) -->
        <g transform="translate(106, 548)">
          <ellipse cx="48" cy="48" rx="46" ry="12" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/>
          <rect x="16" y="20" width="32" height="30" rx="4" fill="#15803d" stroke="#86efac" stroke-width="1.4"/>
          <line x1="26" y1="20" x2="26" y2="50" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="38" y1="20" x2="38" y2="50" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="16" y1="30" x2="48" y2="30" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="16" y1="40" x2="48" y2="40" stroke="#fef08a" stroke-width="1.8"/>
          <circle cx="67" cy="36" r="14" fill="#166534" stroke="#86efac" stroke-width="1.2"/>
          <path d="M62 23 Q67 36 62 49" stroke="#14532d" stroke-width="2" fill="none"/>
          <path d="M72 23 Q77 36 72 49" stroke="#14532d" stroke-width="2" fill="none"/>
        </g>

        <!-- NỒI BÁNH CHƯNG ĐỎ LỬA NGHI NGÚT KHÓI (góc phải dưới) -->
        <g transform="translate(390, 486)" aria-label="Nồi bánh chưng đêm 30 Tết">
          <!-- Hơi nước / khói bếp bay lên liên tục -->
          <g class="steam-group">
            <path class="steam-wisp wisp-1" d="M52 28 C44 14 60 2 50 -14" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.55"/>
            <path class="steam-wisp wisp-2" d="M70 24 C78 10 62 -4 74 -20" stroke="#fef3c7" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.5"/>
            <path class="steam-wisp wisp-3" d="M88 30 C96 16 80 4 90 -12" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.45"/>
          </g>

          <!-- Kiềng sắt 3 chân -->
          <line x1="28" y1="78" x2="18" y2="112" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <line x1="112" y1="78" x2="122" y2="112" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="70" cy="82" rx="46" ry="7" stroke="#475569" stroke-width="4" fill="none"/>

          <!-- Ngọn lửa bếp củi -->
          <ellipse cx="70" cy="112" rx="42" ry="8" fill="#ea580c" opacity="0.35"/>
          <rect x="28" y="108" width="84" height="8" rx="4" fill="#5c3317" transform="rotate(-5 70 112)"/>
          <rect x="30" y="110" width="80" height="8" rx="4" fill="#7c2d12" transform="rotate(6 70 114)"/>
          <g class="animated-flame">
            <path d="M48 112 C42 94 56 84 70 72 C84 84 96 94 92 112 Z" fill="#f97316"/>
            <path d="M56 112 C52 98 62 90 70 82 C78 90 86 98 84 112 Z" fill="#facc15"/>
            <path d="M64 112 C62 104 67 98 70 94 C73 98 76 104 75 112 Z" fill="#fef9c3"/>
          </g>

          <!-- Thân nồi gang -->
          <path d="M28 44 L112 44 L106 82 C104 90 92 94 70 94 C48 94 36 90 34 82 Z" fill="#475569" stroke="#94a3b8" stroke-width="1.6"/>
          <path d="M36 52 C42 62 44 76 46 84" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round" opacity="0.35"/>
          <!-- Quai nồi -->
          <path d="M28 50 C18 50 18 62 29 62" stroke="#94a3b8" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <path d="M112 50 C122 50 122 62 111 62" stroke="#94a3b8" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <!-- Nắp nồi & núm cầm -->
          <path d="M24 44 C34 28 106 28 116 44 Z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="62" y="24" width="16" height="6" rx="3" fill="#cbd5e1"/>
        </g>
      </svg>
    `;
  }

  function escapeText(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderScene(visualContainer, theme) {
    if (!visualContainer) return;
    visualContainer.innerHTML =
      theme === 'tet' ? buildTetSceneSvg() : buildChristmasSceneSvg();
  }

  function renderOrnaments(layerContainer, wishes, options) {
    if (!layerContainer) return;
    const opts = options || {};
    const theme = opts.theme === 'tet' ? 'tet' : 'christmas';
    const isAdmin = Boolean(opts.isAdmin);
    const highlightWishId = opts.highlightWishId || null;
    const onSelectWish = opts.onSelectWish;

    layerContainer.innerHTML = '';

    wishes.forEach(function (wish, index) {
      const slot = CONFIG.getTreeSlot(theme, index);
      const ornamentInfo = Ornaments.getInfo(theme, wish.ornamentId);
      const isLockedForVisitor = wish.isPrivate && !isAdmin;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tree-ornament';
      if (wish.isPrivate) {
        btn.classList.add('is-private');
      }
      if (isAdmin && wish.isPrivate) {
        btn.classList.add('is-admin-unlocked');
      }
      if (highlightWishId && wish.id === highlightWishId) {
        btn.classList.add('is-newly-added');
      }

      btn.style.left = slot.x + '%';
      btn.style.top = slot.y + '%';
      btn.style.setProperty('--sway-duration', (3.2 + (index % 5) * 0.45).toFixed(2) + 's');
      btn.style.setProperty('--sway-delay', ((index % 7) * -0.4).toFixed(2) + 's');

      btn.setAttribute('data-wish-id', wish.id);
      btn.setAttribute(
        'aria-label',
        isLockedForVisitor
          ? ornamentInfo.name + ' - Lời chúc bí mật từ ' + wish.sender
          : ornamentInfo.name + ' - Lời chúc từ ' + wish.sender
      );

      const lockHtml = wish.isPrivate
        ? '<span class="ornament-lock-badge" title="' +
          (isAdmin ? 'Lời chúc riêng tư (đã mở khóa cho Chủ Web)' : 'Lời chúc riêng tư') +
          '">' +
          (isAdmin ? '🔓' : '🔒') +
          '</span>'
        : '';

      // Tuyệt đối không đưa nội dung lời chúc riêng tư vào tooltip hay DOM của vật phẩm
      btn.innerHTML =
        '<span class="ornament-visual">' +
        Ornaments.getSvg(wish.ornamentId, 'ornament-svg') +
        lockHtml +
        '</span>' +
        '<span class="ornament-sender-pill">' +
        escapeText(wish.sender) +
        '</span>';

      btn.addEventListener('click', function () {
        if (typeof onSelectWish === 'function') {
          onSelectWish(wish, btn);
        }
      });

      layerContainer.appendChild(btn);
    });
  }

  window.FestiveApp.Tree = {
    renderScene: renderScene,
    renderOrnaments: renderOrnaments
  };
})();
