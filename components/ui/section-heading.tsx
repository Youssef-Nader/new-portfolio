// Section heading standardizes label, title, and supporting copy.
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`max-w-3xl space-y-4 ${alignment}`}>
      {/* Eyebrow text helps create hierarchy before the section title. */}
      <p className="text-xs uppercase tracking-[0.28em] text-tertiary">{eyebrow}</p>
      <h2 className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-8 text-foreground/70 md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
