import React from 'react';
import {
  BookOpen,
  Briefcase,
  Sparkles,
  Terminal,
  GitBranch,
  Users,
  FileText,
  Award,
  Compass,
  Trophy,
  BookMarked,
  Rocket,
  Layers,
  Code2,
  GraduationCap,
  Calculator,
  CalendarDays,
  Mail,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  BookOpen,
  Briefcase,
  Sparkles,
  Terminal,
  GitBranch,
  Users,
  FileText,
  Award,
  Compass,
  Trophy,
  BookMarked,
  Rocket,
  Layers,
  Code2,
  GraduationCap,
  Calculator,
  CalendarDays,
  Mail,
  Zap,
};

export function SectionIcon({ name, size = 20, className = '' }) {
  const Icon = ICON_MAP[name] || BookOpen;
  return <Icon size={size} className={className} />;
}

export function BrandLogo({ brand, size = 24 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
  };

  switch (brand) {
    case 'github':
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common} fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
          <path d="M8.5 9.5 12 12l-3.5 2.5" />
          <path d="M15.5 9.5 12 12" />
        </svg>
      );
    case 'gemini':
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2c.6 5 4.9 9.4 10 10-5.1.6-9.4 5-10 10-.6-5-4.9-9.4-10-10 5.1-.6 9.4-5 10-10Z" />
        </svg>
      );
    case 'claude':
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9M7 4.2l10 15.6M17 4.2L7 19.8" />
        </svg>
      );
    case 'perplexity':
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M6 7l6 5 6-5M6 17l6-5 6 5M5 12h14" />
        </svg>
      );
    case 'notion':
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <path d="M8.5 16V8l7 8V8" />
        </svg>
      );
    case 'notebooklm':
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 5h11a3 3 0 0 1 3 3v11H8a3 3 0 0 1-3-3V5Z" />
          <path d="M9 9h6M9 13h4" />
        </svg>
      );
    case 'hackerrank':
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7" />
          <path d="M9 8v8M15 8v8M9 12h6" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 5.5 7 13l7.5 7.5" />
          <path d="M10.5 13h9" />
          <path d="M16.5 8.5a6.5 6.5 0 0 1 0 9" />
        </svg>
      );
    default: {
      const label = (brand || 'AI').slice(0, 2).toUpperCase();
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: size,
            height: size,
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            fontSize: Math.max(10, Math.round(size * 0.45)),
            letterSpacing: '-0.02em',
          }}
        >
          {label}
        </span>
      );
    }
  }
}
