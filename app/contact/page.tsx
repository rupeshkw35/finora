import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("contact");
export default function Page() {
  return <PageRenderer page="contact" />;
}
