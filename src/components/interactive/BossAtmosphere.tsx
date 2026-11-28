"use client";

const EMBERS = [
  { left: "7%", size: 4, delay: "0s", duration: "9s", color: "#ECB365" },
  { left: "18%", size: 3, delay: "2.1s", duration: "11s", color: "#0B5D7E" },
  { left: "31%", size: 5, delay: "4.2s", duration: "10s", color: "#ECB365" },
  { left: "44%", size: 3, delay: "1.3s", duration: "12s", color: "#F3EFE6" },
  { left: "58%", size: 4, delay: "3.4s", duration: "8.5s", color: "#ECB365" },
  { left: "71%", size: 3, delay: "0.7s", duration: "11.5s", color: "#0B5D7E" },
  { left: "83%", size: 5, delay: "2.9s", duration: "9.5s", color: "#ECB365" },
  { left: "92%", size: 3, delay: "5.1s", duration: "10.5s", color: "#F3EFE6" },
];

export function BossAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      {/* Subtle boss-arena abyssal edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 56%, rgba(2, 14, 26, 0.56) 100%)",
        }}
      />

      {/* Rising geometric twilight embers */}
      {EMBERS.map((ember, idx) => (
        <span
          key={idx}
          className="boss-ember absolute bottom-[-16px] block rotate-45"
          style={{
            left: ember.left,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: ember.color,
            animationDelay: ember.delay,
            animationDuration: ember.duration,
          }}
        />
      ))}
    </div>
  );
}
