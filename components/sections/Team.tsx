import Image from "next/image";
import Link from "next/link";
import type { TeamData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Arrow } from "@/components/ui/Icon";
import {
  container,
  demoCaption,
  section,
  textLink,
} from "@/components/ui/styles";
export function Team({ data }: { data: TeamData }) {
  return (
    <section className={section}>
      <div className={container}>
        <Heading data={data} />
        <div className="grid grid-cols-3 gap-[30px] max-[1000px]:grid-cols-2 max-[540px]:grid-cols-1 max-[540px]:gap-[25px]">
          {data.items.map((person, index) => (
            <article
              key={person.name}
              className="overflow-hidden rounded-2xl border border-line bg-white"
            >
              <div className="relative h-[315px] bg-[#eef1f6] max-[1180px]:h-[280px] max-[1000px]:h-[330px] max-[540px]:h-[350px]">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  loading={index < 2 ? "eager" : "lazy"}
                  sizes="(max-width: 760px) 45vw, 200px"
                  className="object-[center_25%] saturate-[0.55]"
                />
              </div>
              <div className="p-[27px] max-[1180px]:p-[25px] max-[540px]:p-7">
                <h3 className="text-[23px] leading-[1.13] font-semibold tracking-[-0.025em] max-[1180px]:text-[21px] max-[540px]:text-[25px]">
                  {person.name}
                </h3>
                <span className="mt-[7px] block min-h-[21px] text-xs text-[#6880a0]">
                  {person.role}
                </span>
                <span className="my-[21px] block h-px w-[25px] bg-[#9ab8e4]" />
                <p className="mb-[25px] min-h-[75px] text-sm text-muted max-[1000px]:min-h-[70px] max-[540px]:min-h-0">
                  {person.description}
                </p>
                <Link href="/enquire-now" className={`${textLink} text-xs`}>
                  Get in Touch
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className={demoCaption}>{data.demoLabel}</p>
      </div>
    </section>
  );
}
