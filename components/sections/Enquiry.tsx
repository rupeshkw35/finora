import type { EnquiryData } from "@/data/type";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { container, iconBox, section } from "@/components/ui/styles";
export function Enquiry({ data }: { data: EnquiryData }) {
  return (
    <section className={section}>
      <div
        className={`${container} [&>[data-heading]]:mx-auto [&>[data-heading]]:max-w-[740px]`}
      >
        <Heading data={data} />
        <div className="mx-auto mt-[45px] mb-[78px] grid max-w-[1000px] grid-cols-3 gap-[35px] rounded-[14px] border border-line bg-[#f5f8fc] px-[33px] py-7 max-[1000px]:gap-[23px] max-[1000px]:p-[25px] max-[540px]:mt-[30px] max-[540px]:mb-[45px] max-[540px]:grid-cols-1 max-[540px]:gap-6 max-[540px]:p-6">
          {data.features.map((item) => (
            <div className="flex items-center gap-[15px]" key={item.title}>
              <span
                className={`${iconBox} size-11 rounded-[11px] max-[1000px]:size-9 max-[540px]:size-[42px]`}
              >
                <Icon
                  name={item.icon}
                  className="size-[25px] max-[1000px]:size-[19px]"
                />
              </span>
              <div>
                <h3 className="text-[13px] leading-normal font-semibold tracking-[-0.025em] max-[540px]:text-sm">
                  {item.title}
                </h3>
                <p className="mt-[5px] text-[11px] leading-[1.7] text-muted max-[540px]:text-xs">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[0.9fr_1.1fr] items-start gap-[100px] max-[1180px]:gap-[65px] max-[1000px]:grid-cols-1 max-[1000px]:gap-12 max-[1000px]:[&_[data-form-grid]]:grid-cols-2 max-[540px]:[&_[data-form-grid]]:grid-cols-1">
          <div className="pt-5 [&>[data-heading]]:mb-[37px] max-[1000px]:grid max-[1000px]:grid-cols-2 max-[1000px]:gap-[30px] max-[1000px]:pt-0 max-[1000px]:[&>[data-heading]]:col-span-full max-[1000px]:[&>[data-heading]]:mb-0 max-[540px]:grid-cols-1 max-[540px]:gap-[27px]">
            <Heading data={data.benefitsHeading} align="left" />
            {data.benefits.map((item) => (
              <div
                className="mt-7 flex items-start gap-5 max-[1000px]:mt-0 max-[540px]:gap-[17px]"
                key={item.title}
              >
                <span className={`${iconBox} size-[45px]`}>
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3 className="text-base leading-normal font-semibold tracking-[-0.025em] max-[540px]:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[325px] text-sm leading-[1.7] text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <EnquiryForm data={data.form} detailed />
        </div>
      </div>
    </section>
  );
}
