// Shurima : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'shurima', complete: true,
  histoire: {
    deb: "Il y a des milliers d'années, Shurima était un immense empire du désert, dirigé par des dieux-guerriers. Le dernier empereur, Azir, a été trahi pendant un rituel, et la capitale a été détruite. Aujourd'hui, Azir est revenu.",
    adv: "Forgé par l'Ost des [[transfigures|Transfigurés]], l'empire unit les peuples du sud et écrasa les révoltes, dont celle d'[[icathia|Icathia]], qui déchaîna le [[neant|Néant]]. L'[[ascension|Ascension]] ratée d'{{Azir}}, trahi par {{Xerath}}, anéantit la capitale. Les Transfigurés survivants devinrent les [[darkin|Darkin]] et ravagèrent le monde. Des millénaires plus tard, la Tombe des empereurs a été ouverte, Azir a ressuscité et sa capitale est sortie des sables."
  },
  culture: {
    deb: "Aujourd'hui, la plupart des Shurimiens sont des nomades. Ils survivent dans le désert, fouillent les ruines ou deviennent mercenaires.",
    adv: "Tribus nomades (comme celle de tisseurs de {{Taliyah}}), petits postes autour des oasis, pilleurs de catacombes et mercenaires comme {{Sivir}} : la page de la région décrit un peuple qui lutte pour survivre. Les légendes s'échangent au coin du feu, de {{Amumu}} à {{Rammus}}. Au sud, la République libre de [[nazumah|Nazumah]] s'est bâtie loin des Transfigurés."
  },
  gouvernement: {
    deb: "Il n'y a plus d'empire unifié. Des seigneurs de guerre, des tribus et des cités se partagent le désert. Azir veut rassembler les tribus.",
    adv: "Seigneurs de guerre (comme à [[marwi|Marwi]]), tribus, cités-États et ports sous domination noxienne comme [[belzhun|Bel'zhun]] coexistent. Depuis son retour, Azir rassemble des tribus autrefois rivales ; certains, comme Taliyah, craignent qu'il ne veuille les asservir de nouveau."
  },
  croyances: {
    deb: "Les anciens Shurimiens vénéraient le soleil. Les tribus ont aussi leurs propres protecteurs, comme la Grande Tisseuse.",
    adv: "La puissance de l'empire venait du soleil, concentré par le [[disque-solaire|Disque solaire]] ; des prêtres du soleil choisissaient qui était digne de l'Ascension. Les tribus honorent leurs propres figures, comme la [[grande-tisseuse|Grande Tisseuse]], et certaines sectes vénèrent Rammus."
  },
  magie: {
    deb: "Le rituel de l'Ascension transformait des mortels en dieux-guerriers grâce au soleil. La magie de Shurima est aussi enfermée dans des armes et des tombeaux.",
    adv: "L'Ascension faisait d'un mortel un Transfiguré ; ratée, elle pouvait créer des monstres comme le [[baccai|Baccai]]. Les Darkin furent enfermés dans leurs armes. Les tombeaux regorgent d'objets puissants, comme le [[chalicar|Chalicar]] de Sivir ou l'arme de {{Akshan}}."
  },
  lieux: [
    { lex: 'disque-solaire', desc: "Disque d'or au sommet du temple de la capitale, source de l'Ascension, de nouveau dressé." },
    { lex: 'tombe-empereurs', desc: "Mausolée scellé où Renekton et Xerath furent enfermés des millénaires." },
    { lex: 'oasis-aube', desc: "Oasis sacrée de la capitale, où Azir soigna Sivir." },
    { lex: 'vekaura', desc: "Ville où Taliyah, Sivir et Nasus affrontèrent Xerath." },
    { lex: 'nashramae', desc: "Grande cité conquise par Shurima, où Renekton rasa la bibliothèque." },
    { lex: 'nazumah', desc: "République libre du sud, patrie de K'Santé." },
    { lex: 'marwi', desc: "Ville tenue par des seigneurs de guerre, où a grandi Akshan." },
    { lex: 'icathia', desc: "Nation rebelle qui appela le Néant, aujourd'hui confins corrompus." }
  ],
  factions: ['transfigures', 'darkin', 'sentinelles-lumiere', 'nazumah'],
  relations: [
    { region: 'noxus', deb: "Noxus occupe une partie de la côte nord de Shurima et pille ses trésors.", adv: "Les expéditions noxiennes ont conduit {{Cassiopeia}} jusqu'à la tombe qui libéra Xerath et Renekton. Noxus tient des ports comme [[belzhun|Bel'zhun]] et a voulu faire de {{Taliyah}} une arme. {{Rammus}} aurait fait fuir une armée noxienne." },
    { region: 'void', deb: "Il y a très longtemps, la révolte d'Icathia a fait entrer le Néant dans le monde. Shurima l'a repoussé, au prix de ses dieux-guerriers.", adv: "La guerre contre le Néant brisa les Transfigurés, selon « La légende des Darkin ». Ses traces restent : confins d'Icathia, tunnels de Xer'Sai que {{Kaisa}} et Taliyah ont traversés." },
    { region: 'ionia', deb: "Taliyah a été formée par Yasuo en Ionia. Le Darkin Varus y était enterré.", adv: "{{Yasuo}} a formé Taliyah. {{Varus}}, Transfiguré devenu Darkin, avait combattu à Icathia avant d'être enterré en Ionia." },
    { region: 'piltover', deb: "Beaucoup de cristaux Hextech viennent de Shurima.", adv: "Les cristaux des [[brackerns|Brackerns]] et ceux des tombeaux alimentent l'Hextech de Piltover ; {{Ezreal}} a trouvé son gantelet dans le tombeau de [[nezuk|Ne'Zuk]]." },
    { region: 'zaun', deb: "Il y a très longtemps, le port qui deviendrait Zaun faisait partie de l'empire.", adv: "[[oshra-vazaun|Oshra Va'Zaun]] fut intégrée à l'empire ; selon sa biographie, le nom de {{Janna}} viendrait du shurimien." }
  ],
  flous: [
    "Les biographies d'Azir, Nasus, Renekton et Xerath racontent la chute de la capitale avec des détails différents ; elles s'accordent sur l'essentiel.",
    "« La légende des Darkin » dit que des mages enfermèrent les Darkin dans leurs armes ; « Le Crépuscule des dieux » montre une mortelle, Myisha, piéger les Transfigurés. Les deux récits ne se contredisent pas forcément, mais ne disent pas la même chose.",
    "Les intentions d'Azir envers les tribus ne sont connues que par des rumeurs."
  ],
  sources: [[`${U}/region/shurima/`, 'Univers : Shurima']]
};

export const factions = {
  transfigures: {
    nom: "L'Ost des Transfigurés", region: 'shurima',
    qui: {
      deb: "Les dieux-guerriers de l'ancienne Shurima, créés par le rituel de l'Ascension. Nasus, Renekton, Azir et Xerath en font partie.",
      adv: "Mortels transformés par l'[[ascension|Ascension]], ils menèrent les armées de l'empire. Selon la biographie de Renekton, l'Ost n'existe plus : beaucoup sont devenus [[darkin|Darkin]], et les survivants de la Shurima d'Azir sont divisés."
    },
    buts: {
      deb: "Autrefois, défendre l'empire. Aujourd'hui, chacun suit sa voie : Azir veut reconstruire Shurima, Xerath veut la dominer.",
      adv: "{{Azir}} veut rendre sa gloire à l'empire, {{Nasus}} veut l'aider, {{Renekton}} traque son frère et {{Xerath}} veut un monde à son image."
    },
    membres: ['Azir', 'Nasus', 'Renekton', 'Xerath'],
    membresAssocies: [],
    notes: { Azir: 'empereur', Nasus: 'gardien du savoir', Renekton: 'ancien Gardien de Shurima', Xerath: 'usurpateur' },
    pnj: ['setaka'],
    relations: [
      { faction: 'darkin', texte: "Les Darkin sont des Transfigurés déchus." },
      { faction: 'nazumah', texte: "Nazumah a été fondée par des peuples qui fuyaient la tyrannie des Transfigurés." }
    ]
  },
  darkin: {
    nom: 'Les Darkin', region: 'shurima',
    qui: {
      deb: "D'anciens dieux-guerriers devenus des tyrans, puis enfermés dans leurs armes.",
      adv: "Transfigurés déchus après la chute de Shurima ; leur nom signifierait « les Déchus ». Enfermés dans leurs armes, ils cherchent des hôtes. {{Naafiri}} vit dans une meute ; {{Aatrox}} possède ceux qui saisissent son épée ; {{Zaahen}} a combattu ses frères déchus ; {{Varus}} et le [[rhaast|Rhaast]] de {{Kayn}} sont aussi des Darkin."
    },
    buts: {
      deb: "Se libérer et retrouver leur puissance.",
      adv: "Selon « La légende des Darkin », leur pouvoir peut être enfermé mais jamais détruit. Naafiri veut les réunir comme une meute."
    },
    membres: ['Naafiri', 'Aatrox', 'Zaahen'],
    membresAssocies: ['Varus'],
    notes: { Naafiri: 'la meute', Aatrox: "l'Épée des Darkin", Zaahen: 'traque ses frères déchus', Varus: 'Darkin lié à deux hôtes' },
    pnj: ['myisha', 'rhaast'],
    relations: [
      { faction: 'transfigures', texte: "Ils en sont issus." }
    ]
  },
  'sentinelles-lumiere': {
    nom: 'Les Sentinelles de la lumière', region: 'shurima',
    qui: {
      deb: "Un ordre ancien qui combat la Brume noire venue des Îles obscures. Akshan en fait partie.",
      adv: "Ordre ancien qui lutte contre les Nuits de l'horreur et la Brume noire. {{Akshan}} y a été formé par [[shadya|Shadya]] ; {{Senna}}, formée par [[urias|Urias]], y a entraîné {{Lucian}}, le fils de celui-ci."
    },
    buts: {
      deb: "Protéger le monde contre les morts des Îles obscures.",
      adv: "Empêcher la Ruine. Leurs armes anciennes, enterrées à Shurima, ont été volées par des seigneurs de guerre."
    },
    membres: ['Akshan', 'Lucian', 'Senna'],
    membresAssocies: [],
    notes: { Akshan: 'Sentinelle solitaire', Lucian: 'fils d\'Urias', Senna: 'revenue de la lanterne' },
    pnj: ['shadya'],
    relations: []
  },
  nazumah: {
    nom: 'La République libre de Nazumah', region: 'shurima',
    qui: {
      deb: "Une cité libre du sud de Shurima, fondée par des gens qui fuyaient les dieux-guerriers.",
      adv: "Cité-État fondée il y a cinq siècles par des ancêtres qui avaient résisté aux Transfigurés. Ses érudits tirent armes et machines de bêtes redoutables. {{KSante}} en est la Fierté."
    },
    buts: {
      deb: "Rester libre.",
      adv: "Rester une république libre face aux prédateurs, aux seigneurs de guerre et désormais à Azir et Xerath."
    },
    membres: ['KSante'],
    membresAssocies: [],
    notes: { KSante: 'Fierté de Nazumah' },
    pnj: [],
    relations: [
      { faction: 'transfigures', texte: "Ses fondateurs fuyaient leur tyrannie ; K'Santé est prêt à affronter Azir ou Xerath." }
    ]
  }
};

export const lexique = {
  // Lieux
  'disque-solaire': { terme: 'Disque solaire', cat: 'lieux', def: "Grand disque d'or au sommet du temple de Shurima, qui concentrait la puissance du soleil." },
  'tombe-empereurs': { terme: 'Tombe des empereurs', cat: 'lieux', def: "Mausolée sous la capitale, qui ne s'ouvre qu'au sang impérial ; Renekton et Xerath y furent scellés." },
  'oasis-aube': { terme: "Oasis de l'aube", cat: 'lieux', def: "Oasis sacrée de la capitale de Shurima, aux eaux curatives." },
  vekaura: { terme: 'Vekaura', cat: 'lieux', def: "Ville de Shurima ravagée lors du combat contre Xerath." },
  nashramae: { terme: 'Nashramae', cat: 'lieux', def: "Grande cité de Shurima, autrefois conquise par l'empire." },
  nazumah: { terme: 'Nazumah', variantes: ['République libre de Nazumah'], cat: 'lieux', def: "Cité-État libre du sud de Shurima, patrie de K'Santé." },
  marwi: { terme: 'Marwi', cat: 'lieux', def: "Ville de Shurima orientale dominée par des seigneurs de guerre." },
  // Factions
  'sentinelles-lumiere': { terme: 'Sentinelles de la lumière', variantes: ['Sentinelles'], cat: 'factions', def: "Ordre ancien qui combat la Brume noire des Îles obscures." },
  // Peuples et créatures
  baccai: { terme: 'Baccai', cat: 'peuples', def: "Créature née d'une Ascension ratée." },
  kthaons: { terme: 'Kthaons', cat: 'peuples', def: "Tribu pillarde du désert, qui massacra la famille de Sivir." },
  // Personnages
  setaka: { terme: 'Setaka', cat: 'pnj', def: "Transfigurée à la tête d'un Ost, qui jugea Nasus digne de l'Ascension." },
  myisha: { terme: 'Myisha', cat: 'pnj', def: "Figure qui piégea les Transfigurés déchus ; Naafiri l'appelle une « Manifestation »." },
  shadya: { terme: 'Shadya', cat: 'pnj', def: "Sentinelle de la lumière, mentore d'Akshan, tuée par des seigneurs de guerre." },
  // Magie, croyances, objets
  'grande-tisseuse': { terme: 'Grande Tisseuse', cat: 'magie', def: "Protectrice mythique de la tribu de Taliyah, manifestée par la pleine lune." },
  chalicar: { terme: 'Chalicar', cat: 'objets', def: "Lame cruciforme antique de Sivir, qui ouvrit la tombe des Transfigurés." }
};

export const evenements = [
  { id: 'ascension-freres', avant: 'guerre-darkin', epoque: 'empires', quand: "Il y a des milliers d'années", titre: "L'Ascension de Nasus et Renekton", regions: ['shurima'], champions: ['Nasus', 'Renekton'],
    deb: "Le général Nasus, mourant, est choisi pour devenir un dieu-guerrier. Son frère Renekton le porte jusqu'au soleil sacré : ils sont transformés tous les deux.",
    adv: "Jugé digne de l'[[ascension|Ascension]] par l'Ost de [[setaka|Setaka]], {{Nasus}} est trop faible pour monter jusqu'au [[disque-solaire|Disque solaire]]. {{Renekton}} l'y porte : les deux frères deviennent [[transfigures|Transfigurés]], à tête de chacal et de crocodile." },
  { id: 'guerre-icathia', apres: 'ascension-freres', epoque: 'empires', quand: "Des siècles avant la chute de Shurima", titre: "La guerre d'Icathia", regions: ['shurima', 'void'], champions: ['Nasus', 'Renekton', 'Varus', 'Aatrox', 'Jax', 'Zilean'],
    deb: "La province d'Icathia se révolte contre Shurima et appelle une force terrible, le Néant. Les dieux-guerriers gagnent, mais en sortent brisés.",
    adv: "Les rebelles d'[[icathia|Icathia]] déchaînent le [[neant|Néant]]. Menés par les Transfigurés, dont {{Varus}}, les Shurimiens l'emportent ; mais les horreurs de cette guerre laissent les dieux-guerriers vides et prompts à la colère." },
  { id: 'chute-shurima', apres: 'guerre-icathia', epoque: 'empires', quand: "Il y a environ trois millénaires (selon la biographie de Sivir)", titre: "L'Ascension d'Azir et la chute de Shurima", regions: ['shurima'], champions: ['Azir', 'Xerath', 'Nasus', 'Renekton'],
    deb: "L'empereur Azir veut devenir un dieu. Pendant le rituel, son ami Xerath le trahit : la capitale est détruite. Nasus enferme Renekton et Xerath sous la ville.",
    adv: "{{Azir}} affranchit {{Xerath}} et tous les esclaves au début de son Ascension ; Xerath le tue et prend sa place. La capitale est engloutie et le Disque tombe. {{Renekton}} entraîne Xerath dans la [[tombe-empereurs|Tombe des empereurs]], que {{Nasus}} scelle. L'empire sombre." },
  { id: 'reveil-azir', apres: 'coup-swain', epoque: 'recent', quand: 'Il y a peu', titre: "Le retour d'Azir", regions: ['shurima', 'noxus'], champions: ['Azir', 'Sivir', 'Cassiopeia', 'Xerath', 'Renekton', 'Nasus'],
    deb: "Une Noxienne, Cassiopeia, ouvre l'ancienne tombe avec l'aide de Sivir, qu'elle trahit. Xerath et Renekton sont libérés, et le sang de Sivir ressuscite l'empereur Azir.",
    adv: "Envoyée par sa mère après le [[coup-swain|coup de Swain]], {{Cassiopeia}} poignarde {{Sivir}} et ouvre la tombe avec le [[chalicar|Chalicar]]. Xerath et Renekton s'échappent ; le sang de Sivir ranime {{Azir}}, qui fait ressurgir sa capitale. À [[vekaura|Vekaura]], Nasus et {{Taliyah}} sauvent Sivir de Xerath." },
  { id: 'shurima-aujourdhui', epoque: 'present', quand: "Aujourd'hui", titre: 'Shurima en effervescence', regions: ['shurima'], champions: ['Azir', 'Xerath', 'Renekton', 'Taliyah', 'KSante', 'Naafiri', 'Akshan'],
    deb: "Azir rassemble les tribus, Xerath reprend des forces, Renekton traque son frère. D'autres, comme Taliyah ou K'Santé, se préparent à défendre les leurs.",
    adv: "Des tribus rivales marchent ensemble sous Azir. {{Xerath}} reprend des forces, {{Renekton}} traque Nasus, {{KSante}} veille sur [[nazumah|Nazumah]], {{Naafiri}} veut unir les Darkin et {{Akshan}} traque les assassins de Shadya." }
];
