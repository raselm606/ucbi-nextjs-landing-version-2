export default function StakingLifecycleIcon({ type }) {
  const artwork = {
    deposit: <>
      <path d="M10 38h11l5 7h12l5-7h11v13a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#dff4f8" />
      <path d="M10 38v-4l8-10h7m29 14v-4l-8-10h-7" />
      <path d="M32 8v28m-8-8 8 8 8-8" stroke="#00a6c7" />
    </>,
    redeem: <>
      <path d="M10 38h11l5 7h12l5-7h11v13a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#dff4f8" />
      <path d="M10 38v-4l8-10h7m29 14v-4l-8-10h-7" />
      <path d="M32 36V8m-8 8 8-8 8 8" stroke="#00a6c7" />
    </>,
    valuation: <>
      <path d="M11 12v41h43" />
      <path d="M18 43h8V31h-8zm13 0h8V22h-8zm13 0h8V13h-8z" fill="#dff4f8" />
      <path d="m17 24 11-8 9 2L52 7m-9 0h9v9" stroke="#00a6c7" />
    </>,
    settlement: <>
      <path d="M16 8h24l12 12v32a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#dff4f8" />
      <path d="M39 8v13h13M20 27h17m-17 7h10" />
      <circle cx="42" cy="43" r="11" fill="#fff" />
      <path d="m36 43 4 4 8-9" stroke="#00a6c7" />
    </>,
    claim: <>
      <path d="M12 22h38a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5V27a5 5 0 0 1 5-5z" fill="#dff4f8" />
      <path d="M43 33h14v12H43a6 6 0 0 1 0-12z" fill="#fff" />
      <path d="M30 30V8m-7 7 7-7 7 7" stroke="#00a6c7" />
      <circle cx="45" cy="39" r="1.8" fill="#00a6c7" stroke="#00a6c7" />
    </>,
  };

  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
    <g stroke="#102b45" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{artwork[type]}</g>
  </svg>;
}
