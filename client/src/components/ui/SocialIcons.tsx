import type { SVGProps } from 'react';

interface SocialIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function GithubIcon({ size = 20, className, ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 20, className, ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function TwitterIcon({ size = 20, className, ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.24h-3.304l-7.125-8.179-7.166 8.179h-3.312l8.502-9.24L7.324 2.25h3.308l7.166 8.179z" />
    </svg>
  );
}

export function MailIcon({ size = 20, className, ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function MapPinIcon({ size = 20, className, ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function PhoneIcon({ size = 20, className, ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function SendIcon({ size = 20, className, ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M14.536 21.686a.5.5 0 0 1-.374-.187L6.15 15.84a.5.5 0 0 1 0-.687l12.5-8.5a.5.5 0 0 1 .839.343l.112.17c.178.27.178.662 0 .932L8.996 16.412a.5.5 0 0 1-.43.272l-3.005.11a.5.5 0 0 1-.306-.47l-.117-4.5a.5.5 0 0 1 .52-.586l4.532-.11a.5.5 0 0 1 .52.42l.113.186L21 11.55a.5.5 0 0 1-.24.885l-7.277 4.24a.5.5 0 0 1-.443-.18l-3.102-2.1a.5.5 0 0 0-.694 0L6.18 16.07a.5.5 0 0 1-.374.187L2.05 19.69a.5.5 0 0 0-.06.73l1.75 2.62a.5.5 0 0 0 .697.05l3.928-2.02a.5.5 0 0 1 .443-.18l3.102 2.1a.5.5 0 0 0 .694 0l3.344-2.36a.5.5 0 0 0 .07-.73l-1.69-2.62a.5.5 0 0 1-.18-.58l.113-.186 8.25-5.6a.5.5 0 0 1 .374.187l.112.17c.178.27.178.662 0 .932l-8.5 12.5a.5.5 0 0 1-.839-.343l-.112-.17a.5.5 0 0 1 .187-.374l8.5-12.5a.5.5 0 0 1 .839.343l.112.17c.178.27.178.662 0 .932l-8.5 12.5a.5.5 0 0 1-.839-.343l-.112-.17a.5.5 0 0 1 .187-.374l8.5-12.5a.5.5 0 0 1 .839.343l.112.17c.178.27.178.662 0 .932l-8.5 12.5a.5 5 0 0 1-.839-.343l-.112-.17a.5.5 0 0 1 .187-.374z" />
    </svg>
  );
}