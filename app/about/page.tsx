import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("about");
export default function Page() {
  return <PageRenderer page="about" />;
}
