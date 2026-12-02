import type { WorkArea } from "@/types/workArea";

export interface WorkImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Work {
  id: string;
  title: string;
  year: number;
  period?: string;
  areas: WorkArea[];
  tags?: string[];
  client?: string;
  description: string;
  image: WorkImage;
  images?: WorkImage[];
}