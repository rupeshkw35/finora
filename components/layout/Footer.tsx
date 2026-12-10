import Link from "next/link";
import { getSection, services, site, template } from "@/data";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { BackToTop } from "@/components/ui/BackToTop";
import { container, focus } from "@/components/ui/styles";

const columnTitle =
  "mb-[29px] text-[10px] leading-[1.13] font-semibold tracking-[0.11em] text-[#8fa8c9] uppercase max-[540px]:mb-6 max-[540px]:text-[9px]";
const list =
  "m-0 list-none p-0 [&_li]:mb-3 [&_li]:text-xs [&_li]:leading-[1.7] [&_li]:text-[#c0cfe2] [&_a]:transition-colors [&_a:hover]:text-white";
const contact =
  "mb-[21px] flex items-center gap-3 text-xs leading-[1.85] text-[#b6c8df] max-[540px]:text-[13px] [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:text-[#6e8eb7]";
export function Footer() {
  const data = getSection("Footer", template.shared.Footer);
  return (
    <footer className="mt-8 bg-dark text-[#d5e2f2] max-[540px]:mt-4">
      <div
        className={`${container} grid grid-cols-[1.4fr_0.75fr_1fr_1.1fr] gap-[65px] pt-[78px] pb-[65px] max-[1180px]:gap-10 max-[1000px]:grid-cols-[1.4fr_1fr] max-[1000px]:gap-x-[90px] max-[1000px]:gap-y-[50px] max-[540px]:grid-cols-2 max-[540px]:gap-x-[25px] max-[540px]:gap-y-[43px] max-[540px]:pt-[55px] max-[540px]:pb-[35px]`}
      >
        <div className="max-[1000px]:max-w-[350px] max-[540px]:col-span-full max-[540px]:max-w-none">
          <Logo light />
          <p className="mt-[22px] max-w-[300px] text-[13px] leading-[1.95] text-[#94aac6] max-[1000px]:max-w-[330px] max-[540px]:max-w-[340px] max-[540px]:text-sm">
            {site.description}
          </p>
          <a
            href={`mailto:${site.email}`}
            className={`mt-7 inline-flex items-center gap-3 text-[11px] text-[#abc7ed] hover:text-white max-[540px]:mt-[22px] max-[540px]:text-xs ${focus}`}
          >
            Let’s start a conversation
            <Icon name="mail" className="size-[15px]" />
          </a>
        </div>
        <div>
          <h3 className={columnTitle}>Quick Links</h3>
          <ul className={list}>
            {data.quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={columnTitle}>Our Services</h3>
          <ul className={list}>
            {services.items.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-[540px]:col-span-full">
          <h3 className={columnTitle}>Contact Us</h3>
          <p className={`${contact} items-start max-[540px]:max-w-[325px]`}>
            <Icon name="pin" />
            <span>{site.address}</span>
          </p>
          <a href={site.phoneHref} className={`${contact} hover:text-white`}>
            <Icon name="phone" />
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className={`${contact} hover:text-white`}
          >
            <Icon name="mail" />
            {site.email}
          </a>
          <p className="mb-[21px] ml-7 text-[10px] leading-[1.85] text-[#6e88a9]">
            {site.hours}
          </p>
        </div>
      </div>
      <div
        className={`${container} relative flex items-center justify-between gap-6 border-t border-white/[0.082] py-[26px] pr-[60px] max-[540px]:flex-col max-[540px]:items-start max-[540px]:gap-2.5 max-[540px]:py-6`}
      >
        <p className="text-[10px] text-[#788fae]">
          {data.copyright} <span className="mx-1.5 text-[#607a9c]">·</span>{" "}
          Powered by{" "}
          <a
            href="https://lestow.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[#abc7ed] underline underline-offset-2 transition-colors hover:text-white ${focus}`}
          >
            Lestow
          </a>
        </p>
        <p className="text-[9px] text-[#607a9c] max-[540px]:max-w-[290px]">
          {site.previewNotice}
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
