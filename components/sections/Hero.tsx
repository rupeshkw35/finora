import Image from "next/image";
import Link from "next/link";
import type { HeroData } from "@/data/type";
import { ButtonLink } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { buttonGroup, container } from "@/components/ui/styles";

export function Hero({ data }: { data: HeroData }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate mx-6 mt-5 overflow-hidden rounded-[22px] bg-dark text-white max-[1000px]:mx-[18px] max-[540px]:mx-3 max-[540px]:mt-2.5 max-[540px]:rounded-2xl"
    >
      <Image
        src={data.image}
        alt="Financial professional with city buildings and a blue growth chart"
        fill
        preload
        sizes="(max-width: 800px) 100vw, 75vw"
        className="-z-2 left-auto! w-[72%]! object-[62%_center] brightness-[0.8] saturate-[0.65] [mask-image:linear-gradient(90deg,transparent_0%,#000_34%)] max-[1000px]:w-[80%]! max-[1000px]:object-[65%_center] max-[800px]:w-full! max-[800px]:[mask-image:none] max-[800px]:brightness-[0.6] max-[800px]:saturate-50 max-[540px]:brightness-[0.48] max-[540px]:saturate-[0.45]"
      />
      <div className="absolute inset-0 -z-1 bg-[linear-gradient(90deg,#091c32_0%,#091c32_28%,#091c32e6_38%,#091c32b0_47%,#091c3278_57%,#091c324a_67%,#091c3220_80%,#091c3200_92%),linear-gradient(270deg,#091c3270_0%,transparent_14%),linear-gradient(0deg,#091c32a0,transparent_45%)] max-[1000px]:bg-[linear-gradient(90deg,#091c32_0,#091c32f5_30%,#091c32c0_45%,#091c3280_62%,#091c3240_80%,#091c3210_100%)] max-[800px]:bg-[linear-gradient(90deg,#091c32ed_0,#091c32d4_40%,#091c3220_100%),linear-gradient(0deg,#091c32d9,transparent_65%)] max-[540px]:bg-[linear-gradient(90deg,#091c32e8_0,#091c32a0_55%,#091c3230_100%),linear-gradient(0deg,#091c32e0,transparent_85%)]" />
      <div
        className={`${container} relative flex min-h-[660px] items-center pt-[70px] pb-[120px] min-[1600px]:min-h-[710px] max-[1180px]:min-h-[630px] max-[800px]:min-h-[620px] max-[800px]:pt-[68px] max-[800px]:pb-[125px] max-[540px]:min-h-[720px] max-[540px]:w-[calc(100%_-_44px)]! max-[540px]:pt-12 max-[540px]:pb-[150px] max-[360px]:min-h-[745px]`}
      >
        <div className="relative max-w-[650px] max-[1180px]:max-w-[570px] max-[1000px]:max-w-[590px] max-[540px]:max-w-full">
          <p className="mb-[26px] flex items-center gap-2.5 text-[10px] leading-[1.7] font-semibold tracking-[0.19em] text-[#b6d0f5] max-[800px]:text-[10px] max-[800px]:tracking-[0.16em] max-[540px]:mb-6 max-[540px]:gap-2 max-[540px]:text-[11px] max-[540px]:leading-[1.7] max-[540px]:tracking-[0.1em]">
            <span className="h-px w-[23px] shrink-0 bg-[#6797eb] max-[540px]:w-[15px]" />
            {data.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="text-[clamp(62px,6.4vw,91px)] leading-[1.02] font-[550] tracking-[-0.065em] min-[1600px]:text-[98px] max-[1180px]:text-[76px] max-[1000px]:text-[69px] max-[800px]:text-[68px] max-[540px]:text-[clamp(49px,12.7vw,64px)] max-[540px]:leading-[1.05] max-[540px]:tracking-[-0.06em] max-[360px]:text-[46px]"
          >
            {data.title}
            {data.stackedTitle ? <br /> : " "}
            <span className="font-display text-[1.09em] font-normal tracking-[-0.025em] text-[#b5d2ff] italic max-[540px]:text-[1.08em]">
              {data.highlight}
            </span>
          </h1>
          <p className="mt-7 mb-[30px] max-w-[390px] text-base leading-[1.9] text-[#b8c9dd] max-[1180px]:max-w-[360px] max-[1180px]:text-[15px] max-[1000px]:max-w-[340px] max-[800px]:max-w-[370px] max-[540px]:mt-6 max-[540px]:mb-7 max-[540px]:max-w-[290px] max-[540px]:text-sm max-[540px]:leading-[1.85]">
            {data.description}
          </p>
          <div
            className={`${buttonGroup} [&_a]:min-h-[54px] max-[540px]:max-w-[295px] max-[540px]:flex-col max-[540px]:items-stretch max-[540px]:gap-[11px] max-[540px]:[&_a]:min-h-[49px] max-[540px]:[&_a]:w-full max-[540px]:[&_a]:text-[13px]`}
          >
            <ButtonLink data={data.primary} />
            <ButtonLink data={data.secondary} secondary tone="dark" />
          </div>
          <div className="mt-[22px] flex items-start gap-2 text-[11px] leading-[1.6] text-[#8fa8c6] max-[540px]:mt-[21px] max-[540px]:gap-1.5">
            <Icon
              name="check"
              className="mt-px size-[13px] shrink-0 text-[#86b2f5] max-[540px]:size-3"
            />
            {data.footnote}
          </div>
        </div>
        <div className="absolute right-0 bottom-[103px] w-[257px] rounded-[14px] border border-white/20 bg-[#0c2743ba] p-[25px] shadow-[0_10px_50px_#00000012] backdrop-blur-[20px] max-[1180px]:w-[225px] max-[1180px]:p-[21px] max-[1000px]:hidden">
          <div className="mb-[17px] flex items-center gap-[9px] text-[9px] font-[650] tracking-[0.14em] text-[#b4cff0]">
            <Icon name="leaf" className="size-[17px] shrink-0 text-[#a8cbff]" />
            <span>{data.cardLabel}</span>
          </div>
          <strong className="block font-display text-[32px] leading-[1.2] font-normal text-white max-[1180px]:text-[28px]">
            {data.metric}
          </strong>
          <span className="mt-2.5 block text-[11px] leading-[1.7] text-[#b7cbe3]">
            {data.metricLabel}
          </span>
          <div className="mt-5 h-px bg-linear-to-r from-[#80b4ff] to-transparent" />
        </div>
        <ul
          aria-label="Our approach"
          className="absolute right-0 bottom-[31px] left-0 flex gap-10 border-t border-[#d2e3ff24] pt-[22px] max-[1000px]:gap-[30px] max-[540px]:bottom-[25px] max-[540px]:grid max-[540px]:grid-cols-3 max-[540px]:gap-[15px] max-[540px]:pt-[21px]"
        >
          {data.principles.map((principle) => (
            <li
              key={principle}
              className="flex items-center gap-[9px] text-[11px] text-[#c4d3e7] max-[540px]:items-start max-[540px]:gap-[5px] max-[540px]:text-left max-[540px]:leading-[1.6]"
            >
              <Icon
                name="check"
                className="size-[13px] shrink-0 text-[#8eafe4] max-[540px]:hidden"
              />
              {principle}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PageHero({
  title,
  description,
  parent,
}: {
  title: string;
  description: string;
  parent?: { label: string; href: string };
}) {
  return (
    <section
      aria-labelledby="page-hero-title"
      className="relative isolate mx-6 mt-5 overflow-hidden rounded-[20px] bg-dark pt-[46px] pb-[58px] text-white max-[540px]:mx-3 max-[540px]:mt-2.5 max-[540px]:rounded-[15px] max-[540px]:pt-[33px] max-[540px]:pb-[42px]"
    >
      <div
        aria-hidden="true"
        className="absolute -top-[240px] right-[8%] -z-1 size-[540px] rounded-full border border-[#91b3e220] after:absolute after:inset-[55px] after:rounded-full after:border after:border-[#91b3e220] after:content-[''] max-[540px]:-top-[190px] max-[540px]:-right-[230px] max-[540px]:size-[390px]"
      />
      <div className={`${container} max-[540px]:w-[calc(100%_-_44px)]!`}>
        <nav aria-label="Breadcrumb" className="mb-[29px] max-[540px]:mb-[23px]">
          <ol className="flex flex-wrap items-center gap-3 text-[11px] text-[#8aa3c2] max-[540px]:gap-[9px] [&_a:hover]:text-white [&_a]:transition-colors [&_a]:duration-300">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            {parent && (
              <>
                <li>
                  <Link href={parent.href}>{parent.label}</Link>
                </li>
                <li aria-hidden="true">/</li>
              </>
            )}
            <li className="text-[#c2d4ec]" aria-current="page">
              {title}
            </li>
          </ol>
        </nav>
        <h1
          id="page-hero-title"
          className="max-w-[900px] text-[clamp(40px,5.3vw,70px)] leading-[1.13] font-medium tracking-[-0.055em] max-[540px]:text-[43px] max-[540px]:leading-[1.1]"
        >
          {title}
        </h1>
        <p className="mt-[19px] max-w-[650px] text-[15px] text-[#a3bbd6] max-[540px]:text-sm max-[540px]:leading-[1.8]">
          {description}
        </p>
      </div>
    </section>
  );
}