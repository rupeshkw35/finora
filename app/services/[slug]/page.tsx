import { notFound } from "next/navigation";
import { services } from "@/data";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export function generateStaticParams() {
  return services.items.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.items.find((item) => item.slug === slug);
  return {
    title: service?.title ?? "Service Not Found",
    description: service?.description,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.items.find((item) => item.slug === slug);
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
