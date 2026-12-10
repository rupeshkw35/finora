import type { HeadingData, LinkData } from "@/data/type";
import Link from "next/link";
import {
  buttonBase,
  buttonPrimary,
  buttonSecondary,
  editorial,
  eyebrow,
  heading,
} from "./styles";

export function Heading({
  data,
  align = "center",
  as: Tag = "h2",
}: {
  data: HeadingData;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div
      data-heading
      data-align={align}
      className={`mb-12 max-[540px]:mb-[34px] ${align === "center" ? "text-center" : ""}`}
    >
      <p
        data-eyebrow
        className={`${eyebrow} ${align === "center" ? "justify-center" : ""}`}
      >
        {align === "left" && <span className="h-px w-[22px] bg-current" />}
        {data.eyebrow}
      </p>
      <Tag
        className={`${heading} max-w-[880px] text-balance ${align === "center" ? "mx-auto" : ""}`}
      >
        {data.title}{" "}
        <span data-accent className={editorial}>
          {data.highlight}
        </span>
      </Tag>
      {data.description && (
        <p
          data-description
          className={`mt-[21px] max-w-[630px] text-base leading-[1.85] text-muted max-[540px]:text-[15px] ${align === "center" ? "mx-auto" : ""}`}
        >
          {data.description}
        </p>
      )}
    </div>
  );
}
export function ButtonLink({
  data,
  secondary = false,
  tone = "light",
}: {
  data: LinkData;
  secondary?: boolean;
  tone?: "light" | "dark";
}) {
  const colors = secondary
    ? tone === "dark"
      ? "border-[#6a7d95] bg-transparent text-[#edf4ff] hover:border-[#b5c8e3] hover:bg-white/[0.043]"
      : buttonSecondary
    : buttonPrimary;
  return (
    <Link className={`${buttonBase} ${colors}`} href={data.href}>
      {data.label}
    </Link>
  );
}
