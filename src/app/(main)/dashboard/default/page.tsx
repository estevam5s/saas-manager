import { MetricCards } from "./_components/metric-cards";
import { PerformanceOverview } from "./_components/performance-overview";
import { SaasProducts } from "./_components/saas-products";

export default function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <MetricCards />
      <SaasProducts />
      <PerformanceOverview />
    </div>
  );
}
