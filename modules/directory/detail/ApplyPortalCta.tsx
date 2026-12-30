import { ExternalLink, Send } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { detailText } from "@/content/text/directory";
import type { UniversityEntry } from "../types";

/** The one place a reader goes to apply: the university's own application page, shown large. */
export function ApplyPortalCta({ university }: { university: UniversityEntry }) {
  const t = detailText.applyPortal;

  if (!university.apply) {
    return <p className="border-2 border-dashed border-white/30 p-4 text-sm text-slate-300">{t.missing(university.name)}</p>;
  }

  return (
    <section aria-label={t.title(university.name)} className="flex flex-col gap-4 border-2 border-indigo-500 bg-indigo-500/10 p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-1">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
          <Send className="h-5 w-5 shrink-0 text-indigo-400" aria-hidden="true" />
          {t.title(university.name)}
        </h2>
        <p className="text-sm text-slate-300">{t.hint}</p>
        <p className="break-all font-mono text-xs text-indigo-400">{new URL(university.apply).hostname.replace(/^www\./, "")}</p>
      </div>
      <Button href={university.apply} target="_blank" rel="noopener noreferrer" iconRight={<ExternalLink className="h-4 w-4" />} className="min-h-12 shrink-0 px-6 text-base">
        {t.button}
      </Button>
    </section>
  );
}
