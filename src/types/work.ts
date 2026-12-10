import type { ArchiveItemBase } from "@/types/archiveItem";
import type { WorkArea } from "@/types/workArea";

export interface Work extends ArchiveItemBase {
  kind: "work";

  areas: WorkArea[];
  tags?: string[];

  client?: string;
  fundingBody?: string;
  fundingProgram?: string;

  references?: string[];
  partners?: string[];
  role?: string;

  originalTitle?: string;
}