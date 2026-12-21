// Piltover : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'piltover', complete: true,
  histoire: {
    deb: "Piltover et Zaun formaient autrefois une seule ville. Aujourd'hui, Piltover est la « ville d'en haut », riche et moderne, perchée sur des falaises. Elle s'est enrichie grâce au commerce, puis grâce à l'Hextech.",
    adv: "Selon la page de la région, Piltover et [[zaun]] étaient jadis une seule cité ; elles sont désormais séparées mais dépendantes l'une de l'autre. Bâtie sur les falaises qui dominent Zaun et l'océan, Piltover s'est enrichie par le commerce maritime qui passe par ses immenses [[portes-du-soleil|portes marines]], puis par l'[[hextech|Hextech]], qui attire des inventeurs du monde entier. La biographie de {{Janna}} évoque un cataclysme ancien, lors du creusement d'un canal, qui a englouti des quartiers bâtis sur le fleuve Pilt."
  },
  culture: {
    deb: "Piltover, c'est la « Cité du progrès » : inventions, art, commerce et grandes fêtes. Chaque année, la Fête du progrès célèbre ses inventeurs.",
    adv: "Centre culturel de Valoran, Piltover mêle art, artisanat, commerce et innovation. Les riches clans financent projets artistiques extravagants, recherches Hextech et monuments à leur gloire. La [[fete-progres|Fête du progrès]] célèbre chaque année les inventeurs ; des vedettes comme {{Seraphine}} chantent pour les deux cités. Sous ce vernis, les biographies montrent des intrigues de clans et une méfiance tenace envers Zaun."
  },
  gouvernement: {
    deb: "La ville est dirigée par un Conseil et par de riches familles de marchands, les clans. Les gendarmes y font régner l'ordre.",
    adv: "Le pouvoir appartient aux grands [[clans-marchands|clans marchands]] (Kiramman, Ferros, Giopara, Medarda…) et à un Conseil, que la biographie de {{Viktor}} montre visé par un attentat. Les [[gendarmes-piltover|gendarmes]] maintiennent l'ordre ; selon la biographie de {{Renata}}, certains se sont laissé corrompre par des clans. La puissance de la cité repose sur le libre-échange et non sur une armée."
  },
  croyances: {
    deb: "Piltover croit surtout au progrès et à la science, plus qu'aux dieux.",
    adv: "La page de la région présente la pensée progressiste et le libre-échange comme les vraies valeurs de la cité. Les sources utilisées ne décrivent pas de religion propre à Piltover."
  },
  magie: {
    deb: "Piltover n'utilise pas la magie comme les mages : elle l'enferme dans des cristaux et des machines. C'est l'Hextech.",
    adv: "L'[[hextech|Hextech]] canalise la magie grâce à des cristaux, dont beaucoup viennent de Shurima ou des [[brackerns|Brackerns]]. On en tire armes, gantelets, prothèses et même le cœur de {{Camille}}. Les règles de Piltover poussent certains chercheurs à mener leurs expériences dangereuses à Zaun."
  },
  lieux: [
    { lex: 'portes-du-soleil', desc: "Portes marines géantes par où passe tout le commerce maritime de la cité." },
    { lex: 'academie-piltover', desc: "Haut lieu de la science, où enseigne Heimerdinger et où Viktor fut assistant." },
    { lex: 'transporteur-hexdraulique', desc: "Ascenseur géant qui relie Piltover et Zaun." },
    { lex: 'coffres-ecliptiques', desc: "Banque piltovienne, théâtre du grand casse de Jinx." }
  ],
  factions: ['clans-marchands', 'gendarmes-piltover', 'academie-piltover'],
  relations: [
    { region: 'zaun', deb: "Zaun est la « ville d'en bas ». Les deux cités ont besoin l'une de l'autre, mais se méfient l'une de l'autre.", adv: "Les marchandises de Piltover finissent sur les marchés noirs de [[zaun]], et ses inventeurs les plus téméraires y travaillent en paix. {{Vi}}, Zaunienne, sert dans les gendarmes ; {{Jinx}} vise les symboles de Piltover ; {{Renata}} veut contrôler les [[portes-du-soleil|Portes du Soleil]]. {{Seraphine}}, née de parents zauniens, chante pour réunir les deux cités." },
    { region: 'noxus', deb: "Noxus espionne Piltover et cherche à s'emparer de l'Hextech.", adv: "La nouvelle « La Fête du progrès » montre des espionnes noxiennes des [[traceurs|Traceurs]] infiltrées jusque dans le [[maison-medarda|clan Medarda]]. Selon la biographie de {{Viktor}}, une garnison d'{{Ambessa}} Medarda a attaqué sa communauté." },
    { region: 'shurima', deb: "Beaucoup de cristaux Hextech viennent du désert de Shurima.", adv: "Le clan Ferros a fait fortune avec les cristaux des [[brackerns|Brackerns]] shurimiens ; {{Ezreal}} y a trouvé son gantelet, dans le tombeau de [[nezuk|Ne'Zuk]]." },
    { region: 'bandle-city', deb: "Heimerdinger, le grand savant de Piltover, est un yordle venu de Bandle.", adv: "{{Heimerdinger}} et {{Ziggs}} sont des [[yordles]] ; la nouvelle de Heimerdinger se déroule à Bandle." }
  ],
  flous: [
    "La page de la région ne date pas la séparation de Piltover et Zaun ; la biographie de Janna parle d'un cataclysme sans date.",
    "Les biographies de Jayce et de Viktor racontent l'invention de l'Hextech et leur rupture de façon incompatible. Nous présentons les deux versions sans trancher.",
    "Le rôle exact du Conseil de Piltover n'est pas décrit dans les sources utilisées."
  ],
  sources: [[`${U}/region/piltover/`, 'Univers : Piltover']]
};

export const factions = {
  'clans-marchands': {
    nom: 'Les clans marchands', region: 'piltover',
    qui: {
      deb: "Les riches familles qui dirigent Piltover : Kiramman, Ferros, Giopara, Medarda…",
      adv: "Grandes familles qui financent la cité et se disputent le pouvoir : clan Kiramman de {{Caitlyn}}, clan Ferros de {{Camille}}, clan Giopara protecteur de {{Jayce}}, et clan Medarda, venu de Noxus."
    },
    buts: {
      deb: "S'enrichir et garder leur influence, parfois par la ruse ou la violence.",
      adv: "Protéger leurs monopoles et leur rang. La biographie de Camille parle d'espionnage et d'assassinats ; celle de {{Renata}} accuse des clans d'avoir payé des gendarmes pour tuer ses parents."
    },
    membres: ['Camille', 'Jayce'],
    membresAssocies: ['Caitlyn'],
    notes: { Camille: 'Ombre du clan Ferros', Jayce: 'protégé du clan Giopara', Caitlyn: 'héritière Kiramman, devenue shérif' },
    pnj: ['stevan', 'hakim'],
    relations: [
      { faction: 'gendarmes-piltover', texte: "Certains gendarmes ont été soudoyés par des clans, selon la biographie de Renata." },
      { faction: 'barons-chimie', texte: "Rivaux économiques : Renata Glasc veut le contrôle des Portes du Soleil." },
      { faction: 'maison-medarda', texte: "Les Medarda, famille noxienne, sont aussi un clan de Piltover." }
    ]
  },
  'gendarmes-piltover': {
    nom: 'Les gendarmes de Piltover', region: 'piltover',
    qui: {
      deb: "La police de Piltover. Caitlyn en est la shérif, avec Vi comme partenaire.",
      adv: "Force de l'ordre de la cité. {{Caitlyn}} y est devenue shérif ; {{Vi}}, venue de Zaun, l'a rejointe. Ils détiennent aujourd'hui {{Urgot}}."
    },
    buts: {
      deb: "Protéger la ville et arrêter les criminels.",
      adv: "Maintenir l'ordre à Piltover et traquer les criminels comme {{Jinx}}. Les biographies montrent aussi des gendarmes corrompus."
    },
    membres: ['Caitlyn', 'Vi'],
    membresAssocies: [],
    notes: { Caitlyn: 'shérif', Vi: 'recrue zaunienne' },
    pnj: [],
    relations: [
      { faction: 'clans-marchands', texte: "Ils protègent l'ordre voulu par les clans, et certains sont à leur solde." },
      { faction: 'barons-chimie', texte: "Ils combattent la criminalité qui monte de Zaun." }
    ]
  },
  'academie-piltover': {
    nom: "L'Académie de Piltover", region: 'piltover',
    qui: {
      deb: "La grande école des savants de Piltover. Heimerdinger y enseigne.",
      adv: "Institution scientifique de la cité : {{Heimerdinger}} y a pris {{Viktor}} comme assistant, et {{Ziggs}} y a fait exploser un mur avant d'en devenir le « Doyen des démolitions »."
    },
    buts: {
      deb: "Faire avancer la science.",
      adv: "Faire progresser la science et l'Hextech. Selon la biographie de Viktor, elle range aussi des expériences interdites et a jugé dangereux ses travaux sur le Cœur Hextech."
    },
    membres: ['Heimerdinger'],
    membresAssocies: ['Viktor', 'Ziggs'],
    notes: { Heimerdinger: 'professeur', Viktor: 'ancien assistant', Ziggs: 'Doyen des démolitions' },
    pnj: ['lymere'],
    relations: [
      { faction: 'glorieux-evolues', texte: "Viktor, ancien assistant de l'Académie, mène aujourd'hui la Glorieuse évolution." }
    ]
  }
};

export const lexique = {
  // Lieux
  'portes-du-soleil': { terme: 'Portes du Soleil', variantes: ['portails marins'], cat: 'lieux', def: "Immenses portes marines de Piltover, par où passe le commerce maritime." },
  'academie-piltover': { terme: 'Académie de Piltover', variantes: ['Académie'], cat: 'lieux', def: "Institution scientifique de Piltover, où Heimerdinger enseigne." },
  'transporteur-hexdraulique': { terme: 'Transporteur Hexdraulique', variantes: ['Ascenseur Rugissant'], cat: 'lieux', def: "Ascenseur géant entre Piltover et Zaun." },
  'coffres-ecliptiques': { terme: 'Coffres écliptiques', cat: 'lieux', def: "Banque de Piltover où Jinx a déjoué le piège de Vi et Caitlyn." },
  // Factions
  'clans-marchands': { terme: 'Clans marchands', variantes: ['clans', 'clan Kiramman', 'clan Ferros', 'clan Giopara'], cat: 'factions', def: "Riches familles qui dirigent Piltover." },
  'gendarmes-piltover': { terme: 'Gendarmes de Piltover', variantes: ['gendarmes'], cat: 'factions', def: "Force de l'ordre de Piltover, dont Caitlyn est la shérif." },
  traceurs: { terme: 'Traceurs', cat: 'factions', def: "Ordre d'espions noxiens, actifs à Piltover et clients de Singed." },
  // Peuples et créatures
  brackerns: { terme: 'Brackerns', variantes: ['Brackern'], cat: 'peuples', def: "Créatures cristallines de Shurima, source de cristaux Hextech." },
  // Personnages
  hakim: { terme: 'Hakim Naderi', cat: 'pnj', def: "Cristallographe que Camille aimait, et qu'elle a quitté pour recevoir son cœur Hextech." },
  stevan: { terme: 'Stevan Ferros', variantes: ['Stevan'], cat: 'pnj', def: "Frère de Camille, qui a trahi le clan Ferros." },
  lymere: { terme: 'Lymere', variantes: ['Cristobal Lymere'], cat: 'pnj', def: "Professeur, oncle d'Ezreal ; un « Cristobal Lymere » signe le texte sur Viktor, sans que l'on sache s'il s'agit du même." },
  nezuk: { terme: "Ne'Zuk", cat: 'pnj', def: "Ancien mage de Shurima dans le tombeau duquel Ezreal a trouvé son gantelet." },
  corin: { terme: 'Corin Reveck', cat: 'pnj', def: "Artisan, père d'Orianna, qui a reconstruit sa fille en mécanique." },
  // Événements
  'fete-progres': { terme: 'Fête du progrès', cat: 'evenements', def: "Grande fête annuelle de Piltover en l'honneur de ses inventeurs." }
};

export const evenements = [
  { id: 'hextech-jayce-viktor', apres: 'coup-swain', epoque: 'recent', quand: 'Ces dernières années', titre: "L'Hextech, Jayce et Viktor", regions: ['piltover', 'zaun'], champions: ['Jayce', 'Viktor', 'Heimerdinger'],
    deb: "Jayce et Viktor, deux inventeurs, travaillent sur l'Hextech, puis se fâchent. Leurs biographies ne racontent pas la même histoire.",
    adv: "Selon la biographie de {{Jayce}}, Viktor lui vole un cristal pour sa [[glorieux-evolues|Glorieuse évolution]] et Jayce le brise avec son marteau. Selon celle de {{Viktor}}, ils inventent ensemble l'[[hextech|Hextech]], Jayce le sauve d'un attentat contre le Conseil, puis Viktor devient guérisseur à Zaun avant de revenir transformé. Les deux versions sont incompatibles." }
];
