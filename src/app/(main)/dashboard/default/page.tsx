import { MetricCards } from "./_components/metric-cards";
import { SaasActivity } from "./_components/saas-activity";
import { SaasProducts } from "./_components/saas-products";

export default function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <MetricCards />
      <SaasProducts />
      <SaasActivity />
    </div>
  );
}
