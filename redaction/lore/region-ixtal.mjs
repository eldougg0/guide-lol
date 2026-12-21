// Ixtal : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'ixtal', complete: true,
  histoire: {
    deb: "Ixtal est une nation de mages des éléments, cachée dans la jungle. Elle a été l'alliée de l'empire de Shurima. Après la chute de Shurima et les grandes guerres de magie, elle s'est coupée du monde et cache ses frontières par la magie.",
    adv: "Selon la page de la région, Ixtal fut l'une des premières nations à rejoindre l'empire de Shurima, mais sa culture est bien plus ancienne : elle vient d'une grande diaspora de l'ouest qui donna aussi naissance à Buhru, à Helia et à Targon, et joua sans doute un rôle dans la création des premiers [[transfigures|Transfigurés]]. Ayant survécu au Néant puis aux Darkin, elle s'est retranchée dans la jungle, autour de la cité d'[[ixaocan|Ixaocan]]."
  },
  culture: {
    deb: "Les Ixtali sont fiers et se méfient des étrangers, qu'ils voient comme des nouveaux venus. Leur magie des éléments est réglée par des traditions strictes.",
    adv: "Les Ixtali considèrent les autres nations comme des parvenues. La magie élémentaire suit les [[axiomes|Axiomes]] (terre, feu, eau…), enseignés avec rigueur ; l'épreuve du [[vidalion|Vidalion]] ouvre l'accès à la caste dirigeante. {{Milio}} a inventé un Axiome qui soigne, au grand trouble de la tradition."
  },
  gouvernement: {
    deb: "Ixtal est dirigée par les Yun Tal, une caste de mages. Une famille règne sur la capitale, Ixaocan.",
    adv: "Les [[yun-tal|Yun Tal]], fondés avec l'aide du Brackern {{Skarner}}, guident la nation ; une famille régnante gouverne Ixaocan, avec un ordre de succession strict que {{Qiyana}} veut bouleverser. Les plus jeunes élémentalistes parlent de rouvrir Ixtal au monde."
  },
  croyances: {
    deb: "Les Ixtali vénèrent la magie des éléments et leurs anciens héros, comme Skarner, qu'ils croient être une légende.",
    adv: "Des reliefs honorent Skarner, protecteur mythique ; peu savent qu'il vit toujours sous la ville. Les Ixtali se pensent parfois les « derniers survivants de Runeterra », comme le dit un apprenti dans la nouvelle « Les Axiomes »."
  },
  magie: {
    deb: "Les mages d'Ixtal contrôlent la terre, le feu, l'eau et l'air. Ils cachent leurs terres derrière des illusions.",
    adv: "Les Axiomes permettent de façonner les éléments ; de grands rituels cachent Ixtal au monde. Jadis, le mage [[nezuk|Ne'Zuk]] créa le Monolithe de pierre vivante, dont {{Malphite}} est le dernier éclat. La jungle abrite aussi des êtres étranges : {{Zyra}}, née d'une graine magique, ou les [[pakaa]] de {{Nidalee}}."
  },
  lieux: [
    { lex: 'ixaocan', desc: "La cité-arcologie, cachée dans la jungle depuis des millénaires." },
    { lex: 'jardins-zyr', desc: "Anciens jardins de plantes carnivores, détruits pendant les Guerres runiques, d'où est née Zyra." }
  ],
  factions: ['yun-tal'],
  relations: [
    { region: 'shurima', deb: "Ixtal a été l'alliée de l'empire de Shurima. Un mage d'Ixtal a créé une forteresse volante contre le Néant.", adv: "Les Yun Tal s'allièrent à Shurima contre l'avis de {{Skarner}}. Pendant la guerre d'[[icathia|Icathia]], [[nezuk|Ne'Zuk]] lança le Monolithe contre le Néant ; {{Malphite}} en est le dernier éclat." },
    { region: 'piltover', deb: "Des marchands de Piltover envoient des mineurs dans la jungle. Qiyana les a massacrés.", adv: "Les mines piltoviennes grignotent la jungle aux frontières ; {{Qiyana}} a tué les ouvriers d'un site et laissé un survivant pour porter le message." },
    { region: 'void', deb: "Rengar traque Kha'Zix, une créature du Néant, qui lui a arraché un œil.", adv: "{{Rengar}} et {{Khazix}} se considèrent chacun comme la proie ultime de l'autre." }
  ],
  flous: [
    "Plusieurs champions rattachés à Ixtal par Univers vivent hors de ses frontières : Zyra dans la Shurima orientale, Rengar chez les Kiilash de Shurima, Nidalee dans la jungle entre Ixtal et Shurima.",
    "La page de la région dit qu'Ixtal a « probablement » joué un rôle dans la création des premiers Transfigurés, sans en dire plus."
  ],
  sources: [[`${U}/region/ixtal/`, 'Univers : Ixtal']]
};

export const factions = {
  'yun-tal': {
    nom: 'Les Yun Tal', region: 'ixtal',
    qui: {
      deb: "La caste de mages qui dirige Ixtal. Pour y entrer, il faut réussir une épreuve, le Vidalion.",
      adv: "Fondés avec {{Skarner}}, ils mêlent l'esprit scientifique des Ixtali et l'âme communautaire des [[brackerns|Brackerns]]. On y entre par l'épreuve du [[vidalion|Vidalion]]. {{Qiyana}} appartient à la famille régnante ; {{Milio}} veut y entrer pour laver l'exil de sa famille."
    },
    buts: {
      deb: "Guider Ixtal et la garder cachée du monde.",
      adv: "Mener leur peuple vers un avenir meilleur ; depuis les Guerres runiques, protéger Ixtal par la magie et le secret. Une nouvelle génération envisage de rouvrir les frontières."
    },
    membres: ['Qiyana'],
    membresAssocies: ['Skarner', 'Milio'],
    notes: { Qiyana: 'dixième héritière', Skarner: 'fondateur', Milio: 'candidat au Vidalion' },
    pnj: ['lune'],
    relations: []
  }
};

export const lexique = {
  ixtal: { terme: 'Ixtal', cat: 'regions', def: "Nation de mages élémentaires retranchée dans la jungle depuis des millénaires." },
  ixaocan: { terme: 'Ixaocan', cat: 'lieux', def: "Capitale d'Ixtal, cité-arcologie bâtie avec l'aide de Skarner." },
  'yun-tal': { terme: 'Yun Tal', cat: 'factions', def: "Caste dirigeante d'Ixtal, à laquelle on accède par le Vidalion." },
  axiomes: { terme: 'Axiomes', cat: 'magie', def: "Les disciplines de la magie élémentaire ixtalie (terre, feu…)." },
  vidalion: { terme: 'Vidalion', cat: 'evenements', def: "Épreuve qui permet d'entrer chez les Yun Tal." },
  lune: { terme: 'Luné', cat: 'pnj', def: "Sœur jumelle de la grand-mère de Milio, emprisonnée pour avoir comploté contre les Yun Tal." },
  'oovi-kat': { terme: 'Oovi-Kat', cat: 'peuples', def: "Tribu vastaya très ancienne, capable d'imiter les autres êtres ; Neeko en est la dernière." },
  pakaa: { terme: 'Pakaa', cat: 'peuples', def: "Les félins les plus féroces de la jungle, qui ont élevé Nidalee." },
  kiilash: { terme: 'Kiilash', cat: 'peuples', def: "Tribu vastaya de chasseurs de trophées, dont Rengar est issu." },
  'jardins-zyr': { terme: 'Jardins de Zyr', cat: 'lieux', def: "Jungle de plantes carnivores magiques, détruite pendant les Guerres runiques." }
};

export const evenements = [
  { id: 'fondation-ixaocan', avant: 'guerre-darkin', epoque: 'empires', quand: "Il y a plusieurs millénaires", titre: "Skarner et la fondation d'Ixaocan", regions: ['ixtal'], champions: ['Skarner'],
    deb: "Le Brackern Skarner protège les premiers Ixtali et les aide à bâtir leur capitale. Ensemble, ils fondent les Yun Tal.",
    adv: "Sauvés d'un éboulement par {{Skarner}}, les colons ixtali bâtissent avec lui l'arcologie d'[[ixaocan|Ixaocan]] et fondent les [[yun-tal|Yun Tal]]. Plus tard, Ixtal s'allie à Shurima contre son avis." },
  { id: 'isolement-ixtal', apres: 'guerres-runiques', epoque: 'fondation', quand: 'Après les Guerres runiques', titre: "Ixtal se cache du monde", regions: ['ixtal'], champions: ['Skarner', 'Zyra'],
    deb: "Après la chute de Shurima et les Guerres runiques, Skarner convainc Ixtal de se cacher derrière la magie.",
    adv: "Écœuré par la chute de l'empire et les [[guerres-runiques|Guerres runiques]], où disparurent les [[jardins-zyr|Jardins de Zyr]] d'où naîtra {{Zyra}}, {{Skarner}} persuade les Yun Tal de dissimuler Ixtal. Lui-même se retire sous la ville." },
  { id: 'ixtal-aujourdhui', epoque: 'present', quand: "Aujourd'hui", titre: "Ixtal hésite à s'ouvrir", regions: ['ixtal'], champions: ['Qiyana', 'Milio', 'Skarner'],
    deb: "Une nouvelle génération de mages veut rouvrir Ixtal. Qiyana veut le trône, Milio prépare son épreuve, et Skarner s'inquiète.",
    adv: "{{Qiyana}} gagne des partisans, {{Milio}} s'entraîne pour le [[vidalion|Vidalion]] sous le regard de Luné, et {{Skarner}}, dans son antre, redoute l'ouverture des frontières." }
];
