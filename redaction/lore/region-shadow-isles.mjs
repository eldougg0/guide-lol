// Îles obscures : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'shadow-isles', complete: true,
  histoire: {
    deb: "Les Îles obscures étaient autrefois les Îles bénies, un lieu paisible de savants et de forêts magiques. Il y a plus de mille ans, un roi fou y a tenté de ressusciter sa reine. Une explosion magique a maudit les îles : une brume noire tue tout ce qu'elle touche et les morts y errent pour toujours.",
    adv: "Sur les [[iles-benies|Îles bénies]], protégées par une brume pâle, un ordre de savants gardait le savoir et les [[eaux-vie|Eaux de la vie]]. Un roi, {{Viego}}, y débarqua avec son armée pour ranimer sa reine morte ; la catastrophe qui suivit, la Ruine, changea la brume en [[brume-noire|Brume noire]] et piégea tous les êtres entre la vie et la mort. Mille ans plus tard, Viego s'est relevé et répand la Brume au-delà des îles."
  },
  culture: {
    deb: "Il n'y a plus de vivants. Les esprits ne gardent souvent qu'un morceau de ce qu'ils étaient et revivent leurs tourments.",
    adv: "Selon la biographie de {{Thresh}}, la plupart des esprits ne conservent qu'un fragment d'eux-mêmes, même les plus puissants comme {{Hecarim}} ou [[ledros|Ledros]]. Quelques-uns gardent une volonté : {{Maokai}} et {{Yorick}} combattent la malédiction, {{Karthus}} la glorifie, et {{Vex}} s'y sent chez elle."
  },
  gouvernement: {
    deb: "Personne ne gouverne les îles. La Brume obéit au Roi déchu, Viego, depuis son retour.",
    adv: "Il n'existe aucune autorité, seulement des puissances : Thresh, qui collectionne les âmes, Hecarim et sa horde, Karthus et ses légions. Depuis son réveil, Viego commande la Brume, qui jaillit de son cœur brisé, et ceux qu'elle tue se relèvent pour le servir."
  },
  croyances: {
    deb: "Avant la catastrophe, des moines y aidaient les âmes à partir en paix. Aujourd'hui, les morts ne peuvent plus quitter les îles.",
    adv: "Les [[freres-crepuscule|Frères du Crépuscule]] guidaient les défunts et soignaient les vivants avec l'eau de la source sacrée. Depuis la Ruine, les âmes restent prisonnières ; les prêtresses de [[nagakabouros|Nagakabouros]], à Bilgewater, tiennent ces morts-vivants pour une abomination."
  },
  magie: {
    deb: "La Brume noire tue les vivants et en fait des spectres. Chaque année, elle quitte les îles et attaque d'autres pays : c'est la Nuit de l'horreur.",
    adv: "La Brume draine la vie et emprisonne les âmes. Lors de la [[nuit-horreur|Nuit de l'horreur]], elle déferle sur les côtes, de Bilgewater à Demacia. Seules quelques choses lui résistent : l'eau de vie pure (fiole de Yorick, cœur de Maokai), la Brume sacrée de {{Gwen}}, ou une volonté hors du commun."
  },
  lieux: [
    { lex: 'helia', desc: "Ancienne capitale des Îles bénies, ville de savants aujourd'hui en ruines." },
    { lex: 'eaux-vie', desc: "La source sacrée qui guérissait, cachée dans une catacombe sous Helia." },
    { lex: 'iles-benies', desc: "Le nom des îles avant la catastrophe." }
  ],
  factions: ['ordre-de-fer', 'freres-crepuscule'],
  relations: [
    { region: 'bilgewater', deb: "La Brume noire attaque Bilgewater chaque année. Karthus y a trouvé un bateau pour rejoindre les îles.", adv: "La [[nuit-horreur|Nuit de l'horreur]] frappe Bilgewater ; {{Illaoi}} et {{MissFortune}} l'ont combattue dans « Ombre et Fortune ». C'est de Bilgewater que {{Karthus}} est parti vers les îles." },
    { region: 'noxus', deb: "Elise et Karthus viennent de Noxus. La Rose noire envoie Elise chercher des reliques sur les îles.", adv: "{{Elise}} rapporte à la [[rose-noire|Rose noire]] les reliques des îles et y mène ses victimes ; {{Karthus}} était un compteur funéraire de la capitale." },
    { region: 'demacia', deb: "La Brume noire a ravagé un port demacien.", adv: "La nouvelle « Le Fléau d'Hafenfal » raconte l'invasion de la ville portuaire d'Hafenfal par Hecarim et sa horde." },
    { region: 'bandle-city', deb: "Une Nuit de l'horreur a même touché Bandle. Vex l'a suivie jusqu'aux îles.", adv: "{{Vex}}, yordle de Bandle, a suivi la Brume noire jusqu'à son origine et y est restée." }
  ],
  flous: [
    "La Ruine est racontée différemment selon les biographies : Viego dit qu'Isolde ranimée le poignarda et que la chambre explosa ; Maokai dit qu'elle supplia d'être rendue à la mort et que le roi, en voulant défaire son acte, déchaîna la malédiction ; Thresh dit que seuls les témoins savent ce qui s'est passé.",
    "Qui a ouvert au roi l'accès aux eaux ? Thresh lui-même selon sa biographie, « un simple gardien » selon Hecarim ; selon Viego, il y parvint en massacrant ceux qui se dressaient sur son passage.",
    "Les biographies datent la Ruine d'« il y a mille ans » environ ; la page d'Ixtal la cite avant les Guerres runiques, mais on ne sait pas exactement où elle se place par rapport à la fondation de Noxus."
  ],
  sources: [[`${U}/region/shadow-isles/`, 'Univers : Îles obscures']]
};

export const factions = {
  'ordre-de-fer': {
    nom: "L'Ordre de fer", region: 'shadow-isles',
    qui: {
      deb: "Les chevaliers d'élite du roi Viego, menés par Hecarim. Ils ont trahi Kalista et sont devenus des cavaliers spectraux.",
      adv: "Confrérie de chevaliers jurée de protéger les terres du roi. Sous {{Hecarim}}, elle devint l'exécutrice des ordres de {{Viego}}, puis le suivit dans sa trahison contre {{Kalista}}. La Ruine en a fait sa horde spectrale ; [[ledros|Ledros]] en faisait partie."
    },
    buts: {
      deb: "Autrefois protéger le royaume. Aujourd'hui, tuer les vivants.",
      adv: "Liés à la Brume noire, les cavaliers déferlent sur les vivants à chaque invasion."
    },
    membres: ['Hecarim'],
    membresAssocies: [],
    notes: { Hecarim: 'chevalier-commandant' },
    pnj: ['ledros'],
    relations: [
      { faction: 'freres-crepuscule', texte: "Les deux ordres ont été pris dans la même catastrophe." }
    ]
  },
  'freres-crepuscule': {
    nom: 'Les Frères du Crépuscule', region: 'shadow-isles',
    qui: {
      deb: "Un petit ordre de moines des Îles bénies. Ils enterraient les morts et soignaient les vivants. Yorick est le dernier.",
      adv: "Chaque frère portait une pelle, pour les rites funéraires, et une fiole d'eau de la source sacrée, les Larmes de Vie, pour soigner. Ils recrutèrent {{Yorick}} pour son don, mais le rejetèrent."
    },
    buts: {
      deb: "Guider les âmes vers l'au-delà.",
      adv: "Que les âmes des morts ne perdent pas leur route. Yorick, seul survivant, veut désormais libérer les îles."
    },
    membres: ['Yorick'],
    membresAssocies: [],
    notes: { Yorick: 'dernier survivant' },
    pnj: [],
    relations: []
  }
};

export const lexique = {
  'iles-benies': { terme: 'Îles bénies', cat: 'lieux', def: "Nom des Îles obscures avant la catastrophe, cachées par une brume pâle." },
  helia: { terme: 'Helia', cat: 'lieux', def: "Capitale des Îles bénies, ville d'un ordre de savants, aujourd'hui en ruines." },
  'eaux-vie': { terme: 'Eaux de la vie', variantes: ['eau de la vie', 'Larmes de Vie'], cat: 'magie', def: "Source sacrée des Îles bénies, capable de guérir ; sa corruption a accompagné la Ruine." },
  'brume-noire': { terme: 'Brume noire', cat: 'magie', def: "Brume née de la catastrophe des Îles bénies, qui draine la vie et emprisonne les âmes." },
  'nuit-horreur': { terme: "Nuit de l'horreur", cat: 'evenements', def: "Moment où la Brume noire déferle hors des Îles obscures sur les côtes du monde." },
  camavor: { terme: 'Camavor', cat: 'lieux', def: "Royaume disparu de Viego, à l'est des mers." },
  isolde: { terme: 'Isolde', cat: 'pnj', def: "Couturière devenue reine, épouse de Viego, morte empoisonnée." },
  'ordre-de-fer': { terme: 'Ordre de fer', cat: 'factions', def: "Chevaliers du roi Viego, menés par Hecarim, devenus sa horde spectrale." },
  'freres-crepuscule': { terme: 'Frères du Crépuscule', cat: 'factions', def: "Ordre de moines des Îles bénies dont Yorick est le dernier." },
  ledros: { terme: 'Ledros', cat: 'pnj', def: "Chevalier de l'Ordre de fer devenu spectre, lié à Kalista." },
  vilemaw: { terme: 'Vilemaw', cat: 'pnj', def: "Dieu araignée des Îles obscures, maître d'Elise." },
  'compteurs-kindred': { terme: 'Compteurs de Kindred', cat: 'factions', def: "Ordre funéraire noxien qui emporte les morts ; Karthus en fit partie." }
};

export const evenements = [
  { id: 'ruine', epoque: 'empires', quand: 'Il y a environ mille ans', titre: 'La Ruine des Îles bénies', regions: ['shadow-isles'], champions: ['Viego', 'Kalista', 'Hecarim', 'Thresh', 'Maokai', 'Yorick'],
    deb: "Un roi désespéré envahit les Îles bénies pour ressusciter sa reine. Une explosion magique maudit les îles. La Brume noire apparaît.",
    adv: "Guidé par {{Kalista}}, que {{Hecarim}} trahit, {{Viego}} gagne les eaux sacrées, peut-être avec l'aide de {{Thresh}}. La reine ranimée le frappe et la magie explose. La brume pâle devient la [[brume-noire|Brume noire]] ; seuls {{Maokai}} et {{Yorick}} restent vivants." },
  { id: 'retour-viego', epoque: 'recent', quand: 'Ces dernières années', titre: 'Le retour du Roi déchu', regions: ['shadow-isles', 'bandle-city'], champions: ['Viego', 'Vex', 'Gwen'],
    deb: "Mille ans plus tard, Viego se relève et répand la Brume noire sur le monde pour retrouver sa reine. Vex s'allie à lui, puis l'abandonne.",
    adv: "{{Viego}} s'éveille et la Brume noire se déverse de son cœur. {{Vex}} le rejoint, puis le lâche face aux [[sentinelles-lumiere|Sentinelles de la lumière]], qui le vainquent dans les ruines de [[camavor|Camavor]]. {{Gwen}} s'éveille et part traquer la Brume." }
];
