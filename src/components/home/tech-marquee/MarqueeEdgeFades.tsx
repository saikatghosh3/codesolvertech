/* Soft gradient masks on the left and right edges so the strip dissolves
   into the page background instead of being cut off. Decorative only. */
export default function MarqueeEdgeFades() {
  return (
    <>
      <div className="absolute left-0 inset-y-0 w-16 sm:w-24 bg-linear-to-r from-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 inset-y-0 w-16 sm:w-24 bg-linear-to-l from-surface to-transparent z-10 pointer-events-none" />
    </>
  );
}
