import type { ValuesData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { container, iconBox, section } from "@/components/ui/styles";
export function Values({ data }: { data: ValuesData }) {
  return (
    <section id="our-values" className={`${section} bg-[#f6f8fc]`}>
      <div className={container}>
        <Heading data={data} />
        <div className="grid grid-cols-3 gap-[25px] max-[800px]:grid-cols-1 max-[800px]:gap-5">
          {data.items.map((item) => (
            <article
              className="rounded-[15px] border border-line bg-white px-[30px] py-[34px] max-[800px]:p-8 max-[540px]:p-7"
              key={item.title}
            >
              <span className={`${iconBox} mb-7 size-[54px]`}>
                <Icon name={item.icon} />
              </span>
              <h3 className="mb-[15px] text-[21px] leading-[1.13] font-[650] tracking-[-0.025em] max-[540px]:text-[22px]">
                {item.title}
              </h3>
              <p className="text-[15px] leading-[1.8] text-muted max-[800px]:max-w-[540px] max-[540px]:text-sm">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
