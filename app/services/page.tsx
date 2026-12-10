import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("services");
export default function Page() {
  return <PageRenderer page="services" />;
}
