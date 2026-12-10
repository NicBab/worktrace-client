import React, { useState } from "react";
import AnalyticsWorkspace from "@/features/analytics/components/AnalyticsWorkspace";
import AnalyticsKpiCard from "@/features/analytics/components/AnalyticsKpiCard";
import AnalyticsToolbar from "@/features/analytics/components/AnalyticsToolbar";
import { ChartCard, SimpleBarChart, SimplePieChart } from "@/features/analytics/components/AnalyticsCharts";
import { TableSkeleton, ErrorState } from "@/components/ui/shared/States";
import EmptyState from "@/components/ui/shared/EmptyState";
import { useSafetyDashboard } from "@/lib/hooks/useAnalytics";

export default function SafetyDashboard() {
  const [range, setRange] = useState("this_month");
  const { data, isLoading, isError, refetch } = useSafetyDashboard(range);

  const hazardData = data ? [
    { label: "Low", value: data.charts.hazardLevels.low },
    { label: "Medium", value: data.charts.hazardLevels.medium },
    { label: "High", value: data.charts.hazardLevels.high },
    { label: "Critical", value: data.charts.hazardLevels.critical },
  ].filter((d) => d.value > 0) : [];

  return (
    <AnalyticsWorkspace title="Safety Analytics" description="JSA compliance, incident tracking, and hazard distribution">
      <AnalyticsToolbar range={range} onRangeChange={setRange} dataThrough={data?.dataThrough} />
      {isLoading ? <TableSkeleton rows={3} cols={4} /> : isError ? <ErrorState onRetry={refetch} /> : data && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {data.kpis.map((kpi) => <AnalyticsKpiCard key={kpi.key} kpi={kpi} />)}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard title="Hazard Level Distribution"><SimplePieChart data={hazardData} /></ChartCard>
            <ChartCard title="Incidents by Type"><SimpleBarChart data={data.charts.incidentTypeDist} /></ChartCard>
          </div>
        </>
      )}
    </AnalyticsWorkspace>
  );
}