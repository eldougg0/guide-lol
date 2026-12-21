// Lore des champions de Noxus, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : voir champions-freljord.mjs.

export default {
  Ambessa: {
    slug: 'ambessa', region: 'noxus', faction: 'maison-medarda',
    resume: {
      deb: "Ambessa Medarda est une générale noxienne redoutable, cheffe de la puissante famille Medarda. Sa devise : « Soyez le loup en toutes choses ».",
      adv: "Matriarche de la [[maison-medarda|maison Medarda]], famille marchande devenue puissante sans appartenir à la vieille noblesse, Ambessa s'est imposée par les armes et par une guerre de succession. Elle a envoyé sa fille {{Mel}} à [[piltover|Piltover]] et s'est intéressée à l'[[hextech|Hextech]]. Pourchassée par la [[rose-noire|Rose noire]], elle est morte selon la biographie de Mel."
    },
    bio: {
      origines: {
        deb: "Enfant, Ambessa regardait les combats de gladiateurs pour apprendre. Très jeune, elle a vu un champ de bataille et a compris qu'il ne faut pas craindre la mort, mais la respecter.",
        adv: "Enfant, elle étudiait chaque mouvement des gladiateurs de l'[[arene-ordalie|arène de l'Ordalie]]. Après la bataille d'Hildenard, son père l'envoya ramasser les lames des morts : elle n'en détourna pas les yeux. Le code des Medarda, hérité de leurs débuts de commerçants sur les côtes de [[shurima]], unit les vertus du renard du désert et celles du loup. Ambessa choisit le loup, devint générale, à la grande fierté de son grand-père [[menelik|Menelik]]."
      },
      evenements: {
        deb: "Elle a failli mourir en défendant le domaine familial alors qu'elle était enceinte de Mel. Ensuite, elle a gagné une guerre de succession et est devenue cheffe de la famille.",
        adv: "Elle aima profondément son fils [[kino|Kino]], tout en voyant qu'il n'avait pas le cœur d'un guerrier. Enceinte de Mel, elle faillit mourir en défendant [[rokrund|Rokrund]], le foyer ancestral, et eut entre la vie et la mort des visions qu'elle partagea avec très peu de gens. Son ascension devint fulgurante. À la mort de Menelik, qui n'avait nommé aucun héritier, elle remporta la guerre de succession et devint matriarche, refusant toute faiblesse autour d'elle. Elle envoya Mel à Piltover."
      },
      aujourdhui: {
        deb: "Des années plus tard, elle est allée à Piltover voir sa fille et l'Hextech, une technologie puissante. D'après la lettre de Mel, Ambessa est morte depuis.",
        adv: "Intriguée par l'Hextech, elle se rendit à Piltover pour voir sa fille et évaluer cette technologie. La biographie de Mel, écrite sous forme de lettre à sa mère, indique qu'Ambessa est morte et qu'elle était traquée depuis des années par la Rose noire."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Mel', type: 'famille', phrase: "Sa fille, envoyée à Piltover ; Mel lui reproche ses secrets mais lui écrit encore après sa mort." },
      { id: 'Leblanc', type: 'ennemi', phrase: "La Rose noire de LeBlanc la pourchassait depuis des années, selon la lettre de Mel." },
      { id: 'Viktor', type: 'ennemi', phrase: "Selon la biographie de Viktor, une garnison noxienne qu'elle commandait a attaqué sa communauté de Zaun." }
    ],
    univers: ['Mel', 'Caitlyn', 'Leblanc'],
    flous: [
      "La biographie d'Ambessa s'arrête à son arrivée à Piltover ; sa mort n'est connue que par celle de {{Mel}}. Les circonstances précises ne sont pas racontées.",
      "La raison de la vendetta de la Rose noire contre Ambessa n'est pas expliquée : Mel dit justement vouloir la découvrir."
    ]
  },

  Briar: {
    slug: 'briar', region: 'noxus', faction: null,
    resume: {
      deb: "Briar est une arme vivante créée par la Rose noire. Elle a toujours faim de sang. Elle s'est échappée de sa prison et découvre le monde, en gardant un carcan qui la retient.",
      adv: "Arme vivante née de l'[[hemomancie|hémomancie]] de la [[rose-noire|Rose noire]] à la demande de [[darkwill|Boram Darkwill]], Briar est retenue par un [[pilori-hemolithe|pilori verrouillé par une hémolithe]]. Évadée après des années de captivité, elle cherche l'équilibre entre contrôle et frénésie, sous la surveillance de ses créateurs."
    },
    bio: {
      origines: {
        deb: "À la fin de son règne, l'empereur Darkwill a demandé à la Rose noire une arme vivante qui se nourrit de sang. C'est ainsi qu'est née Briar.",
        adv: "Darkwill voulait une arme qui naîtrait du sang et s'en nourrirait, sans eau ni nourriture. Les hémomanciens créèrent Briar ; ils voulaient un assassin, elle ne voulait que manger. Après un premier échec sanglant, jugée trop dangereuse pour servir et trop puissante pour être détruite, elle fut entravée par un pilori spécial."
      },
      evenements: {
        deb: "On l'a envoyée tuer Swain pendant sa révolte. Libérée, elle a dévoré tout le monde autour d'elle… sauf Swain, qui s'est enfui. Elle a été capturée et enfermée.",
        adv: "Envoyée contre la révolte de {{Swain}}, elle dévora son garde et tous ceux qui l'entouraient dès qu'on la libéra, mais Swain s'échappa. Ses gardes réactivèrent le pilori et la jetèrent en prison. Seule, affaiblie, elle entendait d'autres prisonniers ne parler que de sang ; elle craignit de devenir aussi obsédée qu'eux et comprit qu'être sous contrôle était aussi dangereux qu'être hors de contrôle."
      },
      aujourdhui: {
        deb: "Après des années, elle a appris à manipuler son carcan et s'est évadée. Elle se promène dans Noxus en gardant son pilori… pour l'instant.",
        adv: "Ayant compris le mécanisme de l'hémolithe, elle attira un garde dans sa cellule et s'évada. Elle explore désormais les rues de Noxus, pilori en place tant qu'elle le décide, se fait des amis et apprend tout ce qu'elle peut. La Rose noire surveille de près cette évolution."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Swain', type: 'ennemi', phrase: "Elle a été envoyée l'assassiner pendant son coup d'État ; il lui a échappé et ses gardes l'ont emprisonnée." }
    ],
    univers: ['Sion', 'Swain', 'Talon', 'Vladimir'],
    flous: [
      "La biographie ne dit pas quel rôle a eu {{Vladimir}} dans la création de Briar : on sait seulement que les hémomanciens de la Rose noire l'ont conçue."
    ]
  },

  Cassiopeia: {
    slug: 'cassiopeia', region: 'noxus', faction: 'rose-noire',
    resume: {
      deb: "Cassiopeia est la petite sœur de Katarina. Membre secret de la Rose noire, elle a été transformée en femme-serpent dans une tombe de Shurima, et elle aime désormais ce pouvoir.",
      adv: "Fille cadette du [[general-du-couteau|général Du Couteau]] et de [[soreana|Soreana]], Cassiopeia a été initiée à la [[rose-noire|Rose noire]] par sa mère. En cherchant à [[shurima]] le pouvoir des [[transfigures|Transfigurés]], elle a trahi sa guide {{Sivir}} et été changée en créature serpentine, qui pétrifie et empoisonne."
    },
    bio: {
      origines: {
        deb: "Cassiopeia a grandi dans la riche famille Du Couteau. Pendant que sa sœur apprenait le combat avec leur père, elle apprenait la politique avec leur mère.",
        adv: "Le général Du Couteau, héros de l'expansion à Shurima, installa sa famille dans la cité côtière d'[[urzeris|Urzeris]]. Cassiopeia suivit les leçons de Soreana : politique, diplomatie, influence discrète. Quand Soreana fut empoisonnée par une main inconnue, Cassiopeia ne quitta pas son chevet. Le général partit préparer l'[[invasion-ionia|invasion d'Ionia]] avec {{Katarina}} et laissa Cassiopeia à Urzeris ; Soreana lui révéla alors qu'elle appartenait à la Rose noire."
      },
      evenements: {
        deb: "Elle a rejoint la Rose noire. Après le coup d'État de Swain, sa mère l'a envoyée chercher un pouvoir ancien à Shurima. Dans une tombe, un gardien de pierre l'a mordue et l'a transformée.",
        adv: "Initiée après avoir éliminé, sans laisser de trace, ceux qui avaient failli tuer sa mère, elle mena des expéditions dans le désert avec la mercenaire Sivir. Quand Urzeris apprit le [[coup-swain|coup d'État de Swain]], accepté par de nombreuses maisons, dont Du Couteau, Soreana désespéra et envoya sa fille chercher la puissance des anciens dieux de Shurima. Dans la tombe d'un Transfiguré, Cassiopeia frappa Sivir pour éliminer les témoins, mais un gardien de pierre la mordit : ses toxines la changèrent en créature mi-femme, mi-serpent."
      },
      aujourdhui: {
        deb: "Après des semaines de désespoir, Cassiopeia a accepté sa nouvelle forme. Elle met désormais ce pouvoir au service de la Rose noire.",
        adv: "Enfermée dans la crypte de sa demeure d'Urzeris, elle pleura sa vie perdue avant de décider d'accepter, voire d'aimer, son destin. Ce n'est pas l'Ascension espérée, mais elle a exhumé la magie des dieux morts de Shurima et compte la mettre au service de la Rose noire, sans savoir où la mène sa transformation."
      }
    },
    nouvelles: [
      { slug: 'cassiopeia-color-story', titre: 'La mue', auteur: 'Rayla Heide', resume: "Sur les toits d'Urzeris, Cassiopeia traque une cible et découvre le plaisir de prendre seule ce qu'elle désire, sans plus avoir besoin de manipuler les autres." }
    ],
    relations: [
      { id: 'Katarina', type: 'famille', phrase: "Sa grande sœur, formée par leur père alors qu'elle-même suivait leur mère." },
      { id: 'Leblanc', type: 'allie', phrase: "Initiée à la Rose noire par sa mère, elle veut mettre son nouveau pouvoir au service de la cabale de LeBlanc." },
      { id: 'Sivir', type: 'ennemi', phrase: "Sa guide à Shurima, qu'elle a frappée pour ne pas laisser de témoin." }
    ],
    univers: ['Katarina', 'Renekton', 'Nasus', 'Xerath', 'Sivir', 'Azir', 'Talon'],
    flous: [
      "Le sort de [[soreana|Soreana]] après le départ de Cassiopeia n'est pas précisé.",
      "Cassiopeia dit avoir trouvé « la tombe perdue de l'un des mythiques Transfigurés », sans dire lequel."
    ]
  },

  Darius: {
    slug: 'darius', region: 'noxus', faction: 'trifarix',
    resume: {
      deb: "Darius, la Main de Noxus, est le général le plus craint de l'empire. Orphelin devenu chef de guerre, il siège aujourd'hui au conseil qui gouverne Noxus.",
      adv: "Parti des rues de [[basilich|Basilich]], Darius incarne l'idéal noxien de la promotion au mérite. Nommé Main de Noxus par [[darkwill|Darkwill]], il a pourtant accepté le [[coup-swain|coup d'État de Swain]] et siège à la [[trifarix|Trifarix]] comme représentant de la puissance, à la tête de la [[legion-trifarian|Légion Trifarian]]."
    },
    bio: {
      origines: {
        deb: "Darius et son petit frère Draven étaient orphelins. Darius se battait pour les protéger tous les deux. Quand Noxus a conquis leur ville, un commandant les a recrutés.",
        adv: "Orphelin à Basilich, il se battait contre les bandes de rue et même les gardes pour protéger {{Draven}} ; à douze ans, il avait plus de cicatrices que bien des soldats. Après la conquête de Basilich, le commandant [[cyrus|Cyrus]] vit la force des deux frères et les prit dans son régiment."
      },
      evenements: {
        deb: "Darius a gagné des batailles impossibles, au point d'être nommé Main de Noxus. Envoyé contre les tribus de Freljord, il s'est enlisé. À son retour, Swain avait pris le pouvoir.",
        adv: "Sur la [[dalamor|Plaine de Dalamor]], il décapita un général noxien qui ordonnait la retraite et mena les troupes à une victoire inattendue. À la tête de son régiment, il n'acceptait que les meilleurs ; des villes se rendaient à la vue de ses bannières. Après sa victoire sur les forteresses-nuages des Varju, Darkwill le nomma Main de Noxus et l'envoya soumettre [[freljord]] : la campagne s'enlisa face à la [[griffe-hivernale|Griffe hivernale]]. Rentré demander des renforts, il apprit le coup d'État de Swain, soutenu par Draven. Les nobles attendaient qu'il venge Darkwill ; il respectait Swain, dont il avait défendu la réputation après l'échec en Ionia."
      },
      aujourdhui: {
        deb: "Darius siège à la Trifarix, le conseil de trois personnes qui dirige Noxus. Il a créé la Légion Trifarian, une armée d'élite.",
        adv: "Fidèle à Noxus plus qu'à un souverain, il accepta sa place à la Trifarix (vision, puissance, ruse) et fonda la Légion Trifarian, qui réunit les guerriers les plus loyaux. Il mène les armées vers une nouvelle ère de conquête."
      }
    },
    nouvelles: [
      { slug: 'darius-color-story', titre: 'Sur la route du Pic hivernal', auteur: 'Laura Michet', resume: "Une jeune soldate marche dans la neige avec l'armée de Darius vers le Pic hivernal, où la Griffe hivernale les attend ; le général lui apprend ce qu'il attend d'un soldat." },
      { slug: 'trifarian-legion', titre: 'Les Principes de la force', auteur: 'Anthony Reynolds', resume: "Alyssa, héritière d'une forteresse conquise par Noxus, assiste à l'arrivée de la Légion et choisit de prendre le pouvoir à la place de son père, pour l'avenir de son peuple." },
      { slug: 'proclamation-of-the-trifarix', titre: 'Proclamation de la Trifarix', auteur: '', resume: "Le texte qui annonce la fin des guerres de Darkwill, le retour de la Main de Noxus et les nouvelles lois de l'empire, dont l'interdiction de posséder une autre personne." }
    ],
    relations: [
      { id: 'Draven', type: 'famille', phrase: "Son petit frère, qu'il a protégé dans les rues de Basilich. Brouillés un temps, ils se sont réconciliés." },
      { id: 'Swain', type: 'allie', phrase: "Il respectait Swain et a accepté son coup d'État ; il siège avec lui à la Trifarix." },
      { id: 'Sejuani', type: 'ennemi', phrase: "Sa campagne de Freljord s'est enlisée face aux embuscades de la Griffe hivernale." }
    ],
    univers: ['Draven', 'Katarina', 'Swain', 'Vladimir'],
    flous: [
      "La Trifarix compte trois sièges ; le troisième (la ruse) n'est pas attribué dans les biographies utilisées ici.",
      "Les biographies appellent Darkwill tantôt « empereur », tantôt « Grand général »."
    ]
  },

  Draven: {
    slug: 'draven', region: 'noxus', faction: null,
    resume: {
      deb: "Draven est le frère de Darius. C'est un exécuteur star de l'arène noxienne, qui adore la gloire et le spectacle.",
      adv: "Frère cadet de {{Darius}}, Draven est devenu le Glorieux exécuteur des arènes de l'[[arene-ordalie|Ordalie]] après avoir aidé {{Swain}} à renverser [[darkwill|Darkwill]]. Il a transformé les combats d'arène en spectacle et vit comme une célébrité, sans jamais se rassasier de gloire."
    },
    bio: {
      origines: {
        deb: "Orphelin à Basilich, Draven provoquait des bagarres que son grand frère finissait. Il a même essayé d'assassiner le capitaine Cyrus, qui l'a recruté à la place.",
        adv: "Vantard et obstiné, il n'aurait pas survécu sans Darius. Quand [[basilich|Basilich]] tomba, il tenta d'assassiner le capitaine [[cyrus|Cyrus]] ; impressionné, celui-ci enrôla les deux frères. Draven s'ennuya vite dans la vie de soldat, trop dure pour trop peu de gloire."
      },
      evenements: {
        deb: "Après l'armée, il a combattu dans les arènes. Ruiné, il a été recruté par Swain et l'a aidé à prendre le pouvoir. En tuant un fuyard d'un double lancer de haches, il est devenu la star de l'arène.",
        adv: "Parti, ou chassé, du régiment de son frère, il servit dans plusieurs régiments pendant l'occupation d'Ionia, puis signa dans les arènes, qui punissent les criminels et règlent les disputes nobles. La lassitude du public le laissa fauché. Swain le recruta, peut-être pour s'assurer du soutien de Darius, et Draven se révéla essentiel au renversement de Darkwill. Lors de l'exécution des nobles opposés à Swain, il trancha en deux un condamné en fuite : la foule l'adora. Avec un organisateur « minuscule », il réinventa l'arène : plus de spectacle, moins de morts."
      },
      aujourdhui: {
        deb: "Draven est riche, célèbre et réconcilié avec Darius. Mais il veut encore plus : que le monde entier connaisse son nom.",
        adv: "Invité partout, il compte parmi les personnalités de la nouvelle Noxus et rejoint parfois le régiment de Darius pour affronter des champions ennemis en combat singulier. Il recommence pourtant à s'agiter, rêvant d'une gloire mondiale."
      }
    },
    nouvelles: [
      { slug: 'the-whispering-doodad', titre: 'Le Bidule qui murmure', auteur: 'Graham McNeill', resume: "Raconté par une clairière magique : deux yordles, Lulu et Tristana, s'y croisent et fuient avant le retour des Noxiens. Univers rattache cette nouvelle à Draven." }
    ],
    relations: [
      { id: 'Darius', type: 'famille', phrase: "Son grand frère, qui le protégeait enfant ; ils se sont éloignés puis réconciliés." },
      { id: 'Swain', type: 'allie', phrase: "Swain l'a recruté pour son coup d'État ; Draven a été essentiel à la chute de Darkwill." }
    ],
    univers: ['Darius', 'Swain'],
    flous: [
      "Draven a-t-il quitté le régiment de Darius ou en a-t-il été chassé ? Sa biographie dit que les deux versions circulent.",
      "Le lien entre « Le Bidule qui murmure » et Draven n'apparaît pas dans le début et la fin du texte : nous le signalons tel qu'Univers le présente."
    ]
  },

  Katarina: {
    slug: 'katarina', region: 'noxus', faction: 'maison-du-couteau',
    resume: {
      deb: "Katarina est une assassin noxienne, fille du général Du Couteau. Pour réparer une grave erreur de jeunesse, elle veut devenir l'arme parfaite de l'empire.",
      adv: "Fille aînée du [[general-du-couteau|général Du Couteau]] et sœur de {{Cassiopeia}}, Katarina a été formée dès l'enfance à l'art de la lame. Une désobéissance orgueilleuse a coûté la vie à des dizaines de Noxiens et l'estime de son père ; depuis, elle a juré de se racheter en devenant l'arme obscure de Noxus."
    },
    bio: {
      origines: {
        deb: "Toute petite, Katarina s'entraînait sans arrêt : poisons, escalade, combat. Elle voulait prouver sa valeur à son père, un maître exigeant.",
        adv: "Née dans l'une des familles nobles les plus respectées, elle tint de son père le goût des lames tandis que sa sœur suivait leur mère politicienne. Son enfance ne connut ni repos ni tendresse : elle testait sur elle-même des poisons volés à petites doses et escaladait les tours de nuit."
      },
      evenements: {
        deb: "Pour sa première mission, elle devait tuer un petit officier ennemi. Elle a préféré tuer le grand chef. L'officier s'est vengé et beaucoup de Noxiens sont morts. Son père ne l'a jamais pardonnée.",
        adv: "Chargée par son père d'assassiner Demetrius, un officier de basse extraction, elle tua à sa place le commandant en chef ennemi. À l'aube, Demetrius chargea le camp du général : des dizaines de Noxiens moururent. Son père refusa de la regarder. En traquant Demetrius, distraite par la honte, elle fut presque éborgnée par un apprenti envoyé par son père pour la punir. Elle survécut et jeta la tête de Demetrius aux pieds du général, en lui reconnaissant le droit d'avoir ordonné sa mort."
      },
      aujourdhui: {
        deb: "Katarina garde une cicatrice à l'œil en souvenir de son échec. Elle a juré de se racheter, quel qu'en soit le prix.",
        adv: "La cicatrice au-dessus de son œil gauche lui rappelle le prix de son arrogance. Sachant avoir perdu le respect de son père, elle a juré de se racheter et de devenir l'arme obscure qu'elle a toujours voulu être."
      }
    },
    nouvelles: [
      { slug: 'katarina-color-story', titre: 'Message capital', auteur: 'Michael Yichao', resume: "Poursuivie dans une caserne, Katarina se libère de la voix de son père et décide qu'elle n'est plus son instrument, mais « la véritable volonté de Noxus »." },
      { slug: 'name-of-the-blade', titre: 'Le nom de la lame', auteur: 'Ian St. Martin', resume: "Talon observe Katarina combattre depuis l'ombre, sans intervenir, et révèle le nom qu'il donne au couteau qu'il garde." }
    ],
    relations: [
      { id: 'Cassiopeia', type: 'famille', phrase: "Sa petite sœur, élevée par leur mère pendant que Katarina s'entraînait avec leur père." },
      { id: 'Talon', type: 'allie', phrase: "Un autre protégé de son père ; dans « Le nom de la lame », il veille sur elle depuis l'ombre." }
    ],
    univers: ['Cassiopeia', 'Sion', 'Talon', 'Garen', 'Swain', 'Darius'],
    flous: [
      "L'apprenti qui l'attaque est « issu d'une guilde d'assassins inférieure » ; la biographie ne dit pas s'il s'agit de Talon. Rien ne permet de l'affirmer.",
      "Ses liens avec Garen, Sion, Swain et Darius, cités par Univers, ne sont pas expliqués dans sa biographie."
    ]
  },

  Kled: {
    slug: 'kled', region: 'noxus', faction: null,
    resume: {
      deb: "Kled est un yordle colérique qui chevauche Skaarl, un lézard géant peureux. Les soldats noxiens racontent ses exploits partout.",
      adv: "[[yordles|Yordle]] venu de [[bandle-city|Bandle]], installé chez les [[noxii|Noxiis]] après les [[guerres-runiques|Guerres runiques]], Kled est un héros populaire des simples soldats. Ses légendes, souvent contradictoires, disent toujours la même chose : sur [[skaarl|Skaarl]], il protège ce qui est à lui… et prend tout le reste."
    },
    bio: {
      origines: {
        deb: "Kled vient de Bandle, le pays des yordles. Il s'est installé chez les tribus noxiennes il y a très longtemps et ne l'a jamais regretté.",
        adv: "Ses légendes remontent à la fondation de Noxus, voire plus tôt. Des récits comme « la Victoire du Grand Hussard » lui prêtent tous les grades et toutes les campagnes. Le Cavalier colérique vient de Bandle et vit parmi les fières tribus noxii depuis les Guerres runiques."
      },
      evenements: {
        deb: "Lors d'une bataille, des soldats noxiens désespérés allaient fuir. Kled a chargé seul l'ennemi en hurlant. Les soldats ont repris courage et ont tenu jusqu'aux renforts.",
        adv: "Son histoire la plus ancienne est la [[bataille-drugne|bataille de Drugne]] : le régiment du général Zaavan, affamé et battu, fuyait une horde barbare. Kled apparut au sommet d'une colline sur un dracosaure, lança un ultimatum et chargea. Désarçonné, il continua de se battre au corps à corps ; les Noxiens, galvanisés, le suivirent, et son dracosaure revint le chercher. Ils tinrent assez longtemps pour que le [[bastion-immortel|Bastion immortel]] envoie des renforts. Le corps et la belle armure de Zaavan ne furent jamais retrouvés."
      },
      aujourdhui: {
        deb: "On dit que Kled suit toutes les armées noxiennes. Partout où elles passent, des panneaux annoncent : « Propriété de Kled ».",
        adv: "D'autres histoires se sont répandues dans les régiments : Kled chevaucherait partout où vont les Noxiens, raflant le butin. Dans le sillage des armées, des panneaux proclament que les nouveaux territoires sont la « Propriété de Kled »."
      }
    },
    nouvelles: [
      { slug: 'kled-color-story', titre: "Le yordle qui murmurait à l'oreille des dracosaures", auteur: '', resume: "Kled raconte lui-même, avec sa gouaille, comment il a atterri dans les Steppes du Nord et ce qui le lie à Skaarl, « la saleté de lézard » qu'il aime le plus au monde." }
    ],
    relations: [],
    univers: ['Swain', 'Darius', 'Tristana', 'Elise'],
    flous: [
      "Les légendes de Kled sont « excentriques et contradictoires » selon sa biographie elle-même : ce sont des récits de soldats.",
      "La disparition du général Zaavan et de sa belle armure n'est pas expliquée."
    ]
  },

  Leblanc: {
    slug: 'leblanc', region: 'noxus', faction: 'rose-noire',
    resume: {
      deb: "LeBlanc est la mystérieuse cheffe de la Rose noire, une société secrète qui manipule Noxus depuis des siècles. Maîtresse des illusions, personne ne sait qui elle est vraiment.",
      adv: "À la tête de la [[rose-noire|Rose noire]], LeBlanc manipule l'histoire de Noxus depuis sa fondation. Les légendes en font la « sorcière pâle » qui trahit {{Mordekaiser}}. Après avoir aidé [[darkwill|Darkwill]], elle a trouvé en {{Swain}} un adversaire à sa hauteur. Son identité réelle est un mystère, peut-être même pour elle."
    },
    bio: {
      origines: {
        deb: "La Rose noire est plus ancienne que Noxus. On raconte que LeBlanc servait autrefois Mordekaiser, un tyran mort-vivant, puis qu'elle l'a trahi pour le faire tomber.",
        adv: "Les initiés se racontent l'histoire d'une sorcière pâle alliée aux tribus barbares contre le Revenant de fer : ancienne proche de Mordekaiser, elle le trahit et coupa le [[bastion-immortel|Bastion immortel]] du « puits des morts » qui nourrissait son empire. Quand les barbares bâtirent leur propre empire autour du Bastion, elle leur fit oublier la sombre puissance qui y rôdait. Avec {{Vladimir}}, elle fonda le pacte qui deviendrait la Rose noire."
      },
      evenements: {
        deb: "Elle a aidé l'empereur Darkwill à prendre le pouvoir. Quand il lui a désobéi, elle a utilisé un jeune noble, Swain, puis a empoisonné l'esprit de Darkwill. Mais Swain s'est retourné contre eux.",
        adv: "La Rose noire aida Darkwill à monter sur le trône, mais il refusa ses conseillers. LeBlanc manipula alors le jeune Jericho Swain pour qu'il dénonce la cabale et exécute les conspirateurs, elle-même comprise, en apparence. Elle s'approcha ensuite de Darkwill, terrifié par la mort, lui promit de prolonger sa vie et empoisonna lentement son esprit. Ensemble, ils firent tomber Swain en disgrâce en [[ionia|Ionia]]. Mais Swain, fort des secrets du Bastion, renversa Darkwill."
      },
      aujourdhui: {
        deb: "Swain dirige maintenant Noxus, et il est difficile à manipuler. Pour la première fois depuis des siècles, LeBlanc a peut-être trouvé un vrai adversaire.",
        adv: "Swain ne se soucie pas de sa propre gloire, ce qui le rend difficile à corrompre. Tandis que la magie des ténèbres renaît après les campagnes de Freljord, de Targon et de Shurima, LeBlanc continue de tisser ses intrigues. Est-elle toujours la sorcière pâle ou l'une de ses illusions ? Le doute est entier."
      }
    },
    nouvelles: [
      { slug: 'leblanc-color-story', titre: 'Les épines de la Rose noire', auteur: 'L J Goulding', resume: "LeBlanc conduit un général dans les profondeurs, accepte son serment contre « l'usurpateur Swain » et s'en sert pour tester les défenses du Grand général." },
      { slug: 'leblanc-everywhere-and-everyone', titre: 'Partout et tout le monde', auteur: 'L J Goulding', resume: "Une LeBlanc parmi d'autres observe le monde, au chevet d'un Darius blessé par la glace pure et ailleurs, et révèle que ses « sœurs » sont dispersées partout, chacune convaincue d'être la vraie." }
    ],
    relations: [
      { id: 'Vladimir', type: 'allie', phrase: "Leur pacte, scellé lors d'un festin où les roses devinrent noires, est à l'origine de la Rose noire." },
      { id: 'Swain', type: 'ennemi', phrase: "Elle l'a manipulé puis trahi ; devenu Grand général, il est peut-être le premier adversaire à sa hauteur." },
      { id: 'Mordekaiser', type: 'ennemi', phrase: "Selon la légende, elle était proche du Revenant de fer avant de le trahir pour causer sa chute." },
      { id: 'Mel', type: 'ennemi', phrase: "Mel se dit désormais impliquée dans la vendetta de la Rose noire contre sa famille, et veut percer les mensonges de « la Manipulatrice »." },
      { id: 'Ambessa', type: 'ennemi', phrase: "La Rose noire a pourchassé Ambessa pendant des années, selon la lettre de Mel." },
      { id: 'Rell', type: 'ennemi', phrase: "L'académie de la Rose noire a torturé Rell ; une « femme pâle » est venue la recruter enfant." },
      { id: 'Cassiopeia', type: 'allie', phrase: "Cassiopeia est une initiée de la Rose noire, comme sa mère Soreana." },
      { id: 'Elise', type: 'allie', phrase: "La « Femme Pâle » a admis Elise dans la Rose noire et lui fournit des sacrifices contre les reliques des Îles obscures." }
    ],
    univers: ['Vladimir', 'Mel', 'Mordekaiser'],
    flous: [
      "Qui est la « vraie » LeBlanc ? Sa biographie et la nouvelle « Partout et tout le monde » laissent la question ouverte : plusieurs LeBlanc agissent en même temps, chacune convaincue d'être la vraie.",
      "Dans les biographies de {{Rell}}, {{Riven}} et {{Samira}}, une « femme pâle » intervient sans être nommée. Tout porte à croire qu'il s'agit de LeBlanc ou d'une de ses incarnations, mais ce n'est pas écrit."
    ]
  },

  Mel: {
    slug: 'mel', region: 'noxus', faction: 'maison-medarda',
    resume: {
      deb: "Mel est la fille d'Ambessa Medarda. Envoyée enfant à Piltover, elle y est devenue une politicienne influente. Après la mort de sa mère, elle rentre à Noxus.",
      adv: "Fille d'{{Ambessa}}, élevée à [[piltover|Piltover]] où elle a suivi « la voie du renard », Mel a découvert en elle une magie insoupçonnée. Sa biographie est une lettre à sa mère morte : elle rentre dans une [[noxus|Noxus]] qu'elle ne reconnaît pas, décidée à percer les secrets d'Ambessa et de la [[rose-noire|Rose noire]]."
    },
    bio: {
      origines: {
        deb: "Ambessa a envoyé Mel à Piltover quand elle était enfant, comme un cadeau politique. Mel a grandi loin de sa mère et a souffert de ce vide.",
        adv: "Livrée à Piltover « en offrande », Mel fut accueillie par son cousin Jago, qui la regardait avec pitié ; elle savait que sa mère ne reviendrait pas la chercher. Des années durant, elle s'endormit en espérant la revoir et chercha à devenir digne de son amour."
      },
      evenements: {
        deb: "Grâce à sa ruse, Mel a gagné la confiance du Conseil de Piltover. Elle a découvert qu'elle possède une magie. En protégeant sa ville, elle a, d'après elle, causé la perte de sa mère.",
        adv: "Suivant la voie du renard, rapide et rusée, elle gagna la confiance du Conseil et faillit tenir Piltover dans sa main. Elle découvrit qu'une magie sommeillait en elle. Elle écrit à sa mère qu'en protégeant sa ville, elle l'a « menée à sa perte », sans le regretter. Elle apprend qu'Ambessa lui a caché la vérité sur son père, sur le meurtrier de Kino et sur la vendetta de la Rose noire."
      },
      aujourdhui: {
        deb: "Mel rentre à Noxus, son pays natal, où on la voit comme une étrangère. Elle veut découvrir les secrets de sa mère et changer les choses.",
        adv: "En route vers Noxus, elle jette sa lettre à la mer près de [[rokrund|Rokrund]]. Ses propres gardes doutent d'elle. Elle refuse une nation qui prospère dans le sang mais veut y « faire la différence », en gardant la voie du renard plutôt que celle du loup."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Ambessa', type: 'famille', phrase: "Sa mère, qui l'a envoyée à Piltover et lui a caché beaucoup de choses ; Mel lui écrit après sa mort." },
      { id: 'Leblanc', type: 'ennemi', phrase: "Elle est désormais prise dans la vendetta de la Rose noire et veut démasquer « la Manipulatrice »." }
    ],
    univers: ['Ambessa', 'Jayce', 'Leblanc'],
    flous: [
      "La lettre de Mel fait allusion à des événements de Piltover (la mort de sa mère, sa magie) sans les raconter : nous ne les détaillons pas pour ne rien inventer.",
      "Le nom « Volrachnun », où Mel espère que sa mère l'observe, n'est pas expliqué dans sa biographie."
    ]
  },

  Mordekaiser: {
    slug: 'mordekaiser', region: 'noxus', faction: null,
    resume: {
      deb: "Mordekaiser, le Revenant de fer, est un ancien seigneur de guerre revenu d'entre les morts dans une armure. Il a régné sur un empire de terreur, puis a été chassé. Il prépare son retour depuis le monde des morts.",
      adv: "Autrefois le chef de guerre Sahn-Uzal, Mordekaiser a refusé de disparaître après sa mort. Revenu dans une armure de fer noir, il bâtit le [[bastion-immortel|Bastion immortel]] et un empire nécromantique, avant d'être vaincu par les tribus [[noxii|noxii]] aidées d'une trahison. Dans l'au-delà, il a forgé son propre royaume avec les âmes de ses sujets."
    },
    bio: {
      origines: {
        deb: "Il y a très longtemps, un chef de guerre cruel, Sahn-Uzal, a conquis tout le nord. À sa mort, au lieu d'un paradis, il n'a trouvé qu'un vide gris. Il a refusé de disparaître.",
        adv: "Sahn-Uzal écrasait les tribus du nord, persuadé d'avoir gagné une place éternelle au [[hall-ossements|Hall des Ossements]]. Mort, il ne trouva qu'un paysage gris et brumeux où les âmes s'effaçaient. Sa rage l'empêcha de se dissoudre ; il apprit l'[[ochnun|Ochnun]], la langue des murmures de ce lieu, et promit sa force à qui l'écouterait de l'autre côté du voile."
      },
      evenements: {
        deb: "Des sorciers l'ont ramené à la vie dans une armure de fer. Il les a tués, a forgé sa masse Vesper avec leurs âmes, et a bâti un empire de mort autour du Bastion immortel. Une alliance de tribus et une trahison l'ont vaincu.",
        adv: "Des sorciers lièrent son esprit à des plaques de métal noir. Il les tua, prononça son nom spirituel, Mordekaiser, et forgea [[vesper|Vesper]] avec leurs âmes. Il éleva le Bastion immortel pour rassembler le savoir interdit sur la mort et l'au-delà. Une alliance des tribus noxii, aidée par la trahison d'un proche, coupa le lien entre son âme et son armure et cacha la coquille vide. Mais c'était prévu : les âmes de ceux morts sous son règne l'attendaient dans l'au-delà."
      },
      aujourdhui: {
        deb: "Dans le monde des morts, Mordekaiser a construit son propre royaume avec les âmes de ses sujets. Ceux qui connaissent son histoire craignent son retour.",
        adv: "Les plus fortes de ces âmes forment son armée éternelle ; les plus faibles sont devenues les briques de son nouvel [[au-dela-mordekaiser|Au-delà]]. Un autre empire, Noxus, s'est élevé autour du Bastion. Les rares âmes anciennes qui l'ont connu prient pour qu'il ne revienne jamais, car elles ne savent pas comment l'arrêter."
      }
    },
    nouvelles: [
      { slug: 'mordekaiser-color-story', titre: 'Le dernier règne', auteur: 'Michael Yichao', resume: "Mordekaiser achève la dernière tour de son royaume d'outre-tombe et, maître des magies de l'esprit, de la mort et de la vie, décide qu'il est temps de revenir chez les vivants." }
    ],
    relations: [
      { id: 'Leblanc', type: 'ennemi', phrase: "La « sorcière pâle » de la légende était son proche avant de le trahir et de couper son Bastion de sa source." },
      { id: 'Veigar', type: 'ennemi', phrase: "Il garda prisonnier ce yordle et mit sa magie au service de son empire, selon la biographie de Veigar." }
    ],
    univers: ['Leblanc', 'Veigar', 'Vladimir'],
    flous: [
      "La biographie de Mordekaiser parle seulement de « la trahison de l'un de ses proches » ; c'est celle de {{Leblanc}} qui présente la sorcière pâle comme la traîtresse, en tant que légende racontée aux initiés.",
      "Il n'appartient à aucune faction de la Noxus moderne : il est le passé (et peut-être l'avenir) de la région."
    ]
  },

  Rell: {
    slug: 'rell', region: 'noxus', faction: null,
    resume: {
      deb: "Rell est une adolescente capable de contrôler le métal. Torturée dans une école secrète de la Rose noire, elle s'est échappée et veut détruire Noxus.",
      adv: "Héritière d'une maison noble déchue, Rell manipule le métal, une magie disparue depuis des siècles. L'académie secrète de la [[rose-noire|Rose noire]] a décuplé ses pouvoirs avec des sceaux contenant la magie volée d'autres enfants. À seize ans, elle s'est libérée ; recherchée par l'empire, elle protège les rescapés et veut abattre Noxus."
    },
    bio: {
      origines: {
        deb: "Ses parents voulaient faire d'elle une grande dame de Noxus. Quand elle a montré un pouvoir sur le métal, une mystérieuse femme pâle est venue l'inscrire dans une école spéciale.",
        adv: "Fille d'un soldat et héritière d'une maison déchue, Rell était façonnée par ses parents pour s'élever dans la politique noxienne ; sa mère répétait que « l'excellence implique des sacrifices ». En grandissant triste, elle développa le pouvoir de manipuler le métal. Une « femme pâle » rendit visite à la famille et l'inscrivit dans une académie très spéciale, loin de la capitale."
      },
      evenements: {
        deb: "À l'académie, on la forçait à combattre d'autres enfants et on lui greffait des sceaux magiques. Elle a découvert que ses adversaires vaincus avaient été vidés de leur magie… et que sa propre mère dirigeait tout cela.",
        adv: "Dès huit ans, elle dut affronter d'autres élèves ; un sceau fut greffé sur son bras après chaque victoire, et elle ne revit jamais ses adversaires. Le jour de ses seize ans, elle força l'aile interdite : les vaincus avaient été « décérébrés », leur magie arrachée et placée dans ses sceaux. La directrice était sa propre mère. Rell rasa l'académie, se forgea une armure avec les débris et libéra autant d'élèves que possible sur une monture de métal."
      },
      aujourdhui: {
        deb: "Rell est recherchée dans tout Noxus. Elle protège les enfants qui ont survécu à l'académie et veut faire tomber l'empire qui a laissé faire ces horreurs.",
        adv: "La Rose noire tenta d'effacer les traces ; trop tard : les professeurs survivants meurent les uns après les autres, publiquement. Rell, méfiante envers tous, en veut à Noxus non d'avoir causé ses souffrances, mais de n'avoir rien fait pour les empêcher."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Leblanc', type: 'ennemi', phrase: "Une « femme pâle » l'a recrutée pour l'académie de la Rose noire, qu'elle a détruite en s'enfuyant." }
    ],
    univers: ['Leblanc', 'Samira'],
    flous: [
      "La « femme pâle » n'est pas nommée ; Univers relie Rell à LeBlanc, ce qui va dans ce sens.",
      "Son lien avec {{Samira}}, cité par Univers, n'est pas expliqué dans sa biographie."
    ]
  },

  Riven: {
    slug: 'riven', region: 'noxus', faction: null,
    resume: {
      deb: "Riven était une soldate noxienne dévouée. En Ionia, elle a vu son propre camp massacrer tout le monde avec une arme chimique. Elle a brisé son épée et déserté.",
      adv: "Orpheline de guerre devenue soldate modèle, Riven reçut de [[darkwill|Darkwill]] une [[lame-runique|lame runique]]. Lors de l'[[invasion-ionia|invasion d'Ionia]], un chef noxien déclencha une arme chimique zaunienne sur ses propres troupes et sur les Ioniens. Brisée, elle a choisi l'exil, reçu le pardon d'Ionia, puis s'est livrée à la justice noxienne."
    },
    bio: {
      origines: {
        deb: "Orpheline, Riven a grandi dans une ferme de l'empire. Elle s'est engagée dans l'armée, où elle a trouvé une nouvelle famille.",
        adv: "Élevée dans une ferme impériale des collines de [[trevale|Trevale]], elle vit dans les recruteurs une chance d'une autre vie. Soldat née, elle maîtrisa une épée plus grande qu'elle. Darkwill en personne lui offrit une lame runique enchantée par « une sorcière pâle de sa cour »."
      },
      evenements: {
        deb: "Pendant la guerre en Ionia, un chef noxien a fait exploser des amphores de poison sur ses soldats et sur les Ioniens. Seule son épée magique a protégé Riven. Horrifiée, elle a brisé la lame.",
        adv: "En escortant à travers Navori le régiment d'Emystan, qui transportait des amphores d'un alchimiste zaunien, son unité fut prise dans une embuscade. Emystan répondit par une flèche enflammée : le feu chimique tua Ioniens et Noxiens. Protégée par sa lame, Riven vit tout. Elle brisa l'épée, partit en exil et apprit plus tard que son geste avait coûté la vie au plus vénéré des Anciens du village ; Ionia lui pardonna pourtant."
      },
      aujourdhui: {
        deb: "Rattrapée par Noxus, Riven s'est rendue pour qu'aucun Ionien ne meure à cause d'elle. Jugée pour désertion, elle est retournée enchaînée à Noxus.",
        adv: "Après un violent combat contre celles qui l'avaient retrouvée, elle se rendit et fut reconnue coupable de désertion. De retour à Noxus, les fers aux mains, elle ne sait pas ce que lui réserve cet empire qu'on dit changé depuis la mort de Darkwill."
      }
    },
    nouvelles: [
      { slug: 'riven-color-story', titre: 'Lézardes et cicatrices', auteur: 'Dana Luery Shaw', resume: "Une réparatrice ionienne partage un feu avec Riven et lui propose de réparer sa lame ; Riven refuse, car la seule chose qu'elle voudrait réparer ne peut l'être." },
      { slug: 'confessions-of-a-broken-blade-act-1-story', titre: "Confessions d'une lame brisée : partie 1", auteur: 'Ariel Lawrence', resume: "Riven, devenue fermière en Ionia, est convoquée au procès qui doit établir la vérité sur la mort de l'Ancien Souma." },
      { slug: 'confessions-of-a-broken-blade-act-2-story', titre: "Confessions d'une lame brisée : partie 2", auteur: 'Ariel Lawrence', resume: "Au tribunal, face aux images du passé, Riven avoue : c'est elle qui a tué l'Ancien." },
      { slug: 'confessions-of-a-broken-blade-act-3-story', titre: "Confessions d'une lame brisée : partie 3", auteur: 'Ariel Lawrence', resume: "Le verdict tombe, et le couple de fermiers qui l'a recueillie lui offre bien plus qu'un pardon." }
    ],
    relations: [
    ],
    univers: ['Leblanc', 'Yasuo'],
    flous: [
      "La « sorcière pâle » qui a enchanté sa lame n'est pas nommée : Univers relie Riven à LeBlanc, sans en dire plus.",
      "La biographie fait mourir l'Ancien à cause des « pulsions d'autodestruction » de Riven, sans détailler ; la trilogie « Confessions d'une lame brisée » raconte le procès."
    ]
  },

  Samira: {
    slug: 'samira', region: 'noxus', faction: null,
    resume: {
      deb: "Samira est une mercenaire casse-cou qui ne connaît pas la peur. Elle accepte les missions les plus dangereuses de Noxus, avec ses pistolets et son épée.",
      adv: "Réfugiée d'[[shurima|Shurima]] devenue soldate puis mercenaire, Samira a juré de ne plus jamais céder à la peur. Avec son ancienne capitaine [[indari|Indari]] pour lui trouver des contrats, elle enchaîne seule des missions dignes d'un régiment entier."
    },
    bio: {
      origines: {
        deb: "Samira était artiste de rue avec ses parents à Amakra, dans le désert. Quand des envahisseurs ont attaqué sa ville, elle s'est cachée, et elle a juré de ne plus jamais avoir peur.",
        adv: "Dans la ville d'Amakra, au bord du Grand Sai, elle se produisait avec ses parents. La veille de ses quatorze ans, des étrangers en armes, clamant le nom d'un ancien mage, envahirent la ville. Cachée, Samira en voulut non aux tueurs, mais à elle-même. Réfugiée avec sa famille à [[belzhun|Bel'zhun]], ville sous domination noxienne, elle vit en Noxus une opportunité."
      },
      evenements: {
        deb: "Elle s'est engagée dans l'armée noxienne. Dans une unité spéciale, elle a perdu un œil en sauvant sa capitaine, Indari, lors d'une explosion.",
        adv: "Engagée pour l'argent et l'excitation, brillante mais indisciplinée, elle fut recrutée par la capitaine Indari, ancienne saboteuse, dans une unité chargée des missions trop risquées. Dans les Plaines de [[rokrund|Rokrund]], la forteresse rebelle explosa : Samira perdit l'œil droit en sauvant Indari, paralysée des jambes. Indari dissout l'unité."
      },
      aujourdhui: {
        deb: "Indari lui trouve maintenant des contrats de mercenaire. Samira part seule là où d'autres enverraient une armée, et adore ça.",
        adv: "Ennuyée par la vie civile, Samira proposa à Indari de devenir sa partenaire : l'une trouve les contrats grâce à ses relations, l'autre les exécute seule. Même le Haut commandement admet qu'aucun mercenaire n'est mieux placé pour les missions les plus dangereuses."
      }
    },
    nouvelles: [
      { slug: 'samira-color-story', titre: 'Élan téméraire', auteur: 'Michael Luo', resume: "Samira se fait tatouer dans une boutique d'armes douteuse, sous l'œil d'Indari ; une fois partie, une femme au visage pâle ordonne à Indari de lui donner tout ce qu'elle veut." }
    ],
    relations: [],
    univers: ['Darius', 'Leblanc'],
    flous: [
      "La fin d'« Élan téméraire » montre une femme pâle veiller en secret sur la carrière de Samira : la nouvelle ne la nomme pas, Univers relie Samira à LeBlanc.",
      "Le nom de « l'ancien mage » invoqué par les envahisseurs d'Amakra n'est pas donné."
    ]
  },

  Sion: {
    slug: 'sion', region: 'noxus', faction: null,
    resume: {
      deb: "Sion est un guerrier noxien mort au combat il y a plus d'un siècle, ramené à la vie par la magie. Devenu un monstre incontrôlable, il ne pense plus qu'au massacre.",
      adv: "Seigneur de guerre tué en duel par le roi [[jarvan-ier|Jarvan Ier]] de [[demacia|Demacia]], qu'il étrangla en mourant, Sion a été ranimé par la [[rose-noire|Rose noire]] pour [[darkwill|Darkwill]]. Trop incontrôlable, il fut enchaîné sous sa statue ; {{Swain}} le libère désormais contre les régions rebelles."
    },
    bio: {
      origines: {
        deb: "Sion était un chef de guerre très brutal. Il a juré à ses ancêtres de ne jamais reculer et de mourir au combat.",
        adv: "Il y a plus d'un siècle, Sion s'imposa en massacrant quiconque se trouvait sur sa route. Dernier représentant d'une peuplade militaire présente depuis la fondation de Noxus, il avait juré de ne jamais reculer."
      },
      evenements: {
        deb: "À Hvardis, il a chargé l'armée de Demacia. Abandonné par ses alliés, il a tué le roi Jarvan Ier en mourant. Cinquante ans plus tard, la Rose noire l'a ramené à la vie, mais il tuait tout le monde, alors on l'a enfermé.",
        adv: "Quand Demacia repoussa Noxus jusqu'à [[hvardis|Hvardis]], Sion jeta par-dessus les remparts le commandant qui refusait de sortir et chargea. Abandonné par la garnison, criblé de lames, il atteignit Jarvan Ier ; le roi lui porta le coup fatal, mais Sion ne mourut qu'après l'avoir étranglé, la couronne à la main. Un demi-siècle plus tard, la Rose noire le ranima pour Darkwill : il tua amis comme ennemis, et Darkwill le fit enchaîner sous sa statue géante au [[bastion-immortel|Bastion immortel]]."
      },
      aujourdhui: {
        deb: "Swain l'a libéré pour punir Hvardis, qui s'était révoltée. Sion a rasé la ville. Il ne se souvient presque plus de sa vie, mais le monde tremble à son nom.",
        adv: "Sous Swain, il fut envoyé en cage de fer contre Hvardis, qui avait fait sécession, et rasa la ville en riant. D'autres régions rebelles se soumirent par peur. Il ne se souvient que de fragments de sa vie et attend chaque réouverture de sa tombe pour verser le sang."
      }
    },
    nouvelles: [
      { slug: 'sion-color-story', titre: "Dans l'esprit d'un fou", auteur: '', resume: "Les pensées hachées de Sion, entre soif de sang et souvenirs effacés, et un message qu'il tente de ne pas oublier : « Gare aux corbeaux »." }
    ],
    relations: [
      { id: 'Swain', type: 'allie', phrase: "Le Grand général le libère pour écraser les régions rebelles ; Sion se méfie pourtant des « corbeaux »." },
      { id: 'JarvanIV', type: 'ennemi', phrase: "Sion a tué son ancêtre, le roi Jarvan Ier, à Hvardis." }
    ],
    univers: ['Swain', 'JarvanIV', 'Leblanc'],
    flous: [
      "Le message « Gare aux corbeaux » de sa nouvelle vise visiblement Swain, mais Sion lui-même ne sait plus qui le lui a dit ni pourquoi."
    ]
  },

  Swain: {
    slug: 'swain', region: 'noxus', faction: 'trifarix',
    resume: {
      deb: "Swain est le Grand général de Noxus. Ancien général blessé et chassé, il a pris le pouvoir avec l'aide d'un démon et créé la Trifarix, un conseil de trois chefs.",
      adv: "Patricien qui a dénoncé la [[rose-noire|Rose noire]] avant d'en être la victime, Jericho Swain a trouvé au fond du [[bastion-immortel|Bastion immortel]] une entité démoniaque qu'il a appris à contrôler. Il a renversé [[darkwill|Darkwill]], arrêté ses guerres et fondé la [[trifarix|Trifarix]]. Il accueille tous ceux qui servent l'empire, y compris ses ennemis."
    },
    bio: {
      origines: {
        deb: "Swain est né dans une vieille famille noble. Jeune, il a découvert un complot de nobles contre l'empereur et a exécuté lui-même les coupables, même ses propres parents.",
        adv: "Issu d'une famille patricienne aussi ancienne que les murs de Noxus, il découvrit le complot des maisons nobles réunies sous le symbole d'une rose noire et exécuta les instigateurs, parents compris : leurs murmures sur une « femme pâle » l'avaient alerté. Récompensé par un poste militaire, il comprit au front que la force de Noxus vient de sa capacité à unir des gens de toutes origines. Il s'illustra à l'ouest puis à [[shurima|Shurima]], où ses forces élevèrent des [[noxtoraa|noxtoraa]]."
      },
      evenements: {
        deb: "En Ionia, il a perdu une grande bataille et a été gravement blessé. Mourant, il a compris que la Rose noire l'avait trahi. Il a découvert un démon dans le Bastion immortel et a appris à le dominer.",
        adv: "À la [[bataille-placidium|bataille du Placidium]], il fut écrasé, le genou broyé et le bras gauche lacéré. Agonisant, il vit dans l'œil d'un corbeau la vérité : la Rose noire avait séduit Darkwill et l'avait envoyé mourir au front. Chassé de l'armée, il découvrit dans les profondeurs du Bastion une entité ancienne qui dévore les mourants et leurs secrets, et y vit une façon de la contrôler. Après des années de préparation, aidé de ses alliés, il prit Noxus en une nuit ; guéri par le démon, il écrasa Darkwill devant ses partisans."
      },
      aujourdhui: {
        deb: "Swain dirige Noxus avec la Trifarix pour qu'aucune personne seule n'ait tout le pouvoir. Il sait que la Rose noire complote contre lui, mais il la laisse faire… pour l'instant.",
        adv: "Il a mis fin aux campagnes impossibles de Darkwill et créé la Trifarix pour qu'aucun individu ne règne seul. Il accueille quiconque se voue à l'empire, même la Rose noire. Il accumule les connaissances, conscient de dangers plus grands, tandis que beaucoup de Noxiens se demandent si ses propres actes ne sont pas plus sombres encore."
      }
    },
    nouvelles: [
      { slug: 'swain-color-story', titre: 'Le complot de la poudre noire', auteur: 'David Slagle', resume: "Un conjuré raconte le conseil stratégique où il devait tuer Swain… et ce qui arrive à ceux qui échouent face au Grand général et à ses corbeaux." },
      { slug: 'trifarian-legion', titre: 'Les Principes de la force', auteur: 'Anthony Reynolds', resume: "La conquête de la forteresse de Delverhold vue par Alyssa, fille du seigneur vaincu, qui choisit l'avenir plutôt que la nostalgie." },
      { slug: 'proclamation-of-the-trifarix', titre: 'Proclamation de la Trifarix', auteur: '', resume: "La proclamation officielle du nouveau régime, suivie d'une analyse de ses lois et de leurs conséquences pour les maisons nobles." }
    ],
    relations: [
      { id: 'Leblanc', type: 'ennemi', phrase: "Elle l'a manipulé puis envoyé mourir en Ionia ; il la laisse aujourd'hui servir l'empire en la sachant hostile." },
      { id: 'Darius', type: 'allie', phrase: "La Main de Noxus a accepté son coup d'État et siège avec lui à la Trifarix." },
      { id: 'Draven', type: 'allie', phrase: "Il l'a recruté au fond des tavernes ; Draven a été essentiel au renversement de Darkwill." },
      { id: 'Vladimir', type: 'rival', phrase: "Vladimir s'oppose publiquement à la Trifarix, et Swain semble commencer à comprendre sa vraie nature." },
      { id: 'Briar', type: 'ennemi', phrase: "La Rose noire a lancé Briar contre sa révolte ; ses gardes l'ont capturée." },
      { id: 'Sion', type: 'allie', phrase: "Il libère Sion pour écraser Hvardis et les autres régions rebelles." },
      { id: 'Gangplank', type: 'ennemi', phrase: "Le pirate lui a volé le Léviathan, son navire amiral ; on dit que Swain a juré de le faire écarteler." },
      { id: 'Irelia', type: 'ennemi', phrase: "La jeune danseuse ionienne qui l'a frappé au Placidium, tournant de la guerre d'Ionia." },
      { id: 'Urgot', type: 'ennemi', phrase: "Il a fait éloigner le bourreau Urgot à Zaun, par une fausse mission, pendant qu'il prenait le pouvoir." }
    ],
    univers: ['Leblanc', 'Darius', 'Katarina', 'Draven', 'Vladimir'],
    flous: [
      "La nature exacte de l'entité du Bastion (le « démon ») n'est pas décrite en détail ; sa biographie parle d'« une entité ancienne » qui dévore les secrets des mourants.",
      "Le troisième membre de la Trifarix (la ruse) n'est pas nommé dans ces biographies."
    ]
  },

  Talon: {
    slug: 'talon', region: 'noxus', faction: 'maison-du-couteau', courte: true,
    resume: {
      deb: "Talon est un assassin noxien qui a grandi seul dans les rues. Il ne sert qu'un homme, le général Du Couteau, et le cherche depuis sa disparition.",
      adv: "Orphelin des bas-fonds de Noxus, Talon a été recruté par le [[general-du-couteau|général Du Couteau]], le seul à l'avoir battu en duel. Fidèle à lui seul, il le cherche partout depuis sa disparition."
    },
    bio: {
      origines: {
        deb: "Talon ne se souvient d'aucune famille. Il a survécu dans les souterrains de Noxus en volant, et il a tué tous les assassins envoyés pour le recruter de force.",
        adv: "Ses plus anciens souvenirs sont les passages souterrains de Noxus et une lame. Voleur habile, il devint une menace ; les guildes noxiennes lui laissèrent le choix entre les rejoindre ou mourir. Il abandonna leurs envoyés dans les égouts."
      },
      evenements: {
        deb: "Un jour, un assassin l'a battu : c'était le général Du Couteau. Talon a accepté de travailler pour lui, et pour lui seul.",
        adv: "Un assaillant finit par le désarmer : le général Du Couteau. Il lui offrit la mort ou une vie d'agent du Haut commandement. Talon choisit de vivre, à condition de ne servir que lui, le seul qu'il ne pouvait battre. Il remplit ses missions secrètes de [[freljord]] jusqu'au cœur de [[demacia]]."
      },
      aujourdhui: {
        deb: "Le général a disparu. Talon aurait pu redevenir libre, mais il le respecte trop : il parcourt le monde pour le retrouver.",
        adv: "Quand le général disparut, Talon envisagea de reprendre sa liberté, mais le respect l'emporta : il parcourt le monde pour retrouver les responsables de cette disparition."
      }
    },
    nouvelles: [
      { slug: 'name-of-the-blade', titre: 'Le nom de la lame', auteur: 'Ian St. Martin', resume: "Caché dans l'ombre, Talon regarde Katarina se battre sans intervenir. Le couteau qu'il garde porte un nom : le sien." }
    ],
    relations: [
      { id: 'Katarina', type: 'allie', phrase: "Fille de son maître ; dans « Le nom de la lame », il veille sur elle sans se montrer." }
    ],
    univers: ['Katarina', 'Quinn', 'Cassiopeia'],
    flous: [
      "Sa biographie officielle est très courte : elle ne dit rien de ses liens avec Quinn et Cassiopeia, que cite Univers.",
      "La disparition du général Du Couteau reste inexpliquée dans les sources utilisées."
    ]
  },

  Vladimir: {
    slug: 'vladimir', region: 'noxus', faction: 'rose-noire',
    resume: {
      deb: "Vladimir est un mage du sang immortel, plus vieux que Noxus. Avec LeBlanc, il a fondé la Rose noire. Il vit comme si la vie était une grande fête sans fin.",
      adv: "Ancien prince donné en otage aux [[darkin|Darkin]], Vladimir apprit leur [[hemomancie|hémomancie]] avant de tuer son propre maître et d'absorber sa puissance. Cofondateur de la [[rose-noire|Rose noire]] avec {{Leblanc}}, il a répandu la magie du sang dans l'armée et l'aristocratie, et s'oppose aujourd'hui publiquement à la [[trifarix|Trifarix]]."
    },
    bio: {
      origines: {
        deb: "Il y a très longtemps, Vladimir était un jeune prince donné en otage à des dieux-guerriers cruels, les Darkin. Il a été le premier humain autorisé à apprendre leur magie du sang.",
        adv: "Selon la légende, il était le prince d'un royaume menacé pendant la [[guerre-darkin|guerre des Darkin]] ; loin dans l'ordre de succession, il fut livré en otage. Persuadé de valoir mieux que les autres vassaux, il fut le premier mortel autorisé à étudier l'art de modeler la chair et de transmuter le sang, et gouverna ses sujets avec autant de cruauté que ses maîtres."
      },
      evenements: {
        deb: "Quand les Darkin sont tombés, Vladimir a tué son propre maître en secret et a pris sa puissance. Plus tard, il a fait un pacte avec la sorcière LeBlanc : la Rose noire était née.",
        adv: "Un texte conservé au [[bastion-immortel|Bastion immortel]] affirme que son maître ne fut pas emprisonné mais tué par sa propre armée : c'est Vladimir qui porta le coup de grâce, absorbant assez de puissance pour renouveler sa chair. Il se régénère depuis par des rituels abjects. Au temps de {{Mordekaiser}}, LeBlanc vint proposer un pacte à cette entité qui hantait les falaises de l'est : le vin tourna, les roses devinrent noires. Leur société secrète guida le trône de Noxus pendant plus d'un millénaire."
      },
      aujourdhui: {
        deb: "Après le coup d'État de Swain, Vladimir est revenu sur le devant de la scène pour s'opposer au nouveau pouvoir. Swain commence à deviner qui il est vraiment.",
        adv: "Il fréquente la cour aux époques « intéressantes », puis disparaît pour cacher son âge. Le [[cercle-ecarlate|Cercle écarlate]], une secte récente, le vénère. Avec la montée de Swain, il est réapparu en homme du monde, opposant à la Trifarix, au risque de trop s'exposer : Swain semble comprendre sa vraie nature."
      }
    },
    nouvelles: [
      { slug: 'vladimir-color-story', titre: 'Seul', auteur: 'Ian St. Martin', resume: "Une orpheline découvre la nuit une lumière étrange dans son orphelinat ; Vladimir, peintre mélancolique, en fait une œuvre où la tristesse devient beauté." },
      { slug: 'art-is-life', titre: 'Un art vivant', auteur: 'Graham McNeill', resume: "Maura, une jeune artiste, est attirée dans un quartier silencieux de Noxus où Vladimir lui propose de créer avec lui quelque chose d'immortel." }
    ],
    relations: [
      { id: 'Leblanc', type: 'allie', phrase: "Ensemble, ils ont fondé la Rose noire lors d'un festin où les roses devinrent noires." },
      { id: 'Swain', type: 'rival', phrase: "Il s'oppose publiquement à la Trifarix, et Swain commence à percer sa véritable nature." }
    ],
    univers: ['Swain', 'Leblanc', 'Elise', 'Kayn'],
    flous: [
      "Tout le passé de Vladimir est présenté comme une légende : lui-même ne s'en souvient presque pas et le consigne dans ses chroniques.",
      "Le nom de son maître Darkin n'est pas donné."
    ]
  }
};
