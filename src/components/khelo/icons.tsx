import type { SVGProps } from 'react';

export function SlotMachineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <path d="M16 8h.01" />
      <path d="M12 8h.01" />
      <path d="M8 8h.01" />
      <path d="M16 12h.01" />
      <path d="M12 12h.01" />
      <path d="M8 12h.01" />
      <path d="M16 16h.01" />
      <path d="M12 16h.01" />
      <path d="M8 16h.01" />
    </svg>
  );
}

export function UkFlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" width="24" height="15" {...props}>
      <clipPath id="t">
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#00247d" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" clipPath="url(#t)" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#cf142b" strokeWidth="4" clipPath="url(#t)" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" clipPath="url(#t)" />
      <path d="M30,0 v30 M0,15 h60" stroke="#cf142b" strokeWidth="6" clipPath="url(#t)" />
    </svg>
  );
}
