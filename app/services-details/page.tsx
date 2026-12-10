import { services, pageMetadata } from "@/data";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export const metadata = pageMetadata("services-details");
export default function Page() {
  return <ServiceDetailPage service={services.items[0]} />;
}
