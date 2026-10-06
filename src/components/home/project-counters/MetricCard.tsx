import type { MetricItem } from "./counters-data";
import { METRIC_CARD_CLASS } from "./counters-layout";
import MetricCardHeader from "./MetricCardHeader";

export default function MetricCard({ metric }: { metric: MetricItem }) {
  return (
    <div className={METRIC_CARD_CLASS}>
      <MetricCardHeader
        label={metric.label}
        value={metric.value}
        duration={metric.duration}
        isDecimal={metric.isDecimal}
        suffix={metric.suffix}
      />
    </div>
  );
}