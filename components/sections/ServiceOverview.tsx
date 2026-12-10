import Image from "next/image";
import type { ServiceData } from "@/data/type";
import { Heading, ButtonLink } from "@/components/ui/Heading";
import { container, section } from "@/components/ui/styles";
export function ServiceOverview({ data }: { data: ServiceData }) {
  return (
    <section className={section}>
      <div
        className={`${container} grid grid-cols-2 items-center gap-[85px] max-[1180px]:gap-[55px] max-[800px]:grid-cols-1 max-[800px]:gap-10 max-[540px]:gap-8`}
      >
        <div className="relative h-[430px] overflow-hidden rounded-2xl max-[800px]:h-[370px] max-[540px]:h-[280px] max-[540px]:rounded-xl">
          <Image
            src={data.image}
            alt={data.title}
            fill
            loading="eager"
            sizes="(max-width: 760px) 90vw, 600px"
            className="saturate-[0.65]"
          />
        </div>
        <div className="[&>[data-heading]]:mb-[23px]">
          <Heading
            data={{
              eyebrow: "A Clearer Perspective",
              title: "Move Forward With",
              highlight: "Expert Guidance",
              description: data.overview,
            }}
            align="left"
          />
          <p className="mb-[27px] text-[15px] text-muted max-[540px]:text-sm">
            Whether you’re a beginner or an experienced investor, start with
            your goals. We’re here to help you explore the possibilities and
            understand the details.
          </p>
          <ButtonLink data={{ label: "Let’s Talk", href: "/enquire-now" }} />
        </div>
      </div>
    </section>
  );
}
