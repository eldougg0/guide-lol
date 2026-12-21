// Lore des champions des Îles obscures, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

// Nouvelles partagées entre plusieurs champions
const OMBRE = { slug: 'shadow-and-fortune-story', titre: 'Ombre et Fortune', auteur: '', resume: "Une Nuit de l'horreur s'abat sur Bilgewater, peu après la chute de Gangplank. Miss Fortune, Illaoi, Olaf et Lucian, chacun à sa manière, résistent à la Brume noire et à ses spectres." };
const TERRE = { slug: 'in-sight-of-land', titre: "Terre à l'horizon", auteur: '', resume: "Un capitaine de Bilgewater, chargé de butin, voit la lune s'éteindre derrière des vrilles d'ombre. La Brume noire rattrape son navire, et lui et son équipage sombrent à quelques encablures de la côte." };
const ECHOS = { slug: 'the-echoes-left-behind', titre: 'De lointains échos', auteur: '', resume: "L'histoire de Ledros, chevalier de l'Ordre de fer devenu spectre, qui tente de libérer Kalista de sa malédiction, jusqu'à organiser un face-à-face entre elle et Hecarim. Thresh observe et s'amuse de voir l'espoir se flétrir." };

export default {
  Elise: {
    slug: 'elise', region: 'shadow-isles', faction: 'rose-noire',
    resume: {
      deb: "Elise est une noble noxienne qui a vécu il y a des siècles. Membre de la Rose noire, elle est allée aux Îles obscures chercher une relique. Un dieu araignée l'a mordue et transformée. Depuis, elle reste jeune en lui sacrifiant des gens.",
      adv: "Née dans l'antique maison Kythera, Elise prit le contrôle de la maison Zaavan par le mariage, puis tua son époux. La « Femme Pâle » l'admit dans la [[rose-noire|Rose noire]]. Partie chercher un crâne légendaire à [[helia|Helia]], elle fut mordue par [[vilemaw|Vilemaw]], le dieu araignée. Immortelle, elle lui amène depuis des victimes et rapporte des reliques à la cabale."
    },
    bio: {
      origines: {
        deb: "Belle et manipulatrice, elle a épousé l'héritier d'une autre grande famille et l'a dominé. Quand il a voulu l'empoisonner, elle l'a tué.",
        adv: "Elle séduisit Berholdt Zaavan, un mariage arrangé en secret par des forces de l'ombre, et devint la vraie maîtresse des deux maisons. Rancunier, Berholdt l'empoisonna pour la soumettre ; elle feignit le repentir et le poignarda au cœur."
      },
      evenements: {
        deb: "Une femme mystérieuse, la Femme Pâle, l'a fait entrer dans une société secrète. Pour lui plaire, Elise est partie aux Îles obscures. Un dieu araignée géant l'a mordue et l'a changée en créature mi-femme mi-araignée.",
        adv: "La maîtresse de la Rose noire lui ouvrit les portes de la cabale à condition qu'elle prouve sa valeur. Cherchant le crâne du seigneur de guerre Sahn-Uzal, elle débarqua à Helia ; Vilemaw dévora ses compagnons et la mordit. Transformée, elle conclut un pacte muet avec lui et rentra seule vivante à bord de son navire."
      },
      aujourdhui: {
        deb: "Depuis des siècles, elle retourne aux Îles obscures avec un prétendant ou une victime. Aucun ne revient.",
        adv: "La Rose noire lui fournit des sacrifices pour Vilemaw ; en échange, elle rapporte les reliques des îles maudites. Recluse dans les salles de la maison Zaavan, elle entretient la rumeur d'une beauté immortelle."
      }
    },
    nouvelles: [
      { slug: 'elise-color-story', titre: 'Appelée à régner', auteur: '', resume: "Markus, un jeune homme épris d'Elise, la suit sur une île sinistre. Il comprend trop tard qu'il est l'offrande destinée à son dieu araignée." }
    ],
    relations: [
      { id: 'Leblanc', type: 'allie', phrase: "La Femme Pâle, maîtresse de la Rose noire, lui fournit des sacrifices en échange de reliques." }
    ],
    univers: ['Leblanc', 'Vladimir'],
    flous: [
      "Sa biographie parle seulement de « la Femme Pâle » ; c'est la page Univers qui la relie à {{Leblanc}}.",
      "Le crâne de Sahn-Uzal, que cherchait Elise, n'a jamais été retrouvé selon sa biographie."
    ]
  },

  Gwen: {
    slug: 'gwen', region: 'shadow-isles', faction: null,
    resume: {
      deb: "Gwen était une poupée cousue par une couturière, il y a mille ans. Elle s'est réveillée sur les Îles obscures, devenue une vraie fille, avec les ciseaux magiques de sa créatrice. Elle combat la Brume noire et le roi Viego.",
      adv: "Poupée d'une couturière de [[camavor|Camavor]], Gwen dormit des siècles avant de s'éveiller vivante sur une plage des [[shadow-isles|Îles obscures]]. En touchant les outils de sa créatrice, elle fit naître une Brume sacrée. En combattant les spectres, elle se souvint de {{Viego}}, responsable de la mort de sa créatrice. Elle parcourt désormais Runeterra pour arrêter la [[brume-noire|Brume noire]]."
    },
    bio: {
      origines: {
        deb: "Dans un village de Camavor, une couturière l'a fabriquée et jouait avec elle tous les soirs. Puis les jeux ont cessé et Gwen s'est endormie pour des siècles.",
        adv: "Ses souvenirs sont tendres : la couturière cousait, Gwen tenait les ciseaux, et le soir elles s'affrontaient en duels imaginaires sous la table. La lumière s'éteignit un jour ; Gwen associe cette douleur à un homme dont elle avait oublié le nom."
      },
      evenements: {
        deb: "Elle s'est réveillée vivante sur une plage. Elle a trouvé les outils de sa créatrice. Des spectres l'ont attaquée et elle s'est rappelé le nom de l'homme responsable : Viego.",
        adv: "Une magie inconnue l'anima. Sur la côte, ciseaux, aiguilles et fil de sa créatrice libérèrent une brume lumineuse. Les spectres de la Brume noire l'assaillirent ; au cœur du combat, elle revit sa créatrice agonisante et Viego à ses côtés. Persuadée que sa créatrice combat encore avec elle, elle chassa les spectres."
      },
      aujourdhui: {
        deb: "Elle voyage partout pour arrêter la Brume noire et rendre la joie à ceux qui souffrent.",
        adv: "Convaincue que les spectres et Viego sont liés, elle traque la Brume noire à tout prix. Elle savoure chaque jour, sans savoir combien de temps durera sa vie."
      }
    },
    nouvelles: [
      { slug: 'gwen-color-story', titre: "L'étrangère qui raccommodait", auteur: '', resume: "Sur le continent, la Brume noire surgit près de deux enfants. Gwen les protège des spectres jusqu'à l'épuisement, les rend à leur mère et leur parle de la magie de sa créatrice avant de reprendre la route." }
    ],
    relations: [
      { id: 'Viego', type: 'ennemi', phrase: "L'homme dont la vanité a causé la mort de sa créatrice ; elle veut arrêter sa Brume noire." }
    ],
    univers: ['Viego', 'Senna', 'Yorick'],
    flous: [
      "Sa biographie ne nomme pas sa créatrice. Celle de Viego dit qu'Isolde était une couturière, et l'on comprend que c'est elle, mais aucun des deux textes ne l'affirme en toutes lettres.",
      "On ne sait pas quelle magie a donné vie à Gwen."
    ]
  },

  Hecarim: {
    slug: 'hecarim', region: 'shadow-isles', faction: 'ordre-de-fer',
    resume: {
      deb: "Hecarim était un chevalier ambitieux au service d'un roi. Il a trahi et tué la générale Kalista. Pendant la catastrophe qui a maudit les îles, il a fusionné avec son cheval. C'est un monstre spectral qui chevauche avec la Brume noire.",
      adv: "Lieutenant puis chef de l'[[ordre-de-fer|Ordre de fer]] après avoir laissé mourir son commandant, Hecarim exécuta les basses œuvres d'un roi rendu fou par la mort de sa reine. Aux [[iles-benies|Îles bénies]], il poignarda {{Kalista}} dans le dos et pilla [[helia|Helia]]. La Ruine le fondit avec son destrier ; esclave de la [[brume-noire|Brume noire]], il massacre les vivants à chaque invasion."
    },
    bio: {
      origines: {
        deb: "Dans un royaume oublié, il était lieutenant d'un ordre de chevaliers. Avide de gloire, il a laissé mourir son commandant pour prendre sa place.",
        adv: "Son commandant le jugea indigne de lui succéder. Lors de la campagne suivante, Hecarim l'abandonna encerclé ; les chevaliers, ignorant tout, lui prêtèrent allégeance."
      },
      evenements: {
        deb: "Il a servi le roi pendant que Kalista cherchait un remède pour la reine. Il a brûlé des villages. Il a ensuite convaincu Kalista de guider la flotte vers les îles, puis l'a tuée et a pillé la ville.",
        adv: "Pendant l'absence de Kalista, il traqua les « dissidents » du roi et brûla des villages entiers. À la mort de la reine, il attisa la haine du souverain. Il persuada Kalista, emprisonnée, de guider la flotte à travers la brume des Îles bénies ; quand elle refusa de massacrer les maîtres d'Helia, il la transperça de sa lance et lança ses chevaliers sur les trésors arcaniques."
      },
      aujourdhui: {
        deb: "La catastrophe l'a transformé en monstre mi-homme mi-cheval. Il ne peut pas quitter la Brume noire, mais il attaque avec elle quand elle s'étend.",
        adv: "La Ruine frappa en plein pillage ; la Brume noire happa ses chevaliers un à un, et il fusionna avec son destrier. Lié aux [[shadow-isles|Îles obscures]], il chevauche à la tête de sa horde dès que la Brume déborde, à la recherche d'une gloire perdue."
      }
    },
    nouvelles: [
      { slug: 'hecarim-color-story', titre: 'Personne ne survivra', auteur: '', resume: "Sur une plage noire, Hecarim massacre des mortels venus jusqu'aux îles. Il laisse au Garde aux chaînes le soin de tourmenter les âmes ; lui ne cherche qu'à tuer." },
      { slug: 'despoiler-of-havenfall', titre: "Le Fléau d'Hafenfal", auteur: '', resume: "Le port demacien d'Hafenfal est englouti par la Brume noire. Un homme, Jonath, tente de fuir et finit par charger Hecarim et sa horde." },
      OMBRE
    ],
    relations: [
      { id: 'Kalista', type: 'ennemi', phrase: "Il l'a trahie et poignardée dans le dos ; elle est devenue l'esprit de la vengeance." },
      { id: 'Viego', type: 'allie', phrase: "Il était le chef de l'Ordre de fer au service du roi, et attisa sa haine après la mort de la reine." }
    ],
    univers: ['Kalista', 'Thresh', 'Yorick'],
    flous: [
      "Les biographies de Kalista et d'Hecarim ne nomment pas le roi ; celle de Viego raconte la même histoire (reine empoisonnée, invasion des Îles bénies), ce qui permet de l'identifier.",
      "La biographie d'Hecarim parle de la reine « blessée par la lame empoisonnée d'un assassin » ; celle de Kalista précise que c'est elle qui a dévié le coup destiné au roi."
    ]
  },

  Kalista: {
    slug: 'kalista', region: 'shadow-isles', faction: null,
    resume: {
      deb: "Kalista était une générale loyale et la nièce d'un roi. Elle a cherché un remède pour la reine, mais est revenue trop tard. Trahie par Hecarim, elle est morte et est devenue un esprit qui aide ceux qui ont été trahis à se venger.",
      adv: "Générale fidèle, nièce du roi, Kalista dévia la lame d'un assassin qui empoisonna la reine. Partie chercher un remède, elle obtint l'aide des maîtres d'[[helia|Helia]], mais la reine mourut avant son retour. Guidant la flotte du roi vers les [[iles-benies|Îles bénies]], elle fut trahie et tuée par {{Hecarim}}. Spectre de la vengeance, elle répond à l'appel des trahis."
    },
    bio: {
      origines: {
        deb: "Elle vivait selon un code d'honneur strict. En protégeant le roi d'un assassin, elle a fait dévier la lame empoisonnée, qui a touché la reine.",
        adv: "Le roi avait de nombreux ennemis. Sa vigilance sauva le souverain, mais la lame déviée blessa la reine, et aucun prêtre ne put extraire le poison."
      },
      evenements: {
        deb: "Elle a trouvé des îles cachées dont l'eau pouvait guérir. Mais la reine était morte à son retour. Le roi l'a accusée de trahison. Elle a accepté de le guider jusqu'aux îles, où Hecarim l'a tuée.",
        adv: "Les gardiens d'Helia, touchés par sa pureté, acceptèrent de soigner la reine tant qu'elle vivrait, et lui confièrent un talisman en secret. La reine était morte ; le roi, fou, la déclara traîtresse. Convaincue par Hecarim, elle guida la flottille ; les maîtres refusèrent de défier la mort. Sommée de les tuer, elle refusa : Hecarim et l'[[ordre-de-fer|Ordre de fer]] la transpercèrent."
      },
      aujourdhui: {
        deb: "Elle s'est réveillée spectre, sur des îles en ruine. Elle a oublié presque tout, sauf son désir de vengeance. Les personnes trahies l'invoquent.",
        adv: "Ses souvenirs de la trahison se sont effrités au fil des siècles ; il ne reste qu'une soif de vengeance. Figure du folklore, elle est invoquée par ceux qui ont subi une trahison, et qui se fondent en elle par un ultime sacrifice."
      }
    },
    nouvelles: [
      { slug: 'kalista-color-story', titre: 'Invocation', auteur: '', resume: "Une femme qui a tout perdu à cause d'un protecteur parjure appelle Kalista. Le spectre reconnaît sa douleur et l'accepte dans sa quête de vengeance." },
      TERRE,
      ECHOS,
      { slug: 'shadow-isles-story', titre: 'La Complainte du Prince', auteur: '', resume: "Une complainte en vers : pour sauver sa princesse empoisonnée, un prince fait voile vers les Îles obscures. Ses chevaliers tombent face à l'Ombre de la guerre ; abandonné, il croise un moine qui combat les morts, avant qu'une silhouette aux chaînes ne l'emporte. La morale invite à profiter de la vie." }
    ],
    relations: [
      { id: 'Hecarim', type: 'ennemi', phrase: "Il l'a trahie et tuée aux Îles bénies ; sa vengeance contre lui reste inachevée." },
      { id: 'Viego', type: 'famille', phrase: "Elle était la nièce du roi et son général favori ; c'est en le servant qu'elle a été trahie." }
    ],
    univers: ['Hecarim', 'Thresh', 'Yorick'],
    flous: [
      "Sa biographie dit « le roi » sans le nommer ; on reconnaît {{Viego}} par l'histoire identique de sa biographie.",
      "Les versions divergent sur les Îles bénies : pour Kalista, les maîtres refusèrent d'aider ; pour Viego, il atteignit les eaux en massacrant ses opposants ; pour Hecarim et Thresh, un gardien ou Thresh lui-même ouvrit l'accès aux eaux."
    ]
  },

  Karthus: {
    slug: 'karthus', region: 'shadow-isles', faction: null,
    resume: {
      deb: "Karthus est né dans les quartiers pauvres de Noxus, fasciné par la mort. Il est allé aux Îles obscures pour découvrir ce qu'il y a après la vie. La Brume noire en a fait une liche, qui veut offrir la mort à tous les vivants.",
      adv: "Enfant des taudis noxiens, Karthus entra chez les [[compteurs-kindred|compteurs de Kindred]] et chanta la beauté de la mort. Persuadé que seuls les morts détenaient les réponses, il gagna les [[shadow-isles|Îles obscures]] et s'offrit à la [[brume-noire|Brume noire]]. Il en revint liche, héraut de l'oubli décidé à « libérer » les vivants."
    },
    bio: {
      origines: {
        deb: "Il a grandi dans une grande misère. Il regardait les morts avec fascination. Quand ses sœurs sont tombées malades, il les a veillées jusqu'à leur dernier souffle.",
        adv: "Sa mère mourut en couches ; sa famille vivait dans un hospice infesté de rats. Il guettait les mourants la nuit. En voyant mourir ses trois sœurs, il voulut percer le seuil entre la vie et la mort, et suivit les compteurs de Kindred jusqu'à leur temple."
      },
      evenements: {
        deb: "Il est devenu ramasseur de corps et chanteur funèbre. Puis il a pris l'argent du temple pour aller aux Îles obscures, où la brume l'a changé en mort-vivant.",
        adv: "Fossoyeur, puis collecteur de corps, il devint célèbre pour ses chants funèbres et accompagna les mourants au temple. Il vida les coffres pour gagner [[bilgewater|Bilgewater]], trouva un pêcheur endetté, débarqua sur une île inconnue et chanta sa propre lamentation. La Brume noire ne le détruisit pas : il renaquit liche."
      },
      aujourdhui: {
        deb: "Il a tué le pêcheur pour en faire un esprit. Il lève une armée d'âmes et chante la mort jusque sur le continent.",
        adv: "Le pêcheur fut la première âme qu'il « libéra ». Trouvant les îles apathiques, il veut galvaniser les morts et porter la non-mort aux vivants. Ses chants s'entendent, les nuits froides, jusque dans les cimetières de Valoran."
      }
    },
    nouvelles: [
      { slug: 'karthus-color-story', titre: 'Funérailles en mer', auteur: '', resume: "Sur une mer d'huile, l'équipage d'une capitaine noxienne entend un chant funèbre. Karthus apparaît et lui offre la mort comme un cadeau qu'elle refuse en vain." }
    ],
    relations: [],
    univers: ['Mordekaiser', 'Thresh', 'Yorick', 'Soraka', 'Kindred'],
    flous: [
      "Les « compteurs de Kindred » sont un ordre funéraire noxien ; sa biographie ne dit pas quel lien ils ont avec {{Kindred}} elle-même."
    ]
  },

  Maokai: {
    slug: 'maokai', region: 'shadow-isles', faction: null,
    resume: {
      deb: "Maokai est un esprit de la nature en forme d'arbre géant. Il a fait pousser les forêts des Îles bénies. Quand la catastrophe a tout maudit, l'eau de la vie l'a protégé. Il combat les morts-vivants pour rendre aux îles leur beauté.",
      adv: "Né en même temps que l'archipel, Maokai le couvrit de forêts grâce à une source magique et révéla aux humains les [[eaux-vie|Eaux de la vie]]. Quand un roi ramena sa reine morte, la Ruine corrompit la source. Maokai avait bu assez d'eau pure pour résister ; tordu mais vivant, il combat les spectres des [[shadow-isles|Îles obscures]]."
    },
    bio: {
      origines: {
        deb: "Quand les îles sont sorties de la mer, Maokai est apparu. Il a bu une eau magique sous la terre et a fait pousser des forêts partout. Les humains sont venus et ont respecté la nature.",
        adv: "Errant seul d'île en île, il trouva une source imprégnée de force vitale. Les forêts attirèrent esprits et animaux, puis des humains érudits qui bâtissaient dans les clairières. Il leur confia le plus grand don : la source qui guérissait les blessures mortelles."
      },
      evenements: {
        deb: "Un roi est venu avec le corps de sa femme pour la ramener à la vie. Cela a provoqué une catastrophe. Maokai a bu l'eau pure juste avant qu'elle soit corrompue.",
        adv: "Selon sa biographie, la reine réanimée supplia le roi de la rendre à la mort ; en voulant défaire son acte, il déchaîna la malédiction. Sentant venir le désastre, Maokai se gorgea d'eau de vie et retira ses racines avant la corruption. La brume devint noire ; plantes, esprits et humains devinrent des ombres."
      },
      aujourdhui: {
        deb: "Il est devenu un arbre tordu et furieux. Il libère parfois un bosquet de la brume, mais les morts sont trop nombreux.",
        adv: "Lui qui n'avait jamais tué réduit les spectres en poussière. Premier esprit de la nature des [[iles-benies|Îles bénies]], il refuse de partir et crée des havres temporaires. Si les îles guérissent, il retrouvera sa forme."
      }
    },
    nouvelles: [
      { slug: 'maokai-color-story', titre: 'Nocturnelle', auteur: '', resume: "Racontée par Maokai : une fleur lumineuse, la nocturnelle, éclot un instant sur le sol maudit avant d'être détruite par les spectres. Sa rage contre eux redouble." }
    ],
    relations: [],
    univers: ['Malphite', 'Zyra', 'Yorick'],
    flous: [
      "Le récit de la Ruine diffère selon les biographies : pour Maokai, la reine réanimée supplie le roi de la rendre à la mort ; pour Viego, elle le poignarde avec son épée et la chambre explose."
    ]
  },

  Thresh: {
    slug: 'thresh', region: 'shadow-isles', faction: null,
    resume: {
      deb: "Thresh était le gardien cruel des salles secrètes d'Helia. Il a guidé le roi envahisseur jusqu'à l'eau sacrée. La catastrophe l'a changé en spectre qui enferme les âmes de ses victimes dans sa lanterne.",
      adv: "Gardien aigri des archives secrètes d'[[helia|Helia]], Thresh conduisit avec joie le roi envahisseur jusqu'aux [[eaux-vie|Eaux de la vie]]. La Ruine fit de lui un spectre dont le pouvoir n'a cessé de croître. Il brise lentement ses victimes avant d'emprisonner leur âme dans sa lanterne. Seule Senna lui a échappé, libérée par {{Lucian}}."
    },
    bio: {
      origines: {
        deb: "Il était gardien dans un ordre de savants. Les autres l'évitaient à cause de sa cruauté. On l'avait placé seul dans les souterrains de la ville.",
        adv: "Méthodique et cruel, il gardait les reliques dangereuses sous Helia. Il comprit qu'on l'y avait relégué pour l'écarter ; la solitude le rendit amer et jaloux."
      },
      evenements: {
        deb: "Quand l'armée du roi a envahi les îles, Thresh a été content. Il a montré au roi le chemin de l'eau sacrée. La catastrophe a suivi, et il a aimé devenir un spectre.",
        adv: "Il savoura le massacre et mena les guerriers du roi jusqu'à la catacombe des Eaux de la vie, riant de la mort des gardiens. L'onde de choc fit de la brume blanche un manteau noir. Tandis que les autres hurlaient, il se réjouit d'être libéré de sa mortalité."
      },
      aujourdhui: {
        deb: "Il tourmente les gens jusqu'à ce qu'ils perdent tout espoir, puis prend leur âme. Lucian a réussi à libérer sa femme Senna de sa lanterne.",
        adv: "Il découvrit que la plupart des esprits, même Hecarim ou [[ledros|Ledros]], ne gardaient qu'un fragment d'eux-mêmes, alors que lui grandissait. Il tua Senna, l'une des [[sentinelles-lumiere|Sentinelles de la lumière]] ; des années plus tard, {{Lucian}} brisa sa lanterne et la libéra. Thresh leur laisse cette victoire, sûr que la lutte ne fait que commencer."
      }
    },
    nouvelles: [
      { slug: 'thresh-color-story', titre: 'La collecte des âmes', auteur: '', resume: "Dans la brume, Thresh entre dans une masure, joue avec la peur de son occupant et repart avec une âme de plus." },
      { slug: 'redeemed', titre: 'Rédemption', auteur: '', resume: "Libérée de la lanterne, Senna lutte contre les ténèbres de Thresh restées en elle. Elle découvre qu'elle peut délivrer les âmes, sent que le Roi déchu est derrière les Nuits de l'horreur, et repart avec Lucian." },
      ECHOS,
      OMBRE
    ],
    relations: [
      { id: 'Lucian', type: 'ennemi', phrase: "Il a tué sa femme Senna ; Lucian l'a traqué et a libéré Senna en brisant la lanterne." },
      { id: 'Senna', type: 'ennemi', phrase: "Il l'a tuée et emprisonnée dans sa lanterne ; c'est la seule âme qui lui ait échappé." }
    ],
    univers: ['Hecarim', 'Karthus', 'Lucian', 'Kalista', 'Yorick'],
    flous: [
      "Les biographies ne disent pas de la même façon qui a ouvert au roi l'accès aux Eaux de la vie : Thresh lui-même, « un simple gardien » (Hecarim), ou personne (Kalista)."
    ]
  },

  Vex: {
    slug: 'vex', region: 'shadow-isles', faction: null,
    resume: {
      deb: "Vex est une yordle qui déteste la joie. Elle a suivi la Brume noire jusqu'aux Îles obscures et s'y sent bien. Son ombre est devenue vivante. Elle s'est alliée à Viego, puis l'a abandonné en découvrant qu'il voulait juste retrouver son amour.",
      adv: "Yordle maussade de [[bandle-city|Bandle]], Vex suivit une [[nuit-horreur|Nuit de l'horreur]] jusqu'aux [[shadow-isles|Îles obscures]]. La Brume noire anima son ombre et assombrit sa magie. Elle s'allia à {{Viego}} pour plonger le monde dans le désespoir, puis le lâcha face aux Sentinelles en découvrant qu'il cherchait le bonheur avec Isolde."
    },
    bio: {
      origines: {
        deb: "À Bandle, elle ne se sentait pas à sa place. Elle n'aimait pas les couleurs et la joie. Sa seule amie était son ombre.",
        adv: "Elle n'avait jamais trouvé son « esprit yordle », malgré les efforts de ses parents, et passait son temps à broyer du noir dans sa chambre, à faire des ombres chinoises macabres."
      },
      evenements: {
        deb: "Quand la Brume noire a envahi Bandle, Vex l'a suivie. Sur les îles, son ombre est devenue un fantôme. Elle a rejoint Viego, puis l'a laissé tomber.",
        adv: "Aux îles, son ombre devint fantomatique et sa magie yordle répandit le malheur. {{Viego}} vit qu'elle rendait les gens plus vulnérables à la Brume ; ils s'allièrent. Dégoûtée par son vrai but, ramener sa reine, elle l'abandonna face aux [[sentinelles-lumiere|Sentinelles de la lumière]] ; il fut vaincu dans les ruines de Camavor."
      },
      aujourdhui: {
        deb: "Elle est rentrée voir ses parents pour les choquer. Ils lui ont dit qu'ils l'aimaient quand même. Agacée, elle est repartie bouder sur les îles.",
        adv: "Espérant leur désapprobation, elle revint chez ses parents ; ils l'acceptèrent telle qu'elle était. Exaspérée, elle retourna se morfondre aux Îles obscures."
      }
    },
    nouvelles: [
      { slug: 'vex-color-story', titre: 'Le triste sens de la vie', auteur: '', resume: "Son oncle Milty vient sur les Îles obscures pour la ramener à Bandle et lui rendre son « esprit yordle ». Vex finit par le faire fondre en larmes ; ravie, elle prépare la suite avec ses amis spectraux." }
    ],
    relations: [
      { id: 'Viego', type: 'allie', phrase: "Alliée un temps pour répandre la Brume noire, elle l'a abandonné en découvrant qu'il voulait retrouver Isolde." }
    ],
    univers: ['Lucian', 'Senna', 'Thresh', 'Viego'],
    flous: []
  },

  Viego: {
    slug: 'viego', region: 'shadow-isles', faction: null,
    resume: {
      deb: "Viego était un jeune roi qui aimait follement sa femme, Isolde. Elle est morte empoisonnée. Pour la ramener, il a envahi les Îles bénies et provoqué la catastrophe qui les a maudites. Mille ans plus tard, il est revenu et répand la Brume noire pour la retrouver.",
      adv: "Cadet devenu roi de [[camavor|Camavor]] par accident, Viego épousa la couturière [[isolde|Isolde]]. Une lame empoisonnée destinée au roi la tua ; fou de douleur, il envahit les [[iles-benies|Îles bénies]] et plongea son corps dans l'eau sacrée. Isolde revint en spectre et le poignarda : la magie explosa, c'était la Ruine. Relevé mille ans plus tard, il étend la [[brume-noire|Brume noire]] pour la retrouver."
    },
    bio: {
      origines: {
        deb: "Il était le deuxième fils du roi et ne pensait qu'à s'amuser. Son frère est mort et il est devenu roi. Il est tombé amoureux d'une pauvre couturière, Isolde, et l'a épousée.",
        adv: "Égoïste et peu fait pour régner, il hérita du trône à la mort inattendue de son frère. Son amour pour Isolde l'absorba entièrement ; ses alliés complotèrent, ses ennemis frappèrent. La lame d'un assassin manqua le roi et écorcha la reine."
      },
      evenements: {
        deb: "Il a tout dépensé pour la sauver, en vain. Il a envahi des îles pacifiques et a plongé son corps dans une eau magique. Elle est revenue en spectre furieux et l'a tué. Une explosion a maudit les îles.",
        adv: "Après la mort d'Isolde, il sacrifia les trésors du royaume et s'isola avec son corps. Apprenant le secret des Îles bénies, il les envahit, massacra quiconque résistait et plongea la reine dans les eaux. Revenue en spectre enragé, elle lui planta son épée enchantée dans le cœur ; les deux magies se heurtèrent et la chambre explosa, piégeant tous les habitants dans la non-mort."
      },
      aujourdhui: {
        deb: "Il ne se souvient pas de sa mort. Mille ans plus tard, il s'est relevé. La Brume noire sort de son cœur brisé, et il parcourt le monde pour retrouver Isolde.",
        adv: "Il ne se souvient pas de l'explosion. Mille ans après, il se releva ; la Brume noire se déverse depuis son cœur, et ceux qu'elle tue se relèvent pour le servir. Selon la biographie de {{Vex}}, il a déjà été vaincu par les [[sentinelles-lumiere|Sentinelles de la lumière]] dans les ruines de Camavor."
      }
    },
    nouvelles: [
      { slug: 'viego-color-story', titre: 'Elle', auteur: '', resume: "Viego ne parvient plus à se rappeler exactement le visage d'Isolde. Il ravage une ville, parle à une boîte à musique et promet de la retrouver." },
      TERRE
    ],
    relations: [
      { id: 'Gwen', type: 'ennemi', phrase: "La poupée de la couturière morte à cause de lui ; elle traque sa Brume noire." },
      { id: 'Vex', type: 'allie', phrase: "Alliée un temps, elle l'a abandonné face aux Sentinelles." },
      { id: 'Kalista', type: 'famille', phrase: "Sa nièce et son général favori, qu'il accusa de trahison avant d'être trahie à son tour." },
      { id: 'Hecarim', type: 'allie', phrase: "Le chef de son Ordre de fer, qui exécuta ses ordres impitoyables." },
      { id: 'Yorick', type: 'ennemi', phrase: "Yorick veut retrouver le « Roi déchu » pour défaire la malédiction des îles." },
      { id: 'Senna', type: 'ennemi', phrase: "La Sentinelle de la lumière qui s'est donné pour mission de l'arrêter, selon sa biographie." }
    ],
    univers: ['Hecarim', 'Kalista', 'Senna', 'Thresh', 'Vladimir', 'Yorick'],
    flous: [
      "Sa biographie ne nomme pas son royaume ; c'est celle de Gwen (et d'autres textes, comme celle de Nilah) qui parle de Camavor.",
      "La mort d'Isolde et la Ruine sont racontées de plusieurs façons : selon Maokai, la reine supplie d'être rendue à la mort ; selon Viego, elle le poignarde. Les biographies d'Hecarim, Kalista et Thresh décrivent l'arrivée aux îles avec des différences.",
      "Sa biographie dit qu'il « se relève » et répand la Brume ; celle de Vex raconte sa défaite face aux Sentinelles. Sa situation actuelle exacte n'est pas précisée."
    ]
  },

  Yorick: {
    slug: 'yorick', region: 'shadow-isles', faction: 'freres-crepuscule',
    resume: {
      deb: "Yorick voyait les morts depuis l'enfance et les guidait vers l'au-delà. Moine sur les Îles bénies, il a survécu à la catastrophe grâce à une fiole d'eau sacrée. Il commande les morts pour tenter de libérer les îles de la malédiction.",
      adv: "Enfant d'un village de pêcheurs des [[iles-benies|Îles bénies]], Yorick escortait les âmes perdues. Les [[freres-crepuscule|Frères du Crépuscule]] le recrutèrent mais le rejetèrent. Quand la Brume noire frappa, la fiole de Larmes de Vie à son cou le protégea. Dernier survivant de l'ordre, il découvre qu'il peut commander les morts et veut s'en servir pour briser la malédiction."
    },
    bio: {
      origines: {
        deb: "Enfant, il voyait et entendait les fantômes. Il les aidait à trouver leur chemin. Les villageois le prenaient pour un garçon bizarre.",
        adv: "D'abord terrifié, il comprit que les âmes étaient simplement perdues et devint leur guide. Pour les morts c'était un sauveur, pour les vivants un paria. Des moines, attirés par la rumeur, l'emmenèrent au monastère."
      },
      evenements: {
        deb: "Il est devenu moine, mais les autres le jalousaient. Un jour, un nuage noir a tout englouti. Ses frères ont arraché leurs fioles et sont morts. Yorick a gardé la sienne et a survécu.",
        adv: "Chaque frère portait une pelle (les rites funéraires) et une fiole d'eau de la source sacrée (le soin des vivants). Les moines lui en voulaient de voir sans effort ce qu'ils cherchaient par la foi. Quand la [[brume-noire|Brume noire]] déferla, des voix poussèrent les moines à arracher leurs fioles ; leurs âmes furent arrachées. Yorick résista et perdit connaissance."
      },
      aujourdhui: {
        deb: "Seul vivant, il a compris qu'un roi avait causé la catastrophe. En parlant aux esprits, il a vu que les morts lui obéissaient. Il veut utiliser ce pouvoir pour libérer les îles.",
        adv: "La Brume évite la fiole qui le garde en vie. Il comprit qu'un roi, voulant ressusciter sa reine, avait maudit les îles, et voulut trouver ce « Roi déchu ». Les cadavres répondant à sa voix, il décida de se servir de la malédiction pour y mettre fin."
      }
    },
    nouvelles: [
      { slug: 'yorick-color-story', titre: 'Derniers sacrements', auteur: '', resume: "Yorick découvre un naufragé mourant au milieu des âmes. Après sa mort, il envoie son corps dans la Brume, au centre de l'île, en espérant qu'il en rapporte une réponse." }
    ],
    relations: [
      { id: 'Viego', type: 'ennemi', phrase: "Le « Roi déchu » qui a maudit sa terre natale ; il veut le trouver pour défaire la malédiction." }
    ],
    univers: ['Hecarim', 'Kalista', 'Thresh', 'Karthus', 'Maokai', 'Kindred'],
    flous: []
  }
};
