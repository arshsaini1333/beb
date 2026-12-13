type Props = { className?: string; tagline?: boolean; tone?: "light" | "dark" };

/** BEB wordmark: B · three magenta bars · mirrored B — recreated from the packaging. */
export function Logo({ className = "", tagline = false, tone = "dark" }: Props) {
  const color = tone === "dark" ? "text-ink" : "text-white";
  return (
    <span className={`inline-flex flex-col items-center leading-none ${color} ${className}`} aria-label="BEB — Bold Elegant Beauty">
      <span className="flex items-center font-extrabold tracking-tight" style={{ fontSize: "1em" }} aria-hidden>
        <span>B</span>
        <span className="mx-[0.04em] flex h-[0.72em] w-[0.5em] flex-col justify-between">
          <span className="bar-in h-[0.15em] rounded-full bg-brand" style={{ animationDelay: "0ms" }} />
          <span className="bar-in h-[0.15em] rounded-full bg-brand" style={{ animationDelay: "120ms" }} />
          <span className="bar-in h-[0.15em] rounded-full bg-brand" style={{ animationDelay: "240ms" }} />
        </span>
        <span className="inline-block -scale-x-100">B</span>
      </span>
      {tagline && (
        <span className="mt-[0.25em] text-[0.22em] font-medium tracking-[0.12em] whitespace-nowrap opacity-80">
          Bold Elegant Beauty
        </span>
      )}
    </span>
  );
}
