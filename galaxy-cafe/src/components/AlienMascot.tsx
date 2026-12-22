
export default function AlienMascot() {
  return (
    <svg
      viewBox="0 0 360 390"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Alienígena verde barista do Galaxy Café"
    >
      {/* Antenas */}
      <path
        d="M145 88 Q120 35 95 50"
        stroke="#52634D"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="94" cy="48" r="13" fill="#F5B8C8" />

      <path
        d="M215 88 Q240 35 265 50"
        stroke="#52634D"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="266" cy="48" r="13" fill="#F5B8C8" />

      {/* Corpo */}
      <path
        d="M92 250 Q70 300 85 370 L275 370 Q290 300 268 250Z"
        fill="#F5B8C8"
        stroke="#51436D"
        strokeWidth="7"
      />

      {/* Avental */}
      <path
        d="M115 260 L245 260 L265 370 L95 370Z"
        fill="#FFF0D2"
        stroke="#51436D"
        strokeWidth="6"
      />

      <path
        d="M135 260 Q135 220 180 220 Q225 220 225 260"
        stroke="#51436D"
        strokeWidth="7"
        fill="none"
      />

      <rect x="153" y="300" width="54" height="40" rx="9"
        fill="#A9D8C5" stroke="#51436D" strokeWidth="5"/>

      {/* Cabeça */}
      <path
        d="M65 145 Q65 65 180 65 Q295 65 295 145
           Q295 240 180 250 Q65 240 65 145Z"
        fill="#A9D8C5"
        stroke="#52634D"
        strokeWidth="8"
      />

      {/* Olhos */}
      <ellipse cx="132" cy="153" rx="29" ry="39" fill="#51436D"/>
      <ellipse cx="228" cy="153" rx="29" ry="39" fill="#51436D"/>

      <circle cx="142" cy="141" r="10" fill="white"/>
      <circle cx="238" cy="141" r="10" fill="white"/>

      {/* Bochechas */}
      <ellipse cx="92" cy="190" rx="16" ry="9" fill="#F5B8C8"/>
      <ellipse cx="268" cy="190" rx="16" ry="9" fill="#F5B8C8"/>

      {/* Sorriso */}
      <path
        d="M155 198 Q180 220 205 198"
        stroke="#52634D"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />

      {/* Braço segurando a xícara */}
      <path
        d="M260 275 Q300 255 300 225"
        stroke="#52634D"
        strokeWidth="16"
        fill="none"
        strokeLinecap="round"
      />

      {/* Xícara */}
      <rect x="273" y="182" width="65" height="48" rx="9"
        fill="#F5B8C8" stroke="#51436D" strokeWidth="6"/>
      <path
        d="M338 193 Q365 190 350 220 L338 220"
        stroke="#51436D"
        strokeWidth="6"
        fill="none"
      />
      <path d="M288 170 Q280 155 290 145 M310 170 Q302 155 312 145"
        stroke="#FFF0D2" strokeWidth="5" fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
