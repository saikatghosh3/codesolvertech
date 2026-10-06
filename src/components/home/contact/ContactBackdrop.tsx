/* Ambient glows behind the contact section. Decorative, no interactivity. */
export default function ContactBackdrop() {
  return (
    <>
      <div className="absolute inset-0 bg-primary/[0.02] -z-10" />
      <div className="absolute top-1/2 left-0 w-80 md:w-96 h-80 md:h-96 bg-primary/10 rounded-full blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 md:w-80 h-72 md:h-80 bg-cyan-500/10 rounded-full blur-[140px] -z-10 pointer-events-none" />
    </>
  );
}
