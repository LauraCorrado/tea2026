import { Timeline, WorkArchive } from "@/components/features";
import {
  Container,
  PageHero,
  Section,
  SectionHeader,
  StatCounter,
} from "@/components/ui";
import testHero from "@/assets/images/decorative/testHero.webp";
import { works, workStats } from "@/data/works";

const archiveWorks = works.filter(
  (work) => !work.tags?.includes("Sperimentazione"),
);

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
              title="Lorem ipsum dolor sit amet"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scorri la linea del tempo per esplorare i contenuti."
            />
          </div>

          <Timeline
            items={archiveWorks}
            autoScrollSpeed={20}
            className="mt-10"
          />
        </Container>
      </Section>

      {/* //! ARCHIVIO */}
      <WorkArchive
        items={archiveWorks}
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utilizza i filtri per esplorare i contenuti disponibili."
      />
    </>
  );
}
