function SvgIcon({ children, viewBox = "0 0 24 24" }) {
  return (
    <svg
      aria-hidden="true"
      className="svg-icon"
      fill="none"
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

export function DashboardIcon() {
  return (
    <SvgIcon>
      <path d="M4 12.5L12 5l8 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M6.5 10.5V19h11v-8.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function AnalysisIcon() {
  return (
    <SvgIcon>
      <path d="M7 4.75h7l4 4V19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5.75a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M14 4.75V9h4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 13h6M9 16.5h6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function HistoryIcon() {
  return (
    <SvgIcon>
      <path d="M4 12a8 8 0 1 0 2.34-5.66L4 8.7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M4 4.8v3.9h3.9M12 8v4.5l3 1.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function SettingsIcon() {
  return (
    <SvgIcon>
      <path d="M12 8.7a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M19 12a7.7 7.7 0 0 0-.08-1l2.03-1.58-2-3.46-2.45.82a7.86 7.86 0 0 0-1.73-1L14.4 3h-4.8l-.37 2.78a7.86 7.86 0 0 0-1.73 1l-2.45-.82-2 3.46L5.08 11A7.7 7.7 0 0 0 5 12c0 .34.03.67.08 1l-2.03 1.58 2 3.46 2.45-.82c.53.42 1.11.76 1.73 1L9.6 21h4.8l.37-2.78c.62-.24 1.2-.58 1.73-1l2.45.82 2-3.46L18.92 13c.05-.33.08-.66.08-1Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" />
    </SvgIcon>
  );
}

export function HelpIcon() {
  return (
    <SvgIcon>
      <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9.8 9.1a2.45 2.45 0 1 1 3.56 2.2c-.9.44-1.36 1.06-1.36 1.95v.34" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <circle cx="12" cy="16.8" r="1" fill="currentColor" />
    </SvgIcon>
  );
}

export function SearchIcon() {
  return (
    <SvgIcon>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function BellIcon() {
  return (
    <SvgIcon>
      <path d="M8 17h8m-7-1V11a3 3 0 1 1 6 0v5l1.5 2h-9L9 16Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M10.8 19a1.7 1.7 0 0 0 2.4 0" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function ChevronDownIcon() {
  return (
    <SvgIcon>
      <path d="m8 10 4 4 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function CloudUploadIcon() {
  return (
    <SvgIcon>
      <path d="M7.5 18.5h8.75a4.25 4.25 0 0 0 .28-8.5 5.25 5.25 0 0 0-10.13-1.4A4.1 4.1 0 0 0 7.5 18.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M12 14.5V8.8m0 0-2.4 2.4M12 8.8l2.4 2.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function StackIcon() {
  return (
    <SvgIcon>
      <path d="m12 5 7 3.8-7 3.8-7-3.8L12 5Zm7 7-7 3.8L5 12m14 4-7 3.8L5 16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function MissingIcon() {
  return (
    <SvgIcon>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="m8.8 8.8 6.4 6.4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}

export function BulbIcon() {
  return (
    <SvgIcon>
      <path d="M12 4.5a5.5 5.5 0 0 0-3 10.12c.56.37.9.99.9 1.66V17h4.2v-0.72c0-.67.34-1.29.9-1.66A5.5 5.5 0 0 0 12 4.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M10 20h4M10.5 17.5h3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </SvgIcon>
  );
}
