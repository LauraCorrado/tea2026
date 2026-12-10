import type { Work } from "@/types/work";
import type { Experiment } from "@/types/experiment";

export interface ArchiveImage {
    src: string;
    alt: string;
    caption?: string;
}

export interface ArchiveLink {
    label: string;
    url: string;
    type: "website" | "video" | "document" | "other";
}

export interface ArchiveItemBase {
    id: string;
    title: string;
    year: number;
    period?: string;
    summary?: string;
    description: string;
    image: ArchiveImage;
    images?: ArchiveImage[];
    links?: ArchiveLink[];
}

export type ArchiveItem = Work | Experiment;