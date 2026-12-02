import type { WorkArea } from "@/types/workArea";

export type WorkAreaColor = "red" | "orange" | "green" | "blue";

export const workAreaConfig: Record<
  WorkArea,
  {
    label: string;
    color: WorkAreaColor;
  }
> = {
  "consulenza-statistica": {
    label: "Consulenza statistica",
    color: "red",
  },

  "fruizione-accessibile": {
    label: "Fruizione accessibile",
    color: "orange",
  },

  "imaging-multispettrale": {
    label: "Imaging multispettrale",
    color: "green",
  },

  "edutainment-gamification": {
    label: "Edutainment e gamification",
    color: "blue",
  },
}