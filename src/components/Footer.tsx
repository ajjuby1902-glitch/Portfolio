import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="w-[min(1160px,92%)] mx-auto py-7 border-t border-white/12 text-[#8390A3] text-[12px] flex justify-between gap-4 flex-wrap">
      <span>
        © 2026 {PROFILE.name} · {PROFILE.title}
      </span>
      <span>{PROFILE.location} · Salesforce Marketing Cloud Portfolio</span>
    </footer>
  );
}
