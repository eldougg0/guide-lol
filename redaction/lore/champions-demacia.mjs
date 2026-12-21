// Lore des champions de Demacia, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

export default {
  Fiora: {
    slug: 'fiora', region: 'demacia', faction: 'maison-laurent',
    resume: {
      deb: "Fiora est la meilleure duelliste de Demacia. Elle a refusé le mariage qu'on lui imposait, a dû affronter son propre père en duel, et dirige aujourd'hui sa noble famille.",
      adv: "Cadette de la [[maison-laurent|maison Laurent]], Fiora a refusé d'être un pion matrimonial et a racheté l'honneur de sa famille en tuant son père lors d'un duel légal. Devenue cheffe de sa maison malgré les rumeurs, elle a fait du duel un art qui ne se termine pas forcément par la mort, sans hésiter à le prouver l'épée à la main."
    },
    bio: {
      origines: {
        deb: "Enfant, Fiora préférait l'épée aux poupées. Elle s'entraînait en secret avec la rapière de son frère.",
        adv: "Destinée à servir les alliances de sa famille par le mariage, Fiora détourna chaque cadeau de ses parents : les poupées partaient chez ses servantes, les mannequins de couture servaient de cibles. Elle obligea son frère aîné à lui enseigner l'escrime en cachette."
      },
      evenements: {
        deb: "Le jour de son mariage arrangé, elle a refusé publiquement. Son père a triché pour éviter un duel à mort, a été condamné, et Fiora a dû le combattre elle-même pour sauver le nom de sa famille.",
        adv: "À dix-huit ans, on la fiança à un membre de la [[maison-crownguard|famille Crownguard]]. Elle rompit publiquement le jour des noces, ce qui exigeait réparation par un duel à mort. Son père Sébastien prit sa place, puis tenta de droguer le champion adverse et fut arrêté : la loi le condamnait à une mort infamante. Fiora demanda au roi [[jarvan-iii|Jarvan III]] le droit de l'affronter elle-même ; elle l'emporta, en larmes, et le roi déclara la dette lavée et Fiora héritière de sa maison."
      },
      aujourdhui: {
        deb: "Malgré les ragots, Fiora dirige sa famille. Elle a anobli ses cousins duellistes et veut montrer qu'un duel ne doit pas toujours finir par une mort.",
        adv: "La cour lui reproche d'avoir pris la place de ses frères et de refuser tout mariage. Plutôt que de répondre par l'épée, elle anoblit des cousins réputés pour leur escrime et se consacre avec eux à perfectionner l'art du duel dans tout le royaume. Ceux qui contestent cette vision peuvent toujours la défier."
      }
    },
    nouvelles: [
      { slug: 'fiora-color-story', titre: "Une question d'honneur", auteur: '', resume: "Dans la Salle des Lames, Fiora affronte un noble venu répondre à son défi. Le duel est bref ; ensuite, elle confie à son frère que chaque combat est une étape vers une « rédemption » dont elle ne dit pas qui elle concerne." }
    ],
    relations: [],
    univers: ['JarvanIV', 'Garen', 'Jax'],
    flous: [
      "Ce que Fiora et son père se sont dit dans sa cellule, la veille du duel, reste volontairement secret dans la biographie."
    ]
  },

  Galio: {
    slug: 'galio', region: 'demacia', faction: null,
    resume: {
      deb: "Galio est une immense statue de pierre qui protège Demacia. Il ne se réveille que lorsque de la magie puissante le touche, et il rêve de pouvoir défendre son peuple pour toujours.",
      adv: "Colosse de [[petricite|pétricite]] sculpté pour porter au combat la protection anti-magie de [[demacia]], Galio prend vie au contact d'une magie puissante. Conscient même immobile, il a appris à aimer les humains éphémères qui vivent à ses pieds et espère un jour recevoir assez de magie pour ne plus se rendormir."
    },
    bio: {
      origines: {
        deb: "Après les Guerres runiques, des réfugiés ont fondé Demacia dans une forêt qui bloquait la magie. Ils ont fabriqué une pierre anti-magie, la pétricite, et le sculpteur Durand en a fait une statue géante : Galio.",
        adv: "Des réfugiés des [[guerres-runiques|Guerres runiques]], poursuivis par des mages, découvrirent une [[foret-petrifiee|forêt pétrifiée]] où la sorcellerie échouait. Ils y fondèrent leur foyer et inventèrent la [[petricite|pétricite]]. Pour emporter cette protection sur le champ de bataille, ils commandèrent un bouclier au sculpteur [[durand|Durand]], qui livra à la place une gigantesque statue ailée, tirée jusqu'au front par des bœufs."
      },
      evenements: {
        deb: "Pendant une bataille contre des mages de guerre, la statue a absorbé tant de magie qu'elle s'est réveillée. Galio a sauvé l'armée, puis s'est figé à nouveau.",
        adv: "Dans la chaîne des Crocs Verts, après treize jours de bombardement par la Phalange arcanique, la magie accumulée éveilla Galio : il protégea les troupes de son corps puis écrasa les mages, avant de redevenir statue. Personne ne crut les survivants. Galio, lui, restait conscient et regardait les générations disparaître, comprenant peu à peu que les humains, eux, ne se réparent pas."
      },
      aujourdhui: {
        deb: "La magie est devenue rare, et Galio dort presque toujours. Il veut surtout protéger les Demaciens.",
        adv: "Rarement appelé au combat au fil des siècles, Galio observe le royaume dans une sorte de rêve éveillé. Son but n'est plus le plaisir du combat mais la protection de son peuple, et son plus grand espoir est une magie assez puissante pour le garder éveillé."
      }
    },
    nouvelles: [
      { slug: 'galio-color-story', titre: "L'éveil d'un héros", auteur: '', resume: "Face à une armée du nord accompagnée d'un sorcier, Galio se réveille, sauve de nombreux soldats, puis sent la vie le quitter de nouveau et s'interroge sur sa propre nature." },
      { slug: 'flesh-and-stone', titre: 'La chair et la roche', auteur: '', resume: "Une jeune {{Lux}} de treize ans, qui cache sa magie, trouve auprès du colosse un ami inattendu et apprend à mieux accepter son pouvoir." }
    ],
    relations: [
      { id: 'Lux', type: 'allie', phrase: "Dans la nouvelle « La chair et la roche », la jeune Lux trouve en lui un ami et un confident." }
    ],
    univers: ['Kayle', 'Morgana', 'Lux', 'Sylas'],
    flous: []
  },

  Garen: {
    slug: 'garen', region: 'demacia', faction: 'maison-crownguard',
    resume: {
      deb: "Garen est le plus grand guerrier de Demacia et le chef du Détachement hardi. Il déteste la magie, mais il soupçonne que sa propre sœur, Lux, est une mage.",
      adv: "Héritier de la [[maison-crownguard|maison Crownguard]], Garen est devenu Capitaine-Épée du [[detachement-hardi|Détachement hardi]] et incarne les idéaux de [[demacia]]. Marqué par la mort d'un oncle tué par un mage, il voit la magie comme le plus grand danger du royaume, ce qui le place en porte-à-faux avec sa sœur {{Lux}}, dont il devine le secret."
    },
    bio: {
      origines: {
        deb: "Garen vient d'une famille noble qui protège les rois. Quand il avait dix ans, un mage a tué son oncle : il a juré de protéger Demacia de la magie.",
        adv: "Fils de Pieter Crownguard et neveu de [[tianna|Tianna]], commandante du Détachement hardi, Garen grandit à [[haut-lac-dargent|Haut-Lac-d'Argent]]. Un oncle chevalier-éclaireur, qui lui avait raconté les dangers du dehors, fut tué par un mage peu avant ses onze ans. Garen en conclut que la magie était la pire menace du royaume."
      },
      evenements: {
        deb: "Il est entré dans l'armée à douze ans. Il y est devenu le meilleur ami du prince Jarvan, puis un héros de guerre.",
        adv: "Engagé à douze ans, il se lia d'amitié avec le prince {{JarvanIV}}. À dix-huit ans, il avait combattu aux frontières de [[freljord]], démantelé la secte de la Forêt silencieuse et défendu Alberoc. Honoré par [[jarvan-iii|Jarvan III]] au Hall des braves, il entra au Détachement hardi. À chaque retour, il sentait que Lux possédait la magie, mais refusait d'y penser et gardait ses distances."
      },
      aujourdhui: {
        deb: "Ses compagnons l'ont choisi comme chef du Détachement hardi. Il défend le royaume contre tous ses ennemis.",
        adv: "À la mort au combat de son prédécesseur, ses compagnons le portèrent à la tête du Détachement hardi. Il reste le combattant le plus redouté de Demacia et le symbole vivant de ses idéaux, tout en évitant la question qu'il redoute : que ferait-il si les soupçons sur sa sœur se confirmaient ?"
      }
    },
    nouvelles: [
      { slug: 'garen-color-story', titre: 'La sorcière et le soldat', auteur: '', resume: "Une vieille sorcière, la Dame des pierres, tient un soldat demacien captif. Garen vient le chercher, accepte ses règles, puis la vainc et ramène son frère d'armes." },
      { slug: 'for-demacia', titre: 'Pour Demacia', auteur: '', resume: "{{Lux}} et Garen se retrouvent dans le nord, à Fossemont. À la fin, Lux lui reproche de refuser toute nuance ; Garen répond que Demacia, menacée de toutes parts, ne peut se permettre le doute." }
    ],
    relations: [
      { id: 'Lux', type: 'famille', phrase: "Sa petite sœur. Il l'aime plus que tout, mais soupçonne qu'elle est une mage et redoute ce que son devoir lui imposerait." },
      { id: 'JarvanIV', type: 'allie', phrase: "Ami inséparable depuis l'entraînement militaire : Garen admire le prince stratège, qu'il est destiné à servir." },
      { id: 'Taric', type: 'allie', phrase: "Selon la biographie de Taric, Garen était son ami ; devenu capitaine-épée, il l'a condamné à la Couronne de Pierre pour lui sauver la vie." }
    ],
    univers: ['Lux', 'JarvanIV', 'Quinn'],
    flous: []
  },

  JarvanIV: {
    slug: 'jarvaniv', region: 'demacia', faction: 'couronne-demacia',
    resume: {
      deb: "Jarvan IV est le prince héritier de Demacia. Il veut prouver sa valeur sur le champ de bataille et devenir un bon roi.",
      adv: "Fils unique du roi [[jarvan-iii|Jarvan III]], élevé dans le culte du devoir et formé par {{XinZhao}}, Jarvan a voulu faire ses preuves au front. Sauvé par {{Shyvana}} puis vainqueur du dragon [[yvva|Yvva]] à ses côtés, il a compris la force d'un peuple uni. Depuis la mort soudaine de son père, les grandes familles n'ont pas encore accepté sa succession."
    },
    bio: {
      origines: {
        deb: "Sa mère est morte à sa naissance. Son père, le roi, a tout misé sur lui. Il a été éduqué par Xin Zhao et est devenu l'ami de Garen.",
        adv: "Le mariage de Jarvan III devait apaiser les querelles des nobles, mais la reine Catherine mourut en couches. Le roi jura de ne jamais se remarier et reporta tous ses espoirs sur son fils, protégé à chaque instant. Le sénéchal {{XinZhao}} lui enseigna l'histoire, la philosophie ionienne et l'art de la guerre ; à l'entraînement, il devint inséparable de {{Garen}}."
      },
      evenements: {
        deb: "Il est parti combattre Noxus contre l'avis de tous et a failli mourir. Shyvana l'a sauvé, puis ils ont vaincu ensemble un terrible dragon.",
        adv: "Nommé général honoraire, il voulut pacifier la frontière disputée avec [[noxus]] au-delà des Monts d'argent, là où un Noxien avait tué son arrière-grand-père. Un tir d'artillerie le précipita dans le vide. {{Shyvana}} le ramena au château de [[grivemuraille|Grivemuraille]]. Quand le dragon [[yvva|Yvva]] attaqua, Jarvan organisa la défense pendant que Shyvana combattait sa mère dans le ciel ; il rentra en triomphe avec le crâne du dragon et fit de Shyvana sa protectrice."
      },
      aujourdhui: {
        deb: "Jarvan veut que tout Demacia s'unisse face aux menaces. Il doit un jour devenir roi.",
        adv: "Devenu un acteur clé des affaires du royaume, il compte sur Garen, Shyvana et les vétérans de Grivemuraille pour défendre Demacia. La page Univers de la région précise que son père est mort subitement et que les autres familles nobles n'ont pas encore approuvé son accession au trône."
      }
    },
    nouvelles: [
      { slug: 'jarvaniv-color-story', titre: 'Ivoire, ébène, jaspe', auteur: '', resume: "Penchés sur une carte où des pions représentent les armées, Jarvan et ses généraux préparent la riposte contre une reine argoth. Le prince choisit de mener lui-même l'attaque la plus risquée." }
    ],
    relations: [
      { id: 'Garen', type: 'allie', phrase: "Son meilleur ami depuis l'adolescence, aujourd'hui chef du Détachement hardi." },
      { id: 'Shyvana', type: 'allie', phrase: "Elle lui a sauvé la vie ; ensemble ils ont vaincu Yvva, et il lui a promis une place à ses côtés pour toujours." },
      { id: 'XinZhao', type: 'mentor', phrase: "Le sénéchal de son père lui a enseigné l'histoire, la philosophie et les arts de la guerre." },
      { id: 'Sion', type: 'ennemi', phrase: "Le seigneur de guerre noxien qui a tué son ancêtre, le roi Jarvan Ier, à Hvardis." }
    ],
    univers: ['Garen', 'Shyvana', 'XinZhao', 'Lux'],
    flous: [
      "Sa biographie dit qu'il « devra un jour » succéder à son père, alors que la page Univers de Demacia et la biographie de {{Sona}} indiquent que Jarvan III est mort. La biographie de Jarvan n'a sans doute pas été mise à jour ; nous suivons la page de la région.",
      "Les causes de la mort de Jarvan III ne sont pas détaillées dans les sources utilisées : « décès soudain » pour la page de la région, « assassinat » pour la biographie de Sona."
    ]
  },

  Kayle: {
    slug: 'kayle', region: 'demacia', faction: null,
    resume: {
      deb: "Kayle est une guerrière ailée, fille d'une déesse de la Justice. Elle a protégé les débuts de Demacia, puis l'a quittée pour devenir aussi parfaite et juste que sa mère.",
      adv: "Fille de [[mihira|Mihira]], devenue l'hôte de la [[manifestations|Manifestation]] de la Justice à [[mount-targon|Targon]], Kayle reçut la moitié de l'épée céleste de sa mère et devint, avec sa jumelle {{Morgana}}, une Protectrice ailée de [[demacia]]. Sa quête de justice devint implacable ; après sa rupture avec sa sœur, elle partit vers Targon. Absente depuis des siècles, elle a profondément inspiré les lois du royaume."
    },
    bio: {
      origines: {
        deb: "Kayle et Morgana sont nées pendant les Guerres runiques, sur le mont Targon, où leur mère est devenue une déesse. Leur père les a emmenées dans une colonie protégée de la magie : la future Demacia.",
        adv: "Pendant les [[guerres-runiques|Guerres runiques]], Mihira et Kilam gravirent Targon pour sauver leur tribu ; au sommet, Mihira, enceinte, devint le réceptacle de la Manifestation de la Justice. Inquiet de cette divinité et des sorciers qu'elle attirait, Kilam emmena les jumelles dans une colonie dont la terre protégeait de la magie. Kayle, l'aînée, défendait déjà les règles de la colonie et croyait que sa mère avait mis fin aux guerres."
      },
      evenements: {
        deb: "Une épée de feu est tombée du ciel. En la touchant, les deux sœurs ont reçu des ailes. Kayle est devenue de plus en plus sévère, jusqu'à un combat terrible contre Morgana, pendant lequel leur père est mort.",
        adv: "L'épée de Mihira tomba du ciel et se brisa en deux ; en saisissant chacune une moitié, les sœurs reçurent des ailes et devinrent les Protectrices ailées. Kayle mena des milices et créa un ordre de juges armés, mais tolérait que Morgana réhabilite des coupables. Son protégé Ronas tenta d'emprisonner Morgana et mourut dans l'émeute qui suivit ; Kayle voulut purifier la cité par le feu et affronta sa sœur dans le ciel. Kilam mourut dans les combats. Kayle jura de ne plus céder aux émotions humaines."
      },
      aujourdhui: {
        deb: "Kayle est partie vers Targon il y a des siècles. Les Demaciens vénèrent encore la Protectrice ailée et espèrent son retour, mais d'autres le redoutent.",
        adv: "Elle s'envola vers Targon pour rejoindre sa mère et accomplir sa destinée de Manifestation de la Justice. Statues et icônes de la [[protectrice-ailee|Protectrice ailée]] parsèment Demacia ; beaucoup espèrent son retour en temps de crise, d'autres prient pour qu'il n'ait jamais lieu."
      }
    },
    nouvelles: [
      { slug: 'kayle-color-story', titre: 'Dans les feux de la justice', auteur: '', resume: "Un jeune soldat se recueille devant une statue de la Protectrice ; une Illuminatrice lui conseille d'agir comme elle le ferait, quitte à verser le sang. Il croit voir une flamme briller sous le heaume de pierre." },
      { slug: 'canticleofthewingedsisters', titre: 'Cantique des Sœurs Ailées', auteur: '', resume: "Un poème épique retrouvé dans la bibliothèque des Crownguard raconte la naissance des jumelles, leur rupture et l'espoir du retour de la Vertueuse. C'est une version légendaire, écrite du point de vue de Demacia." }
    ],
    relations: [
      { id: 'Morgana', type: 'famille', phrase: "Sa sœur jumelle. Unies au début comme Protectrices ailées, elles se sont affrontées dans le ciel avant de se séparer." }
    ],
    univers: ['Galio', 'Morgana', 'Taric'],
    flous: [
      "La biographie de Kayle et celle de Morgana racontent la même rupture avec des différences : chez Kayle, Ronas meurt dans une émeute ; chez Morgana, c'est elle qui le tue en protégeant ses compagnons. Les deux versions sont officielles et montrent chacune le point de vue d'une sœur.",
      "Kayle est rattachée à Demacia par Univers, mais elle est née à Targon et y serait retournée."
    ]
  },

  Lux: {
    slug: 'lux', region: 'demacia', faction: 'maison-crownguard',
    resume: {
      deb: "Lux est une jeune noble de Demacia qui cache un secret : elle est une mage de lumière, dans un pays où la magie est interdite. Elle rêve d'un Demacia plus juste pour les mages.",
      adv: "Luxanna Crownguard, sœur cadette de {{Garen}}, a découvert sa magie de lumière dans un royaume qui persécute les mages. Elle l'a apprivoisée en secret. Au contact de la capitale et des [[illuminateurs|Illuminateurs]], elle a compris que la voie de Demacia n'est pas la seule et espère faire évoluer son pays vers plus de justice et d'acceptation des mages."
    },
    bio: {
      origines: {
        deb: "Lux a grandi dans la famille Crownguard, qui protège les rois. Elle était curieuse et voulait découvrir le monde, au lieu de gérer les terres de sa famille.",
        adv: "Née à [[haut-lac-dargent|Haut-Lac-d'Argent]], Lux devait aider à gérer les domaines pendant que Garen servait dans l'armée. Elle questionnait tout et rêvait de voyages, ce qui désespérait ses précepteurs. Elle grandit dans un royaume dont les contes mettent en garde contre la magie, et dont un mage avait tué son oncle."
      },
      evenements: {
        deb: "Attaquée par des loups, Lux a fait jaillir une lumière magique qui les a chassés. Terrifiée, elle a gardé le secret et s'est entraînée seule.",
        adv: "Attaquée de nuit par des loups à dents de sabre, elle libéra un torrent de lumière. Craignant l'exil, la prison et le déshonneur de sa famille, elle se tut et apprit seule à donner forme à la lumière. À seize ans, venue à la capitale pour l'entrée de Garen au [[detachement-hardi|Détachement hardi]], elle découvrit les Illuminateurs et se lia d'amitié avec [[kahina|Kahina]], qui l'entraîna au combat."
      },
      aujourdhui: {
        deb: "Lux aime son pays, mais elle veut qu'il change et accepte mieux les mages comme elle.",
        adv: "Elle comprend désormais que la manière de vivre demacienne n'est qu'une parmi d'autres, et son amour pour le royaume ne l'empêche plus de vouloir le réformer. D'autres biographies, comme celle de {{Sylas}}, montrent que ses actes ont déjà eu des conséquences lourdes."
      }
    },
    nouvelles: [
      { slug: 'flesh-and-stone', titre: 'La chair et la roche', auteur: '', resume: "À treize ans, Lux lutte pour contenir sa magie. Elle trouve en {{Galio}} un allié et finit par comprendre que l'ombre et la lumière coexistent." },
      { slug: 'lux-color-story', titre: 'Dernière lumière', auteur: '', resume: "Après un tremblement de terre à Terbisia, Lux aide les blessés. Elle utilise discrètement sa magie pour offrir un peu de lumière à un jeune homme devenu aveugle." },
      { slug: 'for-demacia', titre: 'Pour Demacia', auteur: '', resume: "Lux et {{Garen}} dans le nord, à Fossemont. La nouvelle se termine sur un désaccord : Lux défend les nuances, Garen les jugements absolus." }
    ],
    relations: [
      { id: 'Garen', type: 'famille', phrase: "Son grand frère, qu'elle admire, mais qui voit dans la magie le pire ennemi du royaume." },
      { id: 'Galio', type: 'allie', phrase: "Le colosse est devenu son ami lorsqu'elle était enfant, selon la nouvelle « La chair et la roche »." },
      { id: 'Sylas', type: 'rival', phrase: "Elle lui rendait visite en prison et l'a aidé ; il l'a manipulée, puis a volé sa magie pour s'évader, en l'épargnant." }
    ],
    univers: ['Garen', 'JarvanIV', 'Galio'],
    flous: []
  },

  Morgana: {
    slug: 'morgana', region: 'demacia', faction: null,
    resume: {
      deb: "Morgana est la sœur jumelle de Kayle. Elle aussi a des ailes, mais elle les a enchaînées pour vivre parmi les humains. Elle aide les rejetés et croit que chacun peut se racheter.",
      adv: "Jumelle de {{Kayle}}, Morgana a rejeté l'héritage céleste de leur mère et choisi de marcher parmi les mortels, ailes enchaînées. Défenseuse des exilés et de ceux qui veulent expier leurs fautes, elle est devenue dans le folklore demacien la mystérieuse « Voilée ». Elle attend dans l'ombre le retour de sa sœur, convaincue qu'il amènera un jugement pour tous."
    },
    bio: {
      origines: {
        deb: "Comme Kayle, Morgana est née à Targon. Leur père les a emmenées dans la colonie qui allait devenir Demacia. Morgana s'inquiétait du mauvais accueil fait aux étrangers et aux mages.",
        adv: "Leur mère [[mihira|Mihira]] devint l'hôte de la Manifestation de la Justice et s'éloigna de ses filles ; leur père Kilam s'enfuit avec elles vers ce qui deviendrait [[demacia]]. Ancienne réfugiée, Morgana fréquentait les mages bannis dans les terres sauvages et finit par en vouloir à sa mère pour la souffrance de son père."
      },
      evenements: {
        deb: "Elle a d'abord refusé ses pouvoirs, puis les a utilisés pour défendre son père. Plus tard, en protégeant ses compagnons, elle a tué le disciple de Kayle. Les deux sœurs se sont battues ; leur père est mort, et Morgana a enchaîné ses ailes.",
        adv: "Elle refusa le don des ailes jusqu'à une attaque où elle sauva Kilam. Les deux sœurs devinrent les Protectrices ailées, mais s'opposèrent : Morgana défendait les pénitents. Ronas, disciple de Kayle, voulut l'arrêter ; elle le tua dans des flammes obscures en protégeant les siens. Pendant le duel aérien qui suivit, elle abandonna en entendant son père, mortellement blessé. Incapable de couper ses ailes, elle les attacha avec des chaînes de fer."
      },
      aujourdhui: {
        deb: "Avec le temps, Demacia l'a oubliée. Elle aide toujours ceux qui viennent la trouver, et elle pense que Kayle reviendra un jour.",
        adv: "Son histoire est devenue un mythe : Demacia ne vénère qu'une seule Protectrice ailée, tandis que les crises sombres de Morgana et sa foi dans la rédemption alimentent les mystères de la [[protectrice-ailee|Voilée]]. Trahie, elle attend dans l'ombre du royaume, persuadée que le réveil de la magie annonce le retour de Kayle."
      }
    },
    nouvelles: [
      { slug: 'morgana-color-story', titre: 'Prière à un sanctuaire en ruines', auteur: '', resume: "Un garçon qui veut se venger de son frère suit sa grand-tante jusqu'à un sanctuaire oublié de la Voilée, où il apprend que l'enseignement vaut mieux que la vengeance." },
      { slug: 'canticleofthewingedsisters', titre: 'Cantique des Sœurs Ailées', auteur: '', resume: "Poème épique demacien sur les deux sœurs. Il glorifie Kayle et ne garde de Morgana qu'un souvenir voilé." }
    ],
    relations: [
      { id: 'Kayle', type: 'famille', phrase: "Sa sœur jumelle : elles se sont séparées après un affrontement qui a coûté la vie à leur père." }
    ],
    univers: ['Kayle', 'Galio', 'Taric'],
    flous: [
      "Les biographies de Morgana et de Kayle racontent la mort de Ronas de façon différente ; chacune adopte le point de vue d'une sœur.",
      "Selon la biographie de Kayle, c'est elle qui jette les deux moitiés de l'épée vers le ciel ; selon celle de Morgana, c'est Morgana qui lui lance sa moitié. Nous ne tranchons pas."
    ]
  },

  Poppy: {
    slug: 'poppy', region: 'demacia', faction: null,
    resume: {
      deb: "Poppy est une petite yordle armée d'un énorme marteau. Elle cherche depuis des années le « héros de Demacia » à qui le donner, sans imaginer que ce héros pourrait être elle-même.",
      adv: "[[yordles|Yordle]] attirée par l'ordre et la discipline des humains, Poppy devint l'amie et l'élève d'[[orlon|Orlon]], l'un des fondateurs de [[demacia]]. Sur son lit de mort, il lui confia son [[marteau-orlon|marteau]], destiné au « héros de Demacia ». Elle le cherche depuis, sans jamais envisager que le héros pourrait être elle."
    },
    bio: {
      origines: {
        deb: "Poppy ne se sentait pas à sa place chez les yordles. Elle a été fascinée par une caravane d'humains très organisés, menée par un commandant nommé Orlon.",
        adv: "Mal à l'aise avec la vie impulsive des yordles, Poppy observait les caravanes de réfugiés de l'ouest de [[valoran|Valoran]]. L'une d'elles, réglée comme une horloge, la fascina : son chef Orlon, en armure de plaques, redonnait courage à tous sans magie."
      },
      evenements: {
        deb: "Elle s'est montrée à Orlon et ils sont devenus inséparables. Elle l'a suivi jusqu'à la fondation de Demacia. Avant de mourir, il lui a donné son marteau pour le héros de Demacia.",
        adv: "Pour la première fois, elle se révéla à un humain. Orlon devint son mentor ; elle était la seule à oser le frapper à l'entraînement et à contester ses ordres. Elle l'accompagna jusqu'à la fondation de Demacia, pensée pour accueillir tous ceux qui servent le bien commun. Mourant, Orlon lui expliqua que le marteau n'avait jamais été pour lui mais pour le « héros de Demacia », seul capable de garder la nation unie."
      },
      aujourdhui: {
        deb: "Poppy parcourt le royaume pour trouver ce héros. Toutes ses tentatives ont mal fini, mais elle ne baisse jamais les bras.",
        adv: "Elle a exploré tout le royaume sans trouver le guerrier mythique ; chaque fois qu'elle a confié l'arme à quelqu'un, le résultat a été désastreux, souvent mortel. Sa ténacité reste intacte, et l'idée qu'elle puisse être l'héroïne ne lui traverse jamais l'esprit."
      }
    },
    nouvelles: [
      { slug: 'poppy-color-story', titre: 'Le tueur', auteur: '', resume: "Sur la piste d'un célèbre tueur de monstres, Poppy affronte un loup des ronces, puis découvre dans un village la statue d'un héros au marteau et repart aussitôt à sa recherche." },
      { slug: 'the-whispering-doodad', titre: 'Le Bidule qui murmure', auteur: '', resume: "Racontée par une clairière magique, l'histoire de deux yordles, {{Lulu}} et {{Tristana}}, confrontées à des soldats noxiens." }
    ],
    relations: [],
    univers: ['Galio', 'Shyvana'],
    flous: [
      "La nouvelle « Le Bidule qui murmure » est rattachée à Poppy par Univers, mais les parties que nous avons lues mettent en scène Lulu et Tristana."
    ]
  },

  Quinn: {
    slug: 'quinn', region: 'demacia', faction: null,
    resume: {
      deb: "Quinn est une éclaireuse de Demacia qui combat avec Valor, un aigle très rare. Après la mort de son frère jumeau, elle a retrouvé sa force grâce à lui.",
      adv: "Chevalière-éclaireuse originaire d'[[alpeval|Alpeval]], Quinn a perdu son jumeau Caleb face à un monstre, puis s'est liée à [[valor|Valor]], un aigle azuré qu'on croyait disparu. Soutenue par [[lestara|Lestara Buvelle]], elle a intégré l'armée et protège les frontières, de Freljord aux territoires occupés par Noxus."
    },
    bio: {
      origines: {
        deb: "Quinn et son jumeau Caleb ont grandi dans un village de montagne. Leur mère, éclaireuse, leur a appris à chasser et à se battre.",
        adv: "Nés à Alpeval, dans le nord-est de [[demacia]], les jumeaux rêvaient de chevalerie depuis la visite du roi [[jarvan-iii|Jarvan III]]. Leur mère, éclaireuse, leur apprit la survie et le combat : Quinn pistait et tirait à l'arc, Caleb appâtait et maniait la lance."
      },
      evenements: {
        deb: "Pendant une chasse avec des nobles, un monstre a tué Caleb. Un an plus tard, le même monstre a attaqué Quinn : un aigle l'a sauvée, et elle l'a appelé Valor.",
        adv: "Engagés pour chasser un éborivore géant, ils sauvèrent le seigneur Barrett Buvelle, mais Caleb fut encorné. Rongée par le deuil, Quinn perdit ses talents. Un an plus tard, sur la tombe de son frère, la même bête la chargea ; un aigle azuré la défendit, et Quinn l'abattit. Elle soigna l'oiseau, le nomma Valor et retrouva l'envie de servir. Lestara Buvelle appuya sa candidature, et Quinn prêta serment."
      },
      aujourdhui: {
        deb: "Quinn préfère la nature aux villes. Avec Valor, elle surveille les frontières du royaume.",
        adv: "Elle préfère l'arrière-pays aux villes, écoute l'expérience de ses subordonnés plutôt que d'imposer son rang, et a mené Valor de [[freljord]] jusqu'aux territoires occupés par [[noxus]]."
      }
    },
    nouvelles: [
      { slug: 'quinn-color-story', titre: 'Les règles de la survie', auteur: '', resume: "Quinn et Valor surprennent un groupe de soldats noxiens trop sûrs d'eux en plein Demacia. Leur présence si loin à l'intérieur du royaume lui fait soupçonner une menace venue du sud." }
    ],
    relations: [
      { id: 'Shyvana', type: 'allie', phrase: "Shyvana l'a aidée à défendre une colonie attaquée par le dragon Yvva." }
    ],
    univers: ['JarvanIV', 'Garen', 'Sona'],
    flous: []
  },

  Shyvana: {
    slug: 'shyvana', region: 'demacia', faction: 'couronne-demacia',
    resume: {
      deb: "Shyvana est une demi-dragonne : elle peut se transformer en dragon. Elle a sauvé le prince Jarvan et vaincu sa propre mère dragon pour protéger Demacia.",
      adv: "Née d'un œuf volé à la dragonne [[yvva|Yvva]], Shyvana a été élevée par le mage voleur, puis traquée par sa mère, qui tua ce père adoptif. Après avoir sauvé {{JarvanIV}} et vaincu Yvva à [[grivemuraille|Grivemuraille]], elle est devenue sa protectrice, dans un royaume qui se méfie de la magie et de ce qu'elle est vraiment."
    },
    bio: {
      origines: {
        deb: "Un mage a volé un œuf de dragon. À la place d'un bébé dragon, une petite fille en est sortie : Shyvana. Le mage l'a élevée comme sa fille.",
        adv: "Bien après la chute de [[shurima]], la dragonne élémentaire Yvva gardait sa couvée sous un volcan. Un mage réussit à voler un œuf ; il en sortit une fillette à la peau violette, qu'il éleva et nomma d'après la légende de sa mère. Shyvana pouvait déjà se changer en créature semblable aux demi-dragons des mythes."
      },
      evenements: {
        deb: "Sa mère dragon a tué son père adoptif. Plus tard, Shyvana a sauvé le prince Jarvan, puis a tué Yvva pendant une bataille terrible au-dessus du château.",
        adv: "En s'aventurant sur le territoire d'Yvva, elle déclencha la colère de la dragonne, qui brûla son père adoptif. Seule, elle aida l'éclaireuse {{Quinn}} à défendre une colonie, puis porta le prince Jarvan, mourant, jusqu'à Grivemuraille. Voulant fuir pour éloigner Yvva, elle accepta finalement de combattre avec Jarvan ; dans le ciel, elle brisa la nuque de sa mère."
      },
      aujourdhui: {
        deb: "Elle est la garde du prince. Mais elle se demande ce qui arriverait si les Demaciens découvraient sa vraie nature.",
        adv: "Accueillie avec une chaleur relative dans un royaume divisé par la méfiance envers la magie, elle protège le prince en gardant le plus souvent forme humaine et se demande sans cesse ce qui changerait si l'on découvrait ce qu'elle est."
      }
    },
    nouvelles: [
      { slug: 'shyvana-color-story', titre: 'La bête ailée', auteur: '', resume: "En patrouille, Shyvana suit une odeur de sang jusqu'à une tour vide et affronte un vellox. Le plaisir qu'elle prend à tuer la trouble profondément." }
    ],
    relations: [
      { id: 'JarvanIV', type: 'allie', phrase: "Elle l'a sauvé, ils ont vaincu Yvva ensemble, et elle est devenue sa protectrice." },
      { id: 'Quinn', type: 'allie', phrase: "Elles ont défendu ensemble une colonie contre le dragon Yvva." }
    ],
    univers: ['JarvanIV', 'Quinn', 'Sona'],
    flous: []
  },

  Sona: {
    slug: 'sona', region: 'demacia', faction: 'maison-buvelle',
    resume: {
      deb: "Sona est une musicienne qui ne peut pas parler. Née à Ionia, elle a été adoptée par une famille noble de Demacia. Sa harpe magique lui permet de toucher le cœur des gens.",
      adv: "Orpheline muette élevée dans un monastère ionien, évacuée vers [[demacia]] pendant l'invasion noxienne, Sona a été adoptée par la [[maison-buvelle|maison Buvelle]]. Son instrument est probablement un [[etwahl|etwahl]], une relique magique qu'elle doit cacher. Partagée entre deux cultures, elle a de plus en plus de mal à accepter les positions politiques de sa famille."
    },
    bio: {
      origines: {
        deb: "Sona a grandi dans un monastère d'Ionia. Elle ne pouvait pas parler, mais elle jouait d'un étrange instrument trouvé avec elle.",
        adv: "Recueillie par des moines de la province de Galrin, à [[ionia]], Sona ne parlait pas mais savait réconforter les autres enfants. On avait trouvé près d'elle un instrument inconnu, qu'elle apprit seule à jouer. À l'arrivée des troupes noxiennes, les moines l'envoyèrent vers Demacia sur l'un des derniers navires."
      },
      evenements: {
        deb: "Adoptée par les Buvelle, elle est devenue une musicienne célèbre. Sa mère adoptive a compris que l'instrument était magique et lui a demandé de garder le secret.",
        adv: "Barrett et [[lestara|Lestara Buvelle]], soutiens des [[illuminateurs|Illuminateurs]] et mécènes, l'adoptèrent ; elle devint la sœur de [[kahina|Kahina]], et la famille inventa une langue des signes pour elle. Ses concerts bouleversaient le public. Lestara identifia l'instrument comme un etwahl, relique magique millénaire, et lui fit promettre de le cacher aux [[traqueurs-de-mages|traqueurs de mages]]. Après la mort de Barrett contre Noxus, les deux femmes retournèrent à Ionia, mais Sona n'y trouva plus sa place."
      },
      aujourdhui: {
        deb: "Revenue à Demacia, elle voit les mages être persécutés. Elle utilise sa musique pour réconforter les gens et défendre ce qu'elle croit juste.",
        adv: "Depuis l'assassinat du roi [[jarvan-iii|Jarvan III]], les traqueurs de mages ont gagné en puissance et des innocents sont persécutés. Sona s'éloigne des allégeances de sa famille ; sa musique console, mais sert aussi désormais à défendre ses convictions."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Taric', 'XinZhao', 'Ryze'],
    flous: [
      "Univers associe à Sona la nouvelle « L'appât », mais le début et la fin du texte que nous avons lus concernent {{Kayn}} ; nous ne la résumons pas ici pour ne rien inventer.",
      "La biographie parle de « l'assassinat » de Jarvan III sans dire par qui."
    ]
  },

  Sylas: {
    slug: 'sylas', region: 'demacia', faction: 'mages-exiles',
    resume: {
      deb: "Sylas est un mage pauvre que Demacia a enfermé pendant des années. Il peut voler la magie des autres. Évadé, il mène maintenant une révolte de mages contre le royaume.",
      adv: "Utilisé enfant par les [[traqueurs-de-mages|traqueurs de mages]] pour débusquer d'autres mages, Sylas de Liebourg a découvert l'hypocrisie du royaume, puis son pouvoir de prendre la magie d'autrui. Emprisonné quinze ans dans des fers de [[petricite|pétricite]], il s'est évadé grâce à la magie de {{Lux}}. Symbole des persécutés, il a gagné [[freljord]] pour y chercher des alliés."
    },
    bio: {
      origines: {
        deb: "Ses parents l'ont livré aux chasseurs de mages. Il les aidait à trouver d'autres mages, jusqu'au jour où il a voulu protéger une petite fille.",
        adv: "Fils de pauvres fidèles aux idéaux demaciens, il fut remis aux traqueurs, qui exploitèrent sa capacité à sentir la magie. Il découvrit que des nobles puissants, parfois ennemis déclarés des mages, en possédaient aussi sans être inquiétés. En protégeant une fillette mage, il toucha sa peau : la magie passa en lui et explosa, tuant trois personnes dont son tuteur."
      },
      evenements: {
        deb: "Il a été condamné à la prison à vie. Une jeune femme, Lux, venait le voir et lui apportait des livres. Le jour de son exécution, il a pris sa magie et s'est enfui.",
        adv: "Enchaîné dans la pétricite au cœur de l'enceinte des traqueurs, il endurcit son cœur. Au bout de quinze ans, la jeune Illuminatrice Luxanna lui rendit visite : il lui enseignait à maîtriser la magie, elle lui apportait des livres, jusqu'aux écrits de [[durand|Durand]] sur la pétricite. Il y apprit que la pierre absorbe la magie au lieu de la détruire. Les [[maison-crownguard|Crownguard]] ordonnèrent son exécution ; sur l'échafaud, il toucha Lux, brisa ses fers et ne l'épargna qu'elle."
      },
      aujourdhui: {
        deb: "Il a réuni des mages exilés, puis il est parti en Freljord chercher de l'aide pour renverser le pouvoir de Demacia.",
        adv: "Devenu un symbole pour les persécutés, il réunit des mages exilés, mais sut que cela ne suffirait pas. Avec ses fidèles, il franchit les montagnes vers Freljord pour y trouver des alliés et la grande magie élémentaire des légendes, afin de revenir abattre le système qui opprime les mages."
      }
    },
    nouvelles: [
      { slug: 'shackles-of-belief', titre: 'Les chaînes de la foi', auteur: '', resume: "En Freljord, une Sœur du givre de la [[griffe-hivernale|Griffe hivernale]] rencontre un étranger venu du sud, Sylas, qui doit prouver sa valeur pour espérer une alliance avec la horde." },
      { slug: 'sylas-color-story', titre: 'La recrue', auteur: '', resume: "Dans un camp d'exilés caché, Sylas met à l'épreuve un jeune homme dont la famille a été prise par les traqueurs ; la recrue finit par choisir la violence contre un noble." },
      { slug: 'turmoil', titre: 'Soulèvement', auteur: '', resume: "Pendant que le sang coule dans la capitale, une jeune soldate demacienne, Cithria, évite de justesse un drame entre villageois et traqueurs à la frontière. Elle comprend que des temps difficiles sont arrivés." }
    ],
    relations: [
      { id: 'Lux', type: 'rival', phrase: "Elle venait le voir en prison ; il l'a manipulée pour obtenir le livre de Durand, puis a volé sa magie pour s'évader." }
    ],
    univers: ['Lux', 'Galio'],
    flous: [
      "Le texte français de la biographie s'interrompt au milieu d'une phrase sur le site Univers. La fin vient de la version anglaise officielle du même site."
    ]
  },

  Vayne: {
    slug: 'vayne', region: 'demacia', faction: null,
    resume: {
      deb: "Vayne est une chasseuse de monstres. Un démon a tué ses parents quand elle avait seize ans, et elle a juré de détruire toutes les créatures de magie noire.",
      adv: "Shauna Vayne a vu un démon cornu au sourire vorace près des corps de ses parents. Personne ne l'a crue. Formée en secret par Frey, une chasseuse freljordienne, elle l'a tuée en découvrant qu'elle était elle-même maudite. Depuis, elle traque seule la magie noire et ne fait plus confiance à personne."
    },
    bio: {
      origines: {
        deb: "Vayne était la fille unique d'un couple riche. Le soir de ses seize ans, elle a trouvé ses parents tués par un démon souriant.",
        adv: "Fille d'un couple qui avait parcouru le monde avant de s'installer à [[demacia]], elle eut une enfance solitaire. À seize ans, elle découvrit une femme cornue, d'une beauté surnaturelle et aux yeux jaunes, devant les corps de ses parents. Personne ne crut qu'un démon ait pu entrer dans un royaume si protégé de la magie."
      },
      evenements: {
        deb: "Elle est partie en Freljord et a convaincu une chasseuse, Frey, de l'entraîner. Elles ont chassé ensemble pendant des années, jusqu'au jour où Frey s'est transformée en loup. Vayne l'a tuée.",
        adv: "Vayne partit en [[freljord]] chercher un maître. Sauvée d'un troll par [[frey|Frey]], elle la défia et obtint qu'elle vienne l'entraîner à Demacia. Pendant des années, elles traquèrent les créatures occultes et Vayne en vint à l'aimer comme une mère. En chassant une secte vouée à un démon cornu, Frey se changea en loup pour la sauver et révéla s'être maudite pour combattre la Sorcière de glace. Vayne lui tira une flèche en plein cœur."
      },
      aujourdhui: {
        deb: "Vayne chasse seule. Elle ne veut plus jamais faire confiance à quelqu'un.",
        adv: "Convaincue d'avoir été trompée, elle refusa de regarder en arrière et repartit seule vers les collines où rôdait le démon. Elle continue de traquer sans relâche ceux qui pratiquent la magie noire."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Evelynn', type: 'ennemi', hors: true, incertain: true, phrase: "Le démon cornu aux yeux jaunes qui a tué ses parents ressemble à Evelynn, que cite Univers, mais la biographie de Vayne ne la nomme pas." }
    ],
    univers: ['Evelynn', 'Shaco', 'Fiddlesticks'],
    flous: [
      "La biographie de Vayne ne nomme jamais le démon qui a tué ses parents. La biographie de {{Locke}} montre qu'Evelynn connaît Vayne, mais sans dire qu'elle est la meurtrière."
    ]
  },

  XinZhao: {
    slug: 'xinzhao', region: 'demacia', faction: 'couronne-demacia',
    resume: {
      deb: "Xin Zhao est le garde du corps du roi de Demacia. Ancien esclave devenu champion d'arène à Noxus, il a choisi de servir Demacia après que son roi lui a laissé la vie sauve.",
      adv: "Mousse ionien capturé par des corsaires noxiens, Xin Zhao devint « Viscero », vedette des arènes de l'[[arene-ordalie|Ordalie]]. Envoyé combattre Demacia à Kalstead, il fut épargné par [[jarvan-iii|Jarvan III]] et choisit de le servir. Sénéchal de la maison royale, conseiller et mentor du prince {{JarvanIV}}, il sert le royaume par choix plus que par devoir."
    },
    bio: {
      origines: {
        deb: "Enfant, il travaillait sur un bateau de pêche ionien. Des corsaires de Noxus l'ont capturé et emmené dans leur capitale.",
        adv: "Garçon de cabine sur le Viscero, au large de Raikkon en [[ionia]], il fut pris avec tout l'équipage par deux navires noxiens et emmené dans la capitale de [[noxus]], dirigée alors par [[darkwill|Darkwill]]. Séparé des siens, il travailla pour son ravisseur."
      },
      evenements: {
        deb: "Il est devenu un champion d'arène très célèbre. Envoyé à la guerre contre Demacia, il a combattu jusqu'au bout. Le roi Jarvan III l'a épargné, et Xin Zhao a juré de le servir.",
        adv: "Repéré pour son talent à la lance, il combattit dans les arènes sous le nom de Viscero et devint célèbre. Quand l'empire, en crise, enrôla mercenaires et arénaires, il fut envoyé à Kalstead contre le roi Jarvan III. Il refusa de fuir et attendit son exécution, mais le roi libéra les vaincus. Touché par cette clémence, Xin Zhao s'agenouilla et lui jura fidélité."
      },
      aujourdhui: {
        deb: "Depuis des dizaines d'années, il protège la famille royale et conseille le prince Jarvan.",
        adv: "Sénéchal pendant des décennies, garde du corps et conseiller du roi et du prince, il n'a jamais failli. Il affirme servir Demacia non par obligation, mais parce qu'il l'a choisi."
      }
    },
    nouvelles: [
      { slug: 'whatoncesailedfree', titre: 'Naguère sur la mer libre', auteur: '', resume: "Le récit de la captivité de Xin Zhao chez les Demaciens, jusqu'au serment qu'il prête à [[tianna|Tianna Crownguard]] : si quelque chose arrive au roi pendant son service, elle pourra le tuer." }
    ],
    relations: [
      { id: 'JarvanIV', type: 'mentor', phrase: "Il a enseigné au prince l'histoire, la philosophie ionienne et l'art de la guerre, et veille sur lui." }
    ],
    univers: ['JarvanIV', 'Yunara', 'Sona'],
    flous: [
      "La biographie de Xin Zhao le présente comme garde du corps du roi ; elle ne dit pas ce qu'il est devenu depuis la mort de Jarvan III, annoncée par la page de la région."
    ]
  },

  Locke: {
    slug: 'locke', region: 'demacia', regionSource: 'Univers associe Locke à Demacia (le champ région de data/champions.json est vide).', faction: null, courte: "La biographie officielle de Locke n'est pas un récit de vie mais une courte scène : elle ne dit presque rien de son passé. Voici ce qu'on en apprend, puis des pistes pour explorer son monde.",
    resume: {
      deb: "Locke est un exorciste qui chasse les démons avec des clous de fer et une magie de cendres. Sa biographie officielle est une courte histoire, où il affronte la démone Evelynn.",
      adv: "Exorciste aux lunettes violettes, Locke traque les démons à l'aide de clous de fer qui forment des sceaux et d'une magie qui le fait voyager dans la cendre. Sa biographie Univers n'est pas un résumé de vie mais une scène : il sauve un fermier des griffes d'Evelynn, qu'il connaît visiblement depuis longtemps, et cherche à retrouver une chasseuse, Vayne."
    },
    bio: {
      origines: {
        deb: "Sa biographie ne dit presque rien de son passé. On sait seulement qu'Evelynn l'appelle « Corvin ».",
        adv: "La biographie ne raconte pas ses origines. On apprend seulement qu'Evelynn l'appelle « Corvin », qu'ils se sont déjà affrontés et qu'il a l'habitude de la laisser partir tant qu'elle évite certains lieux."
      },
      evenements: {
        deb: "Dans une auberge, Locke repère une femme qui séduit un fermier. C'est Evelynn déguisée. Il l'empêche de tuer l'homme et l'immobilise avec ses clous magiques.",
        adv: "À Brookhollow, il suit un fermier veuf qu'une femme rousse attire dans un bosquet. Il se matérialise dans la cendre, empêche Evelynn de frapper et l'enferme dans un sceau triangulaire de clous. Elle lui apprend qu'une chasseuse la poursuit et prend l'apparence de {{Vayne}} ; contre ces informations, Locke la libère."
      },
      aujourdhui: {
        deb: "Après avoir aidé le fermier à oublier son chagrin, Locke part à la recherche de Vayne.",
        adv: "Il donne au fermier une potion et lui conseille de laisser partir le souvenir de sa femme, car le chagrin attire les démons. Puis il s'éloigne dans les rues de Brookhollow, vraisemblablement sur la piste de Vayne."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Evelynn', type: 'rival', hors: true, phrase: "Ils se connaissent et se sont déjà affrontés : il la neutralise, puis la laisse partir « comme toujours » contre des informations." }
    ],
    univers: ['Vayne', 'Evelynn', 'Morgana'],
    flous: [
      "Le lien entre Locke et Vayne n'est pas expliqué : il cherche à savoir où elle est allée, sans que l'on sache pourquoi.",
      "Data Dragon ne donne pas de région à Locke ; Univers le rattache à Demacia."
    ]
  }
};
