interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      {eyebrow && (
        <p
          className="
            mb-4
            flex
            items-center
            gap-3
            text-xs
            font-medium
            tracking-[0.2em]
            text-accent-secondary
            uppercase
          "
        >
          <span
            aria-hidden="true"
            className="size-2 rotate-45 bg-accent"
          />

          {eyebrow}
        </p>
      )}

      <h1
        className="
        text-[clamp(2.25rem,4.5vw,4.5rem)]
        leading-[1.12]
        wrap-break-word"
      >
        {title}
      </h1>

      <div
        aria-hidden="true"
        className="mt-5 h-0.5 w-24 bg-accent"
      />

      {description && (
        <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">
          {description}
        </p>
      )}
    </header>
  );
}