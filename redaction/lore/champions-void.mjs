// Lore des champions du Néant, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const TUNNEL = { slug: 'hollowspun', titre: 'Le bout du tunnel', auteur: '', resume: "Kai'Sa et Taliyah guident des réfugiés à travers d'anciens tunnels du Néant. Leurs désaccords manquent de coûter cher quand des créatures les attaquent." };

export default {
  Belveth: {
    slug: 'belveth', region: 'void', faction: 'neantins',
    resume: {
      deb: "Bel'Veth est l'impératrice du Néant. Elle est née d'une ville entière que le Néant a dévorée. Elle veut détruire Runeterra pour créer son propre monde.",
      adv: "Née des souvenirs et des émotions d'une cité portuaire et de son océan dévorés par le [[neant|Néant]], Bel'Veth est le chef que le Néant s'est donné. Presque omnisciente, elle transforme ce qu'elle consume en un paysage étrange, la [[mer-lavande|Mer de lavande]], et planifie la destruction de Runeterra comme celle du domaine de ses ancêtres, les [[veilleurs|Veilleurs]]."
    },
    bio: {
      origines: {
        deb: "Le Néant était vide et calme. Quand le monde est apparu, il a été bouleversé. Peu à peu, il a commencé à vouloir des choses.",
        adv: "Selon sa biographie, l'apparition de l'existence a « individualisé » de force les entités du vide, qui sont devenues des prédateurs. Nourri par les failles ouvertes par les humains et par les assauts des Veilleurs sur [[freljord|Freljord]], le Néant a pris une forme nouvelle, faite de désir et d'avidité."
      },
      evenements: {
        deb: "Le Néant a voulu un chef. Il a dévoré une ville et sa mer, et de leurs souvenirs est née Bel'Veth.",
        adv: "Une matrice cachée dans les tunnels a donné naissance à Bel'Veth à partir d'une ville côtière et de sa mer. Les anciens Shurimiens avaient nommé une ville « Belveth », d'après un mot signifiant à peu près « Dieu de l'oubli » ; c'est peut-être cette ville qu'elle est devenue."
      },
      aujourdhui: {
        deb: "Elle vient d'apparaître dans le monde. Elle ne ment pas : pour elle, la victoire du Néant est certaine.",
        adv: "Elle dit simplement ce qui est à ceux qui lui sont utiles, car elle tient sa victoire pour acquise. Sa forme humaine n'est qu'une adaptation ; ses ailes révèlent sa vraie nature."
      }
    },
    nouvelles: [
      { slug: 'belveth-color-story', titre: 'Kaléidoscope', auteur: '', resume: "Kai'Sa, venue enquêter dans une baie dévastée, se retrouve à la merci de Bel'Veth. L'impératrice lui parle des Veilleurs, puis la laisse partir pour qu'elle tente de trouver une arme capable de l'arrêter." }
    ],
    relations: [
      { id: 'Kaisa', type: 'ennemi', phrase: "La chasseuse du Néant qu'elle a capturée, puis relâchée par défi." }
    ],
    univers: ['Kaisa', 'Lissandra', 'Malzahar', 'Velkoz'],
    flous: [
      "La biographie dit que Bel'Veth « vient à peine » d'apparaître, sans dater l'événement ni nommer la cité dévorée.",
      "Le lien entre la ville shurimienne de Belveth et la créature est présenté comme une possibilité (« peut-être »)."
    ]
  },

  Chogath: {
    slug: 'chogath', region: 'void', faction: 'neantins',
    courte: "La biographie officielle de Cho'Gath est courte : elle décrit surtout le Néant et ses créatures.",
    resume: {
      deb: "Cho'Gath est une énorme créature du Néant. Plus il mange, plus il grandit. Il est aussi plus intelligent qu'il n'en a l'air.",
      adv: "Créature née du [[neant|Néant]], Cho'Gath grandit à chaque proie. Sa biographie le décrit comme intelligent, et s'agitant à [[icathia|Icathia]] ; elle rapporte que les [[neantins|Néantins]] furent jadis chassés de Runeterra par une magie oubliée et qu'un jour ils reviendront."
    },
    bio: {
      origines: {
        deb: "Il vient du Néant, un lieu entre les mondes plein de créatures terrifiantes.",
        adv: "Le Néant, appelé aussi l'Extérieur ou l'Inconnu, abrite des créatures que l'esprit humain ne peut concevoir. Ses semblables cherchent depuis longtemps à percer un passage vers Runeterra."
      },
      evenements: {
        deb: "On a voulu effacer les Néantins des livres d'histoire, tant ils sont terribles.",
        adv: "Toute preuve de leur existence aurait été retirée des livres. On dit qu'ils commandent des armées de monstres."
      },
      aujourdhui: {
        deb: "Il s'agite à Icathia et grandit sans cesse.",
        adv: "À Icathia, il terrifie les plus braves ; sa biographie le présente comme l'annonce du retour des Néantins."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['KogMaw', 'Khazix', 'Velkoz'],
    flous: [
      "La biographie rapporte des rumeurs (« si ces rumeurs sont vraies ») sur l'expulsion passée des Néantins et leur retour."
    ]
  },

  Kaisa: {
    slug: 'kaisa', region: 'void', faction: null,
    resume: {
      deb: "Kai'Sa était une petite fille ordinaire de Shurima. Son village a été avalé par le Néant. Elle a survécu dix ans sous terre, couverte d'une armure vivante, et chasse maintenant les créatures du Néant.",
      adv: "Fillette d'un village du sud de Shurima, Kaisa fut engloutie avec tous les siens par une faille du [[neant|Néant]]. Seule survivante, elle tua une créature dont la carapace s'unit à son corps. Après presque dix ans dans les profondeurs, elle vit entre deux mondes et combat le Néant, alors que beaucoup la prennent elle-même pour un monstre."
    },
    bio: {
      origines: {
        deb: "Enfant, elle vivait dans un village du désert. Elle a libéré des chèvres destinées à un sacrifice. Peu après, le sol s'est ouvert.",
        adv: "Des étrangers rôdaient pour recueillir des tributs destinés aux forces souterraines. Kaisa libéra des chèvres sacrificielles ; le sol trembla et une faille avala le village, ne laissant que des piliers noirs."
      },
      evenements: {
        deb: "Sous terre, elle a tué une créature, dont la peau s'est collée à elle. Cette armure grandit avec elle.",
        adv: "Après trois jours, sa voix fut la seule à répondre dans le noir. Elle planta son couteau dans une créature ; sa carapace se fixa à son bras et devint une seconde peau, un « symbiote » qui grandit avec elle."
      },
      aujourdhui: {
        deb: "Elle est remontée et combat le Néant pour protéger les gens, même s'ils ont peur d'elle.",
        adv: "Devenue prédatrice, elle veut maintenir les deux mondes séparés. Son nom, devenu « Kai'Sa », est entré dans les légendes aux côtés d'Icathia. Elle a fait route avec {{Taliyah}} et affronté {{Belveth}}."
      }
    },
    nouvelles: [
      { slug: 'kaisa-color-story', titre: 'La fille qui est revenue', auteur: '', resume: "Racontée par Kai'Sa : près d'un puits, elle demande l'aide d'une fillette courageuse, Illi, contre une menace du Néant, consciente que la plupart des gens la fuiraient." },
      TUNNEL
    ],
    relations: [
      { id: 'Taliyah', type: 'allie', phrase: "Elles ont guidé ensemble des réfugiés dans les tunnels du Néant, malgré leurs désaccords." },
      { id: 'Belveth', type: 'ennemi', phrase: "L'impératrice du Néant, qui l'a capturée puis relâchée." }
    ],
    univers: ['Malzahar'],
    flous: [
      "La biographie ne nomme pas les étrangers qui recueillaient des tributs ; Univers lie Kai'Sa à {{Malzahar}}, dont les fidèles font des sacrifices au Néant."
    ]
  },

  Kassadin: {
    slug: 'kassadin', region: 'void', faction: null,
    resume: {
      deb: "Kassadin était un guide du désert. Le Néant a avalé son village, sa femme et sa fille. Armé de reliques puissantes, il est parti à Icathia pour détruire le prophète Malzahar.",
      adv: "Guide des caravanes du Grand Sai, surnommé Kassadin (« celui qui connaît le désert »), il perdit sa femme et sa fille quand le [[neant|Néant]] engloutit son village. Persuadé que le « Prophète » {{Malzahar}} en était responsable, il réunit des armes arcaniques, dont la Lame éthérée d'Horok, et partit pour [[icathia|Icathia]]."
    },
    bio: {
      origines: {
        deb: "Il guidait les marchands dans le désert. Il s'est marié et a eu une fille.",
        adv: "D'abord paria, il devint guide réputé dans les ruelles de [[belzhun|Bel'zhun]] et enrichit ses employeurs en explorant les ruines. Près de Zirima, il rencontra sa femme ; ils s'installèrent dans un village des gorges du sud."
      },
      evenements: {
        deb: "En rentrant de voyage, il a trouvé son village englouti. Il a tout perdu.",
        adv: "De retour de Piltover, il croisa des rescapés : la terre s'était ouverte sous leurs pieds. Il ne retrouva que des sables mouvants et sombra des années dans le chagrin, jusqu'aux rumeurs sur le Prophète et ses sacrifices."
      },
      aujourdhui: {
        deb: "Il s'est équipé d'armes magiques et est parti seul pour se venger.",
        adv: "Il combina des armes ésotériques grâce à l'ingéniosité zaunienne, les fit bénir par des guérisseurs ioniens, vola la Lame éthérée d'Horok et partit pour Icathia, déguisé en pèlerin."
      }
    },
    nouvelles: [
      { slug: 'kassadin-color-story', titre: 'Qui connaît le désert ?', auteur: '', resume: "Racontée par Kassadin : il affronte des créatures du Néant dans une Shurima qu'il croit agonisante, la relique d'oubli battant au rythme de son cœur, et jure de les défier jusqu'à la fin." }
    ],
    relations: [
      { id: 'Malzahar', type: 'ennemi', phrase: "Le Prophète qu'il tient pour responsable de la mort de sa famille et qu'il a juré de détruire." }
    ],
    univers: ['Malzahar', 'Ezreal'],
    flous: [
      "La responsabilité de Malzahar dans la destruction du village est une conviction de Kassadin : sa biographie dit « sûrement »."
    ]
  },

  Khazix: {
    slug: 'khazix', region: 'void', faction: 'neantins',
    resume: {
      deb: "Kha'Zix est un prédateur du Néant qui évolue en dévorant des proies puissantes. Il veut par-dessus tout vaincre et manger Rengar, le seul chasseur à sa hauteur.",
      adv: "Prédateur du [[neant|Néant]] arrivé faible et affamé à Valoran, Kha'Zix absorbe la force de ses proies et mute à chaque victoire. Un jour, {{Rengar}} l'attaqua ; leur combat dura jusqu'à l'aube. Depuis, il le traque pour le dévorer."
    },
    bio: {
      origines: {
        deb: "Quand il est arrivé dans ce monde, il était faible. Il a chassé des proies de plus en plus dangereuses.",
        adv: "Les petites créatures ne suffisant pas à son évolution, il s'en prit aux plus dangereuses, au risque de sa vie."
      },
      evenements: {
        deb: "Un chasseur, Rengar, l'a attaqué. Ils se sont battus toute la nuit et sont partis tous les deux blessés.",
        adv: "Rengar le cloua au sol ; Kha'Zix goûta pour la première fois son propre sang, frappa ses yeux et se libéra. Épuisés, ils se retirèrent chacun de leur côté."
      },
      aujourdhui: {
        deb: "Il traque Rengar pour le dévorer.",
        adv: "Guéri, il poursuit Rengar, convaincu qu'en le dévorant il atteindra de nouveaux sommets."
      }
    },
    nouvelles: [
      { slug: 'khazix-color-story', titre: 'Adaptation', auteur: '', resume: "Racontée par un chasseur exilé de sa tribu : il traque une « aberration » qui mute pour lui échapper. Elle s'adapte, il devra faire de même pour obtenir son trophée." }
    ],
    relations: [
      { id: 'Rengar', type: 'rival', hors: true, phrase: "Le seul chasseur qu'il juge son égal, et qu'il rêve de dévorer." }
    ],
    univers: ['Chogath', 'KogMaw', 'Rengar', 'Velkoz'],
    flous: []
  },

  KogMaw: {
    slug: 'kogmaw', region: 'void', faction: 'neantins',
    courte: "La biographie officielle de Kog'Maw est courte. On complète avec des pistes pour explorer le Néant.",
    resume: {
      deb: "Kog'Maw est une petite créature du Néant, curieuse et vorace. Il dévore tout sur son passage et se dirige vers Malzahar.",
      adv: "Attiré par l'appel qui hante l'esprit de {{Malzahar}}, Kog'Maw a franchi une faille vers les ruines d'[[icathia|Icathia]]. Il découvre Runeterra en dévorant tout, y compris une tribu nomade entière, et marche toujours vers le Prophète."
    },
    bio: {
      origines: {
        deb: "Il est passé dans notre monde par une faille, à Icathia.",
        adv: "La « balise » laissée par la voix du Néant dans l'esprit de Malzahar attira la bête, qui élargit une fissure entre les plans."
      },
      evenements: {
        deb: "Il goûte tout ce qu'il trouve, plantes, animaux… et humains.",
        adv: "Dans le Désert des tempêtes, il dévora une tribu nomade et tout ce qu'elle mit sur son chemin, avalant plusieurs fois son propre volume."
      },
      aujourdhui: {
        deb: "Il continue d'avancer vers Malzahar. Personne ne sait ce qui arrivera quand ils se rencontreront.",
        adv: "Toujours insatiable, il est inexorablement attiré vers Malzahar."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Malzahar', 'Khazix', 'Chogath', 'Velkoz'],
    flous: [
      "La biographie dit que nul ne sait ce qui arrivera lors de sa rencontre avec Malzahar."
    ]
  },

  Malzahar: {
    slug: 'malzahar', region: 'void', faction: 'culte-prophete',
    resume: {
      deb: "Malzahar était un voyant des rues de Shurima. À Icathia, le Néant lui a parlé. Il est devenu son prophète et veut entraîner le monde dans l'oubli.",
      adv: "Orphelin d'Amakra qui lisait l'avenir pour survivre, Malzahar se lassa d'un monde de souffrance. À [[icathia|Icathia]], il ouvrit son esprit à l'abîme et le [[neant|Néant]] lui répondit. Devenu le « Prophète », il prêche la non-existence comme un salut, fait surgir des créatures et attire des fidèles qui se sacrifient."
    },
    bio: {
      origines: {
        deb: "Orphelin, il disait la bonne aventure dans la rue. Il est devenu célèbre, mais se sentait vide.",
        adv: "Ses prédictions attirèrent bientôt des clients riches, mais il ne pouvait voir son propre avenir. Déçu par l'injustice et la violence, il abandonna tout."
      },
      evenements: {
        deb: "Après des années d'errance, il est arrivé à Icathia. Il a regardé dans l'abîme, et le Néant a répondu.",
        adv: "Visions de guerres et de souffrances le hantèrent. Dans les ruines salées d'Icathia, le Néant effleura son âme ; il y vit la fin de toute souffrance et sa mission : précipiter le monde dans l'oubli."
      },
      aujourdhui: {
        deb: "Il a beaucoup de fidèles. On parle de sacrifices et de séismes dans tout Shurima.",
        adv: "Ses premiers disciples furent des nomades. Des rumeurs parlent de sacrifices volontaires et de failles longues de centaines de kilomètres ; même les villageois sacrifient du bétail pour apaiser les créatures, ce qui sert ses desseins."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Kassadin', type: 'ennemi', phrase: "Le guide du désert qui a juré de le détruire." }
    ],
    univers: ['Kassadin', 'Kaisa'],
    flous: [
      "La biographie ne dit pas si Malzahar a provoqué les failles qui ont englouti les villages de Kai'Sa et de Kassadin ; elle mentionne seulement des séismes et des failles dans les rumeurs."
    ]
  },

  RekSai: {
    slug: 'reksai', region: 'void', faction: 'neantins',
    courte: "La biographie officielle de Rek'Sai tient en quelques lignes. On complète avec la nouvelle officielle.",
    resume: {
      deb: "Rek'Sai est une énorme créature du Néant qui se déplace sous le sable et surgit pour dévorer ses proies.",
      adv: "La plus grande et la plus féroce de son espèce, les [[xer-sai|Xer'Sai]], Rek'Sai chasse sous terre. Sa faim a ravagé des régions de Shurima dès l'époque où l'empire florissait ; des bandits y attiraient des marchands pour s'en débarrasser."
    },
    bio: {
      origines: {
        deb: "Sa biographie ne dit pas d'où elle vient exactement, seulement qu'elle chasse à Shurima depuis très longtemps.",
        adv: "Elle sévissait déjà quand l'empire de Shurima était à son apogée."
      },
      evenements: {
        deb: "Les caravanes font de grands détours pour éviter son territoire.",
        adv: "Marchands et caravanes armées contournaient ses terres de plusieurs kilomètres."
      },
      aujourdhui: {
        deb: "Si elle vous repère, vous ne pouvez pas lui échapper.",
        adv: "Selon sa biographie, nul ne lui échappe une fois repéré."
      }
    },
    nouvelles: [
      { slug: 'reksai-color-story', titre: 'Sai Kahleek', auteur: '', resume: "Une équipe de garçons menée par Shahib récupère les restes d'une bête géante dans le désert. Le Xer'Sai qui chasse dans cette vallée les attaque, et Jaheje doit appliquer tout ce que Shahib lui a appris." }
    ],
    relations: [],
    univers: ['Skarner'],
    flous: [
      "La biographie ne dit pas comment Rek'Sai, présente du temps de l'empire, a traversé les millénaires."
    ]
  },

  Velkoz: {
    slug: 'velkoz', region: 'void', faction: 'neantins',
    resume: {
      deb: "Vel'Koz est une des plus anciennes créatures du Néant. Il étudie le monde en le défaisant et rapporte tout ce qu'il apprend à ses maîtres, les Veilleurs.",
      adv: "Les [[veilleurs|Veilleurs]], une fois le passage vers le monde refermé sur ceux d'entre eux restés gelés, façonnèrent les premiers [[neantins|Néantins]] pour être leurs yeux. Vel'Koz est le plus ancien survivant. Son nom signifierait « comprendre en défaisant ». Il amasse le savoir du monde et le transmet aux Veilleurs."
    },
    bio: {
      origines: {
        deb: "Le Néant était vide. Quand le monde est apparu, ses habitants, les Veilleurs, ont voulu le détruire.",
        adv: "L'existence heurta les entités du Néant. Les plus audacieuses déchirèrent le voile ; le passage se referma et des dizaines restèrent gelées entre deux royaumes. Les autres se sentirent trahies."
      },
      evenements: {
        deb: "Les Veilleurs ont créé des créatures pour espionner le monde. Vel'Koz est la plus ancienne.",
        adv: "Avec la matière du monde, ils créèrent les Néantins. Des milliers d'années avant qu'[[icathia|Icathia]] ne déchaîne le Néant, les cultures primitives de Shurima craignaient déjà le démon Vel'Koz, voleur des rêves des sages."
      },
      aujourdhui: {
        deb: "Il parcourt le monde pour tout apprendre, et tue ceux qui le gênent.",
        adv: "Des sommets aux fonds marins, il étudie, puis rapporte ses connaissances aux failles ouvertes dans le monde, pour les Veilleurs."
      }
    },
    nouvelles: [
      { slug: 'velkoz-color-story', titre: 'Une faim différente', auteur: '', resume: "Un guerrier de la forêt de Tokogol raconte comment sa patrouille trouve un camarade inerte, sans blessure, avant que quelque chose ne les attaque à leur tour." },
      { slug: 'the-eye-in-the-abyss', titre: "L'Œil qui gît dans l'Abîme", auteur: '', resume: "Trois Sublimés de Freljord descendent au fond de l'Abîme hurlant. Ce qu'ils y trouvent sous la glace les attaque ; Sigvar remonte en portant sa camarade blessée." }
    ],
    relations: [],
    univers: ['Khazix', 'Chogath', 'KogMaw', 'RekSai'],
    flous: [
      "La biographie de Vel'Koz place le blocage des Veilleurs « entre deux royaumes » sans dire qui a fermé le passage ; les biographies de Freljord l'attribuent aux Trois Sœurs."
    ]
  }
};
