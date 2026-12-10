import React, { useState } from "react";
import AnalyticsWorkspace from "@/features/analytics/components/AnalyticsWorkspace";
import AnalyticsKpiCard from "@/features/analytics/components/AnalyticsKpiCard";
import AnalyticsToolbar from "@/features/analytics/components/AnalyticsToolbar";
import { ChartCard, SimplePieChart } from "@/features/analytics/components/AnalyticsCharts";
import { TableSkeleton, ErrorState } from "@/components/ui/shared/States";
import { useAssetFleetDashboard } from "@/lib/hooks/useAnalytics";

export default function AssetFleetDashboard() {
  const [range, setRange] = useState("this_month");
  const { data, isLoading, isError, refetch } = useAssetFleetDashboard(range);

  return (
    <AnalyticsWorkspace title="Assets & Fleet Analytics" description="Utilization, maintenance, and calibration tracking">
      <AnalyticsToolbar range={range} onRangeChange={setRange} dataThrough={data?.dataThrough} />
      {isLoading ? <TableSkeleton rows={3} cols={4} /> : isError ? <ErrorState onRetry={refetch} /> : data && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {data.kpis.map((kpi) => <AnalyticsKpiCard key={kpi.key} kpi={kpi} />)}
          </div>
          <ChartCard title="Asset Status Distribution"><SimplePieChart data={data.charts.assetStatusDist} /></ChartCard>
        </>
      )}
    </AnalyticsWorkspace>
  );
}