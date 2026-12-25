export function ResumePdf({ path }: { path?: string }) {
  if (!path) return null;

  return (
    <section aria-label="Resume PDF" className="space-y-4">
      <div className="flex flex-wrap gap-5">
        <a className="py-3 underline" href={path}>View PDF</a>
        <a className="py-3 underline" download href={path}>Download PDF</a>
      </div>
      <iframe
        loading="lazy"
        title="Resume PDF"
        src={path}
        className="hidden h-[75vh] w-full rounded-xl md:block"
      />
    </section>
  );
}
