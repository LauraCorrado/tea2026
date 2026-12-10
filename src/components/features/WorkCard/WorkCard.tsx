import { ArrowRight } from "lucide-react";

import { Badge, Button } from "@/components/ui";
import { workAreaConfig } from "@/data/workAreaConfig";
import { formatTagLabel } from "@/utils/formatTagLabel";
import { getTagColor } from "@/utils/getTagColor";

import type { WorkCardProps } from "./WorkCard.types";

export function WorkCard({
  work,
  onOpen,
  showBadges = true,
  className = "",
  ...props
}: WorkCardProps) {
  return (
    <article
      className={`
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-site-border
        bg-site-surface

        ${className}
      `}
      {...props}
    >
      <div className="aspect-4/3 overflow-hidden">
        <img
          src={work.image.src}
          alt={work.image.alt}
          loading="lazy"
          className="
            h-full
            w-full
            object-cover
          "
        />
      </div>

      <div
        className="
          flex
          flex-1
          flex-col
          p-6
        "
      >
        <div
          className="
            flex
            flex-wrap
            items-center
            gap-2
          "
        >
          <span
            className="
              mr-1
              text-sm
              font-semibold
              text-site-blue
            "
          >
            {work.year}
          </span>

          {showBadges && work.kind === "work" &&
            work.areas.map((workArea) => {
              const area = workAreaConfig[workArea];

              return (
                <Badge
                  key={workArea}
                  color={area.color}
                  variant="filled"
                  className="text-xs tracking-wider uppercase"
                >
                  {area.label}
                </Badge>
              );
            })}
        </div>

        <h3
          className="
            mt-4
            text-xl
            font-semibold
            text-site-text
          "
        >
          {work.title}
        </h3>

        {work.kind === "experiment" && (
          <p className="mt-2 text-sm font-medium text-site-muted">
            {work.location}
          </p>
        )}

        <p
          className="
            mt-3
            line-clamp-3
            leading-relaxed
            text-site-muted
          "
        >
          {work.summary ?? work.description}
        </p>

        <div
          className="
            mt-auto
            pt-5
          "
        >
          <div
            className="
              border-t
              border-site-border
              pt-5
            "
          >
            {showBadges && work.kind === "work" && work.tags && work.tags.length > 0 && (
              <div
                className="
                    mb-5
                    flex
                    flex-wrap
                    gap-2
                  "
              >
                {work.tags.map((tag) => (
                  <Badge
                    key={tag}
                    color={getTagColor(tag)}
                    variant="outlined"
                    className="text-xs"
                  >
                    <span className="sr-only">Tag: {formatTagLabel(tag)}</span>

                    <span aria-hidden="true">#{tag}</span>
                  </Badge>
                ))}
              </div>
            )}

            <Button
              type="button"
              variant="secondary"
              color="blue"
              size="sm"
              className="gap-2"
              onClick={() => onOpen(work)}
            >
              Approfondisci
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}