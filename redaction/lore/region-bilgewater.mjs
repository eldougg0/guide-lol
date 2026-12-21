// Bilgewater : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'bilgewater', complete: true,
  histoire: {
    deb: "Bilgewater est une ville portuaire construite dans un archipel. Pirates, chasseurs de monstres marins et contrebandiers y vivent. Pendant des années, le pirate Gangplank a régné sur la ville, jusqu'à ce que Miss Fortune le renverse.",
    adv: "Selon la page de la région, Bilgewater est nichée dans l'archipel des [[iles-flamme-bleue|Îles de la Flamme bleue]], qu'on appelle aussi Îles aux serpents. On y vient pour fuir la justice ou les dettes, et personne ne pose de questions. Le dernier roi des pillards, {{Gangplank}}, a été renversé par {{MissFortune}} ; la ville traverse une période de transition où les capitaines cherchent à s'entendre sur son avenir."
  },
  culture: {
    deb: "C'est une ville dure et animée. On y chasse d'énormes monstres marins et on y achète presque tout. Chacun peut y repartir de zéro, mais beaucoup y meurent.",
    adv: "La chasse aux serpents de mer fait vivre les [[quais-abattoirs|quais-abattoirs]], où l'on découpe des bêtes géantes. Les gangs des docks, les capitaines et les chasseurs de primes se partagent la ville ; on y trouve de l'Hextech illégale comme les faveurs du crime organisé. Les morts sont rendus à la mer, et beaucoup laissent une pièce à la « Grande Barbue »."
  },
  gouvernement: {
    deb: "Il n'y a pas vraiment de lois. Le capitaine le plus fort domine. Depuis la chute de Gangplank, Miss Fortune maintient une trêve fragile entre les gangs.",
    adv: "Le pouvoir appartient aux capitaines et aux gangs. Gangplank s'était proclamé roi des pillards et tenait la ville par la peur, avec les [[crochets-crantes|Crochets crantés]]. Après sa chute, une guerre des équipages éclata ; capitaine du Syren, Miss Fortune négocia une trêve, mais des capitaines indépendants rêvent toujours du « trône » officieux."
  },
  croyances: {
    deb: "Les gens des îles vénèrent Nagakabouros, un dieu immense en forme de serpent et de pieuvre. Les marins lui laissent des offrandes pour être protégés.",
    adv: "[[nagakabouros|Nagakabouros]], la Mère Serpent ou Grande Barbue, est le dieu de la vie, des tempêtes et du mouvement. Ses prêtresses vivent à [[buhru|Buhru]] ; {{Illaoi}} a introduit son culte dans la cité. Les marins superstitieux paient un tribut à la mer, et la légende du Titan des profondeurs, {{Nautilus}}, rappelle ce qui arrive à ceux qui l'oublient."
  },
  magie: {
    deb: "La magie y est rare, mais les monstres des profondeurs sont puissants. Chaque année, la Brume noire des Îles obscures attaque la ville.",
    adv: "Les organes de certains monstres, comme l'huile du squalacanthe, valent des fortunes pour la magie. Des puissances anciennes dorment dans les abysses : elles ont transformé {{Nautilus}} et {{Pyke}}. Proches des [[shadow-isles|Îles obscures]], les habitants subissent chaque année la [[nuit-horreur|Nuit de l'horreur]]."
  },
  lieux: [
    { lex: 'bilgewater', desc: "La cité portuaire, refuge des pirates, des chasseurs de monstres et des contrebandiers." },
    { lex: 'quais-abattoirs', desc: "Les quais où l'on dépèce les monstres marins ; Pyke y a travaillé." },
    { lex: 'buhru', desc: "Les temples d'or des prêtresses de Nagakabouros, voisins de la ville." },
    { lex: 'iles-flamme-bleue', desc: "L'archipel où se trouvent Bilgewater et Buhru." }
  ],
  factions: ['crochets-crantes', 'pretresses-kraken'],
  relations: [
    { region: 'shadow-isles', deb: "Chaque année, la Brume noire des Îles obscures déferle sur Bilgewater et emporte des âmes.", adv: "Lors de la [[nuit-horreur|Nuit de l'horreur]], les morts attaquent ; les prêtresses de Nagakabouros et {{Illaoi}} combattent la [[brume-noire|Brume noire]]. La nouvelle « Ombre et Fortune » raconte une de ces nuits." },
    { region: 'noxus', deb: "Gangplank a volé le navire amiral de Swain, le chef de Noxus.", adv: "Le vol du Léviathan a fait de {{Gangplank}} un ennemi personnel de {{Swain}}. Des galères noxiennes croisent parfois au large." },
    { region: 'ionia', deb: "Gangplank a pillé un temple ionien.", adv: "Le sac du temple du Couteau dentelé lui a valu la haine de l'[[ordre-ombre|Ordre de l'ombre]]." },
    { region: 'piltover', deb: "Graves et Twisted Fate ont volé un coffre réputé imprenable à Piltover.", adv: "Les deux escrocs ont vidé le Coffre mécanique de Piltover et y sont retournés après la chute de Gangplank. Des armes Hextech illégales circulent à Bilgewater." }
  ],
  flous: [
    "Certains textes parlent de la « mort » de Gangplank (biographie de Twisted Fate, nouvelle « Combien de marins, combien de capitaines ») ; sa propre biographie, plus récente, dit qu'il a survécu.",
    "La page de la région parle des « Îles de la Flamme bleue » et les biographies des « Îles aux serpents » ; les deux noms désignent l'archipel de Bilgewater."
  ],
  sources: [[`${U}/region/bilgewater/`, 'Univers : Bilgewater']]
};

export const factions = {
  'crochets-crantes': {
    nom: 'Les Crochets crantés', region: 'bilgewater',
    qui: {
      deb: "Le gang le plus redouté de Bilgewater, celui de Gangplank.",
      adv: "Le gang de {{Gangplank}}, réputé pour sa sauvagerie. Miss Fortune ne pouvait pas affronter le roi des pillards de front tant qu'ils étaient à ses côtés."
    },
    buts: {
      deb: "Dominer Bilgewater par la peur.",
      adv: "Faire régner la loi de leur chef sur le port ; depuis sa chute, ils ne sont plus qu'un gang parmi d'autres."
    },
    membres: ['Gangplank'],
    membresAssocies: [],
    notes: { Gangplank: 'chef' },
    pnj: [],
    relations: [
      { faction: 'pretresses-kraken', texte: "Selon une rumeur, la plus grande prêtresse aurait brisé le cœur de leur chef." }
    ]
  },
  'pretresses-kraken': {
    nom: 'Les prêtresses du Kraken', region: 'bilgewater',
    qui: {
      deb: "Les prêtresses du dieu Nagakabouros. Elles entretiennent les temples et combattent les morts.",
      adv: "Elles entretiennent les temples de [[buhru|Buhru]], invoquent les serpents sacrés et enseignent la foi de [[nagakabouros|Nagakabouros]]. L'Apôtre de la vérité, aujourd'hui {{Illaoi}}, sert le dieu directement."
    },
    buts: {
      deb: "Faire avancer le monde en suivant ses désirs, et repousser les morts-vivants.",
      adv: "Protéger les habitants de la [[nuit-horreur|Nuit de l'horreur]], combattre la Brume noire et mettre à l'épreuve ceux qui ont un grand potentiel."
    },
    membres: ['Illaoi'],
    membresAssocies: [],
    notes: { Illaoi: 'Apôtre de la vérité' },
    pnj: [],
    relations: []
  }
};

export const lexique = {
  'iles-flamme-bleue': { terme: 'Îles de la Flamme bleue', variantes: ['Îles aux serpents'], cat: 'lieux', def: "Archipel de Bilgewater et de Buhru." },
  'quais-abattoirs': { terme: 'Quais-abattoirs', variantes: ['Dock sanglant'], cat: 'lieux', def: "Quais de Bilgewater où l'on dépèce les monstres marins." },
  buhru: { terme: 'Buhru', cat: 'lieux', def: "Peuple autochtone des Îles aux serpents et ses temples d'or, voisins de Bilgewater." },
  paylangi: { terme: 'Paylangi', cat: 'peuples', def: "Mot du peuple d'Illaoi pour les habitants de Bilgewater descendant des continentaux." },
  nagakabouros: { terme: 'Nagakabouros', variantes: ['Mère Serpent', 'Grand Kraken', 'Grande Barbue'], cat: 'magie', def: "Dieu des Îles aux serpents (vie, tempêtes, mouvement), servi par Illaoi." },
  'crochets-crantes': { terme: 'Crochets crantés', cat: 'factions', def: "Le gang de Gangplank, le plus redouté de Bilgewater." },
  'pretresses-kraken': { terme: 'Prêtresses du Kraken', cat: 'factions', def: "Prêtresses de Nagakabouros ; Illaoi est leur Apôtre de la vérité." },
  'abigale-fortune': { terme: 'Abigale Fortune', cat: 'pnj', def: "Armurière célèbre, mère de Miss Fortune, tuée par Gangplank." },
  kathkan: { terme: 'Kathkan', variantes: ['Kathkanie'], cat: 'lieux', def: "Pays lointain d'où vient Nilah, voisin de l'ancien royaume de Camavor." },
  ashlesh: { terme: 'Ashlesh', cat: 'pnj', def: "« Seigneur de la joie », démon des mythes kathkanis dont Nilah porte le pouvoir." }
};

export const evenements = [
  { id: 'chute-gangplank', apres: 'coup-swain', epoque: 'recent', quand: 'Il y a peu', titre: 'La chute de Gangplank', regions: ['bilgewater'], champions: ['MissFortune', 'Gangplank', 'Graves', 'TwistedFate'],
    deb: "Miss Fortune fait exploser le navire de Gangplank devant tout Bilgewater. Le roi des pirates tombe. Graves et Twisted Fate se retrouvent au milieu de l'affaire.",
    adv: "Au terme d'années de préparation, {{MissFortune}} fait sauter le Dead Pool de {{Gangplank}}. Pris dans la lutte entre le roi des pillards et ses rivaux, {{Graves}} et {{TwistedFate}} se réconcilient. Gangplank survit, amputé d'un bras." },
  { id: 'bilgewater-aujourdhui', epoque: 'present', quand: "Aujourd'hui", titre: 'La trêve de Bilgewater', regions: ['bilgewater'], champions: ['MissFortune', 'Gangplank', 'Illaoi', 'Pyke'],
    deb: "Miss Fortune maintient une trêve entre les gangs. Gangplank, blessé, prépare son retour.",
    adv: "Capitaine du Syren, {{MissFortune}} a imposé une trêve fragile. {{Gangplank}} reconstruit sa puissance, {{Illaoi}} protège la ville des morts, et l'Éventreur des abysses, {{Pyke}}, terrorise les capitaines." }
];
