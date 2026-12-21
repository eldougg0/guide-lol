// Lore des champions de Piltover, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const FETE = { slug: 'piltover-progress-day', titre: 'La Fête du progrès', auteur: '', resume: "Pendant la [[fete-progres|Fête du progrès]], une espionne noxienne de l'ordre des [[traceurs|Traceurs]], Tamara, joue au chat et à la souris avec Caitlyn et Vi. Démasquée, elle se console : sa partenaire Colette, elle, a infiltré le [[maison-medarda|clan Medarda]]." };

export default {
  Caitlyn: {
    slug: 'caitlyn', region: 'piltover', faction: 'gendarmes-piltover',
    resume: {
      deb: "Caitlyn est la shérif de Piltover, une tireuse d'élite et une grande enquêtrice. Elle cherche depuis des années un mystérieux criminel, « C », qui a fait enlever ses parents. Elle fait équipe avec Vi.",
      adv: "Héritière du [[clans-marchands|clan Kiramman]], chasseuse dans l'âme, Caitlyn a retrouvé seule ses parents enlevés et torturés pendant la [[fete-progres|Fête du progrès]]. Devenue détective, puis shérif des [[gendarmes-piltover|gendarmes]], elle traque depuis le commanditaire inconnu, « C », avec sa partenaire zaunienne {{Vi}}."
    },
    bio: {
      origines: {
        deb: "Caitlyn vient d'une riche famille de Piltover. Elle aimait surtout partir chasser dans la nature avec le fusil de son père.",
        adv: "Fille d'une dirigeante du clan Kiramman et d'un artisan, elle maîtrisait aussi bien les salons de l'élite que la traque en forêt. Sa mère la mettait en garde contre l'argent facile de Piltover, qui corrompt les cœurs."
      },
      evenements: {
        deb: "Un jour, elle a trouvé sa maison saccagée et ses parents disparus. Elle les a retrouvés et sauvés. Les ravisseurs ne connaissaient leur chef que par une initiale : « C ».",
        adv: "Pendant la Fête du progrès, elle retrouva la maison pillée et les domestiques tués. Elle remonta la piste des bandits jusqu'à un entrepôt où ses parents étaient torturés, les libéra et prévint les gendarmes. Les ravisseurs n'avaient connu qu'un intermédiaire, « C ». Sa mère quitta la politique ; Caitlyn devint détective privée, et ses parents lui fabriquèrent un fusil [[hextech|Hextech]]."
      },
      aujourdhui: {
        deb: "Devenue shérif, Caitlyn protège Piltover avec Vi. Elle cherche toujours « C », qui la surveille sans qu'elle le sache.",
        adv: "Après une affaire d'enlèvements d'enfants et de brigands chimériques, les gendarmes lui proposèrent le poste de shérif ; elle accepta pour trouver « C ». Elle fait aujourd'hui équipe avec Vi. La biographie précise que « C » a toujours l'œil sur elle."
      }
    },
    nouvelles: [
      { slug: 'caitlyn-color-story', titre: 'Le frisson de la chasse', auteur: '', resume: "Caitlyn poursuit un voleur, Devaki, dans les rues animées de Piltover. Plutôt que de le suivre, elle devine qu'il voudra vendre son butin à Noxus via Zaun et l'attend au transporteur." },
      FETE
    ],
    relations: [
      { id: 'Vi', type: 'allie', phrase: "Sa partenaire chez les gendarmes, venue de Zaun ; leur duo fait jaser toute la ville." },
      { id: 'Jinx', type: 'ennemi', phrase: "La criminelle insaisissable qu'elle a tenté de piéger aux Coffres écliptiques." }
    ],
    univers: ['Vi', 'Jinx'],
    flous: [
      "L'identité de « C » n'est pas révélée dans les sources utilisées.",
      "La biographie ne dit pas comment Vi est devenue la partenaire de Caitlyn : seulement que les rumeurs sont nombreuses."
    ]
  },

  Camille: {
    slug: 'camille', region: 'piltover', faction: 'clans-marchands',
    resume: {
      deb: "Camille est l'espionne et la protectrice de sa riche famille, les Ferros. Elle a remplacé son cœur et une partie de son corps par des pièces Hextech, et elle règle les « problèmes » du clan.",
      adv: "Défenseure du [[clans-marchands|clan Ferros]], dont la fortune vient des cristaux [[hextech|Hex]], Camille a sacrifié l'amour du cristallographe [[hakim|Hakim Naderi]] pour recevoir un cœur Hextech. Ne vieillissant plus, elle a écarté son frère [[stevan|Stevan]] après avoir découvert sa trahison et dirige désormais les affaires publiques et secrètes du clan."
    },
    bio: {
      origines: {
        deb: "La famille Ferros s'est enrichie grâce à des cristaux magiques. Camille, l'aînée, a été choisie pour devenir la défenseure du clan, à la place de son frère trop fragile.",
        adv: "Les Ferros récoltaient des cristaux sur les [[brackerns|Brackerns]] de Shurima, puis en produisirent de synthétiques, peut-être au prix du [[gris-zaunien|Gris zaunien]] ; ils protégeaient leur monopole par l'espionnage et l'assassinat. Camille, polyglotte et musicienne, prit la place de défenseure revenant à son frère Stevan, de santé fragile, qui en conçut de la jalousie."
      },
      evenements: {
        deb: "Après la mort de son père, elle a demandé un cœur Hextech. Elle aimait l'ingénieur qui devait l'opérer, mais son frère a monté une fausse attaque pour la retenir. Elle a renoncé à l'amour.",
        adv: "À vingt-cinq ans, son père fut tué par des truands optimisés et sa mère mourut de chagrin. Stevan, devenu maître du clan, engagea Hakim, venu de [[belzhun|Bel'zhun]]. Hakim et Camille s'aimèrent ; il lui proposa de fuir. Stevan simula une attaque contre lui-même ; Camille rompit, et Hakim remplaça son cœur par un cœur Hextech avant de démissionner."
      },
      aujourdhui: {
        deb: "Camille a découvert la trahison de son frère. Elle a mis sa nièce à la tête de la famille et dirige elle-même les affaires du clan.",
        adv: "Améliorée encore (jambes-lames, hanches rotoriques), elle ne vieillit plus, tandis que Stevan s'affaiblissait. Découvrant ses machinations, elle cessa de l'aimer, plaça sa petite-nièce préférée à la tête du clan et dirige ses opérations. Elle aime le thé, l'espionnage bien mené et les promenades dans le Gris."
      }
    },
    nouvelles: [
      { slug: 'camille-color-story', titre: 'Un thé avec la Dame en gris', auteur: '', resume: "Un homme se réveille ligoté face à Camille, qui l'invite poliment à prendre le thé… et à lui dire ce qu'elle veut savoir." },
      { slug: 'camille-weakest-heart', titre: 'Le cœur le plus faible', auteur: '', resume: "Racontée par Camille : Stevan lui reproche d'avoir épargné une rivale, Dame Sofia. L'enquête lui fait découvrir l'ampleur de la trahison de son frère, et elle arrête elle-même son cœur malade." }
    ],
    relations: [],
    univers: ['Caitlyn', 'Ezreal', 'Jayce', 'Viktor', 'Vi', 'Ekko', 'Orianna', 'Warwick'],
    flous: [
      "La biographie dit que Camille a placé sa nièce à la tête du clan et que Stevan s'affaiblissait ; c'est la nouvelle « Le cœur le plus faible » qui montre comment elle met fin à ses jours."
    ]
  },

  Ezreal: {
    slug: 'ezreal', region: 'piltover', faction: null,
    resume: {
      deb: "Ezreal est un jeune aventurier qui explore des tombeaux anciens. Ses parents, archéologues, ont disparu dans le désert de Shurima, et il espère qu'ils entendront parler de ses exploits.",
      adv: "Fils d'archéologues réputés, élevé par son oncle le professeur [[lymere|Lymere]], Ezreal a fugué pour suivre leurs traces jusqu'au tombeau de [[nezuk|Ne'Zuk]], à [[shurima]]. Il y a trouvé un gantelet capable de le téléporter. Il court le monde pour devenir le plus grand aventurier, dans l'espoir que ses parents reviennent."
    },
    bio: {
      origines: {
        deb: "Ezreal a grandi à Piltover, souvent gardé par son oncle. Très doué, il trouvait les études ennuyeuses et préférait se faufiler partout dans l'université.",
        adv: "Laissé aux bons soins de son oncle, il réussissait ses examens sans travailler et explorait les souterrains et les toits de l'université. Ses parents lui parlaient de leur projet le plus secret : retrouver la tombe de Ne'Zuk, un tyran shurimien capable de se téléporter."
      },
      evenements: {
        deb: "Ses parents ne sont jamais revenus d'une expédition. Ezreal est parti les chercher à Shurima. Dans un tombeau, il a trouvé un gantelet magique.",
        adv: "Quand ses parents disparurent, il refusa de les croire morts, vola du matériel à l'université et embarqua pour Nashramae. Suivant les notes de sa mère, il trouva la tombe de Ne'Zuk : le sarcophage ne contenait qu'un gantelet à matrice cristalline, grâce auquel il s'échappa en se téléportant."
      },
      aujourdhui: {
        deb: "Il voyage d'aventure en aventure. Il veut devenir célèbre pour que ses parents entendent parler de lui et reviennent.",
        adv: "De Noxus à Freljord, il exhume des reliques et résout des énigmes. On conteste parfois ses récits ; il n'y voit que de la jalousie."
      }
    },
    nouvelles: [
      { slug: 'the-curators-gambit', titre: 'Ni chaud ni effroi', auteur: '', resume: "Racontée par Ezreal : il veut juste vendre une fiole à un collectionneur freljordien peu scrupuleux, Januk, et repart avec une cloche [[ochnun]] chargée d'énergie noire." },
      { slug: 'an-explorers-journey', titre: "Une expédition d'explorateur", auteur: '', resume: "Le journal d'Ezreal, candidat à la Guilde des explorateurs : liste d'équipement, galères et bestioles sous Piltover… jusqu'à un procès en diffamation qu'il compte plaider lui-même." },
      { slug: 'ezreal-color-story', titre: "L'Élixir d'Uloa", auteur: '', resume: "Ezreal traverse un tombeau réputé imprenable dans la jungle et en ressort avec un trésor « avant l'heure du déjeuner »." }
    ],
    relations: [],
    univers: ['Kassadin', 'Lux', 'RekSai'],
    flous: [
      "Le sort de ses parents n'est pas connu.",
      "La biographie de Viktor est attribuée à un « professeur Cristobal Lymere » ; rien ne dit s'il s'agit du même Lymere que l'oncle d'Ezreal."
    ]
  },

  Heimerdinger: {
    slug: 'heimerdinger', region: 'piltover', faction: 'academie-piltover',
    courte: "La biographie officielle de Heimerdinger n'est qu'un court portrait. On complète avec ce qu'en disent les biographies de Viktor et de Ziggs, puis des pistes pour aller plus loin.",
    resume: {
      deb: "Heimerdinger est un savant yordle, l'un des plus grands inventeurs de Piltover. Il veut répondre aux plus grandes questions de l'univers et partager son savoir avec tous.",
      adv: "Le professeur Cecil B. Heimerdinger, [[yordles|yordle]] excentrique, compte parmi les plus grands esprits de Piltover. Obsédé par les mystères de l'univers, il juge que le savoir doit être partagé. Selon la biographie de {{Viktor}}, il a repéré le jeune Zaunien et en a fait son assistant à l'[[academie-piltover|Académie]]."
    },
    bio: {
      origines: {
        deb: "Heimerdinger est un yordle, venu de Bandle. Sa biographie ne raconte pas sa jeunesse.",
        adv: "Sa biographie ne parle pas de ses origines. La nouvelle « Extrait du journal… » le montre à Bandle, voulant partir vers un champ d'expérience plus vaste : Runeterra."
      },
      evenements: {
        deb: "À Piltover, il est devenu un inventeur célèbre. Il a pris le jeune Viktor comme assistant.",
        adv: "Selon la biographie de Viktor, il fit entrer ce dernier à l'Académie comme assistant et lui demanda d'écarter les expériences dangereuses découvertes après un accident. {{Ziggs}} rêve de devenir aussi réputé que lui."
      },
      aujourdhui: {
        deb: "Il continue ses recherches et enseigne à qui veut apprendre.",
        adv: "Il poursuit des théories souvent obscures et enseigne à tous ceux qui le veulent. La biographie de Viktor note que certains membres du Conseil de Piltover prétendent ne même pas se souvenir de lui."
      }
    },
    nouvelles: [
      { slug: 'heimerdinger-color-story', titre: 'Extrait du journal du professeur Cecil B. Heimerdinger', auteur: '', resume: "À Bandle, Heimerdinger rate ses tests, mais apprend qu'un jeune yordle a transformé l'un de ses prototypes en tourelle pour chasser un géant. Il envisage de le prendre comme assistant et de partir explorer Runeterra." }
    ],
    relations: [
      { id: 'Viktor', type: 'mentor', phrase: "Il l'a repéré et en a fait son assistant à l'Académie, selon la biographie de Viktor." },
      { id: 'Rumble', type: 'rival', phrase: "Ce jeune yordle doué a refusé d'entrer à son académie, qu'il juge « vendue » aux humains." }
    ],
    univers: ['Corki', 'Gnar', 'Ziggs', 'Rumble', 'Veigar'],
    flous: [
      "Le jeune yordle ingénieux de la nouvelle n'est pas nommé.",
      "La biographie officielle ne dit rien de sa vie passée ; ce que l'on sait vient surtout des biographies d'autres champions."
    ]
  },

  Jayce: {
    slug: 'jayce', region: 'piltover', faction: 'clans-marchands',
    resume: {
      deb: "Jayce est un inventeur génial qui protège Piltover avec un marteau Hextech. Son ancien ami Viktor est devenu son pire adversaire. On l'appelle le Protecteur du futur.",
      adv: "Protégé du clan Giopara, Jayce invente des outils polymorphes. Son amitié avec {{Viktor}} s'est brisée sur une question de libre arbitre. Selon sa biographie, Viktor lui a volé un cristal shurimien pour sa « [[glorieux-evolues|Glorieuse évolution]] » ; Jayce l'a brisé avec son [[hextech|marteau Hextech]] et y a gagné son surnom."
    },
    bio: {
      origines: {
        deb: "Jayce est un enfant de Piltover, très doué pour la mécanique. Un clan riche l'a pris sous son aile, mais ses collègues le trouvaient arrogant.",
        adv: "Plus jeune apprenti parrainé par le [[clans-marchands|clan Giopara]], il conçut des outils polymorphes pour les ouvriers. Tout lui venait facilement, et il méprisait ceux qui peinaient. Seul Viktor, rencontré à la [[fete-progres|Fête du progrès]], égalait son intelligence."
      },
      evenements: {
        deb: "Avec Viktor, il a inventé des machines. Mais Viktor a voulu forcer les ouvriers à obéir avec un implant ; Jayce l'a dénoncé et Viktor a été chassé.",
        adv: "Leur exosquelette pour dockers divisa les deux amis quand Viktor y ajouta un implant ôtant le libre arbitre ; Jayce le dénonça à l'Académie, qui bannit Viktor. Plus tard, Jayce parvint à tirer l'énergie d'un cristal shurimien jugé sans valeur. Viktor l'assomma pour le lui voler."
      },
      aujourdhui: {
        deb: "Jayce a retrouvé Viktor à Zaun avec une armée de robots et a détruit le cristal. Il est devenu un héros et attend la vengeance de Viktor.",
        adv: "Guidé par un éclat du cristal monté sur son marteau, il trouva dans le [[puisard|Puisard]] des soldats de métal dotés de cerveaux humains. Il brisa le cristal ; l'entrepôt s'effondra et le corps de Viktor ne fut jamais retrouvé. Surnommé « Protecteur du futur », il sait que Viktor prépare sa revanche."
      }
    },
    nouvelles: [
      { slug: 'jayce-color-story', titre: 'Réparation', auteur: '', resume: "Jayce s'attend à une attaque de Viktor ; au milieu de ses inventions, il finit par promettre à une petite fille, Amaranthine, de réparer sa poupée." }
    ],
    relations: [
      { id: 'Viktor', type: 'rival', phrase: "Son ancien ami et partenaire, devenu son adversaire ; leurs biographies racontent leur rupture de façon très différente." }
    ],
    univers: ['Ezreal', 'Camille', 'Caitlyn', 'Vi', 'Viktor', 'Skarner'],
    flous: [
      "Les biographies de Jayce et de Viktor, toutes deux publiées sur Univers, sont incompatibles : celle de Jayce raconte le vol d'un cristal et une armée de robots, celle de Viktor dit qu'ils ont inventé ensemble l'Hextech et que Jayce l'a sauvé d'un attentat contre le Conseil. Nous présentons chaque version sur la page du champion concerné, sans trancher."
    ]
  },

  Orianna: {
    slug: 'orianna', region: 'piltover', faction: null,
    resume: {
      deb: "Orianna était une jeune fille. Malade après avoir aidé des victimes à Zaun, elle a vu son corps remplacé pièce par pièce par des mécanismes. Elle est devenue une danseuse mécanique.",
      adv: "Fille de l'artisan Corin Reveck, Orianna fut empoisonnée en soignant des victimes d'une catastrophe chimique à Zaun. Organe après organe, son corps devint mécanique. Pour sauver son père, elle lui donna son dernier organe humain, son cœur, et partit chercher sa place dans « la grande machinerie du monde »."
    },
    bio: {
      origines: {
        deb: "Orianna aidait son père, un fabricant de membres artificiels. Elle rêvait de voyages et construisait des petits danseurs mécaniques.",
        adv: "Apprentie de son père, maître des prothèses, elle rêvait des contrées que dansaient les artistes du théâtre. Quand une explosion chimique empoisonna un quartier de Zaun, elle descendit en secret par le [[transporteur-hexdraulique|transporteur Hexdraulique]] pour réparer des respirateurs et donna son masque à un enfant."
      },
      evenements: {
        deb: "Le poison l'a rendue malade. Son père lui a fabriqué de nouveaux poumons, puis d'autres organes, jusqu'à ce que tout son corps soit mécanique, sauf son cœur.",
        adv: "Corin lui fabriqua des poumons à remonter, dont il gardait la clé. Les organes lâchant un à un, ils les remplacèrent tous ; seul le cœur resta. Ruiné, Corin s'installa à Zaun. Orianna perdit peu à peu ses souvenirs et sa créativité."
      },
      aujourdhui: {
        deb: "Son père est tombé malade. Orianna lui a donné son propre cœur, puis elle est partie à l'aventure avec un orbe magique.",
        adv: "Pour sauver Corin, elle acheta un cristal Hextech à un [[barons-chimie|Baron de la chimie]] qui la rançonna. Elle logea le cristal dans un orbe pour se défendre, greffa son cœur humain à son père, prit la clé de ses poumons et partit. Corin trouva l'atelier rempli de figurines, dont une danseuse d'or qui n'a besoin d'aucune clé."
      }
    },
    nouvelles: [
      { slug: 'orianna-color-story', titre: 'Fieram', auteur: '', resume: "La nuit, dans une fête foraine fermée de Zaun, Orianna découvre un vieil automate, Fieram, avec qui elle échange quelques mots avant de le laisser là." }
    ],
    relations: [],
    univers: ['Blitzcrank', 'Camille', 'Skarner'],
    flous: []
  },

  Seraphine: {
    slug: 'seraphine', region: 'piltover', faction: null,
    resume: {
      deb: "Séraphine est une chanteuse célèbre. Elle entend les émotions des gens comme des chansons. Elle veut réconcilier Piltover et Zaun avec sa musique.",
      adv: "Née à Piltover de parents zauniens, Séraphine perçoit le « chant » intime de chacun. Un cristal [[hextech|Hextech]] né du sang d'un [[brackerns|Brackern]], doté d'une conscience, l'a aidée à maîtriser ce don. Devenue la plus grande vedette des deux cités, elle chante pour les unir."
    },
    bio: {
      origines: {
        deb: "Ses parents venaient de Zaun. Enfant, Séraphine entendait les chansons secrètes des gens, et ce bruit est devenu insupportable.",
        adv: "Ses parents tenaient un atelier d'Hexcoustique. Son don grandit jusqu'à la cacophonie. Ils achetèrent avec leurs économies un fragment de cristal Hextech pour fabriquer un inhibiteur."
      },
      evenements: {
        deb: "Le cristal qui la protégeait avait une voix. Il l'a aidée à contrôler son don. Elle est devenue une grande chanteuse, puis est descendue à Zaun.",
        adv: "Dans le silence, elle entendit la voix du cristal, chargée de mille ans d'histoire. Il l'aida à s'accorder aux foules ; elle remplit les plus grandes salles de Piltover. Cherchant ce qui lui manquait, elle chanta à Zaun et y découvrit la peur des [[barons-chimie|Barons de la chimie]] et la rancœur envers Piltover."
      },
      aujourdhui: {
        deb: "Elle chante maintenant entre les deux villes pour les rassembler.",
        adv: "Avec ses parents, elle transforma l'inhibiteur en plateforme qui amplifie son don, et chanta à l'[[entresol|Entresol]] devant les deux cités réunies. Vedette de Piltover et de Zaun, elle veut que chacun soit entendu, surtout ceux qui souffrent."
      }
    },
    nouvelles: [
      { slug: 'seraphine-color-story', titre: 'Salle comble', auteur: '', resume: "Racontée par Séraphine : elle écoute Piltover et Zaun « se répondre » et entend de nouveau la voix de son cristal, qu'elle continue d'essayer de comprendre." }
    ],
    relations: [],
    univers: ['Skarner'],
    flous: [
      "La biographie ne dit pas d'où vient exactement le cristal de Séraphine, au-delà du sang d'un Brackern ; Univers la lie à {{Skarner}}."
    ]
  },

  Vi: {
    slug: 'vi', region: 'piltover', faction: 'gendarmes-piltover',
    resume: {
      deb: "Vi est une ancienne cheffe de bande de Zaun, qui frappe avec d'énormes gantelets. Elle travaille maintenant avec la shérif Caitlyn pour faire régner l'ordre à Piltover.",
      adv: "Orpheline des rues de Zaun, Vi a formé sa propre bande, avec un code d'honneur. Lors d'un casse qui tournait mal, elle a retourné des gantelets contre une bande rivale pour sauver des mineurs. Après une disparition inexpliquée, elle est réapparue aux côtés de {{Caitlyn}}, dans les [[gendarmes-piltover|gendarmes]], avec des gantelets Hextech."
    },
    bio: {
      origines: {
        deb: "Vi se souvient peu de son enfance. Elle a grandi dans un orphelinat de Zaun et a appris à se défendre avec ses poings.",
        adv: "On ignore tout de ses parents. Pensionnaire de l'orphelinat de la Maison de l'Espoir, elle aurait été trouvée, selon un fouilleur de déchets, dans un couffin assez grand pour deux bébés, dans les ruines d'un laboratoire. Elle ne volait jamais ceux qui ne pouvaient se le permettre."
      },
      evenements: {
        deb: "Elle a monté sa propre bande. Pendant un casse, un allié a enfermé des mineurs. Vi a pris ses gantelets pour creuser un passage et les sauver.",
        adv: "Un patron de bar des Ruelles lui apprit la discipline. Pour un gros casse, elle s'allia aux Sicaires de la Scierie, dont le chef tua le propriétaire de la mine et enferma les ouvriers. Vi lui prit ses gantelets pulvérisateurs, malgré la douleur, et libéra les mineurs ; le lendemain, elle corrigea toute la bande."
      },
      aujourdhui: {
        deb: "Après avoir disparu un temps, elle est revenue comme partenaire de Caitlyn. Une criminelle aux cheveux bleus, Jinx, semble obsédée par elle.",
        adv: "Elle disparut pendant les grandes tensions entre Zaun et Piltover, puis réapparut en démantelant avec la shérif les Balafrés du Vieux Mordeur. Personne ne sait comment elle a rejoint Caitlyn ; la récente vague de crimes « personnels », liée à une semeuse de troubles aux cheveux bleus, alimente les rumeurs."
      }
    },
    nouvelles: [
      { slug: 'vi-color-story', titre: 'Interrogatoire', auteur: '', resume: "Au petit matin, Vi fait parler le voleur Devaki à sa manière : la menace de le faire passer pour un indic dans Zaun." },
      FETE
    ],
    relations: [
      { id: 'Caitlyn', type: 'allie', phrase: "Sa partenaire, la shérif de Piltover." },
      { id: 'Jinx', type: 'rival', phrase: "Jinx la provoque à chaque crime et semble obsédée par elle." }
    ],
    univers: ['Caitlyn', 'Jinx', 'Ekko'],
    flous: [
      "Les biographies de Vi et de Jinx laissent entendre un lien entre elles (le couffin pour deux bébés, l'obsession de Jinx), sans jamais dire qu'elles sont sœurs. Dans la série Arcane, elles le sont clairement (voir la section Arcane plus haut) ; nous ne l'ajoutons pas pour autant à la biographie du jeu.",
      "On ne sait pas comment Vi a rejoint les gendarmes."
    ]
  }
};
