import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { assetUrl } from "@/utils/storage";

const HERO_IMG = assetUrl("assets/images/hero_temple_couple.jpeg");
const EASE = [0.22, 1, 0.36, 1];

const MaskedLine = ({ children, delay, className }) => (
  <div className="overflow-hidden">
    <motion.p
      initial={{ y: "110%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.p>
  </div>
);

export default function Hero({ c = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.22]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      data-testid="hero-temple-scene"
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Grand temple pathway with the couple"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#F5E9E9]/40 via-transparent to-maroon-deep/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent" />

      <motion.div
        style={{
          opacity: fade,
          x: c.pos_hero_x || 0,
          y: c.pos_hero_y || 0,
        }}
        className="relative z-10 flex h-full flex-col items-center justify-between py-14 text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.2 }}
          className="font-mantra text-gold-deep text-lg sm:text-xl tracking-wide drop-shadow-[0_1px_8px_rgba(255,248,240,0.7)]"
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.p>

        <div>
          <MaskedLine
            delay={0.5}
            className="font-script text-7xl sm:text-8xl md:text-9xl text-[#8E1B32] leading-none drop-shadow-[0_2px_18px_rgba(255,248,240,0.65)]"
          >
            {c.coupleFirst || "Kanishka"}
          </MaskedLine>
          <MaskedLine
            delay={0.9}
            className="font-display italic text-3xl sm:text-4xl text-[#B98A2F] my-1"
          >
            &amp;
          </MaskedLine>
          <MaskedLine
            delay={1.2}
            className="font-script text-7xl sm:text-8xl md:text-9xl text-[#8E1B32] leading-none drop-shadow-[0_2px_18px_rgba(255,248,240,0.65)]"
          >
            {c.coupleSecond || "Ketul"}
          </MaskedLine>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.8, ease: EASE }}
            className="mt-6 flex items-center justify-center gap-4"
          >
            <span className="h-px w-12 bg-[#B98A2F]/70" />
            <p className="font-display tracking-[0.35em] text-[#5C1220] text-sm sm:text-base font-semibold drop-shadow-[0_1px_8px_rgba(255,248,240,0.85)]">
              {c.heroDate || "19 · 01 · 2027"}
            </p>
            <span className="h-px w-12 bg-[#B98A2F]/70" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          className="flex flex-col items-center gap-1 text-[#B98A2F]"
          data-testid="hero-scroll-cue"
        >
          <p className="font-display italic text-sm drop-shadow-[0_1px_6px_rgba(255,248,240,0.8)]">
            scroll to unfold
          </p>
          <ChevronDown size={18} className="animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
}
