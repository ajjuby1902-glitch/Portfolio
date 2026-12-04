import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-[54px] md:py-[75px] scroll-mt-16">
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="border border-[#5C8AB8]/40 bg-[linear-gradient(120deg,#132235,#0B1420)] rounded-[24px] p-7 sm:p-[38px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-[25px]">
          <div>
            <div className="text-[#8BB8E8] text-[12px] tracking-[2.4px] font-bold">
              Have an opportunity?
            </div>
            <h2
              className="text-[clamp(26px,4vw,42px)] font-extrabold mt-2 mb-2.5 tracking-[-1px] text-white"
              style={{ textWrap: 'balance' }}
            >
              Let’s make the next campaign count.
            </h2>
            <p className="text-[#A8B7CC] text-[15px] m-0 max-w-[540px] leading-relaxed">
              Connect with me for Salesforce Marketing Cloud architecture, lifecycle email automation, AMPscript engineering, and senior email marketing leadership.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#CFE0F5]">
              <span>{PROFILE.email}</span>
              <span aria-hidden="true" className="text-[#5C8AB8]">
                ·
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-[13px] font-bold text-white bg-[linear-gradient(110deg,#36506B,#5C8AB8)] transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(54,80,107,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1420]"
            >
              Connect on LinkedIn ↗
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-[13px] font-bold text-[#CFE0F5] bg-[#16263A] border border-[#5C8AB8]/40 hover:border-[#8BB8E8] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8]"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center px-4 py-3 rounded-lg text-[13px] font-semibold text-[#8BB8E8] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8]"
            >
              Email Directly
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
