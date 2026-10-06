import { METRICS } from "./counters-data";
import { METRIC_TRACK_CLASS } from "./counters-layout";
import MetricCard from "./MetricCard";

export default function CountersExplorer() {
  return (
    <div className={METRIC_TRACK_CLASS} role="group" aria-label="Company delivery metrics">
      {METRICS.map((metric) => (
        <MetricCard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}