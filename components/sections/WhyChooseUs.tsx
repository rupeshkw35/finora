import Image from "next/image";
import type { WhyChooseData } from "@/data/type";
import { Heading, ButtonLink } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { container, iconBox } from "@/components/ui/styles";
export function WhyChooseUs({ data }: { data: WhyChooseData }) {
  return (
    <section className="relative isolate overflow-hidden bg-dark py-[98px] text-white max-[800px]:py-[75px] max-[540px]:py-[65px]">
      <div className="absolute top-0 right-0 -z-1 h-full w-[45%] opacity-[0.18] after:absolute after:inset-0 after:bg-linear-to-r after:from-dark after:to-transparent after:content-[''] max-[800px]:w-4/5 max-[800px]:opacity-10">
        <Image
          src={data.image}
          alt="Financial market analysis on trading screens"
          fill
          sizes="50vw"
          className="saturate-[0.4]"
        />
      </div>
      <div
        className={`${container} grid grid-cols-[0.95fr_1.05fr] items-center gap-[130px] max-[1180px]:gap-20 max-[1000px]:gap-[55px] max-[800px]:grid-cols-1 max-[800px]:gap-[50px] max-[540px]:gap-[42px]`}
      >
        <div className="[&>[data-heading]]:mb-[30px] [&_[data-eyebrow]]:text-[#92b8f2] [&_[data-accent]]:text-[#b5d2ff] [&_[data-description]]:text-[15px] [&_[data-description]]:text-[#a9bed7] max-[1000px]:[&_h2]:text-[40px] max-[800px]:[&_h2]:text-[44px] max-[800px]:[&_[data-description]]:max-w-[550px] max-[540px]:[&_h2]:text-4xl max-[540px]:[&_[data-description]]:text-sm">
          <Heading data={data} align="left" />
          <ButtonLink data={data.cta} />
        </div>
        <div className="flex flex-col max-[800px]:grid max-[800px]:grid-cols-2 max-[800px]:gap-x-[35px] max-[800px]:gap-y-[25px] max-[540px]:grid-cols-1 max-[540px]:gap-[27px]">
          {data.items.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-5 border-b border-white/[0.11] py-[21px] first:pt-0 last:border-b-0 last:pb-0 max-[800px]:items-start max-[800px]:gap-[15px] max-[800px]:border-b-0 max-[800px]:p-0 max-[540px]:gap-[18px]"
            >
              <span
                className={`${iconBox} size-[49px] border-white/[0.086] bg-white/[0.03] text-[#a2c3f8] max-[1000px]:size-11`}
              >
                <Icon name={item.icon} />
              </span>
              <div>
                <h3 className="text-base leading-normal font-semibold tracking-[-0.025em] max-[1000px]:text-sm max-[540px]:text-[15px]">
                  {item.title}
                </h3>
                <p className="mt-[5px] text-[13px] leading-[1.7] text-[#9bb2ce] max-[1000px]:text-xs max-[800px]:text-[13px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
