// Factions de Freljord et de Noxus, rédigées avec nos propres mots à partir des biographies officielles.
// membres : champions (Id) ; pnj : identifiants du lexique.

export default {
  avarosans: {
    nom: 'Les Avarosans', region: 'freljord',
    qui: {
      deb: "La tribu d'Ashe. Autrefois petite, elle est devenue la plus grande alliance de tribus de Freljord, car Ashe accueille les peuples qu'elle croise au lieu de les réduire en esclavage.",
      adv: "Petite tribu menée par [[grena|Grena]], presque détruite à sa mort, les Avarosans sont devenus sous {{Ashe}} la plus vaste coalition de [[freljord]] depuis des générations. Ashe y intègre les vaincus et les errants, et beaucoup la voient comme la réincarnation d'[[avarosa|Avarosa]], dont la tribu porte le nom."
    },
    buts: {
      deb: "Unir toutes les tribus de Freljord en une seule nation, assez forte pour résister aux royaumes voisins.",
      adv: "Unifier les tribus en une nation capable d'affronter ses voisins, en s'appuyant sur les mythes d'Avarosa et sur des alliances politiques. Cette unité repose sur une paix instable, menacée de l'intérieur comme de l'extérieur."
    },
    membres: ['Ashe', 'Tryndamere'],
    membresAssocies: ['Braum'],
    notes: { Braum: "adopté de façon officieuse" },
    pnj: ['grena', 'avarosa'],
    relations: [
      { faction: 'griffe-hivernale', texte: "Ancienne tribu sœur devenue l'ennemie : Sejuani veut détruire la coalition." },
      { faction: 'gardiens-du-givre', texte: "Lissandra surveille Ashe et cherche à l'opposer à Sejuani." },
      { faction: 'gardiens-des-esprits', texte: "Une partie des Gardiens des esprits, convaincus par Udyr, a choisi de combattre les Avarosans." }
    ]
  },
  'griffe-hivernale': {
    nom: 'La Griffe hivernale', region: 'freljord',
    qui: {
      deb: "Une tribu redoutée de pillards, menée par Sejuani. Elle était en déclin, puis Sejuani en a fait la horde la plus crainte du nord.",
      adv: "Tribu sœur des Avarosans à l'origine, affaiblie par la fuite de [[kalkia|Kalkia]] puis par les guerres de [[hejian|Hejian]], la Griffe hivernale est devenue sous {{Sejuani}} une horde rapide et brutale. Elle a absorbé ses voisines et attiré chamans réprouvés, [[gardiens-des-esprits|Gardiens des esprits]], [[sublimes|Sublimés]], Tempétueux et fidèles des dieux anciens."
    },
    buts: {
      deb: "Conquérir Freljord par la force et détruire l'alliance d'Ashe.",
      adv: "Attaquer, piller et soumettre les tribus du sud, les Noxiens et même les frontières de Demacia, et prouver que Sejuani seule mérite de gouverner Freljord en éradiquant la coalition d'Ashe."
    },
    membres: ['Sejuani', 'Olaf'],
    membresAssocies: ['Udyr'],
    notes: { Udyr: 'conseiller de Sejuani', Olaf: 'allié par serment' },
    pnj: ['kalkia', 'hejian', 'bristle'],
    relations: [
      { faction: 'avarosans', texte: "Rivale directe de la coalition d'Ashe." },
      { faction: 'gardiens-du-givre', texte: "La tribu dépendait autrefois des Gardiens du givre ; Sejuani les défie ouvertement." },
      { faction: 'legion-trifarian', texte: "Ses embuscades ont tenu en échec la campagne de Darius." }
    ]
  },
  'gardiens-du-givre': {
    nom: 'Les Gardiens du givre', region: 'freljord',
    qui: {
      deb: "Les disciples de Lissandra. Ils vénèrent les Trois Sœurs et gardent une citadelle cachée. Ils ont effacé une partie de l'histoire de Freljord.",
      adv: "Ordre fondé par {{Lissandra}} avec ses derniers disciples pour vénérer les [[trois-soeurs|Trois Sœurs]]. Depuis leur [[citadelle-givre|citadelle]], les Gardiens du givre et leurs Prêtres du givre ont confisqué les archives et réécrit l'histoire de [[freljord]] ; ils rassemblent la [[glace-pure]] et les descendants des [[sublimes|Sublimés]]."
    },
    buts: {
      deb: "Garder le secret de ce qui dort sous la glace et diviser les tribus qui pourraient s'unir.",
      adv: "Retarder la fin de toutes choses en accumulant la glace pure, garder secret ce qui est emmuré sous la citadelle, éliminer les prétendues réincarnations d'Avarosa et de Serylda, et dresser les grandes cheffes de guerre l'une contre l'autre."
    },
    membres: ['Lissandra'],
    membresAssocies: ['Trundle'],
    notes: { Trundle: 'roi des trolls allié' },
    pnj: ['veilleurs'],
    relations: [
      { faction: 'avarosans', texte: "Ils voient en Ashe une menace, comme toutes les « réincarnations » d'Avarosa." },
      { faction: 'griffe-hivernale', texte: "Défiés ouvertement par Sejuani." },
      { faction: 'demi-dieux', texte: "Les Gardiens du givre ont tenté d'effacer les cultes et les légendes des dieux anciens." }
    ]
  },
  'gardiens-des-esprits': {
    nom: 'Les Gardiens des esprits', region: 'freljord',
    qui: {
      deb: "Des chamans qui naissent avec un lien avec l'esprit d'un animal ou de la nature. Udyr est le plus puissant d'entre eux.",
      adv: "Chaque fois qu'une lune rouge se lève sur l'hiver, un Gardien des esprits naît, habité par l'esprit qui ressemble le plus à son cœur. Leur entraînement apprend à s'ouvrir aux esprits. {{Udyr}}, qui les entend tous à la fois, est le plus puissant de tous les temps."
    },
    buts: {
      deb: "Protéger l'équilibre et l'esprit de la terre de Freljord.",
      adv: "Veiller sur les esprits de la terre ; inquiets d'un « étrange changement spirituel », une partie d'entre eux s'est rangée derrière Udyr aux côtés de la Griffe hivernale, contre l'unification voulue par les Avarosans."
    },
    membres: ['Udyr'],
    pnj: ['soeur-phoque'],
    relations: [
      { faction: 'griffe-hivernale', texte: "Plusieurs Gardiens ont rejoint la horde de Sejuani avec Udyr." },
      { faction: 'gardiens-du-givre', texte: "Des Gardiens du givre ont massacré la tribu d'Udyr pour s'emparer de lui." }
    ]
  },
  'demi-dieux': {
    nom: 'Les dieux anciens de Freljord', region: 'freljord',
    qui: {
      deb: "Des êtres divins très anciens, comme Ornn, Volibear et Anivia, qui ont façonné Freljord avant l'arrivée des humains.",
      adv: "Famille de [[demi-dieu|demi-dieux]] qui façonna [[vorrijaard|Vorrijaard]] : {{Volibear}}, son frère {{Ornn}}, {{Anivia}}, le Sanglier de fer, [[hestrelk|Hestrelk]]… Ce n'est pas une faction organisée : ils se sont divisés face aux Trois Sœurs, et leur puissance dépend en partie de la ferveur de leurs fidèles."
    },
    buts: {
      deb: "Chacun suit ses propres buts : Volibear veut rendre Freljord sauvage, Ornn veut l'aider à se reconstruire, Anivia protège la terre.",
      adv: "Aucun but commun : Volibear veut abattre la civilisation, Ornn pressent qu'il faudra reconstruire, Anivia renaît quand une grande menace approche. Beaucoup de dieux oubliés ne sont plus que l'ombre d'eux-mêmes."
    },
    membres: ['Volibear', 'Ornn', 'Anivia'],
    pnj: ['hestrelk', 'ursides', 'feux-de-latre'],
    relations: [
      { faction: 'gardiens-du-givre', texte: "Rivaux depuis l'époque des Trois Sœurs, que Volibear voulait détruire." },
      { faction: 'griffe-hivernale', texte: "La horde de Sejuani accueille les fidèles non repentis des dieux anciens." }
    ]
  },

  trifarix: {
    nom: 'La Trifarix', region: 'noxus',
    qui: {
      deb: "Le conseil de trois chefs qui gouverne Noxus depuis le coup d'État de Swain : un pour la vision, un pour la puissance, un pour la ruse.",
      adv: "Créée par {{Swain}} après le renversement de [[darkwill|Darkwill]], la Trifarix confie le pouvoir à trois personnes, chacune incarnant un principe de la force : la vision (Swain), la puissance ({{Darius}}) et la ruse. Sa proclamation a mis fin aux guerres de Darkwill et attaqué les privilèges des vieilles maisons nobles."
    },
    buts: {
      deb: "Faire en sorte qu'aucune personne seule ne gouverne Noxus, et rendre l'empire plus fort grâce à l'unité.",
      adv: "Empêcher qu'un individu règne sans partage, bâtir la puissance de Noxus sur l'unité de tous ceux qui servent l'empire, abolir la possession d'une personne par une autre et contrôler les richesses des nobles."
    },
    membres: ['Swain', 'Darius'],
    notes: { Swain: 'la vision', Darius: 'la puissance' },
    pnj: [],
    relations: [
      { faction: 'rose-noire', texte: "Swain tolère la Rose noire tout en la sachant hostile." },
      { faction: 'legion-trifarian', texte: "Son bras armé, fondé par Darius." }
    ]
  },
  'legion-trifarian': {
    nom: 'La Légion Trifarian', region: 'noxus',
    qui: {
      deb: "L'armée d'élite de Noxus, créée par Darius avec les guerriers les plus loyaux de l'empire.",
      adv: "Troupe d'élite fondée par {{Darius}} lorsqu'il a rejoint la [[trifarix|Trifarix]], la Légion réunit les guerriers les plus loyaux et prestigieux de l'empire. Elle escorte Swain et mène la nouvelle ère de conquête."
    },
    buts: {
      deb: "Mener les armées de Noxus et faire respecter l'empire.",
      adv: "Mener les campagnes de la nouvelle Noxus et traquer ses ennemis, comme {{Rell}}, que certains légionnaires redoutent de devoir pourchasser."
    },
    membres: [],
    notes: { Darius: 'fondateur, siège à la Trifarix', Draven: 'se joint parfois aux campagnes' },
    membresAssocies: ['Darius', 'Draven'],
    pnj: [],
    relations: [
      { faction: 'trifarix', texte: "Elle sert le conseil de la Trifarix." },
      { faction: 'griffe-hivernale', texte: "Ennemie de longue date dans le nord." }
    ]
  },
  'rose-noire': {
    nom: 'La Rose noire', region: 'noxus',
    qui: {
      deb: "Une société secrète de nobles et de mages, plus ancienne que Noxus, dirigée par LeBlanc. Elle manipule l'empire dans l'ombre depuis des siècles.",
      adv: "Née du pacte entre {{Leblanc}} et {{Vladimir}}, la Rose noire est l'héritière d'un ordre plus ancien que Noxus. Elle attire riches et puissants, exploite la petite noblesse, a guidé le trône pendant plus d'un millénaire et pratique l'[[hemomancie|hémomancie]]. Son influence s'étend jusqu'à Shurima."
    },
    buts: {
      deb: "Garder le vrai pouvoir à Noxus, en secret, quel que soit le dirigeant.",
      adv: "Servir les intérêts de ceux qui savent domestiquer la magie ancienne, placer ses conseillers auprès du pouvoir et éliminer qui s'y oppose ; aujourd'hui, comploter contre Swain, sur qui elle n'a pas de prise."
    },
    membres: ['Leblanc', 'Vladimir', 'Cassiopeia', 'Elise'],
    membresAssocies: ['Briar'],
    notes: { Briar: 'créée par la Rose noire, évadée', Cassiopeia: 'initiée par sa mère' },
    pnj: ['soreana', 'cercle-ecarlate'],
    relations: [
      { faction: 'trifarix', texte: "Elle complote contre Swain, qui le sait." },
      { faction: 'maison-medarda', texte: "Elle poursuit une vendetta contre la famille d'Ambessa et de Mel." },
      { faction: 'maison-du-couteau', texte: "Soreana Du Couteau et sa fille Cassiopeia en font partie ; le général, lui, a accepté le coup d'État de Swain." }
    ]
  },
  'maison-du-couteau': {
    nom: 'La maison Du Couteau', region: 'noxus',
    qui: {
      deb: "Une grande famille noble de Noxus, célèbre pour ses assassins. Le général Du Couteau a formé Katarina et Talon.",
      adv: "Famille noble parmi les plus respectées, dirigée par le [[general-du-couteau|général Du Couteau]], maître des lames et héros de l'expansion à Shurima. Ses filles ont pris deux voies : {{Katarina}} la lame, {{Cassiopeia}} la politique (et la Rose noire, avec sa mère [[soreana|Soreana]]). {{Talon}} sert le général seul."
    },
    buts: {
      deb: "Servir l'empire dans l'ombre, par l'assassinat et l'espionnage.",
      adv: "Servir le Haut commandement par des missions secrètes ; depuis la disparition du général, ses membres suivent chacun leur voie, et Talon cherche son maître."
    },
    membres: ['Katarina', 'Talon'],
    membresAssocies: ['Cassiopeia'],
    notes: { Cassiopeia: 'fille cadette du général, membre de la Rose noire' },
    pnj: ['general-du-couteau', 'soreana'],
    relations: [
      { faction: 'rose-noire', texte: "La mère et la fille cadette en sont membres." },
      { faction: 'trifarix', texte: "Le général a accepté le coup d'État de Swain, à la colère de Soreana." }
    ]
  },
  'maison-medarda': {
    nom: 'La maison Medarda', region: 'noxus',
    qui: {
      deb: "Une famille puissante de Noxus, d'origine marchande. Sa matriarche était Ambessa, et sa fille Mel a grandi à Piltover.",
      adv: "Famille venue des commerçants des côtes de Shurima, sans appartenir aux vieilles familles nobles, elle a gagné influence et respect depuis la fondation de l'empire. Son code unit le renard du désert et le loup. {{Ambessa}} en devint la matriarche après une guerre de succession ; {{Mel}} en est l'héritière revenue de Piltover."
    },
    buts: {
      deb: "Protéger la famille et la rendre plus puissante.",
      adv: "Forger un héritage digne du nom Medarda ; pour Mel, comprendre la vendetta de la Rose noire et changer Noxus de l'intérieur."
    },
    membres: ['Ambessa', 'Mel'],
    pnj: ['menelik', 'kino'],
    relations: [
      { faction: 'rose-noire', texte: "Cible d'une vendetta de la Rose noire." }
    ]
  }
};
