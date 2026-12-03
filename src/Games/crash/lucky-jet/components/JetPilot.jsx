export default function JetPilot() {
  return (
    <svg viewBox="0 0 180 200" aria-hidden="true">
      <defs>
        <linearGradient id="pilot-suit" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffe483" />
          <stop offset="1" stopColor="#d99315" />
        </linearGradient>
        <linearGradient id="pilot-hair" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#783e2f" />
          <stop offset="1" stopColor="#1c3127" />
        </linearGradient>
      </defs>
      <g stroke="#25382f" strokeWidth="3" strokeLinejoin="round">
        <path
          d="m51 139-20 47 29-19-4 22 29-44Z"
          fill="#f68932"
          stroke="#fdac43"
        />
        <path d="m59 141-15 31 29-24Z" fill="#ffe389" stroke="none" />
        <rect x="44" y="95" width="32" height="52" rx="13" fill="#b37433" />
        <rect x="48" y="100" width="14" height="40" rx="6" fill="#f6b73b" />
        <path
          d="m77 128-5 28 15 8 19-29 3 22 17-2-1-40Z"
          fill="url(#pilot-suit)"
        />
        <path d="m73 153-3 16 16 7 10-13m13-9 1 16 20-2-3-18" fill="#42514a" />
        <path d="m71 89 25-12 30 9 6 44-25 14-37-12Z" fill="url(#pilot-suit)" />
        <path
          d="m76 95-20 24 11 14 20-18m35-23 19 20-9 12-14-11"
          fill="#e7a52b"
        />
        <path d="m57 119-4 11 13 9 8-9m58-16 4 15 12-6-5-15" fill="#42514a" />
        <path d="m91 88-4 35 15 13 11-42" fill="#b9a34f" />
        <rect x="93" y="104" width="15" height="20" rx="3" fill="#514854" />
        <path d="m85 77 3 16 23 3 7-21" fill="#d8ac81" />
        <path
          d="m70 41 10-19 39-2 25 23-5 36-26 21-30-10-15-24Z"
          fill="#e1b18d"
        />
        <path
          d="m66 48-7-19 16-10-4-12 25 10 16-10 12 7 14-1 12 23-6 16-12-12-40 8-12 13Z"
          fill="url(#pilot-hair)"
        />
        <path
          d="m77 60 58-10 6 15-12 14-20-5-8 7-23-9Z"
          fill="#23332b"
          stroke="#a0b5ab"
        />
        <path d="m83 61 14-2m19-3 13-2" stroke="#6d8a7c" strokeWidth="3" />
        <path d="m86 76 37-1 7 13-17 18-27-11Z" fill="#65616b" />
        <path d="m93 82 22 1m-21 6 21 1" stroke="#2b3f35" strokeWidth="2" />
        <path d="m78 53-8 22" stroke="#b5a1ad" />
        <path d="m125 80 14-9" stroke="#43504a" />
      </g>
    </svg>
  );
}
