const items = [
  {
    label: "Private and confidential",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <path
          fill="currentColor"
          d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Zm3 3a2 2 0 0 1 1 3.73V19h-2v-2.27A2 2 0 0 1 12 13Z"
        />
      </svg>
    ),
  },
  {
    label: "Instant result",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <path
          fill="currentColor"
          d="M7 2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V8h4.5L14 3.5ZM8 12h8v1.5H8V12Zm0 3.5h8V17H8v-1.5Z"
        />
      </svg>
    ),
  },
  {
    label: "Built for busy adults",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 10.41 3.3 1.9-.75 1.3L11 13V6h2Z"
        />
      </svg>
    ),
  },
  {
    label: "Free to start",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <path
          fill="currentColor"
          d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Zm-1.1 13.6-3.2-3.2 1.4-1.4 1.8 1.8 4.2-4.2 1.4 1.4-5.6 5.6Z"
        />
      </svg>
    ),
  },
];

export function TrustStrip() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((item) => (
        <li
          key={item.label}
          className="flex min-h-14 items-center gap-2 rounded-2xl bg-panel px-3 py-2 text-sm font-medium text-coral shadow-soft md:min-h-16 md:gap-3 md:py-3 md:text-base"
        >
          <span className="text-teal">{item.icon}</span>
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
