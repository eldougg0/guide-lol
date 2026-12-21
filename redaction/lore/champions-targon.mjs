// Lore des champions de Targon, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

export default {
  Aphelios: {
    slug: 'aphelios', region: 'mount-targon', faction: 'lunaris',
    resume: {
      deb: "Aphelios est le guerrier d'un culte caché qui vénère la lune, les Lunaris. Sa sœur jumelle Alune vit dans un temple du monde des esprits et lui envoie sa magie à travers ses armes.",
      adv: "Nés d'une convergence lunaire, Aphelios et sa jumelle [[alune|Alune]] grandirent chez les [[lunaris|Lunaris]], persécutés par les [[solaris|Solaris]]. Lors d'une attaque solari, Alune entraîna le temple dans le [[royaume-spirituel|royaume spirituel]] ; depuis, elle projette sa magie vers son frère, que le poison de la noctum ouvre à ce pouvoir. Ensemble, ils sont l'arme des Lunaris."
    },
    bio: {
      origines: {
        deb: "Aphelios et sa sœur sont nés pendant une éclipse. Les Lunaris les ont élevés en secret, car les Solaris, au pouvoir sur Targon, les considèrent comme hérétiques.",
        adv: "Aphelios reçut le don physique de la lune, Alune son don magique. Chassés par les Solaris, les Lunaris vivaient dans des grottes et des temples oubliés. Aphelios s'entraînait jusqu'au sang ; Alune devint oracle, loin de lui."
      },
      evenements: {
        deb: "Le jour où un temple magique est apparu pour sa sœur, les Solaris ont attaqué. Alune a emporté le temple dans le monde des esprits et a sauvé son frère grâce à sa magie.",
        adv: "Une forteresse-temple qui n'apparaît que rarement choisit Alune. Une armée solari fondit sur les Lunaris. Mourant, Aphelios but la noctum, un poison ; Alune, éveillée au cœur du temple, lui envoya des lames de pierre de lune, puis emporta le temple, et elle avec, dans le royaume spirituel."
      },
      aujourdhui: {
        deb: "Ils sont séparés, mais Alune voit par les yeux de son frère et lui donne ses armes. Ils protègent les Lunaris survivants.",
        adv: "Aphelios doit se vider de lui-même pour servir de réceptacle ; Alune, seule dans sa forteresse, le guide. Les Solaris savent désormais que des Lunaris ont survécu."
      }
    },
    nouvelles: [
      { slug: 'aphelios-color-story', titre: "Tu es l'arme", auteur: '', resume: "Racontée en partie par Alune : Aphelios s'entraîne dans une grotte, boit la noctum et s'élance contre des guerriers ennemis, guidé par la voix de sa sœur." }
    ],
    relations: [],
    univers: ['Diana', 'Leona'],
    flous: [
      "Le lien entre Aphelios et la Manifestation de la Lune (dont Diana est l'hôte) n'est pas expliqué dans sa biographie."
    ]
  },

  Diana: {
    slug: 'diana', region: 'mount-targon', faction: null,
    resume: {
      deb: "Diana a été élevée par les Solaris, qui vénèrent le soleil. Trop curieuse, elle a découvert que la lune était aussi vénérée autrefois. Au sommet de Targon, elle est devenue l'hôte de la Manifestation de la Lune.",
      adv: "Orpheline recueillie par les [[solaris|Solaris]], Diana découvrit que leurs livres avaient été censurés et qu'une fresque montrait guerriers du soleil et de la lune côte à côte. Au sommet de Targon, elle devint l'hôte d'une [[manifestations|Manifestation]] lunaire, combattit son amie {{Leona}}, puis tua des prêtres qui la traitaient d'hérétique. Elle cherche désormais son but."
    },
    bio: {
      origines: {
        deb: "Ses parents sont morts de froid sur la montagne. Les Solaris l'ont élevée, mais elle posait trop de questions. Sa seule amie était Leona.",
        adv: "Des chasseurs la trouvèrent entre les corps gelés de parents étrangers. Élevée dans la tribu [[rakkor|Rakkor]], elle fut punie pour avoir cherché ce que cachaient les textes amputés de toute mention de la lune. Seule Leona débattait avec elle."
      },
      evenements: {
        deb: "Elle a trouvé une peinture montrant le soleil et la lune ensemble. Elle a grimpé la montagne et la lune l'a choisie. Leona aussi a été choisie, par le soleil, et elles se sont battues.",
        adv: "Leona la mit en garde. Diana gravit seule la montagne ; au sommet, la lumière lunaire lui révéla la foi des [[lunaris|Lunaris]]. Leona, devenue Manifestation du Soleil, refusa de la suivre ; leur combat fut bref et Diana s'enfuit. Elle fit irruption chez les grands prêtres, qui l'accusèrent d'hérésie ; sa puissance explosa et elle laissa des morts derrière elle."
      },
      aujourdhui: {
        deb: "Elle est convaincue que le soleil et la lune ne sont pas ennemis. Elle cherche le sens de son destin.",
        adv: "Guidée par des fragments de visions, elle s'accroche à deux certitudes : Lunaris et Solaris ne sont pas ennemis, et son destin n'est pas celui d'une acolyte solari."
      }
    },
    nouvelles: [
      { slug: 'diana-color-story', titre: 'Le travail de cette nuit', auteur: '', resume: "Diana, qui aime la nuit depuis l'enfance, affronte des bêtes dans une forêt dense, en invoquant les chants sacrés des Lunaris." }
    ],
    relations: [
      { id: 'Leona', type: 'rival', phrase: "Son ancienne amie, devenue Manifestation du Soleil, qu'elle a combattue au sommet de Targon." }
    ],
    univers: ['Leona', 'Taric', 'Zoe', 'Pantheon'],
    flous: [
      "Selon sa biographie, Diana s'enfuit après le combat ; selon celle de Leona, elle avait sa lame sur la gorge de Leona et l'épargna. Les deux versions sont compatibles mais ne racontent pas la même scène."
    ]
  },

  Leona: {
    slug: 'leona', region: 'mount-targon', faction: 'solaris',
    resume: {
      deb: "Leona était la meilleure élève des Solaris, qui vénèrent le soleil. En suivant son amie Diana au sommet de Targon, elle est devenue l'hôte de la Manifestation du Soleil. Elle veut retrouver Diana.",
      adv: "Fervente [[solaris|Solari]], promise aux [[rahoraks|Ra'Horaks]], Leona se lia d'amitié avec la rebelle {{Diana}}. Elle la suivit jusqu'au sommet, où le soleil la choisit comme hôte de sa [[manifestations|Manifestation]]. Après leur combat et le massacre des prêtres, elle guide les Solaris et veut retrouver Diana, pour le bien des Solaris comme pour l'aider à maîtriser son pouvoir."
    },
    bio: {
      origines: {
        deb: "Elle aimait la foi des Solaris. Elle a essayé d'aider Diana, l'élève rebelle, et elles sont devenues amies.",
        adv: "Pour les tribus [[rakkor|rakkoranes]], le soleil est sacré ; les enfants apprennent à verser le sang en son nom. Leona excellait. Elle voyait en Diana une âme perdue et débattait avec elle des nuits entières."
      },
      evenements: {
        deb: "Elle a suivi Diana jusqu'au sommet. Le soleil l'a choisie. Elles se sont battues, et Diana l'a épargnée.",
        adv: "Au sommet, elle vit Diana dans une colonne de lumière argentée, puis une lumière dorée l'envahit ; elle garda le contrôle de sa conscience. Aucune ne céda, et le combat s'acheva sur la lame de Diana contre sa gorge ; Diana s'enfuit."
      },
      aujourdhui: {
        deb: "De retour, elle a trouvé des prêtres tués. Elle guide maintenant son peuple et cherche Diana.",
        adv: "Elle découvrit un carnage, qui « semblait » l'œuvre de Diana, et aida les survivants à accepter la présence de deux Manifestations. Elle a juré de retrouver son amie."
      }
    },
    nouvelles: [
      { slug: 'leona-color-story', titre: 'La porteuse de lumière', auteur: '', resume: "Avant l'aube, une cinquantaine de pillards attaquent un campement au pied de la montagne. Leona les affronte, bouclier levé." }
    ],
    relations: [
      { id: 'Diana', type: 'rival', phrase: "Son amie d'enfance, devenue Manifestation de la Lune, qu'elle a juré de retrouver." }
    ],
    univers: ['Diana', 'Taric', 'AurelionSol', 'Pantheon'],
    flous: [
      "La biographie de Leona dit que le massacre des prêtres « semblait » être l'œuvre de Diana ; celle de Diana le confirme."
    ]
  },

  Pantheon: {
    slug: 'pantheon', region: 'mount-targon', faction: null,
    resume: {
      deb: "Atreus était un soldat de Targon. Une Manifestation divine, la Guerre, a pris son corps. Le Darkin Aatrox l'a tuée, mais Atreus a survécu. Il porte désormais les armes du dieu mort et combat toutes les puissances divines.",
      adv: "Atreus, guerrier [[rahoraks|Ra'Horak]] obstiné, gravit Targon avec son frère d'armes Pylas, qui mourut au sommet. La [[manifestations|Manifestation]] de la Guerre, Pantheon, le possédait pour traquer les [[darkin|Darkin]] quand {{Aatrox}} la tua. Atreus se releva, trancha le bras d'Aatrox avec la lance du dieu et devint un nouveau Pantheon, mortel, ennemi de tous les êtres surnaturels."
    },
    bio: {
      origines: {
        deb: "Atreus n'était pas le meilleur guerrier, mais il se relevait toujours. Avec son ami Pylas, il a escaladé Targon.",
        adv: "Nommé d'après une étoile de la constellation de la Guerre, il rejoignit les Ra'Horaks. Après une embuscade de barbares que la Manifestation du Soleil refusa de punir, Pylas et lui voulurent prendre le pouvoir des Manifestations."
      },
      evenements: {
        deb: "Au sommet, la Manifestation de la Guerre l'a choisi et a pris le contrôle de son corps. Elle a été tuée par le Darkin Aatrox.",
        adv: "Jugé indigne, Atreus resta prisonnier de son esprit pendant que la Manifestation chassait les Darkin. Près de Targon, Aatrox transperça Pantheon et arracha la constellation de la Guerre au ciel. Atreus, réveillé, cracha au visage du Darkin, qui le laissa mourir."
      },
      aujourdhui: {
        deb: "Il a survécu, a vaincu Aatrox et combat maintenant les dieux et les démons pour protéger les mortels.",
        adv: "Soigné par Iula, la veuve de Pylas, il comprit que les mortels doivent se battre. Quand Aatrox poussa des barbares vers Targon, il se dressa pour les défendre et lui trancha le bras. L'étoile de la Guerre se ralluma. Il s'oppose désormais aux Manifestations, aux Transfigurés et aux démons."
      }
    },
    nouvelles: [
      { slug: 'pantheon-color-story', titre: 'À ceux qui sont tombés', auteur: '', resume: "Racontée par Pantheon : il bondit dans les ruines de Nerimazeth pour aider des Ra'Horaks et repense à Atreus, à Pylas et à ceux qui se battent en sachant qu'ils vont mourir." },
      { slug: 'in-battle-broken', titre: 'Au combat, brisé', auteur: '', resume: "Iula, veuve de Pylas, recueille Atreus blessé dans sa ferme. Entre colère et deuil partagé, elle l'aide à se relever." }
    ],
    relations: [
      { id: 'Aatrox', type: 'ennemi', hors: true, phrase: "Le Darkin qui a tué la Manifestation de la Guerre, et dont Atreus a tranché le bras." }
    ],
    univers: ['Aatrox', 'AurelionSol', 'Leona'],
    flous: [
      "La biographie ne dit pas ce qu'est devenu Aatrox après avoir perdu son bras."
    ]
  },

  Soraka: {
    slug: 'soraka', region: 'mount-targon', faction: null,
    resume: {
      deb: "Soraka est un être céleste descendu des étoiles pour soigner les mortels. Elle a compris qu'il valait mieux les laisser choisir leur destin que de le corriger. Elle vit près du mont Targon.",
      adv: "Entité du royaume céleste incarnée pour réparer la « tapisserie » du destin, Soraka découvrit dans le chaos des mortels une beauté nouvelle. Elle guide désormais plutôt qu'elle ne corrige. Des légendes parlent d'elle en Freljord, à Zaun et en Ionia ; elle vit sur les pics occidentaux de Targon auprès d'une tribu de [[vastayas|Vastayas]]."
    },
    bio: {
      origines: {
        deb: "Les êtres des étoiles s'inquiétaient de voir les mortels devenir imprévisibles. L'une d'eux est descendue sur Terre : Soraka.",
        adv: "Elle prit un corps de chair, que la magie de ses veines brûlait, pour arracher les « nœuds » du destin et soigner ce qui était brisé."
      },
      evenements: {
        deb: "Elle a vu la cruauté des mortels, mais aussi leur bonté. Elle a compris qu'ils créaient leurs propres chemins.",
        adv: "Dans les guerres et les cités, elle vit les mortels briser les fils du destin, puis discerna un motif nouveau, né de leurs choix. Elle cessa de vouloir imposer le modèle céleste."
      },
      aujourdhui: {
        deb: "Elle vit près de Targon et enseigne les soins à une tribu de Vastayas.",
        adv: "Elle sait qu'elle ne peut sauver ceux qui ne le veulent pas, mais continue d'essayer. Nul ne sait pourquoi elle vit si près de la grande montagne."
      }
    },
    nouvelles: [
      { slug: 'soraka-color-story', titre: 'Entre la terre et les étoiles', auteur: '', resume: "Sur les pentes de Targon, Soraka reçoit autour d'un thé une jeune fille qui veut gravir la montagne, et lui parle franchement des raisons de ceux qui ont atteint le sommet." }
    ],
    relations: [],
    univers: ['AurelionSol', 'Syndra', 'Warwick'],
    flous: [
      "Sa biographie ne la qualifie pas de Manifestation : elle parle d'une « entité céleste »."
    ]
  },

  Taric: {
    slug: 'taric', region: 'mount-targon', faction: null,
    resume: {
      deb: "Taric était un soldat de Demacia qui aimait la beauté du monde plus que la discipline. Puni pour avoir abandonné son poste, il a gravi le mont Targon et est devenu la Manifestation du Protecteur.",
      adv: "Noble demacien, ami de {{Garen}}, Taric servait aussi chez les [[illuminateurs|Illuminateurs]] et admirait l'art et la nature. Promu au [[detachement-hardi|Détachement hardi]], il s'y sentit à l'étroit ; il abandonna son poste et son unité périt. Garen le condamna à la Couronne de Pierre : gravir Targon. Au sommet, il devint la [[manifestations|Manifestation]] du Protecteur, le « Bouclier de Valoran »."
    },
    bio: {
      origines: {
        deb: "Taric venait d'une famille de soldats de Demacia. Il aimait aussi aider les gens, l'art et la nature.",
        adv: "Il aidait les malades, reconstruisait des maisons et sculptait des monuments à la [[protectrice-ailee|Protectrice ailée]]. Pour lui, une œuvre d'art comme la vie d'un étranger méritait d'être protégée. Il combattit aux côtés du jeune Garen."
      },
      evenements: {
        deb: "Il a abandonné son poste et ses compagnons sont morts. Pour le sauver de l'exécution, Garen l'a condamné à escalader Targon.",
        adv: "Affecté au capitaine-épée du Détachement, il s'éloigna dans les ruines d'un temple ; l'unité fut massacrée. Garen, nouveau capitaine-épée, lui imposa la Couronne de Pierre, d'ordinaire une porte d'exil. Taric la prit au sérieux : pendant l'ascension, des visions le montrèrent sauvant ce qu'il aimait."
      },
      aujourdhui: {
        deb: "Au sommet, une apparition lui a confié un rôle : protéger le monde entier.",
        adv: "Une apparition faite d'étoiles lui annonça qu'il serait le Bouclier de Valoran. Manifestation du Protecteur, il accepte avec joie de garder le monde."
      }
    },
    nouvelles: [
      { slug: 'taric-color-story', titre: 'Le visiteur indésirable', auteur: '', resume: "Un court monologue de Taric devant un champ de bataille : il sait qu'il ne peut sauver ceux qui courent à leur perte." },
      { slug: 'the-face-in-her-stars', titre: 'Le visage dans ses étoiles', auteur: '', resume: "Un·e jeune Solari, doué·e pour la protection, doute de sa voie de guerrier·e et de ses sentiments pour son ami·e Shorin. L'histoire de Taric l'aide à écouter son cœur avant l'ascension." }
    ],
    relations: [
      { id: 'Garen', type: 'allie', phrase: "Son ami, qui l'a condamné à la Couronne de Pierre pour lui éviter l'exécution." }
    ],
    univers: ['Garen', 'Leona', 'Diana', 'Zoe'],
    flous: [
      "La biographie ne dit pas ce que Taric faisait dans les ruines du temple quand son unité a été tuée."
    ]
  },

  Zoe: {
    slug: 'zoe', region: 'mount-targon', faction: null,
    resume: {
      deb: "Zoé était une fillette espiègle de Targon. La Manifestation du Crépuscule l'a choisie presque au hasard. Elle voyage dans l'espace et le temps et s'est liée d'amitié avec le dragon Aurelion Sol.",
      adv: "Jeune [[rakkor|Rakkorane]] distraite et farceuse, Zoé fut choisie sans épreuve par la [[manifestations|Manifestation]] du Crépuscule, séduite par son insouciance. Elle traverse les dimensions et le temps à volonté. Elle s'est attachée à {{AurelionSol}}, que d'autres Manifestations ont asservi, et l'imprévisibilité de ce qu'elle annonce inquiète les mystiques."
    },
    bio: {
      origines: {
        deb: "Zoé séchait les cours et faisait des bêtises. Poursuivie par ses professeurs, elle a été choisie par la Manifestation du Crépuscule.",
        adv: "Coincée au bord d'une falaise, elle se vit proposer six objets ; elle choisit le ballon et le fit rebondir sur les prêtres. La Manifestation, qui n'avait plus vu pareille insouciance depuis son hôte précédent, à la fin de la Grande guerre des [[darkin|Darkin]], ouvrit pour elle un portail."
      },
      evenements: {
        deb: "Pour elle, un an a passé ; pour le monde, des siècles. Elle a voyagé dans le temps pour voir ce qu'elle avait manqué.",
        adv: "Elle assista, à sa façon, à la chute de Mordekaiser (« le gros méchant en armure »), à la destruction des Îles bénies, à une « guerre pour les pierres scintillantes » et à la fondation d'une nation austère près d'une « forêt pas drôle »."
      },
      aujourdhui: {
        deb: "Elle s'est fait un ami : le dragon des étoiles Aurelion Sol. Elle veut le protéger.",
        adv: "Rejetée par les autres Manifestations, elle découvrit Aurelion Sol, humilié par elles avec une relique qui draine son pouvoir. Elle a juré de le protéger ; il a cessé de menacer de la détruire. Ce qu'elle présage reste inconnu, même d'elle."
      }
    },
    nouvelles: [
      { slug: 'zoe-color-story', titre: 'Découvrez Zoé', auteur: '', resume: "Zoé plonge à travers un portail vers une boutique de gâteaux, s'amuse dans un village et laisse derrière elle, sans vraiment le remarquer, un nuage de destruction." }
    ],
    relations: [
      { id: 'AurelionSol', type: 'allie', hors: true, phrase: "Le dragon cosmique qu'elle a juré de protéger, et qui a renoncé à la menacer." }
    ],
    univers: ['AurelionSol', 'Pantheon'],
    flous: [
      "La « guerre pour les pierres scintillantes » et la nation près de la « forêt pas drôle » font sans doute allusion aux Guerres runiques et à Demacia, mais la biographie ne les nomme pas.",
      "La biographie dit elle-même que personne ne sait si ses liens avec Aurelion Sol relèvent du caprice ou d'autre chose."
    ]
  }
};
