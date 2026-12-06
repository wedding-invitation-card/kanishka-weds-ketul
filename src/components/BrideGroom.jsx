import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { assetUrl, getCouplePhoto } from "@/utils/storage";

const ARCH = assetUrl("assets/images/floral_peacock_arch.png");
const BACKDROP = assetUrl("assets/images/lotus_backdrop.jpeg");
const DEFAULT_COUPLE_PHOTO = assetUrl("assets/images/couple_photo.jpg");

export default function BrideGroom({ c = {} }) {
  const [photoSrc, setPhotoSrc] = useState("");

  useEffect(() => {
    setPhotoSrc(getCouplePhoto());
  }, []);

  const activePhoto = photoSrc || DEFAULT_COUPLE_PHOTO;

  return (
    <section
      data-testid="bride-groom-section"
      className="relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <img src={BACKDROP} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-maroon-deep/75 backdrop-blur-[2px]" />
      </div>

      <div className="relative px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-md text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.35em] text-gold-soft font-semibold"
          >
            {c.meetEyebrow}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transform: `translate(${c.pos_meet_x || 0}px, ${c.pos_meet_y || 0}px)`,
            }}
            className="relative mt-10 rounded-2xl bg-cream/95 shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-gold/40 overflow-hidden"
          >
            <div className="relative">
              <motion.div
                data-testid="couple-photo"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 1,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-[17%] top-[21%] bottom-[11%] z-0 overflow-hidden"
              >
                <img
                  src={activePhoto}
                  alt="Kanishka and Ketul"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </motion.div>
              <img
                src={ARCH}
                alt="Floral arch"
                className="relative z-10 w-full h-auto block pointer-events-none"
              />
            </div>

            <div className="relative z-10 px-8 pb-10 pt-2">
              <p className="font-display italic text-maroon/80 text-base leading-relaxed">
                {c.meetVerse}
              </p>

              <div className="mt-8 grid gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep font-semibold">
                    The Bride
                  </p>
                  <p className="font-script text-5xl text-maroon mt-1">
                    {c.coupleFirst}
                  </p>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="h-px w-12 bg-gold/60" />
                  <span className="h-2 w-2 rotate-45 bg-gold" />
                  <span className="h-px w-12 bg-gold/60" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep font-semibold">
                    The Groom
                  </p>
                  <p className="font-script text-5xl text-maroon mt-1">
                    {c.coupleSecond}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
