// Champions sans région fixe : page de synthèse, termes du lexique et événements, rédigés avec nos
// propres mots à partir des biographies officielles des champions (Univers ne publie pas de page
// « région » pour eux : ils y sont classés dans la faction « unaffiliated »).
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'unaffiliated', complete: true,
  histoire: {
    deb: "Ce n'est pas une vraie région : c'est le groupe des champions qui n'appartiennent à aucun pays. Certains viennent des étoiles, d'autres sont des démons, d'autres encore sont les derniers survivants de peuples disparus, comme Icathia.",
    adv: "Univers classe ces champions hors de toute région. Leurs histoires recoupent pourtant les grands moments du monde : la révolte d'[[icathia|Icathia]] et le [[neant|Néant]] ({{Jax}}, {{Zilean}}), la [[guerre-darkin|guerre des Darkin]] ({{Aatrox}}, {{Zaahen}}), les [[guerres-runiques|Guerres runiques]] ({{Ryze}}, {{Evelynn}}, {{Nocturne}}) ou la Ruine des [[iles-benies|Îles bénies]] ({{Smolder}}, {{Senna}})."
  },
  culture: {
    deb: "Ils n'ont pas de culture commune. On peut les ranger en quelques familles : les êtres venus des étoiles, les démons, les survivants d'autrefois et les voyageurs.",
    adv: "On distingue, à partir des biographies : des êtres célestes ({{AurelionSol}}, {{Bard}}) ; des démons nés de la peur ou de la souffrance ({{Evelynn}}, {{Nocturne}}, {{Fiddlesticks}}, {{TahmKench}}, peut-être {{Shaco}}) ; des survivants d'époques révolues ({{Jax}}, {{Zilean}}, {{Fizz}}, {{Aatrox}}, {{Zaahen}}) ; et des voyageurs ou exilés ({{Alistar}}, {{Annie}}, {{Nami}}, {{Lucian}}, {{Senna}}, {{Smolder}}). {{Kindred}}, la mort elle-même, n'entre dans aucune case."
  },
  gouvernement: {
    deb: "Personne ne les dirige. Chacun suit sa propre mission.",
    adv: "Aucune autorité commune. Certains suivent un ordre ({{Lucian}} et {{Senna}} chez les [[sentinelles-lumiere|Sentinelles de la lumière]], {{Jax}} qui veut reformer les [[kohari|Kohari]]) ; d'autres ne servent que leur propre quête, comme {{Ryze}} et ses runes."
  },
  croyances: {
    deb: "Beaucoup de ces champions sont surtout connus par des légendes. Chaque peuple raconte Kindred, Fiddlesticks ou Tahm Kench à sa façon.",
    adv: "Leurs biographies sont souvent des recueils de contes : Kindred est vu comme une fin douce à [[demacia|Demacia]] et comme une chasse à [[noxus|Noxus]] ; {{Fiddlesticks}} a une légende différente dans chaque région ; {{TahmKench}} porte un nom par ville. Ces récits se contredisent volontairement."
  },
  magie: {
    deb: "On y trouve les magies les plus dangereuses du monde : les Runes telluriques, la magie des ombres, le pouvoir des étoiles ou celui du temps.",
    adv: "Les [[runes-telluriques|Runes telluriques]] ont créé {{Brand}} et usé {{Ryze}} ; la [[magie-ombres|magie des ombres]] a fait naître {{Nocturne}} ; {{Zilean}} manipule le temps ; le pouvoir d'{{AurelionSol}} a servi à créer les [[transfigures|Transfigurés]]. Plusieurs de ces êtres viennent du [[royaume-spirituel|royaume spirituel]] ou du royaume céleste."
  },
  lieux: [
    { lex: 'icathia', desc: "L'ancien royaume de Jax et de Zilean, détruit par le Néant qu'il avait libéré." },
    { lex: 'grande-barriere', desc: "Les montagnes des clans de minotaures, patrie d'Alistar." },
    { lex: 'mer-gardien', desc: "La mer où s'élevait la cité sous-marine de Fizz, détruite par les gigalodons." },
    { lex: 'camavor', desc: "L'ancien royaume de Viego, terre ancestrale des dragons impériaux de Smolder." }
  ],
  factions: [],
  relations: [
    { region: 'shurima', deb: "Aatrox et Zaahen étaient des dieux-guerriers de Shurima. Jax et Zilean viennent d'Icathia, que Shurima avait conquise.", adv: "{{Aatrox}} servit [[setaka|Setaka]] contre Icathia ; {{Zaahen}} guidait les élus vers l'[[ascension|Ascension]]. {{Jax}} et {{Zilean}} ont vécu la révolte d'[[icathia|Icathia]] de l'autre côté." },
    { region: 'mount-targon', deb: "Les Manifestations de Targon ont enchaîné Aurelion Sol et aidé à piéger les Darkin.", adv: "La couronne de Targon asservit {{AurelionSol}} ; selon la biographie d'{{Aatrox}}, des Manifestations aidèrent les mortels contre les Darkin. {{Nami}} cherche la Manifestation de la Lune." },
    { region: 'noxus', deb: "Alistar a été esclave dans les arènes de Noxus. Annie vit dans les forêts noxiennes.", adv: "{{Alistar}} survécut à l'[[hecatombe|Hécatombe]] et soutient la résistance ; {{Annie}} est née de colons noxiens ; des dompteurs noxiens ont enlevé {{Smolder}}." },
    { region: 'demacia', deb: "Fiddlesticks s'est réveillé dans les campagnes de Demacia. Lucian y a grandi.", adv: "{{Fiddlesticks}} vide les protectorats ruraux ; {{Lucian}} y escortait des mages exilés ; {{Jax}} a défié des Demaciens sur un pont." },
    { region: 'bilgewater', deb: "Fizz et Tahm Kench sont des légendes de Bilgewater.", adv: "{{Fizz}} est le Filou des mers ; {{TahmKench}} est l'emblème des tripots ; {{Lucian}} y a traqué {{Thresh}}." },
    { region: 'shadow-isles', deb: "Lucian et Senna combattent les spectres des Îles obscures. Kindred attend les âmes qui y sont piégées.", adv: "{{Senna}} veut arrêter {{Viego}} ; {{Kindred}} attend ceux qui sont pris entre la vie et la mort." },
    { region: 'freljord', deb: "Brand est né à Freljord, où Ryze l'a recueilli.", adv: "Kegan Rodhe, futur {{Brand}}, grandit au [[port-rygann|Port de Rygann]] ; {{Ryze}} y combat aussi pour récupérer des runes." }
  ],
  flous: [
    "Univers ne publie pas de page de région pour ces champions : cette page est un regroupement fait par nos soins à partir de leurs biographies.",
    "Plusieurs de ces champions ont un lieu d'origine connu (Freljord pour Brand, Demacia pour Lucian, Icathia pour Jax et Zilean, Camavor pour Smolder), mais Univers les classe quand même sans région ; nous suivons Univers.",
    "Beaucoup de leurs biographies sont faites de légendes ou de rumeurs (Fiddlesticks, Shaco, Tahm Kench, Kindred) ; nous les présentons comme telles."
  ],
  sources: [
    [`${U}/champions/`, 'Univers : liste des champions'],
    [`${U}/champion/ryze/`, 'Univers : Ryze'],
    [`${U}/champion/zilean/`, 'Univers : Zilean'],
    [`${U}/champion/jax/`, 'Univers : Jax'],
    [`${U}/champion/kindred/`, 'Univers : Kindred']
  ]
};

export const factions = {};

export const lexique = {
  'grande-barriere': { terme: 'Grande Barrière', cat: 'lieux', def: "Chaîne de montagnes des clans de minotaures, qui résistèrent longtemps à Noxus." },
  ayelia: { terme: 'Ayelia', cat: 'pnj', def: "Servante des arènes noxiennes qui libéra Alistar, puis disparut pendant leur fuite." },
  hecatombe: { terme: 'Hécatombe', cat: 'evenements', def: "Festival sanglant des arènes de Noxus, dont Alistar fut le seul survivant de sa tribu." },
  tibbers: { terme: 'Tibbers', cat: 'objets', def: "L'ours en peluche cousu par la mère d'Annie, qui prend vie dans les flammes." },
  meeps: { terme: 'Meeps', cat: 'peuples', def: "Petits esprits nés avec les premières étoiles, qui accompagnent Bard." },
  'port-rygann': { terme: 'Port de Rygann', cat: 'lieux', def: "Colonie côtière de Freljord où grandit Kegan Rodhe, futur Brand." },
  kohari: { terme: 'Kohari', cat: 'factions', def: "Protecteurs héroïques d'Icathia et de son Mage royal ; Jax veut reformer leur ordre." },
  axamuk: { terme: 'Axamuk', cat: 'pnj', def: "Dernier des Mages royaux d'Icathia, vaincu lors de la conquête shurimienne." },
  saabera: { terme: 'Saabera', cat: 'lieux', def: "Province côtière d'Icathia où un séisme révéla le Néant." },
  'mer-gardien': { terme: 'Mer du Gardien', cat: 'lieux', def: "Mer dont les profondeurs abritaient la cité sous-marine de Fizz." },
  gigalodons: { terme: 'Gigalodons', cat: 'peuples', def: "Requins-dragons géants qui anéantirent la cité de Fizz." },
  marai: { terme: 'Marai', cat: 'peuples', def: "Tribu vastaya des mers à l'ouest de Targon, le peuple de Nami." },
  'pierre-lune': { terme: 'Pierre de lune', cat: 'objets', def: "Roc de magie céleste qui protège les Marai ; seule la Manifestation de la Lune peut en créer." },
  tyrus: { terme: "Tyrus d'Helia", cat: 'pnj', def: "Maître de Ryze, corrompu par les Runes telluriques et tué par son élève." },
  khom: { terme: 'Khom', cat: 'lieux', def: "Village des terres noxii où éclata le premier cataclysme des Guerres runiques." },
  urias: { terme: 'Urias', cat: 'pnj', def: "Sentinelle de la lumière, père de Lucian et mentor de Senna." },
  'magie-ombres': { terme: 'Magie des ombres', cat: 'magie', def: "Magie du royaume spirituel, interdite après les Guerres runiques, d'où naquit Nocturne." },
  serpentine: { terme: 'Serpentine', cat: 'lieux', def: "Grand fleuve de Valoran, berceau des plus anciens contes sur Tahm Kench." },
  'grand-mere-vipere': { terme: 'Grand-mère Vipère', cat: 'pnj', def: "Matriarche des dragons de Camavor, qui scella un pacte avec le premier roi." }
};

export const evenements = [
  { id: 'senna-liberee', avant: 'retour-viego', epoque: 'recent', quand: 'Ces dernières années', titre: 'Lucian libère Senna', regions: ['unaffiliated', 'shadow-isles'], champions: ['Lucian', 'Senna', 'Thresh'],
    deb: "Après des années de traque, Lucian brise la lanterne de Thresh. Senna, sa femme, en sort à moitié morte, à moitié vivante, avec une nouvelle mission.",
    adv: "{{Lucian}} brise la lanterne de {{Thresh}} ; {{Senna}}, qui y a libéré d'autres âmes, en sort transformée. Elle y a appris un secret : il faut arrêter le roi déchu." }
];
