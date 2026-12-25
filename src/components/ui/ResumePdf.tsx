import { Download, FileText } from "lucide-react";

export function ResumePdf({ path }: { path?: string }) {
  if (!path) return null;

  return (
    <section aria-label="Resume PDF" className="flex flex-wrap items-center gap-4">
      <a className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent-active px-5 font-medium hover:bg-surface" download href={`${path}?download=1`}>
        <Download aria-hidden="true" size={18} />
        Download PDF
      </a>
      <a className="inline-flex min-h-12 items-center gap-2 px-2 underline underline-offset-4" href={path}>
        <FileText aria-hidden="true" size={18} />
        View PDF
      </a>
      <details className="hidden w-full md:block">
        <summary className="w-fit cursor-pointer py-2 text-muted">Preview on this page</summary>
        <iframe loading="lazy" title="Resume PDF" src={path} className="mt-3 h-[75vh] w-full rounded-xl" />
      </details>
    </section>
  );
}
