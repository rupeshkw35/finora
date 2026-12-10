import type { ContactData } from "@/data/type";
import { site } from "@/data";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import {
  buttonBase,
  buttonPrimary,
  container,
  eyebrow,
  iconBox,
  section,
} from "@/components/ui/styles";
export function Contact({ data }: { data: ContactData }) {
  const channels = [
    {
      icon: "phone",
      title: "Call Us",
      link: site.phoneHref,
      value: site.phone,
      detail: site.hours,
    },
    {
      icon: "mail",
      title: "Email Us",
      link: `mailto:${site.email}`,
      value: site.email,
      detail: "We’d love to hear from you.",
    },
    { icon: "pin", title: "Visit Us", value: site.address },
  ] as const;
  return (
    <section className={section}>
      <div className={container}>
        <div className="mb-[55px] grid grid-cols-[1.1fr_0.9fr] items-center gap-[100px] max-[1180px]:gap-[60px] max-[1000px]:grid-cols-1 max-[1000px]:gap-10 max-[540px]:mb-[35px] max-[540px]:gap-8 [&>[data-heading]]:mb-0">
          <Heading data={data} align="left" />
          <div className="grid grid-cols-3 gap-5 max-[1000px]:max-w-[560px] max-[540px]:gap-[15px]">
            {data.features.map((item) => (
              <div key={item.title}>
                <span
                  className={`${iconBox} mb-[19px] size-[45px] rounded-xl max-[540px]:mb-4 max-[540px]:size-[39px]`}
                >
                  <Icon
                    name={item.icon}
                    className="size-[25px] max-[540px]:size-[21px]"
                  />
                </span>
                <h3 className="text-[13px] leading-normal font-[650] tracking-[-0.025em] max-[540px]:text-[11px]">
                  {item.title}
                </h3>
                <p className="mt-[9px] text-xs leading-[1.8] text-muted max-[540px]:text-[10px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] gap-[30px] max-[800px]:grid-cols-1 max-[540px]:gap-[25px]">
          <EnquiryForm data={data.form} />
          <aside className="rounded-[18px] bg-dark px-10 py-[43px] text-white max-[1180px]:px-[30px] max-[1180px]:py-9 max-[800px]:p-10 max-[540px]:rounded-[14px] max-[540px]:px-[27px] max-[540px]:py-8">
            <p
              className={`${eyebrow} text-[9px] text-[#8dadde] max-[540px]:text-[8px]`}
            >
              Contact Information
            </p>
            <h2 className="text-[39px] leading-[1.13] font-semibold tracking-[-0.045em] max-[1180px]:text-[34px] max-[800px]:max-w-[420px] max-[800px]:text-[40px] max-[540px]:text-[34px]">
              {data.infoTitle}{" "}
              <span className="font-display text-[1.12em] font-normal text-[#b7d1f8] italic">
                {data.infoHighlight}
              </span>
            </h2>
            <p className="mt-[22px] mb-10 text-sm leading-[1.9] text-[#a6bbd5] max-[800px]:max-w-[480px]">
              {data.infoDescription}
            </p>
            {channels.map((channel) => (
              <div
                key={channel.title}
                className="mt-[29px] flex items-center gap-[19px] max-[1000px]:gap-[13px] max-[800px]:gap-5 max-[540px]:mt-[27px] max-[540px]:gap-4"
              >
                <span
                  className={`${iconBox} size-[45px] rounded-[11px] border-white/10 bg-white/[0.03] text-[#abc8f3] max-[540px]:size-10`}
                >
                  <Icon name={channel.icon} />
                </span>
                <div>
                  <h3 className="mb-2 text-[11px] leading-[1.13] font-medium tracking-[-0.025em] text-[#8aa6ca]">
                    {channel.title}
                  </h3>
                  {"link" in channel ? (
                    <>
                      <a
                        className="text-[15px] text-[#ecf3ff] hover:text-[#9bc5ff] max-[1000px]:text-[13px] max-[800px]:text-base max-[540px]:text-sm"
                        href={channel.link}
                      >
                        {channel.value}
                      </a>
                      <p className="mt-[7px] text-xs leading-[1.8] text-[#a1b6d1] max-[800px]:text-sm max-[540px]:text-xs">
                        {channel.detail}
                      </p>
                    </>
                  ) : (
                    <p className="mt-[7px] text-xs leading-[1.8] text-[#a1b6d1] max-[800px]:text-sm max-[540px]:text-xs">
                      {channel.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </aside>
        </div>
        <div className="relative mt-10 min-h-[385px] overflow-hidden rounded-[18px] bg-[#e9eef4] max-[540px]:mt-7 max-[540px]:min-h-[530px] max-[540px]:rounded-[14px]">
          <iframe
            title="Map of Andheri East, Mumbai"
            src={data.mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 saturate-[0.4]"
          />
          <div className="relative z-2 m-[35px] w-[350px] rounded-xl bg-white/[0.96] p-[30px] shadow-[0_10px_40px_#10243c10] max-[800px]:m-[27px] max-[800px]:w-[320px] max-[540px]:mx-5 max-[540px]:mt-[245px] max-[540px]:mb-5 max-[540px]:w-[calc(100%_-_40px)] max-[540px]:p-[25px]">
            <p className={`${eyebrow} text-[9px] max-[540px]:text-[8px]`}>
              <span className="h-px w-[22px] bg-current" />
              Our Location
            </p>
            <h3 className="text-[28px] leading-[1.13] font-semibold tracking-[-0.025em] max-[540px]:text-[26px]">
              {data.locationTitle}
            </h3>
            <p className="mt-[18px] mb-6 text-sm text-muted max-[540px]:text-[13px]">
              {data.locationDescription}
            </p>
            <a
              className={`${buttonBase} ${buttonPrimary} text-xs`}
              href={data.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
