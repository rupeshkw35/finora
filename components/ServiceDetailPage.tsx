import { getSection, services } from "@/data";
import type { ServiceData } from "@/data/type";
import { PageHero } from "./sections/Hero";
import { ServiceOverview } from "./sections/ServiceOverview";
import { ServiceFeatures } from "./sections/ServiceFeatures";
import { ServiceBenefits } from "./sections/ServiceBenefits";
import { CallToAction } from "./sections/CallToAction";
import { container } from "./ui/styles";
import Link from "next/link";
export function ServiceDetailPage({ service }: { service: ServiceData }) {
  return (
    <>
      <PageHero
        title={service.title}
        description={service.description}
        parent={{ label: "Services", href: "/services" }}
      />
      <ServiceOverview data={service} />
      <ServiceFeatures data={service} />
      <ServiceBenefits data={service} />
      <div className={`${container} pb-[70px] max-[540px]:pb-[50px]`}>
        <h2 className="mb-[27px] text-[26px] leading-[1.13] font-semibold tracking-[-0.045em] max-[540px]:text-2xl">
          Explore More Services
        </h2>
        <div className="flex flex-wrap gap-3">
          {services.items
            .filter((item) => item.slug !== service.slug)
            .map((item) => (
              <Link
                key={item.slug}
                className="flex items-center gap-[18px] rounded-lg border border-line px-5 py-[13px] text-[13px] hover:border-[#98b8ef] hover:text-brand max-[540px]:px-3.5 max-[540px]:py-[11px] max-[540px]:text-xs"
                href={`/services/${item.slug}`}
              >
                {item.title}
                <span className="text-[#8a9cb7]">↗</span>
              </Link>
            ))}
        </div>
      </div>
      <CallToAction data={getSection("CTA", "FinoraCTA1")} />
    </>
  );
}
