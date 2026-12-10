import { useId } from "react";
import { SearchInput, Select } from "@/components/ui";
import type { ArchiveFiltersProps } from "./ArchiveFilters.types";

export function ArchiveFilters({
  search,
  searchLabel = "Cerca un nostro lavoro",
  onSearchChange,

  area,
  onAreaChange,
  areaOptions,

  year,
  onYearChange,
  yearOptions,

  className = "",
}: ArchiveFiltersProps) {
  const id = useId();

  return (
    <div
      className={`
        grid
        gap-4
        md:grid-cols-2
        ${areaOptions && onAreaChange ? "xl:grid-cols-3" : "xl:grid-cols-2"}

        ${className}
      `}
    >
      <SearchInput
        id={`${id}-search`}
        label={searchLabel}
        value={search}
        onChange={onSearchChange}
        placeholder="Inizia a digitare..."
      />

      {areaOptions && onAreaChange && (
        <Select
          id={`${id}-area`}
          label="Filtra per ambito"
          options={areaOptions}
          value={area ?? ""}
          onChange={onAreaChange}
          placeholder="Seleziona ambito..."
        />
      )}

      {yearOptions && onYearChange && (
        <Select
          id={`${id}-year`}
          label="Filtra per anno"
          options={yearOptions}
          value={year ?? ""}
          onChange={onYearChange}
          placeholder="Seleziona anno..."
        />
      )}
    </div>
  );
}