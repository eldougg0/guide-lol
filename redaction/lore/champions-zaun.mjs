// Lore des champions de Zaun, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

export default {
  Blitzcrank: {
    slug: 'blitzcrank', region: 'zaun', faction: null,
    resume: {
      deb: "Blitzcrank est un robot de nettoyage abandonné, réparé par Viktor avec un cristal Hextech. Il est devenu conscient et protège Zaun à sa manière, parfois un peu trop énergique.",
      adv: "Golem à vapeur conçu pour nettoyer les déchets toxiques de [[zaun]], usé puis jeté, Blitzcrank fut ranimé par {{Viktor}} grâce à un cristal [[hextech|Hextech]] de Shurima. Il se mit à apprendre, jusqu'au seuil de la conscience. Menacé de destruction après avoir rasé une usine polluante, il est parti seul servir les Zauniens."
    },
    bio: {
      origines: {
        deb: "Des robots nettoyaient les quartiers pollués de Zaun. L'un d'eux, usé par les produits toxiques, a été jeté.",
        adv: "Des golems mécaniques travaillaient sur les sites les plus dangereux pour rendre Zaun aux humains. L'un d'eux, rongé par les produits caustiques, cessa de fonctionner et fut abandonné."
      },
      evenements: {
        deb: "Viktor l'a réparé avec un cristal magique. Le robot, appelé Blitzcrank, s'est mis à apprendre et à parler aux gens. Un jour, il a détruit une usine qui polluait.",
        adv: "Viktor y implanta un cristal Hextech shurimien. Nommé Blitzcrank pour les arcs électriques qui le parcouraient, le golem travailla mieux que les autres et se mit à improviser. Viktor ne parvint jamais à reproduire cet exploit. Chargé de nettoyer un quartier, Blitzcrank détruisit l'usine responsable de la pollution, propriété d'un [[barons-chimie|Baron de la chimie]]."
      },
      aujourdhui: {
        deb: "Le propriétaire de l'usine voulait qu'on le détruise. Blitzcrank est parti avant, et il aide les Zauniens tout seul.",
        adv: "Le baron exigea sa destruction ; Viktor, qui le voyait comme un être vivant, préparait sa fuite, mais Blitzcrank était déjà parti. Autonome, il s'améliorerait lui-même et patrouille Zaun pour l'aider à devenir la plus grande cité de Valoran."
      }
    },
    nouvelles: [
      { slug: 'blitzcrank-color-story', titre: 'Ensemble', auteur: '', resume: "Racontée par Blitzcrank : un accident sur l'Ascenseur Rugissant, entre Piltover et Zaun, et l'aide qu'il apporte aux passagers, avant de saluer un petit garçon." }
    ],
    relations: [
      { id: 'Viktor', type: 'mentor', phrase: "Son créateur, qui l'a ranimé avec un cristal Hextech et voulait le protéger." }
    ],
    univers: ['Orianna', 'Viktor'],
    flous: [
      "La biographie de Viktor, écrite autrement, ne mentionne pas Blitzcrank."
    ]
  },

  DrMundo: {
    slug: 'drmundo', region: 'zaun', faction: null,
    resume: {
      deb: "Dr. Mundo n'est pas médecin : c'est un ancien homme de main devenu fou dans un asile. Il se prend pour un docteur et « soigne » les gens avec des méthodes terrifiantes.",
      adv: "Homme de main jovial d'un [[barons-chimie|Baron de la chimie]], il fut interné par son patron à l'asile d'[[osweld|Osweld]]. Les traitements expérimentaux l'ont rendu énorme, presque indestructible et amnésique. Prenant sa camisole pour une blouse, il s'est cru médecin, a « opéré » tout l'asile puis son ancien patron."
    },
    bio: {
      origines: {
        deb: "Il travaillait pour un baron du crime de Zaun. Son patron l'a fait enfermer dans un asile pour l'exemple.",
        adv: "Nul ne se souvient de son vrai nom. Homme de main étonnamment amical, il finit par froisser son patron, qui le fit interner à Osweld, connu pour ses thérapies inhumaines."
      },
      evenements: {
        deb: "À l'asile, on lui a fait subir des traitements horribles. Il a perdu la mémoire, est devenu violet et énorme, et s'est cru médecin.",
        adv: "Nerfs mis à vif, lobes pelés, médicaments à haute dose : il gagna en muscles et perdit la mémoire. Lisant de travers les mots brodés sur sa camisole, il se donna un nom et un métier. Quand le baron revint le chercher, tout l'asile gisait démembré."
      },
      aujourdhui: {
        deb: "Il a « soigné » son ancien patron, sans succès. Depuis, il cherche des patients dans les rues de Zaun.",
        adv: "Une balle ne l'arrêta qu'un instant : sa chair se referma. Il ligota le baron pour l'opérer, sans succès, puis sortit dans Zaun, persuadé que la ville déborde de malades à soigner."
      }
    },
    nouvelles: [
      { slug: 'drmundo-color-story', titre: 'Respecter les malades', auteur: '', resume: "Une journée de « consultations » de Mundo dans les rues de Zaun, du point de vue d'un médecin convaincu de bien faire." },
      { slug: 'medikul-jernel', titre: 'Journol du doctueur Mundo', auteur: '', resume: "Le journal, plein de fautes, de Mundo : patients introuvables, infirmière peu professionnelle et grande fierté de son travail." }
    ],
    relations: [],
    univers: ['Ekko'],
    flous: [
      "Le nom du Baron de la chimie qu'il servait n'est pas donné."
    ]
  },

  Ekko: {
    slug: 'ekko', region: 'zaun', faction: null,
    resume: {
      deb: "Ekko est un jeune génie de Zaun. Avec un cristal brisé, il a construit un appareil qui lui permet de remonter un peu le temps. Il l'utilise pour protéger ses amis et sa ville.",
      adv: "Prodige zaunien, Ekko a trouvé un éclat de cristal [[hextech|Hextech]] dans un laboratoire détruit. Sa [[clepsydre-zero|clepsydre-zéro]] lui permet de rembobiner de courts instants. Fier de Zaun, il rêve que sa ville surpasse Piltover et protège ses amis, sa famille et ses rues."
    },
    bio: {
      origines: {
        deb: "Ekko construisait des machines avant de savoir marcher. Ses parents travaillaient dur pour qu'il réussisse un jour à Piltover, mais lui aimait Zaun.",
        adv: "Ses parents, Inna et Wyeth, s'usaient dans des usines polluées pour lui offrir un avenir à Piltover. Ekko, lui, admirait l'énergie et l'ingéniosité de Zaun et grandissait avec une bande d'enfants des rues, entre les Marchés limitrophes et le [[puisard|Puisard]]."
      },
      evenements: {
        deb: "Il a trouvé un morceau de cristal magique. En jouant avec, il a ouvert une faille dans le temps. Il a appris à s'en servir pour revenir quelques secondes en arrière.",
        adv: "Dans les ruines d'un laboratoire, il trouva un éclat de cristal ; une expérience provoqua une fracture temporelle où il vit ses « échos ». Il la referma et construisit un appareil. En escaladant la tour du [[vieux-mordeur|Vieux Mordeur]], il remonta le temps à de nombreuses reprises pour sauver un ami tombé."
      },
      aujourdhui: {
        deb: "Des gens puissants s'intéressent à lui, mais il ne pense qu'à ses amis, sa famille et Zaun.",
        adv: "Sa machine attire l'attention des personnes les plus puissantes et dangereuses des deux cités. Ekko rêve de voir Zaun éclipser Piltover ; il n'a pas encore de plan, mais il a « tout le temps qu'il faut »."
      }
    },
    nouvelles: [
      { slug: 'ekko-color-story', titre: 'Berceuse', auteur: '', resume: "Après une journée de sauvetages répétés, Ekko rentre chez lui et rembobine plusieurs fois le moment où ses parents rentrent du travail, juste pour le revivre." }
    ],
    relations: [
      { id: 'Zeri', type: 'allie', phrase: "Dans la nouvelle de Zeri, elle le sauve des hommes des barons et il lui propose de faire équipe." }
    ],
    univers: ['Jinx', 'Camille', 'Vi', 'Viktor', 'Caitlyn', 'Jayce', 'Janna'],
    flous: [
      "La biographie ne dit pas qui cherchait les autres fragments du cristal dans le laboratoire détruit.",
      "La biographie du jeu ne parle pas de {{Jinx}}, même si Univers les relie. Dans la série Arcane, ce sont des amis d'enfance devenus adversaires (voir la section Arcane plus haut)."
    ]
  },

  Janna: {
    slug: 'janna', region: 'zaun', faction: null,
    resume: {
      deb: "Janna est un esprit du vent qui protège Zaun depuis des siècles. Elle est apparue pour sauver des milliers de personnes lors d'une catastrophe, et les Zauniens la vénèrent toujours.",
      adv: "Esprit du vent prié par les marins, Janna (du shurimien « Jan'ahrem », gardien) protège depuis des siècles la cité qui deviendrait [[zaun]], du temps où elle s'appelait [[oshra-vazaun|Oshra Va'Zaun]]. Quand le creusement d'un canal fit s'effondrer des quartiers entiers, elle retint les eaux. Les Zauniens portent toujours son médaillon d'oiseau bleu."
    },
    bio: {
      origines: {
        deb: "Les marins priaient le vent. Ils disaient voir un oiseau bleu ou une jeune femme volante qui calmait la mer. On l'a appelée Janna.",
        adv: "Un oiseau bleu ou une femme flottant sur l'eau, bâton à la main, apparaissait aux marins dans le besoin. Le port d'Oshra Va'Zaun lui éleva des sanctuaires. Intégré à l'empire de [[shurima]], il vit ses statues détruites par un décret contre les « fausses idoles », mais beaucoup la prièrent en secret."
      },
      evenements: {
        deb: "Les habitants de la ville l'ont peu à peu oubliée. Puis un grand canal a provoqué un effondrement, et des milliers de gens ont été emportés par l'eau. Janna est venue les sauver.",
        adv: "Après la chute de l'empire, elle protégea la ville des guerres des [[transfigures|Transfigurés]]. Siècle après siècle, la cité voulut percer l'isthme d'un canal reliant les mers de Valoran et de Shurima ; les prières cessèrent. Un jour, les quartiers bâtis sur le fleuve Pilt sombrèrent : Janna prit forme physique, tint les eaux à distance et dispersa les fumées."
      },
      aujourdhui: {
        deb: "Les Zauniens ne l'ont plus jamais oubliée. Elle protège toujours ceux qui lui demandent humblement de l'aide.",
        adv: "Des milliers de gens moururent, mais beaucoup furent sauvés. Malgré le [[gris-zaunien|Gris]] et les [[barons-chimie|Barons de la chimie]], ses fidèles portent le médaillon de l'oiseau bleu, certains qu'elle ne les abandonnera jamais."
      }
    },
    nouvelles: [
      { slug: 'janna-color-story', titre: 'Respire', auteur: '', resume: "Une jeune Zaunienne, lasse du mépris des Piltoviens, voit un riche client méprisant déposé dans une flaque par une brise bien opportune." },
      { slug: 'zaun-cityironglass', titre: 'La ville de fer et de verre', auteur: '', resume: "Deux frères zauniens, Wyn et Nico, grimpent clandestinement vers Piltover avec leurs amis. L'aventure tourne mal, mais ils rentrent chez eux, punis et heureux d'être vivants." }
    ],
    relations: [],
    univers: ['Ekko', 'Jinx', 'Vi', 'Urgot'],
    flous: [
      "La biographie ne date pas le cataclysme du canal ; elle le place des siècles après la chute de Shurima.",
      "La nature exacte de Janna (esprit, divinité, autre) n'est pas précisée."
    ]
  },

  Jinx: {
    slug: 'jinx', region: 'zaun', faction: null,
    resume: {
      deb: "Jinx est une criminelle zaunienne folle et joyeuse qui adore tout faire exploser. Elle provoque sans cesse Piltover, et surtout Vi, sans qu'on sache pourquoi.",
      adv: "Ancienne jeune Zaunienne inventive qui ne trouvait pas sa place, Jinx sème le chaos à Piltover par des « farces » de plus en plus dangereuses. Elle signe ses crimes de messages pour {{Vi}} et a échappé au piège tendu avec {{Caitlyn}} aux [[coffres-ecliptiques|Coffres écliptiques]]. Son vrai but reste un mystère."
    },
    bio: {
      origines: {
        deb: "Avant, c'était une jeune fille douée de ses mains. Personne ne sait comment elle est devenue Jinx.",
        adv: "Certains se souviennent d'une jeune Zaunienne relativement innocente, habile et pleine d'idées, qui ne s'intégrait pas. Personne ne sait comment elle est devenue la Gâchette folle."
      },
      evenements: {
        deb: "Elle a commencé par des farces contre les riches de Piltover. Puis elle s'est montrée sur chaque crime et a provoqué Vi.",
        adv: "Animaux lâchés pendant la [[fete-progres|Fête du progrès]], ponts couverts de pyromâcheurs, panneaux déplacés : elle visait l'ordre de la ville. Vexée qu'on accuse d'autres gangs, elle se montra, armée d'un lance-roquettes à tête de requin, et signa ses méfaits de graffitis pour Vi. Zaun se divisa entre admirateurs et inquiets."
      },
      aujourdhui: {
        deb: "Elle a annoncé un casse dans une banque. Vi et Caitlyn l'attendaient, mais elle était déjà cachée à l'intérieur et s'est échappée.",
        adv: "Elle annonça son casse aux Coffres écliptiques avec une caricature de Vi. Le jour venu, elle était cachée dans une caisse de pièces ; la bataille ravagea les lieux et Jinx disparut. Elle inspire des imitateurs et reste une épine dans le pied de Piltover."
      }
    },
    nouvelles: [
      { slug: 'jinx-color-story', titre: 'Invitée surprise', auteur: '', resume: "Déguisée en invitée d'un mariage piltovien, Jinx s'ennuie… jusqu'à trouver dans l'observatoire du comte Sandvik un engin volant, qu'elle s'empresse de voler." }
    ],
    relations: [
      { id: 'Vi', type: 'rival', phrase: "Elle la provoque à chaque crime, sans que l'on sache pourquoi." },
      { id: 'Caitlyn', type: 'ennemi', phrase: "La shérif qui a tenté de la piéger aux Coffres écliptiques." }
    ],
    univers: ['Caitlyn', 'Vi', 'Ekko'],
    flous: [
      "La raison de son obsession pour Vi n'est pas donnée. Les biographies du jeu suggèrent un lien sans dire qu'elles sont sœurs. Dans la série Arcane, en revanche, elles sont sœurs (voir la section Arcane plus haut).",
      "Personne, dans les sources utilisées, ne sait d'où viennent ses armes."
    ]
  },

  Renata: {
    slug: 'renataglasc', region: 'zaun', faction: 'barons-chimie',
    resume: {
      deb: "Renata Glasc est une riche cheffe d'entreprise de Zaun. Ses parents, des soigneurs, ont été tués. Elle a bâti un empire et prépare en secret un plan pour contrôler tout le monde.",
      adv: "Fille d'alchimistes charitables tués dans un incendie commandité par des clans piltoviens, Renata a fondé les Industries Glasc et s'est imposée parmi les [[barons-chimie|Barons de la chimie]]. Admirée pour ses dons pendant une catastrophe, elle cache dans chacun de ses produits la formule de ses parents, prête à soumettre ceux qui l'utilisent. Son but : les [[portes-du-soleil|Portes du Soleil]]."
    },
    bio: {
      origines: {
        deb: "Ses parents soignaient les pauvres gratuitement, et Renata avait souvent faim. Elle a trouvé comment faire payer les riches pour financer les soins.",
        adv: "Sans don pour l'alchimie mais pleine d'idées, elle fit payer les patients riches pour financer les autres. Ses parents dépensaient tout dans une formule pour prolonger la vie, qui rendait les patients suggestibles et violents."
      },
      evenements: {
        deb: "Des riches de Piltover ont fait brûler la maison de ses parents, qui sont morts. Renata a perdu un bras. Elle a juré d'avoir argent et pouvoir.",
        adv: "Des chefs de clan de Piltover, craignant pour leurs profits, soudoyèrent des gendarmes : la maison brûla, ses parents moururent et elle perdit un bras. Elle bâtit ensuite un empire en échangeant aides et emplois contre loyauté, puis en s'attachant à vie de jeunes génies zauniens. Les Industries Glasc se répandirent dans tout Zaun."
      },
      aujourdhui: {
        deb: "Elle est riche et admirée à Piltover comme à Zaun. Mais ses produits cachent une formule dangereuse qu'elle peut libérer quand elle veut.",
        adv: "Lors d'un nuage toxique, elle distribua respirateurs et filtres et gagna la loyauté de Zaun, puis les étagères de Piltover. Chaque produit Glasc renferme une cache de la formule, prête à s'ouvrir sur commande. Celle qui contrôle les Portes du Soleil contrôle le commerce, et elle compte bien les obtenir."
      }
    },
    nouvelles: [
      { slug: 'renataglasc-color-story', titre: "Pile à l'heure", auteur: '', resume: "Une soirée minutée de Renata : un gala à Piltover, une subordonnée importune… et, à l'heure prévue, la salle de bal d'un baron rival explose." }
    ],
    relations: [],
    univers: ['Camille', 'Ekko', 'Viktor', 'Zeri'],
    flous: [
      "Les clans piltoviens qui ont fait tuer ses parents ne sont pas nommés."
    ]
  },

  Singed: {
    slug: 'singed', region: 'zaun', faction: null,
    resume: {
      deb: "Singed est un chimiste fou. Chassé de Piltover, il fait à Zaun des expériences horribles. Il a créé pour Noxus une arme de feu chimique utilisée en Ionia, et il a transformé Warwick en monstre.",
      adv: "Brillant étudiant de l'université de Piltover, méprisé pour son mépris de l'[[hextech|Hextech]], Singed s'est installé à Zaun et vend ses talents à n'importe qui. Pour Emystan, de Noxus, il a créé un feu alchimique qui a empoisonné la terre d'Ionia. Il cherche désormais à transformer la chair, comme avec {{Warwick}}, pour vaincre la mort."
    },
    bio: {
      origines: {
        deb: "Singed était un étudiant très doué de Piltover. Il critiquait la magie et l'Hextech. Privé d'argent, il a dû partir à Zaun.",
        adv: "Ses recherches en sciences naturelles étaient remarquables, mais l'université ne s'intéressait plus qu'à l'Hextech, qu'il jugeait une mode absurde. Ses financements coupés, il quitta Piltover pour Zaun."
      },
      evenements: {
        deb: "À Zaun, il a fait des expériences sur les humains et les animaux. Pour Noxus, il a créé un terrible feu chimique, utilisé en Ionia.",
        adv: "Il travailla pour l'industrie [[techno-chimie|techno-chimique]] naissante, fusionnant humains et animaux, et dopé de stimulants. Parmi ses clients, les [[traceurs|Traceurs]] de Noxus. Quand l'empire échouait en Ionia, Emystan lui commanda une arme inédite : un feu alchimique qui fractura la pierre et empoisonna la terre, au point d'écœurer même ses alliés."
      },
      aujourdhui: {
        deb: "Il vieillit, mais continue. Une de ses dernières créations, un mélange d'humain, d'animal et de machine, rôde dans Zaun.",
        adv: "Riche et libre, il sent le poids des ans. Une tentative de fusion entre animal, humain et machine a détruit son laboratoire et défiguré son visage ; le sujet rôde dans Zaun. Il veut maintenant apprendre à préserver la vie."
      }
    },
    nouvelles: [
      { slug: 'the-host', titre: "L'hôte", auteur: '', resume: "Les derniers instants d'un sujet d'expérience de Singed, qui se souvient de leur rencontre pendant que le chimiste enregistre ses réactions." },
      { slug: 'singed-thenightmare-story', titre: "Création d'un cauchemar", auteur: '', resume: "Le journal de Singed pendant la transformation d'un « meurtrier caché » en prédateur. Le sujet meurt… puis revient saccager le laboratoire." }
    ],
    relations: [
      { id: 'Warwick', type: 'ennemi', phrase: "Son sujet d'expérience, qu'il a transformé et cru mort ; Warwick est revenu dévaster son laboratoire." }
    ],
    univers: ['Warwick', 'Riven', 'MasterYi'],
    flous: [
      "La biographie de Singed ne dit pas où, en Ionia, son feu alchimique a été utilisé. Celle de {{Riven}} parle d'amphores fournies par « un alchimiste zaunien » au régiment d'Emystan, sans le nommer.",
      "La « fusion d'animal, d'humain et de machine » qui rôde dans Zaun n'est pas nommée ; il pourrait s'agir de Warwick, mais la biographie ne le dit pas."
    ]
  },

  Twitch: {
    slug: 'twitch', region: 'zaun', faction: null,
    courte: "La biographie officielle de Twitch tient en quelques lignes. On complète avec la nouvelle officielle, puis des pistes pour explorer Zaun.",
    resume: {
      deb: "Twitch est un rat mutant de Zaun, armé d'une arbalète chimique. Il vit dans les égouts, collectionne des déchets et rêve de faire tomber l'humanité.",
      adv: "Rat pestilentiel et paranoïaque des bas-fonds de [[zaun]], Twitch amasse des « trésors » que lui seul admire et bâtit un trône de déchets d'où il prépare la chute de l'humanité. Les rapports officiels le classent « extrêmement dangereux »."
    },
    bio: {
      origines: {
        deb: "Sa biographie ne dit pas d'où il vient : c'est un rat mutant né dans les bas-fonds de Zaun.",
        adv: "La biographie le décrit comme rat pesteux « de naissance » et mutant, sans expliquer sa mutation."
      },
      evenements: {
        deb: "Il fouille les égouts à la recherche d'objets qu'il trouve beaux et se fabrique un trône de déchets.",
        adv: "Armé d'une arbalète chimique, il n'a pas peur de se salir. Dans la nouvelle, un rapport d'enquête décrit une usine réduite en trou fumant et un témoin terrifié, à qui il a hurlé qu'on ne vole pas ce qui lui appartient."
      },
      aujourdhui: {
        deb: "Il est recherché, mais toujours en fuite.",
        adv: "Le rapport le décrit comme « en fuite, armé, extrêmement dangereux », avec cette consigne : ne pas l'attaquer."
      }
    },
    nouvelles: [
      { slug: 'twitch-color-story', titre: 'Ne pas attaquer', auteur: '', resume: "Un rapport d'incident d'une entreprise zaunienne sur la destruction d'une usine, avec le témoignage d'un survivant traumatisé et la fiche du suspect : un rat géant." }
    ],
    relations: [],
    univers: ['Zac'],
    flous: [
      "La biographie ne dit pas comment Twitch est devenu mutant.",
      "Univers lie Twitch à {{Zac}}, sans explication dans les sources utilisées."
    ]
  },

  Urgot: {
    slug: 'urgot', region: 'zaun', faction: null,
    resume: {
      deb: "Urgot était un bourreau de Noxus. Trahi et envoyé dans une prison-mine de Zaun, il en a pris le contrôle, s'est greffé des machines et terrorise les barons du crime.",
      adv: "Bourreau noxien, Urgot fut envoyé à Zaun sur une fausse mission pendant que {{Swain}} prenait le pouvoir, puis jeté dans les mines des [[oubliettes|Oubliettes]]. Il y découvrit que la douleur le rendait plus fort, prit la prison, remplaça son corps par des machines et la fit exploser. Il traque les [[barons-chimie|Barons de la chimie]] et éprouve faibles comme puissants."
    },
    bio: {
      origines: {
        deb: "Urgot était un bourreau de Noxus. Il croyait que la force devait régner et se pensait choisi pour cela.",
        adv: "Exécuteur des faibles, il incarnait le principe noxien de la force et se croyait un élu. Envoyé à Zaun contre un complot imaginaire, il comprit trop tard qu'on l'éloignait de la capitale pendant le coup de Swain."
      },
      evenements: {
        deb: "Capturé, il a été envoyé dans une mine-prison terrible. Il y est devenu plus fort, a pris le contrôle de la prison et l'a fait exploser.",
        adv: "Esclave des Oubliettes, il comprit devant la lame de la baronne Voss que la douleur l'avait endurci. Il chassa Voss, prit la prison, remplaça ses membres faibles par des machines et prêcha à des fidèles. Il tua un agent noxien venu lui demander de l'aide, déclencha une émeute et fit sauter un filon : la prison s'ouvrit, et des milliers de prisonniers s'enfuirent."
      },
      aujourdhui: {
        deb: "Il chasse les barons du crime. Les gendarmes de Piltover l'ont enfermé, mais aucune prison ne le garde longtemps.",
        adv: "Certains voient en lui un sauveur contre les barons, mais il éprouve tout le monde : seuls les « élus » survivent. Après ses attaques contre des clans piltoviens, les [[gendarmes-piltover|gendarmes]] l'ont enchaîné dans une cellule fortifiée, ce qui n'a fait qu'accroître sa légende."
      }
    },
    nouvelles: [
      { slug: 'urgot-color-story', titre: "Fils d'Ur", auteur: '', resume: "Un gamin des rues zauniennes raconte comment sa bande a croisé Urgot, qui a tué un baron et l'a laissé vivre pour qu'il témoigne : il a été « choisi »." }
    ],
    relations: [
      { id: 'Swain', type: 'ennemi', phrase: "Celui qui l'a fait éloigner de Noxus par une fausse mission pour prendre le pouvoir." }
    ],
    univers: ['Swain', 'Ekko', 'Camille', 'Darius'],
    flous: [
      "La biographie présente l'emprisonnement d'Urgot par les gendarmes comme récent ; elle laisse entendre qu'il pourrait s'évader, sans le dire."
    ]
  },

  Viktor: {
    slug: 'viktor', region: 'zaun', faction: 'glorieux-evolues',
    resume: {
      deb: "Viktor est un inventeur zaunien. Malade depuis l'enfance, il a voulu se soigner avec la technologie et a fini par transformer son propre corps. Il veut « améliorer » toute l'humanité, qu'elle le veuille ou non.",
      adv: "Zaunien malade, assistant de {{Heimerdinger}}, Viktor a créé l'[[hextech|Hextech]] avec {{Jayce}} selon sa biographie. Ses expériences sur le Cœur Hextech pour se guérir ont mal tourné. Sauvé par Jayce lors d'un attentat, puis guérisseur dans la basse-ville, il est revenu, après l'attaque de la garnison d'{{Ambessa}}, en héraut mécanique sans émotions de la « [[glorieux-evolues|Glorieuse évolution]] »."
    },
    bio: {
      origines: {
        deb: "Viktor est né pauvre à Zaun. La pollution l'a rendu malade et boiteux. Il était très intelligent, et Heimerdinger l'a pris comme assistant à Piltover.",
        adv: "Sa biographie est présentée comme un extrait du traité « Le prix du progrès » du professeur Cristobal [[lymere|Lymere]]. Né dans les profondeurs de Zaun, malade et boiteux, il rencontra enfant un docteur déchu qui lui apprit que le progrès a besoin de limites. Heimerdinger le fit entrer à l'[[academie-piltover|Académie]]."
      },
      evenements: {
        deb: "Avec son ami Jayce, il a inventé l'Hextech. Pour se guérir, il a utilisé une invention dangereuse, le Cœur Hextech. Blessé dans un attentat, il a été sauvé par Jayce, mais s'est éloigné de lui.",
        adv: "En triant des expériences interdites, il trouva des notes sur la maîtrise de la magie par la science et se lia à Jayce : ensemble, ils créèrent l'Hextech. Malade, il tenta de se soigner avec une matrice de runes, le Cœur Hextech, perdit son contrôle (avec des morts, selon l'Académie) et voulut faire pénitence. Blessé dans l'attentat contre le Conseil de Piltover, il fut sauvé par Jayce, et le Cœur le régénéra."
      },
      aujourdhui: {
        deb: "Il a soigné des gens à Zaun, qui l'ont suivi. Après une attaque noxienne, il est revenu sans émotions, décidé à faire évoluer l'humanité.",
        adv: "Son toucher glacial soignait et ôtait les émotions ; une communauté se forma autour de lui. Une garnison noxienne d'Ambessa Medarda l'attaqua. Viktor revint privé de peur, d'amour ou de haine, ses disciples réduits à des pantins, et veut sauver l'humanité d'elle-même par une Glorieuse évolution mondiale."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Jayce', type: 'rival', phrase: "Son ancien ami et partenaire ; leurs biographies racontent leur rupture de façon très différente." },
      { id: 'Heimerdinger', type: 'mentor', phrase: "Le professeur qui l'a fait entrer à l'Académie comme assistant." },
      { id: 'Blitzcrank', type: 'mentor', phrase: "Selon la biographie de Blitzcrank, Viktor l'a ranimé et a voulu le protéger." },
      { id: 'Ambessa', type: 'ennemi', phrase: "Sa garnison noxienne a attaqué la communauté que Viktor avait formée à Zaun." }
    ],
    univers: ['Jayce', 'Heimerdinger', 'Blitzcrank'],
    flous: [
      "La biographie de Viktor est un extrait de livre écrit par un personnage, qui dit lui-même manquer de sources : les archives sur Viktor auraient été « perdues ».",
      "Ce texte parle des événements « qui ont conduit à sa mort », puis de son retour : la biographie ne dit pas clairement s'il est mort.",
      "Elle est incompatible avec la biographie de {{Jayce}} (vol du cristal, armée de robots, corps jamais retrouvé) et ne parle pas de {{Blitzcrank}}. Nous ne tranchons pas."
    ]
  },

  Warwick: {
    slug: 'warwick', region: 'zaun', faction: null,
    resume: {
      deb: "Warwick était un homme. Le chimiste Singed l'a transformé en bête monstrueuse. Il a oublié qui il était et chasse les criminels de Zaun, attiré par l'odeur du sang.",
      adv: "Ancien criminel qui avait changé de nom pour une vie meilleure, Warwick fut transformé par {{Singed}} : pompes, griffes et une chambre qui lui injecte une rage chimique. Mort sur la table puis jeté, il s'est relevé en bête. Il a perdu presque tous ses souvenirs et traque désormais ceux qui sentent le sang, car il sait en être un lui-même."
    },
    bio: {
      origines: {
        deb: "Avant, c'était un gangster qui avait arrêté le crime et pris un autre nom. Il ne se souvient presque plus de cette vie.",
        adv: "Sous la fourrure se cache l'esprit d'un ancien gangster qui avait déposé les armes pour vivre mieux, sans échapper à son passé. Il ne se rappelle pas comment il est tombé entre les mains de Singed."
      },
      evenements: {
        deb: "Singed l'a opéré pendant des semaines pour en faire une bête. Warwick est mort, puis s'est réveillé transformé dans un charnier.",
        adv: "Singed lui greffa pompes et tuyaux, une main à griffes pneumatiques et une chambre reliée à ses nerfs, déclenchée par la colère ou la peur. Il voulait révéler « la bête » sous l'honnête homme. Warwick résista et mourut ; jeté dans un charnier du [[puisard|Puisard]], il revint à la vie, affamé de sang. Il se souvient seulement d'une petite fille criant un nom."
      },
      aujourdhui: {
        deb: "Au début, il tuait n'importe qui. Maintenant, il chasse surtout les criminels de Zaun.",
        adv: "Il tua d'abord au hasard, puis des fragments de passé revinrent : un homme barbu aux bras couturés, une lame ensanglantée, la fillette. Comprenant qu'il a toujours eu du sang sur les mains, il traque les meurtriers et les chefs de gang en qui il se reconnaît."
      }
    },
    nouvelles: [
      { slug: 'warwick-color-story', titre: "S'ils décident de fuir", auteur: '', resume: "Racontée par Warwick : il suit une jeune messagère d'un baron dans les Sentes Noires et se jette sur ses ennemis, sans savoir, une fois la rage passée, s'il l'a sauvée." }
    ],
    relations: [
      { id: 'Singed', type: 'ennemi', phrase: "Le chimiste qui l'a transformé et l'a laissé pour mort." }
    ],
    univers: ['Camille', 'Singed', 'Vayne'],
    flous: [
      "Ni son ancien nom, ni l'identité de la petite fille, ni celle de l'homme barbu ne sont données dans la biographie. Dans la série Arcane, Warwick est Vander, le père adoptif de {{Vi}} et de {{Jinx}} : la biographie du jeu ne le confirme pas.",
      "Univers lie Warwick à {{Vayne}} sans explication dans les sources utilisées."
    ]
  },

  Zac: {
    slug: 'zac', region: 'zaun', faction: null,
    resume: {
      deb: "Zac est une créature de gelée née d'une fuite toxique. Des scientifiques voulaient en faire une arme, mais deux d'entre eux l'ont élevé avec amour. Il aide maintenant les Zauniens.",
      adv: "Né d'un bassin de déchets [[techno-chimie|techno-chimiques]] dans le [[puisard|Puisard]], le « Zaunien Amorphe de Combat » devait devenir l'arme du [[barons-chimie|baron]] [[takeda|Saito Takeda]]. Deux chercheurs l'ont enlevé et élevé comme leur fils. Après leur meurtre par les hommes de Takeda, Zac vit dans les canalisations et aide ceux qui en ont besoin, sensible aux émotions de la ville."
    },
    bio: {
      origines: {
        deb: "Une fuite toxique a formé un bassin vivant. Des enfants ont remarqué qu'il renvoyait les cailloux. Des scientifiques l'ont emporté pour l'étudier.",
        adv: "Le « bassin qui renvoie les cailloux » attira des techno-chimistes qui le drainèrent. La matière réagissait aux stimuli : joyeuse si on la traitait bien, destructrice sinon. Le projet était financé par Takeda, qui voulait un combattant indestructible et obéissant."
      },
      evenements: {
        deb: "Deux chercheurs ont compris qu'il pensait. Ils l'ont emmené et l'ont élevé comme leur fils. Un baron a fini par les retrouver et les a fait tuer.",
        adv: "Deux chercheurs comprirent qu'il était conscient, lui enseignèrent le bien et le mal, puis l'enlevèrent pendant la [[fete-progres|Fête du progrès]]. Ils changèrent d'identité et vécurent des années heureuses à soigner et réparer. Takeda les retrouva ; ses truands les tuèrent. Arrivé trop tard, Zac les écrasa tous et détruisit des dizaines de maisons."
      },
      aujourdhui: {
        deb: "Zac a réparé ce qu'il avait cassé. Il vit dans les tuyaux de Zaun et aide les gens en difficulté.",
        adv: "Rongé de remords, il reconstruisit les maisons puis disparut dans les canalisations. Légende urbaine, il ressent les émotions de Zaun : souvent il aide, parfois, quand la ville est sombre, son apparition inquiète."
      }
    },
    nouvelles: [
      { slug: 'zac-color-story', titre: 'Protection', auteur: '', resume: "Racontée par Zac : à l'heure où les ouvriers rentrent chez eux, il savoure les émotions de la ville et soigne une femme blessée, au prix de ses forces." }
    ],
    relations: [],
    univers: ['Twitch'],
    flous: [
      "Les noms des deux chercheurs qui l'ont élevé ne sont pas donnés."
    ]
  },

  Zeri: {
    slug: 'zeri', region: 'zaun', faction: null,
    resume: {
      deb: "Zeri est une jeune Zaunienne qui produit de l'électricité avec ses émotions. Après un tremblement de terre causé par les barons du crime, elle se bat pour protéger son quartier.",
      adv: "Née dans une famille ouvrière soudée, Zeri génère une électricité liée à ses émotions. Quand des fouilles des [[barons-chimie|Barons de la chimie]] provoquèrent un séisme meurtrier à l'[[entresol|Entresol]], elle sauva des vies, puis s'attaqua seule aux barons. Vaincue, elle fut relevée par sa communauté, qui lui a fabriqué son fusil."
    },
    bio: {
      origines: {
        deb: "Depuis toute petite, Zeri fait des étincelles quand elle rit ou pleure. Elle provoquait souvent des pannes dans son quartier.",
        adv: "Ses émotions alimentaient son électricité ; adolescente, elle faisait sauter les lampadaires. Il lui semblait parfois voir quelque chose, ou quelqu'un, dans ses éclairs. Sa grand-mère voyait en elle le « chaos merveilleux » de Zaun."
      },
      evenements: {
        deb: "Des fouilles des barons ont provoqué un tremblement de terre. Zeri a sauvé des gens, puis a attaqué les barons, qui se sont alliés contre elle.",
        adv: "Les barons creusaient des mines après avoir annoncé une ressource plus puissante que l'[[hextech|Hextech]]. Pendant le séisme, Zeri fila entre les ruines pour secourir les victimes. Elle se fabriqua une veste pour contenir son pouvoir, puis frappa les chaînes d'approvisionnement des barons, qui s'allièrent et la brisèrent."
      },
      aujourdhui: {
        deb: "Ses voisins l'ont soutenue et lui ont fabriqué un fusil. Elle protège désormais ceux qui ne peuvent pas se défendre.",
        adv: "Rentrée chez elle, elle trouva famille, amis et inconnus unis pour résister. Sa mère et ses voisins lui construisirent un fusil qui amplifie son pouvoir. Soutenue par sa communauté, elle se bat pour les sans-défense."
      }
    },
    nouvelles: [
      { slug: 'zeri-color-story', titre: "L'étincelle inattendue", auteur: '', resume: "Après le passage d'une « Brume » qui a frappé Zaun, Zeri défend des inconnus contre des hommes des barons et rencontre Ekko, dont elle a sauvé les parents." }
    ],
    relations: [
      { id: 'Ekko', type: 'allie', phrase: "Elle l'a aidé contre les hommes des barons ; il lui propose de joindre leurs forces." }
    ],
    univers: ['Ekko'],
    flous: [
      "La « ressource plus puissante que l'Hextech » que cherchaient les barons n'est pas nommée.",
      "La silhouette entrevue dans ses éclairs n'est pas expliquée."
    ]
  },

  Ziggs: {
    slug: 'ziggs', region: 'zaun', faction: null,
    resume: {
      deb: "Ziggs est un yordle inventeur qui adore les explosions. Chassé de l'académie de Piltover après une démonstration ratée, il a sauvé des professeurs enlevés grâce à ses bombes.",
      adv: "[[yordles|Yordle]] bricoleur et hyperactif, Ziggs rêvait d'égaler {{Heimerdinger}}. Sa démonstration à l'[[academie-piltover|Académie]] de Piltover a fini en trou dans le mur. Quand des agents zauniens ont enlevé des professeurs, ses « Hexplosifs » ont ouvert leur prison. On l'a nommé Doyen des démolitions."
    },
    bio: {
      origines: {
        deb: "Ziggs est un yordle très doué pour le bricolage, mais il est désordonné et adore quand ça explose.",
        adv: "Talentueux mais chaotique, il voyait ses échecs explosifs comme des encouragements, au même titre que ses découvertes."
      },
      evenements: {
        deb: "Invité à l'académie de Piltover, il a fait exploser un moteur et a été renvoyé. Mais des professeurs ont été enlevés, et il les a libérés avec ses bombes.",
        adv: "Son moteur Hextech surchauffa et troua le mur de l'académie ; on le pria de partir. Juste avant son départ vers Bandle, un commando zaunien enleva des professeurs. L'armée de Piltover ne put percer la prison ; Ziggs y parvint avec ses Hexplosifs et libéra les prisonniers yordles."
      },
      aujourdhui: {
        deb: "L'académie l'a récompensé. Il veut maintenant essayer ses bombes partout dans le monde.",
        adv: "Les professeurs lui décernèrent le titre de Doyen des démolitions. Il a hâte d'essayer ses Hexplosifs dans le reste de Valoran."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Heimerdinger', 'Rumble', 'Veigar'],
    flous: [
      "Data Dragon rattache Ziggs à Zaun, alors que sa biographie le montre surtout à l'Académie de Piltover et le fait venir de Bandle.",
      "La biographie parle de « prisonniers yordles » sans dire qui étaient ces professeurs."
    ]
  }
};
