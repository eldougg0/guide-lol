// Lore des champions d'Ionia (2/2 : de Maître Yi à Zed), rédigé avec nos propres mots à partir des
// biographies officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const JOURNAL = { slug: 'vastaya-field-journal', titre: "Journal d'exploration en territoire vastaya, par Eduard Santangelo", auteur: '', resume: "Le carnet, souvent comique, d'un écrivain de Piltover parti observer les [[vastayas]] du nord d'Ionia. Il accumule théories douteuses et maladresses, jusqu'à finir prisonnier et réclamer une rançon à son éditeur… qui lui répond par quelques pièces et un biscuit rassis." };
const PAIN = { slug: 'piece-of-shadow-cake', titre: 'Magie, cristal et morceaux de pain', auteur: '', resume: "Xayah mène sa tribu à l'assaut d'un temple qui abrite un [[quinlon]], ces cercles de pierres qui contiennent la magie d'Ionia. Rakan s'inquiète pour une boulangère humaine qu'il apprécie ; Xayah, qui lui fait confiance, l'avait déjà prévenue de fuir." };
const ARBATUBE = { slug: 'rakan-color-story', titre: 'Rien ne rime avec arbatube', auteur: '', resume: "Racontée par Rakan, plus occupé par ses plumes et ses chansons que par le plan de Xayah : une mission contre un monastère-forteresse, qui se termine dans les bras l'un de l'autre sur leur refrain « Nous ne sommes pas comme eux »." };
const SANS_FOURREAU = { slug: 'a-sword-without-a-sheath-story', titre: 'Une lame sans fourreau', auteur: '', resume: "Un court texte du point de vue de Yone : il se souvient de la graine d'érable offerte à son frère et se prépare, convaincu de sa culpabilité, à partir à l'aube capturer Yasuo." };

export default {
  MasterYi: {
    slug: 'masteryi', region: 'ionia', faction: 'wuju',
    resume: {
      deb: "Maître Yi est le dernier maître du Wuju, un art de l'épée ionien. Les Noxiens ont détruit son village pendant la guerre. Il a pris pour élève Wukong et voyage avec lui.",
      adv: "Prodige du village caché de [[wuju|Wuju]], dans la province de [[bahrl|Bahrl]], Yi a brisé la tradition d'isolement pour défendre Ionia, si vite qu'on le disait « homme qui valait une armée ». En représailles, Noxus a anéanti son village par un feu chimique. Dernier praticien de son art, il a retrouvé un sens à sa vie en formant {{MonkeyKing|Wukong}}."
    },
    bio: {
      origines: {
        deb: "Yi a grandi dans un village caché de la montagne, où l'on enseignait un art de l'épée secret, le Wuju. Il était très doué.",
        adv: "Fils de forgerons, il s'entraînait à l'épée avec sa mère et récitait de la poésie avec son père. Le village l'appelait le « jeune maître ». Mais les fondateurs du Wuju jugeaient leurs techniques trop sacrées pour verser le sang, et il lui était interdit de descendre de la montagne."
      },
      evenements: {
        deb: "Quand Noxus a envahi Ionia, Yi est parti combattre. Pour se venger, les Noxiens ont brûlé son village et tué tous ses habitants.",
        adv: "Voyant la fumée des villes conquises, il choisit le peuple d'Ionia plutôt que la tradition et ses condisciples le suivirent jusqu'à [[navori|Navori]]. Les commandants noxiens remontèrent jusqu'au village et le détruisirent en une nuit par un incendie chimique. Après la guerre, Yi revint seul parmi les ruines."
      },
      aujourdhui: {
        deb: "Un Vastaya singe, Kong, l'a défié encore et encore, puis lui a demandé de lui enseigner le Wuju. Yi en a fait son élève, Wukong. Ils voyagent ensemble.",
        adv: "Rongé par le deuil, il doutait de pouvoir préserver seul tout un héritage, jusqu'à ce que Kong, de la tribu [[shimon|Shimon]], le défie jour après jour. Il en fit son disciple, lui offrit un bâton enchanté et le titre de Wukong. Tous deux parcourent Ionia, et Yi cherche à mériter son titre de « maître »."
      }
    },
    nouvelles: [
      { slug: 'masteryi-color-story', titre: 'Retour au foyer', auteur: '', resume: "Yi revient au village de Wuju et en entretient les ruines jour après jour, en sachant qu'il devra un jour purifier définitivement les lieux par le feu. Pas encore." }
    ],
    relations: [
      { id: 'MonkeyKing', type: 'mentor', phrase: "Kong l'a défié pendant des semaines avant de devenir son élève ; Yi l'a nommé Wukong." }
    ],
    univers: ['MonkeyKing', 'Singed'],
    flous: [
      "Les biographies de Yi et de Wukong ne racontent pas leur rencontre de la même façon : celle de Wukong ajoute un pari et le récit de Yi sur son passé.",
      "Univers lie Yi à {{Singed}}. La biographie de Singed raconte qu'il a conçu pour Noxus un feu alchimique utilisé en Ionia, mais aucune des deux biographies ne dit que c'est ce feu qui a détruit Wuju."
    ]
  },

  Rakan: {
    slug: 'rakan', region: 'ionia', faction: 'vastayas-rebelles',
    resume: {
      deb: "Rakan est un Vastaya oiseau, danseur et charmeur. Il a d'abord voulu faire aimer la magie aux humains par ses spectacles, puis il a rejoint Xayah, qu'il aime, dans sa rébellion pour les Vastayas.",
      adv: "Lhotla de l'île de [[qaelin|Qaelin]], Rakan croyait pouvoir faire aimer la magie aux mortels, ce qui lui valut d'être traité de [[mu-takl|mu'takl]]. Las de n'être qu'un amuseur, il a rencontré {{Xayah}} au festival de [[vlonqo|Vlonqo]] et s'est joint à sa rébellion. Fiancés, ils se battent pour rendre aux [[vastayas|Vastayas]] leurs terres, même s'il reste plus indulgent qu'elle envers les humains."
    },
    bio: {
      origines: {
        deb: "Rakan est né dans une tribu vastaya qui perdait ses terres à cause des humains. Il pensait pouvoir convaincre les humains de respecter la magie.",
        adv: "Les colonies humaines bloquaient la magie sauvage dont les [[lhotla|Lhotlas]] avaient besoin, et les traités étaient brisés. Contre les isolationnistes, Rakan voulut faire voir aux mortels la beauté de la magie. Considéré comme un mu'takl, il quitta la tribu."
      },
      evenements: {
        deb: "Il a chanté et dansé dans les fêtes de village pendant des années, puis a rencontré Xayah. Elle lui a appris que leur tribu avait perdu ses terres, et il l'a suivie.",
        adv: "Après des années de spectacles, il comprit que les humains ne voyaient en lui qu'un amuseur. Au festival des moissons de Vlonqo, Xayah resta insensible à son charme. En apprenant que les Lhotlas avaient perdu leurs dernières terres, il hurla de colère et la supplia de le prendre avec elle."
      },
      aujourdhui: {
        deb: "Rakan et Xayah forment un duo inséparable et sont fiancés. Ils combattent ensemble pour les Vastayas.",
        adv: "Ses entrées spectaculaires distraient l'ennemi pendant que Xayah frappe. Ils se sont fiancés au beau milieu d'une bagarre de taverne. Lui croit que certains humains peuvent être rachetés, elle non ; il compte sur leur amour pour surmonter ces différences."
      }
    },
    nouvelles: [PAIN, ARBATUBE, JOURNAL],
    relations: [
      { id: 'Xayah', type: 'amoureux', phrase: "Sa fiancée et partenaire de combat ; elle lui a donné une raison d'être." }
    ],
    univers: ['Xayah', 'Zed'],
    flous: []
  },

  Sett: {
    slug: 'sett', region: 'ionia', faction: null,
    resume: {
      deb: "Sett est le patron du milieu criminel ionien. Fils d'une Vastaya et d'un combattant noxien qui l'a abandonné, il a gagné des combats d'arène, puis pris le contrôle de l'arène elle-même.",
      adv: "Rejeté par les [[vastayas|Vastayas]] comme par les humains, l'« homme-barbare » est devenu Roi de l'arène en espérant y affronter son père, un combattant noxien qui avait abandonné sa famille. Il s'est ensuite emparé de l'arène par la force et en a fait la base d'un empire clandestin, profitant de la soif de violence née de la guerre."
    },
    bio: {
      origines: {
        deb: "Sett est né d'une mère vastaya et d'un père humain venu de Noxus. Les deux communautés les rejetaient. Un jour, son père a disparu.",
        adv: "Sa naissance fit exiler la famille par la communauté vastaya de sa mère. Les humains se taisaient seulement par crainte de son père, redouté dans les arènes. Quand celui-ci disparut, les moqueries se déchaînèrent et Sett apprit à répondre avec ses poings. Sa mère lui fit promettre de ne jamais aller dans les arènes."
      },
      evenements: {
        deb: "Il est allé à l'arène pour retrouver son père et a appris qu'il était parti faire fortune ailleurs. Furieux, Sett s'est mis à combattre et est devenu le champion de l'arène.",
        adv: "Dans une arène pleine de soldats noxiens, il apprit que son père avait racheté son contrat pour des combats plus lucratifs à l'autre bout du monde. Il demanda à combattre et, sans formation, écrasa ses adversaires jusqu'à devenir le Roi de l'arène, tout en cachant à sa mère d'où venait l'argent."
      },
      aujourdhui: {
        deb: "Sett a pris de force la direction de l'arène. Il dirige aujourd'hui des activités illégales et règle lui-même les problèmes avec ses poings.",
        adv: "Quand l'organisateur noxien refusa de lui céder l'arène, Sett ferma les portes et le fit changer d'avis à coups de poing. Les Ioniens, nouvellement habitués à la guerre, affluèrent. Il gouverne son empire d'argent et de vice d'une main de fer."
      }
    },
    nouvelles: [
      { slug: 'sett-color-story', titre: 'Mauvaise nouvelle', auteur: '', resume: "Racontée par Sett : une soirée chargée à l'arène, un problème réglé à sa manière, puis une visite à sa mère, à qui il fait croire qu'il construit un orphelinat." }
    ],
    relations: [],
    univers: ['Alistar', 'Draven'],
    flous: [
      "La biographie ne nomme pas le père de Sett et ne dit pas où il est parti.",
      "Univers lie Sett à {{Draven}} et à {{Alistar}}, mais sa biographie n'explique pas ces liens."
    ]
  },

  Shen: {
    slug: 'shen', region: 'ionia', faction: 'ordre-kinkou',
    resume: {
      deb: "Shen est le chef de l'ordre Kinkou, qui protège l'équilibre entre le monde matériel et le monde des esprits. Son meilleur ami, Zed, a trahi l'ordre et tué son père.",
      adv: "Fils du Grand Maître [[kusho|Kusho]], Shen a grandi avec {{Zed}} comme un frère. Après le coup d'État de Zed et la mort de son père, il est devenu l'Œil du crépuscule et a reconstruit l'[[ordre-kinkou|ordre Kinkou]], fidèle à l'impartialité. Il a formé {{Akali}}, qui l'a quitté, et doute de pouvoir rétablir l'équilibre."
    },
    bio: {
      origines: {
        deb: "Shen était destiné à diriger l'ordre Kinkou. Il s'entraînait avec Zed, son meilleur ami. Ensemble, avec son père, ils ont capturé le tueur Jhin.",
        adv: "Né dans une grande famille du nord de [[navori|Navori]], il apprit les trois principes de l'ordre : la Taille de l'arbre, la Poursuite du soleil et l'Observation des étoiles. Avec Zed et Kusho, il traqua le Démon doré pendant des années ; il trouvait que {{Jhin}} méritait pire que la prison, mais accepta le choix de son père."
      },
      evenements: {
        deb: "Pendant l'invasion, Zed a quitté l'ordre pour combattre. Il est revenu prendre le temple et a tué le père de Shen. Shen est devenu le nouveau chef.",
        adv: "Shen suivit l'attentisme de Kusho face à Noxus. Revenu d'une mission, il découvrit le putsch : Zed avait pris le temple et tué Kusho. Shen mena les survivants dans les montagnes, prit l'épée spirituelle et le titre de son père, et choisit de reconstruire plutôt que de se venger."
      },
      aujourdhui: {
        deb: "Shen a formé Akali, mais elle a quitté l'ordre. Il doute de lui, mais continue de protéger l'équilibre.",
        adv: "Il lutte contre sa haine de Zed et ses doutes de chef. Quand Akali, devenue Poing des ombres, a rejeté son enseignement, il l'a laissée partir. Entre deux combats dans le [[royaume-spirituel|royaume spirituel]], il se demande combien de temps on peut marcher dans deux mondes."
      }
    },
    nouvelles: [
      { slug: 'shen-color-story', titre: 'Neutralité absolue', auteur: '', resume: "Shen enquête sur un naufrage attribué à un esprit. Il découvre qu'un saint homme exploite des esprits, et c'est son sabre d'acier, pas sa lame spirituelle, qu'il finit par tirer." },
      { slug: 'jhin-color-story', titre: "L'homme à la canne d'acier", auteur: '', resume: "Du point de vue de Jhin : il prépare un meurtre comme une œuvre en quatre temps, puis sème des indices pour attirer Shen et Zed, ensemble, jusqu'au Festival du Lotus du [[col-jyom|col de Jyom]]." },
      { slug: 'bow-and-kunai', titre: "L'arc et le kunai", auteur: '', resume: "Une longue nouvelle sur le [[ordre-kinkou|Kinkou]] reconstruit : Akali, Mayym et une jeune archère, Faey, entre entraînement, mission et liens de famille. Elle se termine sur Akali qui regarde sa mère consoler son élève, un souvenir qu'elle n'a pas elle-même." }
    ],
    relations: [
      { id: 'Zed', type: 'ennemi', phrase: "Son frère d'entraînement, devenu le meurtrier de son père ; une trêve fragile les lie depuis la guerre." },
      { id: 'Akali', type: 'mentor', phrase: "Son élève la plus douée, qui a fini par rejeter son enseignement et quitter l'ordre." },
      { id: 'Kennen', type: 'allie', phrase: "Le Cœur de la tempête, qui a soutenu l'ordre quand son autorité vacillait." },
      { id: 'Jhin', type: 'ennemi', phrase: "Le tueur qu'il a aidé à capturer et qui cherche à l'attirer de nouveau." }
    ],
    univers: ['Kennen', 'Akali', 'Zed', 'Jhin'],
    flous: [
      "La biographie de Shen dit qu'il a appris à Akali l'art de la furtivité ; celle d'Akali insiste plutôt sur l'enseignement de Kennen. Les deux ont pu la former."
    ]
  },

  Syndra: {
    slug: 'syndra', region: 'ionia', faction: null,
    resume: {
      deb: "Syndra est une mage très puissante. Son professeur a voulu limiter ses pouvoirs ; elle l'a tué. Ionia l'a endormie, mais elle s'est réveillée pendant la guerre et refuse désormais d'être contrôlée.",
      adv: "Enfant de [[navori|Navori]], Syndra a révélé une magie d'énergie négative en flétrissant un arbre sacré. Confiée au prêtre Konigen sur l'île de [[fae-lor|Fae'lor]], elle découvrit qu'il étouffait ses pouvoirs et le tua. L'[[esprit-ionia|Esprit d'Ionia]] la plongea dans un sommeil magique ; réveillée pendant la guerre, elle s'est élevée dans une tour au-dessus de sa prison."
    },
    bio: {
      origines: {
        deb: "Petite, Syndra était souvent grondée. Un jour, des enfants se sont moqués d'elle. Sa colère a créé des boules d'énergie noire qui ont tué un arbre sacré.",
        adv: "Taquinée par son frère Evard, elle se réfugiait sous le saule fantôme, arbre sacré du village. Quand les enfants l'y suivirent pour se moquer d'elle, sa colère jaillit en orbes noirs qui aspirèrent la vie de l'arbre. Les villageois chassèrent sa famille."
      },
      evenements: {
        deb: "Un prêtre, Konigen, devait lui apprendre à contrôler sa magie. Elle a découvert qu'il bloquait ses pouvoirs exprès. Furieuse, elle l'a tué et a détruit le temple.",
        adv: "Sur Fae'lor, elle perdait sa magie au fil des ans ; Konigen avoua la brider pour son bien, jugeant que sa négativité dépassait ses capacités. Trahie, elle le tua et siphonna la magie de l'île. L'Esprit d'Ionia ouvrit la roche : des racines l'entraînèrent dans un bassin qui l'endormit."
      },
      aujourdhui: {
        deb: "Pendant la guerre, des gens l'ont réveillée, pour la tuer ou pour l'utiliser contre Noxus. Elle les a tous attaqués et vit dans une tour qui flotte dans le ciel.",
        adv: "Le monde l'oublia. Pendant la guerre contre Noxus, ses anciens gardiens la réveillèrent, certains pour la tuer, d'autres pour s'en servir. Elle se retourna contre tous, arracha les murs de la forteresse bâtie sur sa prison et éleva une tour vers les cieux. On ne la contrôlera plus jamais."
      }
    },
    nouvelles: [
      { slug: 'the-dreaming-pool', titre: 'La Fontaine des rêves', auteur: '', resume: "Une longue nouvelle autour du bassin magique où Syndra fut endormie : une jeune fille en colère, puis un certain Kalan face à une prophétesse et à un choix terrible." }
    ],
    relations: [],
    univers: ['Irelia', 'Karma'],
    flous: [
      "La biographie dit que Syndra fut éveillée pendant la guerre, sans préciser à quel moment ni par qui exactement.",
      "Les sources ne disent pas combien de temps elle a dormi : seulement « une éternité »."
    ]
  },

  Varus: {
    slug: 'varus', region: 'ionia', faction: null,
    resume: {
      deb: "Varus est un Darkin, un ancien guerrier divin devenu monstre, enfermé dans un arc. Il a pris le corps de deux chasseurs ioniens qui s'aimaient, et ils luttent encore contre lui.",
      adv: "Archer de l'ancienne [[shurima]] devenu [[transfigures|Transfiguré]] puis [[darkin]], Varus fut enfermé dans son arc et enterré dans un temple au-dessus de Pallas, en Ionia. Pendant l'invasion noxienne, deux chasseurs, Valmar et Kai, y furent fusionnés en un seul corps. Le Darkin veut faire taire leurs âmes et retrouver les siens."
    },
    bio: {
      origines: {
        deb: "Il y a des milliers d'années, Varus gardait un temple de l'empire de Shurima. Il est resté à son poste même quand sa famille était attaquée, et les dieux-guerriers l'ont accueilli parmi eux.",
        adv: "Gardien d'un temple des états de l'est, il resta fidèle à son serment pendant la guerre contre [[icathia|Icathia]], au lieu de rentrer défendre sa famille. L'Ost des Transfigurés l'accueillit pour ce sacrifice. Obsédé par sa vengeance contre les Icathiens et les horreurs du [[neant|Néant]], il se pervertit."
      },
      evenements: {
        deb: "Devenu un Darkin, il a semé la mort pendant des siècles. Une reine l'a enfermé dans son arc et l'a fait enterrer dans un temple d'Ionia.",
        adv: "Pendant la [[guerre-darkin|guerre des Darkin]], son arc cristallin abattit de nombreux chefs ennemis. Des mages humains et des chasseurs vastayas au service d'une reine de [[valoran|Valoran]] l'emprisonnèrent dans son arc ; la reine à l'armure dorée s'en servit pourtant pour gagner, puis, devenue monstrueuse, le fit enterrer dans un puits au-dessus du village de [[pallas|Pallas]]."
      },
      aujourdhui: {
        deb: "Pendant l'invasion noxienne, deux chasseurs blessés sont entrés dans le temple. L'arc les a fusionnés en un seul corps : Varus était libre.",
        adv: "Valmar porta son compagnon Kai, mortellement blessé, dans le sanctuaire en espérant le guérir. Le Darkin les fusionna en un corps capable de le libérer. Humain et Darkin se disputent depuis le contrôle ; Kai et Val espèrent que leur amour vaincra sa haine."
      }
    },
    nouvelles: [
      { slug: 'varus-color-story', titre: 'Sur les traces des Darkin', auteur: '', resume: "Dans un Shurima qu'il ne reconnaît pas, Varus suit une piste jusqu'à un vieux temple à moitié détruit, à la recherche d'une « sœur » darkin qu'il ne trouve pas." }
    ],
    relations: [],
    univers: ['Aatrox', 'Kayn'],
    flous: [
      "La « reine à l'armure dorée » qui a emprisonné Varus n'est pas nommée dans sa biographie.",
      "La biographie dit qu'aucun monastère d'Ionia n'a gardé trace de ces événements : elle les présente sur le mode « on raconte »."
    ]
  },

  MonkeyKing: {
    slug: 'monkeyking', region: 'ionia', faction: 'wuju',
    resume: {
      deb: "Wukong est un Vastaya singe farceur. Chassé de sa tribu pour une mauvaise blague, il a fini par devenir l'élève de Maître Yi, qui lui a appris le Wuju.",
      adv: "Kong, Vastaya facétieux de la tribu [[shimon|Shimon]], a été exilé pour une farce de trop. Autoproclamé « Roi des singes », il a défié Maître Yi jusqu'à lui demander de l'enseigner. Devenu Wukong, il voyage avec lui pour combattre l'injustice."
    },
    bio: {
      origines: {
        deb: "Kong vivait dans une tribu calme et sage. Un jour, il a fait croire qu'un dragon arrivait pour brûler la forêt. La tribu l'a chassé.",
        adv: "Les Shimon voient la vie comme une ascension vers la sagesse et croient devenir des pierres à leur mort. Impulsif et farceur, Kong annonça faussement l'arrivée d'un dragon élémentaire et rit de voir sa tribu fuir. Elle l'exila."
      },
      evenements: {
        deb: "Il défiait les humains en se disant invaincu. Après la guerre, il a cherché les maîtres du Wuju et n'a trouvé que Yi, qui le battait sans effort.",
        adv: "Il se fit appeler « Roi des singes » et multiplia les duels et les ruses, jusqu'à être pourchassé par un bourreau noxien dans l'arrière-pays de [[zhyun|Zhyun]]. Caché jusqu'au départ des envahisseurs, il découvrit les dégâts et chercha les maîtres du Wuju. Il défia chaque jour le dernier d'entre eux, Yi, puis le supplia de l'enseigner."
      },
      aujourdhui: {
        deb: "Il a gagné un duel contre Yi par la ruse. Yi lui a raconté son passé et lui a donné un bâton magique et le nom de Wukong.",
        adv: "Il gagna un pari en trompant Yi avec un mannequin de paille dans un champ de fleurs ; Yi lui avoua sa culpabilité pour la destruction de Wuju. Kong comprit qu'il voulait défendre les Shimon. Yi lui offrit un bâton du forgeron Doran et le nom de Wukong. Ensemble, ils combattent l'injustice que Noxus a laissée en Ionia."
      }
    },
    nouvelles: [
      { slug: 'monkeyking-color', titre: 'Rapide et stupide', auteur: '', resume: "Racontée par Wukong : il agace Yi, fonce sans réfléchir pour sauver un vieillard… et Yi finit par admettre qu'il avait raison." },
      JOURNAL
    ],
    relations: [
      { id: 'MasterYi', type: 'mentor', phrase: "Le dernier maître du Wuju, qui lui a appris la patience et lui a donné le nom de Wukong." }
    ],
    univers: ['MasterYi', 'Ahri'],
    flous: [
      "Les biographies de Wukong et de Yi racontent leur rencontre de façon un peu différente ; nous gardons les deux versions sans trancher."
    ]
  },

  Xayah: {
    slug: 'xayah', region: 'ionia', faction: 'vastayas-rebelles',
    resume: {
      deb: "Xayah est une Vastaya rebelle. Les humains ont pris les terres de sa tribu, et elle se bat avec ses plumes tranchantes pour les reprendre. Elle est fiancée à Rakan.",
      adv: "Lhotla comme {{Rakan}}, Xayah a vu les humains briser les traités et capter la magie d'Ionia avec les [[quinlon|quinlons]]. Surnommée la « Corneille violette », elle est devenue une figure de la rébellion [[vastayas|vastaya]]. Elle se méfie de tous les humains, contrairement à Rakan, qu'elle aime."
    },
    bio: {
      origines: {
        deb: "Enfant, Xayah aimait les chants anciens des héros vastayas. Mais les humains prenaient peu à peu les terres de sa tribu.",
        adv: "Fille de la tribu [[lhotla|Lhotla]], elle écoutait son père chanter l'époque où la magie coulait librement sur [[qaelin|Qaelin]]. Elle vit les ambassadeurs signer des traités vite brisés, et les humains utiliser les quinlons pour contrôler la magie autour de leurs colonies."
      },
      evenements: {
        deb: "Quand sa tribu a été chassée, Xayah est devenue une combattante. Elle a rencontré Rakan, un chanteur qu'elle trouvait ridicule, mais qui l'a suivie.",
        adv: "Les Lhotlas se replièrent puis furent chassés et devinrent nomades. Xayah rejoignit les Vastayas révoltés et laissa une traînée de cadavres de bastion en bastion. À [[vlonqo|Vlonqo]], elle prit d'abord Rakan pour un simple [[mu-takl|mu'takl]], puis fut surprise par sa colère en apprenant le sort de la tribu, et l'accepta pour ses talents de diversion."
      },
      aujourdhui: {
        deb: "Xayah et Rakan sont inséparables et rallient de nombreux Vastayas à leur cause.",
        adv: "Elle est tombée amoureuse de lui malgré elle. Depuis l'invasion, les Ioniens, surtout ceux de [[navori|Navori]] et l'[[ordre-ombre|Ordre de l'ombre]], sont plus agressifs, ce qui pousse beaucoup de Vastayas à les rejoindre. Ensemble, ils veulent reprendre les Terres premières."
      }
    },
    nouvelles: [
      PAIN, JOURNAL, ARBATUBE,
      { slug: 'xayah-color-story', titre: "L'évasion de Puboe", auteur: '', resume: "Racontée par Xayah : une mission de sauvetage où Rakan, comme toujours, n'écoute pas le plan mais joue la diversion. Elle se termine sur le serment qu'ils se sont fait à la cascade d'Aphae." }
    ],
    relations: [
      { id: 'Rakan', type: 'amoureux', phrase: "Son fiancé et partenaire, qu'elle jugeait ridicule avant de l'aimer." }
    ],
    univers: ['Rakan', 'Zed'],
    flous: []
  },

  Yasuo: {
    slug: 'yasuo', region: 'ionia', faction: null,
    resume: {
      deb: "Yasuo est un épéiste qui maîtrise le vent. Accusé à tort du meurtre de son maître, il a fui et a tué son propre frère, Yone, qui le poursuivait. Il vit avec cette culpabilité.",
      adv: "Élève de l'Ancien [[souma|Souma]], dernier maître de la technique du vent, Yasuo quitta son poste pendant l'invasion ; Souma fut tué et on l'accusa. Fugitif, il tua son frère {{Yone}}. Il apprit plus tard que la mort de Souma était un accident causé par {{Riven}}, puis retrouva Yone revenu d'entre les morts. Il voyage désormais, rongé par la culpabilité."
    },
    bio: {
      origines: {
        deb: "Yasuo a grandi avec son demi-frère Yone, qui le protégeait. Très doué, il est devenu l'élève et le garde du corps d'un vieux maître du vent.",
        adv: "Fils d'un père de passage, souvent traité d'erreur, il était inséparable de son demi-frère Yone. Il suivit Yone à l'école d'armes et attira l'attention de Souma. D'abord réticent, il accepta de devenir son apprenti et son garde du corps après que Yone lui eut offert une graine d'érable, symbole d'humilité."
      },
      evenements: {
        deb: "Pendant la guerre, il a quitté son maître pour aller se battre. À son retour, le maître était mort et on l'a accusé. En fuyant, il a dû combattre Yone et l'a tué.",
        adv: "Laissé en arrière pour protéger les anciens, il abandonna son poste la nuit où l'armée noxienne approchait, mais ne trouva qu'un champ de cadavres souillé par quelque chose de surnaturel. Accusé du meurtre de Souma, tué par la technique du vent, il s'enfuit en combattant. Yone le retrouva ; Yasuo le blessa à mort, et Yone mourut sans le pardonner."
      },
      aujourdhui: {
        deb: "Il a appris que la mort de son maître était un accident. Plus tard, il a retrouvé Yone, revenu d'entre les morts. Il a quitté Ionia, toujours rongé par la culpabilité.",
        adv: "Dans les montagnes, il forma la jeune Shurimienne Taliyah et lui donna la graine d'érable. Revenu au village, il apprit au tribunal que Riven avait causé la mort de Souma par accident. Au festival de la [[fleur-spirituelle|Fleur spirituelle]], un [[azakana|azakana]] l'attaqua ; un voyageur masqué le sauva : Yone, qui lui donna une amère bénédiction. Yasuo est parti vers une nouvelle aventure."
      }
    },
    nouvelles: [
      { slug: 'yasuo-color-story', titre: 'Fraternité', auteur: '', resume: "Racontée par Yasuo : il croise un garçon en pleurs rejeté par son grand frère et, malgré la voix qui lui dit de passer son chemin, l'aide à réparer ce lien." },
      { slug: 'confessions-of-a-broken-blade-act-1-story', titre: "Confessions d'une lame brisée : Partie 1", auteur: '', resume: "Riven, devenue fermière en Ionia chez un vieux couple, est appelée à un tribunal qui rouvre l'affaire de la mort de l'Ancien Souma." },
      { slug: 'confessions-of-a-broken-blade-act-2-story', titre: "Confessions d'une lame brisée : Partie 2", auteur: '', resume: "Au procès, une magie fait apparaître les ombres du passé. Riven ne supporte plus sa culpabilité et avoue avoir tué l'Ancien et bien d'autres." },
      { slug: 'confessions-of-a-broken-blade-act-3-story', titre: "Confessions d'une lame brisée : Partie 3", auteur: '', resume: "Un étranger à capuche examine les preuves ; le tribunal rend sa décision et Riven l'accepte, accueillie comme une fille par le couple qui l'avait recueillie." },
      { slug: 'the-road-to-ruin-story', titre: 'Le chemin de la ruine', auteur: '', resume: "Un court texte de Yasuo sur les anciens amis qui l'ont traqué, le dernier étant son frère, et sur sa décision de ne plus fuir." },
      { slug: 'bird-and-branch-story', titre: "L'oiseau et la branche", auteur: '', resume: "Taliyah, évadée des Noxiens, rencontre Yasuo dans les montagnes enneigées. Ils s'apprennent l'un à l'autre, puis se séparent : elle repart avec la graine d'érable." },
      SANS_FOURREAU
    ],
    relations: [
      { id: 'Yone', type: 'famille', phrase: "Son demi-frère, qu'il a tué en duel avant de le retrouver revenu d'entre les morts." },
      { id: 'Taliyah', type: 'mentor', phrase: "La jeune Shurimienne qu'il a formée dans les montagnes d'Ionia." }
    ],
    univers: ['Yone', 'Taliyah', 'Riven'],
    flous: [
      "Les sources utilisées ne disent pas ce qui s'est passé exactement la nuit de la mort de Souma, ni ce qu'a décidé le tribunal à propos de Riven au-delà de la nouvelle « Confessions d'une lame brisée »."
    ]
  },

  Yone: {
    slug: 'yone', region: 'ionia', faction: null,
    resume: {
      deb: "Yone est le grand frère de Yasuo. Tué par lui en duel, il est revenu du monde des esprits avec un masque de démon impossible à enlever. Il chasse désormais ces démons, les azakana.",
      adv: "Disciple modèle, Yone traqua son demi-frère {{Yasuo}}, qu'il croyait coupable du meurtre de leur maître, et mourut sous sa lame. Dans le [[royaume-spirituel|royaume spirituel]], il tua un [[azakana|azakana]] avec son propre sabre et revint parmi les vivants, son visage couvert d'un masque. Il chasse les azakana pour comprendre ce qu'il est devenu."
    },
    bio: {
      origines: {
        deb: "Yone était sérieux et protecteur. Il veillait sur son petit frère Yasuo et l'a encouragé à accepter l'enseignement d'un grand maître.",
        adv: "Marqué par la mort de son père, il endossa tôt le rôle de protecteur. À l'école d'armes, il perfectionnait l'escrime double ; il offrit à Yasuo une graine d'érable pour qu'il accepte l'enseignement de l'Ancien [[souma|Souma]], tout en doutant du choix du maître."
      },
      evenements: {
        deb: "Pendant la guerre, le maître a été tué et Yasuo s'est enfui. Yone l'a poursuivi et ils se sont battus. Yasuo l'a tué.",
        adv: "Parti combattre Noxus, il apprit à son retour que Souma avait été tué par sa propre technique et que Yasuo avait fui. Se jugeant responsable, il le traqua ; la maîtrise du vent l'emporta. Dans le royaume spirituel, un azakana au sabre rouge l'attaqua ; Yone le lui arracha et le pourfendit."
      },
      aujourdhui: {
        deb: "Il est revenu vivant, mais avec un masque de démon sur le visage. Il apprend le nom des démons pour les rendre inoffensifs.",
        adv: "Revenu dans le monde des mortels avec le sabre rouge et un masque soudé à son visage, il voit les azakana, qui se nourrissent de négativité avant de dévorer leurs hôtes. Connaître le nom d'un azakana le réduit à un masque inerte. Yone ignore quand celui qu'il porte se réveillera, et cherche son nom."
      }
    },
    nouvelles: [
      { slug: 'yone-color-story', titre: 'Esprit à la dérive', auteur: '', resume: "Un garçon, Andu, fuit dans la nuit une créature qui se nourrit de son désespoir. Un étranger masqué la vainc et laisse à l'enfant le masque inoffensif qu'elle est devenue." },
      SANS_FOURREAU
    ],
    relations: [
      { id: 'Yasuo', type: 'famille', phrase: "Son demi-frère cadet, qu'il a traqué et qui l'a tué ; il l'a ensuite sauvé d'un azakana et lui a donné une amère bénédiction." }
    ],
    univers: ['Yasuo', 'Lillia'],
    flous: [
      "La biographie de Yone ne raconte pas ses retrouvailles avec Yasuo ; c'est celle de Yasuo qui les décrit.",
      "Univers lie Yone à {{Lillia}} sans que leurs biographies expliquent ce lien."
    ]
  },

  Yunara: {
    slug: 'yunara', region: 'ionia', faction: 'ordre-kinkou',
    courte: "La biographie officielle de Yunara n'est pas un récit suivi : ce sont des fragments de son journal, retrouvés dans des ruines et commentés par un traducteur. Voici ce qu'on peut en tirer, avec prudence.",
    resume: {
      deb: "Yunara est une ancienne guerrière de l'ordre Kinkou. Elle garde un temple dans le monde des esprits et combat les démons qui s'en approchent. On la connaît par des fragments de son journal.",
      adv: "Acolyte de l'[[ordre-kinkou|ordre Kinkou]] devenue Poing des ombres, Yunara a juré de protéger un mystérieux « temple du crépuscule » dans le [[royaume-spirituel|royaume spirituel]]. Armée de la relique [[aion-erna|Aion Er'na]], elle repousse les [[azakana|azakana]] attirés par ce que le temple abrite. Ce qu'on sait d'elle vient de fragments retrouvés à [[koeshin|Koeshin]], traduits pour un certain « seigneur Vladimir »."
    },
    bio: {
      origines: {
        deb: "Ses parents l'ont confiée très jeune à l'ordre Kinkou. Elle a été formée par le maître Lao.",
        adv: "Confiée enfant à l'ordre, elle connaissait ses serments par cœur. Le Kinkou était alors dirigé par la grande maîtresse Bhinan, {{Kennen}} et le maître des ombres Lao, qui la prépara à la guerre."
      },
      evenements: {
        deb: "Pendant une guerre, son maître Lao a été tué par une ennemie immortelle. Yunara est devenue Poing des ombres, puis a dû laisser ce rôle pour garder un temple.",
        adv: "Lors d'une guerre contre des « êtres déchus », Lao fut tué sous ses yeux par une adversaire immortelle ; le traducteur y voit de l'[[hemomancie|hémomancie]], sans certitude. Devenue Poing des ombres, elle dut céder ce rôle après la guerre et jurer de protéger le temple du crépuscule, où Bhinan lui dit que nul ne pourrait la suivre."
      },
      aujourdhui: {
        deb: "Dans le monde des esprits, elle s'entraîne, combat des démons et reste fidèle à son devoir.",
        adv: "Seule dans le royaume spirituel, elle s'entraîne avec l'Aion Er'na et combat les azakana. Elle a eu une vision, ou un souvenir : la poursuite de « l'Éventail » et d'un [[darkin|Darkin]] sur une montagne, puis une silhouette inconnue dans le temple. Elle ne sait pas l'interpréter."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Kennen', type: 'allie', phrase: "L'un des trois dirigeants du Kinkou quand elle en était acolyte, selon les notes du traducteur." }
    ],
    univers: ['XinZhao', 'Kennen'],
    flous: [
      "Les fragments ne sont pas datés : on ne sait pas de quelle « guerre » parle Yunara, ni combien de temps elle a passé dans le royaume spirituel.",
      "Le traducteur qui commente le texte écrit pour un « seigneur Vladimir » ; la biographie ne dit pas s'il s'agit du champion {{Vladimir}}.",
      "L'identité de l'adversaire immortelle qui a tué Lao, de « l'Éventail » et de l'être abrité dans le temple n'est pas donnée.",
      "Univers lie Yunara à {{XinZhao}}, sans explication dans les sources utilisées."
    ]
  },

  Zed: {
    slug: 'zed', region: 'ionia', faction: 'ordre-ombre',
    resume: {
      deb: "Zed est le maître de l'Ordre de l'ombre. Ancien élève de l'ordre Kinkou, il a trouvé une magie interdite, tué son maître et pris le temple pour combattre Noxus sans pitié.",
      adv: "Disciple prodige de [[kusho|Kusho]] et frère d'armes de {{Shen}}, Zed fut marqué par la capture de {{Jhin}}, qu'on l'empêcha de tuer. Il ouvrit une boîte interdite qui lui donna la magie des ombres, tua son maître et fonda l'[[ordre-ombre|Ordre de l'ombre]]. Pour lui, seule compte la victoire d'Ionia."
    },
    bio: {
      origines: {
        deb: "Zed a été élevé dans l'ordre Kinkou. Il était très doué et grandissait comme un frère avec Shen, le fils du maître.",
        adv: "Introduit au temple par Kusho, il surpassait ses camarades mais se sentait éclipsé par Shen, plus équilibré. Il participa à la chasse au Démon doré ; quand Kusho lui interdit de tuer Jhin, il en garda un profond ressentiment, nourri par la menace noxienne."
      },
      evenements: {
        deb: "Il a ouvert une boîte secrète pleine de magie noire. Il a quitté l'ordre pour combattre Noxus, puis il est revenu, a tué Kusho et a pris le temple.",
        adv: "Dans les catacombes du temple, il ouvrit une boîte noire réservée aux maîtres et fut envahi d'ombres et de mépris pour les faibles. Kusho refusant d'attaquer Noxus, Zed partit lever une armée, impitoyable même envers les Vastayas d'allégeance douteuse. Il revint prendre la boîte : Kusho déposa les armes, Zed le tua et ses guerriers massacrèrent le Kinkou."
      },
      aujourdhui: {
        deb: "Zed a recueilli Kayn, un enfant soldat noxien. Il a conclu une trêve fragile avec Shen et ferait tout pour qu'Ionia triomphe.",
        adv: "Ses disciples se couvrent de tatouages d'ombre et combattent avec leurs reflets. Après le massacre de l'[[epool|Epool]], il recueillit {{Kayn}}, en qui il voit l'avenir de l'ordre. Une trêve précaire le lie au Kinkou depuis la guerre, sans réconciliation avec Shen."
      }
    },
    nouvelles: [
      { slug: 'jhin-color-story', titre: "L'homme à la canne d'acier", auteur: '', resume: "Du point de vue de Jhin : il prépare un meurtre comme une œuvre en quatre temps, puis sème des indices pour attirer Shen et Zed, ensemble, jusqu'au Festival du Lotus du [[col-jyom|col de Jyom]]." },
      { slug: 'kayn-color-story', titre: 'La lame venue du fond des âges', auteur: '', resume: "Sous une [[noxtoraa]] entourée de soldats morts, Kayn trouve la faux darkin. Elle lui parle ; il la saisit et menace son compagnon d'ordre, Nakuri." }
    ],
    relations: [
      { id: 'Shen', type: 'ennemi', phrase: "Son frère d'entraînement, dont il a tué le père ; une trêve fragile remplace la réconciliation." },
      { id: 'Kayn', type: 'mentor', phrase: "L'enfant soldat qu'il a recueilli à l'Epool et en qui il voit l'avenir de l'ordre." },
      { id: 'Akali', type: 'ennemi', phrase: "Son coup d'État a chassé Akali et sa famille du temple." },
      { id: 'Kennen', type: 'ennemi', phrase: "Le Cœur de la tempête, qui a maintenu le Kinkou en vie après le coup d'État." },
      { id: 'Jhin', type: 'ennemi', phrase: "Le tueur qu'il voulait exécuter ; Jhin a attaqué son Ordre Yánléi." }
    ],
    univers: ['Shen', 'Akali', 'Kennen', 'Gangplank', 'Jhin', 'Kayn'],
    flous: [
      "La biographie ne dit pas ce que contenait exactement la boîte noire ni d'où venait sa magie.",
      "Univers lie Zed à {{Gangplank}} sans explication dans sa biographie."
    ]
  }
};
