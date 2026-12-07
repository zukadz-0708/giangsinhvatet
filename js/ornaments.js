/**
 * ============================================================================
 * BỘ VẬT PHẨM TRANG TRÍ SVG SẮC NÉT (16 MẪU CHO GIÁNG SINH & TẾT)
 * ============================================================================
 * Lưu ý kỹ thuật: Dùng ID duy nhất theo bộ đếm (svgUid) cho gradient/clipPath
 * để tránh xung đột ID khi nhiều vật phẩm cùng hiển thị trong DOM hoặc modal.
 */

window.FestiveApp = window.FestiveApp || {};

(function () {
  let uidCounter = 0;
  function nextUid(prefix) {
    uidCounter += 1;
    return prefix + '_' + uidCounter;
  }

  const RENDERERS = {
    // ========================================================================
    // 8 VẬT PHẨM GIÁNG SINH
    // ========================================================================

    // 1. Quả châu Noel
    bauble: function () {
      const g = nextUid('baubleG');
      return `
        <defs>
          <radialGradient id="${g}" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fca5a5"/>
            <stop offset="45%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </radialGradient>
        </defs>
        <path d="M32 3 L32 10" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="32" cy="7" r="3" fill="none" stroke="#fde047" stroke-width="2"/>
        <rect x="26" y="10" width="12" height="6" rx="2" fill="#eab308" stroke="#fef08a" stroke-width="1"/>
        <circle cx="32" cy="36" r="21" fill="url(#${g})" stroke="#fecaca" stroke-width="1.2"/>
        <path d="M13 33 Q32 42 51 33" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <path d="M14 40 Q32 49 50 40" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-dasharray="3 3"/>
        <circle cx="24" cy="26" r="5" fill="#ffffff" opacity="0.32"/>
        <circle cx="21" cy="22" r="2" fill="#ffffff" opacity="0.6"/>
        <path d="M32 24 L33.5 28 L37.5 28 L34.2 30.5 L35.5 34.5 L32 32 L28.5 34.5 L29.8 30.5 L26.5 28 L30.5 28 Z" fill="#fef08a"/>
      `;
    },

    // 2. Tất đỏ Giáng Sinh
    stocking: function () {
      return `
        <path d="M31 4 L31 11" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="31" cy="6" r="2.6" fill="none" stroke="#fde047" stroke-width="2"/>
        <path d="M22 14 L42 14 L42 36 C42 42 51 43 52 50 C53 56 46 59 38 59 L25 59 C19 59 16 54 17 48 C18 42 22 40 22 33 Z" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>
        <path d="M41 44 C48 45 52 48 51 53 C50 56 46 58 42 58 C40 53 40 47 41 44 Z" fill="#fef2f2" opacity="0.9"/>
        <path d="M22 33 C25 32 28 35 28 39 C26 42 21 43 18 44 C19 40 21 37 22 33 Z" fill="#991b1b" opacity="0.35"/>
        <rect x="19" y="10" width="26" height="10" rx="5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>
        <circle cx="25" cy="15" r="1.5" fill="#cbd5e1"/>
        <circle cx="32" cy="15" r="1.5" fill="#cbd5e1"/>
        <circle cx="39" cy="15" r="1.5" fill="#cbd5e1"/>
        <path d="M30 27 L31.2 30.2 L34.5 30.2 L31.8 32.2 L32.8 35.5 L30 33.5 L27.2 35.5 L28.2 32.2 L25.5 30.2 L28.8 30.2 Z" fill="#fde047"/>
      `;
    },

    // 3. Cây kẹo gậy
    candycane: function () {
      const cp = nextUid('caneClip');
      return `
        <defs>
          <clipPath id="${cp}">
            <path d="M24 54 L24 24 C24 12 46 12 46 24 C46 27.5 40 27.5 40 24 C40 19.5 31 19.5 31 24 L31 54 C31 58 24 58 24 54 Z"/>
          </clipPath>
        </defs>
        <path d="M34 5 L34 14" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 54 L24 24 C24 12 46 12 46 24 C46 27.5 40 27.5 40 24 C40 19.5 31 19.5 31 24 L31 54 C31 58 24 58 24 54 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
        <g clip-path="url(#${cp})">
          <path d="M18 14 L52 4 L52 10 L18 20 Z" fill="#ef4444"/>
          <path d="M18 25 L52 15 L52 21 L18 31 Z" fill="#dc2626"/>
          <path d="M18 36 L52 26 L52 32 L18 42 Z" fill="#ef4444"/>
          <path d="M18 47 L52 37 L52 43 L18 53 Z" fill="#dc2626"/>
          <path d="M18 58 L52 48 L52 54 L18 64 Z" fill="#ef4444"/>
          <path d="M25.5 22 L25.5 55" stroke="#ffffff" stroke-width="1.6" opacity="0.5" stroke-linecap="round"/>
        </g>
        <path d="M24 54 L24 24 C24 12 46 12 46 24 C46 27.5 40 27.5 40 24 C40 19.5 31 19.5 31 24 L31 54 C31 58 24 58 24 54 Z" fill="none" stroke="#cbd5e1" stroke-width="1"/>
        <path d="M22 33 C17 30 16 36 22 36 C16 39 19 43 24 38 Z" fill="#16a34a"/>
        <path d="M32 33 C37 30 38 36 32 36 C38 39 35 43 30 38 Z" fill="#16a34a"/>
        <circle cx="27.5" cy="36" r="2.8" fill="#fbbf24"/>
      `;
    },

    // 4. Ngôi sao vàng
    star: function () {
      const g = nextUid('starG');
      return `
        <defs>
          <linearGradient id="${g}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>
        <path d="M32 3 L32 10" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="32,10 38.5,23.5 53.5,25.5 42.5,36 45.2,51 32,43.8 18.8,51 21.5,36 10.5,25.5 25.5,23.5" fill="url(#${g})" stroke="#fef9c3" stroke-width="1.5" stroke-linejoin="round"/>
        <polygon points="32,16 36.2,25.2 46.2,26.6 38.9,33.6 40.7,43.5 32,38.8 23.3,43.5 25.1,33.6 17.8,26.6 27.8,25.2" fill="#fef08a" opacity="0.45"/>
        <circle cx="32" cy="31" r="4" fill="#ffffff" opacity="0.65"/>
      `;
    },

    // 5. Hộp quà Giáng Sinh
    gift: function () {
      return `
        <path d="M32 4 L32 14" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M32 18 C24 10 18 16 24 21 Z" fill="#ef4444" stroke="#fecaca" stroke-width="1"/>
        <path d="M32 18 C40 10 46 16 40 21 Z" fill="#dc2626" stroke="#fecaca" stroke-width="1"/>
        <rect x="14" y="21" width="36" height="9" rx="2.5" fill="#16a34a" stroke="#86efac" stroke-width="1.2"/>
        <rect x="16" y="30" width="32" height="25" rx="3" fill="#15803d" stroke="#86efac" stroke-width="1.2"/>
        <rect x="29" y="21" width="6" height="34" fill="#ef4444"/>
        <rect x="16" y="38" width="32" height="5" fill="#ef4444"/>
        <rect x="29" y="38" width="6" height="5" fill="#fbbf24"/>
        <circle cx="32" cy="19" r="3.2" fill="#fbbf24"/>
      `;
    },

    // 6. Tuần lộc dễ thương
    reindeer: function () {
      return `
        <path d="M32 3 L32 11" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M22 22 C16 14 14 10 17 8 M17 15 L12 13 M20 18 L22 12" fill="none" stroke="#78350f" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M42 22 C48 14 50 10 47 8 M47 15 L52 13 M44 18 L42 12" fill="none" stroke="#78350f" stroke-width="2.8" stroke-linecap="round"/>
        <ellipse cx="17" cy="27" rx="5.5" ry="3.2" transform="rotate(-25 17 27)" fill="#b45309"/>
        <ellipse cx="47" cy="27" rx="5.5" ry="3.2" transform="rotate(25 47 27)" fill="#b45309"/>
        <circle cx="32" cy="35" r="16" fill="#b45309" stroke="#fde68a" stroke-width="1.2"/>
        <ellipse cx="32" cy="41" rx="11" ry="8" fill="#fde68a"/>
        <circle cx="26" cy="31" r="2.3" fill="#1e293b"/>
        <circle cx="38" cy="31" r="2.3" fill="#1e293b"/>
        <circle cx="26.7" cy="30.2" r="0.8" fill="#ffffff"/>
        <circle cx="38.7" cy="30.2" r="0.8" fill="#ffffff"/>
        <circle cx="32" cy="39" r="4.2" fill="#ef4444"/>
        <circle cx="30.5" cy="37.5" r="1.3" fill="#fca5a5"/>
        <path d="M28 44 Q32 47 36 44" fill="none" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="21" y="48" width="22" height="5" rx="2.5" fill="#dc2626"/>
        <circle cx="32" cy="53" r="2.8" fill="#fbbf24"/>
      `;
    },

    // 7. Người tuyết
    snowman: function () {
      return `
        <path d="M32 2 L32 8" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="22" y="13" width="20" height="3.5" rx="1.5" fill="#1e293b"/>
        <rect x="25" y="6" width="14" height="8" rx="1.5" fill="#334155"/>
        <rect x="25" y="11" width="14" height="2" fill="#ef4444"/>
        <circle cx="32" cy="44" r="14" fill="#f8fafc" stroke="#bae6fd" stroke-width="1.5"/>
        <circle cx="32" cy="25" r="9.5" fill="#ffffff" stroke="#bae6fd" stroke-width="1.5"/>
        <path d="M23 32 Q32 36 41 32 L40 36 Q32 40 24 36 Z" fill="#dc2626"/>
        <rect x="35" y="34" width="4.5" height="9" rx="1.5" fill="#ef4444"/>
        <circle cx="28.5" cy="23.5" r="1.6" fill="#0f172a"/>
        <circle cx="35.5" cy="23.5" r="1.6" fill="#0f172a"/>
        <polygon points="32,25.5 38.5,27 32,28.2" fill="#f97316"/>
        <circle cx="32" cy="41" r="1.6" fill="#334155"/>
        <circle cx="32" cy="47" r="1.6" fill="#334155"/>
      `;
    },

    // 8. Chuông vàng Giáng Sinh
    bell: function () {
      const g = nextUid('bellG');
      return `
        <defs>
          <linearGradient id="${g}" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
        </defs>
        <path d="M32 3 L32 11" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="32" cy="51" r="5" fill="#d97706" stroke="#fef08a" stroke-width="1"/>
        <path d="M32 14 C22 14 18 23 17 34 L12 46 C11.5 48 13 49 15 49 L49 49 C51 49 52.5 48 52 46 L47 34 C46 23 42 14 32 14 Z" fill="url(#${g})" stroke="#fef9c3" stroke-width="1.4"/>
        <path d="M23 22 C21 28 20 35 18 42" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
        <path d="M24 13 C19 10 17 15 23 17 Z" fill="#dc2626"/>
        <path d="M40 13 C45 10 47 15 41 17 Z" fill="#dc2626"/>
        <circle cx="32" cy="14" r="3.5" fill="#ef4444" stroke="#fecaca" stroke-width="1"/>
        <circle cx="28" cy="17" r="2.2" fill="#16a34a"/>
        <circle cx="36" cy="17" r="2.2" fill="#16a34a"/>
      `;
    },

    // ========================================================================
    // 8 VẬT PHẨM TẾT NGUYÊN ĐÁN
    // ========================================================================

    // 1. Bao lì xì đỏ
    lixi: function () {
      return `
        <path d="M32 2 L32 10" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="17" y="10" width="30" height="44" rx="4" fill="#dc2626" stroke="#fde047" stroke-width="1.6"/>
        <path d="M17 14 L32 27 L47 14" fill="#b91c1c" stroke="#fde047" stroke-width="1.4"/>
        <circle cx="32" cy="30" r="8.5" fill="#facc15" stroke="#fef08a" stroke-width="1.2"/>
        <rect x="29" y="27" width="6" height="6" fill="none" stroke="#b91c1c" stroke-width="1.6"/>
        <path d="M23 45 L41 45" stroke="#fde047" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
        <path d="M26 49 L38 49" stroke="#fde047" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
        <path d="M32 54 L32 61" stroke="#ef4444" stroke-width="2"/>
        <circle cx="32" cy="56" r="2" fill="#fbbf24"/>
      `;
    },

    // 2. Bánh chưng xanh
    banhchung: function () {
      return `
        <path d="M32 3 L32 12" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="14" y="16" width="36" height="36" rx="5" fill="#15803d" stroke="#86efac" stroke-width="1.6"/>
        <rect x="18" y="20" width="28" height="28" rx="3" fill="#16a34a" opacity="0.7"/>
        <line x1="26" y1="16" x2="26" y2="52" stroke="#fef08a" stroke-width="2.4"/>
        <line x1="38" y1="16" x2="38" y2="52" stroke="#fef08a" stroke-width="2.4"/>
        <line x1="14" y1="28" x2="50" y2="28" stroke="#fef08a" stroke-width="2.4"/>
        <line x1="14" y1="40" x2="50" y2="40" stroke="#fef08a" stroke-width="2.4"/>
        <circle cx="32" cy="34" r="3.5" fill="#dc2626" stroke="#fde047" stroke-width="1.2"/>
      `;
    },

    // 3. Bánh tét
    banhtet: function () {
      return `
        <path d="M32 3 L32 16" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <g transform="rotate(-18 32 35)">
          <rect x="11" y="23" width="42" height="22" rx="9" fill="#15803d" stroke="#86efac" stroke-width="1.5"/>
          <line x1="20" y1="23" x2="20" y2="45" stroke="#fef08a" stroke-width="2.3"/>
          <line x1="28" y1="23" x2="28" y2="45" stroke="#fef08a" stroke-width="2.3"/>
          <line x1="36" y1="23" x2="36" y2="45" stroke="#fef08a" stroke-width="2.3"/>
          <line x1="44" y1="23" x2="44" y2="45" stroke="#fef08a" stroke-width="2.3"/>
          <ellipse cx="14" cy="34" rx="2.5" ry="7.5" fill="#166534"/>
        </g>
        <circle cx="49" cy="45" r="7" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
        <circle cx="49" cy="45" r="3.2" fill="#eab308"/>
        <circle cx="49" cy="45" r="1.4" fill="#dc2626"/>
      `;
    },

    // 4. Câu đối đỏ
    caudoi: function () {
      return `
        <path d="M32 2 L32 9" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="19" y="9" width="26" height="4" rx="2" fill="#eab308"/>
        <rect x="22" y="13" width="20" height="36" fill="#dc2626" stroke="#fde047" stroke-width="1.3"/>
        <rect x="19" y="49" width="26" height="4" rx="2" fill="#eab308"/>
        <path d="M27 19 L37 19 M32 17 L32 25 M26 25 L38 25" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M27 30 L37 30 M28 34 L36 34 M32 29 L32 38" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M26 42 L38 42 M32 40 L32 46" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="29" y1="53" x2="29" y2="61" stroke="#ef4444" stroke-width="1.8"/>
        <line x1="32" y1="53" x2="32" y2="62" stroke="#facc15" stroke-width="1.8"/>
        <line x1="35" y1="53" x2="35" y2="61" stroke="#ef4444" stroke-width="1.8"/>
      `;
    },

    // 5. Đèn lồng đỏ
    lantern: function () {
      const g = nextUid('lanG');
      return `
        <defs>
          <radialGradient id="${g}" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="#fb7185"/>
            <stop offset="55%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </radialGradient>
        </defs>
        <path d="M32 2 L32 9" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="24" y="9" width="16" height="4" rx="1.5" fill="#eab308"/>
        <ellipse cx="32" cy="30" rx="19" ry="17" fill="url(#${g})" stroke="#fde047" stroke-width="1.3"/>
        <ellipse cx="32" cy="30" rx="11" ry="17" fill="none" stroke="#facc15" stroke-width="1" opacity="0.7"/>
        <line x1="32" y1="13" x2="32" y2="47" stroke="#facc15" stroke-width="1" opacity="0.7"/>
        <rect x="24" y="47" width="16" height="4" rx="1.5" fill="#eab308"/>
        <circle cx="32" cy="53" r="2.2" fill="#facc15"/>
        <line x1="29" y1="54" x2="28" y2="62" stroke="#ef4444" stroke-width="1.8"/>
        <line x1="32" y1="55" x2="32" y2="63" stroke="#facc15" stroke-width="1.8"/>
        <line x1="35" y1="54" x2="36" y2="62" stroke="#ef4444" stroke-width="1.8"/>
      `;
    },

    // 6. Dưa hấu đỏ ngày Tết
    watermelon: function () {
      return `
        <path d="M32 3 L32 12" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="32" cy="36" r="19" fill="#15803d" stroke="#86efac" stroke-width="1.4"/>
        <path d="M22 19 C19 28 19 44 22 53" fill="none" stroke="#14532d" stroke-width="2.8"/>
        <path d="M32 17 C30 28 30 44 32 55" fill="none" stroke="#14532d" stroke-width="2.8"/>
        <path d="M42 19 C45 28 45 44 42 53" fill="none" stroke="#14532d" stroke-width="2.8"/>
        <path d="M35 39 L55 39 A13 13 0 0 1 35 52 Z" fill="#16a34a"/>
        <path d="M36 40 L52 40 A10.5 10.5 0 0 1 36 50 Z" fill="#ef4444"/>
        <circle cx="41" cy="43" r="1" fill="#0f172a"/>
        <circle cx="45" cy="43" r="1" fill="#0f172a"/>
        <circle cx="42" cy="46.5" r="1" fill="#0f172a"/>
        <rect x="24" y="29" width="16" height="10" rx="2" fill="#dc2626" stroke="#fde047" stroke-width="1"/>
        <circle cx="32" cy="34" r="2.2" fill="#fde047"/>
      `;
    },

    // 7. Thỏi vàng (Kim nguyên bảo)
    goldbar: function () {
      const g = nextUid('goldG');
      return `
        <defs>
          <linearGradient id="${g}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="45%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
        </defs>
        <path d="M32 4 L32 19" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="32" cy="26" rx="11" ry="6.5" fill="#fde047" stroke="#b45309" stroke-width="1.3"/>
        <path d="M10 28 C14 23 20 26 23 30 L41 30 C44 26 50 23 54 28 L49 46 C47 50 41 51 32 51 C23 51 17 50 15 46 Z" fill="url(#${g})" stroke="#fef08a" stroke-width="1.4"/>
        <path d="M18 35 Q32 40 46 35" fill="none" stroke="#fef9c3" stroke-width="2" opacity="0.7"/>
        <circle cx="32" cy="41" r="3" fill="#dc2626" opacity="0.85"/>
        <circle cx="20" cy="21" r="1.5" fill="#fef08a"/>
        <circle cx="46" cy="19" r="1.8" fill="#fef08a"/>
      `;
    },

    // 8. Cành hoa đào / hoa mai
    blossom: function () {
      return `
        <path d="M32 3 L32 13" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 49 Q28 38 49 20" fill="none" stroke="#78350f" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M27 38 Q22 27 18 23" fill="none" stroke="#78350f" stroke-width="2.4" stroke-linecap="round"/>
        <g transform="translate(21 23)">
          <circle cx="0" cy="-6" r="4.5" fill="#f9a8d4"/>
          <circle cx="5.7" cy="-1.8" r="4.5" fill="#f472b6"/>
          <circle cx="3.5" cy="4.8" r="4.5" fill="#f9a8d4"/>
          <circle cx="-3.5" cy="4.8" r="4.5" fill="#f472b6"/>
          <circle cx="-5.7" cy="-1.8" r="4.5" fill="#f9a8d4"/>
          <circle cx="0" cy="0" r="2.6" fill="#fde047"/>
        </g>
        <g transform="translate(42 26)">
          <circle cx="0" cy="-6.5" r="5" fill="#fde047"/>
          <circle cx="6.2" cy="-2" r="5" fill="#facc15"/>
          <circle cx="3.8" cy="5.2" r="5" fill="#fde047"/>
          <circle cx="-3.8" cy="5.2" r="5" fill="#facc15"/>
          <circle cx="-6.2" cy="-2" r="5" fill="#fde047"/>
          <circle cx="0" cy="0" r="2.8" fill="#ea580c"/>
        </g>
        <g transform="translate(28 42)">
          <circle cx="0" cy="-5" r="4" fill="#fbcfe8"/>
          <circle cx="4.8" cy="-1.5" r="4" fill="#f472b6"/>
          <circle cx="3" cy="4" r="4" fill="#fbcfe8"/>
          <circle cx="-3" cy="4" r="4" fill="#f472b6"/>
          <circle cx="-4.8" cy="-1.5" r="4" fill="#fbcfe8"/>
          <circle cx="0" cy="0" r="2.2" fill="#facc15"/>
        </g>
      `;
    }
  };

  function getInfo(theme, ornamentId) {
    const config = window.FestiveApp.CONFIG;
    const themeData = config.THEMES[theme] || config.THEMES.christmas;
    return (
      themeData.ornaments.find(function (item) {
        return item.id === ornamentId;
      }) || themeData.ornaments[0]
    );
  }

  function getSvg(ornamentId, className) {
    const renderer = RENDERERS[ornamentId] || RENDERERS.bauble;
    const cls = className ? ' class="' + className + '"' : '';
    return (
      '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"' +
      cls +
      ' aria-hidden="true">' +
      renderer() +
      '</svg>'
    );
  }

  window.FestiveApp.Ornaments = {
    getSvg: getSvg,
    getInfo: getInfo
  };
})();
