interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : ""}>
      <h2 className="font-display text-3xl font-semibold text-[var(--bleu-roi)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-[var(--anthracite-doux)]">{subtitle}</p>
      )}
    </div>
  );
}
