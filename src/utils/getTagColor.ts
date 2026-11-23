import type { BadgeColor } from "@/components/ui/Badge/Badge.types";

const tagColorMap: Record<string, BadgeColor> = {
    "CulturalHeritageTechnologies": "orange",
    "SocialMediaManagement": "green",
    "Ricerca&Sviluppo": "blue",
    "DataAnalyticsStatistics": "red",
    "ProjectManagement": "blue",
    "DigitalDesign": "red",
    // "WebDevelopment": "black",
    // "SoftwareDevelopment": "black",
    "AllestimentiMultimediali": "orange",
    "Digitalizzazione": "red",
    "VideoProduction": "green",
    "ArtigianatoArtistico": "orange",
    // "DigitalFabrication": "black",
    "VisualStorytelling": "green",
    "RestauroVirtuale": "blue",
    "GIS&WebGIS": "green",
    "Sperimentazione": "red"
};

export function getTagColor(
    tag: string,
): BadgeColor {
    return tagColorMap[tag] ?? "black";
}