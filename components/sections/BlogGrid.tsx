"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { BlogData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Arrow } from "@/components/ui/Icon";
import {
  buttonBase,
  buttonPrimary,
  container,
  focus,
  section,
  textLink,
} from "@/components/ui/styles";
export function BlogGrid({
  data,
  full = false,
}: {
  data: BlogData;
  full?: boolean;
}) {
  const [category, setCategory] = useState("All Insights");
  const [search, setSearch] = useState("");
  const items = full
    ? data.items.filter(
        (post) =>
          (category === "All Insights" || post.category === category) &&
          `${post.title} ${post.excerpt}`
            .toLowerCase()
            .includes(search.toLowerCase()),
      )
    : data.items.slice(0, 3);
  return (
    <section
      className={`${section} ${!full ? "pt-12 max-[1000px]:pt-10 max-[540px]:pt-8" : ""} border-t border-[#edf0f5]`}
    >
      <div className={container}>
        <Heading data={data} />
        {full && (
          <div className="mb-[34px] flex items-center justify-between gap-5 max-[800px]:flex-col max-[800px]:items-stretch max-[540px]:gap-[17px]">
            <div
              className="flex flex-wrap gap-[5px] rounded-[10px] border border-line bg-[#f9fbfe] p-[5px] max-[800px]:w-fit max-[540px]:w-full max-[540px]:gap-[3px] max-[540px]:p-1"
              aria-label="Filter articles"
            >
              {data.categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`rounded-md border px-3.5 py-2.5 text-xs max-[1000px]:px-2.5 max-[1000px]:text-[11px] max-[800px]:px-3.5 max-[800px]:text-xs max-[540px]:px-[9px] max-[540px]:py-2 max-[540px]:text-[10px] max-[360px]:px-[7px] ${focus} ${category === item ? "border-line bg-white text-brand shadow-[0_2px_4px_#10243c04]" : "border-transparent bg-transparent text-[#687b95]"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="relative flex items-center">
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                placeholder="Search insights…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-[235px] rounded-[9px] border border-line bg-white py-3.5 pr-10 pl-4 text-[13px] text-ink max-[1000px]:w-[205px] max-[800px]:w-full max-[540px]:text-base"
              />
              <svg
                className="absolute right-[15px] text-[#7a90ae]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 6 6" />
              </svg>
            </label>
          </div>
        )}
        <div
          className="grid grid-cols-3 gap-7 max-[1000px]:gap-5 max-[800px]:grid-cols-1 max-[800px]:gap-7"
          aria-live="polite"
        >
          {items.map((post, index) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-2xl border border-line bg-white transition-[box-shadow,transform] duration-250 hover:-translate-y-[5px] hover:shadow-[0_15px_35px_#10243c08] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <Link
                href={`/blog/${post.slug}`}
                aria-label={post.title}
                className="relative block h-[236px] overflow-hidden max-[1180px]:h-[210px] max-[1000px]:h-[190px] max-[800px]:h-[290px] max-[540px]:h-[230px]"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  loading={full && index < 3 ? "eager" : "lazy"}
                  sizes="(max-width: 760px) 90vw, 400px"
                  className="saturate-[0.65] transition-transform duration-600 group-hover:scale-[1.04] motion-reduce:transform-none"
                />
                <span className="absolute bottom-[18px] left-[18px] flex items-center gap-[5px] rounded-[5px] bg-white/[0.93] px-2.5 py-[5px] text-[10px] text-[#243b59] backdrop-blur-[10px]">
                  <strong className="text-[11px] font-[650]">{post.day}</strong>
                  {post.month}
                </span>
              </Link>
              <div className="px-[27px] pt-[25px] pb-7 max-[1180px]:p-6 max-[1000px]:p-[21px] max-[800px]:p-[29px] max-[540px]:p-[25px]">
                <span className="mb-3 block text-[9px] font-[650] tracking-[0.13em] text-[#627da5] uppercase">
                  {post.category}
                </span>
                <h3 className="mb-[22px] text-[21px] leading-[1.4] font-semibold tracking-[-0.025em] max-[1180px]:text-[19px] max-[1000px]:text-lg max-[800px]:text-2xl max-[540px]:text-[22px]">
                  <Link
                    className="hover:text-brand"
                    href={`/blog/${post.slug}`}
                  >
                    {post.title}
                  </Link>
                </h3>
                {full && (
                  <p className="-mt-[7px] mb-[22px] text-sm text-muted max-[800px]:text-[15px] max-[540px]:text-sm">
                    {post.excerpt}
                  </p>
                )}
                <Link
                  href={`/blog/${post.slug}`}
                  className={`${textLink} text-xs max-[800px]:text-[13px]`}
                >
                  Read More
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
        {items.length === 0 && (
          <div className="px-5 py-[70px] text-center">
            <h3 className="text-xl font-[650] tracking-[-0.025em]">
              No matching insights yet
            </h3>
            <p className="mt-[18px] mb-[25px] text-muted">
              Try another search or browse all our articles.
            </p>
            <button
              className={`${buttonBase} ${buttonPrimary}`}
              onClick={() => {
                setCategory("All Insights");
                setSearch("");
              }}
            >
              Show All Insights
            </button>
          </div>
        )}
        {!full && (
          <div className="mt-10 text-center">
            <Link
              className={`${textLink} border-b border-[#9dbaf0] pb-1.5 text-[13px]`}
              href="/blog"
            >
              Explore All Insights
              <Arrow />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
