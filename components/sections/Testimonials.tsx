"use client";
import Image from "next/image";
import { useState } from "react";
import type { TestimonialsData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { container, demoCaption, focus, section } from "@/components/ui/styles";
const carouselButton =
  "flex size-10 items-center justify-center rounded-full border border-line bg-white text-[23px] text-[#667c99] hover:border-[#97b9f4] hover:text-brand " +
  focus;
export function Testimonials({
  data,
  full = false,
}: {
  data: TestimonialsData;
  full?: boolean;
}) {
  const [page, setPage] = useState(0);
  const count = Math.ceil(data.items.length / 3);
  const items = full ? data.items : data.items.slice(page * 3, page * 3 + 3);
  return (
    <section
      className={`${section} ${!full ? "pb-12 max-[1000px]:pb-10 max-[540px]:pb-8" : ""}`}
    >
      <div className={container}>
        <Heading data={data} />
        <div
          className="grid grid-cols-3 gap-6 max-[1000px]:gap-[18px] max-[800px]:grid-cols-1 max-[800px]:gap-5"
          aria-live="polite"
        >
          {items.map((item) => (
            <figure
              className="rounded-2xl border border-line bg-white p-8 max-[1180px]:p-[26px] max-[1000px]:p-[23px] max-[800px]:p-[30px] max-[540px]:p-[27px]"
              key={item.name}
            >
              <div className="flex h-6 items-center justify-between">
                <span
                  className="text-[13px] tracking-[4px] text-[#b18a48] max-[540px]:text-[11px] max-[540px]:tracking-[3px]"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </span>
                <span
                  className="pt-[5px] font-display text-[44px] leading-none text-[#d8e4f7]"
                  aria-hidden="true"
                >
                  ❞
                </span>
              </div>
              <blockquote className="mt-6 mb-[30px] min-h-[180px] font-display text-[25px] leading-[1.48] tracking-[-0.01em] text-[#334860] max-[1180px]:min-h-[190px] max-[1180px]:text-[23px] max-[1000px]:min-h-[220px] max-[1000px]:text-[22px] max-[800px]:min-h-0 max-[800px]:text-[27px] max-[540px]:mt-[23px] max-[540px]:mb-[27px] max-[540px]:text-[25px] max-[540px]:leading-normal">
                “{item.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-line pt-[22px] max-[540px]:pt-[21px]">
                <Image
                  src={item.image}
                  alt=""
                  width={46}
                  height={46}
                  className="size-[42px] rounded-full object-[center_25%] saturate-50"
                />
                <div>
                  <strong className="block text-[13px] font-[650]">
                    {item.name}
                  </strong>
                  <span className="mt-0.5 block text-[11px] text-[#8a94a3]">
                    {item.role}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        {!full && (
          <div className="mt-[30px] flex items-center justify-center gap-2.5">
            <button
              className={carouselButton}
              onClick={() => setPage((page - 1 + count) % count)}
              aria-label="Previous testimonials"
            >
              ‹
            </button>
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                className={`h-1.5 rounded-full border-0 p-0 ${focus} ${i === page ? "w-[18px] rounded bg-brand" : "w-1.5 bg-[#d6e1f1]"}`}
                onClick={() => setPage(i)}
                aria-label={`Show testimonial group ${i + 1}`}
                aria-pressed={page === i}
              />
            ))}
            <button
              className={carouselButton}
              onClick={() => setPage((page + 1) % count)}
              aria-label="Next testimonials"
            >
              ›
            </button>
          </div>
        )}
        <p className={demoCaption}>{data.demoLabel}</p>
      </div>
    </section>
  );
}
