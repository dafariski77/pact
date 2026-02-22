export const LogoSecureLink = ({ className = "w-8 h-8", withText = true }) => {
  return (
    <div className="inline-flex items-center gap-2.5">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="PACT Logo"
      >
        <path
          d="M14.5 7H9C5.68629 7 3 9.68629 3 13V19C3 22.3137 5.68629 25 9 25H14.5"
          stroke="#2563EB"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M17.5 25H23C26.3137 25 29 22.3137 29 19V13C29 9.68629 26.3137 7 23 7H17.5"
          stroke="#10B981"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="13" y="13" width="6" height="6" rx="1.5" fill="#0F172A" />
      </svg>

      {withText && (
        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          PACT.
        </span>
      )}
    </div>
  );
};
