'use client';

export default function Logo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Kallim">
      <rect width="48" height="48" rx="14" fill="#0E3B3A" />
      <path d="M13 14h4.6v9.4L25 14h5.7l-7.9 9.7 8.3 10.3h-5.8l-7.7-9.6v9.6H13z" fill="#FBF6EC" />
      <circle cx="35" cy="14.5" r="3.6" fill="#F0A63C" />
    </svg>
  );
}
