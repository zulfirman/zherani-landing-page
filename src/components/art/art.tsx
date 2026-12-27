// The drawings around the mascots. All of them are decoration.

export const HeroLand = () => (
  <svg
    class="land"
    style="height:46%"
    viewBox="0 0 1440 400"
    preserveAspectRatio="none"
    aria-hidden="true"
    stroke="var(--line)"
    stroke-width="5"
  >
    <path
      d="M560 410C700 330 860 330 980 230S1300 70 1450 130V410Z"
      fill="var(--hill-2)"
    />
    <path
      d="M-10 372C240 330 460 330 700 345S1150 370 1450 260V410H-10Z"
      fill="var(--hill)"
    />
  </svg>
);

export const NextMonthLand = () => (
  <svg
    class="land"
    viewBox="0 0 1440 400"
    preserveAspectRatio="none"
    aria-hidden="true"
    stroke="#090a12"
    stroke-width="5"
  >
    <path
      d="M-10 372C240 330 460 340 660 320S960 240 1120 170S1370 60 1450 110V410H-10Z"
      fill="#0f5a5a"
    />
  </svg>
);

export const House = () => (
  <svg
    class="house"
    viewBox="0 0 230 220"
    aria-hidden="true"
    stroke="#241a26"
    stroke-width="5"
    stroke-linejoin="round"
  >
    <path d="M160 60V18h26v66" fill="#ff9583" />
    <path d="M30 104h170v114H30z" fill="#fffaf2" />
    <path d="M8 108L115 20l107 88z" fill="#ff7d6b" />
    <path d="M92 218v-62q0-12 12-12h22q12 0 12 12v62z" fill="#0f6d66" />
    <path d="M48 130h28v28H48zM154 130h28v28h-28z" fill="#f8c757" />
  </svg>
);

export const JarHome = () => (
  <svg
    viewBox="0 0 140 165"
    aria-hidden="true"
    stroke="#241a26"
    stroke-width="5"
    stroke-linejoin="round"
  >
    <path
      d="M18 34h104q12 8 12 24v84q0 20-20 20H26q-20 0-20-20V58q0-16 12-24z"
      fill="#eafaf6"
    />
    <g fill="#f4b63f">
      <rect x="14" y="141" width="38" height="15" rx="7" />
      <rect x="51" y="141" width="38" height="15" rx="7" />
      <rect x="88" y="141" width="38" height="15" rx="7" />
      <rect x="20" y="126" width="38" height="15" rx="7" />
      <rect x="57" y="126" width="38" height="15" rx="7" />
      <rect x="88" y="126" width="38" height="15" rx="7" />
      <rect x="14" y="111" width="38" height="15" rx="7" />
      <rect x="51" y="111" width="38" height="15" rx="7" />
      <rect x="86" y="111" width="38" height="15" rx="7" />
      <rect x="22" y="96" width="38" height="15" rx="7" />
      <rect x="60" y="96" width="38" height="15" rx="7" />
      <rect x="52" y="81" width="38" height="15" rx="7" />
    </g>
    <rect x="14" y="12" width="112" height="24" rx="8" fill="#ff9583" />
  </svg>
);

export const JarTrip = () => (
  <svg
    viewBox="0 0 140 165"
    aria-hidden="true"
    stroke="#241a26"
    stroke-width="5"
    stroke-linejoin="round"
  >
    <path
      d="M18 34h104q12 8 12 24v84q0 20-20 20H26q-20 0-20-20V58q0-16 12-24z"
      fill="#eafaf6"
    />
    <g fill="#f4b63f">
      <rect x="14" y="141" width="38" height="15" rx="7" />
      <rect x="51" y="141" width="38" height="15" rx="7" />
      <rect x="88" y="141" width="38" height="15" rx="7" />
      <rect x="24" y="126" width="38" height="15" rx="7" />
      <rect x="62" y="126" width="38" height="15" rx="7" />
    </g>
    <rect x="14" y="12" width="112" height="24" rx="8" fill="#ff9583" />
  </svg>
);

export const Rain = () => (
  <svg class="rain" aria-hidden="true">
    <defs>
      <pattern id="rn" width="150" height="150" patternUnits="userSpaceOnUse">
        <path
          d="M30 12l-8 26M102 34l-6 20M134 92l-8 26M64 78l-6 20M22 118l-6 20"
          stroke="var(--rain)"
          stroke-width="5"
          stroke-linecap="round"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#rn)" />
  </svg>
);

export const CloudA = () => (
  <svg
    class="cloud a"
    viewBox="-4 -4 208 98"
    aria-hidden="true"
    stroke-linejoin="round"
  >
    <path
      vector-effect="non-scaling-stroke"
      d="M34 88Q0 88 2 60T38 36Q48 0 88 6T132 30Q172 20 180 52T166 88Z"
    />
  </svg>
);

export const CloudB = () => (
  <svg
    class="cloud b"
    viewBox="-4 -4 208 98"
    aria-hidden="true"
    stroke-linejoin="round"
  >
    <path
      vector-effect="non-scaling-stroke"
      d="M34 88Q0 88 2 60T38 36Q48 0 88 6T132 30Q172 20 180 52T166 88Z"
    />
  </svg>
);

export const Tent = () => (
  <svg
    class="tent"
    viewBox="0 0 230 170"
    aria-hidden="true"
    stroke="#241a26"
    stroke-width="5"
    stroke-linejoin="round"
  >
    <path d="M115 14L222 168H8z" fill="#ff7d6b" />
    <path d="M115 14L160 168H70z" fill="#5a2c35" />
    <path d="M115 14L70 168H52z" fill="#ffc2b5" />
    <path d="M106 2l9 12 10-12" fill="none" stroke-linecap="round" />
  </svg>
);

export const Doorway = () => (
  <svg
    class="art"
    viewBox="0 0 230 270"
    aria-hidden="true"
    stroke="#241a26"
    stroke-width="5"
    stroke-linejoin="round"
  >
    <path d="M8 268V24q0-16 16-16h182q16 0 16 16v244z" fill="#0f6d66" />
    <path d="M28 268V38q0-10 10-10h154q10 0 10 10v230z" fill="#5cbfae" />
  </svg>
);

export const InviteDoorway = () => (
  <svg
    viewBox="0 0 230 270"
    aria-hidden="true"
    stroke="#241a26"
    stroke-width="5"
    stroke-linejoin="round"
  >
    <path d="M8 268V24q0-16 16-16h182q16 0 16 16v244z" fill="#0f6d66" />
    <path d="M28 268V38q0-10 10-10h154q10 0 10 10v230z" fill="#ffdc8c" />
  </svg>
);

export const Rays = () => (
  <svg class="rays" viewBox="-100 -100 200 200" aria-hidden="true">
    <g fill="var(--ray)">
      <path d="M0 0L150.0 0.0L144.9 38.8Z" />
      <path d="M0 0L129.9 75.0L106.1 106.1Z" />
      <path d="M0 0L75.0 129.9L38.8 144.9Z" />
      <path d="M0 0L0.0 150.0L-38.8 144.9Z" />
      <path d="M0 0L-75.0 129.9L-106.1 106.1Z" />
      <path d="M0 0L-129.9 75.0L-144.9 38.8Z" />
      <path d="M0 0L-150.0 0.0L-144.9 -38.8Z" />
      <path d="M0 0L-129.9 -75.0L-106.1 -106.1Z" />
      <path d="M0 0L-75.0 -129.9L-38.8 -144.9Z" />
      <path d="M0 0L-0.0 -150.0L38.8 -144.9Z" />
      <path d="M0 0L75.0 -129.9L106.1 -106.1Z" />
      <path d="M0 0L129.9 -75.0L144.9 -38.8Z" />
    </g>
  </svg>
);

export const Awning = () => (
  <svg
    class="awning"
    viewBox="0 0 640 54"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0 -6V34q0 16 32 16t32 -16V-6z"
      fill="#1e948a"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M64 -6V34q0 16 32 16t32 -16V-6z"
      fill="#fffaf2"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M128 -6V34q0 16 32 16t32 -16V-6z"
      fill="#1e948a"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M192 -6V34q0 16 32 16t32 -16V-6z"
      fill="#fffaf2"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M256 -6V34q0 16 32 16t32 -16V-6z"
      fill="#1e948a"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M320 -6V34q0 16 32 16t32 -16V-6z"
      fill="#fffaf2"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M384 -6V34q0 16 32 16t32 -16V-6z"
      fill="#1e948a"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M448 -6V34q0 16 32 16t32 -16V-6z"
      fill="#fffaf2"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M512 -6V34q0 16 32 16t32 -16V-6z"
      fill="#1e948a"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
    <path
      d="M576 -6V34q0 16 32 16t32 -16V-6z"
      fill="#fffaf2"
      stroke="var(--line)"
      stroke-width="5"
      vector-effect="non-scaling-stroke"
    />
  </svg>
);

export const VoiceTail = () => (
  <svg class="tail" viewBox="0 0 46 36" aria-hidden="true">
    <path d="M4 0L12 31L42 0" />
  </svg>
);

export const PlayIcon = () => (
  <svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M5 3.2v17.6c0 .9 1 1.4 1.7.9l13-8.8c.7-.5.7-1.4 0-1.8l-13-8.8C6 1.8 5 2.3 5 3.2z" />
  </svg>
);

export const GlobeIcon = () => (
  <svg
    class="ic"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
  >
    <circle cx="12" cy="12" r="9.500" />
    <path d="M2.500 12h19M12 2.500c5 5.500 5 13.500 0 19M12 2.500c-5 5.500-5 13.500 0 19" />
  </svg>
);

export const PhoneIcon = () => (
  <svg
    class="ic"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
  >
    <rect x="6" y="2" width="12" height="20" rx="2.5" />
    <path d="M11 18h2" stroke-linecap="round" />
  </svg>
);

export const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    stroke="currentColor"
    stroke-width="4"
    stroke-linecap="round"
  >
    <path d="M4 12h16" />
    <path class="v" d="M12 4v16" />
  </svg>
);

export const SignalIcon = () => (
  <svg viewBox="0 0 30 16" fill="currentColor">
    <path d="M16 2v12H2z" />
    <rect x="22" y="2" width="7" height="12" rx="1.5" />
  </svg>
);
