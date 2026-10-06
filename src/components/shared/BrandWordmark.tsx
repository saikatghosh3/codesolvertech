export default function BrandWordmark({ compactOnMobile = false }: { compactOnMobile?: boolean }) {
  const mobileSize = compactOnMobile ? "text-base" : "text-xl";

  return (
    <span className={`shrink-0 whitespace-nowrap font-bold ${mobileSize} tracking-tight text-text-main transition-colors group-hover:text-primary sm:text-2xl`}>
      {Array.from("CodeSolverTech").map((character, index) => (
        <span
          key={index}
          className={`brand-wordmark-letter ${index >= 10 ? "text-primary" : ""}`}
          style={{ animationDelay: `${5 + index * 0.05}s` }}
        >
          {character}
        </span>
      ))}
    </span>
  );
}