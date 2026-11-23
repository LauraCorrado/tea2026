import type { WorkArea } from "@/types/workArea";

export interface Work {
  id: string;
  title: string;
  year: number;
  areas: WorkArea[];
  client: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
}
