// Lore des champions sans région fixe (2/2), rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const CENDRES = { slug: 'from-the-ashes', titre: 'Les braises sous les cendres', auteur: '', resume: "Kegan Rodhe, jeune apprenti de Ryze, n'arrive pas à maîtriser sa magie. Entre deux leçons dans la neige, on revit son enfance de paria au Port de Rygann, la mort de sa mère et la nuit où il se vengea par le feu, avant sa rencontre avec le sorcier. Ryze voit son potentiel… et commence à en avoir peur." };
const ICATHIA = { slug: 'where-icathia-once-stood', titre: "Les ruines d'Icathia", auteur: '', resume: "Un jeune soldat icathien raconte la révolte contre Shurima aux côtés de Saijax, le futur Jax, et des Kohari : la bataille contre l'Ost des Transfigurés, puis le moment où le Néant est libéré et ravage tout. Le narrateur sent sa propre mémoire s'effacer peu à peu." };
const REDEMPTION = { slug: 'redeemed', titre: 'Rédemption', auteur: '', resume: "Peu après ses retrouvailles avec Lucian, Senna est réveillée par l'intuition qu'il faut gagner Bilgewater. Hantée par ses années dans la lanterne de Thresh, elle comprend, face à l'esprit qui l'habite, que sa malédiction vient de la vie contre nature qu'elle porte, et décide d'en faire un outil de rédemption." };

export default {
  Kindred: {
    slug: 'kindred', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Kindred, c'est la mort, sous deux visages : Agneau, qui offre une mort douce à ceux qui l'acceptent, et Loup, qui chasse ceux qui la fuient. Chaque peuple de Runeterra les imagine à sa façon.",
      adv: "Kindred incarne les deux essences de la mort, distinctes mais inséparables : la flèche d'Agneau pour qui accepte son destin, les crocs de Loup pour qui le fuit. Les Demaciens se tourneraient vers Agneau, les Noxiens vers Loup ; à [[bilgewater|Bilgewater]], on célèbre les survivants de chaque [[nuit-horreur|Nuit de l'horreur]]. Les âmes piégées des [[shadow-isles|Îles obscures]] savent qu'ils finiront par les trouver."
    },
    bio: {
      origines: {
        deb: "Agneau et Loup ont toujours existé ensemble. La plus vieille image d'eux est une paire de masques sur des tombes très anciennes.",
        adv: "La plus ancienne représentation connue est une paire de masques gravés sur les tombes d'un peuple oublié. Depuis, Agneau et Loup ne se sont jamais quittés."
      },
      evenements: {
        deb: "Chaque région a ses croyances sur eux. À Freljord, certaines tribus jurent d'honorer Loup avec le sang de leurs ennemis.",
        adv: "Kindred hante [[valoran|Valoran]] depuis toujours. À [[freljord|Freljord]], des tribus « embrassent le Loup » avant la bataille ; ailleurs, on prie Agneau pour une fin paisible."
      },
      aujourdhui: {
        deb: "Refuser la mort, c'est refuser l'ordre naturel. Ceux qui y échappent vivent un cauchemar, mais Kindred finit toujours par les rattraper.",
        adv: "Fuir Kindred est contre nature et ne mène qu'à un cauchemar éveillé. Agneau et Loup attendent ceux qui sont coincés entre la vie et la mort. Aux Îles obscures, les [[compteurs-kindred|compteurs de Kindred]] suivis par {{Karthus}} les vénèrent à leur façon."
      }
    },
    nouvelles: [
      { slug: 'kindred-color-story', titre: "L'arbre qui cache la forêt", auteur: '', resume: "Sur un champ de bataille enneigé, Agneau délivre les mourants qui acceptent leur fin pendant que Loup chasse ceux qui fuient. Ils se promettent de ne jamais se quitter." },
      { slug: 'finishing-soates', titre: 'La fin de Soates', auteur: '', resume: "Une troupe de théâtre tente de jouer la pièce inachevée d'un scribe mort, où paraissent l'Agneau et le Loup. Les répétitions tournent mal, et le soir de la représentation, le dramaturge a disparu en laissant une dernière ligne écrite de sa main." },
      { slug: 'kindred-good-death-story', titre: 'La bonne mort', auteur: '', resume: "Magga, actrice célèbre pour ses scènes d'agonie, joue sa quatorzième mort devant le roi et la reine. Cette fois, la douleur dans sa poitrine est bien réelle, et le public a pris les têtes d'un agneau et d'un loup." }
    ],
    relations: [],
    univers: ['Karthus', 'Mordekaiser', 'Yorick'],
    flous: [
      "Sa biographie précise que les interprétations de Kindred varient d'une région à l'autre ; ce qui est dit des croyances demaciennes ou noxiennes est présenté comme « on raconte »."
    ]
  },

  Lucian: {
    slug: 'lucian', region: 'unaffiliated', faction: 'sentinelles-lumiere',
    resume: {
      deb: "Lucian est un chasseur de spectres, membre des Sentinelles de la lumière. Sa femme, Senna, a été tuée par Thresh. Il a traqué Thresh pendant des années, a brisé sa lanterne et l'a libérée. Ils combattent maintenant ensemble.",
      adv: "Fils d'une [[sentinelles-lumiere|Sentinelle de la lumière]] demacienne, Lucian rejoignit l'ordre aux côtés de {{Senna}}, qu'il épousa. Quand {{Thresh}} la tua et emprisonna son âme, il le traqua des années, devenu froid et amer. En brisant la lanterne, il libéra Senna, transformée ; il doit désormais accepter que les ténèbres qu'il hait la gardent à ses côtés."
    },
    bio: {
      origines: {
        deb: "Il rêvait de suivre son père, Urias, qui combattait les spectres. Mais Urias voulait le protéger et le laissait à Demacia. Lucian aidait les mages exilés à fuir en sécurité.",
        adv: "Son père [[urias|Urias]] combattait la Brume noire mais refusait de l'emmener. Mal à l'aise dans une Demacia qui bannit des mages pacifiques, Lucian escortait les exilés pendant leur voyage."
      },
      evenements: {
        deb: "Senna, l'élève de son père, lui a annoncé la mort d'Urias. Lucian l'a accompagnée, a prouvé qu'il pouvait se servir des armes de l'ordre, et ils sont tombés amoureux. Puis Thresh a tué Senna.",
        adv: "Senna vint lui annoncer la mort d'Urias. Pendant la veillée, les spectres attaquèrent ; Lucian tira avec le pistolet de son père, ce qu'aucun non-initié n'avait fait. Formé par Senna, il l'aima et voulut lever sa malédiction. Dans un caveau, il refusa de fuir {{Thresh}} ; Senna s'interposa et mourut."
      },
      aujourdhui: {
        deb: "Il a brisé la lanterne de Thresh et Senna est revenue, à moitié morte. Lucian veut toujours se venger de Thresh.",
        adv: "Il erra des années avant de briser la lanterne ; Senna en ressortit changée. Il lutte pour redevenir lui-même, tout en sachant que ce sont les ténèbres qui la gardent près de lui. Il reste obsédé par Thresh, persuadé que le Garde aux chaînes n'a pas dit son dernier mot."
      }
    },
    nouvelles: [
      { slug: 'lucian-color-story', titre: "Chasseur d'ombres", auteur: '', resume: "Dans une auberge en ruine, Lucian abat des spectres et sauve une jeune fille. Il parle à Senna absente, puis entend au loin un bruit de chaînes : Thresh le nargue, et il repart à sa poursuite." },
      { slug: 'shadow-and-fortune-story', titre: 'Ombre et Fortune', auteur: '', resume: "Longue nouvelle à Bilgewater, après la chute de Gangplank, pendant une Nuit de l'horreur. Les chemins de Lucian, de {{MissFortune}} et du guerrier {{Olaf}} se croisent ; Lucian affronte Thresh, tandis qu'{{Hecarim}} et ses chevaliers déferlent sur la ville." },
      { slug: 'homebound', titre: 'Retour à la maison', auteur: '', resume: "Blessé en poursuivant Thresh pendant une Nuit de l'horreur, Lucian est soigné par Mira, une villageoise d'une île ravagée. Il l'aide à défendre ses morts et décide que son voyage s'achèvera aux Îles obscures." },
      REDEMPTION
    ],
    relations: [
      { id: 'Senna', type: 'amoureux', phrase: "Sa femme et sa partenaire chez les Sentinelles ; il l'a libérée de la lanterne de Thresh." },
      { id: 'Thresh', type: 'ennemi', phrase: "Le spectre qui a tué Senna ; Lucian a brisé sa lanterne et veut encore sa perte." }
    ],
    univers: ['Thresh', 'MissFortune', 'Olaf', 'Hecarim'],
    flous: [
      "Plusieurs nouvelles (« Ombre et Fortune », « Retour à la maison ») ont été écrites quand Senna était encore prisonnière ; elles racontent la traque de Lucian avant sa libération."
    ]
  },

  Nami: {
    slug: 'nami', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Nami est une Vastaya de la mer. Une pierre magique protège son peuple contre les monstres des profondeurs, mais elle faiblit. Nami est sortie de l'eau pour retrouver la Manifestation de la Lune, la seule à pouvoir en créer une nouvelle.",
      adv: "Jeune [[marai|Marai]], peuple [[vastayas|vastaya]] des mers à l'ouest de Targon, Nami prit d'elle-même le rôle d'Aquamancienne pour rapporter une perle des abysses. Mais personne n'attendait sur le rivage pour l'échanger contre une [[pierre-lune|pierre de lune]] : la Manifestation de la Lune avait quitté Targon. Nami est partie sur la terre ferme pour la retrouver."
    },
    bio: {
      origines: {
        deb: "Une pierre de lune protège le village des Marai contre les créatures d'une faille sous-marine. Environ tous les cent ans, un champion doit aller chercher une perle pour l'échanger.",
        adv: "Tous les siècles environ, la pierre faiblit ; l'Aquamancien plonge dans la faille, survit à ses horreurs et rapporte une perle, échangée sur le rivage contre une nouvelle pierre par un voyageur venu de Targon. Une armée ne ferait que nourrir les monstres."
      },
      evenements: {
        deb: "Les anciens ont choisi un autre guerrier, qui n'est jamais revenu. Alors Nami a plongé elle-même et a ramené la perle.",
        adv: "Jugée trop impulsive, Nami fut écartée au profit de Rasho, qui ne revint pas. Tandis que les anciens hésitaient, elle prit le bâton de sa mère et revint avec la perle, le bâton de Rasho et un regard horrifié. On la nomma Aquamancienne."
      },
      aujourdhui: {
        deb: "Sur le rivage, une vieille femme lui a appris que la Manifestation de la Lune avait fui. Nami parcourt la terre ferme pour la retrouver.",
        adv: "Une vieille dame lui expliqua que seule la Manifestation de la Lune pouvait créer la pierre, et qu'elle avait fui Targon. Portée par un bassin d'eau qu'elle invoque sous ses nageoires, Nami s'aventure dans un monde inconnu. Selon la page de Targon, la Manifestation de la Lune est {{Diana}}."
      }
    },
    nouvelles: [
      { slug: 'nami-first-steps', titre: 'Premiers pas', auteur: '', resume: "Nami débarque dans un village au pied du Mont Targon, découvre le feu (et provoque un petit incendie), puis apprend d'un ancien que son bâton sera toujours attiré là où se trouve la Lune." },
      { slug: 'vastaya-field-journal', titre: "Journal d'exploration en territoire vastaya, par Eduard Santangelo", auteur: '', resume: "Le carnet comique d'un écrivain piltovien prétentieux parti observer les Vastayas du nord d'Ionia. Il finit capturé et réclame une rançon ; son éditeur lui envoie une poignée de pièces et un biscuit rassis." }
    ],
    relations: [],
    univers: ['Fizz', 'Nautilus'],
    flous: [
      "La biographie de Nami parle de la « Manifestation de la Lune » sans la nommer ; c'est la page de Targon qui indique que Diana porte cette Manifestation.",
      "Le sort de Rasho n'est pas raconté : Nami revient avec son bâton, mais la biographie ne dit pas ce qu'elle a vu."
    ]
  },

  Nocturne: {
    slug: 'nocturne', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Nocturne est un démon fait de cauchemars. Il est né pendant les Guerres runiques, quand des mages se battaient dans le monde des esprits. Aujourd'hui, il se glisse dans les rêves des dormeurs pour les terrifier.",
      adv: "À la fin des [[guerres-runiques|Guerres runiques]], des mages quittèrent leur corps pour combattre dans le [[royaume-spirituel|royaume spirituel]] ; la [[magie-ombres|magie des ombres]] y régna. De cette souffrance naquit Nocturne, pure terreur sans limite. Privé de proies après l'interdiction de cette magie, il a trouvé le chemin des rêves pour se manifester dans le monde éveillé."
    },
    bio: {
      origines: {
        deb: "Pendant les Guerres runiques, des mages se battaient dans le monde des esprits. La peur et la souffrance y ont créé Nocturne.",
        adv: "Personne ne sait si la souffrance l'a créé de rien ou si un assassin éthéré a été transformé. Il attaqua les mages qui l'avaient fait naître et prit goût à la peur des mortels."
      },
      evenements: {
        deb: "Après la guerre, la magie des ombres a été interdite. Plus personne ne venait dans le monde des esprits, et Nocturne avait faim.",
        adv: "À la fin du conflit, le savoir de la magie des ombres fut caché et sa pratique punie de mort. Seuls les esprits des dormeurs glissaient encore jusqu'à lui ; attiré à la frontière où les rêves deviennent cauchemars, il trouva comment passer."
      },
      aujourdhui: {
        deb: "Il apparaît comme une ombre aux yeux brillants et se nourrit des peurs de tout le monde, des rois aux paysans.",
        adv: "Il est devenu le reflet des peurs les plus primitives de Runeterra, attiré par toute faiblesse qu'il peut changer en terreur mortelle."
      }
    },
    nouvelles: [
      { slug: 'nocturne-color-story', titre: "La Porte de l'ombre", auteur: '', resume: "Un père lit des contes à son fils qui a peur des monstres. Dans la nuit, le cauchemar devient réel ; au matin, le père a disparu, et l'enfant sent que quelque chose l'observe dans l'ombre." }
    ],
    relations: [],
    univers: ['Evelynn', 'TahmKench', 'Zed'],
    flous: [
      "L'origine exacte de Nocturne est inconnue : la biographie hésite entre une créature née de rien et un assassin transformé.",
      "La biographie se demande si les Guerres runiques auraient fini autrement sans lui, sans trancher."
    ]
  },

  Ryze: {
    slug: 'ryze', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Ryze est un très vieux mage. Il a vu le début des Guerres runiques et a dû tuer son propre maître, corrompu par le pouvoir des runes. Depuis, il parcourt le monde pour cacher les Runes telluriques.",
      adv: "Apprenti de [[tyrus|Tyrus d'Helia]], Ryze assista au premier cataclysme des [[guerres-runiques|Guerres runiques]], qui effaça son village natal des terres [[noxii]]. Quand Tyrus, corrompu, voulut se servir des runes, Ryze le tua. Rendu presque immortel par la magie, il rassemble seul les [[runes-telluriques|Runes telluriques]] pour les sceller loin des mortels."
    },
    bio: {
      origines: {
        deb: "Son maître, Tyrus, appartenait à un ordre qui protégeait les reliques dangereuses. Ils voyageaient pour calmer les peuples qui voulaient utiliser les Runes telluriques.",
        adv: "Tyrus faisait partie d'un ordre ancestral gardien des reliques. Quand la rumeur des runes se répandit, maître et élève parcoururent [[valoran|Valoran]] pour prêcher la retenue."
      },
      evenements: {
        deb: "Les runes ont détruit le village de Ryze et la guerre a éclaté partout. Son maître est devenu fou de pouvoir, et Ryze l'a tué.",
        adv: "Au village de [[khom|Khom]], où Tyrus espérait réconcilier deux nations, les runes déchirèrent la terre et le ciel ; la mer engloutit la vallée. Tyrus finit par posséder deux runes, convaincu de devoir arrêter lui-même les mortels. Ryze vit qu'elles l'avaient corrompu et le tua de toute sa magie."
      },
      aujourdhui: {
        deb: "Il cherche les dernières runes pour les cacher. De nouvelles rumeurs circulent, et il ne se repose jamais.",
        adv: "Les grandes civilisations s'étant détruites, la guerre prit fin. Ryze refuse la tentation de chaque rune et les cache en des lieux secrets. Il a autrefois formé Kegan Rodhe, devenu {{Brand}}. De nouvelles rumeurs l'empêchent de prendre le moindre repos."
      }
    },
    nouvelles: [
      CENDRES,
      { slug: 'ryze-color-story', titre: 'Un vieil ami', auteur: '', resume: "Dans un village de Freljord, Ryze demande à un vieux mage, un ami de longue date, de lui remettre la rune qu'il garde. Le refus mène à un duel qui détruit le temple ; Ryze repart avec son fardeau en laissant les villageois derrière lui." }
    ],
    relations: [
      { id: 'Brand', type: 'mentor', phrase: "Il a recueilli et formé Kegan Rodhe, qui est devenu Brand en s'emparant d'une rune et a failli le tuer." }
    ],
    univers: ['Brand', 'MissFortune', 'Trundle', 'Sona', 'Nasus', 'Galio', 'Malzahar'],
    flous: [
      "La biographie dit que la vie de Ryze a été « anormalement prolongée » par la magie, sans préciser son âge.",
      "Univers lie Ryze à beaucoup de champions (Miss Fortune, Trundle, Sona, Nasus, Galio, Malzahar) que sa biographie ne mentionne pas."
    ]
  },

  Senna: {
    slug: 'senna', region: 'unaffiliated', faction: 'sentinelles-lumiere',
    resume: {
      deb: "Senna est une Sentinelle de la lumière. Depuis l'enfance, la Brume noire la poursuit. Tuée par Thresh, elle a passé des années dans sa lanterne avant d'être libérée par son mari, Lucian. Elle peut maintenant absorber la Brume pour libérer les âmes.",
      adv: "Marquée enfant par la Brume noire, Senna fut formée par [[urias|Urias]] chez les [[sentinelles-lumiere|Sentinelles de la lumière]]. Tuée par {{Thresh}}, elle explora sa lanterne et comprit que la Brume s'accrochait à une vie contre nature présente en elle. Libérée par {{Lucian}}, à la fois morte et vivante, elle absorbe la Brume pour libérer les âmes et veut arrêter le roi déchu."
    },
    bio: {
      origines: {
        deb: "Un navire maudit s'est échoué sur son île. Une Sentinelle, Urias, l'a sauvée, mais depuis, la Brume la suit partout. Urias lui a appris à se battre.",
        adv: "Une épave d'une [[nuit-horreur|Nuit de l'horreur]] amena la Brume sur son île natale. Urias la sauva et la forma ; elle maniait un pistolet en pierre-relique qui change son âme en lumière. Toujours en fuite, elle apprit à tenir les autres à distance."
      },
      evenements: {
        deb: "Après la mort d'Urias, elle a rencontré son fils, Lucian. Ils sont tombés amoureux. En cherchant à briser sa malédiction, ils ont affronté Thresh, et Senna est morte en protégeant Lucian.",
        adv: "Venue annoncer la mort d'Urias à Demacia, elle rencontra Lucian, qui fit tomber ses défenses ; elle l'épousa, mais craignit qu'il confonde amour et chagrin. Face à Thresh, elle s'interposa et mourut. Dans la lanterne, elle découvrit que sa malédiction venait d'une âme puissante qui lui avait transmis sa vie, et libéra d'autres âmes, dont des Sentinelles."
      },
      aujourdhui: {
        deb: "Elle est sortie de la lanterne quand Lucian l'a brisée. Elle sait un secret : il faut arrêter le roi déchu.",
        adv: "Quand Lucian brisa la lanterne, elle en sortit avec un canon forgé des armes de Sentinelles mortes, capable de tirer ombre et lumière. Elle accepte de devenir un spectre à chaque combat avant de renaître. Un secret appris dans la lanterne lui a donné sa mission : retrouver le roi déchu, {{Viego}}, et l'arrêter."
      }
    },
    nouvelles: [
      { slug: 'senna-color-story', titre: 'Les voix des morts', auteur: '', resume: "En Ionia, Senna et Lucian affrontent la Brume noire dans des catacombes que le roi déchu est venu fouiller. Senna, qui entend les voix des morts dans la Brume, se laisse devenir spectre pour libérer les âmes, sous le regard méfiant d'une jeune combattante." },
      REDEMPTION
    ],
    relations: [
      { id: 'Lucian', type: 'amoureux', phrase: "Son mari, fils de son mentor Urias ; il l'a libérée de la lanterne." },
      { id: 'Thresh', type: 'ennemi', phrase: "Il l'a tuée et gardée prisonnière dans sa lanterne pendant des années." },
      { id: 'Viego', type: 'ennemi', phrase: "Le « roi déchu » qu'elle s'est donné pour mission d'arrêter, grâce à un secret appris dans la lanterne." }
    ],
    univers: ['Lucian', 'Thresh', 'Hecarim'],
    flous: [
      "Sa biographie dit qu'une « puissante âme » lui a transmis une vie contre nature quand elle était enfant, sans dire laquelle.",
      "Sa biographie parle du « roi déchu » sans le nommer ; c'est le titre de Viego, mais le nom n'est pas écrit."
    ]
  },

  Shaco: {
    slug: 'shaco', region: 'unaffiliated', faction: null,
    courte: "La biographie officielle de Shaco est très courte et ne contient que des rumeurs. Voici ce qu'elle dit, sans rien y ajouter.",
    resume: {
      deb: "Shaco est un bouffon meurtrier. Personne ne sait d'où il vient. Il fait des farces jusqu'à ce que quelqu'un meure, puis il rit.",
      adv: "Le Bouffon des ténèbres est une énigme : personne ne connaît ses origines et il n'en parle jamais. Les rumeurs le disent venu d'un autre monde, incarnation des pires penchants humains, ou assassin livré à lui-même entre deux contrats. Il a toujours échappé aux autorités."
    },
    bio: {
      origines: {
        deb: "Ses origines sont inconnues.",
        adv: "Aucune source ne les donne. Certains pensent qu'il n'est pas de Runeterra."
      },
      evenements: {
        deb: "On le soupçonne de nombreux crimes horribles, mais il s'échappe toujours.",
        adv: "Il a plusieurs fois échappé à ceux qui voulaient vérifier sa participation à des faits divers sanglants."
      },
      aujourdhui: {
        deb: "Tout le monde l'évite, sauf là où règne la folie.",
        adv: "Il reste un être terrifiant, que l'on fuit partout sauf là où la folie règne."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Fiddlesticks', 'Nocturne'],
    flous: [
      "Tout ce qu'on sait de Shaco vient de rumeurs que sa biographie présente comme telles ; la « plus crédible » en fait un assassin, sans preuve."
    ]
  },

  Smolder: {
    slug: 'smolder', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Smolder est un jeune dragon, héritier des dragons impériaux de Camavor. Enlevé bébé, il a grandi seul sur une île, avec un ami humain. Sa mère l'a retrouvé, et il apprend auprès d'elle à devenir un grand dragon.",
      adv: "Premier dragon impérial né depuis des siècles, descendant de la lignée liée aux rois de [[camavor|Camavor]] par un pacte ancien, Smolder fut volé par des dompteurs noxiens. Échoué sur une île, il grandit auprès d'un garçon, Marinos. Ses premières flammes enfin réussies attirèrent sa mère, qui le cherchait ; il se prépare à rentrer à Camavor."
    },
    bio: {
      origines: {
        deb: "Il y a longtemps, les dragons de Camavor ont promis d'aider les rois de ce pays. Ils ont refusé de suivre le roi Viego, qui devenait fou.",
        adv: "Le premier roi de Camavor s'agenouilla devant la matriarche des dragons, [[grand-mere-vipere|Grand-mère Vipère]], et scella un pacte liant leurs descendances. Bien plus tard, les dragons refusèrent d'accompagner {{Viego}} aux [[iles-benies|Îles bénies]], voyant sa folie ; la Ruine frappa malgré tout, et le palais resta sans souverain."
      },
      evenements: {
        deb: "Des siècles plus tard, Smolder est né. Des chasseurs noxiens l'ont enlevé, mais sa mère a coulé leur bateau. Smolder s'est retrouvé seul sur une île.",
        adv: "Tandis que sa mère chassait au loin, des dompteurs noxiens prirent le dragonneau. Elle incendia leur navire près des côtes noxiennes ; le courant porta Smolder sur une île, où le jeune Marinos le baptisa et le cacha de peur qu'on le vende."
      },
      aujourdhui: {
        deb: "En s'entraînant à cracher du feu, il a mis le feu à la forêt. Sa mère a vu la fumée et l'a retrouvé. Elle lui apprend à devenir un dragon impérial.",
        adv: "Marinos devenu adulte, Smolder s'occupa en apprenant à cracher le feu ; l'incendie qui suivit guida sa mère jusqu'à lui. Sur sa falaise, elle lui raconte l'histoire des siens et l'aide à développer ses pouvoirs, en attendant le jour d'un retour à Camavor."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Viego', 'Shyvana', 'AurelionSol'],
    flous: [
      "La biographie ne dit pas où se trouve la falaise de sa mère, ni ce qu'est devenu Marinos après le départ de Smolder."
    ]
  },

  TahmKench: {
    slug: 'tahmkench', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Tahm Kench est un démon des rivières, une sorte de poisson géant en chapeau haut-de-forme. Il propose des marchés alléchants, et ceux qui acceptent finissent toujours par tout perdre.",
      adv: "Démon plus ancien que les fleuves de [[valoran|Valoran]], le Roi des rivières appâte les insatisfaits par des promesses. Ses contes ont voyagé des nomades de la [[serpentine|Serpentine]] jusqu'à Bilgewater, puis jusqu'à Piltover et Zaun, où les enfants l'appellent « Deux-vestes ». Tous mettent en garde : on finit toujours dans sa gueule."
    },
    bio: {
      origines: {
        deb: "Les plus vieilles histoires sur lui viennent des nomades des rivières. Il a poussé un jeune homme honnête à mentir, un petit mensonge à la fois, jusqu'à ce qu'il ait tout perdu.",
        adv: "Un conte des nomades fluviaux parle d'un jeune homme honnête à qui le démon offrit, contre de petits mensonges, des soirées toujours plus belles. Arrivé à la mer, seul et perdu, il ne pouvait plus rentrer chez lui."
      },
      evenements: {
        deb: "À Bilgewater, il est devenu le symbole des maisons de jeu. On l'appelle Tahm Kench.",
        adv: "Aux [[iles-flamme-bleue|Îles de la Flamme bleue]], il gagna son nom de Tahm Kench et devint l'emblème des tripots. Avec l'ouverture des [[portes-du-soleil|Portes du Soleil]], ses contes gagnèrent Piltover et Zaun."
      },
      aujourdhui: {
        deb: "À Zaun, on raconte qu'il a donné des idées à une inventrice contre ses cheveux, puis ses doigts, jusqu'à l'avaler tout entière.",
        adv: "Un conte zaunien raconte qu'il vendit à une ouvrière des idées contre une mèche de cheveux, puis un doigt, une oreille… jusqu'à ce qu'elle le supplie d'en finir et qu'il l'avale. Roi des rivières, Grand Dandineur, Vieux Ventre ou Deux-vestes : la leçon est toujours la même."
      }
    },
    nouvelles: [
      { slug: 'tahmkench-color-story', titre: "Histoire d'un joueur", auteur: '', resume: "Un vieux joueur ruiné raconte comment Deux-vestes l'a mené de table en table, de fortunes en pertes, pendant des décennies. Il a fini par refuser son dernier marché, mais n'a plus ni amis ni argent." }
    ],
    relations: [],
    univers: ['Evelynn', 'Fizz', 'Nautilus', 'Pyke'],
    flous: [
      "Sa biographie n'est faite que de contes rapportés : on ne sait pas lesquels sont vrais."
    ]
  },

  Zilean: {
    slug: 'zilean', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Zilean est un mage d'Icathia qui maîtrise le temps. Quand le Néant a détruit son pays, il a figé sa tour hors du temps pour sauver ceux qui s'y étaient réfugiés. Depuis, il voyage dans le temps et a vu la fin du monde.",
      adv: "Mage élémentaire du conseil d'[[icathia|Icathia]], Zilean s'opposa en vain à l'usage du [[neant|Néant]] contre Shurima. Pendant la catastrophe, il arracha sa tour au flux du temps pour sauver ses réfugiés, sans savoir défaire ce qu'il avait fait. Capable de suivre les fils du passé et de l'avenir, il a entrevu la destruction de Runeterra et cherche comment l'éviter."
    },
    bio: {
      origines: {
        deb: "Icathia avait été conquise par Shurima. Zilean, un jeune savant, a voulu comprendre le temps, la seule chose à laquelle même les dieux-guerriers n'échappent pas.",
        adv: "Après la défaite d'[[axamuk|Axamuk]], dernier Mage royal, Icathia devint une satrapie gouvernée par un conseil. Près de neuf siècles plus tard, Zilean y entra, mage formé auprès des Yun d'[[ixtal|Ixtal]] et des astromanciens de Faraj, fasciné par le temps."
      },
      evenements: {
        deb: "Les Icathiens voulaient se révolter. Zilean a cherché des alliés, sans succès. À son retour, le conseil avait décidé d'utiliser le Néant, et tout a été détruit.",
        adv: "Inquiet d'une sécession vouée à l'échec, il chercha en vain des alliés à Kahleek, Kalduga et Ixtal. À son retour, le conseil avait couronné un nouveau Mage royal et découvert le Néant. Libéré pendant la bataille, celui-ci échappa aux mages ; des centaines de milliers d'innocents moururent. Zilean figea sa tour hors du temps."
      },
      aujourdhui: {
        deb: "Il est le seul à pouvoir bouger dans sa tour figée. Il voyage dans le temps, mais il fait attention à ne rien changer, de peur d'aggraver les choses.",
        adv: "Il apprit à se déplacer le long des fils du temps et découvrit la vraie menace : la fin de tout. Il « existe partout, depuis toujours », mais craint d'intervenir. S'il sauvait son peuple, peut-être éviterait-il le désastre ; reste à savoir ce qu'il est prêt à sacrifier."
      }
    },
    nouvelles: [ICATHIA],
    relations: [],
    univers: ['Aatrox', 'Jax', 'Velkoz'],
    flous: [
      "La biographie de Zilean parle de « presque neuf siècles » de domination shurimienne avant la révolte ; celle de {{Jax}} dit « des siècles ». Les deux sont compatibles, mais aucune ne donne de date.",
      "Le rôle exact de Zilean dans « Les ruines d'Icathia » n'est pas clair : la nouvelle est racontée par un soldat et Univers la lie aux deux champions icathiens."
    ]
  },

  Zaahen: {
    slug: 'zaahen', region: 'unaffiliated', faction: 'darkin',
    regionSource: "Univers range Zaahen parmi les champions sans région (faction « unaffiliated »).",
    courte: "La biographie officielle de Zaahen est un monologue : des souvenirs racontés par Zaahen lui-même depuis sa prison. Voici ce qu'on peut en tirer, avec prudence.",
    resume: {
      deb: "Zaahen était un dieu-guerrier de Shurima aux ailes d'argent. Devenu Darkin comme les autres, il a combattu ses anciens frères pour les arrêter. Il est enfermé dans une arme, et une vieille amie veille près de sa prison.",
      adv: "[[transfigures|Transfiguré]] aux ailes d'argent, Zaahen guidait les élus vers l'[[ascension|Ascension]]. Devenu [[darkin|Darkin]], il refusa de se retourner contre le monde et traqua ses frères déchus, dont [[rhaast|Rhaast]], pour les arrêter. Prisonnier d'une arme dans un temple, partagé entre le dieu et le Darkin, il se souvient de chaque serment."
    },
    bio: {
      origines: {
        deb: "Il a été transformé en dieu-guerrier pendant une grande cérémonie. Il aidait ensuite d'autres héros à devenir des dieux.",
        adv: "Il gravit les marches de l'Ascension sous l'ovation de la foule. Sa vocation était d'annoncer aux mortels qu'ils étaient dignes et de les guider : le jeune Rhaast, Xolaani au cœur pur, {{Varus}} la voix de la raison, et [[setaka|Setaka]], à qui il voua sa lame."
      },
      evenements: {
        deb: "Pendant la guerre des Darkin, il a combattu Rhaast, son ancien frère, en lui proposant de revenir. Rhaast a refusé. Gravement blessé, Zaahen a utilisé lui aussi le pouvoir des Darkin pour se relever.",
        adv: "Au sommet d'une montagne, il affronta Rhaast pendant des jours, lui tendant d'abord la main. Tenté de céder, il se releva d'une blessure mortelle en usant du pouvoir corrompu, et conclut : « Nous sommes des Darkin, et nous devons tous mourir. » Si les Darkin ne peuvent être sauvés, ils doivent être arrêtés."
      },
      aujourdhui: {
        deb: "Il est enfermé dans une arme, dans un temple. Une vieille amie s'approche souvent, sans jamais entrer.",
        adv: "Dans sa prison, il entend les pas d'une alliée qui veille sur le temple sans en franchir le seuil ; il sait qu'elle ne doit pas le libérer, car dieu et Darkin se disputent encore en lui. S'il est rappelé, il sauvera le monde… ou achèvera ce que les Darkin ont commencé."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['XinZhao', 'Yunara', 'Kayn', 'Varus'],
    flous: [
      "La biographie ne nomme pas la « vieille amie » qui veille sur son temple. Univers lie Zaahen à {{Yunara}}, qui garde un « temple du crépuscule », mais aucun texte utilisé ne dit qu'il s'agit d'elle.",
      "Rhaast, l'adversaire de ses souvenirs, est le Darkin enfermé dans la faux de {{Kayn}} ; la biographie de Zaahen ne parle pas de Kayn.",
      "Le récit étant à la première personne, on ne sait pas quelle part de ces souvenirs est fidèle."
    ]
  }
};
