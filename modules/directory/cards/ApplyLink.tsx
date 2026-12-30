import { ExternalLink } from "lucide-react";
import { detailText } from "@/content/text/directory";
import type { UniversityEntry } from "../types";

/** A card's shortcut to the application portal, in a new tab. It sits above the card's own link. */
export function ApplyLink({ university }: { university: UniversityEntry }) {
  if (!university.apply) return null;
  return (
    <a
      href={university.apply}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={detailText.applyPortal.title(university.name)}
      className="relative z-10 inline-flex w-fit items-center gap-1.5 border border-indigo-600 bg-indigo-600 px-4 py-1.5 text-sm font-bold text-white transition hover:brightness-110"
    >
      {detailText.applyPortal.short}
      <ExternalLink aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}
