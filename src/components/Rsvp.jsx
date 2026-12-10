import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Heart, MapPin, Send, Sparkles } from "lucide-react";
import { submitBlessing } from "@/utils/storage";

const TEAMS = [
  { id: "bride", label: "Team Bride" },
  { id: "groom", label: "Team Groom" },
];

const chip =
  "rounded-full border px-4 py-2 text-sm transition-all duration-300 select-none";

export default function Rsvp({ c = {} }) {
  const [form, setForm] = useState({ name: "", phone: "", note: "" });
  const [team, setTeam] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (ev) => {
    ev.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please add your name and phone number");
      return;
    }
    setSending(true);
    try {
      await submitBlessing({ ...form, events: [], team });
      toast.success("Your wishes are on their way! See you soon.");
      setForm({ name: "", phone: "", note: "" });
      setTeam("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-gold/40 bg-white/80 px-4 py-3 font-sans text-maroon placeholder:text-maroon/35 focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all";

  return (
    <section className="relative bg-blush py-20 sm:py-28 px-6">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transform: `translate(${c.pos_rsvp_x || 0}px, ${c.pos_rsvp_y || 0}px)`,
          }}
          data-testid="rsvp-form-container"
        >
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-gold-deep font-semibold">
              {c.blessingsEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-maroon mt-3">
              {c.blessingsHeading}
            </h2>
            <p className="font-display italic text-maroon/85 text-base sm:text-lg leading-relaxed mt-5">
              {c.blessingsVerse}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <Heart size={14} className="text-gold-deep fill-gold/40" />
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
              <Heart size={14} className="text-gold-deep fill-gold/40" />
            </div>
          </div>

          <form onSubmit={submit} className="mt-10 space-y-6">
            <input
              data-testid="rsvp-name-input"
              className={inputCls}
              placeholder={c.namePlaceholder}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              data-testid="rsvp-phone-input"
              className={inputCls}
              placeholder={c.phonePlaceholder}
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-maroon/60 font-semibold mb-3">
                Team bride or team groom?
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TEAMS.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    data-testid={`rsvp-team-${t.id}`}
                    onClick={() => setTeam(t.id)}
                    className={`${chip} flex items-center justify-center gap-2 ${
                      team === t.id
                        ? "bg-gold text-maroon-deep border-gold font-semibold"
                        : "bg-white/70 text-maroon/70 border-gold/40 hover:border-gold"
                    }`}
                  >
                    <Sparkles size={13} />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              data-testid="rsvp-note-input"
              className={`${inputCls} min-h-[110px] resize-none`}
              placeholder={c.notePlaceholder}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />

            <motion.button
              type="submit"
              data-testid="rsvp-submit-button"
              disabled={sending}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full rounded-full bg-maroon py-4 font-display text-lg tracking-widest text-gold-soft shadow-[0_16px_40px_rgba(74,14,23,0.35)] disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {sending ? "Sending..." : c.submitLabel}
              <Send size={16} />
            </motion.button>
          </form>

          <div className="mt-8 pt-6 border-t border-gold/30 text-center">
            <p className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.25em] text-gold-deep font-semibold">
              <MapPin size={14} className="text-gold-deep shrink-0" />
              Venue
            </p>
            <p className="font-display italic text-maroon/85 text-base sm:text-lg leading-relaxed mt-2">
              Shree Nagpur Kachi Visa Oswal Samaj Lakadganj, Nagpur
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
