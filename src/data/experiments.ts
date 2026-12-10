import type { Experiment } from "@/types/experiment";
import testHero from "@/assets/images/decorative/testHero.webp";

// Immagine temporanea: sostituire con le immagini delle singole sperimentazioni.
const placeholderImage: Experiment["image"] = {
    src: testHero,
    alt: "",
};

export const experiments: Experiment[] = [
    // 2018
    {
        id: "2018-acquisizione-multispettrale-scuola-di-alta-formazione-allistituto-cent",
        kind: "experiment",
        title: "Acquisizione multispettrale – Scuola di Alta Formazione dell’Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario",
        year: 2018,
        period: "8–9 marzo 2018",
        location: "Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario, Roma",
        context: "Corso di Informatica applicata ai Beni Culturali – Scuola di Alta Formazione",
        summary: "Indagini multispettrali su tredici disegni di Leonardo da Vinci, il Codice sul volo degli uccelli e altri manufatti di interesse storico.",
        description: `Campagna di acquisizione multispettrale realizzata nell’ambito del corso di Informatica applicata ai Beni Culturali della Scuola di Alta Formazione, con finalità didattiche e sperimentali.

Le indagini hanno interessato tredici disegni di Leonardo da Vinci, tra cui l’Autoritratto, oltre al Codice sul volo degli uccelli, a frammenti dei Papiri di Ercolano, a un testo sacro siriaco del XV secolo proveniente da Qaraqosh e alla Guida dei Perplessi di Maimonide del 1349.

I manufatti sono stati acquisiti nel visibile, nell’infrarosso e in fluorescenza UV, integrando imaging multispettrale, riprese ad alta definizione, composizioni in falso colore e tecniche di elaborazione digitale finalizzate a evidenziare particolari non visibili a occhio nudo, migliorare la leggibilità e analizzare inchiostri e pigmenti.

Le analisi condotte sui disegni e sul Codice sul volo degli uccelli hanno consentito di mettere in evidenza dettagli e tracce sottostanti non immediatamente percepibili nel visibile.`,
        image: placeholderImage,
    },

    // 2017
    {
        id: "2017-acquisizione-multispettrale-scuola-di-alta-formazione-allistituto-cent",
        kind: "experiment",
        title: "Acquisizione multispettrale – Scuola di Alta Formazione dell’Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario",
        year: 2017,
        period: "9–10 marzo 2017",
        location: "Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario, Roma",
        context: "Corso di Informatica applicata ai Beni Culturali – Scuola di Alta Formazione",
        summary: "Indagini multispettrali sul Testamento di Marco Polo, la Bolla del Perdono di Celestino V e altri documenti storici.",
        description: `Campagna di acquisizione multispettrale realizzata nell’ambito del corso di Informatica applicata ai Beni Culturali della Scuola di Alta Formazione dell’Istituto, con finalità didattiche e sperimentali.

Le indagini hanno interessato il Testamento di Marco Polo del 1324, la Bolla del Perdono di Celestino V del 1294, un codice etiopico della seconda metà del XVII secolo e alcuni diplomi di laurea di area catanese databili tra XVII e XVIII secolo.

I documenti sono stati acquisiti nel visibile, nell’infrarosso e in fluorescenza UV, integrando riprese multispettrali e immagini ad alta definizione. Le analisi sono state finalizzate allo studio degli inchiostri, al miglioramento della leggibilità e all’individuazione di elementi non visibili a occhio nudo, anche mediante composizioni in falso colore e tecniche di elaborazione digitale.`,
        image: placeholderImage,
    },

    // 2016
    {
        id: "2016-acquisizione-multispettrale-scuola-di-alta-formazione-allistituto-cent",
        kind: "experiment",
        title: "Acquisizione multispettrale – Scuola di Alta Formazione dell’Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario",
        year: 2016,
        period: "15–16 marzo 2016",
        location: "Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario, Roma",
        context: "Corso di Informatica applicata ai Beni Culturali – Scuola di Alta Formazione",
        summary: "Acquisizioni multispettrali sulla Chartula di San Francesco d’Assisi, miniature indiane, Quaderni del carcere di Gramsci e altri documenti storici.",
        description: `Campagna di acquisizione multispettrale realizzata nell’ambito del corso di Informatica applicata ai Beni Culturali della Scuola di Alta Formazione dell’Istituto, con finalità didattiche e sperimentali. Le attività hanno consentito agli studenti di osservare direttamente le procedure di acquisizione e analisi di documenti e manufatti mediante tecniche non invasive.

Le indagini hanno interessato, tra gli altri materiali, la Chartula di San Francesco d’Assisi del 1224, quattro miniature indiane del Museo Nazionale d’Arte Orientale di Roma e i Quaderni del carcere di Antonio Gramsci. Sono stati inoltre acquisiti un testo del XVI secolo, una pergamena del XVII secolo e alcune pagine di un manoscritto yemenita.

Le acquisizioni sono state effettuate nel visibile e nell’infrarosso, integrate da immagini in falso colore e, per la Chartula, da riprese ad alta definizione. L’analisi IR delle miniature indiane ha evidenziato in alcuni casi parti del disegno preparatorio sottostante.`,
        image: placeholderImage,
    },

    // 2015
    {
        id: "2015-acquisizione-multispettrale-scuola-di-alta-formazione-allistituto-cent",
        kind: "experiment",
        title: "Acquisizione multispettrale – Scuola di Alta Formazione dell’Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario",
        year: 2015,
        period: "4–5 maggio 2015",
        location: "Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario, Roma",
        context: "Corso di Informatica applicata ai Beni Culturali – Scuola di Alta Formazione",
        summary: "Indagini multispettrali sul Testamento di Cristina di Svezia, un disegno di Renato Guttuso, l’Exultet 1 di Gaeta e un manoscritto armeno.",
        description: `Attività sperimentale di acquisizione multispettrale condotta nell’ambito del corso di Informatica applicata ai Beni Culturali della Scuola di Alta Formazione dell’Istituto Centrale per il Restauro e la Conservazione del Patrimonio Archivistico e Librario di Roma.

Le acquisizioni hanno interessato il Testamento di Cristina di Svezia e il documento a esso allegato, un disegno di Renato Guttuso, l’Exultet 1 di Gaeta e alcune pagine di un manoscritto armeno del XIV secolo.

Le indagini sono state effettuate con tecniche non invasive nel visibile, nell’infrarosso e, ove utile, mediante illuminazione UV, con l’obiettivo di migliorare la leggibilità dei testi, analizzare il comportamento degli inchiostri e individuare elementi non percepibili a occhio nudo.

Nel caso del Testamento di Cristina di Svezia, l’analisi delle singole bande del visibile ha evidenziato una maggiore leggibilità del testo nella banda del blu, mentre le acquisizioni infrarosse sul documento allegato hanno attenuato le macchie dovute alla diffusione dell’inchiostro.`,
        image: placeholderImage,
    },
    {
        id: "2015-acquisizione-multispettrale-ad-alta-definizione-e-analisi-riflettograf",
        kind: "experiment",
        title: "Acquisizione multispettrale, ad alta definizione e analisi riflettografica – Archivio Storico della Pontificia Università Gregoriana",
        year: 2015,
        period: "4 febbraio 2015",
        location: "Archivio Storico della Pontificia Università Gregoriana, Roma",
        summary: "Acquisizioni multispettrali e analisi riflettografica di manoscritti e documenti antichi per lo studio di scritture e particolari nascosti.",
        description: `Attività sperimentale di acquisizione multispettrale e ad alta definizione condotta su alcuni manoscritti e documenti antichi conservati presso l’Archivio Storico della Pontificia Università Gregoriana di Roma.

L’intervento ha previsto acquisizioni nel visibile e in bande non visibili dello spettro, integrate da riprese ad alta definizione e successive analisi riflettografiche, con l’obiettivo di migliorare la leggibilità dei testi e mettere in evidenza scritture, elementi grafici e particolari difficilmente percepibili a occhio nudo.

Le acquisizioni sono state eseguite con metodologie non invasive, documentando anche particolari quali scritture sottostanti, filigrane, miniature ed elementi presenti sui supporti cartacei.`,
        image: placeholderImage,
    },

    // 2014
    {
        id: "2014-acquisizione-multispettrale-e-ad-alta-definizione-fondazione-camillo-c",
        kind: "experiment",
        title: "Acquisizione multispettrale e ad alta definizione – Fondazione Camillo Caetani",
        year: 2014,
        period: "19 Dicembre 2014",
        location: "Fondazione Camillo Caetani, Roma",
        summary: "Indagini multispettrali sullo Statuto della Città di Sermoneta, finalizzate alla ricerca della firma cancellata di Lucrezia Borgia.",
        description: `Indagine multispettrale e acquisizione ad alta definizione di alcune pagine dello Statuto della Città di Sermoneta, conservato presso la Fondazione Camillo Caetani di Roma.

L’intervento, realizzato in loco con tecniche totalmente non invasive, ha previsto acquisizioni nel visibile, ultravioletto e infrarosso, integrate da immagini ad alta risoluzione, con l’obiettivo di individuare scritte e particolari non più visibili a occhio nudo.

L’analisi era finalizzata in particolare alla ricerca della firma di Lucrezia Borgia, cancellata dal documento. L’imaging multispettrale ha consentito di evidenziare tracce della scrittura originaria e di approfondire la lettura delle parti abrase o alterate dello Statuto.`,
        image: placeholderImage,
    },
    {
        id: "2014-acquisizione-multispettrale-tridimensionale-ad-alta-definizione-e-anal",
        kind: "experiment",
        title: "Acquisizione multispettrale, tridimensionale e ad alta definizione – Museo Copernicano dell’Osservatorio Astronomico di Roma",
        year: 2014,
        period: "Settembre – Dicembre 2014",
        location: "Museo Copernicano dell’Osservatorio Astronomico di Roma",
        summary: "Acquisizioni multispettrali, tridimensionali e ad alta definizione di manufatti del Museo Copernicano, tra cui il Globo di Mercatore.",
        description: `Attività sperimentale di acquisizione multispettrale, tridimensionale e ad alta definizione condotta su alcuni manufatti conservati presso il Museo Copernicano dell’Osservatorio Astronomico di Roma.

Le indagini hanno previsto l’impiego integrato di tecniche di imaging per la documentazione digitale e l’analisi riflettografica delle opere, con acquisizioni finalizzate allo studio di caratteristiche superficiali e particolari non immediatamente percepibili a occhio nudo.

Tra i manufatti analizzati figurava il Globo di Mercatore del 1541, sottoposto il 18 dicembre 2014 ad acquisizioni multispettrali, tridimensionali e ad alta definizione. La campagna ha interessato anche altri oggetti della collezione del Museo Copernicano.`,
        image: placeholderImage,
    },

    // 2009
    {
        id: "2009-analisi-riflettografica-museo-di-civico-di-altomonte",
        kind: "experiment",
        title: "Analisi riflettografica – Museo Civico di Altomonte",
        year: 2009,
        period: "Novembre 2009",
        location: "Museo Civico di Altomonte (CS)",
        context: "Corso di formazione interno dedicato all’analisi riflettografica",
        summary: "Analisi riflettografica di dipinti e tavole lignee mediante acquisizioni nel visibile, nell’infrarosso e nell’ultravioletto.",
        description: `Attività sperimentale di analisi riflettografica condotta su dipinti e tavole lignee conservati presso il Museo Civico di Altomonte.

Le indagini hanno previsto acquisizioni nel visibile, nell’infrarosso e nell’ultravioletto, finalizzate alla lettura di particolari non immediatamente percepibili a occhio nudo e alla sperimentazione delle tecniche di imaging applicate allo studio delle opere pittoriche.

L’attività si è svolta il 23 e 24 novembre 2009 nell’ambito di un corso di formazione interno dedicato alle metodologie e alle procedure di analisi riflettografica.`,
        image: placeholderImage,
    },
    {
        id: "2009-acquisizione-digitale-e-restauro-virtuale-biblioteca-medicea-laurenzia",
        kind: "experiment",
        title: "Acquisizione digitale e restauro virtuale – Biblioteca Medicea Laurenziana di Firenze",
        year: 2009,
        period: "Gennaio 2009",
        location: "Biblioteca Medicea Laurenziana, Firenze",
        relatedProject: "RESTArTS",
        summary: "Acquisizione multispettrale e restauro virtuale di un cartiglio parzialmente cancellato di Vittorio Alfieri.",
        description: `Attività sperimentale di acquisizione multispettrale e restauro virtuale condotta il 21 gennaio 2009 presso la Biblioteca Medicea Laurenziana di Firenze.

L’intervento ha riguardato un cartiglio di Vittorio Alfieri, datato 23 giugno 1781 e relativo alla versificazione dell’Antigone (28 I, c. 89v), il cui testo risultava parzialmente cancellato.

Il documento è stato acquisito nel visibile, nell’infrarosso e nell’ultravioletto. Le immagini ottenute sono state successivamente elaborate mediante tecniche di image enhancement e restauro virtuale, con l’obiettivo di migliorare la leggibilità delle parti cancellate e recuperare informazioni non immediatamente percepibili a occhio nudo.

L’attività è stata realizzata nell’ambito del progetto RESTArTS.`,
        image: placeholderImage,
    },

    // 2008
    {
        id: "2008-analisi-riflettografica-e-acquisizione-digitale-biblioteca-nazionale-d",
        kind: "experiment",
        title: "Analisi riflettografica e acquisizione digitale – Biblioteca Nazionale di Napoli",
        year: 2008,
        period: "Dicembre 2008",
        location: "Officina dei Papiri Ercolanesi, Biblioteca Nazionale di Napoli",
        relatedProject: "RESTArTS",
        summary: "Acquisizione digitale e analisi riflettografica di palinsesti e frammenti dei Papiri di Ercolano nell’ambito del progetto RESTArTS.",
        description: `Attività sperimentale di acquisizione digitale e analisi riflettografica condotta il 2 dicembre 2008 presso l’Officina dei Papiri Ercolanesi della Biblioteca Nazionale di Napoli.

Le indagini hanno interessato palinsesti e alcuni frammenti dei Papiri di Ercolano, sottoposti ad acquisizioni nel visibile e nell’infrarosso con tecniche di imaging multispettrale, finalizzate a migliorare la leggibilità dei testi e a evidenziare tracce e particolari non immediatamente percepibili a occhio nudo.

Le acquisizioni sono state realizzate nell’ambito delle attività del progetto RESTArTS.`,
        image: placeholderImage,
    },

    // 2005
    {
        id: "2005-analisi-riflettografica-chiesa-del-ss-salvatore-delleremo-dei-camaldol",
        kind: "experiment",
        title: "Analisi riflettografica – Chiesa del SS. Salvatore dell’Eremo dei Camaldoli",
        year: 2005,
        period: "Novembre 2005",
        location: "Chiesa del SS. Salvatore dell’Eremo dei Camaldoli, Napoli",
        summary: "Analisi riflettografica di cinque opere pittoriche del XVII secolo per individuare disegni preparatori, pentimenti e interventi di restauro.",
        description: `Sperimentazione di tecniche di analisi riflettografica applicate a dipinti su tela e su tavola conservati presso la Chiesa del SS. Salvatore dell’Eremo dei Camaldoli di Napoli, svolta il 18 novembre 2005.

L’attività ha previsto acquisizioni nel visibile e nel vicino infrarosso mediante camera CCD multispettrale, finalizzate a individuare disegni preparatori, pentimenti, stesure pittoriche nascoste e interventi di restauro non immediatamente visibili a occhio nudo.

Le indagini hanno interessato cinque opere del XVII secolo, tra cui l’Ultima Cena di Massimo Stanzione e la tavola Assunzione di Cristo ed Eterno Padre, attribuita dubitativamente a Federico Barocci. Le acquisizioni hanno evidenziato, tra l’altro, interventi di restauro successivi e, sulla tavola, disegni preparatori e ripensamenti dell’artista.`,
        image: placeholderImage,
    },
    {
        id: "2005-acquisizioni-multispettrali-e-analisi-riflettografica-biblioteca-della",
        kind: "experiment",
        title: "Acquisizioni multispettrali e analisi riflettografica – Università del Sannio",
        year: 2005,
        period: "Maggio 2005",
        location: "Biblioteca della Facoltà di Economia dell’Università del Sannio, Benevento",
        summary: "Acquisizioni nell’infrarosso e imaging iperspettrale nel visibile per lo studio e il miglioramento della leggibilità di testi antichi.",
        description: `Attività sperimentale di acquisizione digitale e analisi riflettografica su testi antichi conservati presso la Biblioteca della Facoltà di Economia dell’Università del Sannio.

Le indagini, condotte mediante acquisizioni nell’infrarosso e imaging iperspettrale nel visibile, sono state finalizzate allo studio delle caratteristiche dei documenti e alla valutazione delle potenzialità delle tecniche di imaging per il miglioramento della leggibilità dei testi.`,
        image: placeholderImage,
    },
    {
        id: "2005-tecniche-di-diagnostica-non-invasiva-certosa-di-san-lorenzo-di-padula",
        kind: "experiment",
        title: "Tecniche di diagnostica non invasiva – Certosa di San Lorenzo di Padula",
        year: 2005,
        period: "Maggio 2005",
        location: "Certosa di San Lorenzo di Padula, Salerno",
        context: "VII Settimana della Cultura",
        summary: "Applicazione di tecniche di diagnostica non invasiva su un’opera su supporto ligneo nell’ambito della VII Settimana della Cultura.",
        description: `Attività sperimentale condotta presso la Certosa di San Lorenzo di Padula nell’ambito della VII Settimana della Cultura, dedicata all’applicazione di tecniche di diagnostica non invasiva su un’opera su supporto ligneo.

La sperimentazione è stata finalizzata a esplorare le potenzialità delle tecniche di imaging multispettrale per lo studio e la conoscenza dei manufatti artistici, attraverso indagini che non comportano alterazioni dell’opera originale.`,
        image: placeholderImage,
    },
    {
        id: "2005-acquisizioni-multispettrali-laboratorio-di-restauro-della-soprintenden",
        kind: "experiment",
        title: "Acquisizioni multispettrali – Laboratorio di Restauro della Soprintendenza Beni Artistici della Calabria",
        year: 2005,
        period: "Aprile 2005",
        location: "Laboratorio di Restauro della Soprintendenza Beni Artistici della Calabria, Cosenza",
        summary: "Indagini multispettrali su un dipinto su tela e una tavola lignea del XVII secolo, con analisi del disegno preparatorio e degli interventi di restauro.",
        description: `Sperimentazione del sistema di imaging multispettrale TEA applicato alla diagnostica e alla conservazione di opere pittoriche, svolta il 19 aprile 2005 presso il Laboratorio di Restauro della Soprintendenza a Cosenza.

Le acquisizioni hanno interessato il dipinto su tela Una Santa Martire, del XVII secolo, e la tavola Arcangeli Michele e Gabriele con Cristo sapiente, datata 1674, mediante riprese nel visibile, nell’infrarosso e nell’ultravioletto.

Sul dipinto su tavola, le acquisizioni in infrarosso hanno evidenziato il disegno preparatorio, alcuni ripensamenti dell’artista, decorazioni non visibili a occhio nudo e una scritta riconducibile probabilmente alla firma dell’autore; le riprese UV hanno inoltre consentito di localizzare interventi di restauro successivi.`,
        image: placeholderImage,
    },

    // 2004
    {
        id: "2004-acquisizioni-multispettrali-istituto-centrale-di-patologia-del-libro",
        kind: "experiment",
        title: "Acquisizioni multispettrali – Istituto Centrale di Patologia del Libro",
        year: 2004,
        period: "Settembre 2004",
        location: "Istituto Centrale di Patologia del Libro, Roma",
        summary: "Acquisizione multispettrale ed elaborazione digitale di cartografie antiche relative a Venezia e al Mediterraneo.",
        description: `Attività sperimentale di acquisizione digitale multispettrale e applicazione di tecniche di image enhancement su cartografie antiche presso l’Istituto Centrale di Patologia del Libro di Roma.

Le indagini hanno interessato cartografie storiche relative a Venezia e al Mediterraneo, attraverso acquisizioni multispettrali, comprendenti riprese nell’infrarosso, e successive elaborazioni digitali delle immagini.

La sperimentazione ha riguardato, in particolare, il miglioramento della leggibilità di timbri, iscrizioni e annotazioni manoscritte presenti sui documenti, attraverso tecniche di elaborazione finalizzate a incrementare il contrasto e a distinguere tali elementi dalla rappresentazione cartografica.`,
        image: placeholderImage,
    },
]