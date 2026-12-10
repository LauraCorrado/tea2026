import type { ArchiveItemBase } from "@/types/archiveItem";

export interface Experiment extends ArchiveItemBase {
  kind: "experiment";

  location: string;
  relatedProject?: string;
  context?: string;
}