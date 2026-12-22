window.AQUARIUM_STATIONS = [
  {
    id: 1,
    title: "צפו בסרטון וגלו את סוד השושנון",
    subtitle: "שונית האלמוגים",
    videoId: "6L0zIddx_MM",
    svg: `
      <svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#074b75"/>
            <stop offset="100%" stop-color="#02192e"/>
          </linearGradient>
          <radialGradient id="anemBase" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#f472b6"/>
            <stop offset="65%" stop-color="#be185d"/>
            <stop offset="100%" stop-color="#701a75"/>
          </radialGradient>
        </defs>
        <rect width="360" height="155" fill="url(#bg1)"/>
        <path d="M0 140 Q90 132 180 142 T360 138 L360 155 L0 155 Z" fill="#0b2942"/>
        <!-- שושנת ים עשירה עם זרועות מתנועעות וקצוות זוהרים -->
        <g stroke-linecap="round" fill="none">
          <path d="M62 142 Q42 108 32 82" stroke="#db2777" stroke-width="7">
            <animate attributeName="d" values="M62 142 Q42 108 32 82;M62 142 Q55 106 50 78;M62 142 Q42 108 32 82" dur="2.8s" repeatCount="indefinite"/>
          </path>
          <path d="M74 140 Q60 98 54 66" stroke="#f472b6" stroke-width="7">
            <animate attributeName="d" values="M74 140 Q60 98 54 66;M74 140 Q76 96 78 64;M74 140 Q60 98 54 66" dur="2.3s" repeatCount="indefinite"/>
          </path>
          <path d="M88 139 Q82 92 78 58" stroke="#ec4899" stroke-width="8">
            <animate attributeName="d" values="M88 139 Q82 92 78 58;M88 139 Q98 92 104 60;M88 139 Q82 92 78 58" dur="2.6s" repeatCount="indefinite"/>
          </path>
          <path d="M102 139 Q104 90 102 54" stroke="#fb7185" stroke-width="8">
            <animate attributeName="d" values="M102 139 Q104 90 102 54;M102 139 Q90 92 86 58;M102 139 Q104 90 102 54" dur="2.1s" repeatCount="indefinite"/>
          </path>
          <path d="M116 140 Q126 94 132 62" stroke="#f472b6" stroke-width="7">
            <animate attributeName="d" values="M116 140 Q126 94 132 62;M116 140 Q112 94 110 60;M116 140 Q126 94 132 62" dur="2.5s" repeatCount="indefinite"/>
          </path>
          <path d="M128 141 Q146 102 156 76" stroke="#db2777" stroke-width="7">
            <animate attributeName="d" values="M128 141 Q146 102 156 76;M128 141 Q132 102 138 74;M128 141 Q146 102 156 76" dur="3.0s" repeatCount="indefinite"/>
          </path>
          <path d="M138 143 Q162 114 174 92" stroke="#ec4899" stroke-width="6">
            <animate attributeName="d" values="M138 143 Q162 114 174 92;M138 143 Q148 112 154 88;M138 143 Q162 114 174 92" dur="2.7s" repeatCount="indefinite"/>
          </path>
        </g>
        <g fill="#fde047" opacity="0.9">
          <circle cx="54" cy="66" r="3.5"><animate attributeName="cx" values="54;78;54" dur="2.3s" repeatCount="indefinite"/></circle>
          <circle cx="78" cy="58" r="3.8"><animate attributeName="cx" values="78;104;78" dur="2.6s" repeatCount="indefinite"/></circle>
          <circle cx="102" cy="54" r="3.8"><animate attributeName="cx" values="102;86;102" dur="2.1s" repeatCount="indefinite"/></circle>
          <circle cx="132" cy="62" r="3.5"><animate attributeName="cx" values="132;110;132" dur="2.5s" repeatCount="indefinite"/></circle>
        </g>
        <ellipse cx="100" cy="144" rx="46" ry="13" fill="url(#anemBase)"/>
        <!-- דגי שושנון כתומים-לבנים -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0; -16,-5; 0,0" dur="3.3s" repeatCount="indefinite"/>
          <ellipse cx="222" cy="64" rx="23" ry="12" fill="#ff6b00"/>
          <polygon points="243,64 257,54 257,74" fill="#ff6b00"/>
          <path d="M212 52 Q217 64 212 76" stroke="#ffffff" stroke-width="5" fill="none"/>
          <path d="M227 53 Q231 64 227 75" stroke="#ffffff" stroke-width="4" fill="none"/>
          <circle cx="206" cy="61" r="2.3" fill="#0b1320"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0; 14,6; 0,0" dur="3.9s" repeatCount="indefinite"/>
          <ellipse cx="278" cy="96" rx="18" ry="9.5" fill="#ff7b00"/>
          <polygon points="294,96 306,88 306,104" fill="#ff7b00"/>
          <path d="M271 87 Q275 96 271 105" stroke="#ffffff" stroke-width="4" fill="none"/>
          <circle cx="266" cy="94" r="1.9" fill="#0b1320"/>
        </g>
      </svg>
    `,
    tasks: [
      {
        type: "choice",
        question: "מה הסיבה להתנהגות של דגי השושנון (נמו)?",
        options: [
          "מכיוון שהמים קרים מדי עבורם",
          "מכיוון שהם מחפשים מזון בקרקעית",
          "מכיוון שאין להם שושנה",
          "מכיוון שהם מפחדים מכרישים"
        ],
        correctIndex: 2
      },
      {
        type: "photo",
        prompt: "צלמו את דגי השושנון"
      }
    ]
  },
  {
    id: 2,
    title: "התצוגה המרכזית",
    subtitle: "ענקי הים הפתוח",
    videoId: "HByYRMDAYbo",
    svg: `
      <svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#074978"/>
            <stop offset="100%" stop-color="#021a33"/>
          </linearGradient>
        </defs>
        <rect width="360" height="155" fill="url(#bg2)"/>
        <!-- כריש גדול -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="-95,0; 390,0" dur="9.5s" repeatCount="indefinite"/>
          <path d="M0 44 Q42 26 92 44 Q42 60 0 44 Z" fill="#64748b"/>
          <path d="M18 46 Q46 56 76 47" fill="#cbd5e1" opacity="0.7"/>
          <polygon points="40,33 54,14 60,35" fill="#475569"/>
          <polygon points="0,44 -18,29 -12,44 -18,59" fill="#475569"/>
          <circle cx="72" cy="41" r="2.2" fill="#0f172a"/>
        </g>
        <!-- טריגון גדול -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="380,0; -110,0" dur="11.5s" repeatCount="indefinite"/>
          <path d="M0 112 Q36 90 74 112 Q36 128 0 112 Z" fill="#334155"/>
          <path d="M74 112 Q102 115 126 120" stroke="#475569" stroke-width="3" fill="none"/>
        </g>
        <!-- להקת דגים מפורטים עם זנבות וסנפירים -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="-40,0; 380,0" dur="6.8s" repeatCount="indefinite"/>
          <g fill="#38bdf8">
            <ellipse cx="40" cy="76" rx="13" ry="6.5"/>
            <polygon points="27,76 18,69 18,83"/>
            <polygon points="38,70 44,64 47,70" fill="#7dd3fc"/>
            <circle cx="48" cy="74.5" r="1.4" fill="#082f49"/>
          </g>
          <g fill="#facc15">
            <ellipse cx="76" cy="86" rx="11.5" ry="6"/>
            <polygon points="65,86 57,80 57,92"/>
            <polygon points="75,80 80,75 83,80" fill="#fef08a"/>
            <circle cx="83" cy="84.5" r="1.3" fill="#082f49"/>
          </g>
          <g fill="#2dd4bf">
            <ellipse cx="110" cy="70" rx="12" ry="6"/>
            <polygon points="98,70 90,64 90,76"/>
            <polygon points="109,64 114,59 117,64" fill="#99f6e4"/>
            <circle cx="117" cy="68.5" r="1.3" fill="#082f49"/>
          </g>
        </g>
      </svg>
    `,
    tasks: [
      {
        type: "photo",
        prompt: "צלמו את התצוגה הגדולה ביותר באקווריום!"
      }
    ]
  },
  {
    id: 3,
    title: "תצפית כרישים",
    subtitle: "פעילות לילית",
    videoId: "AyYFR_G7tpM",
    svg: `
      <svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="150" fill="#020b18"/>
        <circle cx="305" cy="28" r="14" fill="#bae6fd" opacity="0.18"/>
        <g>
          <animateTransform attributeName="transform" type="translate" values="370,0; -110,0" dur="8s" repeatCount="indefinite"/>
          <path d="M0 78 Q42 56 96 78 Q42 96 0 78 Z" fill="#334155"/>
          <polygon points="42,64 56,42 62,66" fill="#1e293b"/>
          <polygon points="96,78 116,62 110,78 116,94" fill="#1e293b"/>
          <circle cx="22" cy="74" r="2.2" fill="#e2e8f0"/>
        </g>
      </svg>
    `,
    tasks: [
      {
        type: "timer_open",
        seconds: 180,
        question: "הכרישים פעילים יותר או פחות בלילה?",
        mode: "includes",
        keyword: "יותר",
        wrongMessage: "הסתכלו שוב בתצוגה! נסו שוב!"
      }
    ]
  },
  {
    id: 4,
    title: "מים מתוקים",
    subtitle: "נחלים ואגם",
    videoId: "gN1O02P8J7Y",
    svg: `
      <svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b5563"/>
            <stop offset="100%" stop-color="#042630"/>
          </linearGradient>
        </defs>
        <rect width="360" height="155" fill="url(#bg4)"/>
        <path d="M0 130 Q90 124 180 132 T360 128 L360 155 L0 155 Z" fill="#3b3124"/>
        <!-- דג אמנון (מושט) עם סנפיר גב קוצני ופסים עדינים -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0; 34,-4; 0,0" dur="4.2s" repeatCount="indefinite"/>
          <path d="M90 42 L98 34 L106 41 L114 34 L122 41 L130 36 L136 45 Z" fill="#94a3b8"/>
          <ellipse cx="114" cy="56" rx="28" ry="15" fill="#64748b"/>
          <ellipse cx="114" cy="61" rx="22" ry="8" fill="#cbd5e1" opacity="0.55"/>
          <path d="M104 44 L104 68 M115 43 L115 69 M126 45 L126 67" stroke="#334155" stroke-width="2" opacity="0.65"/>
          <polygon points="141,56 158,44 155,56 158,68" fill="#475569"/>
          <polygon points="116,69 124,78 130,69" fill="#94a3b8"/>
          <circle cx="96" cy="52" r="2.6" fill="#0f172a"/>
        </g>
        <!-- שפמנון קרוב לקרקעית עם גוף מוארך ושפם ארוך וברור -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0; -30,0; 0,0" dur="5.2s" repeatCount="indefinite"/>
          <path d="M188 112 Q225 96 278 109 L302 100 L297 112 L302 124 L278 116 Q225 127 188 112 Z" fill="#4b5563"/>
          <path d="M200 117 Q232 124 268 116" fill="#9ca3af" opacity="0.6"/>
          <polygon points="222,102 232,93 240,102" fill="#374151"/>
          <circle cx="201" cy="108" r="2.2" fill="#f8fafc"/>
          <circle cx="200.5" cy="108" r="1.1" fill="#0f172a"/>
          <path d="M190 112 Q168 102 152 114" stroke="#e2e8f0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M190 114 Q166 122 154 132" stroke="#e2e8f0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M193 116 Q178 128 170 136" stroke="#cbd5e1" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    tasks: [
      {
        type: "photo",
        prompt: "צלמו את אקווריום המים המתוקים"
      },
      {
        type: "open",
        question: "איזו תצוגה זו?",
        accepted: ["כנרת", "כינרת", "הכנרת", "הכינרת", "ים הכנרת", "ים הכינרת"],
        wrongMessage: "נסו שוב! רמז: אגם המים המתוקים בצפון."
      }
    ]
  },
  {
    id: 5,
    title: "מנוחת הדגים",
    subtitle: "לילה באקווריום",
    videoId: "9AMba-oe_KI",
    svg: `
      <svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="155" fill="#030d1c"/>
        <path d="M0 134 Q90 128 180 136 T360 132 L360 155 L0 155 Z" fill="#0b192c"/>
        <!-- דג ישן 1 -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0; 0,3; 0,0" dur="3.6s" repeatCount="indefinite"/>
          <polygon points="104,88 114,78 124,88" fill="#2b4c6f"/>
          <ellipse cx="114" cy="99" rx="24" ry="12.5" fill="#3b6998"/>
          <polygon points="137,99 152,89 149,99 152,109" fill="#2b4c6f"/>
          <polygon points="112,110 120,118 126,110" fill="#60a5fa" opacity="0.6"/>
          <path d="M96 97 Q100 101 104 97" stroke="#020617" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>
        <!-- דג ישן 2 -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0; 0,-3; 0,0" dur="4.1s" repeatCount="indefinite"/>
          <polygon points="228,100 238,91 248,100" fill="#355c7d"/>
          <ellipse cx="238" cy="111" rx="22" ry="11.5" fill="#4f83ad"/>
          <polygon points="217,111 203,102 206,111 203,120" fill="#355c7d"/>
          <polygon points="234,121 242,128 247,121" fill="#93c5fd" opacity="0.6"/>
          <path d="M246 109 Q250 113 254 109" stroke="#020617" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>
        <text x="108" y="72" fill="#93c5fd" font-size="14" font-weight="bold">ZZZ
          <animate attributeName="y" values="76;54;76" dur="3s" repeatCount="indefinite"/>
        </text>
        <text x="232" y="84" fill="#93c5fd" font-size="13" font-weight="bold">ZZZ
          <animate attributeName="y" values="88;64;88" dur="3.6s" repeatCount="indefinite"/>
        </text>
      </svg>
    `,
    tasks: [
      {
        type: "video",
        prompt: "צלמו או העלו סרטון באורך של לפחות 20 שניות",
        minDuration: 20
      }
    ]
  },
  {
    id: 6,
    title: "תצוגת 5 הכרישים",
    subtitle: "3 שחור-סנפירים ו-2 זנבתן מנומר",
    videoId: "I5dj-ZEdEh0",
    openButtonText: "מעבר לתצוגה עם 5 כרישים 🦈",
    svg: `
      <svg viewBox="0 0 360 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="165" fill="#03213d"/>
        <!-- 3 כרישי שחור-סנפירים -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="-60,0; 375,0" dur="8.5s" repeatCount="indefinite"/>
          <path d="M0 34 Q22 24 46 34 Q22 43 0 34 Z" fill="#94a3b8"/>
          <polygon points="20,28 28,16 32,29" fill="#64748b"/>
          <polygon points="25,20 28,16 30,21" fill="#020617"/>
          <polygon points="0,34 -10,25 -7,34 -10,43" fill="#0f172a"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="translate" values="100,0; 460,0" dur="9.8s" repeatCount="indefinite"/>
          <path d="M0 58 Q20 49 42 58 Q20 66 0 58 Z" fill="#94a3b8"/>
          <polygon points="18,52 25,41 29,53" fill="#64748b"/>
          <polygon points="23,44 25,41 27,45" fill="#020617"/>
          <polygon points="0,58 -9,50 -6,58 -9,66" fill="#0f172a"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="translate" values="-180,0; 375,0" dur="10.5s" repeatCount="indefinite"/>
          <path d="M0 80 Q21 71 44 80 Q21 88 0 80 Z" fill="#94a3b8"/>
          <polygon points="19,74 26,63 30,75" fill="#64748b"/>
          <polygon points="24,66 26,63 28,67" fill="#020617"/>
          <polygon points="0,80 -9,72 -6,80 -9,88" fill="#0f172a"/>
        </g>
        <!-- 2 כרישי זנבתן מנומר משופרים (גוף חולי-זהוב, חברבורות וזנב שוט ארוך) -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="380,0; -155,0" dur="11.2s" repeatCount="indefinite"/>
          <path d="M0 112 Q24 100 54 109 Q92 111 132 106 Q92 117 54 117 Q24 123 0 112 Z" fill="#d6b278"/>
          <path d="M8 115 Q30 121 54 116" fill="#f3e5c8" opacity="0.65"/>
          <polygon points="28,104 36,94 42,106" fill="#b89258"/>
          <polygon points="52,108 58,100 63,109" fill="#b89258"/>
          <g fill="#5c3d1e">
            <circle cx="18" cy="110" r="2.2"/>
            <circle cx="28" cy="109" r="2.4"/>
            <circle cx="38" cy="112" r="2.1"/>
            <circle cx="48" cy="111" r="2.3"/>
            <circle cx="62" cy="111" r="1.9"/>
            <circle cx="76" cy="111" r="1.7"/>
            <circle cx="92" cy="110" r="1.5"/>
          </g>
          <circle cx="11" cy="110" r="1.6" fill="#0f172a"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="translate" values="520,0; -155,0" dur="12.6s" repeatCount="indefinite"/>
          <path d="M0 142 Q22 131 50 139 Q86 141 124 136 Q86 147 50 147 Q22 152 0 142 Z" fill="#caa46a"/>
          <path d="M8 145 Q28 150 50 146" fill="#f3e5c8" opacity="0.6"/>
          <polygon points="26,134 34,125 39,136" fill="#a8834b"/>
          <g fill="#4f3318">
            <circle cx="17" cy="140" r="2.1"/>
            <circle cx="27" cy="139" r="2.2"/>
            <circle cx="37" cy="142" r="2.0"/>
            <circle cx="47" cy="141" r="2.1"/>
            <circle cx="60" cy="141" r="1.8"/>
            <circle cx="75" cy="141" r="1.6"/>
          </g>
          <circle cx="10" cy="140" r="1.5" fill="#0f172a"/>
        </g>
      </svg>
    `,
    tasks: [
      {
        type: "photo",
        prompt: "צלמו את אקווריום הכרישים"
      },
      {
        type: "open",
        question: "שאלת אימות מיקום - הסתכלו סביבכם - מרכז רבייה של איזה בעל חיים נמצא קרוב אליכם?",
        accepted: ["מדוזה", "מדוזות", "המדוזה", "המדוזות"],
        wrongMessage: "נסו שוב! חפשו שוב סביבכם!"
      }
    ]
  },
  {
    id: 7,
    title: "מסתור בשונית",
    subtitle: "חפשו את הדגים המתחבאים",
    videoId: "iazqz5Bta6A",
    svg: `
      <svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="155" fill="#042947"/>
        <!-- דג 1 יוצא ונכנס מאחורי האלמוג -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="175,86; 96,66; 175,86" dur="4.2s" repeatCount="indefinite"/>
          <ellipse cx="0" cy="0" rx="18" ry="9.5" fill="#facc15"/>
          <polygon points="16,0 28,-8 28,8" fill="#eab308"/>
          <polygon points="-2,-9 5,-16 9,-8" fill="#fef08a"/>
          <circle cx="-10" cy="-2" r="2" fill="#0f172a"/>
        </g>
        <!-- דג 2 יוצא ונכנס לימין -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="185,96; 266,72; 185,96" dur="4.8s" repeatCount="indefinite"/>
          <ellipse cx="0" cy="0" rx="17" ry="9" fill="#38bdf8"/>
          <polygon points="-16,0 -27,-8 -27,8" fill="#0284c7"/>
          <polygon points="-5,-8 2,-15 6,-8" fill="#bae6fd"/>
          <circle cx="9" cy="-2" r="2" fill="#0f172a"/>
        </g>
        <!-- דג 3 מציץ למעלה -->
        <g>
          <animateTransform attributeName="transform" type="translate" values="180,98; 180,36; 180,98" dur="3.9s" repeatCount="indefinite"/>
          <ellipse cx="0" cy="0" rx="15" ry="8.5" fill="#fb7185"/>
          <polygon points="14,0 24,-7 24,7" fill="#e11d48"/>
          <circle cx="-8" cy="-2" r="1.8" fill="#0f172a"/>
        </g>
        <!-- אלמוג מרכזי בחזית -->
        <path d="M136 150 C132 112 146 92 162 104 C166 76 194 76 198 104 C214 92 228 112 224 150 Z" fill="#db2777"/>
        <path d="M150 150 C152 122 164 114 172 126 C178 108 192 112 194 128 C202 118 210 128 210 150 Z" fill="#f472b6" opacity="0.65"/>
      </svg>
    `,
    tasks: [
      {
        type: "timer_open",
        seconds: 30,
        question: "כמה דגים מצאתם?",
        mode: "number",
        successMessage: "כל הכבוד!",
        wrongMessage: "הקלידו מספר בספרות או במילים בעברית."
      }
    ]
  },
  {
    id: 8,
    title: "שונית האלמוגים החשוכה",
    subtitle: "עולם האלמוגים",
    videoId: "u6GG8VP50qg",
    svg: `
      <svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="155" fill="#050816"/>
        <path d="M0 138 Q90 132 180 140 T360 135 L360 155 L0 155 Z" fill="#0f172a"/>
        <!-- אלמוג ענפים טורקיז -->
        <g stroke="#22d3ee" stroke-width="6" stroke-linecap="round" fill="none">
          <path d="M44 140 L44 92 M44 114 L26 96 M44 108 L62 88 M26 96 L20 78 M62 88 L68 72"/>
        </g>
        <!-- אלמוג מוח ורוד-כתום -->
        <ellipse cx="102" cy="134" rx="28" ry="20" fill="#fb7185"/>
        <path d="M84 132 Q94 122 104 132 T120 130" stroke="#ffe4e6" stroke-width="2.5" fill="none"/>
        <!-- אלמוג שיח סגול -->
        <g stroke="#c084fc" stroke-width="6" stroke-linecap="round" fill="none">
          <path d="M164 140 L164 84 M164 112 L144 90 M164 104 L184 82 M144 90 L138 72 M184 82 L192 66"/>
        </g>
        <!-- אלמוג צהוב-זהוב -->
        <path d="M208 142 C206 106 220 96 226 114 C232 90 246 92 248 116 C256 100 268 110 264 142 Z" fill="#facc15"/>
        <!-- אלמוג ירוק-ניאון -->
        <g stroke="#4ade80" stroke-width="5.5" stroke-linecap="round" fill="none">
          <path d="M298 140 L298 92 M298 116 L280 98 M298 110 L316 92 M316 92 L324 76"/>
        </g>
        <!-- אלמוג כתום קטן בחזית -->
        <path d="M326 144 C324 122 338 116 344 128 C350 116 358 124 356 144 Z" fill="#fb923c"/>
      </svg>
    `,
    tasks: [
      {
        type: "photo",
        prompt: "צלמו את אקווריום האלמוגים"
      },
      {
        type: "choice",
        question: "מי מהבאים הוא בעל חיים?",
        options: ["חסה", "מספריים", "אלמוג", "משרוקית"],
        correctIndex: 2
      }
    ]
  },
  {
    id: 9,
    title: "סיום המירוץ",
    subtitle: "התחנה האחרונה",
    videoId: "MIkgEBRPDRU",
    tasks: []
  }
];

window.UV_CORAL_SVG = `
  <svg id="uv-scene-svg" viewBox="0 0 360 165" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="uvBeamGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#c084fc" stop-opacity="0.72"/>
        <stop offset="60%" stop-color="#7c3aed" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#4c1d95" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="uvLightClip">
        <circle id="uv-clip-circle" cx="70" cy="112" r="56"/>
      </clipPath>
    </defs>
    <rect width="360" height="165" fill="#040511"/>
    <g fill="#111827">
      <path d="M40 155 C30 100 58 84 68 110 C78 78 104 90 96 155 Z"/>
      <path d="M142 155 C132 92 162 72 178 102 C194 74 222 94 212 155 Z"/>
      <path d="M256 155 C246 98 274 82 288 108 C302 80 328 96 318 155 Z"/>
    </g>
    <g clip-path="url(#uvLightClip)">
      <path d="M40 155 C30 100 58 84 68 110 C78 78 104 90 96 155 Z" fill="#22e4ff"/>
      <path d="M142 155 C132 92 162 72 178 102 C194 74 222 94 212 155 Z" fill="#ff5ca8"/>
      <path d="M256 155 C246 98 274 82 288 108 C302 80 328 96 318 155 Z" fill="#4ade80"/>
    </g>
    <circle id="uv-beam-glow" cx="70" cy="112" r="64" fill="url(#uvBeamGrad)"/>
  </svg>
`;
