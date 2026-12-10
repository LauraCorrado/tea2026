import type { Work } from "@/types/work";
import testHero from "@/assets/images/decorative/testHero.webp";

// Immagine temporanea: sostituire con le immagini dei singoli lavori.
const placeholderImage: Work["image"] = {
  src: testHero,
  alt: "",
};

export const works: Work[] = [
  // 2026
  {
    id: "2026-biblioistmo-un-ponte-di-cultura",
    kind: "work",
    title: "BiblioIstmo: un ponte di cultura",
    year: 2026,
    period: "Novembre 2025 – maggio 2026",
    areas: [],
    tags: [
      "Digitalizzazione",
      "WebDevelopment",
      "CulturalHeritageTechnologies",
    ],
    client: "Comune di Marcellinara",
    fundingBody: "Regione Calabria",
    fundingProgram: "Fondo per lo Sviluppo e la Coesione (FSC) 2021–2027",
    references: [
      "Avviso pubblico “Misure di sostegno per Biblioteche e Archivi storici pubblici e privati – Annualità 2024” – DDG n. 16804/2024 e DDG n. 19193/2024 – Fondo per lo Sviluppo e la Coesione (FSC) 2021–2027 – Regione Calabria – Affidamento diretto MEPA, Trattativa n. 5798398",
    ],
    summary: "Digitalizzazione e valorizzazione online del patrimonio della Biblioteca Comunale “Tommaso Scalise” di Marcellinara.",
    description: `Intervento di digitalizzazione e valorizzazione del patrimonio della Biblioteca Comunale “Tommaso Scalise” di Marcellinara, realizzato nell’ambito del progetto BiblioIstmo: un ponte di cultura, finanziato dalla Regione Calabria con risorse FSC 2021–2027.

TEA ha curato la selezione dei volumi, la digitalizzazione mediante scanner planetario/overhead professionale CZUR ET24 Pro, l’editing e l’impaginazione dei materiali acquisiti. Sono stati digitalizzati 56 volumi per complessive 14.495 pagine, successivamente esportati in PDF ad alta risoluzione e predisposti per la consultazione online.

Il progetto ha inoltre previsto la progettazione e lo sviluppo di una web app per la consultazione del patrimonio librario, articolata in Biblioteca Digitale, catalogo completo e sezione dedicata allo Studio sul dialetto calabro di Francesco Scerbo, con sfogliatore digitale, ricerca, contenuti di approfondimento e materiali audio.

TEA ha infine svolto attività di supporto alla progettazione esecutiva dell’intervento e alla ricerca e selezione dei fornitori necessari alla sua realizzazione.`,
    image: placeholderImage,
    links: [
      {
        label: "Sito web",
        url: "https://biblioistmo.comune.marcellinara.cz.it/biblioistmo/",
        type: "website",
      },
    ],
  },
  {
    id: "2026-progetto-v-i-s-te-valorizzazione-e-implementazione-dei-servizi-bibliot",
    kind: "work",
    title: "V.I.S.TE – Valorizzazione e Implementazione dei Servizi biblioTEcari",
    year: 2026,
    period: "Ottobre 2025 – maggio 2026",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "WebDevelopment",
      "SoftwareDevelopment",
      "AllestimentiMultimediali",
      "DigitalDesign",
      "ProjectManagement",
      "CulturalHeritageTechnologies",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    fundingProgram: "Fondo per lo Sviluppo e la Coesione (FSC) 2021–2027 – Regione Calabria",
    references: [
      "Contratto del 2 ottobre 2025 – Avviso pubblico “Misure di sostegno per Biblioteche e Archivi storici pubblici e privati – Annualità 2024” – DDG n. 16804/2024 e DDG n. 19193/2024 – Fondo per lo Sviluppo e la Coesione (FSC) 2021–2027 – Regione Calabria",
    ],
    summary: "Digitalizzazione e valorizzazione di pergamene e incisioni storiche della Biblioteca Diocesana di Santa Severina.",
    description: `Intervento di digitalizzazione e valorizzazione del patrimonio documentario della Biblioteca Diocesana di Santa Severina, finalizzato alla conservazione, allo studio e alla fruizione digitale di pergamene e incisioni storiche.

TEA ha realizzato campagne di acquisizione multispettrale e ad alta definizione su pergamene databili tra il XV e il XVIII secolo, utilizzando riprese nel visibile, nell’infrarosso e in fluorescenza UV. Le immagini sono state successivamente elaborate e ricomposte digitalmente per la conservazione e per i diversi livelli di fruizione previsti dal progetto.

È stato inoltre sviluppato un catalogo virtuale in due versioni: un’applicazione locale per le postazioni multimediali del Polo, con immagini ad alta definizione, e una versione web con immagini ottimizzate per la consultazione online. TEA ha curato l’architettura del sistema, i contenuti, l’interfaccia grafica e la realizzazione del logo ufficiale del progetto.

L’attività ha compreso anche il supporto alla progettazione, al project management e alla ricerca dei fornitori necessari alla realizzazione degli interventi.`,
    image: placeholderImage,
    links: [
      {
        label: "Sito web",
        url: "https://www.museisantaseverina.it/viste/",
        type: "website",
      },
    ],
  },
  {
    id: "2026-la-sacra-scrittura-attraverso-le-opere-del-museo-dellarchivio-e-della",
    kind: "work",
    title: "La Sacra Scrittura attraverso le opere del Museo, dell’Archivio e della Biblioteca diocesani di Santa Severina",
    year: 2026,
    period: "Settembre 2025 – settembre 2026",
    areas: [],
    tags: [
      "ProjectManagement",
      "DigitalDesign",
      "AllestimentiMultimediali",
      "WebDevelopment",
      "VideoProduction",
      "ComunicazioneDigitale",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    references: [
      "Preventivo del 24 settembre 2025 – MAB 2025",
    ],
    summary: "Progettazione e realizzazione di un percorso virtuale dedicato alle opere legate alla Sacra Scrittura del Polo Diocesano di Santa Severina.",
    description: `Supporto alla progettazione e all’organizzazione del progetto integrato dedicato alla valorizzazione delle opere legate alla Sacra Scrittura conservate presso il Museo Diocesano, l’Archivio Storico Diocesano e la Biblioteca Storica Diocesana di Santa Severina.

TEA ha curato la costruzione della narrazione, la definizione del percorso virtuale, la progettazione grafica e lo sviluppo delle pagine web, realizzando una mostra virtuale fruibile sia online sia attraverso le postazioni multimediali del Polo.

Il progetto ha affiancato all’esposizione attività didattiche e iniziative rivolte a scuole e comunità, tra cui laboratori e rappresentazioni ispirate alle opere esposte. TEA ha inoltre curato la comunicazione digitale, la documentazione delle attività e la realizzazione di un video promozionale destinato al sito web e ai social media.`,
    image: placeholderImage,
    links: [
      {
        label: "Sito web",
        url: "https://www.museisantaseverina.it/la-bibbia-dipinta/",
        type: "website",
      },
    ],
  },
  {
    id: "2026-replica-tattile-multimaterica-dellopera-dipinto-argenteo-piegato-del-m",
    kind: "work",
    title: "Replica tattile multimaterica dell’opera “Dipinto argenteo piegato” di Cesare Berlingeri",
    year: 2026,
    period: "Dicembre 2025 – maggio 2026",
    areas: [
      "fruizione-accessibile",
    ],
    tags: [
      "CulturalHeritageTechnologies",
      "ArtigianatoArtistico",
    ],
    client: "Camera di Commercio di Catanzaro, Crotone e Vibo Valentia",
    references: [
      "Affidamento diretto – Determinazione del Segretario Generale, n. 2025000627 del 18/12/2025",
    ],
    summary: "Realizzazione di una replica tattile multimaterica dell’opera Dipinto argenteo piegato di Cesare Berlingeri, secondo il metodo AIVES®.",
    description: `Progettazione e realizzazione, secondo il metodo AIVES®, di una replica tattile multimaterica dell’opera Dipinto argenteo piegato (2009) del maestro Cesare Berlingeri, destinata al Limen Museo d’Arte, presso il Complesso Valentianum di Vibo Valentia.

L’intervento è stato finalizzato alla valorizzazione in chiave accessibile dell’opera, con particolare attenzione alla fruizione da parte delle persone cieche e ipovedenti.

Le attività hanno previsto lo studio delle caratteristiche formali e materiche dell’originale, l’analisi della tecnica artistica di Berlingeri e l’individuazione dei materiali e delle soluzioni realizzative più idonei a restituire la tridimensionalità, le pieghe, i rilievi e le differenti consistenze superficiali dell’opera.

La replica è stata progettata in scala ridotta, nel rispetto delle proporzioni dell’originale, per consentire un’esplorazione tattile completa e una lettura sequenziale della superficie.`,
    image: placeholderImage,
  },

  // 2025
  {
    id: "2025-progetto-restoration-week-innovation-and-sustainability",
    kind: "work",
    title: "Restoration Week – Innovation and Sustainability",
    year: 2025,
    period: "Giugno 2024 – giugno 2025",
    areas: [
      "edutainment-gamification",
    ],
    tags: [
      "DigitalDesign",
      "VideoProduction",
    ],
    client: "Assorestauro Servizi S.r.l.",
    fundingProgram: "PNRR – Transizione Ecologica Organismi Culturali e Creativi",
    references: [
      "Contratto del 30 giugno 2024 – Progetto TOCC0004030, CUP C87J23005440008",
    ],
    summary: "Produzione di contenuti audiovisivi per divulgare le buone pratiche di sostenibilità ed efficientamento energetico negli edifici storici.",
    description: `Realizzazione di contenuti audiovisivi per il progetto Restoration Week – Innovation and Sustainability, dedicato alla divulgazione delle buone pratiche di sostenibilità e di efficientamento energetico applicate agli edifici storici. Il progetto è stato finanziato nell’ambito del PNRR – Transizione Ecologica Organismi Culturali e Creativi.

TEA ha curato l’elaborazione dei contenuti e la realizzazione del video cartoon Restauro sostenibile: rispetta il passato, costruisce il futuro, rivolto principalmente a un pubblico giovane e concepito con una componente educativa e divulgativa. Il cartoon utilizza i personaggi originali Gaia e AIKey per affrontare i temi del restauro, dell’efficienza energetica e della sostenibilità ambientale attraverso una narrazione ambientata nel contesto del patrimonio storico.

L’attività ha compreso l’ideazione dei personaggi, lo storytelling, lo storyboard, il digital design e la produzione del video, oltre alla realizzazione di due spot promozionali di 30 secondi destinati alla comunicazione sui social media.`,
    image: placeholderImage,
  },
  {
    id: "2025-il-dono-larte-come-identita-della-comunita-dellarcidiocesi-di-crotone",
    kind: "work",
    title: "Il dono – L’arte come identità della comunità dell’Arcidiocesi di Crotone – Santa Severina",
    year: 2025,
    period: "Ottobre 2024 – giugno 2025",
    areas: [],
    tags: [
      "ProjectManagement",
      "AllestimentiMultimediali",
      "WebDevelopment",
      "ComunicazioneDigitale",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    references: [
      "Preventivo del 12 ottobre 2024 – MAB 2024",
    ],
    summary: "Supporto alla progettazione, all’organizzazione e alla fruizione digitale della mostra Il dono, nell’ambito del Giubileo 2025.",
    description: `Supporto alla progettazione e all’organizzazione della mostra Il dono – L’arte come identità della comunità dell’Arcidiocesi di Crotone – Santa Severina, realizzata nell’ambito del progetto nazionale CEI Nel tuo nome. L’arte parla di comunità, promosso in occasione del Giubileo 2025.

La mostra ha coinvolto il Museo Diocesano, l’Archivio Storico Diocesano e la Biblioteca Storica Diocesana di Santa Severina, insieme ad alcune parrocchie dell’Arcidiocesi, con un percorso espositivo articolato in sei aree tematiche e dedicato al rapporto tra patrimonio culturale, comunità e interventi di conservazione e valorizzazione sostenuti anche attraverso i fondi dell’8x1000.

TEA ha curato il supporto organizzativo, la costruzione della narrazione, la realizzazione dei contenuti virtuali e della mostra diffusa sul web, oltre ai materiali grafici e alle attività di comunicazione digitale. Il progetto ha previsto anche la produzione di contenuti video e la promozione attraverso sito web e social media.`,
    image: placeholderImage,
  },
  {
    id: "2025-mitica-multisensorialita-e-tecnologia-per-laccessibilita-di-cultura-e",
    kind: "work",
    title: "MITICA – MultIsensorialità e Tecnologia per l’accessIbilità di Cultura e nAtura",
    year: 2025,
    period: "Maggio – dicembre 2025",
    areas: [
      "fruizione-accessibile",
    ],
    tags: [
      "Ricerca&Sviluppo",
      "ProjectManagement",
      "DataAnalyticsStatistics",
      "AllestimentiMultimediali",
      "VideoProduction",
      "DigitalDesign",
      "CulturalHeritageTechnologies",
      "ArtigianatoArtistico",
      "DigitalFabrication",
      "VisualStorytelling",
    ],
    client: "Università degli Studi della Basilicata",
    fundingProgram: "Tech4You – PNRR Missione 4, Componente 2, Investimento 1.5",
    references: [
      "Decreto del Direttore del DIUSS Rep. n. 21/2025, prot. n. 96 del 16 gennaio 2025 – Programma Tech4You, PNRR Missione 4, Componente 2, Investimento 1.5 – CUP C43C22000400006",
    ],
    partners: [
      "Applicon S.r.l.",
    ],
    role: "Coordinamento scientifico e progettuale",
    summary: "Ricerca e sviluppo di soluzioni tecnologiche per l’accessibilità del patrimonio culturale e naturalistico.",
    description: `Progetto di ricerca e sviluppo finalizzato alla sperimentazione di soluzioni tecnologiche per migliorare l’accessibilità del patrimonio culturale e naturalistico da parte di persone cieche e ipovedenti, finanziato nell’ambito del programma PNRR Tech4You – Technologies for Climate Change Adaptation and Quality of Life Improvement.

MITICA, coordinato da TEA in partenariato con Applicon S.r.l., ha sviluppato due linee di ricerca: un sistema multisensoriale per la fruizione di opere d’arte, basato sull’esplorazione tattile e sull’integrazione di stimoli sonori, olfattivi e tattili, e un’audioguida subacquea indossabile destinata a subacquei ciechi e ipovedenti.

TEA ha curato il coordinamento scientifico e progettuale, la definizione delle specifiche, la progettazione e prototipazione del sistema multisensoriale, la sperimentazione con gli utenti e l’analisi dei risultati. Le attività hanno compreso anche la progettazione e realizzazione dell’identità visiva e del logo, dei contenuti multimediali e del sito web accessibile dedicato al progetto.`,
    image: placeholderImage,
  },

  // 2024
  {
    id: "2024-personaggi-storie-e-opere-linquisizione-nellarcidiocesi-di-crotone-san",
    kind: "work",
    title: "Personaggi, storie e opere: l’Inquisizione nell’Arcidiocesi di Crotone – Santa Severina",
    year: 2024,
    period: "Ottobre 2023 – settembre 2024",
    areas: [],
    tags: [
      "DigitalDesign",
      "ProjectManagement",
      "AllestimentiMultimediali",
      "WebDevelopment",
      "VisualStorytelling",
      "Digitalizzazione",
      "VideoProduction",
      "SocialMediaManagement",
      "CulturalHeritageTechnologies",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    references: [
      "Preventivi del 25 settembre 2023 – Progetto integrato MAB, annualità 2023 (CEI).",
    ],
    summary: "Valorizzazione del patrimonio diocesano attraverso la ricostruzione delle vicende dell’Inquisizione e del rogo dei libri proibiti del 1600.",
    description: `Progetto finalizzato alla valorizzazione del patrimonio storico, archivistico e bibliografico del Polo Diocesano di Santa Severina, attraverso la ricostruzione delle vicende legate all’Inquisizione e, in particolare, al rogo dei libri proibiti del 6 gennaio 1600.

TEA ha curato la ricerca storico-documentale, attraverso l’analisi di fonti conservate presso l’Archivio e la Biblioteca Diocesana e la Biblioteca Apostolica Vaticana, elaborando una narrazione incentrata sulle figure del cardinale Giulio Antonio Santoro e degli arcivescovi Francesco Antonio Santoro e Alfonso Pisani.

Le attività hanno compreso la realizzazione di un percorso virtuale, fruibile tramite il sito web dedicato e gli allestimenti multimediali del Polo, e del fumetto Un rogo di libri proibiti a Santa Severina, illustrato da Stefano Orsetti e rivolto soprattutto al pubblico più giovane.

TEA ha inoltre supportato l’organizzazione della mostra e della rievocazione storica del rogo, tenutesi il 21 settembre 2024, curando la produzione di un video promozionale e la comunicazione attraverso il web e i social media.

L’incarico ha incluso il supporto alla redazione della proposta progettuale e alla rendicontazione delle attività.`,
    image: placeholderImage,
  },
  {
    id: "2024-gamification-edutainment-imparare-divertendosi",
    kind: "work",
    title: "Imparare divertendosi!",
    year: 2024,
    period: "Novembre 2023 – marzo 2024",
    areas: [
      "edutainment-gamification",
    ],
    tags: [
      "DigitalDesign",
      "SoftwareDevelopment",
      "CulturalHeritageTechnologies",
    ],
    client: "Museo Diocesano Matronei di Altamura (MuDiMa), Bari",
    references: [
      "Preventivo del 17 novembre 2023.",
    ],
    summary: "Sviluppo di MuDiMa Games: quiz, memory e puzzle dedicati alle collezioni del Museo Diocesano Matronei di Altamura.",
    description: `Progettazione e sviluppo di MuDiMa Games, un applicativo ludico-didattico finalizzato alla valorizzazione del patrimonio storico e artistico del Museo Diocesano Matronei di Altamura, attraverso esperienze di apprendimento interattive rivolte principalmente al pubblico più giovane.

L’applicativo comprende tre minigiochi – Quiz, Memory e Puzzle – basati sulle opere e sui manufatti conservati presso il museo, concepiti per stimolare la memoria, la capacità di osservazione e la conoscenza delle collezioni museali.

TEA ha curato la progettazione dell’interfaccia grafica, lo sviluppo delle meccaniche di gioco e la creazione di una mascotte ispirata al logo del museo, che accompagna gli utenti durante l’esperienza ludico-didattica.

L’applicativo è stato distribuito come software eseguibile per Windows (.exe), destinato alla fruizione attraverso le postazioni multimediali del museo.`,
    image: placeholderImage,
  },

  // 2023
  {
    id: "2023-dalla-carta-allimmagine-santa-anastasia-tra-arte-liturgia-e-devozione",
    kind: "work",
    title: "Dalla carta all’immagine: Santa Anastasia tra arte, liturgia e devozione",
    year: 2023,
    period: "Ottobre 2022 – luglio 2023",
    areas: [
      "imaging-multispettrale",
      "edutainment-gamification",
    ],
    tags: [
      "Digitalizzazione",
      "WebDevelopment",
      "SoftwareDevelopment",
      "DigitalDesign",
      "AllestimentiMultimediali",
      "VisualStorytelling",
      "VideoProduction",
      "SocialMediaManagement",
      "CulturalHeritageTechnologies",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    references: [
      "Preventivi del 14 ottobre 2022 – Progetto integrato MAB, annualità 2022 (CEI).",
    ],
    summary: "Percorso digitale e didattico dedicato a Santa Anastasia, alla sua iconografia e alle tradizioni liturgiche e devozionali.",
    description: `Progetto sviluppato in continuità con la precedente iniziativa Lux in arcana, finalizzato alla valorizzazione del patrimonio culturale del Polo Diocesano di Santa Severina attraverso un percorso dedicato alla figura di Santa Anastasia, alla sua iconografia e alle tradizioni liturgiche e devozionali.

TEA ha curato lo studio dei manufatti, la creazione della narrazione e le indagini multispettrali su opere d’arte e documenti storici, coinvolgendo direttamente le scolaresche attraverso laboratori didattici. È stato inoltre sviluppato l’applicativo Impariamo giocando!, comprendente quattro minigiochi interattivi installati sul tavolo multimediale del Polo.

Le attività hanno previsto la realizzazione di un sito web dedicato al percorso virtuale e la predisposizione di contenuti per i podcast, incentrati sull’identificazione storica della Santa, sul culto delle reliquie, sulle tradizioni popolari e sul rapporto con la liturgia del Natale. L’iniziativa ha portato alla realizzazione di due videointerviste con il coinvolgimento degli studenti.

TEA ha infine curato la comunicazione e la promozione del progetto attraverso la produzione di uno spot, una galleria fotografica e la diffusione di contenuti sui social media.`,
    image: placeholderImage,
  },
  {
    // TODO: Verificare la durata e la data di consegna rispetto alla proposta del 18 maggio 2023.
    id: "2023-opera-multimaterica-e-multisensoriale-del-mosaico-la-battaglia-di-isso",
    kind: "work",
    title: "Opera multimaterica e multisensoriale del mosaico “La battaglia di Isso”",
    year: 2023,
    period: "Marzo – maggio 2023",
    areas: [
      "fruizione-accessibile",
    ],
    tags: [
      "CulturalHeritageTechnologies",
      "ArtigianatoArtistico",
      "AllestimentiMultimediali",
      "VisualStorytelling",
      "VideoProduction",
    ],
    client: "Museo Archeologico Nazionale di Napoli (MANN)",
    references: [
      "Ordine diretto di acquisto n. 4751625 – Mercato Elettronico della Pubblica Amministrazione (MEPA).",
    ],
    partners: [
      "Omniarch S.a.s.",
    ],
    role: "Capofila",
    summary: "Realizzazione, secondo il metodo AIVES®, di una versione multimaterica e multisensoriale del Mosaico di Alessandro per il MANN.",
    description: `Progettazione e realizzazione, secondo il metodo AIVES®, di una versione multimaterica e multisensoriale del Mosaico di Alessandro, noto anche come La battaglia di Isso, proveniente dalla Casa del Fauno di Pompei e conservato presso il Museo Archeologico Nazionale di Napoli, nell’ambito della mostra “Alessandro Magno e l’Oriente”.

La progettazione ha affrontato la complessità compositiva e le notevoli dimensioni dell’opera originale attraverso un processo di sintesi dell’immagine, finalizzato a renderne i contenuti comprensibili mediante l’esplorazione tattile, preservandone gli elementi narrativi e iconografici essenziali.

Il progetto ha previsto l’integrazione della replica multimaterica con sensoristica, dispositivi per la generazione di stimoli sensoriali e contenuti audiovisivi dedicati, articolati nelle tre modalità di fruizione del sistema AIVES®: descrittiva, emozionale e curiosità.

L’intervento è stato sviluppato in collaborazione con Omniarch S.a.s., con TEA nel ruolo di capofila, per favorire una fruizione accessibile e inclusiva dell’opera, con particolare attenzione alle persone cieche e ipovedenti.`,
    image: placeholderImage,
  },

  // 2022
  {
    id: "2022-lux-in-arcana-personaggi-segni-e-simboli-nascosti-nel-polo-culturale-i",
    kind: "work",
    title: "Lux in arcana: personaggi, segni e simboli nascosti nel Polo Culturale Integrato di Santa Severina",
    year: 2022,
    period: "Ottobre 2021 – luglio 2022",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Digitalizzazione",
      "WebDevelopment",
      "DigitalDesign",
      "AllestimentiMultimediali",
      "VideoProduction",
      "VisualStorytelling",
      "CulturalHeritageTechnologies",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    references: [
      "Preventivi del 9 ottobre 2021 – Progetto integrato MAB, annualità 2021 (CEI).",
    ],
    summary: "Indagini multispettrali e mostra virtuale per la scoperta dei particolari nascosti nelle opere e nei documenti del Polo Diocesano di Santa Severina.",
    description: `Progetto finalizzato alla valorizzazione del patrimonio culturale del Museo, dell’Archivio e della Biblioteca Storica Diocesana di Santa Severina, attraverso la scoperta e la divulgazione di particolari nascosti mediante tecniche di imaging multispettrale e strumenti di fruizione digitale.

TEA ha curato lo studio e la selezione dei manufatti, la progettazione dei percorsi tematici e la creazione dei contenuti narrativi. Le indagini multispettrali, condotte nell’aprile 2022 su dipinti, pergamene e incisioni mediante acquisizioni nel visibile, nell’infrarosso e in fluorescenza ultravioletta, hanno consentito di evidenziare date, firme, stemmi e iscrizioni difficilmente leggibili a occhio nudo. Durante le acquisizioni sono stati realizzati laboratori didattici con il coinvolgimento diretto degli studenti.

I risultati delle indagini sono confluiti in una mostra virtuale, fruibile attraverso il sito web del Polo e il tavolo multimediale touch screen del Museo Diocesano. L’utilizzo di QR Code associati ai manufatti esposti ha permesso di integrare il percorso museale fisico con quello digitale.

Le attività di comunicazione e promozione hanno compreso la produzione di un video di backstage, di un trailer e l’organizzazione del concorso “Un video per sempre!”, rivolto alle scuole della Calabria e ai visitatori, finalizzato a raccontare l’esperienza di visita attraverso contenuti audiovisivi.`,
    image: placeholderImage,
    links: [
      {
        label: "Trailer",
        url: "https://youtu.be/0ajay2ICY6c",
        type: "video",
      },
      {
        label: "Video di backstage",
        url: "https://youtu.be/e7KlTqqmEbg",
        type: "video",
      },
    ],
  },
  {
    id: "2022-il-racconto-della-storia-un-viaggio-nel-tempo-tra-i-tesori-del-polo-di",
    kind: "work",
    title: "Il Racconto della storia – Un viaggio nel tempo tra i tesori del Polo Diocesano di Lamezia Terme",
    year: 2022,
    period: "Ottobre 2021 – ottobre 2022",
    areas: [
      "edutainment-gamification",
    ],
    tags: [
      "DigitalDesign",
      "VideoProduction",
      "SoftwareDevelopment",
      "VisualStorytelling",
      "CulturalHeritageTechnologies",
    ],
    client: "Diocesi di Lamezia Terme",
    references: [
      "Preventivi del 18 ottobre 2021 – Progetto integrato MAB, annualità 2021 (CEI).",
    ],
    summary: "Valorizzazione del patrimonio culturale del Polo Diocesano di Lamezia Terme attraverso giochi didattici, una mascotte e contenuti audiovisivi.",
    description: `Progetto finalizzato alla valorizzazione del patrimonio storico, artistico, archivistico e bibliografico del Polo Diocesano di Lamezia Terme, attraverso strumenti multimediali e attività ludico-didattiche rivolte a un pubblico diversificato, con particolare attenzione agli studenti.

Il progetto è incentrato sulla ricostruzione della storia della Diocesi lametina attraverso una narrazione cronologica che mette in relazione personaggi, luoghi, opere d’arte e documenti storici custoditi presso il Museo, l’Archivio e la Biblioteca Diocesana.

TEA ha curato la realizzazione di giochi didattici multimediali, concepiti per favorire l’apprendimento attraverso il gioco e avvicinare i più giovani alla conoscenza del patrimonio culturale locale.

Le attività di comunicazione e promozione hanno compreso l’ideazione e la realizzazione grafica della mascotte del Polo, quale elemento identitario e strumento di coinvolgimento del pubblico, e la produzione di uno spot promozionale destinato alla diffusione attraverso il web e i canali social.`,
    image: placeholderImage,
  },

  // 2021
  {
    id: "2021-il-polo-diocesano-di-santa-severina-si-racconta-parole-immagini-e-suon",
    kind: "work",
    title: "Il Polo diocesano di Santa Severina si racconta: parole, immagini e suoni",
    year: 2021,
    period: "Ottobre 2020 – maggio 2021",
    areas: [
      "edutainment-gamification",
    ],
    tags: [
      "DigitalDesign",
      "AllestimentiMultimediali",
      "WebDevelopment",
      "SoftwareDevelopment",
      "VisualStorytelling",
      "VideoProduction",
      "CulturalHeritageTechnologies",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    references: [
      "Preventivi del 14 ottobre 2020, prot. n. 6/2020 e n. 7/2020 – Progetto integrato MAB, annualità 2020 (CEI).",
    ],
    summary: "Valorizzazione del Polo Culturale Diocesano di Santa Severina attraverso percorsi narrativi, contenuti multimediali e giochi didattici.",
    description: `Progetto finalizzato alla valorizzazione integrata del patrimonio storico, artistico, archivistico e bibliografico del Polo Culturale Diocesano di Santa Severina, attraverso l’impiego di tecnologie multimediali, tecniche di digital storytelling e strumenti di edutainment, con particolare attenzione al coinvolgimento del pubblico in età scolare.

TEA ha curato l’analisi della storia della diocesi e delle collezioni dei tre istituti culturali – Museo, Archivio e Biblioteca – e la progettazione dei contenuti narrativi e didattici relativi a tre itinerari tematici:

• La diocesi si racconta: un viaggio lungo mille anni;

• I tesori del Museo Diocesano;

• L’Archivio e la Biblioteca, custodi di storie.

Nell’ambito del progetto è stato sviluppato GAME LABS, un applicativo ludico-didattico realizzato mediante Unity Engine e il linguaggio di programmazione C#, fruibile attraverso una postazione touch screen e disponibile in italiano e in inglese. L’applicativo integra tre minigiochi – Completa la frase, Raccogli i tesori! e A domanda rispondi – arricchiti da animazioni grafiche e contenuti sonori, concepiti per favorire l’apprendimento attraverso il gioco.

TEA ha inoltre ideato e realizzato due mascotte rappresentative dell’identità culturale di Santa Severina: una spilla animata, ispirata alla preziosa spilla da piviale conservata presso il Museo Diocesano, e un giovane paggetto medievale, la cui livrea richiama lo stemma del borgo. I due personaggi, denominati rispettivamente Gelsomino e Soldier, accompagnano gli utenti durante l’esperienza ludico-didattica.

Per la scelta dei nomi delle mascotte è stato organizzato il concorso “Dacci un nome!”, rivolto agli alunni delle scuole primarie e secondarie di primo grado della Calabria. TEA ha curato la comunicazione dell’iniziativa, la produzione del materiale grafico e promozionale, i rapporti con gli istituti scolastici e la realizzazione delle targhe premio e degli attestati di partecipazione.

Le attività hanno compreso anche la realizzazione del sito web e la produzione di uno spot promozionale dedicato al Polo Culturale Integrato e ai laboratori didattici.`,
    image: placeholderImage,
    links: [
      {
        label: "Trailer",
        url: "https://www.youtube.com/watch?v=InCfMp5-xuM",
        type: "video",
      },
    ],
  },
  {
    id: "2021-i-tesori-delle-cattedrali",
    kind: "work",
    title: "I tesori delle Cattedrali",
    year: 2021,
    period: "Dicembre 2020 – agosto 2021",
    areas: [
      "edutainment-gamification",
    ],
    tags: [
      "ProjectManagement",
      "AllestimentiMultimediali",
      "SocialMediaManagement",
      "WebDevelopment",
      "DigitalDesign",
      "SoftwareDevelopment",
      "VisualStorytelling",
      "DataAnalyticsStatistics",
      "CulturalHeritageTechnologies",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    fundingProgram: "P.A.C. Calabria 2014–2020, Asse 6, Azione 6.7.1",
    references: [
      "Lettera d’incarico prot. n. 246 ARC/UT – P.A.C. Calabria 2014–2020, Asse 6, Azione 6.7.1 – CUP J19D19000360002.",
    ],
    summary: "Mostra e itinerario culturale dedicati alle cattedrali e alle antiche sedi diocesane dell’Arcidiocesi di Crotone – Santa Severina.",
    description: `Progetto finalizzato alla valorizzazione del patrimonio storico, artistico e architettonico delle cattedrali di Crotone e Santa Severina e delle antiche sedi diocesane di Belcastro, Cerenzia, Isola Capo Rizzuto, Strongoli e Umbriatico, attraverso una mostra allestita presso il Museo Diocesano di Santa Severina dal 3 luglio al 31 agosto 2021 e un itinerario culturale diffuso sul territorio.

TEA ha curato la redazione della proposta progettuale, la pianificazione e il monitoraggio delle attività, supportando la committenza nella gestione del budget, nel coordinamento dei fornitori e nella rendicontazione.

Le attività hanno compreso la progettazione dell’identità visiva della mostra, con la realizzazione del logo, della brochure bilingue, della locandina e di sette pannelli informativi, oltre alla campagna fotografica delle cattedrali e dei manufatti artistici e alla successiva elaborazione delle immagini.

TEA ha realizzato un sito web in italiano e inglese e un itinerario virtuale con mappa interattiva, fruibile attraverso totem touch screen. È stato inoltre sviluppato il gioco didattico “Mistero al Museo”, una caccia al tesoro che integra strumenti digitali, mappe illustrate ed enigmi, invitando i visitatori a esplorare le sale del museo e a osservare attentamente le opere esposte.

L’incarico ha incluso la gestione della campagna di comunicazione e promozione attraverso il web, i social media e la stampa, nonché la valutazione dei risultati mediante la predisposizione di questionari di gradimento, la raccolta e l’analisi statistica dei dati.`,
    image: placeholderImage,
    links: [
      {
        label: "Sito web",
        url: "https://www.museisantaseverina.it/cattedrali/",
        type: "website",
      },
    ],
  },
  {
    id: "2021-sit-in",
    kind: "work",
    title: "Sit-IN – WebGIS del Comune di Marcellinara",
    year: 2021,
    period: "Gennaio – maggio 2021",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
      "WebDevelopment",
      "DataAnalyticsStatistics",
    ],
    client: "Comune di Marcellinara",
    references: [
      "Trattativa MEPA n. 1084996.",
    ],
    summary: "Progettazione e realizzazione di un sistema informativo territoriale su piattaforma WebGIS per il Comune di Marcellinara, finalizzato alla raccolta, alla sistematizzazione e alla consultazione di dati territoriali aperti provenienti da diverse fonti.",
    description: `Progettazione e realizzazione di un sistema informativo territoriale su piattaforma WebGIS per il Comune di Marcellinara, finalizzato alla raccolta, alla sistematizzazione e alla consultazione di dati territoriali aperti provenienti da diverse fonti.

Il sistema consente la visualizzazione di diversi livelli informativi sovrapposti all’ortofoto digitale, organizzati in cinque tematismi: uso del suolo, dissesto idrogeologico, vincoli paesaggistici, piano regolatore generale e mappe catastali.

La piattaforma integra inoltre una sezione informativa dedicata alla consultazione dei metadati, delle fonti e al download delle risorse disponibili.

Il sistema di riferimento cartografico adottato è il WGS84 – UTM Fuso 33 Nord (EPSG:32633).

L’intervento è finalizzato a facilitare l’accesso alle informazioni territoriali, fornendo uno strumento di supporto alla conoscenza, alla gestione e alla pianificazione del territorio comunale.`,
    image: placeholderImage,
  },

  // 2019
  {
    id: "2019-smily-smart-innovative-library",
    kind: "work",
    title: "SMILY – Smart Innovative Library",
    year: 2019,
    period: "Gennaio – agosto 2019",
    areas: [
      "edutainment-gamification",
    ],
    tags: [
      "AllestimentiMultimediali",
      "WebDevelopment",
      "SoftwareDevelopment",
    ],
    client: "Comune di Marcellinara",
    fundingBody: "Regione Calabria",
    fundingProgram: "P.A.C. Calabria 2014/2020, Azione 6.7.1",
    references: [
      "Preventivo del 28 gennaio 2019 – P.A.C. Calabria 2014/2020, Azione 6.7.1",
    ],
    summary: "Progetto finalizzato alla valorizzazione e alla fruizione della Biblioteca Comunale di Marcellinara attraverso strumenti digitali, contenuti multimediali e attività didattiche interattive, finanziato dalla Regione Calabria nell’ambito del P.A.C. 2014/2020 – Azione 6.7.1.",
    description: `Progetto finalizzato alla valorizzazione e alla fruizione della Biblioteca Comunale di Marcellinara attraverso strumenti digitali, contenuti multimediali e attività didattiche interattive, finanziato dalla Regione Calabria nell’ambito del P.A.C. 2014/2020 – Azione 6.7.1.

L’intervento ha previsto la realizzazione di una postazione multimediale interattiva, giochi didattici e contenuti rivolti in particolare ai bambini e ai giovani, con l’obiettivo di rendere la biblioteca uno spazio più accessibile, partecipativo e adatto ad attività di apprendimento e divulgazione. La proposta comprendeva anche servizi di catalogazione, digitalizzazione e iniziative di animazione culturale.

TEA ha inoltre realizzato il sito web del progetto e sviluppato i contenuti digitali connessi alle attività della biblioteca, integrando componenti informative, ludico-didattiche e multimediali.`,
    image: placeholderImage,
    links: [
      {
        label: "Sito web",
        url: "https://www.teaprogetti.com/marcellinara",
        type: "website",
      },
    ],
  },
  {
    id: "2019-aives-arte-e-innovazione-visioni-emozioni-sensazioni",
    kind: "work",
    title: "AIVES – Arte e Innovazione Visioni Emozioni Sensazioni",
    year: 2019,
    period: "Dicembre 2017 – novembre 2019",
    areas: [
      "fruizione-accessibile",
    ],
    tags: [
      "Ricerca&Sviluppo",
      "DataAnalyticsStatistics",
      "AllestimentiMultimediali",
      "VideoProduction",
      "DigitalDesign",
      "CulturalHeritageTechnologies",
      "ArtigianatoArtistico",
      "DigitalFabrication",
      "VisualStorytelling",
      "ProjectManagement",
    ],
    fundingBody: "Regione Calabria",
    fundingProgram: "POR Calabria FESR-FSE 2014–2020, Asse I – Promozione della ricerca e dell’innovazione, Azione 1.2.2",
    references: [
      "Decreto n. 11273 del 12 ottobre 2017 – POR Calabria FESR-FSE 2014–2020, Asse I – Promozione della ricerca e dell’innovazione, Azione 1.2.2 – CUP J68C17000080006",
    ],
    partners: [
      "Università della Calabria – Dipartimento di Ingegneria Meccanica, Energetica e Gestionale (DIMEG)",
      "Omniarch",
      "Studio Rubino",
      "IRIFOR – Istituto per la Ricerca, la Formazione e la Riabilitazione",
    ],
    role: "Capofila del partenariato.",
    summary: "Progetto di ricerca e sviluppo per la fruizione multisensoriale e accessibile del patrimonio culturale.",
    description: `Progetto di ricerca e sviluppo finalizzato alla definizione di metodologie e tecnologie innovative per la fruizione multisensoriale del patrimonio culturale, con particolare attenzione all’accessibilità per le persone cieche e ipovedenti.

AIVES nasce con l’obiettivo di superare una concezione prevalentemente visiva della fruizione artistica, attraverso la traduzione di opere d’arte e manufatti culturali in rappresentazioni multisensoriali capaci di trasmettere informazioni, sensazioni ed emozioni.

Le attività di ricerca hanno riguardato lo studio degli algoritmi di segmentazione delle immagini, la definizione di tassonomie dei materiali e degli effetti sensoriali, lo sviluppo di texture tattili, sistemi di rilevamento del tocco e moduli sensoriali, nonché la progettazione di uno Scene Editor, strumento software destinato alla codifica delle opere e all’associazione delle loro diverse componenti con materiali ed effetti sensoriali. Il progetto ha compreso anche uno studio di fattibilità per un sistema di movimentazione in grado di rendere fruibili più opere attraverso un’unica postazione.

La ricerca ha adottato un approccio ispirato allo User Centred Design, prevedendo il coinvolgimento diretto degli utenti nella definizione delle specifiche, nella valutazione delle texture tattili e degli stimoli sensoriali e nella sperimentazione delle opere multisensoriali.

TEA ha curato la direzione scientifica e il coordinamento generale del progetto, contribuendo allo studio delle tecniche statistiche di elaborazione delle immagini, alla definizione delle metodologie di traduzione multisensoriale, alla progettazione dello Scene Editor, alla realizzazione dei contenuti multimediali e alle attività di sperimentazione e analisi dei risultati.

Dai risultati di questo progetto ha preso forma AIVES®, oggi uno dei prodotti di punta di TEA: un metodo di progettazione e un sistema tecnologico proprietario per la fruizione multisensoriale, accessibile e inclusiva del patrimonio culturale, ulteriormente sviluppato e perfezionato negli anni successivi.`,
    image: placeholderImage,
    links: [
      {
        label: "Sito web",
        url: "https://www.aives.eu/",
        type: "website",
      },
    ],
  },
  {
    // TODO: Scheda accorpata; mantenuto un ID del dataset precedente.
    id: "2019-digi-arch-digital-archive",
    kind: "work",
    title: "DI-ARCH – Digital Archive e IN-LIB – Innovative Library",
    year: 2019,
    period: "Maggio – agosto 2019",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Digitalizzazione",
      "RestauroVirtuale",
      "AllestimentiMultimediali",
      "SoftwareDevelopment",
      "WebDevelopment",
      "CulturalHeritageTechnologies",
      "DigitalDesign",
      "ProjectManagement",
    ],
    client: "Arcidiocesi di Crotone – Santa Severina",
    fundingBody: "Regione Calabria",
    fundingProgram: "P.A.C. 2014–2020, Azione 6.7.1 – Interventi per la tutela, la valorizzazione e la messa in rete del patrimonio culturale, materiale e immateriale",
    references: [
      "DI-ARCH: lettera d’incarico del 20 maggio 2019 – CUP J19F19000080009.",
      "IN-LIB: lettera d’incarico del 6 maggio 2019 – CUP J19F18001400009.",
    ],
    summary: "Digitalizzazione e valorizzazione del patrimonio archivistico e bibliografico dell’Arcidiocesi di Crotone – Santa Severina.",
    description: `Interventi di digitalizzazione, conservazione digitale e valorizzazione del patrimonio archivistico e bibliografico dell’Arcidiocesi di Crotone – Santa Severina, finanziati dalla Regione Calabria nell’ambito del P.A.C. 2014–2020, Azione 6.7.1 – Interventi per la tutela, la valorizzazione e la messa in rete del patrimonio culturale, materiale e immateriale.

Le attività si sono articolate in due progetti complementari.

DI-ARCH – Digital Archive

Digitalizzazione e restauro virtuale di 22 pergamene antiche conservate presso l’Archivio Storico Diocesano di Santa Severina, databili tra il XII e il XIX secolo, tra cui la bolla di papa Lucio III del 1184.

Le acquisizioni, condotte mediante tecniche non invasive di imaging multispettrale con camera CCD e fotografia digitale ad alta risoluzione, hanno prodotto complessivamente 308 immagini nelle bande del visibile, dell’infrarosso e in fluorescenza ultravioletta.

Le immagini sono state sottoposte a operazioni di mosaicatura, scontornatura e restauro virtuale, finalizzate al miglioramento della leggibilità dei documenti, e successivamente organizzate in un applicativo multimediale che consente la consultazione delle pergamene e il confronto tra le diverse acquisizioni spettrali.

IN-LIB – Innovative Library

Digitalizzazione ad alta risoluzione del patrimonio librario della Biblioteca Storica Diocesana, con particolare riferimento all’incunabolo del 1476 contenente il commento alle leggi clementine e a una raccolta di incisioni tratte da volumi antichi.

Le attività hanno compreso l’integrazione delle acquisizioni dell’incunabolo già disponibili, la digitalizzazione delle incisioni, l’elaborazione delle immagini mediante tecniche di restauro virtuale e lo sviluppo di uno sfogliatore digitale per la consultazione dei volumi e delle immagini.

Attività trasversali ai due progetti

TEA ha realizzato una postazione multimediale interattiva presso il Museo Diocesano di Santa Severina, articolata in tre sezioni dedicate all’Arcidiocesi, alla Biblioteca Storica e all’Archivio Storico. L’applicativo integra contenuti storico-culturali, strumenti di consultazione del patrimonio digitalizzato e giochi didattici interattivi, tra cui quiz, puzzle e attività di associazione delle immagini.

Gli interventi hanno inoltre compreso la progettazione dell’identità visiva e dei loghi dei due progetti, la realizzazione di pagine web dedicate e il supporto all’Arcidiocesi nelle attività di redazione progettuale e rendicontazione.`,
    image: placeholderImage,
    links: [
      {
        label: "Sito web",
        url: "http://www.teaprogetti.com/arcidiocesi-crotone-santaseverina/",
        type: "website",
      },
    ],
  },

  // 2018
  {
    // TODO: Scheda accorpata; mantenuto un ID del dataset precedente.
    id: "2018-vibo-in-scena-i-annualita",
    kind: "work",
    title: "Vibo in scena – I e II annualità",
    year: 2018,
    period: "Giugno 2017 – aprile 2018",
    areas: [],
    tags: [
      "ProjectManagement",
      "DigitalDesign",
      "WebDevelopment",
      "Comunicazione",
    ],
    client: "Amministrazione Comunale di Vibo Valentia",
    references: [
      "Determinazione n. 754 del 16 giugno 2017 e successivi incarichi",
    ],
    summary: "Attività di progettazione, comunicazione e sviluppo web realizzate nell’ambito delle due annualità di Vibo in scena, iniziativa culturale promossa dal Comune di Vibo Valentia per la valorizzazione della memoria storica e dell’identità culturale della città.",
    description: `Attività di progettazione, comunicazione e sviluppo web realizzate nell’ambito delle due annualità di Vibo in scena, iniziativa culturale promossa dal Comune di Vibo Valentia per la valorizzazione della memoria storica e dell’identità culturale della città.

Per la I annualità, TEA ha contribuito alla progettazione, alla realizzazione e alla promozione della mostra multimediale Vibo in Scena. Memoria e Territorio, ospitata a Palazzo Gagliardi dall’8 febbraio al 31 marzo 2018 e dedicata a cento anni di storia cittadina attraverso fotografie d’epoca.

TEA ha curato le pagine web e la brochure interattiva, i materiali digitali di comunicazione, i comunicati stampa, la documentazione fotografica e video e la rassegna stampa. Ha inoltre predisposto il questionario di soddisfazione dei visitatori, elaborato i dati raccolti e redatto il report finale sull’evento.

Ha inoltre svolto attività di progettazione per la predisposizione della proposta da presentare e attività di monitoraggio e di rendicontazione.

Per la II annualità, TEA ha curato la progettazione della proposta presentata all’avviso pubblico regionale 2018. La nuova edizione era dedicata alla Vibo del Settecento e prevedeva una mostra con allestimenti multimediali interattivi, un seminario sulla numismatica, una performance artistica e un contest rivolto alle scuole, con Palazzo Gagliardi come sede principale dell’iniziativa.

La proposta prevedeva inoltre un articolato piano di comunicazione, con sito web, materiali promozionali, attività stampa, social media, newsletter, documentazione degli eventi e strumenti di valutazione della partecipazione e del gradimento del pubblico.`,
    image: placeholderImage,
  },
  {
    id: "2018-leonardo-indagini-sotto-i-riflettori-sussidio-didattico-multimediale",
    kind: "work",
    title: "Leonardo: Indagini sotto i riflettori – Sussidio didattico multimediale",
    year: 2018,
    period: "Giugno – novembre 2018",
    areas: [],
    tags: [
      "AllestimentiMultimediali",
      "VideoProduction",
    ],
    client: "ICRCPAL – Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario, Roma",
    references: [
      "Preventivo del 2 marzo 2018",
    ],
    summary: "Realizzazione di un sussidio didattico multimediale dedicato alle indagini diagnostiche e agli interventi condotti dall’Istituto su 13 disegni di Leonardo da Vinci e sul Codice sul volo degli uccelli, conservati presso la Biblioteca Reale di Torino.",
    description: `Realizzazione di un sussidio didattico multimediale dedicato alle indagini diagnostiche e agli interventi condotti dall’Istituto su 13 disegni di Leonardo da Vinci e sul Codice sul volo degli uccelli, conservati presso la Biblioteca Reale di Torino.

TEA ha documentato le attività di ricerca, diagnostica e restauro attraverso riprese effettuate presso l’Istituto e interviste a restauratori, tecnici scientifici e responsabili, curando inoltre sceneggiatura, storyboard, grafica, contenuti audio e video e montaggio.

Il sussidio è stato articolato in sezioni dedicate alla figura di Leonardo, alla storia dell’Istituto e alle indagini scientifiche sulle opere, combinando brevi videodocumentari e contenuti interattivi per la fruizione in ambito didattico e museale.`,
    image: placeholderImage,
    links: [
      {
        label: "Indagini",
        url: "https://youtu.be/Lpst_OUKVPI",
        type: "video",
      },
      {
        label: "Istituto",
        url: "https://youtu.be/J6kV0vJS4U0",
        type: "video",
      },
      {
        label: "Leonardo",
        url: "https://youtu.be/Tnislmqfm5A",
        type: "video",
      },
      {
        label: "Trailer",
        url: "https://youtu.be/w3gYWp2mmQo",
        type: "video",
      },
    ],
  },
  {
    id: "2018-acquisizione-multispettrale-e-restauro-virtuale-degli-statuti-sassares",
    kind: "work",
    title: "Acquisizione multispettrale e restauro virtuale degli Statuti Sassaresi",
    year: 2018,
    period: "Giugno 2018",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Digitalizzazione",
      "RestauroVirtuale",
      "CulturalHeritageTechnologies",
    ],
    client: "Numera S.p.A., Sassari",
    references: [
      "Preventivo del 3 aprile 2018",
    ],
    summary: "Campagna di acquisizione multispettrale e restauro virtuale condotta sugli Statuti Sassaresi del XIII secolo, conservati presso l’Archivio Storico del Comune di Sassari, con l’obiettivo di migliorare la leggibilità dei documenti e individuare particolari non visibili a occhio nudo.",
    description: `Campagna di acquisizione multispettrale e restauro virtuale condotta sugli Statuti Sassaresi del XIII secolo, conservati presso l’Archivio Storico del Comune di Sassari, con l’obiettivo di migliorare la leggibilità dei documenti e individuare particolari non visibili a occhio nudo.

Le acquisizioni, effettuate il 20 e 21 giugno 2018, hanno interessato alcune pagine del Codice Latino e del Codice Sardo mediante riprese nel visibile, nell’infrarosso e in fluorescenza UV, integrate da immagini ad alta definizione.

Le immagini sono state successivamente elaborate con tecniche di restauro virtuale per aumentare il contrasto, ridurre interferenze e alterazioni e rendere più leggibili testi e segni degradati o nascosti. L’intervento è stato svolto con tecniche totalmente non invasive, senza contatto diretto con i documenti.`,
    image: placeholderImage,
  },

  // 2017
  {
    id: "2017-attivita-di-scouting",
    kind: "work",
    title: "Attività di scouting – Elezioni comunali 2017",
    year: 2017,
    period: "Maggio – giugno 2017",
    areas: [
      "consulenza-statistica",
    ],
    client: "Istituto Piepoli",
    summary: "Attività di scouting e supporto organizzativo alla rilevazione degli exit poll realizzati in occasione delle elezioni comunali di Catanzaro del 2017.",
    description: `Attività di scouting e supporto organizzativo alla rilevazione degli exit poll realizzati in occasione delle elezioni comunali di Catanzaro del 2017.

Per conto dell’Istituto Piepoli, incaricato dalla RAI di effettuare gli exit poll, TEA ha organizzato le attività di rilevazione sul territorio e coordinato il team incaricato della raccolta dei dati presso i seggi individuati.`,
    image: placeholderImage,
  },

  // 2016
  {
    id: "2016-realizzazione-del-codex-purpureus-rossanensis-virtuale",
    kind: "work",
    title: "Realizzazione del Codex Purpureus Rossanensis virtuale",
    year: 2016,
    period: "Ottobre 2015 – gennaio 2016",
    areas: [],
    tags: [
      "AllestimentiMultimediali",
      "SoftwareDevelopment",
    ],
    client: "E-bag S.r.l.",
    references: [
      "Contratto del 9 ottobre 2015",
    ],
    summary: "Realizzazione di uno sfogliatore multimediale dedicato al Codex Purpureus Rossanensis, finalizzato alla consultazione digitale e alla fruizione interattiva del manoscritto.",
    description: `Realizzazione di uno sfogliatore multimediale dedicato al Codex Purpureus Rossanensis, finalizzato alla consultazione digitale e alla fruizione interattiva del manoscritto.

TEA ha curato la configurazione e l’elaborazione delle immagini ad alta definizione del Codex, la loro ottimizzazione e lo sviluppo dell’interfaccia dello sfogliatore multimediale, progettata per consentire una consultazione semplice e intuitiva dei contenuti digitali.

L’intervento ha compreso anche le attività di testing e l’integrazione dello sfogliatore con le dotazioni multimediali previste per il nuovo Museo del Codex, tra cui monitor touch, schermo 4K e sistema audio.`,
    image: placeholderImage,
  },
  {
    id: "2016-realizzazione-dellastrolabio-virtuale",
    kind: "work",
    title: "Realizzazione dell’Astrolabio virtuale",
    year: 2016,
    period: "Aprile 2015 – luglio 2016",
    areas: [],
    tags: [
      "AllestimentiMultimediali",
      "CulturalHeritageTechnologies",
      "SoftwareDevelopment",
    ],
    client: "INAF – Istituto Nazionale di Astrofisica",
    references: [
      "Ordine diretto di acquisto n. 2044992 – Mercato Elettronico della Pubblica Amministrazione",
    ],
    summary: "Realizzazione di un exhibit multimediale interattivo dedicato a un astrolabio conservato presso il Museo Copernicano dell’Osservatorio Astronomico di Roma.",
    description: `Realizzazione di un exhibit multimediale interattivo dedicato a un astrolabio conservato presso il Museo Copernicano dell’Osservatorio Astronomico di Roma.

Il progetto ha previsto la ricostruzione virtuale dello strumento e lo sviluppo di contenuti multimediali per illustrarne la storia, le caratteristiche e le modalità di funzionamento, integrando animazioni e modelli tridimensionali già sviluppati nell’ambito del progetto ITACA.

L’exhibit comprendeva inoltre una sezione interattiva che consentiva al visitatore di simulare l’utilizzo dell’astrolabio attraverso un’interfaccia touch, orientando virtualmente lo strumento e ruotandone gli elementi mobili per ricavare informazioni relative a orari e posizioni geografiche.`,
    image: placeholderImage,
  },
  {
    id: "2016-realizzazione-del-video-di-presentazione-per-la-mostra-dall-antica-all",
    kind: "work",
    title: "Realizzazione del video di presentazione per la mostra Dall'antica alla nuova via della seta",
    year: 2016,
    period: "Luglio – dicembre 2016",
    areas: [],
    tags: [
      "AllestimentiMultimediali",
      "VideoProduction",
    ],
    client: "C.O.R. Creare Organizzare Realizzare S.r.l., Roma",
    references: [
      "Preventivo del 19 luglio 2016",
    ],
    summary: "Realizzazione del video introduttivo della mostra Dall'antica alla nuova via della seta, promossa dalla Presidenza della Repubblica Italiana e allestita al Palazzo del Quirinale dal 6 dicembre 2016 al 26 febbraio 2017.",
    description: `Realizzazione del video introduttivo della mostra Dall'antica alla nuova via della seta, promossa dalla Presidenza della Repubblica Italiana e allestita al Palazzo del Quirinale dal 6 dicembre 2016 al 26 febbraio 2017.

TEA ha curato la progettazione e la produzione dell’exhibit audiovisivo, occupandosi della ricerca storica e iconografica, dello storyboard, della sceneggiatura, della grafica, della predisposizione dei contenuti audio e video, del montaggio, della verifica e dell’installazione finale.

Il video, concepito come racconto visivo del viaggio lungo la Via della Seta, ripercorreva le principali rotte e i protagonisti degli scambi tra Cina ed Europa, accompagnando il visitatore all’ingresso della mostra.

L’exhibit è stato successivamente utilizzato anche nell’edizione della mostra ospitata dal Museo d’Arte Orientale di Torino nel 2017.`,
    image: placeholderImage,
  },

  // 2015
  {
    id: "2015-itaca-innovative-tools-for-cultural-heritage-archiving-and-restoration",
    kind: "work",
    title: "ITACA – Innovative Tools for cultural heritage ArChiving and restorAtion",
    year: 2015,
    period: "Settembre 2012 – aprile 2015",
    areas: [],
    tags: [
      "Ricerca&Sviluppo",
      "ProjectManagement",
      "RestauroVirtuale",
      "CulturalHeritageTechnologies",
    ],
    client: "Regione Calabria",
    fundingBody: "Regione Calabria",
    fundingProgram: "PIA – POR Calabria 2007–2013",
    references: [
      "Decreto n. 14 del 2 gennaio 2013 – PIA, fondi POR Calabria 2007–2013",
    ],
    partners: [
      "Università della Calabria – Dipartimento di Meccanica",
      "CNR di Pisa – Istituto di Scienza e Tecnologie dell’Informazione",
    ],
    role: "Capofila del partenariato",
    summary: "Progetto di ricerca e sviluppo dedicato alla sperimentazione di tecnologie innovative per la diagnostica non invasiva, il restauro virtuale e l’archiviazione digitale dei beni culturali.",
    description: `Progetto di ricerca e sviluppo dedicato alla sperimentazione di tecnologie innovative per la diagnostica non invasiva, il restauro virtuale e l’archiviazione digitale dei beni culturali.

Finanziato dalla Regione Calabria nell’ambito dei PIA – POR Calabria 2007–2013, ITACA è stato realizzato in partenariato con il Dipartimento di Meccanica dell’Università della Calabria e l’Istituto di Scienza e Tecnologie dell’Informazione del CNR di Pisa. TEA ha svolto il ruolo di capofila, curando il project management e il coordinamento di diverse attività di ricerca e integrazione del sistema.

Il progetto ha riguardato lo sviluppo di un sistema modulare per l’acquisizione multispettrale e 3D, la sperimentazione di algoritmi di image processing e restauro virtuale e la realizzazione di strumenti per l’indicizzazione, l’archiviazione e la ricerca intelligente di immagini di manoscritti, fotografie e dipinti.

Le tecnologie sviluppate sono state successivamente sperimentate su importanti manufatti culturali, tra cui il Codex Purpureus Rossanensis, utilizzando il sistema di acquisizione realizzato nell’ambito del progetto.`,
    image: placeholderImage,
  },
  {
    id: "2015-pianocal-piattaforma-collaborativa-per-la-vincolistica-e-il-territorio",
    kind: "work",
    title: "PIANOCAL – Piattaforma collaborativa per la vincolistica e il territorio",
    year: 2015,
    period: "Ottobre 2014 – dicembre 2015",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "Ricerca&Sviluppo",
      "SoftwareDevelopment",
      "DataAnalyticsStatistics",
      "GIS&WebGIS",
    ],
    client: "Regione Calabria",
    fundingProgram: "PO Calabria FESR 2007–2013",
    references: [
      "Decreto n. 11609 del 1° ottobre 2014 – PO Calabria FESR 2007–2013",
    ],
    partners: [
      "Present S.p.A.",
      "Università Mediterranea di Reggio Calabria",
      "Komedia S.r.l.",
      "Lamco S.r.l.",
      "e-bag S.r.l.",
    ],
    summary: "Progetto di ricerca e sviluppo finalizzato alla realizzazione di strumenti innovativi per la conoscenza, l’interpretazione e il monitoraggio del territorio e del paesaggio attraverso l’analisi dei vincoli e delle prescrizioni derivanti dagli strumenti di pianificazione.",
    description: `Progetto di ricerca e sviluppo finalizzato alla realizzazione di strumenti innovativi per la conoscenza, l’interpretazione e il monitoraggio del territorio e del paesaggio attraverso l’analisi dei vincoli e delle prescrizioni derivanti dagli strumenti di pianificazione.

PIANOCAL è stato realizzato in partenariato con Present S.p.A., Università Mediterranea di Reggio Calabria, Komedia S.r.l., Lamco S.r.l. ed e-bag S.r.l., nell’ambito dei progetti rivolti alle imprese aggregate ai Poli di Innovazione.

Il progetto ha portato allo sviluppo di una piattaforma software collaborativa, concepita come sistema di supporto alle decisioni, capace di integrare banche dati esistenti, informazioni cartografiche e GIS, documentazione sui vincoli, strumenti di ricerca e contenuti multimediali, rendendo le informazioni territoriali più facilmente accessibili, aggiornabili e condivisibili.

TEA ha contribuito in particolare alla ricognizione e organizzazione della documentazione sui vincoli, all’analisi delle banche dati territoriali e dei relativi metadati e alle attività di sperimentazione della piattaforma nell’ambito del progetto pilota.`,
    image: placeholderImage,
  },
  {
    id: "2015-scoda-sistema-integrato-per-la-certificazione-di-opere-d-arte",
    kind: "work",
    title: "SCODA – Sistema Integrato per la Certificazione di Opere d'Arte",
    year: 2015,
    period: "Luglio 2014 – novembre 2015",
    areas: [],
    tags: [
      "Ricerca&Sviluppo",
      "ProjectManagement",
      "SoftwareDevelopment",
      "CulturalHeritageTechnologies",
    ],
    client: "Regione Calabria",
    fundingBody: "Regione Calabria",
    fundingProgram: "PO Calabria FESR 2007–2013",
    references: [
      "Decreto n. 11609 del 1° ottobre 2014 – PO Calabria FESR 2007–2013",
    ],
    partners: [
      "Università della Calabria",
      "DIARCO Restauro S.r.l.",
      "3D Research S.r.l.",
    ],
    role: "Capofila del partenariato",
    summary: "Progetto di ricerca e sviluppo finalizzato alla realizzazione di un sistema innovativo per la certificazione e la datazione delle opere d’arte su base scientifica, attraverso l’integrazione di dati chimico-fisici, morfologici e diagnostici.",
    description: `Progetto di ricerca e sviluppo finalizzato alla realizzazione di un sistema innovativo per la certificazione e la datazione delle opere d’arte su base scientifica, attraverso l’integrazione di dati chimico-fisici, morfologici e diagnostici.

Finanziato dalla Regione Calabria nell’ambito dei progetti rivolti alle imprese aggregate ai Poli di Innovazione, SCODA è stato realizzato in partenariato con l’Università della Calabria, DIARCO Restauro S.r.l. e 3D Research S.r.l. TEA ha svolto il ruolo di capofila e ha curato il project management del progetto.

Il progetto ha portato alla realizzazione di un database intelligente e aggiornabile, concepito per raccogliere e correlare informazioni relative alla composizione chimica dei materiali, alla struttura degli strati pittorici e alla morfologia tridimensionale delle superfici, con l’obiettivo di supportare l’attribuzione e la certificazione delle opere.

TEA ha inoltre guidato lo sviluppo del prototipo software del sistema di certificazione, progettato per integrare i dati acquisiti, consentirne l’aggiornamento e confrontare le caratteristiche di un’opera con quelle presenti nel database.`,
    image: placeholderImage,
  },

  // 2014
  {
    id: "2014-servizio-di-acquisizione-digitale-multibanda-e-tridimensionale-del-cod",
    kind: "work",
    title: "Servizio di acquisizione digitale multibanda e tridimensionale del Codex Purpureus Rossanensis",
    year: 2014,
    period: "Novembre 2013 – gennaio 2014",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Digitalizzazione",
      "SoftwareDevelopment",
      "CulturalHeritageTechnologies",
    ],
    client: "Direzione Regionale per i Beni Culturali e Paesaggistici della Calabria",
    references: [
      "Contratto rep. n. 714 del 7 novembre 2013",
    ],
    partners: [
      "3D Research",
    ],
    role: "Capogruppo dell’ATI",
    summary: "Acquisizione digitale multibanda e tridimensionale del Codex Purpureus Rossanensis per la conservazione, lo studio e la fruizione del manoscritto.",
    description: `Intervento di acquisizione digitale multibanda e tridimensionale del Codex Purpureus Rossanensis, finalizzato alla conservazione digitale, allo studio scientifico e alla fruizione del manoscritto da parte del pubblico e degli studiosi.

TEA, capogruppo dell’ATI costituita con 3D Research, ha realizzato l’acquisizione multispettrale delle 376 pagine del Codex nel visibile, ultravioletto e infrarosso, integrata con acquisizioni ad alta risoluzione e con la ricostruzione tridimensionale del manufatto.

Il progetto ha inoltre previsto la realizzazione di banche dati delle immagini e dei modelli 3D e di un software open source per la consultazione dei dati associati alle immagini, con funzionalità di harvesting e accesso alla repository digitale.`,
    image: placeholderImage,
  },
  {
    id: "2014-s2-0-smart-shopping",
    kind: "work",
    title: "S2.0 – Smart Shopping",
    year: 2014,
    period: "Novembre – dicembre 2014",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
    ],
    client: "PromoCatanzaro – Azienda Speciale della Camera di Commercio di Catanzaro",
    references: [
      "Prot. n. 1006 del 19 novembre 2014 – CIG Z0011D1531",
    ],
    summary: "Realizzazione di un sistema WebGIS per la mappatura delle attività commerciali del centro storico di Catanzaro, con particolare riferimento a Corso Mazzini.",
    description: `Realizzazione di un sistema WebGIS per la mappatura delle attività commerciali del centro storico di Catanzaro, con particolare riferimento a Corso Mazzini.

Il progetto ha previsto la rilevazione e georeferenziazione di esercizi commerciali, locali sfitti, servizi di pubblica utilità e luoghi di interesse, integrando informazioni cartografiche e dati alfanumerici all’interno di una piattaforma interattiva consultabile via web.

Sono stati censiti 202 locali commerciali, 15 servizi e 28 luoghi di interesse, associando alle attività informazioni quali tipologia, recapiti, orari, sito web, superficie e documentazione fotografica.

Il sistema è stato concepito sia come strumento informativo per cittadini e visitatori, sia come supporto alla promozione delle attività commerciali e alla pianificazione del centro cittadino, attraverso la consultazione di mappe interattive e banche dati georeferenziate.`,
    image: placeholderImage,
  },

  // 2013
  {
    id: "2013-itaca-information-and-technical-assistance-actions-for-clusters-creati",
    kind: "work",
    title: "ITACA – Information and Technical Assistance Actions for Clusters creAtion",
    year: 2013,
    period: "Aprile – agosto 2013",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
    ],
    client: "Camera di Commercio di Catanzaro",
    fundingProgram: "POR Calabria 2007–2013",
    references: [
      "Convenzione del 5 aprile 2013",
    ],
    summary: "Realizzazione di un sistema WebGIS per la rappresentazione e la consultazione dei dati raccolti nell’ambito del progetto ITACA, finalizzato alla promozione di reti e cluster di imprese in Calabria.",
    description: `Realizzazione di un sistema WebGIS per la rappresentazione e la consultazione dei dati raccolti nell’ambito del progetto ITACA, finalizzato alla promozione di reti e cluster di imprese in Calabria.

Il progetto, promosso dalla Camera di Commercio e da Confindustria Catanzaro nell’ambito del POR Calabria 2007–2013, era rivolto in particolare alle imprese del settore Legno-Arredamento e mirava a favorire la cooperazione tra imprese, l’innovazione, l’internazionalizzazione e la costituzione di reti e cluster.

Nell’ambito delle attività di studio e indagine sono stati rilevati i fabbisogni delle imprese in termini di innovazione tecnologica, internazionalizzazione, promozione e assistenza tecnica. L’indagine ha coinvolto 41 imprese ed è stata accompagnata dalla realizzazione di una banca dati diffusa via web.

TEA ha realizzato il sistema WebGIS per integrare i dati alfanumerici e cartografici utilizzati nell’indagine, consentendone la consultazione territoriale e la messa in rete delle informazioni raccolte.`,
    image: placeholderImage,
  },

  // 2012
  {
    id: "2012-winner-women-in-management-training",
    kind: "work",
    title: "WINNER – Women IN maNagEment tRaining",
    year: 2012,
    period: "Febbraio – aprile 2012",
    areas: [],
    tags: [
      "ProjectManagement",
      "WebDevelopment",
      "VideoProduction",
    ],
    client: "Camera di Commercio di Catanzaro",
    references: [
      "Convenzione dell’8 febbraio 2012",
    ],
    summary: "Progetto di formazione e accompagnamento imprenditoriale basato sul mentoring, finalizzato a favorire l’autoimpiego, la nascita di nuove imprese e il consolidamento di quelle esistenti.",
    description: `Progetto di formazione e accompagnamento imprenditoriale basato sul mentoring, finalizzato a favorire l’autoimpiego, la nascita di nuove imprese e il consolidamento di quelle esistenti.

WINNER ha messo in relazione imprenditori esperti, in qualità di Mentor, e aspiranti o giovani imprenditori, i Mentee, attraverso attività di formazione, informazione, orientamento e trasferimento di competenze e know-how. Il progetto mirava inoltre alla creazione di un network professionale per la condivisione di esperienze e buone pratiche.

TEA ha svolto attività di affiancamento e supporto alla realizzazione del progetto, curando inoltre la realizzazione del portale web dedicato e di un videodocumentario sulle attività e sulle esperienze sviluppate nell’ambito del percorso di mentoring.`,
    image: placeholderImage,
  },

  // 2011
  {
    id: "2011-ammira-acquisizione-multispettrale-miglioramento-indicizzazione-e-rice",
    kind: "work",
    title: "AMMIRA - Acquisizione Multispettrale, Miglioramento, Indicizzazione e Ricerca di artefatti artistici",
    year: 2011,
    period: "Settembre 2009 – settembre 2011",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Ricerca&Sviluppo",
      "ProjectManagement",
      "RestauroVirtuale",
      "CulturalHeritageTechnologies",
    ],
    client: "Regione Calabria",
    fundingBody: "Regione Calabria",
    fundingProgram: "PIA – POR Calabria 2007–2013",
    references: [
      "Decreto n. 17196 del 28 settembre 2009 – PIA, fondi POR Calabria 2007–2013",
    ],
    partners: [
      "Università della Calabria – Dipartimento di Meccanica della Facoltà di Ingegneria",
      "CNR di Pisa – Istituto di Scienza e Tecnologie dell’Informazione",
    ],
    role: "Capofila del partenariato",
    summary: "Progetto di ricerca e sviluppo dedicato alla realizzazione di tecnologie innovative per l’acquisizione multispettrale, l’elaborazione e la gestione digitale di beni culturali.",
    description: `Progetto di ricerca e sviluppo finalizzato alla realizzazione di tecnologie innovative per l’acquisizione multispettrale, l’elaborazione, l’archiviazione e la ricerca intelligente di immagini digitali di beni culturali.

AMMIRA – Acquisizione Multispettrale, Miglioramento, Indicizzazione e Ricerca di artefatti artistici – è stato finanziato dalla Regione Calabria nell’ambito dei PIA – Pacchetti Integrati di Agevolazione, con risorse del POR Calabria 2007–2013. Il progetto si inseriva in una linea pluriennale di ricerca dedicata all’applicazione di tecnologie di diagnostica non invasiva e restauro virtuale al patrimonio culturale.

TEA ha svolto il ruolo di capofila del partenariato, costituito dal Dipartimento di Meccanica della Facoltà di Ingegneria dell’Università della Calabria e dall’Istituto di Scienza e Tecnologie dell’Informazione del CNR di Pisa, con la collaborazione di Studio ConSenso di Rossano e del Consorzio SPIN di Cosenza.

Le attività di ricerca hanno riguardato, in primo luogo, la progettazione di una strumentazione hardware modulare e flessibile per l’acquisizione multispettrale e multivista di manufatti artistici, concepita in modo da consentire l’aggiornamento e la sostituzione delle singole componenti e da adattarsi alle differenti esigenze di digitalizzazione dei beni culturali.

Parallelamente sono stati studiati, selezionati e sperimentati algoritmi per l’elaborazione delle immagini, destinati al miglioramento della leggibilità, alla riduzione o eliminazione di elementi interferenti, all’individuazione e classificazione di componenti differenti e all’analisi di immagini acquisite in diverse bande dello spettro elettromagnetico.

Il progetto ha inoltre affrontato i temi dell’archiviazione strutturata delle immagini e dei relativi metadati e della ricerca intelligente delle informazioni, con l’obiettivo di mettere a disposizione di musei, biblioteche, archivi, istituzioni culturali, restauratori e ricercatori strumenti utilizzabili anche da operatori non specialisti.

Le attività hanno portato allo sviluppo e all’integrazione del sistema software @MMIRA, dedicato al restauro digitale e all’elaborazione di immagini multispettrali e multivista. Il software comprendeva funzioni per il miglioramento del contrasto e della leggibilità, la binarizzazione, il falso colore, la rimozione di interferenze e macchie, l’analisi statistica, la registrazione delle immagini, l’elaborazione dei palinsesti e la protezione delle immagini mediante watermarking.

Nell’ambito del progetto TEA ha curato, oltre al coordinamento generale e al project management, le attività di valutazione e diffusione dei risultati, l’integrazione dei diversi moduli sviluppati e il test complessivo del sistema.`,
    image: placeholderImage,
  },
  {
    id: "2011-in-rete-per-la-ripresa",
    kind: "work",
    title: "In rete… per la ripresa",
    year: 2011,
    period: "Ottobre 2010 – giugno 2011",
    areas: [
      "consulenza-statistica",
    ],
    client: "Consorzio DREAM",
    references: [
      "Contratto del 21 ottobre 2010",
    ],
    summary: "Indagine sui fabbisogni tecnologici e sulla domanda di innovazione delle imprese della provincia di Catanzaro, nell’ambito di un progetto finanziato dalla Camera di Commercio di Catanzaro.",
    description: `Indagine sui fabbisogni tecnologici e sulla domanda di innovazione delle imprese della provincia di Catanzaro, nell’ambito di un progetto finanziato dalla Camera di Commercio di Catanzaro.

Il progetto In rete… per la ripresa: innovazione nelle filiere produttive, distretti, reti di imprese nella provincia di Catanzaro era finalizzato a valorizzare il sistema produttivo locale, favorendo l’innovazione, l’aggregazione tra imprese e il raccordo con il mondo della ricerca.

TEA ha curato la mappatura dell’offerta territoriale di innovazione e la realizzazione dell’indagine sui fabbisogni tecnologici delle imprese, attraverso la definizione del campione, la predisposizione e il pre-test del questionario, la rilevazione sul campo, l’elaborazione statistica dei dati e la redazione del report finale.

L’indagine ha consentito di individuare i principali fattori che favorivano o ostacolavano i processi innovativi e di rilevare i fabbisogni delle imprese in termini di formazione, accesso ai finanziamenti e ambiti tecnologici di maggiore interesse.`,
    image: placeholderImage,
  },
  {
    id: "2011-promozione-e-valorizzazione-delle-filiere-produttive-della-provincia-d",
    kind: "work",
    title: "Promozione e valorizzazione delle filiere produttive della provincia di Catanzaro",
    year: 2011,
    period: "Ottobre 2010 – giugno 2011",
    areas: [
      "consulenza-statistica",
    ],
    client: "Consorzio DREAM",
    references: [
      "Contratto del 21 ottobre 2010",
    ],
    summary: "Indagine conoscitiva finalizzata alla definizione dei disciplinari di produzione per la valorizzazione della qualità, dell’origine e della tracciabilità delle produzioni della provincia di Catanzaro.",
    description: `Indagine conoscitiva finalizzata alla definizione dei disciplinari di produzione per la valorizzazione della qualità, dell’origine e della tracciabilità delle produzioni della provincia di Catanzaro.

Il progetto, promosso dalla Camera di Commercio di Catanzaro tramite l’Azienda Speciale Promocatanzaro, era rivolto in particolare alle imprese dei settori turistico, agroalimentare, artigianale, lapideo, della moda e dell’arredamento, con l’obiettivo di tutelare le produzioni locali e contrastare fenomeni di imitazione e contraffazione.

TEA ha curato la ricognizione normativa e quantitativa e la realizzazione dell’indagine di campo, predisponendo e testando il questionario, effettuando la rilevazione presso le imprese, elaborando statisticamente i dati e redigendo il rapporto finale.

I risultati dell’indagine hanno contribuito a individuare i fabbisogni delle imprese, il livello di conoscenza degli strumenti di tutela e l’interesse a partecipare ai gruppi tecnici incaricati della redazione dei disciplinari.`,
    image: placeholderImage,
  },
  {
    id: "2011-sit-in",
    kind: "work",
    title: "SIT-in",
    year: 2011,
    period: "Maggio 2011",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
    ],
    client: "Amministrazione Provinciale di Catanzaro",
    references: [
      "Convenzione rep. n. 32/2011 del 18 marzo 2011",
    ],
    summary: "Realizzazione del WebGIS open source della Provincia di Catanzaro, finalizzato alla consultazione e gestione via Internet delle informazioni territoriali e cartografiche.",
    description: `Realizzazione del WebGIS open source della Provincia di Catanzaro, finalizzato alla consultazione e gestione via Internet delle informazioni territoriali e cartografiche.

Il progetto SIT-in – Sistema Informativo Territoriale via Internet ha previsto la progettazione dell’architettura del WebGIS, la predisposizione dello schema delle banche dati e l’integrazione dei dati cartografici e alfanumerici disponibili nel sistema informativo provinciale.

TEA ha curato l’elaborazione e l’integrazione dei diversi livelli informativi, tra cui cartografia IGM, ortofoto, cartografia PAI, CORINE, Carta Geologica Regionale e CTR, rendendoli consultabili attraverso il sistema installato sui server dell’Amministrazione Provinciale.

La soluzione è stata sviluppata secondo un’impostazione open source, con l’obiettivo di consentire la consultazione dei dati territoriali in ambiente intranet e, previa autorizzazione degli enti titolari dei dati, anche via Internet.`,
    image: placeholderImage,
  },

  // 2009
  {
    // TODO: Verificare il riferimento: Convenzione del 15 marzo 2007, repertorio n. 11609 (data da verificare).
    // TODO: Scheda accorpata; mantenuto un ID del dataset precedente.
    id: "2009-res-t-arts-restoration-tools-for-arts-modulo-b",
    kind: "work",
    title: "RES.T.-ARTS – Restoration Tools for Arts",
    year: 2009,
    period: "Gennaio 2007 – gennaio 2008 (Modulo A); maggio 2008 – gennaio 2009 (Modulo B)",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Ricerca&Sviluppo",
      "ProjectManagement",
      "CulturalHeritageTechnologies",
      "RestauroVirtuale",
      "SoftwareDevelopment",
      "WebDevelopment",
    ],
    fundingBody: "Regione Calabria",
    fundingProgram: "POR Calabria 2000–2006, Misura 3.16 «Sistema Regionale per la Ricerca e l'Innovazione» – Voucher Tecnologici e Progetti di Ricerca Cooperativa per le PMI calabresi.",
    partners: [
      "CNR – Istituto di Scienza e Tecnologie dell'Informazione (ISTI)",
      "CNR – Istituto per i Processi Chimico-Fisici (IPCF)",
      "Università della Calabria – Dipartimento di Meccanica e Liaison Office",
    ],
    role: "Soggetto proponente e coordinatore del progetto.",
    summary: "Ricerca e sviluppo di tecnologie per il restauro virtuale dei beni culturali mediante imaging multispettrale, elaborazione digitale delle immagini e strumenti software dedicati.",
    description: `Ricerca e sviluppo di tecnologie per il restauro virtuale dei beni culturali mediante imaging multispettrale, elaborazione digitale delle immagini e strumenti software dedicati.

RES.T.-ARTS (Restoration Tools for Arts) è un progetto di ricerca e sviluppo promosso e coordinato da TEA, finanziato dalla Regione Calabria nell'ambito del POR Calabria 2000–2006, Misura 3.16, e finalizzato alla sperimentazione di tecnologie innovative per la diagnostica e il restauro virtuale del patrimonio culturale, con particolare riferimento ai documenti storici, ai manoscritti antichi e alle opere pittoriche.

Il progetto si è articolato in due fasi: uno studio preliminare di fattibilità, dedicato all'analisi delle tecnologie disponibili, delle esigenze degli operatori del settore e delle opportunità di sviluppo, e una successiva fase di ricerca cooperativa, condotta con istituti del CNR e dell'Università della Calabria. Le attività hanno riguardato lo sviluppo e la sperimentazione di algoritmi per l'elaborazione di immagini multi e iperspettrali, finalizzati a migliorare la leggibilità dei documenti, evidenziare dettagli non visibili a occhio nudo e supportare le indagini diagnostiche attraverso metodologie non invasive.

La ricerca ha portato allo sviluppo di un sistema sperimentale che integra tecniche di acquisizione multispettrale, algoritmi di image processing e un'interfaccia software guidata, progettata per rendere accessibili procedure di elaborazione avanzata anche a utenti privi di competenze informatiche specialistiche. Le attività hanno inoltre previsto l'ottimizzazione della strumentazione di acquisizione, con interventi sul sistema di messa a fuoco e sull'estensione delle capacità di rilevazione nell'infrarosso.

Le soluzioni sviluppate sono state sperimentate su documenti di particolare interesse storico, tra cui i Papiri di Ercolano, conservati presso la Biblioteca Nazionale di Napoli, e un manoscritto con annotazioni cancellate di Vittorio Alfieri, custodito presso la Biblioteca Medicea Laurenziana di Firenze. TEA ha curato il coordinamento del partenariato, le attività di valutazione e verifica del sistema e la diffusione dei risultati della ricerca, contribuendo allo sviluppo di strumenti innovativi per lo studio, la conservazione e la valorizzazione digitale dei beni culturali.`,
    image: placeholderImage,
  },
  {
    id: "2009-bionetwork",
    kind: "work",
    title: "Bionetwork",
    year: 2009,
    period: "Aprile – maggio 2009",
    areas: [
      "consulenza-statistica",
    ],
    client: "Consorzio Biosistema",
    references: [
      "Lettera d’incarico prot. n. 142/09 del 9 aprile 2009",
    ],
    summary: "Indagine sul mercato delle biotecnologie in Calabria finalizzata a individuare i fabbisogni del territorio e a supportare l’avvio del Nodo Calabria del progetto Bionetwork.",
    description: `Indagine sul mercato delle biotecnologie in Calabria finalizzata a individuare i fabbisogni del territorio e a supportare l’avvio del Nodo Calabria del progetto Bionetwork.

Bionetwork era finalizzato alla creazione di un sistema integrato per il trasferimento di conoscenze e il sostegno tecnico e organizzativo alle PMI del Mezzogiorno nel settore delle biotecnologie. Nell’ambito del progetto, TEA ha realizzato per il Consorzio Biosistema una ricerca di mercato volta a valutare il livello di conoscenza delle biotecnologie, l’interesse verso i servizi proposti e i possibili fabbisogni della potenziale utenza calabrese.

L’attività ha previsto un’analisi desk, la definizione della popolazione di riferimento e del campione, la predisposizione e il pre-test dei questionari, la realizzazione dell’indagine presso aziende, istituzioni e professionisti, il caricamento e l’elaborazione statistica dei dati e la redazione del report finale.

I risultati dell’indagine sono stati utilizzati per individuare i servizi di maggiore interesse per il Nodo Calabria e le azioni informative più adatte a favorire la conoscenza e la diffusione delle biotecnologie sul territorio.`,
    image: placeholderImage,
  },

  // 2008
  {
    // TODO: ID storico del 2007 conservato; anno di conclusione aggiornato al 2008 come da documento.
    id: "2007-m-a-r-e-sezioni-indagini-del-laboratorio-materiali-analisi-restauro-m",
    kind: "work",
    title: "M.A.RE. – Sezioni Indagini del Laboratorio Materiali Analisi Restauro",
    year: 2008,
    period: "Dicembre 2005 – febbraio 2008",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Ricerca&Sviluppo",
      "CulturalHeritageTechnologies",
      "RestauroVirtuale",
      "Digitalizzazione",
      "DataAnalyticsStatistics",
    ],
    client: "Regione Calabria",
    fundingProgram: "POR Calabria 2000–2006, Misura 3.16 – Progetto integrato MESSIAH, Distretto Tecnologico dei Beni Culturali, Azione 2 «Laboratori Tecnologici Regionali sui Beni Culturali».",
    references: [
      "Convenzione del 21 dicembre 2005, repertorio n. 8631",
    ],
    partners: [
      "Università Mediterranea di Reggio Calabria – Dipartimento PAU",
      "CNR – Istituto per le Tecnologie Applicate ai Beni Culturali (Roma) e Istituto per i Processi Chimico-Fisici (Pisa), questi ultimi coinvolti nelle indagini XRF e LIBS.",
    ],
    summary: "Ricerca e sperimentazione di tecnologie diagnostiche avanzate per l’analisi, la caratterizzazione e il restauro virtuale di reperti archeologici e beni culturali.",
    description: `Hyperspectral Imaging e Image Enhancement per la caratterizzazione, conservazione e restauro dei reperti dell'archeologia marina e non. Ricerca e sperimentazione di tecnologie diagnostiche avanzate per l'analisi, la caratterizzazione e il restauro virtuale di reperti archeologici e beni culturali.

Nell'ambito del progetto integrato MESSIAH, promosso dalla Regione Calabria per lo sviluppo del Distretto Tecnologico dei Beni Culturali, TEA ha partecipato al sottoprogetto M.A.RE. (Materiali Analisi Restauro), dedicato alla sperimentazione di tecnologie avanzate per la caratterizzazione, la conservazione e il restauro dei beni culturali, con particolare attenzione ai reperti dell'archeologia subacquea.

Le attività di ricerca hanno previsto l'impiego di tecniche di imaging multi e iperspettrale, l'elaborazione digitale delle immagini e l'applicazione di metodologie spettroscopiche per lo studio della composizione dei materiali. Tra i principali casi di studio figurano i Bronzi di Porticello, conservati presso il Museo Archeologico Nazionale di Reggio Calabria, sui quali TEA ha promosso e condotto, in collaborazione con istituti del CNR, indagini mediante fluorescenza a raggi X (XRF) e spettroscopia LIBS. Il confronto dei risultati ha consentito di distinguere differenti composizioni delle leghe metalliche, contribuendo all'attribuzione dei frammenti ad almeno due statue, tra cui quella nota come Testa del Filosofo.

La sperimentazione ha coinvolto anche ceramiche storiche di Bagnara Calabra, dipinti museali e documenti antichi conservati presso la Biblioteca Nazionale di Cosenza. Attraverso acquisizioni multispettrali e tecniche di image enhancement, TEA ha approfondito lo studio delle caratteristiche dei manufatti, delle alterazioni superficiali e delle possibilità di miglioramento della leggibilità dei documenti. Le attività hanno inoltre prodotto contributi scientifici dedicati all'applicazione di metodologie diagnostiche avanzate per lo studio e la valorizzazione del patrimonio culturale.`,
    image: placeholderImage,
  },
  {
    // TODO: Verificare la competenza: Consulenza Statistica.
    // TODO: Verificare la competenza: Digital Design.
    id: "2008-progetto-osiride",
    kind: "work",
    title: "Progetto Osiride",
    year: 2008,
    period: "Aprile 2006 – marzo 2008",
    areas: [],
    tags: [
      "ProjectManagement",
    ],
    client: "Regione Calabria",
    fundingProgram: "POR Calabria 2000–2006, Misure 3.7 «Formazione superiore» e 3.8 «Istruzione e formazione permanente».",
    references: [
      "Convenzione del 14 marzo 2006, repertorio n. 8976",
    ],
    partners: [
      "CEII Calabria Eurobic S.c.p.A.",
      "Caleida S.p.A.",
      "Wiscom S.r.l.",
      "CISEF S.r.l.",
    ],
    summary: "Piano integrato di informazione e comunicazione sulle opportunità di istruzione e formazione finanziate dai fondi strutturali europei in Calabria.",
    description: `Piano integrato di informazione e comunicazione sulle opportunità di istruzione e formazione finanziate dai fondi strutturali europei in Calabria.

TEA ha partecipato, nell'ambito di un raggruppamento temporaneo di imprese, al Progetto Osiride, un piano integrato di informazione e comunicazione promosso dalla Regione Calabria per favorire la conoscenza delle opportunità offerte dal POR Calabria 2000–2006, con particolare riferimento agli interventi per la formazione superiore e permanente finanziati dai fondi strutturali europei.

Il progetto ha previsto un sistema coordinato di iniziative informative, strumenti digitali e attività di comunicazione istituzionale, rivolto a cittadini, studenti, enti di formazione, imprese e operatori pubblici. L'obiettivo era facilitare l'accesso alle informazioni sui programmi regionali, sulle opportunità formative e sulle modalità di utilizzo dei finanziamenti comunitari.

Nell'ambito dell'iniziativa, TEA ha contribuito alle attività di assistenza tecnica e supporto operativo, con particolare riferimento alla ricerca e all'organizzazione della documentazione normativa, all'aggiornamento delle informazioni sui programmi di finanziamento e al supporto informativo rivolto agli operatori. Il suo contributo ha riguardato inoltre il coordinamento con il gruppo di progetto e le attività di comunicazione e divulgazione previste dal piano.`,
    image: placeholderImage,
  },
  {
    id: "2008-the-flavour-way-il-tour-dei-sapori",
    kind: "work",
    title: "The Flavour Way – Il tour dei Sapori",
    year: 2008,
    period: "Novembre 2007 – febbraio 2008",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
      "WebDevelopment",
    ],
    client: "Camera di Commercio, Industria, Artigianato e Agricoltura di Catanzaro",
    references: [
      "Convenzione del novembre 2007",
    ],
    summary: "Realizzazione di un sistema WebGIS per la valorizzazione del patrimonio enogastronomico, turistico e culturale della provincia di Catanzaro.",
    description: `Realizzazione di un sistema WebGIS per la valorizzazione del patrimonio enogastronomico, turistico e culturale della provincia di Catanzaro.

TEA ha realizzato, per conto della Camera di Commercio di Catanzaro, The Flavour Way – Il tour dei Sapori, un sistema informativo territoriale accessibile via web, finalizzato alla promozione delle risorse enogastronomiche, turistiche e culturali della provincia di Catanzaro.

Il progetto ha previsto la raccolta, l'organizzazione e l'integrazione di informazioni relative ai comuni, ai luoghi di interesse storico e naturalistico, alle strutture ricettive, alle attività di ristorazione e alle produzioni tipiche locali. Attraverso un sistema WebGIS, le informazioni sono state associate a rappresentazioni cartografiche interattive, consentendo agli utenti di esplorare il territorio, individuare i principali punti di interesse e consultare le risorse disponibili lungo le Strade del Vino e dei Sapori della provincia.

L'intervento ha incluso la definizione di itinerari turistici tematici, la realizzazione di schede descrittive dei luoghi e delle aziende e la predisposizione di contenuti fotografici e informativi. Il sistema è stato concepito come uno strumento digitale di orientamento e promozione territoriale, capace di valorizzare le tradizioni produttive, il patrimonio culturale e le opportunità di turismo enogastronomico della provincia di Catanzaro.`,
    image: placeholderImage,
  },
  {
    id: "2008-guida-agli-investimenti-in-provincia-di-catanzaro",
    kind: "work",
    title: "Guida agli investimenti in provincia di Catanzaro",
    year: 2008,
    period: "Novembre 2007 – febbraio 2008",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "DataAnalyticsStatistics",
      "DigitalDesign",
    ],
    client: "Amministrazione Provinciale di Catanzaro – Settore Attività Produttive Extra Agricole",
    references: [
      "Determinazione prot. n. 7455 del 26 novembre 2007",
    ],
    summary: "Realizzazione di una guida informativa sulle opportunità di investimento e di localizzazione industriale nella provincia di Catanzaro.",
    description: `Realizzazione di una guida informativa sulle opportunità di investimento e di localizzazione industriale nella provincia di Catanzaro.

TEA ha realizzato, per conto dell'Amministrazione Provinciale di Catanzaro, la Guida agli investimenti in provincia di Catanzaro, uno strumento informativo e di promozione territoriale finalizzato a valorizzare le opportunità di insediamento produttivo e a favorire lo sviluppo economico e imprenditoriale della provincia.

L'attività ha previsto la raccolta, la verifica e l'elaborazione di dati socio-economici e territoriali, con particolare attenzione alla struttura del sistema imprenditoriale, alle specializzazioni produttive e alla dotazione infrastrutturale. Attraverso una ricognizione delle aree industriali e dei Piani per gli Insediamenti Produttivi (PIP), sono state predisposte schede informative comunali contenenti dati sulla localizzazione, sulle caratteristiche delle aree, sulla disponibilità dei lotti e sui servizi presenti, integrate, ove disponibili, da rappresentazioni cartografiche e fotografie aeree.

Il progetto ha incluso l'organizzazione e la rappresentazione dei dati attraverso tabelle, grafici e mappe tematiche, oltre alla raccolta di informazioni sugli strumenti normativi e sulle opportunità di finanziamento a sostegno delle imprese. Il risultato è una pubblicazione concepita per supportare imprenditori, potenziali investitori e amministrazioni pubbliche nella conoscenza del territorio e nella valutazione delle opportunità di sviluppo industriale.`,
    image: placeholderImage,
  },
  {
    // TODO: Verificare la competenza: Consulenza Statistica.
    id: "2008-rete-civica-pit-14",
    kind: "work",
    title: "Rete Civica PIT 14 – Servizi digitali per il territorio di Lamezia Terme",
    year: 2008,
    period: "Novembre – dicembre 2008",
    areas: [],
    tags: [
      "GIS&WebGIS",
      "WebDevelopment",
    ],
    client: "Comune di Lamezia Terme – Area Gestione del Territorio",
    fundingProgram: "POR Calabria 2000–2006, Misura 6.3, Azione A – PIT 14 Lamezia Terme",
    references: [
      "Determinazione del Dirigente/Responsabile dell'Area Gestione del Territorio n. 1661 del 10 novembre 2008",
    ],
    summary: "Realizzazione di una rete civica integrata per l'accesso ai servizi pubblici, la gestione delle informazioni territoriali e la formazione a distanza.",
    description: `Realizzazione di una rete civica integrata per l'accesso ai servizi pubblici, la gestione delle informazioni territoriali e la formazione a distanza.

Nell'ambito del progetto Rete Civica PIT 14, promosso dal Comune di Lamezia Terme, TEA ha preso parte a un intervento finalizzato allo sviluppo di servizi digitali integrati per le amministrazioni locali, i cittadini e le imprese del territorio, con l'obiettivo di favorire l'accesso alle informazioni, la condivisione delle risorse e l'innovazione dei servizi pubblici.

Il progetto ha previsto la realizzazione di tre strumenti tecnologici complementari: un portale web dedicato alla comunicazione istituzionale e alla consultazione delle opportunità di finanziamento e sviluppo locale; un sistema GIS e WebGIS per la gestione informatizzata del catasto stradale, basato sull'integrazione di dati geografici, cartografici e alfanumerici; una piattaforma e-learning destinata alla fruizione di contenuti didattici e allo svolgimento di attività di formazione e aggiornamento professionale a distanza.

Attraverso l'integrazione di servizi informativi, strumenti di consultazione territoriale e tecnologie per l'apprendimento online, l'iniziativa si è proposta di migliorare l'accessibilità delle informazioni, sostenere i processi di digitalizzazione delle amministrazioni pubbliche e favorire la partecipazione della comunità locale alle opportunità di sviluppo del territorio.`,
    image: placeholderImage,
  },

  // 2006
  {
    // TODO: Scheda accorpata; mantenuto un ID del dataset precedente.
    id: "2006-mar-t-in-s-marketing-territoriale-per-l-internazionalizzazione-e-lo-sv",
    kind: "work",
    title: "MAR.T.IN.S. – Marketing Territoriale per l'Internazionalizzazione e lo Sviluppo",
    year: 2006,
    period: "Maggio 2004 – marzo 2005; settembre 2005 – aprile 2006",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
      "WebDevelopment",
    ],
    client: "Unione Regionale delle Camere di Commercio della Calabria (Unioncamere Calabria)",
    references: [
      "I annualità: Convenzione del 25 maggio 2004",
      "II annualità: Convenzione del 26 settembre 2005",
    ],
    summary: "Realizzazione e ampliamento di un sistema informativo geografico regionale per la valorizzazione degli insediamenti produttivi e delle opportunità di sviluppo economico della Calabria.",
    description: `Realizzazione e ampliamento di un sistema informativo geografico regionale per la valorizzazione degli insediamenti produttivi e delle opportunità di sviluppo economico della Calabria.

TEA ha realizzato, per conto di Unioncamere Calabria, MAR.T.IN.S. (Marketing Territoriale per l'Internazionalizzazione e lo Sviluppo), un sistema informativo geografico accessibile via web, finalizzato alla conoscenza e alla valorizzazione delle opportunità di insediamento produttivo presenti sul territorio regionale.

Il progetto ha previsto la raccolta, la verifica e l'elaborazione di dati territoriali relativi alle aree industriali e ai Piani per gli Insediamenti Produttivi (PIP) dei comuni calabresi. Le informazioni alfanumeriche sono state integrate con dati cartografici digitalizzati, georeferenziati e vettorializzati, dando vita a un sistema WebGIS per la consultazione delle caratteristiche, della disponibilità e della localizzazione delle aree produttive.

Sviluppato attraverso due annualità, il sistema è stato progressivamente ampliato e aggiornato, con interventi sull'organizzazione delle banche dati, sull'architettura del sito web e sulle funzionalità di consultazione a livello regionale, provinciale e comunale. MAR.T.IN.S. è stato concepito come uno strumento di supporto alle imprese e alle amministrazioni pubbliche, per favorire la pianificazione dello sviluppo industriale, la promozione delle opportunità territoriali e i processi di internazionalizzazione delle attività produttive.`,
    image: placeholderImage,
  },

  // 2005
  {
    id: "2005-towards-an-integrated-approach-of-combatting-undeclared-labour",
    kind: "work",
    title: "Towards an Integrated Approach of Combatting Undeclared Labour",
    year: 2005,
    period: "Agosto 2004 – marzo 2005",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "DataAnalyticsStatistics",
    ],
    client: "Camera di Commercio, Industria, Artigianato e Agricoltura di Catanzaro",
    fundingProgram: "Fondo Sociale Europeo (FSE) – Articolo 6 «Azioni innovative e assistenza tecnica» del Regolamento (CE) n. 1784/1999",
    references: [
      "Determinazione del Segretario Generale n. 170 del 3 agosto 2004",
    ],
    partners: [
      "Provincia di Catanzaro (capofila)",
      "CNA",
      "CNCA",
      "Censaca CISL",
      "Fidart",
      "Camera di Commercio di Catanzaro",
    ],
    summary: "Analisi socio-economica e mappatura territoriale del sistema occupazionale della provincia di Catanzaro, a supporto delle strategie di contrasto al lavoro sommerso.",
    description: `Analisi socio-economica e mappatura territoriale del sistema occupazionale della provincia di Catanzaro, a supporto delle strategie di contrasto al lavoro sommerso.

TEA ha partecipato, a supporto della Camera di Commercio di Catanzaro, al progetto europeo Towards an Integrated Approach of Combatting Undeclared Labour, finanziato dal Fondo Sociale Europeo e finalizzato alla definizione di strategie condivise per il contrasto al lavoro sommerso e la promozione dello sviluppo occupazionale locale.

Nell'ambito dell'Azione 1, dedicata all'analisi del sistema occupazionale della provincia di Catanzaro, TEA ha contribuito alla mappatura del tessuto economico territoriale, alla ricerca socio-economica e alla realizzazione di indagini finalizzate ad approfondire le caratteristiche e le dinamiche dell'economia sommersa. Le attività hanno previsto la raccolta e l'elaborazione di dati, l'analisi delle opportunità e dei vincoli allo sviluppo locale e il supporto all'organizzazione di focus group con rappresentanti delle imprese, delle istituzioni e della comunità territoriale.

Il lavoro ha inoltre compreso l'analisi del quadro normativo relativo alle politiche per l'occupazione e l'elaborazione dei risultati delle indagini, contribuendo alla costruzione di un quadro conoscitivo utile alla programmazione degli interventi e all'integrazione delle politiche di contrasto al lavoro irregolare con le strategie di sviluppo economico e occupazionale del territorio.`,
    image: placeholderImage,
  },
  {
    id: "2005-digitalizzazione-di-frammenti-pergamenacei",
    kind: "work",
    title: "Digitalizzazione di frammenti pergamenacei",
    year: 2005,
    period: "Giugno – luglio 2005 (acquisizione a giugno; consegna documentata a luglio)",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "CulturalHeritageTechnologies",
      "Digitalizzazione",
      "RestauroVirtuale",
    ],
    client: "Comune di Lamezia Terme – Casa del Libro Antico",
    references: [
      "Determinazione comunale n. 208 del 27 dicembre 2004",
    ],
    summary: "Acquisizione multispettrale e valorizzazione digitale di manoscritti pergamenacei storici custoditi presso la Casa del Libro Antico di Lamezia Terme.",
    description: `Acquisizione multispettrale e valorizzazione digitale di manoscritti pergamenacei storici custoditi presso la Casa del Libro Antico di Lamezia Terme.

TEA ha realizzato, per conto del Comune di Lamezia Terme, un intervento di digitalizzazione di nove frammenti e manoscritti pergamenacei di diversa provenienza e datazione, custoditi presso la Casa del Libro Antico, con l'obiettivo di favorirne la conservazione, lo studio e la valorizzazione.

L'attività ha previsto l'acquisizione digitale dei documenti mediante una camera multispettrale, utilizzando immagini nello spettro visibile (RGB) e nell'infrarosso. Le operazioni, condotte direttamente presso la sede dell'istituto e senza contatto fisico con gli originali, hanno consentito di documentare entrambi i lati delle pergamene e di ottenere immagini utili all'analisi delle scritture e dello stato di conservazione. Il progetto ha inoltre compreso attività di elaborazione digitale delle immagini, finalizzate a migliorarne la leggibilità.

L'intervento è stato completato con la produzione di supporti digitali contenenti le immagini originali ed elaborate e materiali di presentazione. Nell'ambito delle attività è stata inoltre condotta una sperimentazione non invasiva sulla superficie di un globo terracqueo del XVII secolo, ampliando l'applicazione delle tecnologie multispettrali alla documentazione di differenti tipologie di beni culturali.`,
    image: placeholderImage,
  },

  // 2004
  {
    // TODO: Scheda accorpata; mantenuto un ID del dataset precedente.
    id: "2004-isyreadet-integrated-system-for-recovery-and-archiving-degraded-texts",
    kind: "work",
    title: "ISyReADeT – System for Recovery and Archiving Degraded Texts",
    year: 2004,
    period: "Maggio 2001 – febbraio 2002; gennaio 2003 – dicembre 2004",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "ProjectManagement",
      "Ricerca&Sviluppo",
      "RestauroVirtuale",
      "SoftwareDevelopment",
      "CulturalHeritageTechnologies",
    ],
    originalTitle: "ISyReADeT – Integrated System for Recovery and Archiving Degraded Texts",
    client: "Commissione Europea – Direzione Generale Information Society",
    fundingBody: "Commissione Europea",
    fundingProgram: "V Programma Quadro per la Ricerca e lo Sviluppo Tecnologico – CRAFT",
    references: [
      "Exploratory Award Contract n. IST-1999-57344 del 1° maggio 2001",
      "Cooperative Research Contract n. IST-1999-57462 del 23 dicembre 2002",
    ],
    partners: [
      "ACCISS Bretagne (Francia)",
      "Art Innovation e Art Conservation (Paesi Bassi)",
      "Atelier Quillet (Francia)",
      "Transmedia Technology (Regno Unito)",
      "CNR – Istituto per i Processi Chimico-Fisici e Istituto di Scienza e Tecnologie dell'Informazione (Italia)",
      "ENST Bretagne (Francia)",
    ],
    role: "Coordinamento scientifico del progetto",
    summary: "Progetto europeo di ricerca cooperativa per l’acquisizione digitale, il restauro virtuale e l’archiviazione di documenti storici deteriorati.",
    description: `ISyReADeT è un progetto europeo di ricerca cooperativa (CRAFT), coordinato da TEA e finanziato dalla Commissione Europea nell'ambito del V Programma Quadro per la Ricerca e lo Sviluppo Tecnologico, finalizzato allo sviluppo di un sistema integrato hardware e software per l'acquisizione digitale, il restauro virtuale e l'archiviazione di documenti storici deteriorati.

Il progetto, preceduto da uno studio preliminare di fattibilità, ha coinvolto partner industriali e istituti di ricerca europei nello sviluppo di soluzioni basate sull'acquisizione multispettrale e sull'elaborazione digitale delle immagini, con l'obiettivo di migliorare la leggibilità di manoscritti e documenti danneggiati, preservandone l'integrità fisica e facilitandone la consultazione.

TEA ha curato il coordinamento scientifico del progetto, contribuendo alla definizione dei requisiti del sistema, all'analisi delle esigenze di biblioteche e archivi e alla selezione di documenti storici per le attività sperimentali. Ha inoltre partecipato alla valutazione e alla diffusione dei risultati e alle attività di validazione del prototipo integrato.`,
    image: placeholderImage,
  },
  {
    id: "2004-plateario",
    kind: "work",
    title: "Plateario - Digitalizzazione e restauro virtuale della Practica Brevis",
    year: 2004,
    period: "Giugno – novembre 2004",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Digitalizzazione",
      "RestauroVirtuale",
      "CulturalHeritageTechnologies",
    ],
    client: "Amministrazione Provinciale di Salerno",
    references: [
      "Determina n. 206 del 9 giugno 2004",
    ],
    summary: "Acquisizione multispettrale e restauro virtuale del manoscritto medievale Practica Brevis, con realizzazione di un CD-ROM divulgativo.",
    description: `Acquisizione multispettrale e restauro virtuale del manoscritto medievale Practica Brevis, con realizzazione di un CD-ROM divulgativo.

TEA ha realizzato un intervento di acquisizione digitale e restauro virtuale del manoscritto Practica Brevis, documento risalente al XII secolo e legato alla tradizione della Scuola Medica Salernitana.

L’attività ha previsto la digitalizzazione del manoscritto mediante camera multispettrale, con acquisizioni nel visibile e nel non visibile, finalizzate a migliorare la leggibilità del testo e a mettere in evidenza dettagli non immediatamente percepibili a occhio nudo. Le immagini ottenute sono state successivamente elaborate attraverso tecniche di image enhancement, nell’ottica di una restituzione digitale non invasiva del bene culturale.

Il progetto si è concluso con la realizzazione di un CD-ROM divulgativo, concepito come strumento di consultazione e valorizzazione del manoscritto, arricchito da contenuti di contestualizzazione storico-culturale e da un’interfaccia che consentiva l’esplorazione delle pagine e delle diverse modalità di visualizzazione.`,
    image: placeholderImage,
  },

  // 2003
  {
    id: "2003-data",
    kind: "work",
    title: "@-data",
    year: 2003,
    period: "Aprile – novembre 2003",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
      "WebDevelopment",
    ],
    client: "Camera di Commercio, Industria, Artigianato e Agricoltura di Catanzaro",
    references: [
      "Convenzione del 29 aprile 2003",
    ],
    summary: "Sistema informativo per la valorizzazione delle basi dati della Camera di Commercio di Catanzaro.",
    description: `Sistema informativo per la valorizzazione delle basi dati della Camera di Commercio di Catanzaro.

TEA ha realizzato, per conto della Camera di Commercio di Catanzaro, @-data, un sistema informativo territoriale finalizzato a valorizzare e rendere accessibili le informazioni sulle aree destinate agli insediamenti produttivi nella provincia.

Il progetto ha previsto l'integrazione delle banche dati alfanumeriche della Camera di Commercio con informazioni geografiche e cartografiche, attraverso la raccolta, la verifica e l'elaborazione dei dati territoriali. Il sistema WebGIS consente di consultare le caratteristiche, la disponibilità e la localizzazione delle aree produttive, offrendo una visione integrata delle opportunità di insediamento presenti sul territorio.

Nato nell'ambito delle iniziative di digitalizzazione dei servizi della Pubblica Amministrazione, @-DATA è stato concepito come strumento di supporto alla programmazione dello sviluppo industriale e all'orientamento di imprese ed enti locali, facilitando l'accesso alle informazioni utili per la pianificazione degli investimenti e la valorizzazione delle risorse territoriali.`,
    image: placeholderImage,
  },
  {
    id: "2003-digitalizzazione-dello-statuto-dell-arte-della-seta",
    kind: "work",
    title: "Digitalizzazione dello Statuto dell'Arte della Seta",
    year: 2003,
    period: "Settembre – novembre 2003",
    areas: [
      "imaging-multispettrale",
    ],
    tags: [
      "Digitalizzazione",
      "RestauroVirtuale",
      "CulturalHeritageTechnologies",
      "WebDevelopment",
    ],
    client: "Camera di Commercio, Industria, Artigianato e Agricoltura di Catanzaro",
    references: [
      "Determinazione del Segretario Generale n. 483 del 23 settembre 2003",
    ],
    summary: "Acquisizione multispettrale, restauro virtuale e valorizzazione digitale dello Statuto dell'Arte della Seta di Catanzaro.",
    description: `Acquisizione multispettrale, restauro virtuale e valorizzazione digitale dello Statuto dell'Arte della Seta di Catanzaro.

TEA ha realizzato, per conto della Camera di Commercio di Catanzaro, un intervento di digitalizzazione e restauro virtuale dello Statuto dell'Arte della Seta, documento storico presumibilmente risalente al XVI secolo e testimonianza della tradizione serica che ha caratterizzato per secoli l'identità culturale ed economica della città.

L'attività ha previsto l'acquisizione digitale delle pagine mediante una camera multispettrale, attraverso tecniche di riflettografia infrarossa e fluorescenza ultravioletta. L'impiego di queste tecnologie ha permesso di esaminare caratteristiche del documento difficilmente percepibili a occhio nudo, evidenziando alterazioni degli inchiostri, tracce di degrado e possibili interventi precedenti. Le immagini acquisite sono state successivamente elaborate con tecniche di image enhancement, finalizzate a migliorare la leggibilità dei contenuti senza intervenire fisicamente sull'originale.

Il progetto si è concluso con la realizzazione di un CD-ROM divulgativo strutturato come un percorso di consultazione digitale, sviluppato in HTML e fruibile attraverso un browser. L'intervento ha contribuito alla valorizzazione e alla conoscenza di un'importante testimonianza del patrimonio storico di Catanzaro, rendendone possibile una modalità di esplorazione arricchita dalle informazioni ottenute attraverso l'imaging multispettrale.`,
    image: placeholderImage,
  },

  // 2002
  {
    // TODO: Scheda accorpata; mantenuto un ID del dataset precedente.
    id: "2002-sportello-impresa-aggiornamento-dati",
    kind: "work",
    title: "Sportello Impresa",
    year: 2002,
    period: "Ottobre – dicembre 2000, con aggiornamento nel 2002",
    areas: [
      "consulenza-statistica",
    ],
    tags: [
      "GIS&WebGIS",
      "WebDevelopment",
    ],
    client: "Camera di Commercio, Industria, Artigianato e Agricoltura di Catanzaro",
    references: [
      "Convenzione del 13 ottobre 2000",
    ],
    summary: "Indagine sulle opportunità di localizzazione industriale.",
    description: `Indagine sulle opportunità di localizzazione industriale.

Nell'ambito del progetto Sportello Impresa, TEA ha realizzato, per conto della Camera di Commercio di Catanzaro, un'indagine territoriale sulle opportunità di localizzazione industriale nei comuni della provincia.

L'attività ha previsto la raccolta e l'organizzazione di informazioni relative agli strumenti urbanistici, ai Piani per gli Insediamenti Produttivi (PIP) e alle aree industriali, con particolare attenzione alla disponibilità dei lotti, alle infrastrutture presenti e all'accessibilità dei territori.

Il progetto ha incluso la realizzazione di un sito web dedicato alla consultazione delle informazioni raccolte. Avviato nel 2000, è stato successivamente oggetto di un intervento di aggiornamento dei dati nel 2002.`,
    image: placeholderImage,
  },

  // 2001
  {
    // TODO: Verificare la competenza: GIS & WebGIS.
    id: "2001-studio-di-fattibilita-per-la-realizzazione-di-una-infrastruttura-di-re",
    kind: "work",
    title: "Studio di fattibilità per una rete integrata di monitoraggio dei rischi ambientali in Calabria",
    year: 2001,
    period: "Maggio – settembre 2001",
    areas: [
      "consulenza-statistica",
    ],
    client: "Regione Calabria",
    references: [
      "Contratto repertorio n. 0575 del 10 maggio 2001",
    ],
    partners: [
      "APRI S.p.A.",
      "APRI Ambiente S.r.l.",
      "Planetek Italia S.r.l.",
      "InnovaReggio",
      "Geotechnical",
    ],
    summary: "Studio di fattibilità per la realizzazione di una infrastruttura di rete per rischio sismico, idrogeologico e difesa dei litorali, con applicazione di tecnologie avanzate.",
    description: `Studio di fattibilità per la realizzazione di una infrastruttura di rete per rischio sismico, idrogeologico e difesa dei litorali, con applicazione di tecnologie avanzate.

TEA ha partecipato, in raggruppamento temporaneo di imprese (ATI), alla realizzazione di uno studio di fattibilità commissionato dalla Regione Calabria per la progettazione di una rete integrata di monitoraggio dei rischi ambientali, con particolare riferimento ai fenomeni sismici, al dissesto idrogeologico e all'erosione costiera.

Lo studio ha esaminato le soluzioni tecnologiche, organizzative ed economiche necessarie alla realizzazione di un sistema per la raccolta, l'elaborazione e la gestione dei dati territoriali e ambientali, a supporto delle attività di prevenzione dei rischi e di pianificazione regionale.

Nell'ambito del progetto, TEA ha coordinato l'analisi della domanda, contribuendo alla progettazione delle indagini, all'elaborazione statistica dei dati e all'individuazione delle esigenze informative dei potenziali utilizzatori del sistema. Ha inoltre partecipato all'analisi dell'offerta e alla valutazione della fattibilità economico-finanziaria dell'infrastruttura proposta.`,
    image: placeholderImage,
  },
]