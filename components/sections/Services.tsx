import Image from "next/image";
import Link from "next/link";
import type { ServicesData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Icon, Arrow } from "@/components/ui/Icon";
import { container, iconBox, section, textLink } from "@/components/ui/styles";
export function Services({
  data,
  full = false,
}: {
  data: ServicesData;
  full?: boolean;
}) {
  return (
    <section className={`${section} bg-[#f5f7fb]`} id="services">
      <div className={container}>
        <Heading data={data} />
        <div
          data-full={full}
          className="grid grid-cols-5 gap-[15px] data-[full=true]:grid-cols-3 data-[full=true]:gap-[27px] max-[1180px]:gap-3 max-[1000px]:data-[full=true]:grid-cols-2 max-[800px]:grid-cols-2 max-[800px]:gap-[18px] max-[540px]:gap-[13px] max-[540px]:data-[full=true]:grid-cols-1 max-[360px]:grid-cols-1"
        >
          {data.items.slice(0, full ? undefined : 5).map((service, index) => (
            <article
              data-compact={!full}
              className="group overflow-hidden rounded-[14px] border border-line bg-white transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-[7px] hover:border-[#a7c4f8] hover:shadow-[0_16px_35px_#16396309] motion-reduce:transform-none motion-reduce:transition-none max-[800px]:data-[compact=true]:last:col-span-full"
              key={service.slug}
            >
              {full && (
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={service.title}
                  className="relative block h-[218px] overflow-hidden max-[540px]:h-[220px]"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    loading={index < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 760px) 90vw, 400px"
                    className="saturate-[0.65] transition-transform duration-600 group-hover:scale-[1.04] motion-reduce:transform-none"
                  />
                </Link>
              )}
              <div
                className={
                  full
                    ? "flex min-h-[277px] flex-col items-start p-[29px] max-[1000px]:p-7 max-[540px]:min-h-[268px]"
                    : "relative flex min-h-[274px] flex-col items-start px-[22px] py-[27px] max-[1180px]:px-[17px] max-[1180px]:py-6 max-[1000px]:min-h-[280px] max-[1000px]:px-3.5 max-[1000px]:py-[23px] max-[800px]:min-h-[270px] max-[800px]:p-[27px] max-[800px]:group-last:min-h-[225px] max-[800px]:group-last:pr-[110px] max-[540px]:min-h-[278px] max-[540px]:px-[18px] max-[540px]:py-[23px] max-[540px]:group-last:min-h-[210px] max-[540px]:group-last:pr-[85px] max-[360px]:min-h-[240px] max-[360px]:p-[27px] max-[360px]:group-last:min-h-[240px] max-[360px]:group-last:pr-[27px]"
                }
              >
                <span
                  className={`${iconBox} size-[47px] rounded-[10px] border-0 bg-[#f0f5ff] ${full ? "mb-5" : "mb-[27px] max-[800px]:group-last:absolute max-[800px]:group-last:top-7 max-[800px]:group-last:right-7 max-[540px]:mb-[21px] max-[540px]:size-10 max-[540px]:group-last:top-[25px] max-[540px]:group-last:right-[22px] max-[360px]:group-last:static"}`}
                >
                  <Icon
                    name={service.icon}
                    className="size-[25px] max-[540px]:size-[22px]"
                  />
                </span>
                <h3
                  className={
                    full
                      ? "text-[23px] leading-[1.4] font-[650] tracking-[-0.025em] max-[540px]:text-2xl"
                      : "text-base leading-[1.4] font-[650] tracking-[-0.025em] max-[1180px]:text-[15px] max-[1000px]:text-sm max-[800px]:text-lg max-[540px]:text-[15px] max-[360px]:text-[19px]"
                  }
                >
                  <Link
                    className="hover:text-brand"
                    href={`/services/${service.slug}`}
                  >
                    {service.title}
                  </Link>
                </h3>
                <p
                  className={
                    full
                      ? "mt-[11px] mb-[21px] text-[15px] leading-[1.8] text-muted"
                      : "mt-[11px] mb-[21px] text-[13px] leading-[1.8] text-muted max-[1180px]:text-xs max-[800px]:max-w-[280px] max-[800px]:text-sm max-[540px]:mt-2.5 max-[540px]:mb-[18px] max-[540px]:text-xs max-[360px]:text-sm"
                  }
                >
                  {service.description}
                </p>
                <Link
                  className={`${textLink} mt-auto ${full ? "text-sm max-[1000px]:text-[13px]" : "text-[11px] max-[1000px]:gap-1.5 max-[1000px]:text-[10px] max-[800px]:text-xs max-[540px]:text-[11px] max-[540px]:[&_svg]:w-3.5"}`}
                  href={`/services/${service.slug}`}
                >
                  Learn More
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
