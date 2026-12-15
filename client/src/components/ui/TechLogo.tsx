import { Code2, Cpu, Database, Flame, GitBranch, Globe, KeyRound, Layers, Server, Smartphone, Sparkles, Terminal, Wrench } from 'lucide-react';

interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = 'w-5 h-5' }: TechLogoProps) {
  const key = name.toLowerCase();

  // React
  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#fbbf24" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#fbbf24" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#fbbf24"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#fbbf24"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  // HTML / CSS
  if (key.includes('html') || key.includes('css')) {
    if (key.includes('tailwind')) {
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z"
            fill="#fbbf24"
          />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" stroke="#f97316" strokeWidth="1.6" />
        <path d="M8 8h8l-.5 5.5L12 14.8l-3.5-1.3-.2-2" stroke="#fb923c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // JavaScript
  if (key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#eab308" />
        <text x="12" y="16.5" textAnchor="middle" fill="#09090b" fontFamily="monospace" fontSize="10" fontWeight="800">
          JS
        </text>
      </svg>
    );
  }

  // TypeScript
  if (key.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#e4e4e7" />
        <text x="12" y="16.5" textAnchor="middle" fill="#09090b" fontFamily="monospace" fontSize="10" fontWeight="800">
          TS
        </text>
      </svg>
    );
  }

  // Node.js
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z"
          stroke="#4ade80"
          strokeWidth="1.7"
          fill="rgba(74, 222, 128, 0.1)"
        />
        <text x="12" y="14.5" textAnchor="middle" fill="#4ade80" fontFamily="monospace" fontSize="8" fontWeight="700">
          JS
        </text>
      </svg>
    );
  }

  // Express.js
  if (key.includes('express')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="#d4d4d8" strokeWidth="1.5" />
        <text x="12" y="15" textAnchor="middle" fill="#fafafa" fontFamily="monospace" fontSize="9.5" fontWeight="700">
          EX
        </text>
      </svg>
    );
  }

  // MongoDB
  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5c2.8 3.6 5.2 6.8 5.2 10.6 0 3.4-2.1 6-5.2 7.4-3.1-1.4-5.2-4-5.2-7.4C6.8 9.3 9.2 6.1 12 2.5z"
          fill="rgba(34, 197, 94, 0.16)"
          stroke="#4ade80"
          strokeWidth="1.6"
        />
        <path d="M12 8.5v13" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // Python
  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h5v1H6.5C4.5 10 3 11.4 3 13.8v1.4C3 17.5 4.5 19 6.5 19H8v-2.2c0-1.8 1.5-3.3 3.5-3.3h4.8c1.5 0 2.7-1.2 2.7-2.7V6.5C19 4.2 17.2 3 14.5 3H12z" stroke="#fbbf24" strokeWidth="1.5" />
        <circle cx="9.5" cy="6" r="0.9" fill="#fbbf24" />
      </svg>
    );
  }

  // Java
  if (key.includes('java') && !key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M6 12h10v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4v-4z" stroke="#f97316" strokeWidth="1.6" />
        <path d="M16 13h1.8a2.2 2.2 0 0 1 0 4.4H16" stroke="#f97316" strokeWidth="1.6" />
        <path d="M9.5 8.5c0-1.2 1.5-1.8 1.5-3M13 8.5c0-1.2 1.5-1.8 1.5-3" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // PHP / Laravel
  if (key.includes('php') || key.includes('laravel')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="9.5" ry="6" stroke="#fb7185" strokeWidth="1.6" fill="rgba(251, 113, 133, 0.1)" />
        <text x="12" y="14.5" textAnchor="middle" fill="#fda4af" fontFamily="monospace" fontSize="7.5" fontWeight="700">
          PHP
        </text>
      </svg>
    );
  }

  // C / C++ / C#
  if (key.includes('c /') || key.includes('c++') || key.includes('c#')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" stroke="#e4e4e7" strokeWidth="1.5" />
        <text x="12" y="15" textAnchor="middle" fill="#fbbf24" fontFamily="monospace" fontSize="9.5" fontWeight="700">
          C#
        </text>
      </svg>
    );
  }

  // Firebase
  if (key.includes('firebase')) {
    return <Flame className={`${className} text-amber-400`} aria-hidden="true" />;
  }

  // SQL / MySQL / SQLite
  if (key.includes('sql')) {
    return <Database className={`${className} text-orange-400`} aria-hidden="true" />;
  }

  // Git & GitHub
  if (key.includes('git')) {
    return <GitBranch className={`${className} text-orange-400`} aria-hidden="true" />;
  }

  // Android Studio
  if (key.includes('android')) {
    return <Smartphone className={`${className} text-emerald-400`} aria-hidden="true" />;
  }

  // Generative AI / Google Antigravity
  if (key.includes('ai') || key.includes('antigravity')) {
    return <Sparkles className={`${className} text-amber-400`} aria-hidden="true" />;
  }

  // Cloud / Vercel
  if (key.includes('cloud') || key.includes('vercel')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 4L21 19H3L12 4Z" stroke="#f4f4f5" strokeWidth="1.6" fill="rgba(244, 244, 245, 0.12)" />
      </svg>
    );
  }

  // REST / JWT
  if (key.includes('rest') || key.includes('jwt')) {
    return <KeyRound className={`${className} text-emerald-400`} aria-hidden="true" />;
  }

  // APIs / Razorpay / OpenRouter
  if (key.includes('api') || key.includes('razorpay') || key.includes('openrouter')) {
    return <Globe className={`${className} text-rose-400`} aria-hidden="true" />;
  }

  // VS Code / Visual Studio / NetBeans
  if (key.includes('vs code') || key.includes('visual studio') || key.includes('netbeans')) {
    return <Terminal className={`${className} text-zinc-200`} aria-hidden="true" />;
  }

  if (key.includes('servlet') || key.includes('jsp')) {
    return <Server className={`${className} text-emerald-400`} aria-hidden="true" />;
  }

  if (key.includes('tool')) {
    return <Wrench className={`${className} text-zinc-300`} aria-hidden="true" />;
  }

  if (key.includes('devops') || key.includes('cpu')) {
    return <Cpu className={`${className} text-amber-400`} aria-hidden="true" />;
  }

  if (key.includes('layer')) {
    return <Layers className={`${className} text-zinc-300`} aria-hidden="true" />;
  }

  return <Code2 className={`${className} text-amber-400`} aria-hidden="true" />;
}
