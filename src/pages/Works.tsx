import {
  Button,
  Container,
  PageHero,
  Section,
  SectionHeader,
  StatCounter,
} from "@/components/ui";
import { ArrowDown } from "lucide-react";
import testHero from "@/assets/images/decorative/testHero.webp";
import { works } from "@/data/works";
import { workStats } from "@/data/workStats";
import {
  Timeline,
  WorkArchive,
  ArchiveDetailModal,
} from "@/components/features";

const TIMELINE_LIMIT = 6;

const latestWorks = [...works]
  .sort((a, b) => b.year - a.year)
  .slice(0, TIMELINE_LIMIT);

export function Works() {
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
        title="I nostri lavori più recenti"
        description="Scopri alcuni dei nostri ultimi progetti e le attività che raccontano il nostro percorso di innovazione."
      />
    </div>

    <Timeline
  items={latestWorks}
  renderDetail={(item, onClose) => (
    <ArchiveDetailModal
      item={item}
      onClose={onClose}
    />
  )}
  autoScrollSpeed={20}
  loop={false}
  className="mt-10"
/>

    {works.length > TIMELINE_LIMIT && (
      <div className="mt-10 flex justify-center">
        <Button
          as="a"
          href="#archivio-lavori"
          variant="secondary"
          color="blue"
          className="gap-2"
        >
          Vedi gli altri lavori
          <ArrowDown size={18} aria-hidden="true" />
        </Button>
      </div>
    )}
  </Container>
</Section>

{/* //! ARCHIVIO */}
<WorkArchive
  id="archivio-lavori"
  items={works}
  description="Esplora il nostro archivio e scopri i progetti realizzati nel corso degli anni utilizzando il motore di ricerca e i filtri."
/>
    </>
  );
}
