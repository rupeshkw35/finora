import Image from "next/image";
import type { AboutData } from "@/data/type";
import { Heading, ButtonLink } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { container, focus, section } from "@/components/ui/styles";
export function About({ data }: { data: AboutData }) {
  return (
    <section className={section} id="about">
      <div
        className={`${container} grid grid-cols-2 items-center gap-[110px] max-[1180px]:gap-[70px] max-[1000px]:gap-[45px] max-[800px]:grid-cols-1 max-[800px]:gap-[55px] max-[540px]:gap-[42px]`}
      >
        <div className="relative h-[470px] max-[1180px]:h-[430px] max-[1000px]:h-[410px] max-[800px]:mx-auto max-[800px]:h-[480px] max-[800px]:w-full max-[800px]:max-w-[570px] max-[540px]:h-[352px]">
          <div className="absolute top-0 left-0 h-[405px] w-[84%] overflow-hidden rounded-[18px] max-[1180px]:h-[370px] max-[1000px]:h-[350px] max-[1000px]:w-[90%] max-[800px]:h-[420px] max-[800px]:w-[84%] max-[540px]:h-[305px] max-[540px]:w-[88%] max-[540px]:rounded-xl">
            <Image
              src={data.image}
              alt="A team collaborating in a bright modern office"
              fill
              sizes="(max-width: 760px) 80vw, 400px"
              className="object-[40%_center] saturate-[0.6]"
            />
          </div>
          <div className="absolute top-[27px] -right-[18px] z-2 w-[184px] rounded-xl border border-line bg-white p-[23px] shadow-[0_10px_40px_#10243c0d] max-[1180px]:-right-[5px] max-[1180px]:w-[168px] max-[1180px]:p-5 max-[1000px]:top-[23px] max-[1000px]:-right-2 max-[1000px]:w-[150px] max-[1000px]:p-[18px] max-[800px]:top-[30px] max-[800px]:right-0 max-[800px]:w-[180px] max-[800px]:p-[23px] max-[540px]:top-[22px] max-[540px]:-right-1 max-[540px]:w-[146px] max-[540px]:rounded-[9px] max-[540px]:p-[17px]">
            <Icon
              name="trophy"
              className="mb-[13px] size-[22px] text-brand max-[540px]:mb-[11px] max-[540px]:size-[19px]"
            />
            <strong className="block font-display text-[31px] leading-[1.1] font-normal max-[1180px]:text-[28px] max-[1000px]:text-[25px] max-[800px]:text-[31px] max-[540px]:text-[25px]">
              {data.experience}
            </strong>
            <span className="mt-2 block text-[10px] text-muted max-[540px]:text-[9px] max-[540px]:leading-[1.6]">
              {data.experienceLabel}
            </span>
          </div>
          <div className="absolute right-0 bottom-0 h-[225px] w-[51%] overflow-hidden rounded-[18px] border-[7px] border-white max-[1180px]:h-[200px] max-[800px]:h-[235px] max-[800px]:w-[49%] max-[540px]:h-[165px] max-[540px]:rounded-xl max-[540px]:border-[5px]">
            <Image
              src={data.secondaryImage}
              alt="Investment specialists working together"
              fill
              sizes="280px"
              className="saturate-[0.6]"
            />
          </div>
          <a
            href="#how-it-works"
            aria-label="Discover how Finora works"
            className={`absolute top-[54%] left-[38%] z-3 flex size-14 items-center justify-center rounded-full bg-white text-brand shadow-[0_4px_25px_#00000012] transition-transform duration-200 hover:scale-[1.07] max-[540px]:top-[56%] max-[540px]:left-[39%] max-[540px]:size-[46px] ${focus}`}
          >
            <Icon name="chart" className="size-6 max-[540px]:size-[21px]" />
          </a>
          <div className="absolute bottom-2.5 left-0 w-[45%] text-[10px] leading-[1.8] tracking-[0.025em] text-[#718096] max-[800px]:bottom-[13px] max-[540px]:bottom-[7px] max-[540px]:w-[46%] max-[540px]:text-[8px]">
            People. Perspective. Possibility.
          </div>
        </div>
        <div className="[&>[data-heading]]:mb-[30px] [&_[data-accent]]:block [&_h2]:text-[47px] [&_[data-description]]:text-[15px] max-[1180px]:[&_h2]:text-[41px] max-[1000px]:[&_h2]:text-4xl max-[1000px]:[&_[data-description]]:text-sm max-[800px]:[&_h2]:text-[44px] max-[800px]:[&_[data-description]]:max-w-[600px] max-[800px]:[&_[data-description]]:text-base max-[540px]:[&_h2]:text-4xl max-[540px]:[&_[data-description]]:text-[15px]">
          <Heading data={data} align="left" />
          <div className="mb-[30px] grid grid-cols-4 border-y border-line py-[22px] max-[800px]:max-w-[580px] max-[540px]:py-5">
            {data.stats.map((stat) => (
              <div
                key={stat.title}
                className="flex flex-col items-start gap-1 border-r border-line pl-4 first:pl-0 last:border-r-0 max-[1000px]:pl-2.5 max-[800px]:pl-[22px] max-[540px]:pl-[9px]"
              >
                <Icon
                  name={stat.icon}
                  className="mb-1.5 size-[21px] text-brand max-[540px]:mb-[5px] max-[540px]:size-[19px]"
                />
                <strong className="text-xs font-[650] max-[540px]:text-[11px]">
                  {stat.title}
                </strong>
                <span className="text-[9px] whitespace-nowrap text-[#7b8797] max-[1000px]:text-[8px] max-[800px]:text-[10px] max-[540px]:text-[8px] max-[540px]:tracking-[-0.02em]">
                  {stat.description}
                </span>
              </div>
            ))}
          </div>
          <ButtonLink data={data.cta} />
        </div>
      </div>
    </section>
  );
}
