import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";

/*
const TARGET = new Date(2027, 0, 19, 0, 0, 0).getTime();

const calc = () => {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
};
*/

const HEART_PATH =
  "M12 21.35C6.4 17.2 3 13.4 3 9.7 3 6.8 5.3 4.5 8.1 4.5c1.6 0 3 .8 3.9 2 .9-1.2 2.3-2 3.9-2 2.8 0 5.1 2.3 5.1 5.2 0 3.7-3.4 7.5-9 11.65z";

const HeartTile = ({ value, label, delay, open, onOpen }) => (
  <motion.button
    type="button"
    onClick={onOpen}
    data-testid={`date-heart-${label.toLowerCase()}`}
    aria-label={
      open ? `${label} ${value}` : `Tap to reveal the ${label.toLowerCase()}`
    }
    initial={{ opacity: 0, scale: 0.4 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ type: "spring", stiffness: 180, damping: 14, delay }}
    whileHover={{ scale: 1.08, rotate: -3 }}
    whileTap={{ scale: 0.9 }}
    className="relative flex flex-col items-center cursor-pointer"
  >
    <div className="relative h-28 w-28 sm:h-32 sm:w-32 drop-shadow-[0_14px_30px_rgba(74,14,23,0.35)]">
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <defs>
          <linearGradient id={`hg-${label}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={open ? "#FCE4EC" : "#F7E8CF"} />
            <stop offset="100%" stopColor={open ? "#E9A9B6" : "#D9B277"} />
          </linearGradient>
        </defs>
        <path
          d={HEART_PATH}
          fill={`url(#hg-${label})`}
          stroke="#C5A059"
          strokeWidth="0.5"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-1">
        {open ? (
          <motion.div
            key="revealed"
            initial={{ scale: 0.3, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 15 }}
          >
            <span className="font-display text-2xl sm:text-3xl font-semibold text-maroon leading-none">
              {value}
            </span>
            <span className="block text-[9px] uppercase tracking-[0.22em] text-gold-deep font-semibold mt-0.5">
              {label}
            </span>
          </motion.div>
        ) : (
          <motion.span
            key="hidden"
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ repeat: Infinity, duration: 2, delay }}
            className="font-display text-4xl text-gold-deep font-semibold"
          >
            ?
          </motion.span>
        )}
      </div>
    </div>
  </motion.button>
);

export default function DateRemember({ c = {} }) {
  // const [t, setT] = useState(calc());
  const [revealed, setRevealed] = useState({});

  /*
  useEffect(() => {
    const i = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(i);
  }, []);

  const units = [
    { v: t.days, l: "Days" },
    { v: t.hours, l: "Hours" },
    { v: t.mins, l: "Minutes" },
    { v: t.secs, l: "Seconds" },
  ];
  */

  const openHeart = (k) => setRevealed((r) => ({ ...r, [k]: true }));

  return (
    <section className="relative bg-maroon-deep py-20 sm:py-28 px-6 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 30%, #D4AF37 0, transparent 40%), radial-gradient(circle at 75% 70%, #E65100 0, transparent 45%)",
        }}
      />
      <div className="relative mx-auto max-w-md text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-xs uppercase tracking-[0.35em] text-gold-soft font-semibold"
        >
          {c.dateEyebrow}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          data-testid="date-reveal-hint"
          className="font-display italic text-cream/60 text-sm mt-4"
        >
          {c.dateHint}
        </motion.p>

        <div
          data-testid="date-remember-tiles"
          className="mt-10 flex items-start justify-center gap-2 sm:gap-4"
        >
          <HeartTile
            value={c.dateDay}
            label="Day"
            delay={0}
            open={!!revealed.day}
            onOpen={() => openHeart("day")}
          />
          <HeartTile
            value={c.dateMonth}
            label="Month"
            delay={0.15}
            open={!!revealed.month}
            onOpen={() => openHeart("month")}
          />
          <HeartTile
            value={c.dateYear}
            label="Year"
            delay={0.3}
            open={!!revealed.year}
            onOpen={() => openHeart("year")}
          />
        </div>

        {/* Countdown Timer (Commented out)
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14"
          data-testid="countdown-timer"
        >
          <p className="font-display italic text-cream/80 text-lg">
            {c.countdownLabel}
          </p>
          <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-3 max-w-sm mx-auto">
            {units.map((u) => (
              <div
                key={u.l}
                className="rounded-xl border border-gold/30 bg-maroon/60 backdrop-blur px-1 py-4"
              >
                <p className="font-display text-2xl sm:text-3xl font-semibold text-gold-soft tabular-nums">
                  {String(u.v).padStart(2, "0")}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-cream/50 mt-1">
                  {u.l}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
        */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-12 pt-6 border-t border-gold/30 text-center"
        >
          <p className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.25em] text-gold-soft font-semibold">
            <Clock size={14} className="text-gold-soft shrink-0" />
            Time
          </p>
          <p className="font-display italic text-cream/85 text-base sm:text-lg leading-relaxed mt-2">
            12:45 PM
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 pt-6 border-t border-gold/30 text-center"
        >
          <p className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.25em] text-gold-soft font-semibold">
            <MapPin size={14} className="text-gold-soft shrink-0" />
            Venue
          </p>
          <p className="font-display italic text-cream/85 text-base sm:text-lg leading-relaxed mt-2">
            Shree Nagpur Kachi Visa Oswal Samaj Lakadganj, Nagpur
          </p>
        </motion.div>
      </div>
    </section>
  );
}
