import { motion } from "framer-motion";
import { Heart, Instagram, Facebook } from "lucide-react";

const splitHashtag = (tag) => {
  const m = tag.match(/^#[A-Z][a-z]+/);
  const head = m ? m[0] : tag;
  const rest = tag.slice(head.length);
  if (!rest) return [tag];
  const restTokens = rest.match(/[A-Z][a-z]+|[a-z]+/g) || [rest];
  return [head, restTokens.join("")];
};

export default function Footer({ c = {} }) {
  const hashtagLines = splitHashtag(c.hashtag || "");

  return (
    <footer className="relative bg-maroon-deep py-20 px-6 text-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, #D4AF37 0, transparent 50%)",
        }}
      />
      <div
        className="relative mx-auto max-w-md"
        style={{
          transform: `translate(${c.pos_hashtag_x || 0}px, ${c.pos_hashtag_y || 0}px)`,
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          data-testid="hashtag"
          className="gold-shimmer font-script text-5xl sm:text-6xl leading-tight break-words"
        >
          {hashtagLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </motion.p>
        <p className="font-display italic text-cream/60 mt-4 text-sm">
          Share your photos with our hashtag
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="#"
            aria-label="Instagram"
            data-testid="footer-instagram-link"
            className="rounded-full border border-gold/40 p-3 text-gold-soft hover:bg-gold/10 transition-colors"
          >
            <Instagram size={18} />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            data-testid="footer-facebook-link"
            className="rounded-full border border-gold/40 p-3 text-gold-soft hover:bg-gold/10 transition-colors"
          >
            <Facebook size={18} />
          </a>
        </div>

        <div className="mt-12 border-t border-gold/20 pt-6">
          <p className="flex items-center justify-center gap-2 text-cream/50 text-sm">
            Crafted with{" "}
            <Heart size={13} className="fill-marigold text-marigold" /> by
            <span className="font-display tracking-wide text-gold-soft">
              {c.footerCredit}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
