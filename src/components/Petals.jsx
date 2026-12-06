const PETALS = [
  { left: "6%", delay: "0s", duration: "11s", scale: 1 },
  { left: "18%", delay: "3s", duration: "14s", scale: 0.7 },
  { left: "30%", delay: "6s", duration: "12s", scale: 1.2 },
  { left: "42%", delay: "1.5s", duration: "15s", scale: 0.8 },
  { left: "54%", delay: "8s", duration: "13s", scale: 1 },
  { left: "66%", delay: "4.5s", duration: "16s", scale: 0.65 },
  { left: "76%", delay: "2s", duration: "12s", scale: 1.15 },
  { left: "88%", delay: "7s", duration: "14s", scale: 0.85 },
];

export default function Petals() {
  return (
    <div
      className="fixed inset-0 z-20 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: `scale(${p.scale})`,
          }}
        />
      ))}
    </div>
  );
}
