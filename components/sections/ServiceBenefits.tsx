import Image from "next/image";
import type { ServiceData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { container, section } from "@/components/ui/styles";
export function ServiceBenefits({ data }: { data: ServiceData }) {
  return (
    <section className={section}>
      <div className={container}>
        <Heading
          data={{
            eyebrow: "Looking Ahead",
            title: "Build Your Future With",
            highlight: "Confidence",
          }}
        />
        <div className="grid grid-cols-2 items-center gap-[85px] max-[1180px]:gap-[55px] max-[800px]:grid-cols-1 max-[800px]:gap-10 max-[540px]:gap-8">
          <div className="relative h-[350px] overflow-hidden rounded-2xl max-[800px]:h-[340px] max-[540px]:h-[270px]">
            <Image
              src="/images/growth.jpg"
              alt="A considered approach to saving and investing"
              fill
              sizes="(max-width: 760px) 90vw, 600px"
              className="saturate-[0.65]"
            />
          </div>
          <ul className="m-0 list-none p-0">
            {data.benefits.map((item) => (
              <li
                className="mb-5 flex items-center gap-3.5 text-[15px] text-[#526781] max-[540px]:gap-3 max-[540px]:text-sm"
                key={item}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#eef4fe] text-brand">
                  <Icon name="check" className="size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
