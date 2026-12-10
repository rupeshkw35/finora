import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("testimonials");
export default function Page() {
  return <PageRenderer page="testimonials" />;
}
