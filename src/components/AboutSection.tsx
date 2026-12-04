import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_CARDS } from '../data/portfolioData';

export default function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="py-[54px] md:py-[75px] scroll-mt-16">
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-8">
          <div className="text-[#8BB8E8] text-[12px] tracking-[2.4px] font-bold">
            A little about me
          </div>
          <h2
            className="text-[clamp(30px,4vw,48px)] font-extrabold tracking-[-1.5px] my-3 text-white"
            style={{ textWrap: 'balance' }}
          >
            Data meets personalization.
          </h2>
          <p className="text-[14px] text-[#9AA6B8] leading-[1.7] max-w-[620px]">
            My work sits at the intersection of lifecycle strategy, AMPscript engineering, SQL audience modeling, and deliverability discipline. I turn complex CRM requirements into personalized, compliant customer journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[15px]">
          {ABOUT_CARDS.map((card) => (
            <article
              key={card.num}
              className="bg-[linear-gradient(145deg,#111B2B,#0C111A)] border border-white/12 rounded-[18px] p-6 min-h-[180px] transition-[transform,border-color] duration-200 hover:-translate-y-[4px] hover:border-[#5C8AB8]"
            >
              <div className="text-[28px] text-[#8BB8E8] font-extrabold tabular-nums">
                {card.num}
              </div>
              <h3 className="mt-3 mb-2 text-[18px] font-bold text-white">{card.title}</h3>
              <p className="text-[14px] leading-[1.6] text-[#9AA6B8] m-0">{card.description}</p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
