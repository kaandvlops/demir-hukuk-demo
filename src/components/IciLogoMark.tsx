"use client";

interface IciLogoMarkProps {
  className?: string;
}

/**
 * Crisp monochrome vector rendition of the official I.C.I circular swoosh
 * and balanced scales-of-justice emblem.
 */
export function IciLogoMark({ className = "h-9 w-9" }: IciLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Outer dynamic crescent arc */}
      <path
        d="M52.5 46.8C47.5 53.6 39.4 58 30.2 58C15.2 58 3 45.8 3 30.8C3 15.8 15.2 3.6 30.2 3.6C40.9 3.6 50.1 9.8 54.5 18.8C49.5 12.6 41.8 8.8 33.2 8.8C19.6 8.8 8.6 19.8 8.6 33.4C8.6 44.3 15.8 53.5 25.8 56.6C36.6 57.2 46.3 53.4 52.5 46.8Z"
        fill="currentColor"
      />
      {/* Inner crescent arc */}
      <path
        d="M54.2 38.2C54.9 35.8 55.2 33.3 55.2 30.7C55.2 19.6 46.2 10.6 35.1 10.6C24 10.6 15 19.6 15 30.7C15 36.6 17.5 41.9 21.6 45.5C19.1 41.9 17.6 37.5 17.6 32.8C17.6 22.8 25.7 14.7 35.7 14.7C44.8 14.7 52.3 21.4 53.6 30.2C54.1 32.9 54.3 35.6 54.2 38.2Z"
        fill="currentColor"
        opacity="0.85"
      />
      {/* Stylized central Justice figure */}
      <circle cx="35.5" cy="23.5" r="2.7" fill="currentColor" />
      <path
        d="M25.2 27.6C29.4 26.2 33.5 27.2 36.2 29.2C39.2 31.3 42.8 31.1 46.2 29.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M35.6 28.8C36.4 35.6 34.4 42.8 29.2 47.6"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Left scale pan */}
      <path
        d="M25.8 28.4L22.2 37.2H29.4L25.8 28.4Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M21.4 37.4C22.2 40.2 24 41.4 25.8 41.4C27.6 41.4 29.4 40.2 30.2 37.4H21.4Z"
        fill="currentColor"
      />
      {/* Right scale pan */}
      <path
        d="M45.6 30.2L42 39H49.2L45.6 30.2Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M41.2 39.2C42 42 43.8 43.2 45.6 43.2C47.4 43.2 49.2 42 50 39.2H41.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
