interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  as = 'h2',
  className = '',
}: SectionHeadingProps) {
  const Tag = as;
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}>
      <p className="inline-flex items-center gap-3 font-body text-[11px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.24em] uppercase text-[#FF9A43] mb-4">
        {!centered && <span className="h-[1px] w-7 bg-[#FF690D]/80 shrink-0" aria-hidden="true" />}
        <span>{eyebrow}</span>
      </p>
      <Tag
        id={id}
        className={`capitalize font-title font-extrabold tracking-[-0.03em] leading-[1.06] text-balance text-[#F5F5F3] ${
          as === 'h1'
            ? 'text-[clamp(1.9rem,0.9rem+4.1vw,4.2rem)]'
            : 'text-[clamp(1.45rem,0.9rem+2.3vw,2.9rem)]'
        }`}
      >
        {title}
        {accent && (
          <>
            {' '}
            <span className="text-fire">{accent}</span>
          </>
        )}
      </Tag>
      {description && (
        <p
          className={`mt-4 sm:mt-5 font-body text-sm sm:text-base leading-[1.75] text-[#ADADAD] ${
            centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
