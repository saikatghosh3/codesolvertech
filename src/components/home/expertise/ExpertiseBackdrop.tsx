/* Ambient glow behind the expertise grid. Decorative, no interactivity. */
export default function ExpertiseBackdrop() {
  return (
    <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 sm:w-[32rem] h-80 sm:h-[32rem] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />
  );
}
