// Zaun : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'zaun', complete: true,
  histoire: {
    deb: "Zaun est la « ville d'en bas », sous Piltover. Autrefois, c'était un port appelé Oshra Va'Zaun. Une catastrophe a englouti une partie de la ville, et Zaun s'est reconstruite dans les profondeurs.",
    adv: "La biographie de {{Janna}} raconte l'histoire la plus ancienne : un port, [[oshra-vazaun|Oshra Va'Zaun]], intégré à l'empire de [[shurima]], puis une cité qui voulut percer un canal entre deux mers. Les quartiers bâtis sur le fleuve Pilt s'effondrèrent ; Janna sauva des milliers de gens. Selon la page de la région, Zaun et [[piltover|Piltover]] formaient une seule cité ; elles sont aujourd'hui séparées et vivent en symbiose."
  },
  culture: {
    deb: "Zaun est polluée et dangereuse, mais pleine de vie, d'inventions et de couleurs. Les Zauniens sont débrouillards et fiers.",
    adv: "Dans la lumière filtrée par les fumées, Zaun prospère : marchés, ateliers, inventeurs libres, bandes de rue. Ses habitants, dynamiques et solidaires, comme la communauté de {{Zeri}}, sont fiers de leur ville. Beaucoup portent le médaillon de l'oiseau bleu de Janna. Mais la ville a aussi ses quartiers misérables, comme le [[puisard|Puisard]], et son air toxique, le [[gris-zaunien|Gris]]."
  },
  gouvernement: {
    deb: "Zaun n'a pas de vrai gouvernement. Des chefs criminels riches, les Barons de la chimie, se partagent la ville.",
    adv: "Les sources utilisées ne décrivent pas de gouvernement zaunien. Le pouvoir réel appartient aux [[barons-chimie|Barons de la chimie]], industriels et chefs de gangs, dont {{Renata}} Glasc ou [[takeda|Saito Takeda]]. Des figures comme {{Urgot}}, {{Warwick}} ou {{Zeri}} s'en prennent à eux, chacun à sa manière."
  },
  croyances: {
    deb: "Beaucoup de Zauniens prient Janna, l'esprit du vent qui les a sauvés autrefois.",
    adv: "{{Janna}}, protectrice de la cité depuis l'époque d'Oshra Va'Zaun, reste vénérée : ses fidèles portent son médaillon. Les sources utilisées ne décrivent pas d'autre culte."
  },
  magie: {
    deb: "À Zaun, on fait des expériences de chimie et de machines, souvent dangereuses. On y fabrique aussi des objets Hextech interdits à Piltover.",
    adv: "La [[techno-chimie|techno-chimie]] y règne : drogues de combat, mutations, créatures comme {{Zac}} ou {{Warwick}}. Les chercheurs que les règles de Piltover gênent y mènent leurs expériences [[hextech|Hextech]], comme {{Ekko}} avec sa [[clepsydre-zero|clepsydre-zéro]] ou {{Viktor}} et ses augmentations."
  },
  lieux: [
    { lex: 'puisard', desc: "Bas-fonds pollués de Zaun, où est né Zac et où Warwick s'est relevé." },
    { lex: 'entresol', desc: "Quartier de Zaun frappé par le séisme causé par les fouilles des barons." },
    { lex: 'oubliettes', desc: "Prison-mine où Urgot a pris le pouvoir avant de la faire exploser." },
    { lex: 'osweld', desc: "Asile aux traitements inhumains d'où est sorti Dr. Mundo." },
    { lex: 'vieux-mordeur', desc: "Tour d'horloge en ruines, terrain de jeu d'Ekko." },
    { lex: 'transporteur-hexdraulique', desc: "L'ascenseur qui relie Zaun à Piltover." }
  ],
  factions: ['barons-chimie', 'glorieux-evolues'],
  relations: [
    { region: 'piltover', deb: "Piltover est la ville d'en haut. Zaun la fournit et la sert, mais beaucoup de Zauniens rêvent de la dépasser.", adv: "Les deux cités dépendent l'une de l'autre. {{Ekko}} rêve de voir Zaun éclipser Piltover ; {{Renata}} veut ses [[portes-du-soleil|Portes du Soleil]] ; {{Jinx}} la provoque. {{Vi}} a quitté Zaun pour les [[gendarmes-piltover|gendarmes]], et {{Seraphine}} chante pour les réconcilier." },
    { region: 'noxus', deb: "Noxus achète les inventions de Zaun, parfois les plus terribles.", adv: "Les [[traceurs|Traceurs]] de Noxus étaient clients de {{Singed}}, qui a créé pour eux le feu alchimique utilisé en Ionia. {{Urgot}}, bourreau noxien trahi par {{Swain}}, a fini à Zaun. Selon sa biographie, la communauté de {{Viktor}} a été attaquée par une garnison d'{{Ambessa}}." },
    { region: 'shurima', deb: "Il y a très longtemps, Zaun faisait partie de l'empire de Shurima.", adv: "Oshra Va'Zaun fut intégrée à l'empire shurimien, et le nom « Janna » viendrait du shurimien « Jan'ahrem ». Le cristal de {{Blitzcrank}} vient du désert de Shurima." },
    { region: 'ionia', deb: "Le feu chimique de Singed a fait des ravages en Ionia pendant la guerre.", adv: "L'arme de {{Singed}} a empoisonné la terre ionienne ; Univers lie Singed à {{Riven}} et {{MasterYi}}. {{Jhin}} a aussi tué à Zaun." }
  ],
  flous: [
    "La page de la région dit que Zaun et Piltover formaient une seule cité, sans dire quand ni comment elles se sont séparées. La biographie de Janna raconte un cataclysme sans date.",
    "Les sources utilisées ne décrivent aucun gouvernement officiel à Zaun.",
    "La biographie de Viktor (extrait de livre écrit par un personnage) contredit celle de Jayce ; nous présentons les deux."
  ],
  sources: [[`${U}/region/zaun/`, 'Univers : Zaun']]
};

export const factions = {
  'barons-chimie': {
    nom: 'Les Barons de la chimie', region: 'zaun',
    qui: {
      deb: "Les chefs riches et dangereux qui contrôlent Zaun : industriels, trafiquants et chefs de gang.",
      adv: "Industriels et chefs criminels qui se partagent la ville, chacun avec ses usines, ses hommes de main et ses expériences. {{Renata}} Glasc s'est imposée parmi eux ; [[takeda|Saito Takeda]] a financé la création de {{Zac}}."
    },
    buts: {
      deb: "S'enrichir et garder le pouvoir sur Zaun.",
      adv: "Profit et contrôle. Leurs fouilles ont causé le séisme de l'[[entresol|Entresol]] ; ils se sont alliés contre {{Zeri}}, et {{Urgot}} les traque."
    },
    membres: ['Renata'],
    membresAssocies: [],
    notes: { Renata: 'fondatrice des Industries Glasc' },
    pnj: ['takeda', 'voss'],
    relations: [
      { faction: 'clans-marchands', texte: "Rivaux de Piltover ; les clans ont fait tuer les parents de Renata." },
      { faction: 'gendarmes-piltover', texte: "Les gendarmes combattent leurs trafics." }
    ]
  },
  'glorieux-evolues': {
    nom: 'La Glorieuse évolution', region: 'zaun',
    qui: {
      deb: "Le mouvement de Viktor, qui veut « améliorer » les humains avec la technologie.",
      adv: "Autour de {{Viktor}}, une communauté s'est formée à Zaun ; selon sa biographie, ses disciples sont aujourd'hui des pantins privés d'émotions."
    },
    buts: {
      deb: "Transformer toute l'humanité, pour la « sauver » d'elle-même.",
      adv: "Répandre une évolution mécanique dans le monde entier, que les gens la veuillent ou non. Selon la biographie de {{Jayce}}, Viktor a volé un cristal pour ce projet."
    },
    membres: ['Viktor'],
    membresAssocies: [],
    notes: { Viktor: 'héraut' },
    pnj: [],
    relations: [
      { faction: 'academie-piltover', texte: "Viktor y a été assistant avant de s'en éloigner." }
    ]
  }
};

export const lexique = {
  // Région
  zaun: { terme: 'Zaun', cat: 'regions', def: "La « ville d'en bas », industrielle et polluée, sous Piltover." },
  // Lieux
  puisard: { terme: 'Puisard', cat: 'lieux', def: "Bas-fonds de Zaun, où stagnent les résidus toxiques." },
  entresol: { terme: 'Entresol', cat: 'lieux', def: "Quartier de Zaun dévasté par un séisme causé par les barons ; Zeri y vit." },
  oubliettes: { terme: 'Oubliettes', cat: 'lieux', def: "Prison-mine de Zaun, prise puis détruite par Urgot." },
  osweld: { terme: 'Osweld', cat: 'lieux', def: "Asile zaunien aux thérapies inhumaines, où Dr. Mundo fut interné." },
  'vieux-mordeur': { terme: 'Vieux Mordeur', cat: 'lieux', def: "Vieille tour d'horloge de Zaun qu'Ekko a escaladée." },
  'oshra-vazaun': { terme: "Oshra Va'Zaun", cat: 'lieux', def: "Ancien nom du port qui deviendrait Zaun, protégé par Janna." },
  // Factions
  'barons-chimie': { terme: 'Barons de la chimie', variantes: ['Baron de la chimie', 'barons'], cat: 'factions', def: "Industriels et chefs criminels qui dominent Zaun." },
  'glorieux-evolues': { terme: 'Glorieuse évolution', cat: 'factions', def: "Le projet de Viktor : transformer l'humanité par la technologie." },
  // Personnages
  takeda: { terme: 'Saito Takeda', variantes: ['Takeda'], cat: 'pnj', def: "Baron de la chimie qui a financé la création de Zac et fait tuer ses parents adoptifs." },
  voss: { terme: 'Baronne Voss', cat: 'pnj', def: "Maîtresse des Oubliettes, chassée par Urgot." },
  // Magie, sciences et objets
  'techno-chimie': { terme: 'Techno-chimie', cat: 'magie', def: "Science zaunienne qui mêle chimie, machines et biologie, souvent au mépris du danger." },
  'gris-zaunien': { terme: 'Gris zaunien', variantes: ['Gris'], cat: 'magie', def: "Brouillard toxique qui recouvre les profondeurs de Zaun." },
  'clepsydre-zero': { terme: 'Clepsydre-zéro', cat: 'objets', def: "Appareil d'Ekko, construit autour d'un éclat de cristal, qui rembobine le temps." }
};

export const evenements = [
  { id: 'cataclysme-zaun', epoque: 'fondation', quand: 'Bien après la chute de Shurima (date inconnue)', titre: 'Le cataclysme du canal', regions: ['zaun', 'piltover'], champions: ['Janna'],
    deb: "En voulant creuser un grand canal, la ville provoque un effondrement. L'eau engloutit des quartiers entiers, et l'esprit Janna sauve des milliers de personnes.",
    adv: "La cité veut percer l'isthme pour relier deux mers. Les quartiers bâtis sur le fleuve Pilt s'effondrent ; {{Janna}} retient les eaux et disperse les fumées. La biographie ne dit pas si c'est l'origine de la séparation entre Piltover et Zaun." },
  { id: 'arme-singed', apres: 'invasion-ionia', epoque: 'recent', quand: "Pendant l'invasion d'Ionia", titre: 'Le feu alchimique de Singed', regions: ['zaun', 'noxus', 'ionia'], champions: ['Singed', 'Riven'],
    deb: "Noxus demande à Singed une arme nouvelle. Son feu chimique empoisonne la terre d'Ionia.",
    adv: "Le commandant noxien Emystan commande à {{Singed}} une arme capable de briser la résistance ionienne : un feu alchimique qui fracture la pierre et empoisonne la terre. {{Riven}}, dans le régiment d'Emystan, voit le feu des amphores d'un « alchimiste zaunien » tuer Ioniens et Noxiens. Sa biographie ne nomme pas Singed." },
  { id: 'urgot-oubliettes', apres: 'coup-swain', epoque: 'recent', quand: 'Après la prise de pouvoir de Swain', titre: 'Urgot fait sauter les Oubliettes', regions: ['zaun', 'noxus'], champions: ['Urgot', 'Swain'],
    deb: "Trahi par Noxus et jeté dans une prison de Zaun, Urgot en prend le contrôle et la fait exploser.",
    adv: "Éloigné de Noxus pendant le coup de {{Swain}}, {{Urgot}} est réduit en esclavage aux [[oubliettes|Oubliettes]]. Il chasse la baronne [[voss|Voss]], se transforme en machine et fait sauter un filon : des milliers de prisonniers s'évadent." },
  { id: 'zaun-aujourdhui', epoque: 'present', quand: "Aujourd'hui", titre: 'Zaun face à ses barons', regions: ['zaun', 'piltover'], champions: ['Renata', 'Zeri', 'Ekko', 'Jinx', 'Viktor', 'Urgot'],
    deb: "Les barons du crime dominent toujours Zaun. Zeri et Ekko les combattent, Jinx sème le chaos, Viktor veut transformer l'humanité et Renata prépare un plan secret.",
    adv: "Après le séisme de l'[[entresol|Entresol]], {{Zeri}} et {{Ekko}} s'unissent contre les [[barons-chimie|barons]]. {{Renata}} a caché sa formule dans tous ses produits, {{Jinx}} échappe aux gendarmes, {{Viktor}} prône la [[glorieux-evolues|Glorieuse évolution]] et {{Urgot}} attend dans sa cellule." }
];
