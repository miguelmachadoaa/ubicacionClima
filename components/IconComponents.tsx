
import React from 'react';

export const ThermometerIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16.5V3.75m0 12.75a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const HumidityIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-5.18 0-9.44 4.032-9.75 9 .18-4.43 3.69-8.01 8.25-8.01s8.07 3.58 8.25 8.01c-.31-4.968-4.57-9-9.75-9zm0 19.5c-4.43 0-8.11-3.21-8.25-7.3.14 3.99 3.5 7.05 7.92 7.05s7.78-3.06 7.92-7.05c-.14 4.09-3.82 7.3-8.25 7.3zM12 12a3 3 0 100-6 3 3 0 000 6z" />
  </svg>
);

export const WindIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l-2-2m0 0l2-2m-2 2h10m-10 0l2 2m0-2l-2-2m2 2V5m0 0l-2 2m2-2h-5" />
  </svg>
);

export const SunIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

export const MoonIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

export const CloudIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 15.452c0-1.657 1.343-3 3-3h12a3 3 0 013 3v0a3 3 0 01-3 3H6a3 3 0 01-3-3v0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 9.5a4.5 4.5 0 00-8.485-2.048A4.5 4.5 0 006 12.452" />
  </svg>
);

export const RainIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15.452c0-1.657 1.343-3 3-3h12a3 3 0 013 3v0a3 3 0 01-3 3H6a3 3 0 01-3-3v0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 9.5a4.5 4.5 0 00-8.485-2.048A4.5 4.5 0 006 12.452" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 18.5v.5m4-.5v.5m4-.5v.5" />
    </svg>
);

export const SnowIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15.452c0-1.657 1.343-3 3-3h12a3 3 0 013 3v0a3 3 0 01-3 3H6a3 3 0 01-3-3v0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 9.5a4.5 4.5 0 00-8.485-2.048A4.5 4.5 0 006 12.452" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 18.5l-1 1m2-1l-1 1m-2-1l1 1m2-1l1 1m-4-3l1-1m2 1l1-1m-2 1l-1-1m2-1l-1-1" />
    </svg>
);

export const ThunderIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15.452c0-1.657 1.343-3 3-3h12a3 3 0 013 3v0a3 3 0 01-3 3H6a3 3 0 01-3-3v0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 9.5a4.5 4.5 0 00-8.485-2.048A4.5 4.5 0 006 12.452" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.5l2-4h-4l2 4z" />
    </svg>
);

export const FogIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15h14M5 12h14M5 9h14M5 6h14" />
    </svg>
);
