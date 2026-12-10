import { getSection, site, template } from "@/data";
import { Icon } from "@/components/ui/Icon";
export function Topbar() {
  const data = getSection("Topbar", template.shared.Topbar);
  return (
    <div className="flex min-h-[34px] w-full items-center justify-between gap-5 bg-dark px-[max(48px,calc((100%_-_1240px)/2))] py-1.5 text-[10px] leading-[1.6] tracking-[0.02em] text-[#d1dceb] min-[1600px]:px-[max(64px,calc((100%_-_1300px)/2))] max-[1180px]:px-10 max-[1000px]:px-8 max-[800px]:hidden [&_svg]:size-3 [&_svg]:text-[#92b2df]">
      <span className="flex items-center gap-2">
        <Icon name="chart" />
        {data.tagline}
      </span>
      <div className="flex items-center gap-7">
        <a className="flex items-center gap-2" href={site.phoneHref}>
          <Icon name="phone" />
          {site.phone}
        </a>
        <a className="flex items-center gap-2" href={`mailto:${site.email}`}>
          <Icon name="mail" />
          {site.email}
        </a>
        <span className="flex items-center gap-2 max-[1000px]:hidden">
          <Icon name="pin" />
          {data.location}
        </span>
      </div>
    </div>
  );
}
