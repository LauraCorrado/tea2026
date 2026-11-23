import { useMemo, useEffect, useState } from "react";
import { getTagColor } from "@/utils/getTagColor";
import { formatTagLabel } from "@/utils/formatTagLabel";
import { ArchiveFilters, Timeline, WorkCard } from "@/components/features";

import {
  Badge,
  Button,
  Container,
  EmptyState,
  Modal,
  PageHero,
  Section,
  SectionHeader,
  StatCounter,
} from "@/components/ui";

import testHero from "@/assets/images/decorative/testHero.webp";

import {
  workAreaOptions,
  works,
  workStats,
  workYearOptions,
} from "@/data/works";
import { workAreaConfig } from "@/data/workAreaConfig";

import type { Work } from "@/types/work";

const WORKS_BATCH_SIZE = 12;

export function Works() {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("");
  const [year, setYear] = useState("");
  const [activeWork, setActiveWork] = useState<Work | null>(null);
  const [visibleCount, setVisibleCount] =
  useState(WORKS_BATCH_SIZE);

  const hasActiveFilters = search.trim() !== "" || area !== "" || year !== "";

  const filteredWorks = useMemo(() => {
    const searchTerms = search
      .trim()
      .toLowerCase()
      .replaceAll("#", "")
      .split(/\s+/)
      .filter(Boolean);

    return works.filter((work) => {
      const searchableText = [
        work.title,
        work.description,
        work.client,

        ...work.areas,

        ...work.areas.map((workArea) => workAreaConfig[workArea].label),

        ...(work.tags ?? []),

        ...(work.tags ?? []).map(formatTagLabel),

        String(work.year),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchTerms.length === 0 ||
        searchTerms.every((term) => searchableText.includes(term));

      const matchesArea =
        !area || work.areas.some((workArea) => workArea === area);

      const matchesYear = !year || String(work.year) === year;

      return matchesSearch && matchesArea && matchesYear;
    });
  }, [area, search, year]);

const visibleWorks =
  filteredWorks.slice(
    0,
    visibleCount,
  );

const hasMoreWorks =
  visibleCount <
  filteredWorks.length;

  useEffect(() => {
  setVisibleCount(
    WORKS_BATCH_SIZE,
  );
}, [search, area, year]);

  function clearFilters() {
    setSearch("");
    setArea("");
    setYear("");
  }

  return (
    <>
      {/* //! HERO */}
      <PageHero
        title="Il nostro percorso"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        backgroundImage={testHero}
        overlay="red"
      />

      {/* //! INTRODUZIONE + COUNTER */}
      <Section variant="default" reveal="up">
        <Container>
          <SectionHeader
            eyebrow="I nostri lavori"
            title="Più di 30 anni di innovazione"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />

          <p
            className="
              mt-6
              max-w-3xl
              text-lg
              leading-relaxed
              text-site-muted
            "
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
            vitae lorem sed lorem ullamcorper consequat. Integer posuere, arcu
            non luctus malesuada, justo erat feugiat mauris, vitae vulputate
            lorem ipsum at erat.
          </p>

          {/* //! CONTATORI */}
          <div
            className="
              mt-12
              rounded-2xl
              bg-site-surface-alt
              p-6

              md:p-8
            "
          >
            <div
              className="
                grid
                gap-8

                sm:grid-cols-2
                lg:grid-cols-5
              "
            >
              {workStats.map((stat) => (
                <StatCounter
                  key={stat.id}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  description={stat.description}
                />
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* //! TIMELINE */}
      <Section variant="alternative" reveal="left">
        <Container size="lg">
          <div className="px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Timeline"
              title="Lorem ipsum dolor sit amet"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scorri la linea del tempo per esplorare i contenuti."
            />
          </div>

          <Timeline items={works} autoScrollSpeed={20} className="mt-10" />
        </Container>
      </Section>

      {/* //! ARCHIVIO */}
      <Section variant="default" reveal="up">
        <Container>
          <SectionHeader
            eyebrow="Archivio"
            title="Cerca nel nostro archivio"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utilizza i filtri per esplorare i contenuti disponibili."
          />

          <ArchiveFilters
            className="mt-8"
            search={search}
            onSearchChange={setSearch}
            area={area}
            onAreaChange={setArea}
            areaOptions={workAreaOptions}
            year={year}
            onYearChange={setYear}
            yearOptions={workYearOptions}
          />

          {hasActiveFilters && (
            <div className="mt-4 flex justify-end">
              <Button
                type="button"
                variant="secondary"
                color="red"
                size="sm"
                onClick={clearFilters}
              >
                Elimina tutti i filtri
              </Button>
            </div>
          )}

          {/* //! RISULTATI */}
          {filteredWorks.length === 0 ? (
            <EmptyState
              className="my-10"
              title="Nessun lavoro trovato"
              description="Lorem ipsum dolor sit amet. Prova a modificare i filtri o i termini di ricerca."
              action={
                hasActiveFilters ? (
                  <Button
                    type="button"
                    variant="secondary"
                    color="red"
                    size="sm"
                    onClick={clearFilters}
                  >
                    Elimina filtri
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div
              className="
      mt-10
      grid
      gap-6

      md:grid-cols-2
      xl:grid-cols-3
    "
            >
              {visibleWorks.map((work) => (
                <WorkCard key={work.id} work={work} onOpen={setActiveWork} />
              ))}
            </div>
          )}

          {hasMoreWorks && (
  <div
    className="
      mt-10
      flex
      justify-center
    "
  >
    <Button
      type="button"
      variant="secondary"
      color="blue"
      onClick={() =>
        setVisibleCount(
          (current) =>
            current +
            WORKS_BATCH_SIZE,
        )
      }
    >
      Carica altri lavori
    </Button>
  </div>
)}

          {/* //! MODALE LAVORO */}
          {activeWork && (
            <Modal
              open
              onClose={() => setActiveWork(null)}
              title={activeWork.title}
              period={activeWork.period ?? String(activeWork.year)}
              description={activeWork.description}
              image={activeWork.image}
              gallery={activeWork.images}
              size="lg"
            >
              {/* //! MACRO AREE */}
              <div
                className="
    mt-6
    flex
    flex-wrap
    gap-2
  "
                role="group"
                aria-label="Aree del progetto"
              >
                {activeWork.areas.map((workArea) => {
                  const area = workAreaConfig[workArea];

                  return (
                    <Badge key={workArea} color={area.color} variant="filled" className="text-xs tracking-wider uppercase">
                      {area.label}
                    </Badge>
                  );
                })}
              </div>

              {/* //! TAG */}
              {activeWork.tags && activeWork.tags.length > 0 && (
                <div
                  className="
        mt-4
        flex
        flex-wrap
        gap-2
      "
                  role="group"
                  aria-label="Tag del progetto"
                >
                  {activeWork.tags.map((tag) => (
                    <Badge
                      key={tag}
                      color={getTagColor(tag)}
                      variant="outlined" className="text-sm"
                    >
                      <span className="sr-only">
                        Tag: {formatTagLabel(tag)}
                      </span>

                      <span aria-hidden="true">#{tag}</span>
                    </Badge>
                  ))}
                </div>
              )}

              {/* //! COMMITTENTE */}
              {activeWork.client && (
                <div className="mt-6">
                  <p
                    className="
        text-xs
        font-semibold
        uppercase
        tracking-[0.16em]
        text-site-soft
      "
                  >
                    Committente
                  </p>

                  <p
                    className="
        mt-1
        text-sm
        font-medium
        text-site-muted
      "
                  >
                    {activeWork.client}
                  </p>
                </div>
              )}
            </Modal>
          )}
        </Container>
      </Section>
    </>
  );
}