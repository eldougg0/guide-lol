// Lore des champions d'Ionia (1/2 : d'Ahri à Lillia), rédigé avec nos propres mots à partir des
// biographies officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const JOURNAL = { slug: 'vastaya-field-journal', titre: "Journal d'exploration en territoire vastaya, par Eduard Santangelo", auteur: '', resume: "Le carnet, souvent comique, d'un écrivain de Piltover parti observer les [[vastayas]] du nord d'Ionia. Il accumule théories douteuses et maladresses, jusqu'à finir prisonnier et réclamer une rançon à son éditeur… qui lui répond par quelques pièces et un biscuit rassis." };
const ARC_KUNAI = { slug: 'bow-and-kunai', titre: "L'arc et le kunai", auteur: '', resume: "Une longue nouvelle sur le [[ordre-kinkou|Kinkou]] reconstruit : Akali, Mayym et une jeune archère, Faey, entre entraînement, mission et liens de famille. Elle se termine sur Akali qui regarde sa mère consoler son élève, un souvenir qu'elle n'a pas elle-même." };
const CANNE = { slug: 'jhin-color-story', titre: "L'homme à la canne d'acier", auteur: '', resume: "Du point de vue de Jhin : il prépare un meurtre comme une œuvre en quatre temps, puis sème des indices pour attirer Shen et Zed, ensemble, jusqu'au Festival du Lotus du [[col-jyom|col de Jyom]]." };

export default {
  Ahri: {
    slug: 'ahri', region: 'ionia', faction: null,
    resume: {
      deb: "Ahri est une Vastaya renarde à neuf queues. Elle se nourrit des souvenirs et de l'énergie vitale des humains. Après avoir tué sans le vouloir l'homme qu'elle aimait, elle cherche à comprendre d'où elle vient.",
      adv: "[[vastayas|Vastaya]] élevée par des renards des glaces dans le nord de [[shon-xan|Shon-Xan]], Ahri peut charmer les mortels et absorber leur essence, avec leurs souvenirs. Longtemps prédatrice, elle a perdu le seul être qui l'aimait en le vidant de sa vie. Son voyage hors d'Ionia lui a révélé ses ancêtres, les [[vesani|Vesani]], dont elle veut prolonger l'héritage."
    },
    bio: {
      origines: {
        deb: "Ahri ne connaît pas sa famille. Elle a grandi avec des renards sauvages dans le nord d'Ionia, avec pour seul souvenir deux pierres précieuses.",
        adv: "L'histoire de sa tribu était perdue ; elle n'avait que deux gemmes jumelles. Elle a grandi dans une meute de renards des glaces, a appris seule à utiliser sa magie et a découvert qu'elle pouvait goûter l'essence d'un mourant et en voir les souvenirs."
      },
      evenements: {
        deb: "En vivant parmi les humains, elle a pris goût à leur énergie et à leurs souvenirs. Un artiste l'a aimée telle qu'elle était, mais elle a perdu le contrôle et l'a tué.",
        adv: "Attirée par le monde des mortels, elle les charmait pour siphonner leur essence et se voyait peu à peu comme un monstre. Un artiste, qui l'avait surprise en train de se nourrir, lui offrit sa vie en échange de son cœur ; un jour, elle perdit le contrôle et le vida entièrement. Désespérée, elle partit chercher ses origines pour maîtriser son pouvoir."
      },
      aujourdhui: {
        deb: "Ahri a découvert que ses ancêtres étaient les Vesani, une tribu vastaya disparue. Elle veut faire le bien à leur image.",
        adv: "Son voyage l'a menée à travers [[valoran|Runeterra]] jusqu'aux [[vesani|Vesani]], tribu vastaya inventive presque anéantie. Elle cherche d'autres vestiges de ce peuple et espère se construire ses propres souvenirs plutôt que de vivre de ceux des autres."
      }
    },
    nouvelles: [
      JOURNAL,
      { slug: 'ahri-color', titre: 'Un échange équitable', auteur: '', resume: "Sur un marché, Ahri consulte une diseuse de bonne aventure. L'échange tourne à l'affrontement de magies ; Ahri en ressort avec un nom, Ymelo, et laisse la femme vivante, délestée de quelques souvenirs." },
      { slug: 'ahri-garden-forgetting', titre: "Le jardin de l'oubli", auteur: '', resume: "Ahri ose entrer dans le bosquet sacré des légendes, le [[jardin-oubli|Jardin de l'oubli]]. Sa beauté cache un piège : elle s'en arrache blessée, et une sorcière lui annonce qu'une part d'elle y restera." }
    ],
    relations: [],
    univers: ['Yasuo', 'Lillia', 'MonkeyKing'],
    flous: [
      "La biographie ne dit pas qui a gravé les deux gemmes d'Ahri ni comment elles lui sont parvenues."
    ]
  },

  Akali: {
    slug: 'akali', region: 'ionia', faction: null,
    resume: {
      deb: "Akali est une assassin ionienne. Elle a grandi dans l'ordre Kinkou, qui protège l'équilibre d'Ionia, mais l'a quitté parce qu'elle le trouvait trop passif face aux ennemis.",
      adv: "Fille de [[mayym|Mayym]], le Poing des ombres de l'[[ordre-kinkou|ordre Kinkou]], formée par {{Kennen}} puis par {{Shen}}, Akali a hérité du titre de sa mère. Révoltée de voir Ionia souffrir pendant que l'ordre méditait, elle l'a quitté devant tous ses membres pour devenir une assassin indépendante."
    },
    bio: {
      origines: {
        deb: "Akali est née dans l'ordre Kinkou. Sa mère était une grande guerrière de l'ordre, et Kennen lui a appris à lancer des shurikens.",
        adv: "Fille de Mayym et de son compagnon Tahno, elle a grandi parmi les acolytes du Grand Maître [[kusho|Kusho]]. Kennen lui a enseigné la vitesse et l'agilité. Quand {{Zed}} a pris le temple par la force, elle a fui dans les montagnes avec sa mère, Shen et Kennen ; son père n'était pas avec eux."
      },
      evenements: {
        deb: "Elle s'est entraînée avec Shen et est devenue Poing des ombres. Mais elle trouvait que l'ordre n'agissait pas assez contre les ennemis d'Ionia.",
        adv: "À quatorze ans, elle a commencé l'entraînement officiel, maîtrisant le kama et le kunai, et a succédé à sa mère. Malgré l'alliance temporaire entre le Kinkou et l'[[ordre-ombre|Ordre de l'ombre]] pendant l'invasion, Ionia continuait de souffrir, et Shen n'utilisait la « Taille de l'arbre » qu'à contrecœur."
      },
      aujourdhui: {
        deb: "Akali a quitté l'ordre pour agir seule. Shen l'a laissée partir, en espérant qu'elle reviendra un jour.",
        adv: "Après une dispute avec Shen, elle a déclaré devant l'ordre que le Kinkou était impuissant et qu'elle défendrait Ionia à sa manière, en assassin. Shen l'a laissée partir, convaincu que c'était une voie qu'elle devait suivre seule."
      }
    },
    nouvelles: [
      { slug: 'akali-color-story', titre: "L'adieu à Weh'le", auteur: '', resume: "Racontée par Akali : un tatoueur vastaya, Bo'lii, termine son tatouage, puis elle s'infiltre chez un conseiller corrompu pour l'éliminer avec ses gardes." },
      ARC_KUNAI
    ],
    relations: [
      { id: 'Shen', type: 'mentor', phrase: "Il l'a formée à la furtivité, puis a dû la laisser partir quand elle a rejeté son enseignement." },
      { id: 'Kennen', type: 'mentor', phrase: "Il lui a appris les shurikens depuis l'enfance et a fait d'elle l'héritière de sa mère, sans pouvoir la retenir." },
      { id: 'Zed', type: 'ennemi', phrase: "Son coup d'État a chassé Akali et sa famille du temple Kinkou." }
    ],
    univers: ['Kennen', 'Shen', 'Zed', 'Jhin'],
    flous: [
      "La biographie dit seulement que son père, Tahno, « n'était pas avec eux » lors de la fuite ; elle ne dit pas ce qu'il est devenu."
    ]
  },

  Hwei: {
    slug: 'hwei', region: 'ionia', faction: null,
    resume: {
      deb: "Hwei est un peintre mage. Ses tableaux magiques agissent sur les émotions. Jhin a brûlé son temple et tué ses maîtres, et Hwei parcourt désormais Ionia, partagé entre lumière et ténèbres.",
      adv: "Héritier du temple de [[koyehn|Koyehn]], conservatoire d'arts du nord-ouest d'Ionia, Hwei maîtrise une peinture magique capable de submerger les émotions. Après le passage de {{Jhin}}, qui a tué quatre maîtres et incendié le temple, il a quitté son île : il inflige ses visions aux êtres les plus noirs d'Ionia et apaise leurs victimes, sans savoir laquelle de ses couleurs l'emportera."
    },
    bio: {
      origines: {
        deb: "Hwei devait hériter d'un temple d'artistes. Enfant, il a perdu le contrôle de sa magie et a failli noyer ses maîtres dans une mer peinte.",
        adv: "Né Lukai Hwei, il peignait des visions surréalistes ; ses yeux changent même de couleur selon son humeur. Lors d'une démonstration, sa mer peinte l'a submergé et a failli emporter ses maîtres. Héritier, il ne fut pas exilé comme d'autres, mais il continua à explorer ses limites en secret, la nuit."
      },
      evenements: {
        deb: "Adulte, il a accueilli un artiste, Khada Jhin. La veille de son départ, Jhin l'a poussé à peindre sans retenue. Le lendemain, quatre maîtres étaient morts et le temple brûlait.",
        adv: "Il guida Jhin tout un été et, la dernière nuit, céda à son défi en libérant ses visions interdites. À l'aube : quatre peintures détruites, quatre maîtres tués (ceux qu'il avait failli noyer enfant) et le temple en flammes. Seul survivant, il trouva sous les décombres un piège en forme de lotus et comprit qui était le coupable."
      },
      aujourdhui: {
        deb: "Hwei a quitté son île. Il affronte des criminels avec ses visions et aide aussi les victimes à trouver la paix.",
        adv: "Avec sa palette et son pinceau, il traque les êtres les plus sombres d'Ionia pour comprendre sa propre douleur, tout en créant des moments de calme avec les victimes. Sa question reste : pourquoi Jhin a-t-il fait cela ?"
      }
    },
    nouvelles: [
      { slug: 'paintings-framed-in-half-light', titre: 'Peintures en clair-obscur', auteur: '', resume: "Une nuit de visions : Hwei peint ses souvenirs (le temple en feu, Jhin, sa propre culpabilité), puis la forêt redevient une simple forêt, et il rêve déjà de sa prochaine œuvre." }
    ],
    relations: [
      { id: 'Jhin', type: 'ennemi', phrase: "L'invité qui a assassiné ses maîtres et brûlé le temple de Koyehn en signant son crime d'un lotus." }
    ],
    univers: ['Jhin', 'Shen', 'Zed'],
    flous: [
      "La biographie ne dit pas si Hwei a retrouvé Jhin, ni ce que Jhin voulait obtenir de lui."
    ]
  },

  Irelia: {
    slug: 'irelia', region: 'ionia', faction: 'resistance-ionienne',
    resume: {
      deb: "Irelia est une danseuse devenue héroïne de guerre. Pendant l'invasion noxienne, elle a appris à faire voler des lames par la danse et a mené la Résistance d'Ionia jusqu'à la victoire.",
      adv: "Les Noxiens ont tué la famille de Xan Irelia et brisé son blason ; elle a fait voler les éclats par la danse. Héroïne du [[placidium|Placidium]], où elle a blessé {{Swain}}, elle a pris malgré elle la tête de la [[resistance-ionienne|Résistance]] et vaincu l'amiral [[duqal|Duqal]]. Aujourd'hui, beaucoup attendent d'elle qu'elle guide Ionia, ce qu'elle refuse."
    },
    bio: {
      origines: {
        deb: "Irelia aimait danser. Quand les Noxiens ont occupé son village, ils ont tué son père et ses frères.",
        adv: "Élevée dans les danses de la soie par sa grand-mère, elle étudiait au Placidium de [[navori|Navori]]. De retour chez elle, elle trouva l'amiral Duqal installé dans la maison familiale ; son père Lito et ses frères, qui avaient protesté, avaient été tués."
      },
      evenements: {
        deb: "Elle a fait voler les morceaux du blason familial et a fui. Elle a rejoint la Résistance et, à quatorze ans, a vaincu les soldats du général Swain au Placidium.",
        adv: "Quand Duqal fit briser le blason des Xan, elle fit voler ses fragments et tua deux soldats avant de s'enfuir. Elle rejoignit la Résistance de Navori. À quatorze ans, au Placidium tenu par Jericho Swain, elle déchaîna la danse des lames, libéra les otages et toucha le général : ce fut le tournant de la guerre. Trois ans plus tard, elle acculait Duqal à la [[baie-dalu|baie de Dalu]]."
      },
      aujourdhui: {
        deb: "La guerre est finie, mais Ionia est divisée. Beaucoup veulent qu'Irelia les dirige ; elle, voudrait juste danser.",
        adv: "Les factions ioniennes s'affrontent presque aussi durement qu'elles ont combattu Noxus, et beaucoup se tournent vers Irelia. Elle refuse ce pouvoir sur les esprits ; au fond, elle ne veut que danser."
      }
    },
    nouvelles: [
      { slug: 'irelia-color-story', titre: 'Un nom souillé', auteur: '', resume: "Un disciple de la [[fraternite-navori|Fraternité]], qui se réclamait d'elle, tente de la tuer. Troublée, Irelia trouve un peu de paix auprès d'une vieille femme qui lui parle du temps qui change les gens." }
    ],
    relations: [
      { id: 'Swain', type: 'ennemi', phrase: "Le général noxien qu'elle a frappé au Placidium, tournant de la guerre." }
    ],
    univers: ['Karma', 'Swain'],
    flous: [
      "La biographie ne dit pas si Irelia a tué Duqal à la baie de Dalu : elle parle seulement de la vengeance qu'elle a « pu exercer »."
    ]
  },

  Ivern: {
    slug: 'ivern', region: 'ionia', faction: null,
    resume: {
      deb: "Ivern est un homme-arbre bienveillant. Il était autrefois un guerrier cruel venu du nord. En abattant un arbre sacré d'Ionia, il a été transformé et protège désormais la nature.",
      adv: "Guerrier de l'antique [[vorrijaard|Vorrijaard]], ennemi des [[trois-soeurs|Trois Sœurs]], Ivern « le Cruel » traversa la mer pour s'emparer de la magie d'Ionia. En abattant le [[dieu-saule|Dieu-Saule]] d'[[omikayalan|Omikayalan]], il fut changé en ce qu'il reste de l'arbre. Devenu Roncepied, l'Aîné de la forêt, il veut aider l'humanité à mûrir."
    },
    bio: {
      origines: {
        deb: "Il y a très longtemps, Ivern dirigeait un clan guerrier dans le nord, le futur Freljord. Il a traversé la mer pour trouver une magie assez puissante pour vaincre ses ennemis.",
        adv: "Son clan vénérait les plus belliqueux des anciens dieux et refusait de se soumettre aux Trois Sœurs. Pour vaincre leurs [[sublimes|Sublimés]], Ivern partit vers l'est, vers la terre d'où jaillirait la magie du monde. Sa flotte ne revint jamais et devint un mythe."
      },
      evenements: {
        deb: "Arrivé en Ionia, il a attaqué des villages puis un bosquet sacré. Il a abattu l'arbre géant au centre, et sa magie l'a changé en être végétal.",
        adv: "Après avoir ravagé des villages côtiers, il affronta les gardiens chimériques d'Omikayalan, le « Cœur du Monde », et abattit le Dieu-Saule à la hache. L'énergie libérée le métamorphosa. Voyant la vie renaître de la mort tout autour, il fut pris de remords et implora pardon."
      },
      aujourdhui: {
        deb: "Ivern voyage, parle aux plantes et aux animaux, et aide ceux qu'il croise. Son amie est une golem de pierre, Marguerite.",
        adv: "Il communie avec les racines et les rivières, se lie d'amitié avec toutes sortes de créatures et a redonné un cœur à une golem blessée, Marguerite. Déçu par la cruauté des mortels, il vit à l'écart mais s'est donné pour mission de les aider à observer, écouter et mûrir. Il cultive aussi les descendants d'Omikayalan, dont l'Arbre des rêves de {{Lillia}}."
      }
    },
    nouvelles: [
      { slug: 'ivern-color-story', titre: 'Le don du venin', auteur: '', resume: "Après un siècle passé immobile à rendre service aux bêtes et aux plantes, Ivern aide une jeune chasseuse, Risbell, à honorer un shagyak abattu." }
    ],
    relations: [
      { id: 'Lillia', type: 'allie', phrase: "Il a cultivé l'Arbre des rêves, issu d'une graine du Dieu-Saule, dont Lillia est née." }
    ],
    univers: ['Lillia'],
    flous: [
      "La biographie ne donne pas d'époque précise ; elle situe Ivern dans « les derniers jours » du Vorrijaard antique, à l'époque des Trois Sœurs."
    ]
  },

  Jhin: {
    slug: 'jhin', region: 'ionia', faction: null,
    resume: {
      deb: "Jhin est un tueur en série qui se prend pour un artiste. On l'appelait le « Démon doré ». Il a été capturé puis libéré après la guerre, et tue de nouveau.",
      adv: "Machiniste de théâtre à [[zhyun|Zhyun]], Khada Jhin fut longtemps pris pour un démon, le « Démon doré ». Capturé par [[kusho|Kusho]], {{Shen}} et {{Zed}}, il fut enfermé à [[tuula|Tuula]], puis libéré peu après la guerre, sans doute par un puissant protecteur. Armé par la forge de [[kashuri|Kashuri]], il met en scène ses meurtres en Ionia et jusqu'à Piltover et Zaun."
    },
    bio: {
      origines: {
        deb: "Pendant des années, un tueur mystérieux a massacré des voyageurs dans le sud d'Ionia. On croyait que c'était un démon.",
        adv: "Dans Zhyun et jusqu'aux confins de Shon-Xan et Galrin, des centaines de voyageurs furent tués. Milices, chasseurs de démons et maîtres [[wuju|Wuju]] échouèrent. Le Conseil de Zhyun appela l'[[ordre-kinkou|ordre Kinkou]]."
      },
      evenements: {
        deb: "Le chef du Kinkou, avec Shen et Zed, l'a traqué pendant quatre ans. Ils ont découvert que le « démon » était un humain, Khada Jhin, et l'ont mis en prison au lieu de le tuer.",
        adv: "Après quatre ans d'enquête, Kusho comprit qu'ils traquaient un humain. Au festival de la [[fleur-spirituelle|Fleur spirituelle]], dans le [[col-jyom|col de Jyom]], Shen et Zed le piégèrent. Zed voulut le tuer ; Kusho l'en empêcha et le fit enfermer à la prison monastique de Tuula. Les moines y découvrirent un élève doué, sans jamais le guérir."
      },
      aujourdhui: {
        deb: "Il a été libéré après la guerre. Quelqu'un de puissant lui fournit des armes et de l'argent, et il continue ses « représentations » sanglantes.",
        adv: "Libéré peu après la guerre, probablement pour servir un radical, il dispose d'armes de Kashuri et de fonds illimités. Il a récemment attaqué l'[[ordre-yanlei|Ordre Yánléi]] de Zed, et ses meurtres se multiplient en Ionia comme à Piltover et Zaun."
      }
    },
    nouvelles: [CANNE],
    relations: [
      { id: 'Shen', type: 'ennemi', phrase: "L'un de ceux qui l'ont capturé ; Jhin cherche à le réunir avec Zed autour de son « chef-d'œuvre »." },
      { id: 'Zed', type: 'ennemi', phrase: "Zed voulait le tuer lors de sa capture ; Jhin a depuis attaqué son Ordre Yánléi." },
      { id: 'Hwei', type: 'ennemi', phrase: "Il a passé un été avec Hwei avant de tuer ses maîtres et de brûler le temple de Koyehn." }
    ],
    univers: ['Shen', 'Zed', 'Akali', 'Hwei'],
    flous: [
      "On ignore qui a libéré Jhin et qui le finance : la biographie parle seulement d'un « radical » de l'après-guerre.",
      "La biographie mentionne un « Ordre Yánléi » de Zed sans expliquer son lien avec l'Ordre de l'ombre."
    ]
  },

  Karma: {
    slug: 'karma', region: 'ionia', faction: 'autel-eternel',
    resume: {
      deb: "Karma est une âme ancienne qui renaît de génération en génération pour guider Ionia. Sa dernière incarnation, Darha, a choisi de combattre pendant l'invasion noxienne.",
      adv: "Incarnation de l'[[esprit-ionia|Esprit d'Ionia]], Karma revit à travers des milliers d'existences. Sous les traits de Darha, elle a rompu avec la non-violence de ses vies passées en détruisant un navire de guerre noxien. Depuis l'[[autel-eternel|Autel éternel]], elle prêche la paix quand c'est possible, l'action quand c'est nécessaire."
    },
    bio: {
      origines: {
        deb: "Darha était une fille de douze ans de Shon-Xan. Elle avait des visions étranges : c'étaient les souvenirs de ses vies passées. Des moines l'ont reconnue comme Karma.",
        adv: "Après la mort du précédent Karma, un vieil homme, les moines de l'Autel éternel cherchèrent sa nouvelle incarnation. Darha, têtue et indépendante, croyait devenir folle ; quand elle leur dit avoir déjà entendu leurs voix, ils la reconnurent."
      },
      evenements: {
        deb: "Pendant l'invasion, Karma a désobéi à la tradition. Elle a détruit un navire de guerre noxien avec tout son équipage.",
        adv: "Karma avait toujours enseigné que chaque mal porte ses conséquences et qu'il ne faut pas répondre. Darha n'adhéra jamais tout à fait à ce principe. Face aux morts de l'invasion, malgré les voix du passé, elle anéantit un navire noxien et son équipage. Les moines y virent une faute ; elle répondit que l'Esprit d'Ionia, dans son cœur, se défendait."
      },
      aujourdhui: {
        deb: "Karma essaie de guider les Ioniens vers la paix, mais accepte de se battre quand il le faut.",
        adv: "Beaucoup d'Ioniens répondent encore à la violence par la violence, même entre voisins. Karma guide ceux qui le veulent : la paix quand c'est possible, l'action quand c'est nécessaire. Selon la biographie d'{{Irelia}}, ses disciples se sont retirés à l'Autel éternel pour ne pas cautionner davantage de violence."
      }
    },
    nouvelles: [
      { slug: 'karma-color-story', titre: "Ne m'oublie pas", auteur: '', resume: "Une vieille femme, Watai, revient à l'Autel éternel pour parler de Jakgri, l'homme qu'elle a aimé : Karma, qui porte aussi son âme, l'aide à lui dire adieu." }
    ],
    relations: [],
    univers: ['Irelia', 'LeeSin'],
    flous: [
      "Les biographies de Karma et d'Irelia ne racontent pas tout à fait la même suite : celle d'Irelia dit que ses disciples se sont retirés à l'Autel éternel, celle de Karma qu'ils l'ont suppliée de ne plus faire de mal."
    ]
  },

  Kayn: {
    slug: 'kayn', region: 'ionia', faction: 'ordre-ombre',
    resume: {
      deb: "Kayn est un ancien enfant soldat noxien recueilli par Zed. Il porte Rhaast, une faux vivante darkin, qui essaie de le contrôler.",
      adv: "Enrôlé de force par Noxus, Shieda Kayn survécut seul au massacre de l'[[epool|Epool]] et fut recueilli par {{Zed}} dans l'[[ordre-ombre|Ordre de l'ombre]]. Chargé de détruire une arme [[darkin]], il la prit en main : la faux [[rhaast|Rhaast]]. Homme et arme luttent pour le contrôle, et Kayn se voit déjà successeur de Zed."
    },
    bio: {
      origines: {
        deb: "Enfant, Kayn a été forcé de combattre pour Noxus en Ionia. Seul survivant de sa troupe, il a été recueilli par Zed, le chef de l'Ordre de l'ombre.",
        adv: "Après la défaite du Placidium, des chefs de guerre de [[darkwill|Darkwill]] envoyèrent des enfants en première ligne, misant sur la compassion ionienne. À l'embouchure de l'Epool, dans la province de [[bahrl|Bahrl]], Kayn prit une faux de paysan et tint bon. Deux jours plus tard, Zed le trouva dans la boue, moins de onze ans, encore prêt à se battre."
      },
      evenements: {
        deb: "Kayn est devenu le meilleur élève de l'ordre. Envoyé détruire une arme maudite, il l'a gardée pour lui.",
        adv: "Il maîtrisa toutes les armes et préférait frapper depuis les ombres, sans armure. Son orgueil grandit. Pour l'épreuve ultime, il devait trouver une arme darkin exhumée à [[noxus]] et l'empêcher de servir contre Ionia ; au lieu de la détruire, il s'en empara."
      },
      aujourdhui: {
        deb: "Rhaast veut prendre le contrôle de Kayn, mais Kayn résiste. Il est revenu en Ionia, sûr de devenir le prochain maître de l'ordre.",
        adv: "Rhaast attendait un hôte parfait pour rejoindre ses frères Darkin ; Kayn refuse de se laisser dominer. Revenu en Ionia, il est convaincu que Zed fera de lui le nouveau maître de l'Ordre de l'ombre."
      }
    },
    nouvelles: [
      { slug: 'kayn-color-story', titre: 'La lame venue du fond des âges', auteur: '', resume: "Sous une [[noxtoraa]] entourée de soldats morts, Kayn trouve la faux darkin. Elle lui parle ; il la saisit et menace son compagnon d'ordre, Nakuri." },
      { slug: 'the-lure', titre: "L'appât", auteur: '', resume: "Une longue nouvelle où Kayn, installé à bord d'un navire avec un vieux mektactique nommé Keelo, dialogue avec Rhaast. Le récit se termine par l'attaque du mektactique, que Kayn tranche en deux." }
    ],
    relations: [
      { id: 'Zed', type: 'mentor', phrase: "Zed l'a sauvé et formé ; Kayn rêve de le surpasser et de lui succéder." }
    ],
    univers: ['Aatrox', 'Varus', 'Zed', 'Darius'],
    flous: [
      "La biographie ne dit pas qui a confié à Kayn la mission de trouver l'arme darkin, ni pourquoi on l'a choisi.",
      "La nouvelle « L'appât » met Kayn dans un cadre très différent (navire, mektactique) que la biographie n'explique pas ; nous la résumons sans la rattacher à la chronologie."
    ]
  },

  Kennen: {
    slug: 'kennen', region: 'ionia', faction: 'ordre-kinkou',
    resume: {
      deb: "Kennen est un yordle très rapide, membre de l'ordre Kinkou. Il est le « Cœur de la tempête » : il aide les chefs de l'ordre à prendre leurs décisions et punit ceux qui les contestent.",
      adv: "[[yordles|Yordle]] venu de Bandle il y a des millénaires, Kennen s'est attaché à Ionia et à son idéal d'équilibre. Il est devenu le premier Cœur de la tempête, arbitre entre l'Œil du crépuscule et le Poing des ombres de l'[[ordre-kinkou|ordre Kinkou]]. Après le coup de {{Zed}}, il a guidé l'ordre et formé {{Akali}}."
    },
    bio: {
      origines: {
        deb: "Kennen vient de Bandle, la ville des yordles. Il est arrivé en Ionia il y a très longtemps et a voulu protéger son équilibre.",
        adv: "Trouvant Bandle trop tumultueux, il quitta le royaume spirituel en quête d'harmonie et fut attiré par Ionia, où les yordles sont respectés. Il y vit des guerres anciennes et étudia les mortels pendant des générations. Il combattit seul des esprits malfaisants avant de comprendre qu'il fallait traiter la cause : le déséquilibre."
      },
      evenements: {
        deb: "Il a rejoint le Kinkou et est devenu le troisième chef de l'ordre. Il explique les décisions de l'ordre aux gens et punit ceux qui les refusent.",
        adv: "Il devint le premier Cœur de la tempête, pour éviter que le Poing impétueux ne domine l'Œil contemplatif. Il retire son masque pour annoncer les jugements, mais il est aussi chargé de la « Poursuite du soleil » contre ceux qui les contestent. Pendant l'invasion, il refusa de rejoindre la Résistance ; après le coup de Zed, il guida l'ordre et poussa [[mayym|Mayym]] à désigner Akali comme héritière."
      },
      aujourdhui: {
        deb: "Il n'a pas pu empêcher Akali de partir. Il continue de défendre l'ordre aux côtés de Shen.",
        adv: "Il n'a pas trouvé les mots pour retenir Akali. Dans une Ionia de plus en plus violente, il défend l'ordre fracturé et combat avec {{Shen}} pour l'équilibre des Terres premières."
      }
    },
    nouvelles: [ARC_KUNAI],
    relations: [
      { id: 'Akali', type: 'mentor', phrase: "Il l'a entraînée depuis l'enfance et a fait d'elle l'héritière de sa mère, mais n'a pas su la retenir." },
      { id: 'Shen', type: 'allie', phrase: "Il a guidé l'ordre quand l'autorité de Shen vacillait et combat à ses côtés." },
      { id: 'Zed', type: 'ennemi', phrase: "L'ancien fidèle dont le coup d'État a fracturé le Kinkou." },
      { id: 'Yunara', type: 'allie', phrase: "Il dirigeait le Kinkou avec Bhinan et Lao quand Yunara en était acolyte, selon les notes jointes à ses fragments." }
    ],
    univers: ['Akali', 'Shen', 'Zed'],
    flous: [
      "Les fragments de Yunara citent Kennen parmi les dirigeants du Kinkou « de l'époque », sans date : on ne sait pas combien de temps avant Kusho."
    ]
  },

  LeeSin: {
    slug: 'leesin', region: 'ionia', faction: 'moines-shojin',
    resume: {
      deb: "Lee Sin est un moine aveugle qui canalise l'esprit du dragon. Banni pour son orgueil, il a sauvé un monastère pendant l'invasion, mais y a perdu la vue.",
      adv: "Élève arrogant des [[moines-shojin|moines de Shojin]], banni après avoir blessé son instructeur, Lee Sin a voyagé jusqu'en Freljord, où il s'est lié à {{Udyr}}. Revenus en Ionia, ils ont défendu le monastère d'[[hirana|Hirana]] : Lee Sin y a invoqué l'esprit du dragon, sauvé les moines et perdu la vue."
    },
    bio: {
      origines: {
        deb: "Jeune, Lee Sin disait que l'esprit du dragon l'avait choisi. Les moines l'ont accepté, mais il était trop orgueilleux et a été chassé.",
        adv: "Au monastère de Shojin, les moines virent en lui le feu du dragon mais aussi son arrogance, et le cantonnèrent aux corvées. Impatient, il fouilla les archives secrètes, puis paralysa son instructeur d'un coup de pied chargé de la rage du dragon. Il fut banni."
      },
      evenements: {
        deb: "En Freljord, il a rencontré Udyr. Ensemble, ils sont revenus en Ionia pendant l'invasion et ont défendu un monastère. Lee Sin y a perdu la vue.",
        adv: "Il erra des années à aider les autres. En [[freljord]], il rencontra Udyr, [[gardiens-des-esprits|Gardien des esprits]] débordé par ses pouvoirs, et l'emmena en Ionia. Ils trouvèrent le pays envahi. À Hirana, voyant ses anciens camarades tomber, Lee Sin invoqua l'esprit du dragon : les moines gagnèrent, mais le monastère fut réduit en ruines et ses yeux brûlés."
      },
      aujourdhui: {
        deb: "Les moines lui ont pardonné. Il a aidé à reconstruire le monastère et cherche à maîtriser le dragon en lui.",
        adv: "Comprenant qu'aucun mortel ne peut plier le dragon à sa volonté, il voulut partir ; les aînés lui pardonnèrent. Il resta reconstruire le monastère, puis Udyr rentra en Freljord. Lee Sin médite depuis sur son rôle en Ionia et cherche à dompter le dragon avant la prochaine épreuve."
      }
    },
    nouvelles: [
      { slug: 'leesin-color-story', titre: 'Tout ce qui brille...', auteur: '', resume: "Trois chasseurs de trésors découvrent un temple caché dans la jungle et le moine qui y médite. Ils refusent la chance qu'il leur laisse et le paient de leur vie." }
    ],
    relations: [
      { id: 'Udyr', type: 'allie', phrase: "Rencontré en Freljord ; ils ont combattu ensemble à Hirana et se sont aidés à maîtriser leurs pouvoirs." }
    ],
    univers: ['Karma', 'Udyr'],
    flous: []
  },

  Lillia: {
    slug: 'lillia', region: 'ionia', faction: null,
    resume: {
      deb: "Lillia est un petit faon timide né d'un rêve. Elle vient d'un arbre magique qui recueille les rêves des humains, et elle aide les gens à réaliser leurs souhaits.",
      adv: "Née d'un bourgeon de l'Arbre des rêves, issu d'une graine du [[dieu-saule|Dieu-Saule]] et cultivé par {{Ivern}} dans le [[jardin-oubli|Jardin de l'oubli]], Lillia veille sur les rêves de l'humanité. Quand la guerre a affaibli son arbre, elle est partie, malgré sa peur, porter la magie des rêves aux humains."
    },
    bio: {
      origines: {
        deb: "Dans un jardin caché d'Ionia pousse un arbre qui recueille les rêves des humains dans ses fleurs. Un de ses bourgeons est tombé trop tôt et est devenu Lillia.",
        adv: "Quand le Dieu-Saule tomba, l'une de ses graines prit racine dans le Jardin de l'oubli. Lillia naquit d'un rêve resté enfermé dans un bourgeon tombé avant d'éclore : c'était la première fois. Elle soignait les bourgeons, découvrait les humains à travers leurs rêves et rêvait de les rencontrer."
      },
      evenements: {
        deb: "La guerre a rendu l'arbre malade. Un soir, des guerriers ont envahi le jardin et ont cassé une branche. Lillia les a endormis.",
        adv: "Avec la guerre, moins de rêves atteignaient le jardin et l'arbre se couvrit de broussins sombres. Des guerriers y poursuivirent une silhouette et brisèrent la branche portant le rêve de Lillia. Terrifiée, elle les endormit ; un rêve de la personne pourchassée vint alors se loger dans le bourgeon, et Lillia fleurit pour la première fois."
      },
      aujourdhui: {
        deb: "Lillia a quitté le jardin pour aller vers les humains. Cachée, elle les aide à réaliser leurs rêves.",
        adv: "Si les rêves ne peuvent plus atteindre l'arbre, elle mènera l'arbre jusqu'à eux. Elle parcourt Ionia en se cachant, aide les gens à réaliser leurs souhaits et croit qu'une étincelle d'espoir se cache toujours sous les « nœuds » du monde."
      }
    },
    nouvelles: [
      { slug: 'lillia-color-story', titre: 'Le jardin des rêves', auteur: '', resume: "Racontée par Lillia : elle suit une petite fille dans la forêt et l'aide, grâce à un rêve, à retrouver le souvenir de sa grande sœur disparue." }
    ],
    relations: [
      { id: 'Ivern', type: 'allie', phrase: "Celui qui a cultivé l'Arbre des rêves dont elle est née." }
    ],
    univers: ['Ivern', 'Ahri', 'Yasuo'],
    flous: [
      "La biographie ne dit pas qui était la silhouette poursuivie jusqu'à l'Arbre des rêves."
    ]
  }
};
