import Link from "next/link";
import {
  buttonBase,
  buttonPrimary,
  container,
  eyebrow,
} from "@/components/ui/styles";
export default function NotFound() {
  return (
    <section
      className={`${container} py-[110px] text-center max-[540px]:py-[75px]`}
    >
      <p className={`${eyebrow} justify-center`}>A Small Detour</p>
      <span className="block font-editorial text-[140px] leading-none text-[#bcd0ed] max-[540px]:text-[110px]">
        404
      </span>
      <h1 className="mt-[30px] mb-[22px] text-[40px] leading-[1.13] font-semibold tracking-[-0.045em] max-[540px]:text-[32px]">
        Let’s Get You Back on Track.
      </h1>
      <p className="mb-[30px] text-muted max-[540px]:text-sm">
        The page you’re looking for may have moved. There’s plenty more to
        explore.
      </p>
      <Link href="/" className={`${buttonBase} ${buttonPrimary}`}>
        Back to Home
      </Link>
    </section>
  );
}
