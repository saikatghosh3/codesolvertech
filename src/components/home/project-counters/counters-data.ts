export interface MetricItem {
  id: string;
  value: number;
  isDecimal?: boolean;
  suffix: string;
  label: string;
  /** Count-up duration in seconds. Vary per metric so the row settles unevenly. */
  duration: number;
}

export const METRICS: MetricItem[] = [
  {
    id: "m1",
    value: 14,
    suffix: "",
    label: "Active client projects",
    duration: 1.6,
  },
  {
    id: "m2",
    value: 185,
    suffix: "+",
    label: "Projects delivered",
    duration: 2.2,
  },
  {
    id: "m3",
    value: 100,
    isDecimal: true,
    suffix: "%",
    label: "Custom-built solutions",
    duration: 2,
  },
  {
    id: "m4",
    value: 14,
    suffix: " days",
    label: "Average delivery cycle",
    duration: 1.6,
  },
];