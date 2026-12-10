import type { HTMLAttributes } from "react";
import type { ArchiveItem } from "@/types/archiveItem";

export interface WorkCardProps
  extends HTMLAttributes<HTMLElement> {
  work: ArchiveItem;
  onOpen: (work: ArchiveItem) => void;
  showBadges?: boolean;
}