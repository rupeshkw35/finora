import { getSection, template } from "@/data";
import type { PageKey } from "@/data/type";
import { Hero, PageHero } from "./sections/Hero";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { WhyChooseUs } from "./sections/WhyChooseUs";
import { HowItWorks } from "./sections/HowItWorks";
import { CallToAction } from "./sections/CallToAction";
import { Testimonials } from "./sections/Testimonials";
import { BlogGrid } from "./sections/BlogGrid";
import { Team } from "./sections/Team";
import { Values } from "./sections/Values";
import { Contact } from "./sections/Contact";
import { Enquiry } from "./sections/Enquiry";
import { FAQ } from "./sections/FAQ";

export function PageRenderer({ page }: { page: PageKey }) {
  const data = template.pages[page];
  return (
    <>
      {page !== "home" && page !== "about" && (
        <PageHero title={data.title} description={data.description} />
      )}
      {data.components.map(({ key, component }, index) => {
        const id = `${component}-${index}`;
        switch (key) {
          case "Hero":
            return <Hero key={id} data={getSection(key, component)} />;
          case "About":
            return <About key={id} data={getSection(key, component)} />;
          case "Services":
            return (
              <Services
                key={id}
                data={getSection(key, component)}
                full={page === "services"}
              />
            );
          case "WhyChooseUs":
            return <WhyChooseUs key={id} data={getSection(key, component)} />;
          case "HowItWorks":
            return <HowItWorks key={id} data={getSection(key, component)} />;
          case "CTA":
            return <CallToAction key={id} data={getSection(key, component)} />;
          case "Testimonials":
            return (
              <Testimonials
                key={id}
                data={getSection(key, component)}
                full={page === "testimonials"}
              />
            );
          case "Blog":
            return (
              <BlogGrid
                key={id}
                data={getSection(key, component)}
                full={page === "blog"}
              />
            );
          case "Team":
            return <Team key={id} data={getSection(key, component)} />;
          case "Values":
            return <Values key={id} data={getSection(key, component)} />;
          case "Contact":
            return <Contact key={id} data={getSection(key, component)} />;
          case "Enquiry":
            return <Enquiry key={id} data={getSection(key, component)} />;
          case "FAQ":
            return <FAQ key={id} data={getSection(key, component)} />;
        }
      })}
    </>
  );
}
