import type { HTMLAttributes } from "react";
import type { Work } from "@/types/work";

export interface WorkCardProps
  extends HTMLAttributes<HTMLElement> {
  work: Work;
  onOpen: (work: Work) => void;
  showBadges?: boolean;
}