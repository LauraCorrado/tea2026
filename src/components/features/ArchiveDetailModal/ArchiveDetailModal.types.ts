import type { ArchiveItem } from "@/types/archiveItem";

export interface ArchiveDetailModalProps {
  item: ArchiveItem;
  onClose: () => void;
}
