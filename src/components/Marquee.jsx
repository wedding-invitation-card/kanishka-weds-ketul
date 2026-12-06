import { Heart } from "lucide-react";

export default function Marquee({ c = {} }) {
  const items = [
    `${c.coupleFirst || ""} weds ${c.coupleSecond || ""}`.trim(),
    c.heroDate || "",
    c.hashtag || "",
    "Save the Date",
  ].filter(Boolean);

  const Row = () => (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display italic text-lg sm:text-xl text-gold-soft/90 px-6 whitespace-nowrap">
            {item}
          </span>
          <Heart size={11} className="text-gold/70 fill-gold/40" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      data-testid="editorial-marquee"
      className="relative border-y border-gold/25 bg-maroon/90 py-4 overflow-hidden"
    >
      <div className="flex w-max animate-marquee">
        <Row />
        <Row />
      </div>
    </div>
  );
}
