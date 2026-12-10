import type { FaqData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { container, section } from "@/components/ui/styles";
export function FAQ({ data }: { data: FaqData }) {
  return (
    <section className={section}>
      <div
        className={`${container} grid grid-cols-[0.8fr_1.2fr] gap-[120px] max-[1180px]:gap-20 max-[800px]:grid-cols-1 max-[800px]:gap-0`}
      >
        <Heading data={data} align="left" />
        <div>
          {data.items.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-[23px] text-[15px] font-semibold [&::-webkit-details-marker]:hidden max-[540px]:py-[21px] max-[540px]:text-sm max-[540px]:leading-[1.65]">
                {item.question}
                <span className="inline-flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#f1f5fc] text-xl text-brand transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <p className="pb-[25px] text-sm leading-[1.85] text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
