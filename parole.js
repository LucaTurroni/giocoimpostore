// Vocabolario di Impostore.
// f = facile, m = medio, d = difficile (parole note a tutti ma difficili da far capire), e = estremo (parole rare e concetti sfuggenti).
// Solo parole singole, separate da virgola: per aggiungerne basta scriverle in fondo alla riga giusta.
const PAROLE = {
"Cibo e bevande": {
f: "Pizza,Gelato,Pane,Latte,Mela,Banana,Uovo,Formaggio,Cioccolato,Pasta,Acqua,Caffè,Torta,Patatine,Hamburger,Fragola,Limone,Biscotto,Zucchero,Insalata,Pomodoro,Carota,Miele,Panino,Riso,Arancia,Marmellata,Ciliegia",
m: "Lasagne,Tiramisù,Carbonara,Piadina,Prosciutto,Mozzarella,Risotto,Spritz,Cornetto,Polenta,Arancino,Sushi,Grissini,Gnocchi,Melanzana,Carciofo,Anguria,Popcorn,Tortellini,Pesto,Cannolo,Castagna,Tisana,Kebab,Crostata,Peperoncino,Yogurt,Parmigiano",
d: "Zafferano,Tartufo,Cappero,Tofu,Hummus,Besciamella,Ossobuco,Zenzero,Gorgonzola,Caponata,Sorbetto,Chinotto,Couscous,Baccalà,Avanzi,Scarpetta,Digiuno,Acquolina,Glutine,Degustazione,Sommelier,Radicchio,Finocchio,Sfoglia",
e: "Umami,Retrogusto,Fermentazione,Caglio,Emulsione,Stagionatura,Impiattamento,Convivialità,Mezzadria,Sazietà,Marinatura,Pastorizzazione,Bottarga,Rabarbaro,Tahina,Cardamomo,Mostarda,Topinambur,Cedro,Culatello,Squacquerone,Ribollita,Soffritto,Mantecatura"
},
"Animali": {
f: "Gatto,Cane,Leone,Elefante,Coniglio,Cavallo,Mucca,Maiale,Gallina,Scimmia,Tigre,Orso,Serpente,Farfalla,Ape,Rana,Tartaruga,Topo,Pecora,Giraffa,Zebra,Delfino,Squalo,Pinguino,Lupo,Formica,Ragno,Anatra",
m: "Riccio,Scoiattolo,Coccodrillo,Canguro,Koala,Fenicottero,Polpo,Medusa,Gufo,Pipistrello,Cammello,Struzzo,Granchio,Criceto,Pavone,Aquila,Balena,Volpe,Panda,Camaleonte,Cinghiale,Lucciola,Cicala,Asino,Zanzara,Lumaca,Pappagallo,Ippopotamo",
d: "Ornitorinco,Bradipo,Istrice,Tasso,Salamandra,Lontra,Suricato,Puzzola,Armadillo,Tricheco,Stambecco,Falena,Condor,Piranha,Anguilla,Formichiere,Scarabeo,Iena,Airone,Alpaca,Termite,Lemure,Letargo,Migrazione,Branco,Estinzione,Istinto,Predatore,Metamorfosi",
e: "Mimetismo,Plancton,Tardigrado,Simbiosi,Celacanto,Pedigree,Parassita,Axolotl,Transumanza,Addomesticamento,Bestiario,Muta,Covata,Biodiversità,Mantide,Narvalo,Donnola,Upupa,Esoscheletro"
},
"Casa e oggetti": {
f: "Letto,Sedia,Tavolo,Porta,Finestra,Chiave,Ombrello,Orologio,Specchio,Lampada,Forchetta,Bicchiere,Piatto,Sapone,Spazzolino,Divano,Cuscino,Coperta,Frigorifero,Forno,Scopa,Candela,Forbici,Scatola,Bottiglia,Scala,Telecomando,Asciugamano",
m: "Lavatrice,Aspirapolvere,Moka,Tostapane,Cassaforte,Cacciavite,Martello,Tappeto,Lampadario,Citofono,Accendino,Imbuto,Grattugia,Mestolo,Attaccapanni,Zerbino,Termosifone,Phon,Frullatore,Comodino,Tenda,Rubinetto,Spugna,Cavatappi,Calamita,Bilancia,Portafoglio,Stendino",
d: "Clessidra,Abat-jour,Livella,Centrotavola,Cerniera,Schiaccianoci,Battiscopa,Portaombrelli,Interruttore,Cestello,Fusibile,Calzascarpe,Mensola,Lucchetto,Carrucola,Ditale,Trasloco,Arredamento,Condominio,Muffa,Spiffero,Eredità,Antiquariato,Riordino",
e: "Soqquadro,Cianfrusaglia,Cimelio,Minimalismo,Domotica,Focolare,Usura,Ergonomia,Penombra,Intimità,Obsolescenza,Paravento,Chiavistello,Mortaio,Passe-partout,Lucernario,Trespolo,Morsetto,Intercapedine,Sifone,Tagliacarte,Sottoscala,Trabiccolo,Masserizie"
},
"Luoghi": {
f: "Mare,Montagna,Scuola,Ospedale,Spiaggia,Parco,Cinema,Supermercato,Ristorante,Stadio,Aeroporto,Stazione,Chiesa,Castello,Zoo,Piscina,Bosco,Città,Isola,Lago,Farmacia,Biblioteca,Fattoria,Museo,Hotel,Palestra,Bar,Deserto",
m: "Roma,Venezia,Parigi,Colosseo,Autogrill,Campeggio,Discoteca,Teatro,Faro,Porto,Cimitero,Vulcano,Grotta,Egitto,Giappone,Giungla,Acquario,Commissariato,Lavanderia,Parcheggio,Ascensore,Londra,Sardegna,Milano,Napoli,Terrazza,Cantina,Edicola",
d: "Catacombe,Labirinto,Trincea,Osservatorio,Oasi,Monastero,Hangar,Tribunale,Laguna,Serra,Ambasciata,Stonehenge,Miniera,Dogana,Obitorio,Anfiteatro,Cratere,Chernobyl,Pompei,Palude,Mulino,Islanda,Atlantide,Confine,Periferia,Metropoli,Equatore,Orizzonte,Quartiere,Santuario,Soffitta,Acquedotto,Discarica,Cortile",
e: "Purgatorio,Bermuda,Altrove,Retroscena,Utopia,Eldorado,Atollo,Fiordo,Eremo,Avamposto,Limbo,Enclave,Promontorio,Entroterra"
},
"Lavori": {
f: "Dottore,Maestra,Poliziotto,Pompiere,Cuoco,Cameriere,Parrucchiere,Contadino,Muratore,Cantante,Attore,Calciatore,Pilota,Dentista,Veterinario,Postino,Meccanico,Pittore,Panettiere,Infermiere,Idraulico,Astronauta,Giornalista,Barista,Elettricista,Autista,Pescatore,Ballerina",
m: "Avvocato,Architetto,Detective,Fotografo,Bagnino,Falegname,Giardiniere,Farmacista,Fabbro,Sarto,Arbitro,Giudice,Hostess,Bibliotecario,Youtuber,Tatuatore,Macellaio,Fiorista,Interprete,Psicologo,Tassista,Regista,Programmatore,Educatore,Calzolaio,Estetista,Commercialista,Portiere",
d: "Notaio,Apicoltore,Restauratore,Archeologo,Controfigura,Doppiatore,Spazzacamino,Ventriloquo,Becchino,Meteorologo,Orologiaio,Scenografo,Mercenario,Diplomatico,Geometra,Antennista,Pensionamento,Sindacato,Tirocinio,Straordinari,Burocrazia,Volontario,Magistrato,Dirigente",
e: "Lobbista,Precariato,Prestanome,Vocazione,Gavetta,Consulenza,Perito,Mobbing,Liutaio,Chiromante,Croupier,Palombaro,Tassidermista,Arrotino,Impagliatore,Suggeritore,Ghostwriter,Cartografo,Usuraio,Amanuense,Ciambellano,Araldo,Speziale,Maniscalco"
},
"Sport e giochi": {
f: "Calcio,Nuoto,Tennis,Basket,Pallavolo,Bicicletta,Corsa,Sci,Palla,Rete,Gol,Karate,Danza,Boxe,Carte,Dadi,Nascondino,Scacchi,Puzzle,Altalena,Bambola,Aquilone,Medaglia,Squadra,Allenatore,Yo-yo,Scivolo,Trottola",
m: "Rugby,Golf,Surf,Pattinaggio,Bowling,Biliardo,Monopoly,Tombola,Freccette,Judo,Scherma,Maratona,Olimpiadi,Rigore,Lego,Cruciverba,Sudoku,Briscola,Equitazione,Arrampicata,Trampolino,Yoga,Twister,Canoa,Flipper,Bocce,Motociclismo,Skateboard",
d: "Curling,Parapendio,Fuorigioco,Decathlon,Sumo,Staffetta,Rubamazzo,Domino,Roulette,Cricket,Slittino,Triathlon,Parkour,Badminton,Poker,Pallanuoto,Canottaggio,Bluff,Doping,Riscaldamento,Spareggio,Panchina,Rivincita,Tifoseria,Calciomercato,Alpinismo,Culturismo,Podio,Pareggio,Autogol,Semifinale,Torneo,Ostacoli,Giavellotto,Pentathlon",
e: "Catenaccio,Handicap,Fotofinish,Agonismo,Arrocco,Ammutinamento,Azzardo,Polo,Shangai,Orienteering,Capoeira,Cinquina,Lippa"
},
"Viaggi e trasporti": {
f: "Aereo,Treno,Auto,Nave,Autobus,Moto,Barca,Camion,Taxi,Trattore,Elicottero,Semaforo,Valigia,Zaino,Mappa,Strada,Ponte,Biglietto,Ruota,Casco,Monopattino,Ambulanza,Metropolitana,Passaporto,Benzina,Galleria,Razzo,Tram",
m: "Mongolfiera,Sottomarino,Funivia,Traghetto,Gondola,Crociera,Camper,Autostrada,Casello,Rotonda,Tassametro,Cartolina,Souvenir,Bussola,Navigatore,Paracadute,Vespa,Motoslitta,Seggiolino,Autostop,Clacson,Carrozza,Pullman,Retromarcia,Patente,Distributore,Traffico,Casellante",
d: "Dirigibile,Catamarano,Risciò,Transatlantico,Zattera,Deltaplano,Turbolenza,Aliscafo,Slitta,Autovelox,Timone,Portaerei,Cabriolet,Quad,Check-in,Itinerario,Rotta,Naufragio,Pendolare,Lontananza,Frontiera,Ritardo,Teletrasporto,Contromano,Pellegrinaggio,Dirottamento,Decollo,Sorpasso,Atterraggio,Escursione,Ormeggio",
e: "Esodo,Nomade,Esilio,Clandestino,Overtourism,Meta,Circumnavigazione,Zavorra,Overbooking,Diligenza,Periscopio,Teleferica,Fusoliera,Cabotaggio,Valico,Carovana,Guado"
},
"Natura e clima": {
f: "Sole,Luna,Pioggia,Neve,Vento,Albero,Fiore,Nuvola,Stella,Fiume,Fuoco,Erba,Foglia,Sabbia,Arcobaleno,Temporale,Fulmine,Ghiaccio,Rosa,Roccia,Onda,Fungo,Girasole,Estate,Inverno,Cactus,Nebbia,Conchiglia",
m: "Terremoto,Tornado,Cascata,Tramonto,Eclissi,Valanga,Grandine,Edera,Quercia,Alba,Autunno,Primavera,Palma,Pino,Lava,Iceberg,Rugiada,Tulipano,Corallo,Bonsai,Quadrifoglio,Marea,Tuono,Ortica,Lavanda,Alluvione,Ghiacciaio,Pozzanghera",
d: "Stalattite,Tsunami,Muschio,Geyser,Fossile,Resina,Vischio,Sequoia,Brina,Siccità,Bambù,Sorgente,Baobab,Miraggio,Crepuscolo,Gravità,Radici,Polline,Silenzio,Biodegradabile,Fotosintesi,Uragano,Voragine,Meteorite,Foresta,Frana",
e: "Erosione,Sottobosco,Ecosistema,Equinozio,Desertificazione,Linfa,Humus,Bioluminescenza,Mangrovia,Maestrale,Ambra,Permafrost,Licheni,Faglia,Monsone,Scirocco,Solstizio,Tundra,Estuario,Sedimento,Bonaccia,Risacca"
},
"Corpo e salute": {
f: "Mano,Naso,Occhio,Bocca,Piede,Orecchio,Dente,Capelli,Cuore,Pancia,Dito,Ginocchio,Lingua,Barba,Febbre,Cerotto,Occhiali,Doccia,Tosse,Muscolo,Osso,Sangue,Siringa,Sbadiglio,Baffi,Sonno,Bacio,Starnuto",
m: "Cervello,Scheletro,Polmoni,Stomaco,Ombelico,Lentiggini,Singhiozzo,Raffreddore,Vaccino,Gesso,Stampelle,Termometro,Massaggio,Abbronzatura,Solletico,Lacrima,Sopracciglia,Gomito,Allergia,Aspirina,Radiografia,Cicatrice,Parrucca,Russare,Profumo,Dentiera,Polso,Ascella",
d: "Milza,Clavicola,Tendine,Stetoscopio,Anestesia,Agopuntura,Sonnambulismo,Vertigini,Pacemaker,Adrenalina,Timpano,Retina,Protesi,Bisturi,Metabolismo,Daltonismo,Tetano,Quarantena,Fossette,Defibrillatore,Insonnia,Postura,Respiro,Equilibrio,Ipnosi,Prevenzione,Vertebra,Ormone,Riflesso,Udito,Digestione,Trapianto,Calvizie",
e: "Ipocondria,Longevità,Subconscio,Genoma,Prognosi,Endorfine,Convalescenza,Omeopatia,Placebo,Sinapsi,Placca,Cartilagine,Epidermide,Postumi,Omero"
},
"Storie e personaggi": {
f: "Pirata,Principessa,Drago,Strega,Fantasma,Mago,Vampiro,Re,Robot,Sirena,Cavaliere,Fata,Gigante,Mostro,Befana,Pinocchio,Cenerentola,Biancaneve,Unicorno,Zombie,Alieno,Supereroe,Ninja,Mummia,Tesoro,Regina,Nano,Orco",
m: "Dracula,Frankenstein,Aladino,Zorro,Tarzan,Cupido,Gladiatore,Cowboy,Samurai,Ulisse,Minotauro,Mangiafuoco,Folletto,Ercole,Batman,Superman,Sirenetta,Geppetto,Merlino,Gulliver,Polifemo,Elfo,Raperonzolo,Pulcinella,Arlecchino,Zeus,Gnomo,Godzilla",
d: "Fenice,Centauro,Sfinge,Achille,Icaro,Excalibur,Yeti,Lancillotto,Profezia,Maledizione,Parodia,Flashback,Suspense,Antagonista,Protagonista,Incantesimo,Eroe,Traditore,Leggenda,Favola,Trama,Finale,Indovinello,Oracolo,Spettro,Pegaso",
e: "Antieroe,Cliffhanger,Talismano,Metafora,Epilogo,Nemesi,Cerbero,Golem,Faust,Banshee,Gargoyle,Cyrano,Pantalone,Beatrice,Kraken,Barbablù,Prometeo,Cassandra,Epopea,Prologo,Allegoria,Soliloquio"
},
"Scuola e cultura": {
f: "Libro,Penna,Matita,Quaderno,Gomma,Lavagna,Astuccio,Righello,Banco,Colla,Compiti,Voto,Pagella,Ricreazione,Professore,Diario,Alfabeto,Numero,Disegno,Lettera,Campanella,Temperino,Dizionario,Mappamondo,Storia,Giornale,Pennarello,Fumetto",
m: "Interrogazione,Laurea,Tabellina,Calcolatrice,Compasso,Evidenziatore,Enciclopedia,Poesia,Geografia,Latino,Verbo,Piramide,Faraone,Medioevo,Triangolo,Romanzo,Bidello,Appunti,Assemblea,Supplente,Segnalibro,Geroglifico,Costituzione,Bigliettino,Gita,Diploma,Preside,Tema",
d: "Congiuntivo,Rinascimento,Pergamena,Sinonimo,Illuminismo,Papiro,Crociata,Dialetto,Anagramma,Biografia,Calligrafia,Pregiudizio,Propaganda,Censura,Ipotesi,Democrazia,Empatia,Dilemma,Monarchia,Equazione,Frazione,Repubblica,Proverbio,Archivio",
e: "Paradosso,Dogma,Eresia,Analogia,Relativismo,Retorica,Sofisma,Autodidatta,Plagio,Stoicismo,Tabù,Epigrafe,Etimologia,Onomatopea,Congiura,Esperanto,Palindromo,Acrostico,Inquisizione,Ossimoro,Nichilismo,Epistola,Sillogismo,Aforisma"
},
"Tecnologia": {
f: "Telefono,Computer,Televisione,Radio,Tastiera,Mouse,Batteria,Internet,Videogioco,Cuffie,Stampante,Schermo,Messaggio,Foto,Video,Password,Caricabatterie,Microfono,Tablet,Email,Chiamata,Lampadina,Torcia,Sveglia,Emoji,Selfie,Fotocamera,Presa",
m: "Drone,Bluetooth,Wi-Fi,Smartwatch,Joystick,Hacker,Podcast,WhatsApp,Google,Antenna,Proiettore,Microonde,Notifica,Screenshot,Aggiornamento,Bancomat,Cookie,Spam,Hashtag,Chiavetta,Scanner,Videochiamata,Webcam,Abbonamento,Streaming,Chat,Tutorial,Playlist",
d: "Algoritmo,Router,Modem,Telegrafo,Grammofono,Pixel,Satellite,Walkman,Backup,Cloud,Turbina,Ologramma,Phishing,Laser,Privacy,Bug,Sorveglianza,Dischetto,Radar,Microchip,Sensore,Robotica,Dominio,Traduttore,Server,Telescopio,Simulatore",
e: "Singolarità,Deepfake,Metaverso,Latenza,Automazione,Interfaccia,Compatibilità,Blockchain,Semiconduttore,Firewall,Superconduttore,Captcha,Crittografia,Protocollo,Emulatore,Nanotecnologia,Cibernetica,Transistor,Ridondanza,Bitcoin,Sandbox"
},
"Feste e tempo libero": {
f: "Natale,Pasqua,Compleanno,Carnevale,Halloween,Regalo,Palloncino,Maschera,Matrimonio,Vacanza,Picnic,Capodanno,Festa,Clown,Circo,Giostra,Presepe,Coriandoli,Confetti,Barzelletta,Scherzo,Invito,Brindisi,Costume,Zucca,Petardo,Renna,Torrone",
m: "Ferragosto,Sagra,Karaoke,Lotteria,Grigliata,Bouquet,Mercatino,Falò,Aperitivo,Panettone,Tuffo,Shopping,Giardinaggio,Sauna,Tatuaggio,Damigella,Uncinetto,Terme,Discorso,Lenticchie,Epifania,Fidanzamento,Battesimo,Girotondo,Nubilato,Calendario,Trenino,Tacchino",
d: "Oktoberfest,Rave,Origami,Bricolage,Asta,Cenone,Sbandieratore,Tarantella,Vigilia,Processione,Galateo,Rito,Bomboniera,Modellismo,Pignatta,Quaresima,Buttafuori,Anniversario,Tradizione,Ospitalità,Imbucato,Nostalgia,Superstizione,Noia,Imprevisto,Veglione,Inaugurazione,Nozze,Cerimonia,Parata,Ricevimento,Sorteggio,Serenata",
e: "Ozio,Baldoria,Solennità,Ricorrenza,Folklore,Spensieratezza,Goliardia,Convenevoli,Baccanale,Decoupage,Riffa,Birdwatching,Bagordi,Simposio,Cotillon"
},
"Musica e arte": {
f: "Chitarra,Pianoforte,Tamburo,Violino,Canzone,Quadro,Pennello,Tromba,Flauto,Concerto,Statua,Coro,Ballo,Applauso,Palco,Campana,Fischio,Colore,Film,Cornice,Orchestra,Armonica,Xilofono,Tempera,Marionetta,Cartone,Maracas,Palcoscenico",
m: "Gioconda,Mozart,Beatles,Rap,Rock,Sanremo,Fisarmonica,Sassofono,Arpa,Vinile,Graffiti,Mosaico,Autoritratto,Jazz,Reggaeton,Spartito,Oscar,Musical,Cornamusa,Tango,DJ,Sipario,Picasso,Michelangelo,Leonardo,Violoncello,Ritornello",
d: "Affresco,Contrabbasso,Metronomo,Impressionismo,Banksy,Ukulele,Acquerello,Blues,Assolo,Carillon,Collage,Soprano,Ispirazione,Improvvisazione,Playback,Tormentone,Bis,Armonia,Prospettiva,Discografia,Caricatura,Scalpello,Ritratto,Paesaggio,Melodia,Cavalletto,Duetto,Murales",
e: "Dissonanza,Kitsch,Avanguardia,Chiaroscuro,Sinestesia,Virtuosismo,Leitmotiv,Sfumatura,Sperimentale,Cubismo,Diapason,Controluce,Musa,Mecenate,Didgeridoo,Filarmonica,Guernica,Bassorilievo,Serigrafia,Contrappunto,Cacofonia"
},
"Vestiti e moda": {
f: "Maglietta,Pantaloni,Scarpe,Calzini,Cappello,Sciarpa,Guanti,Gonna,Giacca,Pigiama,Cintura,Cravatta,Borsa,Anello,Collana,Vestito,Stivali,Bottone,Tasca,Jeans,Felpa,Ciabatte,Orecchini,Camicia,Maglione,Mutande,Cappotto,Pantofole",
m: "Smoking,Bretelle,Papillon,Minigonna,Accappatoio,Grembiule,Bikini,Infradito,Impermeabile,Poncho,Canottiera,Bracciale,Spilla,Velcro,Piumino,Passerella,Modella,Manichino,Rossetto,Smalto,Collant,Salopette,Mocassini,Berretto,Fazzoletto,Lana,Velo,Leggings",
d: "Kimono,Kilt,Corsetto,Gilet,Turbante,Mantello,Velluto,Mimetica,Uniforme,Seta,Cardigan,Dolcevita,Armatura,Pochette,Vintage,Eleganza,Saldi,Outfit,Tendenza,Etichetta,Stropicciato,Fodera,Guardaroba,Orlo,Ricamo,Rattoppo,Pelliccia",
e: "Contraffazione,Vanità,Sartoria,Anticonformismo,Trasformismo,Androgino,Mascherata,Bombetta,Sari,Frac,Espadrillas,Merletto,Montgomery,Tartan,Strascico,Ghette,Basco,Griffe,Crinolina,Redingote,Passamaneria"
},
"Emozioni e concetti": {
f: "Amore,Paura,Rabbia,Gioia,Amicizia,Sogno,Segreto,Bugia,Fortuna,Tempo,Notte,Famiglia,Risata,Pianto,Sorpresa,Guerra,Pace,Soldi,Domanda,Nome,Carezza,Abbraccio,Urlo,Saluto,Fretta,Coraggio,Incubo,Litigio",
m: "Gelosia,Invidia,Vergogna,Imbarazzo,Vendetta,Promessa,Ricordo,Pazienza,Timidezza,Pigrizia,Destino,Libertà,Onestà,Tradimento,Speranza,Curiosità,Orgoglio,Ansia,Scommessa,Consiglio,Pettegolezzo,Successo,Fallimento,Egoismo,Infanzia,Solitudine,Appuntamento,Cotta",
d: "Malinconia,Rimpianto,Ironia,Ambizione,Rimorso,Sospetto,Tentazione,Compromesso,Coincidenza,Intuizione,Ipocrisia,Euforia,Diffidenza,Complicità,Sacrificio,Perdono,Ossessione,Entusiasmo,Carisma,Testardaggine,Sarcasmo,Malinteso,Ricatto,Alibi,Reputazione,Karma,Infinito,Caos,Verità,Identità,Indifferenza,Eternità,Vuoto",
e: "Serendipità,Resilienza,Ambiguità,Effimero,Assurdo,Inerzia,Apparenza,Ambivalenza,Consapevolezza,Oblio,Catarsi,Autoironia,Disincanto,Atarassia,Ineluttabile"
}
};
