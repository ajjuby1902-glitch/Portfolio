import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BlueprintItem, CAPABILITY_CARDS } from '../data/portfolioData';
import BlueprintModal from './BlueprintModal';

export default function BlueprintSection() {
  const prefersReduced = useReducedMotion();
  const [selectedBlueprint, setSelectedBlueprint] = useState<BlueprintItem | null>(null);

  return (
    <section id="work" className="py-[54px] md:py-[75px] scroll-mt-16">
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-8">
          <div className="text-[#8BB8E8] text-[12px] tracking-[2.4px] font-bold">
            Capabilities &amp; selected work
          </div>
          <h2
            className="text-[clamp(30px,4vw,48px)] font-extrabold tracking-[-1.5px] my-3 text-white"
            style={{ textWrap: 'balance' }}
          >
            What I bring to the table.
          </h2>
          <p className="text-[14px] text-[#9AA6B8] leading-[1.7] max-w-[600px]">
            Select any capability area below to inspect interactive AMPscript personalization, Journey Builder architecture, SQL queries, and mobile messaging templates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[15px]">
          {CAPABILITY_CARDS.map((card) => (
            <article
              key={card.id}
              className="border border-white/12 bg-[linear-gradient(145deg,#111B2B,#0B111A)] rounded-[18px] p-[25px] flex flex-col justify-between transition-[transform,border-color] duration-200 hover:-translate-y-[3px] hover:border-[#5C8AB8]"
            >
              <div>
                <div className="text-[11px] text-[#8BB8E8] tracking-[1.6px] font-semibold tabular-nums">
                  {card.label}
                </div>
                <h3 className="text-[21px] font-bold text-white my-3">{card.title}</h3>
                <p className="text-[14px] text-[#9AA6B8] leading-[1.65] m-0">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] text-[#7E8FA6]">
                  {card.tools.slice(0, 3).join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedBlueprint(card)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] font-semibold text-white bg-[#36506B] hover:bg-[#4B749F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8]"
                >
                  <span>Inspect Blueprint</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </motion.div>

      <BlueprintModal
        blueprint={selectedBlueprint}
        onClose={() => setSelectedBlueprint(null)}
      />
    </section>
  );
}
