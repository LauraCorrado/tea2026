import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui";

import { workAreaConfig } from "@/data/workAreaConfig";

import type { WorkCardProps } from "./WorkCard.types";

export function WorkCard({
  work,
  onOpen,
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
        {/* //! METADATI */}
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

          {work.areas.map((workArea) => (
            <span
              key={workArea}
              className="
                rounded-full
                border
                border-site-border
                bg-site-surface-alt
                px-2.5
                py-1

                text-xs
                font-medium
                leading-none
                text-site-muted
              "
            >
              {
                workAreaConfig[workArea]
                  .label
              }
            </span>
          ))}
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

        <p
          className="
            mt-3
            line-clamp-3
            leading-relaxed
            text-site-muted
          "
        >
          {work.description}
        </p>

        <div className="mt-auto pt-6">
          <Button
            type="button"
            variant="secondary"
            color="blue"
            size="sm"
            className="gap-2"
            onClick={() => onOpen(work)}
          >
            Approfondisci

            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </article>
  );
}