import React from 'react';

const iconBase = (children, size, className) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={['icon', className].filter(Boolean).join(' ')}
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const ICONS = {
  dashboard: (size, className) => iconBase(
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </>,
    size,
    className
  ),
  registry: (size, className) => iconBase(
    <>
      <path d="M4 19a2 2 0 0 1 2-2h12" />
      <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" />
      <path d="M8 7h6" />
    </>,
    size,
    className
  ),
  baptism: (size, className) => iconBase(
    <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z" />,
    size,
    className
  ),
  marriage: (size, className) => iconBase(
    <>
      <circle cx="9" cy="15" r="4" />
      <circle cx="15" cy="9" r="4" />
    </>,
    size,
    className
  ),
  forms: (size, className) => iconBase(
    <>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </>,
    size,
    className
  ),
  intentions: (size, className) => iconBase(
    <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z" />,
    size,
    className
  ),
  settings: (size, className) => iconBase(
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 0 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 0 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6H20a2 2 0 0 1 0 4h-.2a1 1 0 0 0-.9.6z" />
    </>,
    size,
    className
  ),
  profile: (size, className) => iconBase(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.6-3.6 5-6 8-6s6.4 2.4 8 6" />
    </>,
    size,
    className
  ),
  logout: (size, className) => iconBase(
    <>
      <path d="M15 12H4" />
      <path d="M10 7l-5 5 5 5" />
      <path d="M20 5h-3a2 2 0 0 0-2 2v1" />
      <path d="M15 16v1a2 2 0 0 0 2 2h3" />
    </>,
    size,
    className
  ),
  communion: (size, className) => iconBase(
    <>
      <path d="M8 3h8v2a4 4 0 0 1-8 0V3z" />
      <path d="M12 9v5" />
      <path d="M9 20h6" />
      <path d="M10 14h4" />
    </>,
    size,
    className
  ),
  confirmation: (size, className) => iconBase(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M8 12l4 9 4-9" />
    </>,
    size,
    className
  ),
  burial: (size, className) => iconBase(
    <>
      <path d="M12 3v18" />
      <path d="M8 7h8" />
    </>,
    size,
    className
  ),
  church: (size, className) => iconBase(
    <>
      <path d="M12 3v6" />
      <path d="M9 6h6" />
      <path d="M5 10l7-4 7 4v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M10 21v-5a2 2 0 0 1 4 0v5" />
    </>,
    size,
    className
  ),
  seal: (size, className) => iconBase(
    <>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 3v4" />
      <path d="M12 17v4" />
      <path d="M3 12h4" />
      <path d="M17 12h4" />
    </>,
    size,
    className
  ),
  check: (size, className) => iconBase(
    <path d="M5 13l4 4 10-10" />,
    size,
    className
  ),
  pending: (size, className) => iconBase(
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </>,
    size,
    className
  ),
  print: (size, className) => iconBase(
    <>
      <path d="M7 9V3h10v6" />
      <rect x="6" y="13" width="12" height="8" rx="1" />
      <path d="M6 12H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1" />
    </>,
    size,
    className
  ),
  edit: (size, className) => iconBase(
    <>
      <path d="M12 20h9" />
      <path d="M16 3l5 5-12 12-5 1 1-5z" />
    </>,
    size,
    className
  )
};

const Icon = ({ name, size = 18, className }) => {
  const render = ICONS[name];
  return render ? render(size, className) : null;
};

export default Icon;
