"use client";

import { focus } from "./styles";

/** Scrolls smoothly to the top of the page, respecting reduced-motion preferences. */
export function BackToTop() {
  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className={`absolute right-0 flex size-[35px] items-center justify-center rounded-full border border-white/15 text-[17px] text-[#9fbbdf] transition-colors duration-200 hover:border-[#8baad5] max-[540px]:top-[26px] ${focus}`}
    >
      ↑
    </button>
  );
}
