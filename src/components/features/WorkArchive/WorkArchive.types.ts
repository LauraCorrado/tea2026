import type { ReactNode } from "react";
import type { ArchiveItem } from "@/types/archiveItem";
import type { SectionVariant } from "@/components/ui/Section/Section.types";

export interface WorkArchiveProps {
  items: readonly ArchiveItem[];
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  variant?: SectionVariant;
  searchLabel?: string;
  emptyTitle?: string;
  loadMoreLabel?: string;
  showBadges?: boolean;
  children?: ReactNode;
}