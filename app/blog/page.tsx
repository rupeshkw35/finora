import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("blog");
export default function Page() {
  return <PageRenderer page="blog" />;
}
