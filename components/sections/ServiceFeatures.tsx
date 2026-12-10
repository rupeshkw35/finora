import type { ServiceData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { container, iconBox, section } from "@/components/ui/styles";
export function ServiceFeatures({ data }: { data: ServiceData }) {
  return (
    <section className={`${section} bg-[#f4f7fb]`}>
      <div className={container}>
        <Heading
          data={{
            eyebrow: "Made for Your Journey",
            title: "A Better Approach to",
            highlight: data.title,
          }}
        />
        <div className="grid grid-cols-4 gap-[22px] max-[1000px]:grid-cols-2 max-[540px]:grid-cols-1 max-[540px]:gap-5">
          {data.features.map((item) => (
            <article
              className="rounded-[15px] border border-line bg-white px-6 py-[30px] max-[540px]:p-[29px]"
              key={item.title}
            >
              <span className={`${iconBox} mb-7 size-[54px]`}>
                <Icon name={item.icon} />
              </span>
              <h3 className="mb-[15px] text-lg leading-[1.13] font-[650] tracking-[-0.025em] max-[540px]:text-[21px]">
                {item.title}
              </h3>
              <p className="text-sm leading-[1.8] text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
