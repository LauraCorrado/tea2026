import type { ReactNode } from "react";
import type { Work } from "@/types/work";
import type { SectionVariant } from "@/components/ui/Section/Section.types";

export interface WorkArchiveProps {
  items: readonly Work[];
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