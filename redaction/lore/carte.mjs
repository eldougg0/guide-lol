// Lieux de la carte interactive officielle de Runeterra (map.leagueoflegends.com/fr_FR).
// Descriptions réécrites avec nos propres mots à partir des fiches de la carte. La carte officielle date de
// plusieurs années : quand une fiche ne correspond plus aux biographies actuelles, nous le signalons (note).
// xy : position du lieu sur l'image img/lore/runeterra.webp (repère 2048 × 1280, tiré de la carte officielle).
// region : identifiant de région du Lore ; la position sur la carte officielle a servi pour les cas douteux.

export const url = 'https://map.leagueoflegends.com/fr_FR/';

export default [
  // Demacia
  { id: 'grande-cite-demacia', xy: [568, 547], nom: 'La Grande cité de Demacia', region: 'demacia', champions: ['JarvanIV', 'Shyvana', 'Lux', 'Garen', 'XinZhao', 'Quinn', 'Galio', 'Poppy'],
    texte: "Capitale du royaume, où siègent le roi et les grandes maisons nobles. Ses remparts sont bien gardés et renforcés de [[petricite|pétricite]], une pierre qui absorbe la magie.",
    note: "La fiche de la carte parle du roi Jarvan III, qui est mort depuis dans les biographies actuelles." },
  { id: 'haut-lac-argent', xy: [537, 497], nom: "Haut-Lac-d'Argent", region: 'demacia', champions: ['Garen', 'Lux'],
    texte: "Région de hauts plateaux rocheux d'où viennent {{Garen}} et {{Lux}}, connue pour ses griffons aux plumes argentées." },
  { id: 'fossemont', xy: [522, 499], nom: 'Fossemont', region: 'demacia', champions: ['Garen', 'Lux', 'Nocturne'],
    texte: "Ville qui porte le nom de Fossian Crownguard. Elle a été hantée un temps par un démon de cauchemar." },
  { id: 'alpeval', xy: [617, 472], nom: 'Alpeval', region: 'demacia', champions: ['Poppy', 'Quinn'],
    texte: "Village de chasseurs et de fermiers, souvent attaqué par des vouivres. C'est là qu'est née {{Quinn}}." },

  // Noxus
  { id: 'bastion-immortel', xy: [1019, 474], nom: 'Le Bastion immortel', region: 'noxus', champions: ['Mordekaiser', 'Swain', 'Leblanc', 'Darius', 'Katarina', 'Draven', 'Talon', 'Cassiopeia', 'Sion', 'Vladimir', 'Elise'],
    texte: "L'ancienne forteresse de {{Mordekaiser}}, aujourd'hui un lieu interdit plein de mystères. La capitale de Noxus a grandi à son pied au fil des siècles de conquêtes." },
  { id: 'basilich', xy: [1331, 581], nom: 'Basilich', region: 'noxus', champions: ['Darius', 'Draven'],
    texte: "Port qui s'est révolté contre l'empire et a été écrasé par l'un de ses propres enfants, {{Darius}}." },
  { id: 'delverhold', xy: [829, 332], nom: 'Delverhold', region: 'noxus', champions: ['Darius'],
    texte: "Forteresse de montagne dont les mines fournissent à Noxus de l'or et du fer." },
  { id: 'trevale', xy: [707, 659], nom: 'Trevale', region: 'noxus', champions: ['Kled', 'Riven'],
    texte: "Collines rocheuses couvertes de villages de pêcheurs. {{Riven}} y est née." },

  // Ionia
  { id: 'placidium', xy: [1504, 344], nom: 'Le Placidium de Navori', region: 'ionia', champions: ['Irelia', 'Swain'],
    texte: "L'un des lieux les plus sacrés d'Ionia. Depuis des siècles, on y vient étudier dans de grandes écoles ou méditer dans des jardins chargés de magie." },
  { id: 'monastere-hirana', xy: [1584, 234], nom: "Monastère d'Hirana", region: 'ionia', champions: ['LeeSin', 'Udyr', 'Sona', 'Ryze'],
    texte: "Sanctuaire célèbre, ouvert à tous ceux qui veulent mieux comprendre leur lien avec le monde des esprits." },
  { id: 'monastere-kinkou', xy: [1445, 298], nom: 'Monastère du Kinkou', region: 'ionia', champions: ['Akali', 'Kennen', 'Shen', 'Zed'],
    texte: "Le foyer de l'ordre Kinkou, dont les guerriers jurent de préserver l'équilibre d'Ionia." },
  { id: 'temple-pallas', xy: [1674, 553], nom: 'Temple de Pallas', region: 'ionia', champions: ['Varus'],
    texte: "Le temple où {{Varus}} a été enfermé pendant des siècles, jusqu'à ce que ses sceaux soient brisés." },

  // Freljord
  { id: 'citadelle-gardiens-givre', xy: [809, 185], nom: 'La Citadelle des Gardiens du givre', region: 'freljord', champions: ['Lissandra', 'Trundle', 'Ivern', 'Udyr', 'Ornn'],
    texte: "Forteresse très ancienne, construite pour surveiller le gouffre de l'[[abime-hurlant|Abîme hurlant]]. Elle garde aussi des trésors secrets et des archives de Freljord." },
  { id: 'village-enfants-trouves', xy: [760, 169], nom: 'Village des enfants trouvés', region: 'freljord', champions: ['Lissandra'],
    texte: "Village au pied de la grande citadelle, où les Gardiens du givre recueillent les enfants que le froid a rendus orphelins." },
  { id: 'frostheld', xy: [455, 474], nom: 'Frostheld', region: 'freljord', champions: [],
    texte: "Port pris dans les glaces, ancienne capitale des Avarosans." },
  { id: 'glaserport', xy: [329, 396], nom: 'Glaserport', region: 'freljord', champions: [],
    texte: "Port naturel qui protège de la glace et de la neige ; on y connaît ses vargars tenus enchaînés." },
  { id: 'ghulgivre', xy: [606, 314], nom: 'Ghulgivre', region: 'freljord', champions: ['Ashe'],
    texte: "Ruines au bout des cartes de la mère d'{{Ashe}}. Celle-ci y espérait le trône d'Avarosa et son trésor ; Ashe n'y trouva qu'un cairn, qui cachait un arc de glace pure." },
  { id: 'rocs-ornnkaal', xy: [608, 265], nom: "Rocs d'Ornnkaal", region: 'freljord', champions: ['Ashe', 'Sejuani'],
    texte: "Site de pèlerinage sur la côte, riche en poissons et en pâturages. Les tribus d'{{Ashe}} et de {{Sejuani}} s'y rendaient chaque été quand elles étaient jeunes." },
  { id: 'rakelstake', xy: [570, 395], nom: 'Rakelstake', region: 'freljord', champions: ['Ashe', 'Tryndamere'],
    texte: "Site sacré gardé par une statue d'Avarosa. C'est là qu'{{Ashe}} et {{Tryndamere}} ont scellé leur alliance." },
  { id: 'vathcaer', xy: [627, 267], nom: 'Vathcaer', region: 'freljord', champions: ['Ashe'],
    texte: "Le village où {{Ashe}} a grandi, dirigé par sa mère Grena. Il a ensuite été détruit par les Enfants des glaces." },
  { id: 'village-enfants-glaces', xy: [622, 305], nom: 'Village des Enfants des glaces', region: 'freljord', champions: ['Ashe'],
    texte: "Camp de fermiers et de guerriers, ennemis de la tribu avarosane." },
  { id: 'quchar', xy: [577, 265], nom: 'Quchar', region: 'freljord', champions: ['Ashe'],
    texte: "Village des Ebrataal, un peuple sans magie, les premiers à reconnaître {{Ashe}} comme cheffe des Avarosans." },
  { id: 'yadulsk', xy: [582, 258], nom: 'Yadulsk', region: 'freljord', champions: ['Sejuani'],
    texte: "Village côtier où Kalkia, la mère de {{Sejuani}}, a installé un temps la Griffe hivernale. Ces tribus changent de camp chaque hiver et rebâtissent leurs villages avec leurs navires et ce qu'elles trouvent." },
  { id: 'veille-yeti', xy: [736, 182], nom: 'Veille du yéti', region: 'freljord', champions: ['Nunu'],
    texte: "Ruines d'une civilisation de yétis disparue. C'est là, entre neige et rêves, qu'est née une amitié inattendue (celle de {{Nunu}})." },
  { id: 'naljaag', xy: [745, 286], nom: 'Naljaäg', region: 'freljord', champions: [],
    texte: "Village sous une cascade, tenu par des élémentaires ; son nom d'origine est oublié. La carte le dit maudit." },

  // Piltover et Zaun
  { id: 'piltover-carte', xy: [1218, 693], nom: 'Piltover', region: 'piltover', champions: ['Caitlyn', 'Vi', 'Jayce', 'Heimerdinger', 'Ezreal', 'Camille', 'Orianna'],
    texte: "La Cité du progrès, au-dessus de l'océan. Des flottes passent ses immenses portes maritimes ; les clans marchands financent inventions, œuvres d'art et monuments à leur gloire. Avec l'[[hextech|Hextech]], la ville attire les meilleurs artisans du monde." },
  { id: 'zaun-carte', xy: [1218, 693], nom: 'Zaun', region: 'zaun', champions: ['Jinx', 'Ekko', 'Viktor', 'Blitzcrank', 'Singed', 'Warwick', 'DrMundo', 'Urgot', 'Ziggs', 'Twitch', 'Zac', 'Janna'],
    texte: "La ville polluée, juste sous Piltover : autrefois une seule cité, aujourd'hui deux cultures liées. Les inventeurs rejetés y trouvent de l'écoute, mais l'industrie sans frein a rendu des quartiers entiers toxiques. Le marché noir et la techno-chimie la font pourtant prospérer." },

  // Shurima
  { id: 'disque-solaire', xy: [1027, 1000], nom: 'Le Disque solaire', region: 'shurima', champions: ['Azir', 'Nasus', 'Renekton', 'Xerath', 'Taliyah', 'Sivir', 'Cassiopeia'],
    texte: "L'instrument du rituel de l'[[ascension|Ascension]]. Tombé en ruine avec l'empire, il brille de nouveau au soleil." },
  { id: 'nashramae', xy: [1022, 807], nom: 'Nashramae', region: 'shurima', champions: ['Ezreal', 'Nasus', 'Rammus', 'Renekton', 'Sivir', 'Taliyah'],
    texte: "Port réputé pour sa soie, pour sa copie du Disque solaire et pour sa fête en l'honneur de {{Rammus}}." },
  { id: 'belzhun', xy: [1163, 770], nom: "Bel'zhun", region: 'shurima', champions: ['Taliyah'],
    texte: "Avant-poste sur la côte, connu pour ses marchés noirs et sa laine de mwatis." },
  { id: 'zirima', xy: [1019, 1067], nom: 'Zirima', region: 'shurima', champions: ['Renekton'],
    texte: "Camp où marchands et explorateurs se retrouvent avant de partir dans le Grand Sai, le désert." },
  { id: 'medulla', xy: [1077, 1025], nom: 'Medulla', region: 'shurima', champions: [],
    texte: "Marché bâti dans la cage thoracique d'un monstre géant mort depuis longtemps. On dit qu'on y trouve de tout, si l'on paie le prix." },
  { id: 'cite-jardins', xy: [941, 1021], nom: 'La Cité des jardins', region: 'shurima', champions: [],
    texte: "Ruines brûlées au bord de falaises d'où tombent d'immenses chutes de sable. Les Shurimiens jettent leurs objets précieux dans le sable en offrande aux [[transfigures|Transfigurés]] : les chasseurs de trésors aiment ces lieux." },
  { id: 'icathia-carte', xy: [1299, 1162], nom: 'Icathia', region: 'shurima', champions: ['Jax', 'Zilean'],
    texte: "Ancien État vassal de Shurima qui s'était rebellé, devenu un désert dangereux. Dans ses ruines, des horreurs du Néant recommencent à bouger." },

  // Ixtal, Bilgewater
  { id: 'ixaocan', xy: [1357, 966], nom: 'Ixaocan', region: 'ixtal', champions: ['Qiyana', 'Neeko', 'Rengar', 'Zyra', 'Nidalee', 'Malphite'],
    texte: "La cité cachée des Ixtali. Ses arcologies, bien plus anciennes qu'elles n'en ont l'air, servent à la fois de maisons et d'écoles de magie." },
  { id: 'baie-bilgewater', xy: [1530, 774], nom: 'Baie de Bilgewater', region: 'bilgewater', champions: ['Gangplank', 'MissFortune', 'Illaoi', 'Graves', 'TwistedFate', 'Pyke', 'Nautilus', 'TahmKench', 'Fizz', 'Olaf', 'Lucian', 'Thresh', 'Hecarim'],
    texte: "Port naturel des îles de la Flamme bleue. Une foule de hameaux de bric et de broc y forme la grande ville de Bilgewater, repaire bien connu des criminels." },

  // Targon
  { id: 'mont-targon-carte', xy: [823, 1008], nom: 'Mont Targon', region: 'mount-targon', champions: ['Leona', 'Diana', 'Pantheon', 'Taric', 'Zoe', 'AurelionSol'],
    texte: "Le plus haut sommet de Runeterra, lieu de nombreux pèlerinages. Ses pics semblent tordus et étirés vers le ciel par des forces que les mortels ne comprennent pas." },

  // Sans région fixe
  { id: 'port-rygann-carte', xy: [364, 417], nom: 'Port de Rygann', region: 'unaffiliated', champions: ['Ryze'],
    texte: "Ancien comptoir réduit en terre brûlée. Selon la rumeur, une magicienne maléfique et son fils l'auraient maudit." },
  { id: 'creux-valar', xy: [405, 433], nom: 'Creux de Valar', region: 'unaffiliated', champions: ['Ryze'],
    texte: "Lieu de rassemblement des marchands pendant l'hiver, avant de partir vers les glaces du nord." }
];
