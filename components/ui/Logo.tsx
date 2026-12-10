import Link from "next/link";
import { site } from "@/data";
import { focus } from "./styles";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={`inline-flex items-center gap-2.5 leading-none font-[750] tracking-[-0.06em] ${focus} ${light ? "text-[38px] text-white max-[540px]:text-4xl" : "text-[31px] text-ink max-[540px]:gap-2 max-[540px]:text-[28px]"}`}
    >
      <svg
        className={
          light
            ? "size-[43px] max-[540px]:size-[39px]"
            : "size-[38px] max-[540px]:size-8"
        }
        viewBox="0 0 46 44"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 38 12 12c1-3 3-5 7-5h13l-5 10H18l-2 6h12l-4 9H12l-2 6H2Z"
          fill="#0878ff"
        />
        <path
          d="m20 18 4-10h11l4-7h7L35 24c-2 4-5 6-10 6H14l4-10h8l1-2h-7Z"
          fill="#26bdff"
        />
        <path d="m2 38 10-6h12l-4 6H2Z" fill="#0053dc" />
      </svg>
      <span>{site.name}</span>
    </Link>
  );
}
