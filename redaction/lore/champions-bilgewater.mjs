// Lore des champions de Bilgewater, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

// Nouvelles partagées entre plusieurs champions
const MAREE = { slug: 'bilgewater-story', titre: 'La Marée rougeoyante', auteur: '', resume: "Le grand récit de la chute de Gangplank, raconté tour à tour par Graves et Twisted Fate. Les deux anciens associés se retrouvent à Bilgewater, tombent entre les mains du roi des pillards et servent, sans le savoir, le plan de Sarah Fortune, qui fait sauter son navire. La fin montre Gangplank survivant, qui exige qu'on l'ampute." };
const OMBRE = { slug: 'shadow-and-fortune-story', titre: 'Ombre et Fortune', auteur: '', resume: "Après la chute de Gangplank, Bilgewater subit une Nuit de l'horreur. Miss Fortune, Illaoi, Olaf, Lucian et d'autres affrontent la Brume noire et ses spectres, chacun à sa manière. À la fin, un pêcheur repêche un colosse qu'on croyait mort." };
const COURONNE = { slug: 'destiny-and-fate', titre: 'La Couronne abyssale', auteur: '', resume: "Raconté par Graves : revenus à Bilgewater pour un contrat trop bien payé, Twisted Fate et lui plongent vers une grotte sous-marine, y trouvent une couronne et une sorcière des mers peu commode, puis croisent la route de Sarah Fortune, désormais maîtresse du port." };
const BOMBOLINI = { slug: 'the-boys-and-bombolini', titre: 'Deux bandits et Bombolini', auteur: '', resume: "Un récit comique : Graves et Twisted Fate cambriolent un entrepôt d'explosifs à Bilgewater, se disputent, improvisent, et finissent par tout faire sauter en se jurant qu'ils ne sont « que des partenaires »." };
const MARINS = { slug: 'dead-in-the-water', titre: 'Combien de marins, combien de capitaines', auteur: '', resume: "Sarah Fortune assiste aux funérailles en mer d'un capitaine, à bord d'un navire où se réunissent tous les chefs de Bilgewater. Un complot, une explosion et l'apparition du Titan des profondeurs transforment la cérémonie en naufrage." };

export default {
  Gangplank: {
    slug: 'gangplank', region: 'bilgewater', faction: 'crochets-crantes',
    resume: {
      deb: "Gangplank était le roi des pirates de Bilgewater, craint dans toutes les mers. Miss Fortune a fait exploser son navire devant toute la ville. Il a survécu, mutilé, et veut reprendre son trône.",
      adv: "Pillard enrichi sur toutes les routes marchandes, Gangplank s'était proclamé roi des pillards de [[bilgewater|Bilgewater]] et s'était fait des ennemis jusqu'en Ionia et à Noxus. {{MissFortune}}, dont il avait tué la mère, a détruit son navire sous les yeux de la ville. Rescapé de l'explosion, le bras remplacé par un membre de métal, il veut tout reprendre et se venger."
    },
    bio: {
      origines: {
        deb: "Jeune brigand ambitieux, il a commandé de magnifiques pistolets à une armurière célèbre, Abigale Fortune. Il est revenu les prendre sans payer, l'a tuée et a cru tuer sa fille.",
        adv: "Selon la biographie de Miss Fortune, Gangplank, brigand en pleine ascension, exigea d'[[abigale-fortune|Abigale Fortune]] une paire de pistolets uniques. Revenu masqué un an plus tard, il l'abattit avec ses propres armes, tira sur sa famille, brûla l'atelier et brisa les pistolets."
      },
      evenements: {
        deb: "Il a pillé un temple ionien et volé le navire amiral de Swain, le chef de Noxus. Personne n'arrivait à l'arrêter. Il affichait fièrement les avis de recherche à son nom.",
        adv: "Il mit à sac le temple du Couteau dentelé, s'attirant la haine de l'[[ordre-ombre|Ordre de l'ombre]] ionien, et vola le Léviathan, navire amiral de {{Swain}}, qui aurait juré de le faire écarteler. Assassins et armadas échouèrent ; il placardait ses avis de recherche à Bilgewater. Son gang, les [[crochets-crantes|Crochets crantés]], tenait la ville."
      },
      aujourdhui: {
        deb: "Son bateau a été détruit et il a perdu son équipage. Les gangs se disputent la ville. Couvert de cicatrices, avec un bras de métal, il prépare son retour.",
        adv: "Les manigances de Miss Fortune firent exploser son navire, le Dead Pool, devant tout Bilgewater. Sa réputation d'invincibilité s'effondra et les gangs se mirent à se disputer le port. Grièvement blessé, amputé d'un bras remplacé par du métal, il veut reprendre ce qu'il estime à lui et punir tous ceux qui l'ont défié."
      }
    },
    nouvelles: [
      { slug: 'gangplank-color-story', titre: 'Des eaux teintées de sang', auteur: '', resume: "Gangplank aborde une galère de guerre noxienne. Les survivants refusent de lui céder leur navire ; il ordonne qu'on les tue tous et qu'on brûle le bateau." },
      MAREE,
      OMBRE
    ],
    relations: [
      { id: 'MissFortune', type: 'ennemi', phrase: "Il a tué sa mère ; des années plus tard, elle a fait exploser son navire et l'a renversé." },
      { id: 'Illaoi', type: 'amoureux', incertain: true, phrase: "Selon des rumeurs rapportées par la biographie d'Illaoi, la prêtresse lui aurait brisé le cœur." },
      { id: 'Swain', type: 'ennemi', phrase: "Il a volé le Léviathan, son navire amiral ; on dit que Swain a juré de le faire écarteler." },
      { id: 'TwistedFate', type: 'ennemi', phrase: "Le tricheur avait une prime sur la tête et s'est retrouvé mêlé à sa chute." },
      { id: 'Graves', type: 'ennemi', phrase: "Graves a été pris dans la guerre entre Gangplank et les capitaines rivaux, et dans l'explosion de son navire." }
    ],
    univers: ['MissFortune', 'Swain', 'Zed', 'Illaoi', 'TwistedFate', 'Graves'],
    flous: [
      "La biographie de Twisted Fate parle de la « mort » de Gangplank, comme la nouvelle « Combien de marins, combien de capitaines » ; celle de Gangplank, plus récente, dit qu'il a survécu, et c'est ce que montrent « La Marée rougeoyante » et « Ombre et Fortune ». Beaucoup à Bilgewater le croient sans doute mort."
    ]
  },

  Graves: {
    slug: 'graves', region: 'bilgewater', faction: null,
    resume: {
      deb: "Graves est un hors-la-loi de Bilgewater armé d'un gros fusil. Il a longtemps volé avec son associé Twisted Fate, jusqu'au jour où celui-ci l'a laissé se faire arrêter. Ils se sont retrouvés et refont équipe, sans se faire vraiment confiance.",
      adv: "Gamin des ruelles de [[bilgewater|Bilgewater]], Malcolm Graves fit équipe avec {{TwistedFate}} pour une longue série de coups audacieux. Capturé lors d'un braquage raté, il passa des années en prison, convaincu d'avoir été abandonné. Évadé, il retrouva son ancien partenaire à Bilgewater en pleine guerre des capitaines ; ils durent s'enfuir ensemble. La confiance reste à reconstruire."
    },
    bio: {
      origines: {
        deb: "Il a grandi dans les rues de Bilgewater en volant et en se battant. Jeune, il a pris la mer pour Shurima et y a vécu de vols et de jeux d'argent.",
        adv: "Contrebandier et homme de main dès son jeune âge, il vola un tromblon et embarqua clandestinement pour la côte shurimienne, passant de bourgade en bourgade entre vols, jeux et mensonges. C'est à une partie de cartes clandestine, à Argilapolis, qu'il rencontra Twisted Fate."
      },
      evenements: {
        deb: "Avec Twisted Fate, il a réussi des vols célèbres, jusqu'à Piltover. Puis un coup a mal tourné : Graves a été arrêté, son associé s'est enfui. Il a passé des années dans une prison terrible.",
        adv: "Le duo dressa des familles nobles noxiennes l'une contre l'autre et vida le Coffre mécanique de Piltover, signant chaque coup d'une carte. Lors d'un braquage raté, Graves fut capturé et enfermé au « Mitard », où il subit isolement et tortures. Il en sortit avec le fusil de son geôlier et une haine tenace."
      },
      aujourdhui: {
        deb: "Il a retrouvé Twisted Fate à Bilgewater pendant la chute de Gangplank. Ils sont repartis ensemble, mais Graves ne lui pardonne pas encore tout.",
        adv: "Venu toucher les primes sur la tête de Twisted Fate, il dut s'allier à lui pour survivre au conflit entre {{Gangplank}} et les capitaines rivaux. Ils fuirent ensemble ; leur partenariat a repris, mais la rancœur ne s'efface pas en un jour. Bilgewater continue de l'attirer."
      }
    },
    nouvelles: [
      COURONNE,
      { slug: 'graves-color-story', titre: 'Dernier baroud', auteur: '', resume: "Blessé et cerné dans une taverne en ruines, Graves plaisante avec l'aubergiste, paie la porte d'avance et sort en tirant." },
      MAREE,
      BOMBOLINI
    ],
    relations: [
      { id: 'TwistedFate', type: 'allie', phrase: "Son vieil associé, qu'il a longtemps cru coupable de l'avoir abandonné ; ils refont équipe." },
      { id: 'Gangplank', type: 'ennemi', phrase: "Pris dans la guerre du roi des pillards, il a assisté de près à l'explosion de son navire." }
    ],
    univers: ['TwistedFate', 'Gangplank', 'MissFortune'],
    flous: [
      "Les deux biographies divergent sur la nuit de la capture : pour Graves, Twisted Fate « tourna les talons et l'abandonna » ; pour Twisted Fate, il tenta de le libérer, sans succès. Aucune source ne tranche.",
      "La nouvelle « Deux bandits et Bombolini » laisse entendre une attirance entre les deux hommes, qu'ils nient aussitôt ; les biographies parlent seulement d'amitié et de partenariat."
    ]
  },

  Illaoi: {
    slug: 'illaoi', region: 'bilgewater', faction: 'pretresses-kraken',
    resume: {
      deb: "Illaoi est la prêtresse la plus puissante du dieu-serpent des mers, Nagakabouros. Avec son immense idole, elle arrache l'esprit de ses adversaires pour les mettre à l'épreuve. Elle protège Bilgewater des morts.",
      adv: "Apôtre de la vérité de [[nagakabouros|Nagakabouros]], la Mère Serpent, Illaoi combat les morts-vivants et soumet les êtres prometteurs à une épreuve dont on sort transformé ou anéanti. Rompant avec la tradition de [[buhru|Buhru]], elle s'est installée à [[bilgewater|Bilgewater]], qu'elle protège pendant la [[nuit-horreur|Nuit de l'horreur]]."
    },
    bio: {
      origines: {
        deb: "Son peuple vit dans les îles autour de Bilgewater et vénère un dieu immense, à la fois serpent et pieuvre. Sa religion dit que chacun doit suivre ses désirs pour faire avancer le monde.",
        adv: "Le culte de Nagakabouros, dieu des [[iles-flamme-bleue|Îles aux serpents]] (vie, tempêtes, mouvement), repose sur trois principes : chaque esprit sert l'Univers, l'Univers a mis le désir en chaque être, et il n'avance que si l'on suit ses désirs. Les prêtresses entretiennent les temples ; l'Apôtre de la vérité sert le dieu directement."
      },
      evenements: {
        deb: "Devenue Apôtre de la vérité, elle a quitté les temples d'or de son peuple pour vivre dans la ville pirate, que les siens méprisent. Elle y a fait connaître son dieu.",
        adv: "Son rôle a deux faces : mener la lutte contre la [[brume-noire|Brume noire]], car les morts-vivants échappent au flux de l'Univers, et faire passer l'Épreuve de Nagakabouros grâce à l'Œil de Dieu, qui extirpe l'esprit de l'adversaire. Au sommet de sa puissance, elle quitta [[buhru|Buhru]] pour Bilgewater, protégea ses habitants et jugea certains [[paylangi]] dignes de l'épreuve."
      },
      aujourdhui: {
        deb: "Elle est respectée et redoutée à Bilgewater. On raconte qu'elle aurait brisé le cœur du pirate le plus cruel de la ville.",
        adv: "Considérée comme la plus grande Apôtre de la vérité depuis des générations, elle a implanté son culte dans la cité, même si peu de temples y existent. Une rumeur persistante veut qu'elle ait brisé le cœur de {{Gangplank}}."
      }
    },
    nouvelles: [
      { slug: 'illaoi-color-story', titre: 'Le fardeau', auteur: '', resume: "Une hiérophante veut abandonner Bilgewater et rentrer à Buhru. Illaoi, elle, choisit de rester et de porter le poids de son idole, en suivant son instinct." },
      OMBRE
    ],
    relations: [
      { id: 'Gangplank', type: 'amoureux', incertain: true, phrase: "Une rumeur dit qu'elle a brisé le cœur du roi des pillards ; sa biographie ne le nomme pas." },
      { id: 'MissFortune', type: 'allie', phrase: "Dans « Ombre et Fortune », elles défendent ensemble Bilgewater contre la Brume noire." }
    ],
    univers: ['Gangplank', 'MissFortune', 'Hecarim'],
    flous: [
      "La biographie d'Illaoi parle du « pirate le plus sanguinaire et le plus tristement célèbre de Bilgewater » sans le nommer ; on y reconnaît Gangplank, mais il s'agit d'une rumeur."
    ]
  },

  MissFortune: {
    slug: 'missfortune', region: 'bilgewater', faction: null,
    resume: {
      deb: "Miss Fortune est une chasseuse de primes de Bilgewater. Enfant, elle a vu Gangplank tuer sa mère. Elle a préparé sa vengeance pendant des années et a fait exploser son navire. Elle tente aujourd'hui de garder la ville en paix.",
      adv: "Fille de l'armurière [[abigale-fortune|Abigale Fortune]], Sarah survécut au massacre de sa famille par {{Gangplank}}. Devenue chasseuse de primes sous le nom de Miss Fortune, elle bâtit sa réputation et un cercle d'alliés, puis orchestra la destruction publique du navire du roi des pillards. Capitaine du Syren, elle a négocié une trêve fragile entre les gangs."
    },
    bio: {
      origines: {
        deb: "Elle a grandi dans l'atelier de sa mère, qui fabriquait de superbes armes. Gangplank est venu voler des pistolets, a tué sa mère et a tiré sur Sarah. Elle a survécu en emportant les pistolets brisés.",
        adv: "Sarah apprit le métier d'armurière dans la forge familiale. Quand Gangplank revint prendre de force les pistolets commandés, il abattit Abigale, tira sur le père et l'enfant, incendia l'atelier et brisa les armes. Grièvement blessée, Sarah s'échappa avec les morceaux, qu'elle répara plus tard."
      },
      evenements: {
        deb: "À Bilgewater, elle a attrapé tous les criminels recherchés en une semaine. Elle est devenue célèbre, s'est fait des alliés, puis a monté un piège contre Gangplank.",
        adv: "Dès son arrivée au port, elle encaissa toutes les primes en une semaine. Ses exploits se multiplièrent : elle s'empara du Syren, abattit l'« Éventreur de catins » caché dans une carcasse de léviathan. Trop faible pour affronter Gangplank et les [[crochets-crantes|Crochets crantés]] de front, elle voulait l'humilier : ses complots firent sauter le Dead Pool devant toute la ville."
      },
      aujourdhui: {
        deb: "Sans Gangplank, les gangs se sont battus. Miss Fortune a obtenu une trêve et fait respecter la loi, à sa façon.",
        adv: "Le vide laissé par Gangplank déclencha une guerre des équipages. À contrecœur, elle négocia une trêve qui tient tant bien que mal et continue d'imposer sa loi aux pillards. Elle sait que la vraie bataille pour [[bilgewater|Bilgewater]] ne fait que commencer."
      }
    },
    nouvelles: [
      MARINS,
      { slug: 'missfortune-color-story', titre: 'Pourparler chez les morts', auteur: '', resume: "Sur le Quai blanc, le cimetière marin de Bilgewater, Miss Fortune attire un homme recherché en se servant du cercueil de son frère, l'abat, et garde sa carabine Hextech de Piltover." },
      OMBRE
    ],
    relations: [
      { id: 'Gangplank', type: 'ennemi', phrase: "Le meurtrier de sa mère, qu'elle a renversé en faisant exploser son navire." },
      { id: 'Illaoi', type: 'allie', phrase: "Elles ont défendu ensemble Bilgewater pendant une Nuit de l'horreur." }
    ],
    univers: ['Gangplank', 'Illaoi', 'TwistedFate', 'Graves', 'Lucian', 'Olaf', 'Hecarim', 'Ryze'],
    flous: [
      "Plusieurs textes (la biographie de Twisted Fate, « Combien de marins, combien de capitaines ») parlent de la mort de Gangplank ; sa propre biographie dit qu'il a survécu. On ne sait pas exactement ce que Miss Fortune en sait."
    ]
  },

  Nautilus: {
    slug: 'nautilus', region: 'bilgewater', faction: null,
    resume: {
      deb: "Nautilus était un plongeur géant de Bilgewater. Un capitaine l'a forcé à descendre dans un scaphandre de fer vers une épave maudite, puis l'a abandonné. Une force des profondeurs l'a changé en titan qui punit les marins qui ne respectent pas la mer.",
      adv: "Plongeur et chasseur d'épaves réputé, il demandait toujours qu'on jette une pièce à la mer avant de rentrer. Un capitaine étranger l'envoya, dans une combinaison de cuivre et de fer, vers une épave voilée de ténèbres ; la chaîne se rompit. Lié à une puissance primordiale, il revint des années plus tard et s'en prend depuis aux marins cupides."
    },
    bio: {
      origines: {
        deb: "Son vrai nom a été oublié. C'était un plongeur très fort, qui remontait des trésors des épaves. Il demandait toujours qu'on offre une pièce à l'océan.",
        adv: "Près de la pointe sud des [[iles-flamme-bleue|Îles de la Flamme bleue]] s'étend un cimetière de navires. Nautilus y plongeait en apnée et remontait l'or ; il n'exigeait qu'une chose : une pièce lancée à la mer en remerciement, superstition que bien des équipages respectaient."
      },
      evenements: {
        deb: "Un nouveau capitaine a acheté le navire. Il a mis Nautilus dans un lourd scaphandre et l'a envoyé chercher une épave plongée dans le noir. Quelque chose l'a tiré vers le fond et la chaîne s'est cassée.",
        adv: "Le capitaine, obsédé par une épave enveloppée d'une obscurité que le soleil ne perçait pas, cherchait un pouvoir surnaturel plutôt qu'un trésor. Nautilus descendit sans avoir pu offrir sa pièce ; une force jaillit des profondeurs, la chaîne de l'ancre se brisa, et des vrilles noires l'enveloppèrent."
      },
      aujourdhui: {
        deb: "Il est devenu un titan qui ne craint plus les ténèbres. Il n'a pas retrouvé le capitaine et attaque les navires des marins avides.",
        adv: "Son scaphandre est devenu une coquille liée à la puissance primordiale. Quand il regagna [[bilgewater|Bilgewater]], des années avaient passé et son capitaine avait disparu. Il éventre depuis les navires avec son ancre ; parfois, des souvenirs de l'homme qu'il était remontent."
      }
    },
    nouvelles: [
      MARINS,
      { slug: 'nautilus-color-story', titre: "L'Ophidien", auteur: '', resume: "Dans une taverne, un vieux marin raconte comment il a survécu au naufrage de son navire, éventré par le Titan des profondeurs, et conseille de toujours payer le tribut à la mer." }
    ],
    relations: [],
    univers: ['Fizz', 'Illaoi', 'Nami', 'TahmKench'],
    flous: [
      "Sa biographie ne dit pas quelle est la « puissance primordiale » des profondeurs qui l'a transformé, ni qui était le capitaine étranger."
    ]
  },

  Nilah: {
    slug: 'nilah', region: 'bilgewater', faction: null,
    resume: {
      deb: "Nilah est une guerrière toujours joyeuse qui affronte les monstres les plus énormes avec une lame faite d'eau. Elle vient de Kathkan, un pays lointain, et son passé reste un mystère.",
      adv: "Arrivée récemment à [[bilgewater|Bilgewater]], Nilah défie les serpents de mer avec une lame-fouet liquide. Elle fut autrefois une jeune lectrice de [[kathkan|Kathkan]], passionnée de mythes, qui partit chercher l'ordre de héros gardant le démon [[ashlesh|Ashlesh]]. Elle disparut dix ans, effacée de toutes les mémoires, et revint transformée, portant la joie du démon."
    },
    bio: {
      origines: {
        deb: "Enfant, elle adorait les vieilles légendes de monstres et de héros. Son histoire préférée parlait d'un démon de la joie emprisonné par un ordre de héros.",
        adv: "Issue d'une grande famille kathkanie, elle dévorait les mythes : la chute de {{Viego}}, les premiers dragons, et surtout le Cycle d'Ashlesh, « Seigneur de la joie » enfermé par les dieux au fond d'un lac aux mille reflets, gardé par un ordre de héros. Elle découvrit que cet ordre siégeait sous la capitale kathkanie."
      },
      evenements: {
        deb: "Elle est partie chercher cet ordre secret et a disparu. Tout le monde l'a oubliée. Dix ans plus tard, elle est revenue, différente et pleine de joie.",
        adv: "À sa disparition, son nom, son visage et sa voix s'effacèrent des mémoires et des écrits. La femme qui revint dix ans plus tard se fit appeler Nilah, d'après le fleuve du destin. Sa biographie avance plusieurs hypothèses sans trancher : formation par l'ordre, combat d'une décennie contre Ashlesh, ou imposture."
      },
      aujourdhui: {
        deb: "Elle combat les monstres des anciens mythes pour protéger les plus faibles. Personne ne se souvient de qui elle était avant.",
        adv: "Armée du pouvoir d'Ashlesh, elle a vaincu Grand-mère Vipère, le démon Imago et le demi-dieu Nabavelicus, et cherche des adversaires toujours plus grands, partout dans le monde."
      }
    },
    nouvelles: [
      { slug: 'nilah-color-story', titre: 'Tête-à-tête chez Bill la Coquille', auteur: '', resume: "Dans un bar à huîtres de Bilgewater, Graves croise Nilah, que des mercenaires sont venus tuer. Elle les balaie avec sa lame d'eau, se présente comme membre d'un ordre mythique, la Septième strate, et prévient que Viego finira par se libérer car la magie qui le retient s'affaiblit." }
    ],
    relations: [],
    univers: ['Graves', 'Illaoi', 'Viego', 'Fiddlesticks'],
    flous: [
      "Sa biographie refuse volontairement de dire ce qui lui est arrivé pendant ses dix ans d'absence : apprentissage auprès de l'ordre, combat contre Ashlesh, imposture, ou un peu de tout cela.",
      "La biographie la présente à Bilgewater, mais son origine est Kathkan, un pays lointain voisin de l'ancien royaume de [[camavor|Camavor]].",
      "Dans sa nouvelle, elle se dit membre d'un ordre mythique, la Septième strate, et parle de Viego et des Sentinelles de la lumière ; sa biographie ne mentionne pas ce lien."
    ]
  },

  Pyke: {
    slug: 'pyke', region: 'bilgewater', faction: null,
    resume: {
      deb: "Pyke était un harponneur de Bilgewater. Son capitaine l'a abandonné dans la gueule d'un monstre marin. Revenu des profondeurs, il tue les capitaines et tous ceux qui s'enrichissent du travail des pauvres.",
      adv: "Ouvrier des [[quais-abattoirs|quais-abattoirs]] devenu harponneur, Pyke fut avalé vivant par un squalacanthe après que son capitaine eut coupé sa ligne. Au fond de l'océan, des milliers de lumières bleues et une présence antique remplirent son esprit de vengeance. Revenu à [[bilgewater|Bilgewater]], il éventre capitaines, officiers et banquiers."
    },
    bio: {
      origines: {
        deb: "Il découpait les monstres marins sur les quais pour un maigre salaire. Pour gagner plus, il est devenu harponneur et était l'un des meilleurs.",
        adv: "Il travaillait au Dock sanglant, où le sang des bêtes ne quittait jamais l'eau. Jaloux de l'or des équipages, il s'embarqua et devint expert de la chasse traditionnelle des Îles aux serpents : sauter sur les proies vivantes pour en prélever les organes les plus précieux."
      },
      evenements: {
        deb: "Pendant une chasse, il est entré dans la gueule d'un énorme monstre. Le capitaine a eu peur et a coupé sa corde. Le monstre l'a avalé.",
        adv: "Il plongea dans la gueule d'un vieux squalacanthe gorgé d'huile céruléenne, d'une valeur immense. Quand la bête se mit à remuer, le capitaine paniqua et trancha son filin. Au fond des abysses, Pyke rouvrit les yeux, entouré de lumières bleues, et quelque chose d'ancien le submergea de visions."
      },
      aujourdhui: {
        deb: "On a cru qu'il était mort. Mais des capitaines sont retrouvés éventrés. Sa tête est mise à prix.",
        adv: "Les meurtres visent d'abord d'anciens marins d'un navire nommé La Terreur, puis tous ceux qui profitent du commerce sanglant. Une prime de mille krakens vise l'« Éventreur des abysses ». Pourtant, personne ne se souvient d'avoir vu La Terreur à quai."
      }
    },
    nouvelles: [
      { slug: 'pyke-color-story', titre: 'ET PUIS, DES DENTS', auteur: '', resume: "Pyke achève une victime en revoyant sans cesse la même scène : un pont, des visages qui regardent, et la gueule qui se referme. Ses souvenirs se mélangent." }
    ],
    relations: [],
    univers: ['Gangplank', 'MissFortune'],
    flous: [
      "Sa biographie suggère que ses souvenirs sont déformés : personne ne se rappelle avoir vu le navire « La Terreur », dont il croit tuer les anciens marins.",
      "La nature de la présence antique rencontrée au fond de l'océan n'est pas précisée."
    ]
  },

  TwistedFate: {
    slug: 'twistedfate', region: 'bilgewater', faction: null,
    resume: {
      deb: "Twisted Fate est un joueur de cartes et un escroc qui sait faire de ses cartes des armes magiques. Il a longtemps volé avec Graves, l'a perdu lors d'un coup raté, puis l'a retrouvé à Bilgewater.",
      adv: "Né Tobias Felix chez les nomades du delta de la Serpentine, il fut exilé après une nuit où d'autres payèrent à sa place. Joueur hors pair, cartomancien, il forma avec {{Graves}} un duo d'escrocs redoutable jusqu'à un casse raté. Il se renomma Twisted Fate. Les deux hommes se sont retrouvés à [[bilgewater|Bilgewater]] et voyagent de nouveau ensemble."
    },
    bio: {
      origines: {
        deb: "Il a grandi chez des nomades qui vivaient sur des bateaux. Son grand-père lui a appris à lire l'avenir dans les cartes. Après une nuit où il a fui en laissant son peuple en danger, il a été chassé.",
        adv: "Son grand-père lui apprit à lire les augures, sa tante à lire les visages. Un soir, des perdants vinrent se venger ; Tobias s'enfuit tandis que d'autres étaient blessés. À l'aube, les siens l'exilèrent et repartirent sans lui ; il ne garda que le jeu de cartes de son grand-père."
      },
      evenements: {
        deb: "Il a gagné sa vie en jouant dans toutes les villes. Avec Graves, il a réussi de nombreux vols. Un soir, Graves a été arrêté. Tobias a changé de nom et a continué seul.",
        adv: "À une table de jeu, il rencontra Graves ; ensemble, ils écumèrent les villes côtières. Les cartes l'attiraient de plus en plus, et il chercha des moyens plus dangereux de les plier à sa volonté. Après le casse raté où Graves fut pris, il dit avoir tenté de le libérer, puis « rendit au fleuve » son nom et devint Twisted Fate. Aucune prison ne le retenait longtemps."
      },
      aujourdhui: {
        deb: "Il a retrouvé Graves à Bilgewater. Ils ont dû s'entraider pour survivre, puis sont partis ensemble pour Piltover.",
        adv: "Dans le port, la lutte entre {{Gangplank}} et les capitaines les obligea à s'unir. Réconciliés, ils voguèrent jusqu'à Piltover. Il est heureux d'avoir retrouvé son ami, même s'il faudra quelques coups de plus pour retrouver leur complicité."
      }
    },
    nouvelles: [
      COURONNE,
      { slug: 'twistedfate-color-story', titre: 'Quitte ou double', auteur: '', resume: "Dans une salle de jeu, tout le monde espère voir Twisted Fate perdre sa dernière main. Il disparaît dans la confusion, avec l'argent, en laissant une main gagnante sur le sol." },
      MAREE,
      BOMBOLINI
    ],
    relations: [
      { id: 'Graves', type: 'allie', phrase: "Son ancien et nouvel associé, avec qui il doit reconstruire la confiance." },
      { id: 'Gangplank', type: 'ennemi', phrase: "À Bilgewater, il avait une prime sur la tête et a été pris dans la chute du roi des pillards." }
    ],
    univers: ['Graves', 'Gangplank', 'MissFortune'],
    flous: [
      "Sa biographie dit qu'il tenta de libérer Graves ; celle de Graves dit qu'il l'abandonna. Ni l'un ni l'autre ne racontent cette nuit-là.",
      "Sa biographie parle de « la mort de Gangplank », alors que celle de Gangplank affirme qu'il a survécu."
    ]
  }
};
