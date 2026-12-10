import { Badge, Modal } from "@/components/ui";
import { workAreaConfig } from "@/data/workAreaConfig";
import { formatTagLabel } from "@/utils/formatTagLabel";
import { getTagColor } from "@/utils/getTagColor";
import type { ArchiveDetailModalProps } from "./ArchiveDetailModal.types";

interface DetailFieldProps {
  label: string;
  value?: string | string[];
}

function DetailField({ label, value }: DetailFieldProps) {
  const values = (Array.isArray(value) ? value : [value ?? ""])
    .filter((entry) => entry.trim() !== "");

  if (!values.length) return null;

  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-site-soft">
        {label}
      </dt>
      <dd className="mt-1 whitespace-pre-line text-sm font-medium text-site-muted">
        {values.length === 1 ? values[0] : (
          <ul className="list-disc space-y-1 pl-5">
            {values.map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)}
          </ul>
        )}
      </dd>
    </div>
  );
}

export function ArchiveDetailModal({ item, onClose }: ArchiveDetailModalProps) {
  return (
    <Modal
      open
      onClose={onClose}
      title={item.title}
      period={item.period ?? String(item.year)}
      description={<div className="whitespace-pre-line">{item.description}</div>}
      image={item.image}
      gallery={item.images}
      size="lg"
    >
      {item.kind === "work" && (
        <>
          {item.areas.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Ambiti di competenza">
              {item.areas.map((workArea) => {
                const area = workAreaConfig[workArea];
                return (
                  <Badge key={workArea} color={area.color} variant="filled" className="text-xs tracking-wider uppercase">
                    {area.label}
                  </Badge>
                );
              })}
            </div>
          )}
          {!!item.tags?.length && (
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Competenze trasversali">
              {item.tags.map((tag) => (
                <Badge key={tag} color={getTagColor(tag)} variant="outlined" className="text-sm">
                  <span className="sr-only">Tag: {formatTagLabel(tag)}</span>
                  <span aria-hidden="true">#{tag}</span>
                </Badge>
              ))}
            </div>
          )}
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <DetailField label="Titolo originale" value={item.originalTitle} />
            <DetailField label="Committente" value={item.client} />
            <DetailField label="Ente finanziatore" value={item.fundingBody} />
            <DetailField label="Programma di finanziamento" value={item.fundingProgram} />
            <DetailField label="Riferimenti" value={item.references} />
            <DetailField label="Partner" value={item.partners} />
            <DetailField label="Ruolo di TEA" value={item.role} />
          </dl>
        </>
      )}

      {item.kind === "experiment" && (
        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Sede dell’attività" value={item.location} />
          <DetailField label="Progetto di riferimento" value={item.relatedProject} />
          <DetailField label="Contesto dell’attività" value={item.context} />
        </dl>
      )}

      {!!item.links?.length && (
        <div className="mt-6 border-t border-site-border pt-5">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-site-soft">Collegamenti</h3>
          <ul className="mt-2 space-y-2">
            {item.links.map((link, index) => (
              <li key={`${index}-${link.url}`}>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-site-blue underline underline-offset-4">
                  {link.label} <span className="sr-only">(si apre in una nuova scheda)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Modal>
  );
}
