export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-10">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
