import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("enquire-now");
export default function Page() {
  return <PageRenderer page="enquire-now" />;
}
