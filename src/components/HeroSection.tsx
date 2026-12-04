import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const prefersReduced = useReducedMotion();

  const leftAnim = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
      };

  const rightAnim = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section className="min-h-auto md:min-h-[86vh] grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] items-center gap-10 pt-[48px] pb-16 md:pt-[64px] md:pb-[76px]">
      {/* Left Typographic Hero Column */}
      <motion.div {...leftAnim} className="order-2 md:order-1">
        <div className="text-[#8BB8E8] text-[12px] tracking-[2.4px] font-bold">
          {PROFILE.kicker}
        </div>

        <h1 className="text-[clamp(52px,8vw,94px)] font-extrabold leading-[0.96] tracking-[-2.6px] md:tracking-[-4px] mt-[18px] mb-5 text-white">
          {PROFILE.firstName}
          <br />
          <em className="not-italic text-[#8BB8E8]">{PROFILE.lastName}.</em>
        </h1>

        <p className="text-[clamp(17px,2vw,22px)] leading-[1.55] text-[#C4CEDD] max-w-[610px] mb-4">
          {PROFILE.headlineLead}
        </p>

        <p className="text-[14px] text-[#9AA6B8] leading-[1.7] max-w-[600px]">
          {PROFILE.headlineSub}
        </p>

        {/* Action Buttons — Colored from Arjun's Slate-Blue Blazer & Ice-Blue Shirt */}
        <div className="flex flex-wrap items-center gap-3 mt-7">
          <a
            href="#experience"
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-[13px] font-bold text-white bg-[linear-gradient(110deg,#36506B,#5C8AB8)] transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(54,80,107,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080C14]"
          >
            Explore my journey ↗
          </a>

          <a
            href="#work"
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-[13px] font-bold text-[#CFE0F5] bg-[#121D2D] border border-[#5C8AB8]/40 transition-colors duration-150 hover:border-[#8BB8E8] hover:bg-[#19283D] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080C14]"
          >
            View capabilities
          </a>

          <a
            href={PROFILE.resumeUrl}
            download="Arjun_Yadav_SFMC_Resume.pdf"
            className="inline-flex items-center justify-center px-4 py-3 text-[13px] font-semibold text-[#8BB8E8] hover:text-[#CFE0F5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8] rounded-lg"
          >
            Download CV ↓
          </a>
        </div>
      </motion.div>

      {/* Right Portrait Column with Rotated Slate-Blue Frame & Role Card */}
      <motion.div {...rightAnim} className="order-1 md:order-2 w-full">
        <div className="relative max-w-[330px] md:max-w-[430px] mx-auto">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[5%] -right-[6%] bottom-[2%] -left-[6%] border border-[#5C8AB8]/45 rounded-[28px] rotate-[4deg]"
          />

          {imgError ? (
            <div className="relative aspect-[4/5] w-full rounded-[24px] bg-[linear-gradient(145deg,#18263A,#0C111A)] border border-white/12 flex flex-col items-center justify-center shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
              <span className="text-5xl font-extrabold tracking-tight text-[#8BB8E8]">AY</span>
              <span className="mt-2 text-xs text-[#9AA6B8]">{PROFILE.name}</span>
            </div>
          ) : (
            <img
              src={PROFILE.photoUrl}
              alt={`${PROFILE.name} — ${PROFILE.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="relative w-full aspect-[4/5] block rounded-[24px] object-cover object-top border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            />
          )}

          <div className="absolute bottom-5 -left-2 sm:-left-[22px] bg-[#101C2B]/95 backdrop-blur-sm border border-[#5C8AB8]/40 rounded-[14px] px-4 py-3.5 shadow-[0_12px_35px_rgba(0,0,0,0.5)]">
            <b className="block text-[14px] font-bold text-[#F4F7FC]">
              {PROFILE.currentRoleBadgeTitle}
            </b>
            <small className="text-[12px] text-[#CFE0F5] tabular-nums">
              {PROFILE.currentRoleBadgeSub}
            </small>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
