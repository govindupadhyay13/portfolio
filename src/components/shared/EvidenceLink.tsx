import {
  Award,
  ExternalLink,
  FileText,
  Globe,
  Play,
  Share2,
} from "lucide-react";
import type { EvidenceLink } from "@/lib/content-schema";
import { GitHubIcon } from "@/components/shared/BrandIcons";

const kindIcons: Record<EvidenceLink["kind"], typeof ExternalLink> = {
  github: GitHubIcon as unknown as typeof ExternalLink,
  demo: Globe,
  video: Play,
  certificate: Award,
  paper: FileText,
  post: Share2,
  website: Globe,
  other: ExternalLink,
};

export function EvidenceLinkButton({
  link,
  accentColor = "var(--color-lime)",
  compact = false,
}: {
  link: EvidenceLink;
  accentColor?: string;
  compact?: boolean;
}) {
  const Icon = kindIcons[link.kind] ?? ExternalLink;

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#0B120F] font-mono transition-colors hover:border-white/35 hover:bg-[var(--color-surface-raised)] ${
        compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
      } text-[var(--color-text)]`}
    >
      <Icon
        className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:scale-110"
        style={{ color: accentColor }}
        aria-hidden="true"
      />
      <span>{link.label}</span>
      <ExternalLink
        className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      />
    </a>
  );
}
