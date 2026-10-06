/* Billing label above the amount and the amount itself. */
export default function PricingPrice({ price, billingText }: { price: string; billingText?: string }) {
  return (
    <div className="mb-4">
      <p className="text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1">
        {billingText || "INVESTMENT"}
      </p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl sm:text-4xl font-black text-text-main tracking-tight">{price}</span>
      </div>
    </div>
  );
}
