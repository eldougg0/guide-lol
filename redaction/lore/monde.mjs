// Runeterra : accueil, régions et chronologie. Rédigé avec nos propres mots
// à partir des pages de régions et des biographies de l'Univers de League of Legends (fr_FR).
// Seules les régions marquées complete: true ont leur page dans cette version.

const U = 'https://universe.leagueoflegends.com/fr_FR';

export const accueil = {
  intro: {
    deb: "Runeterra est le monde où vivent les champions de League of Legends. Il est fait de régions très différentes : des royaumes, des empires, des tribus, des cités de savants… La magie y est partout, et des forces très anciennes menacent toujours de revenir.",
    adv: "Runeterra est un monde imprégné de magie, partagé entre des puissances rivales : empires conquérants, royaumes repliés sur eux-mêmes, cités marchandes et tribus nomades. Son histoire est faite de cycles de catastrophes (le [[neant|Néant]], la [[guerre-darkin|guerre des Darkin]], les [[guerres-runiques|Guerres runiques]]) dont les survivants ont bâti le monde actuel. Beaucoup de ces récits sont des légendes, transmises et parfois réécrites par ceux qui y avaient intérêt."
  },
  concepts: [
    {
      id: 'magie', titre: 'La magie',
      deb: "La magie existe partout à Runeterra, mais chaque région la voit différemment. À Freljord, certains guerriers naissent avec un lien avec la glace. À Noxus, on recherche les mages pour les mettre au service de l'empire.",
      adv: "Chaque culture a son rapport à la magie : les [[sublimes|Sublimés]] de [[freljord]] résistent au froid et manient parfois la [[glace-pure]] ; [[noxus]] recherche activement les talents magiques pour les mettre au service de l'empire, et l'[[hemomancie|hémomancie]] y a pris racine ; [[demacia]] s'est au contraire construite comme un refuge contre la sorcellerie après les [[guerres-runiques|Guerres runiques]]. [[ionia|Ionia]] cherche l'équilibre avec le [[royaume-spirituel|royaume spirituel]], tandis que [[piltover|Piltover]] canalise la magie par la technologie [[hextech|Hextech]].",
      sources: [[`${U}/region/noxus/`, 'Univers : Noxus'], [`${U}/region/demacia/`, 'Univers : Demacia'], [`${U}/region/ionia/`, 'Univers : Ionia']]
    },
    {
      id: 'runes', titre: 'Les Runes telluriques',
      deb: "Les Runes telluriques sont des morceaux de magie pure qui ont servi à créer le monde. Des guerres terribles ont éclaté pour les posséder.",
      adv: "Les [[runes-telluriques|Runes telluriques]] sont des fragments de magie brute qui auraient servi à façonner le monde. L'archimage Ryze consacre sa vie à les rassembler avant qu'elles ne tombent entre de mauvaises mains. Les [[guerres-runiques|Guerres runiques]], dont le souvenir a façonné Demacia et dont {{Kled}} est un vétéran, en portent le nom.",
      sources: [[`${U}/champion/ryze/`, 'Univers : Ryze'], [`${U}/region/demacia/`, 'Univers : Demacia']]
    },
    {
      id: 'dieux', titre: 'Dieux, demi-dieux et êtres célestes',
      deb: "Runeterra a beaucoup de « dieux » : à Freljord, des demi-dieux comme Ornn ou Volibear ont façonné la terre. Ailleurs, des humains reçoivent des pouvoirs divins venus des étoiles ou du soleil.",
      adv: "Le mot « dieu » recouvre des réalités très différentes. À [[freljord]], des [[demi-dieu|demi-dieux]] comme {{Ornn}}, {{Volibear}} ou {{Anivia}} auraient façonné la terre avant les mortels, et leur puissance dépend en partie de la ferveur de leurs fidèles. Au sommet du [[mount-targon|Mont Targon]], de rares élus reviennent imprégnés d'une [[manifestations|Manifestation]], un pouvoir surhumain venu d'ailleurs. À [[shurima]], les [[transfigures|Transfigurés]], dieux-guerriers, ont forgé l'empire ; certains sont devenus les [[darkin|Darkin]], et l'échec d'une [[ascension|Ascension]] a ruiné la capitale.",
      sources: [[`${U}/region/mount-targon/`, 'Univers : Targon'], [`${U}/region/shurima/`, 'Univers : Shurima'], [`${U}/champion/ornn/`, 'Univers : Ornn']]
    },
    {
      id: 'neant', titre: 'Le Néant',
      deb: "Le Néant est une force qui veut tout détruire. Ses maîtres, les Veilleurs, attendent la fin du monde. À Freljord, Lissandra les a enfermés sous la glace il y a des milliers d'années.",
      adv: "Le [[neant|Néant]] est une manifestation de la non-existence, animée d'une faim sans fin, au service des mystérieux [[veilleurs|Veilleurs]]. Il a fait irruption plusieurs fois : à [[shurima]], par la faute des Icathiens selon la biographie d'Aatrox, et au nord, où {{Lissandra}} emmura les Veilleurs sous la [[glace-pure]] en sacrifiant ses sœurs. Aujourd'hui, cette glace fond.",
      sources: [[`${U}/region/void/`, 'Univers : le Néant'], [`${U}/champion/lissandra/`, 'Univers : Lissandra'], [`${U}/champion/aatrox/`, 'Univers : Aatrox']]
    },
    {
      id: 'ruine', titre: 'Les Îles obscures et la Brume noire',
      deb: "Il y a plus de mille ans, une catastrophe magique a transformé les Îles bénies en Îles obscures. Une brume noire y draine la vie et les morts y errent pour toujours.",
      adv: "Il y a plus d'un millénaire, un cataclysme magique déchira la frontière entre le monde physique et le [[royaume-spirituel|royaume spirituel]] sur les Îles bénies, tuant tout ce qui vivait. Depuis, la Brume noire couvre les [[shadow-isles|Îles obscures]] et étend son influence. Ce cataclysme, que beaucoup de joueurs appellent « la Ruine », est détaillé sur la page de la région des [[shadow-isles|Îles obscures]].",
      sources: [[`${U}/region/shadow-isles/`, 'Univers : Îles obscures'], [`${U}/champion/viego/`, 'Univers : Viego']]
    },
    {
      id: 'darkin', titre: 'Transfigurés et Darkin',
      deb: "Les Darkin sont d'anciens dieux-guerriers de Shurima, devenus cruels. Ils ont dominé une partie du monde avant d'être vaincus et, pour beaucoup, enfermés dans leurs armes.",
      adv: "Les [[transfigures|Transfigurés]], dieux-guerriers de [[shurima]], combattirent le Néant puis se retournèrent les uns contre les autres ; les mortels les nommèrent alors [[darkin|Darkin]]. Leur domination brutale ([[hemomancie|magie du sang]] et modelage de la chair) est au cœur des origines de {{Vladimir}}. Selon la biographie d'Aatrox, des Targoniens aidèrent les mortels à les piéger.",
      sources: [[`${U}/champion/aatrox/`, 'Univers : Aatrox'], [`${U}/champion/vladimir/`, 'Univers : Vladimir']]
    }
  ],
  flous: [
    "Les dates de l'histoire de Runeterra sont rarement données de façon précise : les sources parlent de « milliers d'années » ou d'« une époque reculée ». Notre frise donne donc un ordre, pas des dates exactes.",
    "La série animée Arcane, officielle elle aussi, raconte sa propre version de l'histoire de Piltover et Zaun, qui ne correspond pas toujours aux biographies du jeu (Vi et Jinx y sont sœurs, Warwick y est Vander…). Nous la présentons à part, dans une section « Dans la série Arcane » sur les pages des champions concernés.",
    "Les bandes dessinées officielles du site Univers sont résumées sur les pages de leurs héros. Les séries « Gardiens des étoiles » et « K/DA », qui sont des univers alternatifs liés à des skins, ne font pas partie du lore et ne sont pas reprises.",
    "Legends of Runeterra, le jeu de cartes de Riot, se déroule dans le même univers : chaque page champion indique sa carte, sa région dans ce jeu et, quand il est court, son texte d'ambiance. Le classement des cartes suit aussi des règles de jeu, donc une région différente n'est pas forcément une contradiction.",
    "La carte interactive officielle de Runeterra date de plusieurs années. Ses lieux sont décrits sur les pages des régions ; quand une fiche ne correspond plus aux biographies actuelles, nous le signalons.",
    "Beaucoup de récits sont des légendes racontées par des peuples ou des factions qui y ont intérêt (les Gardiens du givre ont réécrit l'histoire de Freljord, la Rose noire celle de Noxus). Nous le signalons à chaque fois."
  ]
};

// Couleurs et position sur la carte stylisée (viewBox 1000 x 620).
export const regions = {
  freljord: {
    nom: 'Freljord', couleur: '#7FC8E8', complete: true, univers: 'freljord',
    accroche: "Terre glacée de tribus guerrières, divisée entre trois reines et hantée par des dieux anciens.",
    histoire: {
      deb: "Il y a des milliers d'années, trois sœurs, Avarosa, Serylda et Lissandra, ont dirigé Freljord. Une guerre contre le Néant a brisé leur alliance et plongé le nord dans un hiver presque éternel. Aujourd'hui, de nombreuses tribus se rallient à Ashe, mais la guerre approche.",
      adv: "Avant les mortels, des [[demi-dieu|demi-dieux]] façonnèrent la terre qu'ils appelaient [[vorrijaard|Vorrijaard]]. Les tribus vénérèrent d'abord ces dieux anciens, puis les [[trois-soeurs|Trois Sœurs]], [[avarosa|Avarosa]], [[serylda|Serylda]] et {{Lissandra}}. Leur alliance se brisa lors de la guerre contre les [[veilleurs|Veilleurs]], que Lissandra emmura sous la glace en sacrifiant ses sœurs ; le nord sombra dans un hiver quasi permanent. Les [[gardiens-du-givre|Gardiens du givre]] réécrivirent ensuite l'histoire. De nos jours, beaucoup de tribus jurent allégeance à {{Ashe}}, reine des [[avarosans|Avarosans]], tandis que la [[griffe-hivernale|Griffe hivernale]] de {{Sejuani}} ravage les terres voisines et que les dieux anciens retrouvent des fidèles."
    },
    culture: {
      deb: "Les Freljordiens sont des guerriers fiers et très indépendants. Ils vivent en tribus, survivent au froid et se méfient des étrangers.",
      adv: "Fières et farouchement indépendantes, les tribus sont souvent jugées barbares par leurs voisins, qui ignorent leurs traditions. La survie dans un climat hostile façonne tout : duels pour prouver sa valeur, raids entre tribus, adoption des vaincus ou au contraire asservissement (une coutume à laquelle Ashe a renoncé). Les chants et les sagas, comme ceux des nomades [[notais|Notaïs]], transmettent la mémoire collective, malgré la censure des Gardiens du givre."
    },
    gouvernement: {
      deb: "Il n'y a pas de roi unique : chaque tribu a son chef de guerre. Souvent, ce sont des Sublimés, des guerriers qui résistent à la glace ou au feu.",
      adv: "Pas de pouvoir central : chaque tribu suit un ou une chef de guerre, souvent une [[sublimes|Sublimée]], seule capable selon la tradition de gouverner. Les alliances se nouent par la parole, les mariages (un chef peut prendre des [[lie-par-le-sang|Liés-par-le-sang]]) et la force. Trois pouvoirs dominent aujourd'hui : la coalition d'Ashe, la horde de Sejuani et la citadelle des Gardiens du givre de Lissandra."
    },
    croyances: {
      deb: "Certains vénèrent les Trois Sœurs, d'autres les vieux dieux comme Ornn, Volibear ou Anivia. Les Gardiens des esprits communiquent avec les esprits de la nature.",
      adv: "Deux traditions s'opposent : le culte des Trois Sœurs, entretenu par les Gardiens du givre, et celui des dieux anciens ({{Anivia}}, {{Ornn}}, {{Volibear}}…), qui reprend de la vigueur. Les [[gardiens-des-esprits|Gardiens des esprits]] vivent aux côtés des esprits de la nature. Les deux camps ont des récits contradictoires sur le passé, chacun accusant l'autre."
    },
    magie: {
      deb: "La magie la plus connue est la glace pure, une glace qui ne fond jamais. Les Sublimés peuvent la toucher sans danger, alors qu'elle tue presque toujours les autres.",
      adv: "La [[glace-pure]], qui ne fond jamais et amplifie la magie, est le grand don attribué à {{Anivia}} : un éclat suffit à rendre une arme redoutable, et elle est mortelle pour la plupart des gens. Les [[sublimes|Sublimés]] la supportent. Sous la citadelle de Lissandra, la [[glace-noire|glace noire]], corrompue par les Veilleurs, est son reflet inquiétant."
    },
    lieux: [
      { lex: 'citadelle-givre', desc: "Forteresse cachée des Gardiens du givre ; Lissandra y garde ce qu'elle a enfoui sous la glace." },
      { lex: 'rakelstake', desc: "Site sacré où les tribus se rassemblent pour écouter Ashe." },
      { lex: 'atre-foyer', desc: "Village des Feux de l'Âtre au pied de la forge d'Ornn, détruit par le combat d'Ornn et Volibear." },
      { lex: 'lokfar', desc: "Péninsule parmi les plus hostiles de Freljord, patrie d'Olaf." },
      { lex: 'pic-hivernal', desc: "Montagne où campe la Griffe hivernale face aux légions de Darius." },
      { lex: 'monts-dos-de-wyrm', desc: "Montagnes nées, selon la légende, du corps du serpent-magma Rhond tué par Volibear." },
      { lex: 'aamu', desc: "Village retiré de la tribu vastaya des Bryni, où est née Aurora." }
    ],
    factions: ['avarosans', 'griffe-hivernale', 'gardiens-du-givre', 'gardiens-des-esprits', 'demi-dieux'],
    relations: [
      { region: 'noxus', deb: "Noxus a essayé de conquérir Freljord, sans succès : la campagne de Darius s'est enlisée.", adv: "Les tribus repoussent les Noxiens venus du sud et de l'est ; la campagne de {{Darius}} sous Darkwill s'est conclue par une « impasse glaciale » face à la Griffe hivernale, qui pille en retour les navires et les terres noxiennes." },
      { region: 'demacia', deb: "La Griffe hivernale attaque les frontières de Demacia, au sud.", adv: "Les maraudeurs de Sejuani tourmentent les frontières de [[demacia]] ; dans les cols qui séparent les deux régions, marchands et montagnards échangent malgré tout." },
      { region: 'void', deb: "Le Néant est enfermé sous la glace de Freljord. Mais cette glace commence à fondre.", adv: "Freljord est la prison des [[veilleurs|Veilleurs]] du [[neant|Néant]]. La fonte de la glace annoncée par Lissandra et par la nouvelle « L'Œil qui gît dans l'Abîme » fait peser une menace sur tout Runeterra." }
    ],
    flous: [
      "L'histoire ancienne de Freljord existe en deux versions : celle des Gardiens du givre (Lissandra sauve le monde) et celle que révèle sa biographie (elle a trahi ses sœurs). Les deux sont officielles et coexistent volontairement.",
      "Les noms et les identités des dieux anciens varient selon les tribus (Volibear est aussi Valhir, par exemple)."
    ],
    sources: [[`${U}/region/freljord/`, 'Univers : Freljord']],
    carte: { x: 380, y: 95 }
  },
  noxus: {
    nom: 'Noxus', couleur: '#C8323C', complete: true, univers: 'noxus',
    accroche: "Empire conquérant où chacun peut s'élever par la force, mais rongé de l'intérieur par de vieux secrets.",
    histoire: {
      deb: "Noxus est né quand des tribus barbares, les Noxiis, se sont installées dans une ancienne cité. Avant eux, un tyran mort-vivant, Mordekaiser, y régnait. Aujourd'hui, Noxus est un empire qui conquiert ses voisins, dirigé par un conseil de trois chefs.",
      adv: "La cité qui est le cœur de l'empire existait avant Noxus : {{Mordekaiser}} y avait élevé le [[bastion-immortel|Bastion immortel]]. Vaincu par une alliance de tribus [[noxii|noxii]] aidée d'une trahison, il laissa la place à ces tribus, qui s'installèrent dans la cité. Menacés de toutes parts, les Noxiens allèrent au-devant de leurs ennemis et repoussèrent sans cesse leurs frontières. Sous [[darkwill|Boram Darkwill]], guidé en secret par la [[rose-noire|Rose noire]], l'empire s'épuisa en guerres, jusqu'à l'échec en [[ionia|Ionia]]. {{Swain}} le renversa et fonda la [[trifarix|Trifarix]]."
    },
    culture: {
      deb: "À Noxus, ce qui compte, c'est la force, sous toutes ses formes. N'importe qui peut devenir puissant, peu importe d'où il vient, s'il en a les capacités.",
      adv: "Vu de l'extérieur, Noxus est brutal et expansionniste. De l'intérieur, c'est une société ouverte où chacun peut s'élever, quels que soient sa naissance, son origine ou sa fortune, s'il prouve sa force, qui peut être militaire, politique ou magique. Les peuples conquis peuvent devenir citoyens, comme {{Darius}} et {{Draven}} de [[basilich|Basilich]] ou les réfugiés de [[belzhun|Bel'zhun]]. L'[[arene-ordalie|arène de l'Ordalie]] punit les criminels et règle les disputes nobles."
    },
    gouvernement: {
      deb: "Noxus est dirigé par la Trifarix, un conseil de trois personnes : Swain (la vision), Darius (la puissance) et une troisième personne (la ruse).",
      adv: "Après le [[coup-swain|coup d'État]] de Swain, la [[trifarix|Trifarix]] réunit trois chefs incarnant les principes de la force : la vision (Swain), la puissance (Darius) et la ruse. L'armée s'organise en régiments, dont l'élite est la [[legion-trifarian|Légion Trifarian]], sous le [[haut-commandement|Haut commandement]]. Les maisons nobles gardent une grande influence, malgré l'idéal méritocratique et les lois de la proclamation de la Trifarix, qui ont frappé leurs privilèges."
    },
    croyances: {
      deb: "Les Noxiens croient d'abord en la force et en l'empire. Mais d'anciens secrets dorment sous le Bastion immortel.",
      adv: "La religion compte peu dans les biographies noxiennes : la loyauté va à l'empire. Le passé, lui, est hanté : le Bastion immortel renferme des savoirs interdits sur la mort, le [[hall-ossements|Hall des Ossements]] était la promesse de Sahn-Uzal, et une entité ancienne y dévorait les secrets des mourants avant que Swain ne la maîtrise."
    },
    magie: {
      deb: "Noxus recherche les mages et les entraîne pour l'empire. La Rose noire pratique en secret une magie du sang appelée hémomancie.",
      adv: "Les talents magiques sont très recherchés et affinés au service de l'empire. L'[[hemomancie|hémomancie]], héritée des [[darkin|Darkin]] par {{Vladimir}}, s'est répandue dans l'armée et l'aristocratie. La Rose noire a aussi créé des armes vivantes ({{Briar}}) et une académie secrète qui arrachait leur magie aux enfants ({{Rell}})."
    },
    lieux: [
      { lex: 'bastion-immortel', desc: "La forteresse de Mordekaiser, cœur de la capitale et de ses secrets." },
      { lex: 'arene-ordalie', desc: "Les arènes où combattent les arénaires, dont Draven est la star." },
      { lex: 'basilich', desc: "Ville portuaire conquise, où ont grandi Darius et Draven." },
      { lex: 'hvardis', desc: "Cité frontalière où Sion tua le roi Jarvan Ier, puis qu'il rasa." },
      { lex: 'rokrund', desc: "Foyer ancestral des Medarda, au bord de la mer." },
      { lex: 'belzhun', desc: "Port sous domination noxienne où Samira et sa famille se sont réfugiées." },
      { lex: 'trevale', desc: "Collines où Riven a grandi dans une ferme de l'empire." },
      { lex: 'dalamor', desc: "Plaine où Darius s'est fait un nom ; Drugne en était un bastion." }
    ],
    factions: ['trifarix', 'legion-trifarian', 'rose-noire', 'maison-du-couteau', 'maison-medarda'],
    relations: [
      { region: 'ionia', deb: "Noxus a envahi Ionia, puis a dû se retirer après des années de guerre.", adv: "L'[[invasion-ionia|invasion d'Ionia]] voulue par Darkwill a ravagé les Terres premières pendant des années avant l'échec et le retrait. Swain y fut vaincu au Placidium, Riven y déserta." },
      { region: 'demacia', deb: "Noxus et Demacia sont de vieux ennemis.", adv: "Demacia a déjà repoussé les régiments noxiens jusqu'à [[hvardis|Hvardis]], où {{Sion}} tua le roi [[jarvan-ier|Jarvan Ier]]. Les agents de Du Couteau, comme {{Talon}}, opéraient jusqu'au cœur de Demacia." },
      { region: 'shurima', deb: "Noxus contrôle une partie des côtes de Shurima.", adv: "Noxus tient des cités côtières de [[shurima]] comme [[urzeris|Urzeris]] et [[belzhun|Bel'zhun]], où Swain fit élever des [[noxtoraa|noxtoraa]]. La Rose noire y cherche la puissance des anciens dieux, comme l'a fait {{Cassiopeia}}." },
      { region: 'freljord', deb: "Noxus a essayé de soumettre Freljord, sans y parvenir.", adv: "La campagne de {{Darius}} contre les tribus barbares du nord s'est enlisée face à la Griffe hivernale." },
      { region: 'piltover', deb: "La famille Medarda s'intéresse à Piltover et à son Hextech.", adv: "{{Ambessa}} a envoyé sa fille {{Mel}} à [[piltover|Piltover]] et s'est intéressée à l'[[hextech|Hextech]] ; Mel en revient aujourd'hui." }
    ],
    flous: [
      "Le troisième membre de la Trifarix, celui de la ruse, n'est pas nommé dans les sources utilisées.",
      "L'histoire officielle de Noxus a été en partie effacée par la Rose noire : les origines de la cabale et du Bastion sont racontées comme des légendes."
    ],
    sources: [[`${U}/region/noxus/`, 'Univers : Noxus']],
    carte: { x: 560, y: 215 }
  },
  demacia: { nom: 'Demacia', couleur: '#E8DCAE', complete: false, univers: 'demacia', accroche: "Royaume fier de ses lois et de son honneur, bâti comme un refuge contre la magie.", carte: { x: 200, y: 245 } },
  piltover: { nom: 'Piltover', couleur: '#D9A441', complete: false, univers: 'piltover', accroche: "Cité du progrès et du commerce, berceau de la technologie Hextech.", carte: { x: 458, y: 282 } },
  zaun: { nom: 'Zaun', couleur: '#5FBF4A', complete: false, univers: 'zaun', accroche: "La ville d'en bas, industrielle et polluée, reflet sombre de Piltover.", carte: { x: 450, y: 330 } },
  ionia: { nom: 'Ionia', couleur: '#E59AC0', complete: false, univers: 'ionia', accroche: "Archipel en quête d'équilibre, encore marqué par l'invasion noxienne.", carte: { x: 845, y: 200 } },
  shurima: { nom: 'Shurima', couleur: '#E0B24A', complete: false, univers: 'shurima', accroche: "Empire déchu du désert, dont l'empereur Azir serait de retour.", carte: { x: 480, y: 480 } },
  'mount-targon': { nom: 'Targon', couleur: '#7476DC', complete: false, univers: 'mount-targon', accroche: "La plus haute montagne du monde, où des élus reçoivent des pouvoirs venus d'ailleurs.", carte: { x: 235, y: 470 } },
  ixtal: { nom: 'Ixtal', couleur: '#35A57A', complete: false, univers: 'ixtal', accroche: "Nation de mages élémentaires retranchée dans la jungle depuis des millénaires.", carte: { x: 390, y: 597 } },
  void: { nom: 'Le Néant', couleur: '#9B59C6', complete: false, univers: 'void', accroche: "La non-existence affamée, au service des Veilleurs.", carte: { x: 705, y: 515 } },
  bilgewater: { nom: 'Bilgewater', couleur: '#2E98B4', complete: false, univers: 'bilgewater', accroche: "Port de pirates et de contrebandiers dans les Îles de la Flamme bleue.", carte: { x: 857, y: 415 } },
  'shadow-isles': { nom: 'Îles obscures', couleur: '#3CCFA4', complete: false, univers: 'shadow-isles', accroche: "Les anciennes Îles bénies, maudites par la Brume noire.", carte: { x: 945, y: 522 } },
  'bandle-city': { nom: 'Bandle', couleur: '#F2923A', complete: false, univers: 'bandle-city', accroche: "Le foyer magique des yordles, hors du temps et difficile à trouver.", carte: { x: 90, y: 560 } },
  unaffiliated: { nom: 'Sans région fixe', couleur: '#9AA4AE', complete: false, univers: null, accroche: "Champions voyageurs, exilés ou venus d'ailleurs." }
};

// Chronologie : un ordre relatif, pas des dates exactes (les sources en donnent rarement).
export const epoques = [
  { id: 'origines', nom: 'Les temps anciens', desc: "Avant les grands empires mortels." },
  { id: 'empires', nom: "L'âge des empires et des Darkin", desc: "Shurima, les Darkin, les grandes guerres de magie." },
  { id: 'fondation', nom: 'La naissance des nations', desc: "Noxus sur les ruines du Revenant de fer, puis Demacia après les Guerres runiques." },
  { id: 'recent', nom: 'Le siècle dernier', desc: "Les événements qui ont façonné les champions." },
  { id: 'present', nom: "Aujourd'hui", desc: "La situation actuelle." }
];

export const evenements = [
  { id: 'faconnage-freljord', epoque: 'origines', quand: 'Avant les mortels', titre: 'Les demi-dieux façonnent Freljord', regions: ['freljord'], champions: ['Volibear', 'Ornn', 'Anivia'],
    deb: "Selon les légendes, des demi-dieux comme Volibear et Ornn façonnent la terre du nord. La naissance d'Anivia apporte la neige.",
    adv: "Volibear et sa famille façonnent [[vorrijaard|Vorrijaard]] : les Cinq fjords, les [[monts-dos-de-wyrm|Monts Dos-de-Wyrm]]. Les Notaïs racontent que l'éclosion d'{{Anivia}} fit tomber la première neige. Ce sont des légendes de tribus." },
  { id: 'chute-veilleurs', epoque: 'origines', quand: "Il y a des milliers d'années", titre: 'Les Trois Sœurs et la chute des Veilleurs', regions: ['freljord', 'void'], champions: ['Lissandra', 'Volibear', 'Anivia'],
    deb: "Les trois sœurs Avarosa, Serylda et Lissandra unissent Freljord. Lissandra s'allie en secret aux Veilleurs du Néant, puis les enferme sous la glace en sacrifiant ses sœurs. Le nord plonge dans l'hiver.",
    adv: "Les [[trois-soeurs|Trois Sœurs]] prennent le pouvoir ; les demi-dieux se divisent à leur sujet et Volibear aveugle l'une d'elles. {{Lissandra}} conclut un pacte secret avec les [[veilleurs|Veilleurs]] : les [[sublimes|Sublimés]] en naissent. Quand le Néant surgit au nord, elle emmure les Veilleurs sous la [[glace-pure]] en sacrifiant ses sœurs. La version officielle des Gardiens du givre fait d'elle la seule sauveuse." },
  { id: 'feux-atre', epoque: 'origines', quand: 'Date inconnue', titre: "La destruction de l'Âtre-Foyer", regions: ['freljord'], champions: ['Ornn', 'Volibear'],
    deb: "Ornn refuse d'aider son frère Volibear. Leur combat détruit le village des Feux de l'Âtre.",
    adv: "Ornn refuse de forger des armes pour les [[ursides|Ursidés]] de Volibear ; leur affrontement réduit l'[[atre-foyer|Âtre-Foyer]] en caldeira et anéantit les [[feux-de-latre|Feux de l'Âtre]]. L'ordre exact avec la chute des Veilleurs n'est pas précisé." },
  { id: 'guerre-darkin', epoque: 'empires', quand: "Il y a des milliers d'années", titre: 'La guerre des Darkin', regions: ['shurima'], champions: ['Vladimir', 'Aatrox', 'Zaahen'],
    deb: "D'anciens dieux-guerriers de Shurima, les Darkin, dominent et ravagent le monde. Le jeune prince Vladimir, otage d'un Darkin, apprend la magie du sang.",
    adv: "Les [[transfigures|Transfigurés]] déchus, devenus [[darkin|Darkin]], ravagent [[valoran|Valoran]]. {{Vladimir}}, prince livré en otage, apprend l'[[hemomancie|hémomancie]] puis tue son propre maître en absorbant sa puissance. {{Zaahen}} traque ses frères déchus ; {{Aatrox}} finit enfermé dans son épée." },
  { id: 'regne-mordekaiser', epoque: 'fondation', quand: 'Il y a plus d\'un millénaire', titre: 'Le règne du Revenant de fer', regions: ['noxus'], champions: ['Mordekaiser', 'Leblanc', 'Vladimir', 'Veigar'],
    deb: "Revenu d'entre les morts dans une armure de fer, Mordekaiser bâtit un empire de terreur autour du Bastion immortel. LeBlanc et Vladimir scellent leur pacte : c'est le début de la Rose noire.",
    adv: "Ressuscité par des sorciers, {{Mordekaiser}} forge [[vesper|Vesper]] et élève le [[bastion-immortel|Bastion immortel]]. À la même époque, {{Leblanc}} rejoint {{Vladimir}} et leur pacte donne naissance à ce qui deviendra la [[rose-noire|Rose noire]]. Le seigneur de guerre retient aussi le yordle {{Veigar}} pour se servir de sa magie." },
  { id: 'chute-mordekaiser', epoque: 'fondation', quand: 'Il y a plus d\'un millénaire', titre: 'La chute de Mordekaiser et la fondation de Noxus', regions: ['noxus'], champions: ['Mordekaiser', 'Leblanc'],
    deb: "Les tribus noxii, aidées par une trahison, chassent Mordekaiser. Elles s'installent dans sa cité : Noxus est née.",
    adv: "Une alliance de tribus [[noxii|noxii]], aidée par la trahison d'un proche du Revenant (la « sorcière pâle » selon la légende de la Rose noire), sépare son âme de son armure. Les tribus bâtissent leur empire autour du Bastion ; la sorcière leur fait oublier ses secrets." },
  { id: 'guerres-runiques', epoque: 'fondation', quand: 'Après la fondation de Noxus', titre: 'Les Guerres runiques', regions: ['demacia', 'noxus', 'mount-targon'], champions: ['Kled', 'Kayle', 'Morgana', 'Ryze', 'Evelynn', 'Nocturne'],
    deb: "De terribles guerres de magie ravagent le monde. Après elles, Demacia se construit comme un refuge contre la magie.",
    adv: "Le « cauchemar » des [[guerres-runiques|Guerres runiques]] pousse à fonder la Grande cité de [[demacia]]. {{Kled}} s'installe chez les Noxiis à leur suite. Pendant ces guerres, les parents de {{Kayle}} et {{Morgana}} gravissent Targon pour sauver leur tribu. {{Ryze}}, témoin du premier cataclysme, tue son maître corrompu ; la souffrance du monde donne naissance à {{Evelynn}} et à {{Nocturne}}." },
  { id: 'bataille-drugne', epoque: 'fondation', quand: 'Date inconnue', titre: 'La bataille de Drugne', regions: ['noxus'], champions: ['Kled'],
    deb: "Kled charge seul une horde barbare et redonne courage à un régiment noxien en déroute.",
    adv: "La plus ancienne histoire connue de {{Kled}} : à [[drugne|Drugne]], sa charge permet de tenir jusqu'aux renforts du Bastion. Drugne devient pour des siècles un bastion des campagnes vers [[dalamor|Dalamor]]." },
  { id: 'bataille-hvardis', epoque: 'recent', quand: "Il y a plus d'un siècle", titre: 'Sion et Jarvan Ier à Hvardis', regions: ['noxus', 'demacia'], champions: ['Sion'],
    deb: "Le seigneur de guerre Sion meurt en tuant le roi de Demacia, Jarvan Ier.",
    adv: "Demacia repousse Noxus jusqu'à [[hvardis|Hvardis]]. {{Sion}} charge, abandonné par la garnison, et étrangle [[jarvan-ier|Jarvan Ier]] en mourant." },
  { id: 'reveil-sion', epoque: 'recent', quand: 'Un demi-siècle plus tard', titre: 'Darkwill et le réveil de Sion', regions: ['noxus'], champions: ['Sion', 'Leblanc'],
    deb: "L'empereur Darkwill, aidé par la Rose noire, ramène Sion à la vie. Incontrôlable, Sion est de nouveau enfermé.",
    adv: "[[darkwill|Boram Darkwill]], allié de la Rose noire, fait ranimer Sion pour restaurer la gloire de l'empire ; trop incontrôlable, il est enchaîné sous sa statue au Bastion." },
  { id: 'invasion-ionia', epoque: 'recent', quand: 'Il y a une douzaine d\'années (selon Univers)', titre: "L'invasion d'Ionia", regions: ['noxus', 'ionia'], champions: ['Riven', 'Swain', 'Draven', 'Katarina'],
    deb: "Noxus envahit Ionia. La guerre dure des années et se termine par la défaite de Noxus. Riven déserte, Swain est gravement blessé.",
    adv: "Darkwill lance l'[[invasion-ionia|invasion des Terres premières]]. À Navori, l'arme chimique d'Emystan pousse {{Riven}} à déserter ; au [[placidium|Placidium]], {{Swain}} est écrasé. Noxus finit par se retirer." },
  { id: 'coup-swain', epoque: 'recent', quand: 'Après la guerre d\'Ionia', titre: "Le coup d'État de Swain", regions: ['noxus'], champions: ['Swain', 'Draven', 'Darius', 'Briar', 'Leblanc'],
    deb: "Swain renverse Darkwill en une nuit, avec l'aide de Draven. Darius accepte le nouveau pouvoir. La Trifarix est créée.",
    adv: "Maître du démon du Bastion, {{Swain}} prend Noxus en une nuit ; {{Draven}} y joue un rôle essentiel, {{Briar}} est lancée contre lui. {{Darius}} accepte le coup et rejoint la [[trifarix|Trifarix]], dont la proclamation met fin aux guerres de Darkwill." },
  { id: 'coalition-ashe', epoque: 'present', quand: "Aujourd'hui", titre: "La coalition d'Ashe face à la Griffe hivernale", regions: ['freljord'], champions: ['Ashe', 'Sejuani', 'Tryndamere', 'Udyr', 'Olaf'],
    deb: "Ashe réunit de nombreuses tribus. Sejuani veut la détruire, aidée d'Udyr et d'Olaf. Lissandra les surveille toutes les deux.",
    adv: "{{Ashe}} mène la plus grande coalition depuis des générations ; la [[griffe-hivernale|Griffe hivernale]] de {{Sejuani}}, rejointe par {{Udyr}} et des Gardiens des esprits, veut l'anéantir. {{Lissandra}} attise leur rivalité." },
  { id: 'fonte-glace', epoque: 'present', quand: "Aujourd'hui", titre: 'La glace commence à fondre', regions: ['freljord', 'void'], champions: ['Lissandra', 'Nunu', 'Anivia'],
    deb: "La glace qui retient les Veilleurs fond. Anivia serait revenue, signe d'une grande menace.",
    adv: "La [[glace-noire|glace noire]] fond, « l'un des Neuf » aurait émergé selon « L'Œil qui gît dans l'Abîme », et la rumeur du retour d'{{Anivia}} se répand. Les dieux anciens retrouvent des fidèles." },
  { id: 'retour-mel', epoque: 'present', quand: "Aujourd'hui", titre: 'Mel rentre à Noxus', regions: ['noxus', 'piltover'], champions: ['Mel', 'Ambessa', 'Leblanc'],
    deb: "Après la mort de sa mère Ambessa, Mel quitte Piltover et rentre à Noxus.",
    adv: "Après la mort d'{{Ambessa}}, {{Mel}} rentre à Noxus, décidée à percer les secrets de sa mère et de la Rose noire." }
];
