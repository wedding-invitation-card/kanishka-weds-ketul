import { motion } from "framer-motion";

import { assetUrl } from "@/utils/storage";

const GANESHA = assetUrl("assets/images/ganesha_emblem.jpeg");
const PANEL = assetUrl("assets/images/floral_frame.jpeg");

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function InvitationVerse({ c = {} }) {
  return (
    <section
      data-testid="invitation-verse-section"
      className="relative bg-blush py-20 sm:py-28 px-6"
    >
      <div className="mx-auto max-w-md text-center">
        <Reveal>
          <div className="relative mx-auto h-24 w-24">
            <div className="absolute inset-0 rounded-full bg-gold/30 blur-xl animate-glow-pulse" />
            <img
              src={GANESHA}
              alt="Ganesha"
              className="relative h-24 w-24 rounded-full object-cover ring-2 ring-gold/60 shadow-[0_10px_40px_rgba(74,14,23,0.25)] animate-float-soft"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-8 overflow-hidden rounded-3xl shadow-[0_30px_80px_rgba(74,14,23,0.22)] ring-1 ring-gold/50">
            <img
              src={PANEL}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-x-4 top-[20%] bottom-[16%] rounded-[3rem] bg-[#FBF3E4]/75"
              style={{ filter: "blur(22px)" }}
            />
            <div
              className="relative px-7 py-16 sm:px-12 sm:py-20"
              style={{
                transform: `translate(${c.pos_verse_x || 0}px, ${c.pos_verse_y || 0}px)`,
              }}
            >
              <p className="font-mantra text-[#4A0E17] text-base sm:text-lg leading-relaxed whitespace-pre-line drop-shadow-[0_1px_2px_rgba(251,243,228,0.9)]">
                {c.mantra}
              </p>

              <p className="font-display italic text-[#4A0E17] text-base sm:text-lg leading-relaxed mt-8 drop-shadow-[0_1px_2px_rgba(251,243,228,0.9)]">
                {c.verse}
              </p>

              <h2 className="font-script text-6xl sm:text-7xl text-[#5C1220] mt-8 leading-none drop-shadow-[0_1px_10px_rgba(251,243,228,0.95)]">
                {c.coupleFirst}
              </h2>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8A6420] font-semibold mt-4 drop-shadow-[0_1px_2px_rgba(251,243,228,0.9)]">
                {c.brideLabel}
              </p>
              <p className="font-display text-xl sm:text-2xl text-[#4A0E17] mt-2 drop-shadow-[0_1px_2px_rgba(251,243,228,0.9)]">
                {c.brideParent}
              </p>

              <p className="font-script text-4xl text-[#8A6420] my-5">&amp;</p>

              <h2 className="font-script text-6xl sm:text-7xl text-[#5C1220] leading-none drop-shadow-[0_1px_10px_rgba(251,243,228,0.95)]">
                {c.coupleSecond}
              </h2>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8A6420] font-semibold mt-4 drop-shadow-[0_1px_2px_rgba(251,243,228,0.9)]">
                {c.groomLabel}
              </p>
              <p className="font-display text-xl sm:text-2xl text-[#4A0E17] mt-2 drop-shadow-[0_1px_2px_rgba(251,243,228,0.9)]">
                {c.groomParent}
              </p>

              <div className="mt-10 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
                <span className="h-2 w-2 rotate-45 bg-gold" />
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
