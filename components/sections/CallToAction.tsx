import type { CtaData } from "@/data/type";
import { ButtonLink } from "@/components/ui/Heading";
import { buttonGroup, container, eyebrow } from "@/components/ui/styles";
export function CallToAction({ data }: { data: CtaData }) {
  return (
    <section className={`${container} pb-6 max-[540px]:pb-[5px]`}>
      <div className="relative isolate min-h-[370px] overflow-hidden rounded-[20px] bg-[#eaf1fc] px-[70px] py-[62px] max-[1180px]:p-[55px] max-[1000px]:p-[45px] max-[540px]:rounded-[15px] max-[540px]:px-[27px] max-[540px]:pt-[34px] max-[540px]:pb-[39px]">
        <div className="relative z-2 max-w-[700px]">
          <p className={`${eyebrow} mb-5 text-[10px] max-[540px]:text-[8px]`}>
            {data.eyebrow}
          </p>
          <h2 className="max-w-[650px] text-5xl leading-[1.13] font-semibold tracking-[-0.045em] max-[1180px]:text-[43px] max-[1000px]:max-w-[570px] max-[1000px]:text-[40px] max-[540px]:text-[33px]">
            {data.title}
            <br />
            <span className="font-display text-[1.15em] font-normal tracking-[-0.03em] text-brand italic">
              {data.highlight}
            </span>
          </h2>
          <p className="mt-[21px] mb-7 max-w-[450px] text-[15px] text-muted max-[540px]:mt-5 max-[540px]:mb-[25px] max-[540px]:text-sm">
            {data.description}
          </p>
          <div
            className={`${buttonGroup} max-[540px]:flex-col max-[540px]:items-stretch max-[540px]:[&_a]:w-full max-[540px]:[&_a]:text-xs`}
          >
            <ButtonLink data={data.primary} />
            <ButtonLink data={data.secondary} secondary />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute top-[25px] -right-2 -z-1 size-[360px] text-brand opacity-75 max-[1180px]:-right-[50px] max-[1180px]:opacity-55 max-[1000px]:opacity-20 max-[540px]:top-[95px] max-[540px]:-right-[180px] max-[540px]:size-[300px] max-[540px]:opacity-15"
        >
          <svg className="size-full" viewBox="0 0 360 360" fill="none">
            <circle
              cx="180"
              cy="180"
              r="156"
              stroke="currentColor"
              strokeOpacity=".13"
            />
            <circle
              cx="180"
              cy="180"
              r="119"
              stroke="currentColor"
              strokeOpacity=".18"
            />
            <circle
              cx="180"
              cy="180"
              r="79"
              stroke="currentColor"
              strokeOpacity=".23"
            />
            <path
              d="M24 180h312M180 24v312"
              stroke="currentColor"
              strokeOpacity=".08"
            />
            <circle
              cx="267"
              cy="99"
              r="5"
              fill="currentColor"
              fillOpacity=".3"
            />
            <circle
              cx="66"
              cy="215"
              r="4"
              fill="currentColor"
              fillOpacity=".3"
            />
            <path
              d="m151 218 21-75h48l-7 18h-27l-4 13h31l-6 17h-30l-8 27h-18Z"
              fill="currentColor"
            />
            <path d="m196 143 8-13h24l-8 13h-24Z" fill="#7da9f0" />
          </svg>
        </div>
        <span
          aria-hidden="true"
          className="absolute right-[74px] bottom-[43px] text-[8px] tracking-[0.2em] text-[#6688bb] max-[1180px]:right-[45px] max-[1000px]:hidden"
        >
          PERSPECTIVE CREATES POSSIBILITY
        </span>
      </div>
    </section>
  );
}
