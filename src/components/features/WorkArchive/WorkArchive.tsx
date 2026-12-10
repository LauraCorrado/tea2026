import { useMemo, useState } from "react";

import {
  Button,
  Container,
  EmptyState,
  Section,
  SectionHeader,
} from "@/components/ui";

import { workAreaConfig } from "@/data/workAreaConfig";
import { formatTagLabel } from "@/utils/formatTagLabel";
import type { ArchiveItem } from "@/types/archiveItem";

import { ArchiveFilters } from "../ArchiveFilters";
import { WorkCard } from "../WorkCard";
import { ArchiveDetailModal } from "../ArchiveDetailModal";
import type { WorkArchiveProps } from "./WorkArchive.types";

const WORKS_BATCH_SIZE = 6;

export function WorkArchive({
  items,
  id,
  eyebrow = "Lavori",
  title = "Cerca nel nostro archivio",
  description,
  variant = "default",
  searchLabel = "Cerca un nostro lavoro",
  emptyTitle = "Nessun lavoro trovato",
  loadMoreLabel = "Carica altri lavori",
  showBadges = true,
  children,
}: WorkArchiveProps) {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("");
  const [year, setYear] = useState("");
  const [activeWork, setActiveWork] = useState<ArchiveItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(WORKS_BATCH_SIZE);

  const hasActiveFilters = search.trim() !== "" || area !== "" || year !== "";

  const areaOptions = useMemo(() => {
    const availableAreas = new Set<string>(
      items.flatMap((item) => item.kind === "work" ? item.areas : []),
    );

    return Object.entries(workAreaConfig)
      .filter(([value]) => availableAreas.has(value))
      .map(([value, { label }]) => ({ value, label }));
  }, [items]);

  const yearOptions = useMemo(
    () =>
      Array.from(new Set(items.map((work) => work.year)))
        .sort((a, b) => b - a)
        .map((year) => ({
          value: String(year),
          label: String(year),
        })),
    [items],
  );

  const filteredWorks = useMemo(() => {
    const searchTerms = search
      .trim()
      .toLowerCase()
      .replaceAll("#", "")
      .split(/\s+/)
      .filter(Boolean);

    return items.filter((work) => {
      const specificText = work.kind === "work"
        ? [
            work.client,
            work.fundingBody,
            work.fundingProgram,
            work.role,
            work.originalTitle,
            ...(work.references ?? []),
            ...(work.partners ?? []),
            ...work.areas,
            ...work.areas.map((workArea) => workAreaConfig[workArea].label),
            ...(work.tags ?? []),
            ...(work.tags ?? []).map(formatTagLabel),
          ]
        : [work.location, work.context, work.relatedProject];

      const searchableText = [
        work.title,
        work.summary,
        work.description,
        work.period,
        String(work.year),
        ...specificText,
        ...(work.links ?? []).map((link) => link.label),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchTerms.every((term) =>
        searchableText.includes(term),
      );

      const matchesArea =
        !area || (work.kind === "work" && work.areas.some((workArea) => workArea === area));

      const matchesYear = !year || String(work.year) === year;

      return matchesSearch && matchesArea && matchesYear;
    }).sort((a, b) => b.year - a.year);
  }, [items, search, area, year]);

  const visibleWorks = filteredWorks.slice(0, visibleCount);
  const hasMoreWorks = visibleCount < filteredWorks.length;

  function updateFilter(setFilter: (value: string) => void, value: string) {
    setFilter(value);
    setVisibleCount(WORKS_BATCH_SIZE);
  }

  function clearFilters() {
    setSearch("");
    setArea("");
    setYear("");
    setVisibleCount(WORKS_BATCH_SIZE);
  }

  return (
    <Section id={id} variant={variant} reveal="left">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        {children}

        <ArchiveFilters
          className="mt-8"
          searchLabel={searchLabel}
          search={search}
          onSearchChange={(value) => updateFilter(setSearch, value)}
          area={area}
          onAreaChange={(value) => updateFilter(setArea, value)}
          areaOptions={items.some((item) => item.kind === "work") ? areaOptions : undefined}
          year={year}
          onYearChange={(value) => updateFilter(setYear, value)}
          yearOptions={yearOptions}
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

        {filteredWorks.length === 0 ? (
          <EmptyState
            className="my-10"
            title={emptyTitle}
            description="Prova a modificare i filtri o i termini di ricerca."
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
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleWorks.map((work) => (
              <WorkCard
                key={work.id}
                work={work}
                onOpen={setActiveWork}
                showBadges={showBadges}
              />
            ))}
          </div>
        )}

        {hasMoreWorks && (
          <div className="mt-10 flex justify-center">
            <Button
              type="button"
              variant="secondary"
              color="blue"
              onClick={() =>
                setVisibleCount((current) => current + WORKS_BATCH_SIZE)
              }
            >
              {loadMoreLabel}
            </Button>
          </div>
        )}

        {activeWork && (
          <ArchiveDetailModal
            item={activeWork}
            onClose={() => setActiveWork(null)}
          />
        )}
      </Container>
    </Section>
  );
}