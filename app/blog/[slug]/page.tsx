import { notFound } from "next/navigation";
import { blog } from "@/data";
import { PageHero } from "@/components/sections/Hero";
import { BlogArticle } from "@/components/sections/BlogArticle";

export function generateStaticParams() {
  return blog.items.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blog.items.find((item) => item.slug === slug);
  return {
    title: post?.title ?? "Article Not Found",
    description: post?.excerpt,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blog.items.find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <>
      <PageHero
        title="Insights & Ideas"
        description="A little perspective for your investment journey."
        parent={{ label: "Blog", href: "/blog" }}
      />
      <BlogArticle data={post} />
    </>
  );
}
