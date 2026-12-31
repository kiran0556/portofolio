import { Award, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const SOCIAL_BUTTONS = [
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: PERSONAL_INFO.leetcode,
    icon: Code2,
    hoverBg: 'hover:bg-[#FFA116] hover:border-[#FFA116] hover:text-navy',
    external: true,
  },
  {
    id: 'credly',
    label: 'Credly',
    href: PERSONAL_INFO.credly,
    icon: Award,
    hoverBg: 'hover:bg-[#FF6B00] hover:border-[#FF6B00] hover:text-white',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: PERSONAL_INFO.github,
    icon: Github,
    hoverBg: 'hover:bg-cream hover:border-cream hover:text-navy',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: PERSONAL_INFO.linkedin,
    icon: Linkedin,
    hoverBg: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: PERSONAL_INFO.emailHref,
    icon: Mail,
    hoverBg: 'hover:bg-orangebrand hover:border-orangebrand hover:text-white',
    external: false,
  },
];

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="shrink-0 relative z-20 w-full bg-navy text-cream border-t border-cream/10">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-2.5 sm:py-0 sm:h-14 flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Brand & Copyright */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-xs sm:text-sm font-semibold text-cream hover:text-orangebrand transition-colors shrink-0"
          >
            {PERSONAL_INFO.name}
          </button>
          <span className="hidden md:inline text-cream/25">|</span>
          <span className="hidden md:inline text-[11px] font-mono text-cream/60 truncate">
            © {year} All rights reserved
          </span>
        </div>

        {/* Right: 5 Styled Social Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
          {SOCIAL_BUTTONS.map((btn) => {
            const Icon = btn.icon;
            return (
              <a
                key={btn.id}
                href={btn.href}
                target={btn.external ? '_blank' : undefined}
                rel={btn.external ? 'noopener noreferrer' : undefined}
                aria-label={btn.label}
                title={btn.label}
                className={`group inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-cream/18 bg-cream/[0.06] text-cream/90 text-[11px] font-medium transition-all duration-200 hover:-translate-y-0.5 shrink-0 ${btn.hoverBg}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{btn.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
