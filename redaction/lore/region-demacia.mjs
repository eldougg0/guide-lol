// Demacia : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'demacia', complete: true,
  histoire: {
    deb: "Après les Guerres runiques, des réfugiés fuyant la magie ont trouvé une forêt qui la bloquait. Ils y ont fondé Demacia, avec une pierre anti-magie, la pétricite. Le royaume est devenu fort et fier, mais il traverse aujourd'hui une crise : le roi Jarvan III est mort, et des mages se révoltent.",
    adv: "Fuyant les mages après le cauchemar des [[guerres-runiques|Guerres runiques]], des réfugiés découvrirent une [[foret-petrifiee|forêt pétrifiée]] qui neutralisait la magie et y bâtirent ce qui devint la [[grande-cite|Grande cité de Demacia]], grâce à la [[petricite|pétricite]]. Des figures comme [[orlon|Orlon]] et les Protectrices ailées, {{Kayle}} et {{Morgana}}, marquèrent ses débuts. Le royaume a ensuite combattu [[noxus]] pendant des générations. Depuis la mort soudaine de [[jarvan-iii|Jarvan III]], la succession de {{JarvanIV}} n'est pas reconnue par toutes les familles nobles, les [[traqueurs-de-mages|traqueurs de mages]] gagnent en pouvoir et la révolte de {{Sylas}} grandit."
  },
  culture: {
    deb: "Les Demaciens sont très attachés à la justice, à l'honneur et au devoir. Ils sont fiers de leur pays, mais de plus en plus méfiants envers les étrangers.",
    adv: "Justice, honneur et devoir structurent la société, qui cultive la fierté de son héritage militaire. Autosuffisant, le royaume s'est replié sur lui-même au fil des siècles et regarde l'étranger avec une suspicion croissante. Les grandes familles nobles, comme les [[maison-crownguard|Crownguard]], les [[maison-laurent|Laurent]] ou les [[maison-buvelle|Buvelle]], pèsent lourd, et l'honneur se défend parfois en duel."
  },
  gouvernement: {
    deb: "Demacia est un royaume dirigé par un roi. De grandes familles nobles et l'armée l'entourent. Aujourd'hui, la succession du roi est contestée.",
    adv: "Une monarchie entourée de familles nobles, d'une armée prestigieuse (dont le [[detachement-hardi|Détachement hardi]]) et d'un sénéchal. Le roi arbitre les querelles des nobles et préside les duels légaux. Depuis la mort de Jarvan III, les nobles n'ont pas encore approuvé l'accession de son unique héritier."
  },
  croyances: {
    deb: "Les Demaciens vénèrent la Protectrice ailée, une héroïne du passé. Un ordre religieux, les Illuminateurs, aide les pauvres et les malades sans prier de dieux.",
    adv: "La [[protectrice-ailee|Protectrice ailée]], inspirée de {{Kayle}}, est vénérée par des statues et des temples ; sa sœur {{Morgana}} survit seulement dans le culte discret de la « Voilée ». Les [[illuminateurs|Illuminateurs]], ordre charitable, ne vénèrent ni dieux ni esprits mais servent les nécessiteux et les étrangers."
  },
  magie: {
    deb: "Demacia a été fondée pour se protéger de la magie. La pétricite, une pierre blanche, l'absorbe. Les mages sont traqués et enfermés, même quand ils sont nés avec ce don.",
    adv: "La [[petricite|pétricite]], faite de bois pétrifié mêlé de cendre et de chaux, absorbe la magie : {{Sylas}} a découvert qu'elle la stocke au lieu de la détruire. Les [[traqueurs-de-mages|traqueurs de mages]] arrêtent ceux qui en sont « affectés ». Pourtant la magie est plus répandue qu'on ne l'admet, jusque dans les familles nobles, et elle se réveille partout dans le monde."
  },
  lieux: [
    { lex: 'grande-cite', desc: "La capitale, bâtie de pétricite, siège du roi et du Hall des braves." },
    { lex: 'foret-petrifiee', desc: "La forêt fossilisée qui neutralise la magie, berceau du royaume." },
    { lex: 'haut-lac-dargent', desc: "Ville où se trouve le domaine des Crownguard ; Garen et Lux y ont grandi." },
    { lex: 'grivemuraille', desc: "Vieux château frontalier où Jarvan et Shyvana ont vaincu le dragon Yvva." },
    { lex: 'alpeval', desc: "Hameau de montagne du nord-est, patrie de Quinn et de ses éclaireurs." },
    { lex: 'kalstead', desc: "Forteresse côtière où Jarvan III a vaincu les Noxiens et épargné Xin Zhao." }
  ],
  factions: ['couronne-demacia', 'maison-crownguard', 'maison-laurent', 'maison-buvelle', 'detachement-hardi', 'traqueurs-de-mages', 'illuminateurs', 'mages-exiles'],
  relations: [
    { region: 'noxus', deb: "Noxus est l'ennemi de toujours. Les deux pays se battent depuis des générations.", adv: "Ennemis séculaires : {{Sion}} tua le roi [[jarvan-ier|Jarvan Ier]] à [[hvardis|Hvardis]], Jarvan III repoussa les Noxiens à [[kalstead|Kalstead]], Barrett Buvelle tomba aux Portes du Deuil, et Jarvan IV a failli mourir sur la frontière disputée au-delà des Monts d'argent." },
    { region: 'freljord', deb: "Au nord, la Griffe hivernale attaque parfois les frontières. Sylas est parti y chercher des alliés.", adv: "Garen a combattu aux frontières de [[freljord]] ; la [[griffe-hivernale|Griffe hivernale]] harcèle le nord du royaume. {{Sylas}} a franchi les montagnes pour chercher des alliés et une magie ancienne, et {{Vayne}} y a trouvé son professeur." },
    { region: 'ionia', deb: "Des Ioniens sont venus à Demacia, comme Xin Zhao et Sona.", adv: "{{XinZhao}}, ancien captif ionien, est devenu sénéchal ; {{Sona}} a fui l'invasion noxienne d'[[ionia]] pour être adoptée par les Buvelle." },
    { region: 'mount-targon', deb: "Kayle et Morgana sont nées sur le mont Targon.", adv: "Les Protectrices ailées sont nées à [[mount-targon|Targon]], où leur mère devint la Manifestation de la Justice ; Kayle y serait repartie." },
    { region: 'bandle-city', deb: "Poppy, une yordle, a aidé à fonder Demacia.", adv: "La [[yordles|yordle]] {{Poppy}} a accompagné Orlon jusqu'à la fondation du royaume et garde son marteau." }
  ],
  flous: [
    "La page Univers de la région parle du « décès soudain » de Jarvan III, la biographie de Sona d'un « assassinat ». Les sources utilisées ne disent pas qui l'a tué.",
    "Plusieurs biographies (Jarvan IV, Xin Zhao) semblent écrites avant la mort de Jarvan III. Nous suivons la page de la région pour la situation actuelle.",
    "Les biographies ne donnent pas de date précise pour la fondation ; elle a eu lieu « au lendemain » des Guerres runiques."
  ],
  sources: [[`${U}/region/demacia/`, 'Univers : Demacia']]
};

export const factions = {
  'couronne-demacia': {
    nom: 'La Couronne de Demacia', region: 'demacia',
    qui: {
      deb: "La famille royale et ceux qui la protègent : le prince Jarvan, son garde Xin Zhao et Shyvana.",
      adv: "La lignée royale de [[jarvan-ier|Jarvan Ier]] à [[jarvan-iii|Jarvan III]], et son héritier {{JarvanIV}}, entourés du sénéchal {{XinZhao}} et de la protectrice {{Shyvana}}."
    },
    buts: {
      deb: "Garder Demacia unie et la protéger de ses ennemis.",
      adv: "Assurer la succession de Jarvan IV, que les autres familles nobles n'ont pas encore approuvée, et unir le royaume face à Noxus, aux mages rebelles et aux autres menaces."
    },
    membres: ['JarvanIV', 'XinZhao', 'Shyvana'],
    membresAssocies: ['Garen'],
    notes: { Garen: 'ami du prince', XinZhao: 'sénéchal', Shyvana: 'protectrice du prince' },
    pnj: ['jarvan-iii', 'jarvan-ier'],
    relations: [
      { faction: 'detachement-hardi', texte: "Le régiment d'élite qui défend le trône." },
      { faction: 'mages-exiles', texte: "La révolte de Sylas veut abattre le système que protège la couronne." }
    ]
  },
  'maison-crownguard': {
    nom: 'La maison Crownguard', region: 'demacia',
    qui: {
      deb: "Une grande famille noble qui protège les rois depuis des générations. Garen et Lux en font partie.",
      adv: "Lignée prestigieuse de [[haut-lac-dargent|Haut-Lac-d'Argent]] : un aïeul sauva le roi au Croc de la Tempête, [[tianna|Tianna]] fut Capitaine-Épée puis Grand Maréchal, et {{Garen}} mène aujourd'hui le Détachement hardi. Sa fille {{Lux}} cache une magie interdite."
    },
    buts: {
      deb: "Servir le trône et garder un nom sans tache.",
      adv: "Servir la couronne et préserver l'honneur du nom, ce qui explique sa fureur en apprenant les liens de Lux avec Sylas, et la peur de Lux d'être découverte."
    },
    membres: ['Garen', 'Lux'],
    membresAssocies: [],
    pnj: ['tianna'],
    relations: [
      { faction: 'maison-laurent', texte: "Un mariage arrangé entre les deux maisons a abouti au duel de Fiora contre son père." },
      { faction: 'detachement-hardi', texte: "Tianna puis Garen ont commandé ce régiment." }
    ]
  },
  'maison-laurent': {
    nom: 'La maison Laurent', region: 'demacia',
    qui: {
      deb: "La famille noble de Fiora, connue pour ses duellistes.",
      adv: "Maison noble dont {{Fiora}} a pris la tête après avoir tué son père Sébastien en duel légal ; elle a anobli ses cousins escrimeurs."
    },
    buts: {
      deb: "Restaurer l'honneur de la famille et perfectionner l'art du duel.",
      adv: "Faire taire les rumeurs nées du scandale et faire du duel un art qui n'a pas besoin de finir par la mort."
    },
    membres: ['Fiora'],
    membresAssocies: [],
    pnj: [],
    relations: [{ faction: 'maison-crownguard', texte: "Le mariage refusé par Fiora visait une branche des Crownguard." }]
  },
  'maison-buvelle': {
    nom: 'La maison Buvelle', region: 'demacia',
    qui: {
      deb: "Une famille noble généreuse, protectrice des artistes. Elle a adopté Sona.",
      adv: "Barrett et [[lestara|Lestara Buvelle]], mécènes et soutiens des [[illuminateurs|Illuminateurs]], ont adopté {{Sona}} ; leur fille [[kahina|Kahina]] a rejoint l'armée après la mort de Barrett contre Noxus. Lestara a aussi parrainé l'entrée de {{Quinn}} chez les chevaliers-éclaireurs."
    },
    buts: {
      deb: "Soutenir les arts, les pauvres et les leurs.",
      adv: "Protéger les leurs, à commencer par le secret de l'etwahl de Sona, tout en restant fidèles à la couronne, ce qui éloigne Sona des positions politiques de la famille."
    },
    membres: ['Sona'],
    membresAssocies: ['Quinn'],
    notes: { Quinn: 'parrainée par Lestara' },
    pnj: ['lestara', 'kahina'],
    relations: [{ faction: 'illuminateurs', texte: "La famille compte parmi les grands soutiens de l'ordre." }]
  },
  'detachement-hardi': {
    nom: 'Le Détachement hardi', region: 'demacia',
    qui: {
      deb: "L'unité d'élite de l'armée de Demacia. Garen en est le chef.",
      adv: "Régiment d'élite commandé par un Capitaine-Épée ; [[tianna|Tianna Crownguard]] l'a dirigé, puis {{Garen}} a été porté à sa tête par ses compagnons."
    },
    buts: {
      deb: "Défendre le roi et le royaume.",
      adv: "Défendre le trône partout où il est menacé, de Kalstead aux frontières."
    },
    membres: [],
    membresAssocies: ['Garen'],
    notes: { Garen: 'Capitaine-Épée' },
    pnj: ['tianna'],
    relations: [{ faction: 'couronne-demacia', texte: "Il a juré fidélité au trône." }]
  },
  'traqueurs-de-mages': {
    nom: 'Les traqueurs de mages', region: 'demacia',
    qui: {
      deb: "Ils cherchent et arrêtent les mages de Demacia.",
      adv: "Organisation chargée de débusquer et d'enfermer les mages ; elle a exploité l'enfant {{Sylas}} pour en trouver d'autres, avant de l'emprisonner. Son pouvoir a grandi depuis la mort de Jarvan III."
    },
    buts: {
      deb: "Protéger Demacia de la magie, même par la force.",
      adv: "Faire appliquer la méfiance du royaume envers la magie, au prix de persécutions contre des innocents, pendant que des nobles « affectés » échapperaient à la loi selon Sylas."
    },
    membres: [],
    membresAssocies: ['Sylas'],
    notes: { Sylas: 'ancien informateur, puis prisonnier' },
    pnj: [],
    relations: [
      { faction: 'mages-exiles', texte: "Leurs ennemis jurés." },
      { faction: 'illuminateurs', texte: "Lestara Buvelle cache l'etwahl de Sona pour ne pas attirer leur attention." }
    ]
  },
  illuminateurs: {
    nom: 'Les Illuminateurs', region: 'demacia',
    qui: {
      deb: "Un ordre religieux qui aide les pauvres, les malades et les étrangers.",
      adv: "Ordre charitable qui ne vénère ni dieux ni esprits et accueille les nécessiteux. {{Lux}} y a été volontaire et y a connu [[kahina|Kahina]] ; c'est comme Illuminatrice qu'elle rendait visite à Sylas."
    },
    buts: {
      deb: "Faire le bien et soulager les gens.",
      adv: "Servir les pauvres et les étrangers ; leurs bibliothèques gardent aussi des savoirs anciens, comme ceux qui ont permis d'identifier l'etwahl."
    },
    membres: [],
    membresAssocies: ['Lux', 'Sona'],
    notes: { Lux: 'volontaire', Sona: 'sa famille soutient l\'ordre' },
    pnj: ['kahina'],
    relations: [{ faction: 'maison-buvelle', texte: "Soutenus par les Buvelle." }]
  },
  'mages-exiles': {
    nom: 'Les mages exilés', region: 'demacia',
    qui: {
      deb: "Des mages qui ont fui les persécutions et suivent Sylas.",
      adv: "Mages chassés ou en fuite, réunis par {{Sylas}} dans des camps cachés ; ses plus fidèles l'ont suivi jusqu'en Freljord."
    },
    buts: {
      deb: "Renverser le pouvoir qui les persécute.",
      adv: "Démolir le système qui opprime les mages de Demacia, avec l'aide d'alliés et de magies trouvés au-delà des frontières."
    },
    membres: ['Sylas'],
    membresAssocies: [],
    pnj: [],
    relations: [
      { faction: 'traqueurs-de-mages', texte: "Leurs persécuteurs." },
      { faction: 'griffe-hivernale', texte: "Sylas cherche une alliance avec la horde, selon la nouvelle « Les chaînes de la foi »." }
    ]
  }
};

export const lexique = {
  'grande-cite': { terme: 'Grande cité de Demacia', cat: 'lieux', def: "La capitale de Demacia, bâtie comme refuge contre la sorcellerie après les Guerres runiques." },
  'foret-petrifiee': { terme: 'Forêt pétrifiée', cat: 'lieux', def: "Ancienne forêt fossilisée qui neutralise la magie ; les réfugiés y fondèrent Demacia." },
  'haut-lac-dargent': { terme: "Haut-Lac-d'Argent", cat: 'lieux', def: "Ville demacienne où se trouve le domaine de la famille Crownguard." },
  grivemuraille: { terme: 'Grivemuraille', cat: 'lieux', def: "Vieux château de la frontière demacienne où le dragon Yvva fut tué." },
  alpeval: { terme: 'Alpeval', cat: 'lieux', def: "Hameau de montagne du nord-est de Demacia, réputé pour ses éclaireurs." },
  kalstead: { terme: 'Kalstead', cat: 'lieux', def: "Forteresse côtière où le roi Jarvan III battit des troupes noxiennes." },
  'couronne-demacia': { terme: 'Couronne de Demacia', variantes: ['famille royale'], cat: 'factions', def: "La lignée royale des Jarvan et ses protecteurs." },
  'maison-crownguard': { terme: 'Maison Crownguard', variantes: ['Crownguard'], cat: 'factions', def: "Famille noble qui protège les rois depuis des générations, celle de Garen et Lux." },
  'maison-laurent': { terme: 'Maison Laurent', cat: 'factions', def: "Famille noble de duellistes, dirigée par Fiora." },
  'maison-buvelle': { terme: 'Maison Buvelle', cat: 'factions', def: "Famille noble mécène et charitable qui a adopté Sona." },
  'detachement-hardi': { terme: 'Détachement hardi', cat: 'factions', def: "Régiment d'élite de l'armée demacienne, commandé par un Capitaine-Épée." },
  'traqueurs-de-mages': { terme: 'Traqueurs de mages', cat: 'factions', def: "Organisation demacienne qui débusque et emprisonne les mages." },
  illuminateurs: { terme: 'Illuminateurs', cat: 'factions', def: "Ordre charitable demacien au service des pauvres et des étrangers, sans dieux ni esprits." },
  'mages-exiles': { terme: 'Mages exilés', cat: 'factions', def: "Les mages en fuite réunis par Sylas contre la couronne." },
  'jarvan-iii': { terme: 'Jarvan III', cat: 'pnj', def: "Roi de Demacia, père de Jarvan IV ; sa mort soudaine a ouvert une crise de succession." },
  tianna: { terme: 'Tianna Crownguard', cat: 'pnj', def: "Tante de Garen et Lux, ancienne Capitaine-Épée du Détachement hardi devenue Grand Maréchal." },
  orlon: { terme: 'Orlon', cat: 'pnj', def: "Commandant humain, l'un des fondateurs de Demacia, mentor et ami de Poppy." },
  durand: { terme: 'Durand', cat: 'pnj', def: "Sculpteur qui créa Galio ; ses écrits sur la pétricite ont révélé un secret à Sylas." },
  mihira: { terme: 'Mihira', cat: 'pnj', def: "Mère de Kayle et Morgana, devenue l'hôte de la Manifestation de la Justice à Targon." },
  yvva: { terme: 'Yvva', cat: 'pnj', def: "Dragonne élémentaire, mère de Shyvana, tuée par sa fille à Grivemuraille." },
  frey: { terme: 'Frey', cat: 'pnj', def: "Chasseuse freljordienne qui forma Vayne, maudite pour pouvoir se changer en loup." },
  lestara: { terme: 'Lestara Buvelle', cat: 'pnj', def: "Noble demacienne, mère adoptive de Sona et protectrice de Quinn." },
  kahina: { terme: 'Kahina Buvelle', cat: 'pnj', def: "Fille des Buvelle, sœur adoptive de Sona et amie de Lux, devenue soldate." },
  valor: { terme: 'Valor', cat: 'pnj', def: "Aigle azuré, espèce qu'on croyait disparue, compagnon de Quinn." },
  petricite: { terme: 'Pétricite', cat: 'magie', def: "Pierre blanche faite de bois pétrifié, de cendre et de chaux, qui absorbe la magie." },
  'protectrice-ailee': { terme: 'Protectrice ailée', variantes: ['la Voilée', 'Protectrices ailées'], cat: 'magie', def: "Titre de Kayle et Morgana ; Demacia vénère la première, la seconde survit dans le culte discret de la Voilée." },
  etwahl: { terme: 'Etwahl', cat: 'objets', def: "Instrument magique légendaire, vieux de plusieurs milliers d'années ; celui de Sona en serait un." },
  'marteau-orlon': { terme: "Marteau d'Orlon", cat: 'objets', def: "Arme colossale destinée au « héros de Demacia », confiée à Poppy." }
};

export const evenements = [
  { id: 'fondation-demacia', apres: 'guerres-runiques', epoque: 'fondation', quand: 'Au lendemain des Guerres runiques', titre: 'La fondation de Demacia', regions: ['demacia', 'bandle-city'], champions: ['Poppy', 'Galio', 'Kayle', 'Morgana'],
    deb: "Des réfugiés fuyant la magie trouvent une forêt qui la bloque et y fondent Demacia. Orlon et la yordle Poppy en font partie. La statue Galio est créée pour protéger l'armée.",
    adv: "Des réfugiés découvrent la [[foret-petrifiee|forêt pétrifiée]] et inventent la [[petricite|pétricite]]. [[orlon|Orlon]] et {{Poppy}} rejoignent la colonie, que protègent les jumelles {{Kayle}} et {{Morgana}}. Le sculpteur [[durand|Durand]] crée {{Galio}}. L'ordre exact de ces débuts n'est pas précisé." },
  { id: 'rupture-soeurs', apres: 'fondation-demacia', epoque: 'fondation', quand: 'Aux débuts de Demacia', titre: 'La rupture des Sœurs ailées', regions: ['demacia', 'mount-targon'], champions: ['Kayle', 'Morgana'],
    deb: "Kayle et Morgana se battent dans le ciel. Leur père meurt. Kayle part vers Targon, Morgana enchaîne ses ailes.",
    adv: "Après la mort de Ronas, disciple de Kayle, les jumelles s'affrontent au-dessus de la colonie ; leur père Kilam meurt. {{Kayle}} s'envole vers Targon, {{Morgana}} reste parmi les mortels." },
  { id: 'eveil-galio', apres: 'rupture-soeurs', epoque: 'fondation', quand: 'Date inconnue', titre: "L'éveil de Galio", regions: ['demacia'], champions: ['Galio'],
    deb: "Pendant une bataille contre des mages, la statue Galio absorbe tant de magie qu'elle prend vie et sauve l'armée.",
    adv: "Dans les Crocs Verts, treize jours de magie de la Phalange arcanique éveillent {{Galio}}, qui écrase les mages avant de se figer. Personne ne croit les survivants." },
  { id: 'jarvan-shyvana', apres: 'coup-swain', epoque: 'recent', quand: 'Il y a quelques années', titre: 'Jarvan, Shyvana et la mort d\'Yvva', regions: ['demacia', 'noxus'], champions: ['JarvanIV', 'Shyvana', 'Quinn'],
    deb: "Le prince Jarvan tombe au combat contre Noxus. Shyvana le sauve, puis tue sa mère, la dragonne Yvva, au château de Grivemuraille.",
    adv: "Blessé par l'artillerie noxienne, {{JarvanIV}} est sauvé par {{Shyvana}}, qui avait déjà aidé {{Quinn}} contre [[yvva|Yvva]]. À [[grivemuraille|Grivemuraille]], Jarvan tient les murs pendant que Shyvana tue la dragonne." },
  { id: 'evasion-sylas', apres: 'jarvan-shyvana', epoque: 'recent', quand: 'Récemment', titre: "L'évasion de Sylas", regions: ['demacia'], champions: ['Sylas', 'Lux'],
    deb: "Condamné à mort, Sylas vole la magie de Lux sur l'échafaud et s'évade. Il devient le chef des mages exilés.",
    adv: "Après quinze ans de prison, {{Sylas}} touche {{Lux}} sur l'échafaud, libère la magie volée et s'enfuit, devenant le symbole des [[mages-exiles|mages exilés]]." },
  { id: 'mort-jarvan-iii', epoque: 'present', quand: "Aujourd'hui", titre: 'La mort de Jarvan III', regions: ['demacia'], champions: ['JarvanIV', 'Sona', 'Sylas'],
    deb: "Le roi Jarvan III meurt soudainement. Les nobles n'acceptent pas encore son fils comme roi, et les chasseurs de mages deviennent plus puissants.",
    adv: "La mort de [[jarvan-iii|Jarvan III]], « soudaine » selon la page de la région, « un assassinat » selon la biographie de {{Sona}}, laisse la succession de {{JarvanIV}} contestée ; les [[traqueurs-de-mages|traqueurs de mages]] se renforcent, et {{Sylas}} cherche des alliés en Freljord." }
];
