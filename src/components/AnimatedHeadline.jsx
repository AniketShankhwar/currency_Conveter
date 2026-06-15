import React from "react";

function AnimatedHeadline({
  word1 = "Currency",
  word2 = "Converter.",
}) {
  return (
    <>
      <style>{`
        @keyframes pixelHeadlineShimmer {
          0% { background-position: 200% center; }
          100% { background-position: 0% center; }
        }

        .tahoe-glass-text {
          color: transparent;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 1) 0%,
            rgba(255, 255, 255, 0.4) 25%,
            rgba(255, 255, 255, 0.1) 45%,
            rgba(255, 255, 255, 0.9) 55%,
            rgba(255, 255, 255, 0.2) 75%,
            rgba(255, 255, 255, 1) 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.3);
          filter: drop-shadow(0 15px 35px rgba(0, 0, 0, 0.4))
                  drop-shadow(0 5px 10px rgba(0, 0, 0, 0.2));
          animation: pixelHeadlineShimmer 8s linear infinite;
        }
      `}</style>

      <h1 className="tahoe-glass-text flex flex-row items-center justify-center gap-1.5 sm:gap-4 lg:gap-6 px-1 w-full flex-wrap text-[2.8rem] xs:text-[3.2rem] sm:text-6xl md:text-8xl lg:text-9xl leading-none">
        <span className="font-serif italic font-medium">{word1}</span>
        <span className="font-sans font-extrabold tracking-tighter">{word2}</span>
      </h1>
    </>
  );
}

export default AnimatedHeadline;