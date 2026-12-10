import { blog, pageMetadata } from "@/data";
import { PageHero } from "@/components/sections/Hero";
import { BlogArticle } from "@/components/sections/BlogArticle";

export const metadata = pageMetadata("blog-details");
export default function Page() {
  return (
    <>
      <PageHero
        title="Blog Details"
        description="Ideas and perspectives for your investment journey."
        parent={{ label: "Blog", href: "/blog" }}
      />
      <BlogArticle data={blog.items[3]} />
    </>
  );
}
