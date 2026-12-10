import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("team");
export default function Page() {
  return <PageRenderer page="team" />;
}
