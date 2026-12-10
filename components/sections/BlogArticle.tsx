import Image from "next/image";
import Link from "next/link";
import type { PostData } from "@/data/type";
import { blog } from "@/data";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Heading";
import { container, eyebrow, section, textLink } from "@/components/ui/styles";
const articleTitle =
  "mt-[35px] mb-[17px] text-[27px] leading-[1.13] font-semibold tracking-[-0.025em] max-[540px]:text-2xl";
const articleParagraph =
  "text-base leading-[1.95] text-muted max-[540px]:text-[15px] max-[540px]:leading-[1.9]";
const sidebarPanel =
  "rounded-[14px] border border-line p-[25px] max-[1000px]:p-[22px] max-[540px]:p-[27px]";
export function BlogArticle({ data }: { data: PostData }) {
  return (
    <section className={section}>
      <div
        className={`${container} grid grid-cols-[minmax(0,1fr)_300px] items-start gap-[65px] max-[1180px]:grid-cols-[minmax(0,1fr)_270px] max-[1180px]:gap-10 max-[1000px]:grid-cols-[minmax(0,1fr)_245px] max-[1000px]:gap-8 max-[800px]:grid-cols-1 max-[800px]:gap-[50px]`}
      >
        <article>
          <span className="inline-block rounded bg-[#edf3fe] px-[11px] py-[5px] text-[10px] tracking-[0.12em] text-[#466fae] uppercase">
            {data.category}
          </span>
          <h2 className="my-5 text-[45px] leading-[1.18] font-semibold tracking-[-0.045em] text-balance max-[1180px]:text-[39px] max-[1000px]:text-[35px] max-[540px]:text-[34px]">
            {data.title}
          </h2>
          <p className="my-[25px] text-lg leading-[1.9] text-[#6a7d96] max-[540px]:text-base">
            {data.excerpt}
          </p>
          <div className="my-7 flex flex-wrap gap-[22px] text-[11px] text-[#7b8ba0] max-[540px]:my-6 max-[540px]:gap-[15px] max-[540px]:text-[10px]">
            <span className="flex items-center gap-[7px]">
              <Icon name="user" className="size-3.5" />
              {data.author}
            </span>
            <span className="flex items-center gap-[7px]">
              <Icon name="clock" className="size-3.5" />
              {data.date}
            </span>
            <span>{data.readTime}</span>
          </div>
          <div className="relative h-[390px] overflow-hidden rounded-[15px] max-[540px]:h-[250px]">
            <Image
              src={data.image}
              alt={data.title}
              fill
              loading="eager"
              sizes="(max-width: 900px) 90vw, 800px"
              className="saturate-[0.65]"
            />
          </div>
          <p className={`${articleParagraph} my-[25px]`}>{data.intro}</p>
          {data.sections.map((part, i) => (
            <div key={part.title}>
              <h3 className={articleTitle}>{part.title}</h3>
              <p className={articleParagraph}>{part.text}</p>
              {i === 0 && (
                <blockquote className="my-7 rounded-r-[10px] border-l-2 border-[#7099dc] bg-[#f2f6fd] px-[30px] py-[25px] font-display text-[28px] leading-[1.4] text-[#3c6094] max-[540px]:px-6 max-[540px]:py-[22px] max-[540px]:text-[26px]">
                  A thoughtful investment journey starts with understanding your
                  goals — and the risks along the way.
                </blockquote>
              )}
            </div>
          ))}
          <div>
            <h3 className={articleTitle}>A Few Things to Take Away</h3>
            <ul className="mt-6 list-none p-0">
              {data.takeaways.map((item) => (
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
          <p className="my-[25px] border-t border-line pt-[25px] text-xs leading-[1.95] text-[#8b98a8]">
            For general educational purposes. This article is illustrative
            content and does not constitute personal investment advice.
          </p>
          <Link href="/blog" className={textLink}>
            ‹ Back to All Insights
          </Link>
        </article>
        <aside className="flex flex-col gap-6 pt-[5px] max-[800px]:grid max-[800px]:grid-cols-2 max-[540px]:grid-cols-1">
          <div className={sidebarPanel}>
            <h3 className="mb-[19px] text-lg leading-[1.13] font-[650] tracking-[-0.025em]">
              More Perspectives
            </h3>
            {blog.items
              .filter((item) => item.slug !== data.slug)
              .slice(0, 3)
              .map((post) => (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.slug}
                  className="group flex items-center gap-3 border-b border-line py-4 last:border-b-0 last:pb-0 max-[1000px]:gap-[9px]"
                >
                  <Image
                    src={post.image}
                    alt=""
                    width={78}
                    height={70}
                    className="size-[66px] rounded-[7px] saturate-[0.6] max-[1000px]:h-[58px] max-[1000px]:w-[54px] max-[800px]:size-[66px]"
                  />
                  <div>
                    <strong className="block text-xs leading-[1.6] font-semibold group-hover:text-brand max-[1000px]:text-[11px] max-[800px]:text-xs max-[540px]:text-[13px]">
                      {post.title}
                    </strong>
                    <span className="mt-[5px] block text-[10px] text-[#92a0b2]">
                      {post.date}
                    </span>
                  </div>
                </Link>
              ))}
          </div>
          <div className={sidebarPanel}>
            <h3 className="mb-[19px] text-lg leading-[1.13] font-[650] tracking-[-0.025em]">
              Explore Topics
            </h3>
            {blog.categories.slice(1).map((item) => (
              <Link
                className="flex items-center justify-between border-b border-line py-3.5 text-[13px] text-[#647c9a] last:border-b-0"
                href="/blog"
                key={item}
              >
                {item}
                <span className="text-brand">›</span>
              </Link>
            ))}
          </div>
          <div className="rounded-[14px] bg-[#edf3fd] px-[26px] py-[30px] max-[1000px]:p-[22px] max-[800px]:col-span-full max-[540px]:p-[27px]">
            <p className={`${eyebrow} text-[9px]`}>Your Next Chapter</p>
            <h3 className="text-[30px] leading-[1.13] font-[650] tracking-[-0.025em]">
              Let’s Plan Your{" "}
              <span className="font-display text-[1.14em] font-normal tracking-[-0.025em] text-brand italic">
                Future.
              </span>
            </h3>
            <p className="mt-[18px] mb-[25px] text-sm text-muted">
              A conversation can be the start of something good.
            </p>
            <div className="[&_a]:text-xs">
              <ButtonLink
                data={{ label: "Enquire Now", href: "/enquire-now" }}
              />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
