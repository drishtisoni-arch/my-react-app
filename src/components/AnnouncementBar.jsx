import { useState } from "react";

const ANNOUNCEMENTS = [
  "COMPLIMENTARY STANDARD SHIPPING ON ORDERS OVER ₹10,000",
  "ENJOY 15% OFF YOUR FIRST RITUAL — CODE: CELESTE15",
  "COMPLIMENTARY DELUXE SAMPLE WITH EVERY ORDER OVER ₹5,999",
  "14-DAY HASSLE-FREE RETURNS ON UNOPENED RITUALS",
];

export default function AnnouncementBar() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      role="region"
      aria-label="Store announcements and offers"
      onClick={() => setIsPaused((prev) => !prev)}
      title="Tap or hover to pause"
      className="w-full max-w-full bg-[#262523] text-white text-[10px] sm:text-[10.5px] md:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] md:tracking-widest uppercase py-2 sm:py-2.5 overflow-hidden select-none cursor-pointer"
      style={{ paddingTop: "max(0.5rem, env(safe-area-inset-top))" }}
    >
      <style>{`
        @-webkit-keyframes celesteMarquee {
          0% {
            -webkit-transform: translate3d(0%, 0, 0);
            transform: translate3d(0%, 0, 0);
          }
          100% {
            -webkit-transform: translate3d(-50%, 0, 0);
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes celesteMarquee {
          0% {
            -webkit-transform: translate3d(0%, 0, 0);
            transform: translate3d(0%, 0, 0);
          }
          100% {
            -webkit-transform: translate3d(-50%, 0, 0);
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-celeste-marquee {
          display: flex;
          width: max-content;
          will-change: transform;
          -webkit-animation: celesteMarquee 24s linear infinite;
          animation: celesteMarquee 24s linear infinite;
        }
        @media (min-width: 640px) {
          .animate-celeste-marquee {
            -webkit-animation-duration: 30s;
            animation-duration: 30s;
          }
        }
        @media (min-width: 1024px) {
          .animate-celeste-marquee {
            -webkit-animation-duration: 36s;
            animation-duration: 36s;
          }
        }
        .animate-celeste-marquee:hover,
        .animate-celeste-marquee:active {
          -webkit-animation-play-state: paused;
          animation-play-state: paused;
        }
      `}</style>

      <div
        className="animate-celeste-marquee items-center"
        style={{
          WebkitAnimationPlayState: isPaused ? "paused" : undefined,
          animationPlayState: isPaused ? "paused" : undefined,
        }}
      >
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            aria-hidden={loopIndex === 1}
            className="flex items-center shrink-0"
          >
            {ANNOUNCEMENTS.map((item) => (
              <span
                key={`${loopIndex}-${item}`}
                className="inline-flex items-center whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="mx-5 sm:mx-7 md:mx-10 text-[#B8934A]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}