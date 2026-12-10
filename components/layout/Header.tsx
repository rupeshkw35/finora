"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSection, services, template } from "@/data";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { focus } from "@/components/ui/styles";
import { Topbar } from "./Topbar";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const navLink =
  `relative inline-block whitespace-nowrap py-2 text-[13px] font-medium tracking-[0.01em] text-[#5b6677] transition-colors duration-300 hover:text-ink aria-[current=page]:text-ink data-[active=true]:text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-500 after:${ease} hover:after:scale-x-100 data-[active=true]:after:scale-x-100 max-[1000px]:text-xs max-[800px]:block max-[800px]:py-3.5 max-[800px]:text-[15px] max-[800px]:after:hidden ` +
  focus;

export function Header() {
  const data = getSection("Header", template.shared.Header);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const close = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  return (
    <header
      id="top"
      data-scrolled={scrolled}
      className={`sticky -top-[34px] z-40 border-b border-transparent bg-white/90 backdrop-blur-xl transition-[border-color,background-color] duration-500 ${ease} data-[scrolled=true]:border-[#e9edf2] data-[scrolled=true]:bg-white/95 max-[800px]:top-0`}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <Topbar />
      <div className="relative mx-auto flex h-[76px] w-full max-w-[1280px] items-center justify-between gap-8 px-6 max-[800px]:h-[68px] max-[540px]:px-4">
        <Logo />

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
          className={`relative hidden size-10 items-center justify-center rounded-full max-[800px]:flex ${focus}`}
        >
          <span
            className={`absolute h-px w-[18px] bg-ink transition-transform duration-500 ${ease} ${
              menuOpen ? "rotate-45" : "-translate-y-[3px]"
            }`}
          />
          <span
            className={`absolute h-px w-[18px] bg-ink transition-transform duration-500 ${ease} ${
              menuOpen ? "-rotate-45" : "translate-y-[3px]"
            }`}
          />
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          data-open={menuOpen}
          className={`flex items-center gap-9 max-[1180px]:gap-7 max-[1000px]:gap-6 max-[800px]:pointer-events-none max-[800px]:invisible max-[800px]:absolute max-[800px]:top-full max-[800px]:right-0 max-[800px]:left-0 max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:gap-0 max-[800px]:border-y max-[800px]:border-[#e9edf2] max-[800px]:bg-white max-[800px]:px-6 max-[800px]:pt-2 max-[800px]:pb-6 max-[800px]:opacity-0 max-[800px]:transition-[opacity,transform,visibility] max-[800px]:duration-500 max-[800px]:-translate-y-2 max-[800px]:${ease} max-[800px]:data-[open=true]:pointer-events-auto max-[800px]:data-[open=true]:visible max-[800px]:data-[open=true]:translate-y-0 max-[800px]:data-[open=true]:opacity-100`}
        >
          {data.links.map((item, i) => {
            const delay = { transitionDelay: menuOpen ? `${60 + i * 40}ms` : "0ms" };
            const reveal = `max-[800px]:transition-[opacity,transform] max-[800px]:duration-500 max-[800px]:${ease} ${
              menuOpen
                ? "max-[800px]:translate-y-0 max-[800px]:opacity-100"
                : "max-[800px]:translate-y-2 max-[800px]:opacity-0"
            }`;

            return item.href === "/services" ? (
              <div
                className={`relative ${reveal}`}
                style={delay}
                key={item.href}
                ref={wrapRef}
              >
                <div className="flex items-center gap-1 max-[800px]:justify-between">
                  <Link
                    href={item.href}
                    onClick={close}
                    className={navLink}
                    data-active={pathname.startsWith("/services")}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  <button
                    className={`flex items-center justify-center rounded-full p-2 text-[#8793a5] transition-colors duration-300 hover:text-ink max-[800px]:p-3.5 ${focus}`}
                    aria-label="Show services menu"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    onClick={() => setServicesOpen(!servicesOpen)}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`transition-transform duration-500 ${ease} ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="m3 4.5 3 3 3-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                <div
                  id="services-menu"
                  data-open={servicesOpen}
                  className={`absolute top-[calc(100%_+_14px)] -left-5 w-[250px] origin-top-left rounded-xl border border-[#e9edf2] bg-white p-2 shadow-[0_24px_60px_-20px_#10243c26] transition-[opacity,transform,visibility] duration-300 ${ease} pointer-events-none invisible -translate-y-1 scale-[0.98] opacity-0 data-[open=true]:pointer-events-auto data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:scale-100 data-[open=true]:opacity-100 max-[800px]:static max-[800px]:mb-2 max-[800px]:hidden max-[800px]:w-full max-[800px]:translate-y-0 max-[800px]:scale-100 max-[800px]:border-0 max-[800px]:p-0 max-[800px]:shadow-none max-[800px]:data-[open=true]:block`}
                >
                  {services.items.map((service) => (
                    <Link
                      className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] text-[#48566a] transition-colors duration-300 hover:bg-surface hover:text-ink"
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={close}
                    >
                      <Icon
                        name={service.icon}
                        className="size-4 text-[#8793a5] transition-colors duration-300 group-hover:text-brand"
                      />
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                        {service.title}
                      </span>
                    </Link>
                  ))}
                  <Link
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] text-[#48566a] transition-colors duration-300 hover:bg-surface hover:text-ink"
                    href="/testimonials"
                    onClick={close}
                  >
                    <Icon
                      name="users"
                      className="size-4 text-[#8793a5] transition-colors duration-300 group-hover:text-brand"
                    />
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      Client Stories
                    </span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className={reveal} style={delay} key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className={navLink}
                  data-active={
                    pathname === item.href ||
                    (item.href === "/blog" && pathname.startsWith("/blog/"))
                  }
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}

          <Link
            className={`mt-5 inline-flex h-11 items-center justify-center rounded-full bg-ink px-6 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-brand min-[801px]:hidden ${focus}`}
            href={data.cta.href}
            onClick={close}
          >
            {data.cta.label}
          </Link>
        </nav>

        <Link
          className={`group inline-flex h-10 items-center gap-2 rounded-full border border-ink px-5 text-[13px] font-medium text-ink transition-colors duration-500 ${ease} hover:bg-ink hover:text-white max-[800px]:hidden ${focus}`}
          href={data.cta.href}
        >
          {data.cta.label}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            aria-hidden="true"
            className={`transition-transform duration-500 ${ease} group-hover:translate-x-0.5`}
          >
            <path
              d="M2 6h8M6.5 2.5 10 6l-3.5 3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </header>
  );
}