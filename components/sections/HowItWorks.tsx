import type { StepsData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { container, section } from "@/components/ui/styles";
export function HowItWorks({ data }: { data: StepsData }) {
  return (
    <section className={section} id="how-it-works">
      <div className={container}>
        <Heading data={data} />
        <div className="relative mt-[58px] grid grid-cols-4 gap-[34px] max-[1000px]:gap-[25px] max-[800px]:grid-cols-2 max-[800px]:gap-x-10 max-[800px]:gap-y-[45px] max-[540px]:mt-[46px] max-[540px]:gap-x-[25px] max-[540px]:gap-y-[42px]">
          {data.items.map((item, i) => (
            <div
              className="relative border-t border-[#d4ddea] pt-[27px] max-[540px]:pt-[22px]"
              key={item.title}
            >
              <span className="absolute -top-3.5 left-0 bg-white pr-[15px] text-[11px] font-semibold tracking-[0.08em] text-[#8496b0]">
                0{i + 1}
              </span>
              <Icon
                name={item.icon}
                className="mt-3 mb-[26px] size-[29px] text-brand max-[540px]:mb-[22px] max-[540px]:size-[25px]"
              />
              <h3 className="text-lg leading-[1.13] font-[650] tracking-[-0.025em] max-[1000px]:text-base max-[800px]:text-lg max-[540px]:text-base max-[540px]:leading-[1.4]">
                {item.title}
              </h3>
              <p className="mt-[13px] max-w-[230px] text-sm leading-[1.8] text-muted max-[1000px]:text-[13px] max-[800px]:max-w-[280px] max-[800px]:text-sm max-[540px]:text-[13px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
