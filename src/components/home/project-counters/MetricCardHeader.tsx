import CounterValue from "./CounterValue";

export default function MetricCardHeader({
  label,
  value,
  duration,
  isDecimal,
  suffix,
}: {
  label: string;
  value: number;
  duration: number;
  isDecimal?: boolean;
  suffix: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="mb-1 flex items-baseline justify-center whitespace-nowrap text-2xl font-bold leading-none tracking-tight text-text-main sm:text-3xl">
        <CounterValue value={value} duration={duration} isDecimal={isDecimal} />
        {suffix && <span className="ml-1 text-primary">{suffix}</span>}
      </div>
      <p className="max-w-full text-[9px] font-semibold uppercase leading-snug tracking-[0.12em] text-text-muted sm:text-[10px]">
        {label}
      </p>
    </div>
  );
}