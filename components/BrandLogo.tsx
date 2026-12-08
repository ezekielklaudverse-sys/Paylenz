/**
 * Props used to customize the Paylenz Z slash brand mark.
 */
type BrandLogoProps = {
  /** Tailwind classes for the square containing the Z slash mark. */
  markClassName?: string;
  /** Tailwind classes for the visible Paylenz wordmark. */
  wordmarkClassName?: string;
  /** Tailwind classes controlling the yellow slash color. */
  slashClassName?: string;
};

/**
 * Renders the reusable Paylenz logo: a Z letter crossed by a yellow slash.
 * @param props - Optional mark, wordmark, and slash style overrides.
 */
export function BrandLogo({
  markClassName = "h-11 w-11 text-[34px] text-[#2563eb]",
  wordmarkClassName = "text-[22px]",
  slashClassName = "bg-[#ffd84d]",
}: BrandLogoProps) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`relative grid shrink-0 place-items-center font-black leading-none ${markClassName}`}
        aria-label="Paylenz logo"
      >
        <span className="relative z-10">Z</span>
        <span className={`absolute left-1/2 top-1/2 h-[4px] w-[72%] -translate-x-1/2 -translate-y-1/2 rotate-[18deg] rounded-full ${slashClassName}`} />
      </span>
      <span className={`font-black tracking-[-0.04em] ${wordmarkClassName}`}>Paylenz</span>
    </span>
  );
}
