import { PageRenderer } from "@/components/PageRenderer";
import { pageMetadata } from "@/data";

export const metadata = pageMetadata("home");
export default function HomePage() {
  return <PageRenderer page="home" />;
}
