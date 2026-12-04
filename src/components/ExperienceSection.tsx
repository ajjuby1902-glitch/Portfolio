import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolioData';

export default function ExperienceSection() {
  const prefersReduced = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'greenstaff-medical': true,
    'cgm-aria': true,
  });

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-[54px] md:py-[75px] scroll-mt-16">
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-8">
          <div className="text-[#8BB8E8] text-[12px] tracking-[2.4px] font-bold">
            Career timeline
          </div>
          <h2
            className="text-[clamp(30px,4vw,48px)] font-extrabold tracking-[-1.5px] my-3 text-white"
            style={{ textWrap: 'balance' }}
          >
            Experience, in chapters.
          </h2>
          <p className="text-[14px] text-[#9AA6B8] leading-[1.7] max-w-[600px]">
            A progression from mobile studio notifications and email QA to senior Salesforce Marketing Cloud engineering and US healthcare email operations.
          </p>
        </div>

        {/* Vertical Timeline matching reference layout with slate-blue line and glowing nodes */}
        <div className="relative ml-2.5 border-l border-[#2B435D] pl-7 grid gap-[18px]">
          {EXPERIENCES.map((exp) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            return (
              <article
                key={exp.id}
                className="relative border border-white/12 bg-[#0F1726]/90 rounded-[17px] px-[25px] py-[23px] transition-colors duration-200 hover:border-[#5C8AB8]/60"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] top-[29px] w-3 h-3 rounded-full bg-[#5C8AB8] shadow-[0_0_16px_rgba(139,184,232,0.75)]"
                />

                <div className="flex justify-between items-start gap-3 flex-wrap">
                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1A2B40] border border-[#5C8AB8]/35 text-[11px] font-extrabold text-[#CFE0F5] tracking-wider shrink-0">
                        {exp.shortMark}
                      </span>
                      <h3 className="m-0 text-[20px] font-bold text-white leading-snug">
                        {exp.company}
                      </h3>
                    </div>
                    <div className="text-[14px] text-[#D4DCEA] font-semibold mt-1">{exp.role}</div>
                  </div>

                  <div className="text-right">
                    <div className="text-[#8BB8E8] text-[13px] font-medium tabular-nums shrink-0">
                      {exp.period}
                    </div>
                    <div className="text-[#7E8FA6] text-[12px] mt-0.5">{exp.location}</div>
                  </div>
                </div>

                <p className="text-[#9AA6B8] leading-[1.65] text-[14px] mt-3.5 mb-0">
                  {exp.summary}
                </p>

                {isExpanded && (
                  <ul className="mt-4 space-y-2 text-[13.5px] text-[#C4CEDD] leading-relaxed border-t border-white/8 pt-4">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-xs bg-[#4B939A] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3.5 border-t border-white/8">
                  <div className="text-[12px] text-[#A8B8CE] leading-relaxed">
                    {exp.tags.map((tag, idx) => (
                      <span key={tag}>
                        {tag}
                        {idx < exp.tags.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-[#5C8AB8]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleDetails(exp.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-[#CFE0F5] bg-[#172538] hover:bg-[#243954] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8]"
                  >
                    <span>{isExpanded ? 'Less' : 'Key Contributions'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}

          {/* Education Chapter */}
          <article className="relative border border-white/12 bg-[#0C1320]/90 rounded-[17px] px-[25px] py-[21px]">
            <span
              aria-hidden="true"
              className="absolute -left-[35px] top-[27px] w-3 h-3 rounded-full bg-[#4B939A] shadow-[0_0_14px_rgba(75,147,154,0.6)]"
            />
            <div className="flex justify-between items-start gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#16272B] border border-[#4B939A]/40 text-[#8FD0D6] shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="m-0 text-[18px] font-bold text-white leading-snug">
                    {EDUCATION.institution}
                  </h3>
                  <div className="text-[13.5px] text-[#B8C6D9] mt-0.5">{EDUCATION.degree}</div>
                </div>
              </div>
              <div className="text-[#8BB8E8] text-[13px] font-medium tabular-nums shrink-0">
                {EDUCATION.period}
              </div>
            </div>
          </article>
        </div>
      </motion.div>
    </section>
  );
}
