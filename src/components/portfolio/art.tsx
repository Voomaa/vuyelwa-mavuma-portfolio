export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 30 45" aria-hidden="true">
      <path d="M15 2c0 13-3 18-12 20 9 2 12 7 12 21 1-14 4-19 12-21C19 20 16 15 15 2Z" />
    </svg>
  );
}

export function DrawnArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`note-arrow ${className}`} viewBox="0 0 80 65" fill="none" aria-hidden="true">
      <path
        d="M8 5c2 34 23 41 58 39m-13-9 14 9-15 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Splash() {
  return (
    <svg className="splash" viewBox="0 0 65 75" aria-hidden="true">
      <path d="M9 35C25 22 38 7 47 10c13 7-6 18-38 25ZM12 41c28-7 45-7 47 2 1 12-22 6-47-2ZM12 47c23 6 34 20 27 25-9 5-18-13-27-25Z" />
    </svg>
  );
}
