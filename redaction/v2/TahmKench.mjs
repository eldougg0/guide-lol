export default {
  id: 'TahmKench',
  roles: {
    top: {
      identity: {
        deb: "Tahm Kench est un <b>tank glouton</b>. Il fouette avec sa langue pour ralentir et se soigner <kbd>A</kbd>, garde une partie des dégâts reçus pour les changer en <b>bouclier</b> <kbd>E</kbd>, et peut <b>avaler</b> un ennemi touché trois fois <kbd>R</kbd>. Il plonge sous terre pour réapparaître plus loin <kbd>Z</kbd>.",
        adv: "[[Tank]] de duel : «Goût acquis» rend ses autos plus fortes selon ses PV max et cumule des marques ; à 3 marques, «Dévoration» avale l'ennemi. «Coup de langue» [[slow]] et soigne. «Peau épaisse» stocke les dégâts subis en santé grise convertible en [[shield]]. «Plongée abyssale» projette en l'air à l'arrivée. Sa [[win condition]] : gagner les duels longs et avaler les combattants au contact."
      },
      spells: {
        P: {
          deb: ["Tes coups font plus de dégâts selon ta vie max. Chaque coup ou sort pose une marque ; à trois marques, tu peux avaler l'ennemi.", "Abandonner l'échange à deux marques : place un dernier coup pour la troisième."],
          adv: ["«Goût acquis» : dégâts selon PV max, 3 cumuls ouvrent «Dévoration» sur un ennemi.", "Perdre le compte des marques : regarde l'icône au-dessus de l'ennemi."],
          kw: ["Trois marques : avale", "Compte les marques"]
        },
        A: {
          deb: ["Ta langue frappe le premier ennemi touché, le ralentit et pose une marque. Sur un champion, tu te soignes.", "La lancer à travers les sbires : vise un angle libre."],
          adv: ["«Coup de langue» : [[slow]], marque et soin sur champion. Ton outil d'échange principal.", "A gaspillée en farm : garde-la pour poser une marque."],
          kw: ["A : langue qui ralentit", "Pose une marque"]
        },
        Z: {
          deb: ["Tu plonges sous terre et ressors à l'endroit choisi, en projetant en l'air les ennemis autour. Sert à engager ou fuir.", "Plonger au milieu d'eux sans marques : pose deux marques avant pour avaler ensuite."],
          adv: ["«Plongée abyssale» : repositionnement longue portée + knock-up de zone. Ton [[engage]] ou ta fuite.", "Z d'engage sans suite : garde-la pour fuir un [[gank]]."],
          kw: ["Z : plonge et ressors", "Engage ou fuite"]
        },
        E: {
          deb: ["Une partie des dégâts que tu reçois devient de la vie grise. Active E pour la changer en bouclier, sinon elle revient doucement hors combat.", "L'activer trop tôt : attends d'avoir beaucoup de vie grise."],
          adv: ["«Peau épaisse» : stocke les dégâts, conversion en [[shield]] à l'activation. Plus il y a de dégâts, plus il est gros.", "Garder la vie grise jusqu'à la mort : active-la avant le gros coup ennemi."],
          kw: ["E : dégâts en bouclier", "Attends la vie grise"]
        }
        ,
        R: {
          deb: ["Avec trois marques, tu <b>avales</b> un ennemi pendant quelques secondes et tu lui fais des dégâts. Tu peux aussi avaler un allié pour le protéger.", "Avaler un ennemi pour l'emmener vers sa tour : marche vers la tienne."],
          adv: ["«Dévoration» : avale un ennemi marqué 3 fois ou protège un allié. Recrache vers ton équipe.", "Dévorer un allié en pleine forme : garde-le pour un allié en danger."],
          kw: ["R : avale l'ennemi", "Ou protège un allié"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur l'ennemi, puis attaques pour trois marques. <kbd>R</kbd> pour l'avaler. Quand tu as pris des coups, <kbd>E</kbd> pour un bouclier.",
        adv: "A → autos (3 marques) → R → marche → recrache. E après son [[burst]]."
      },
      combos: [
        { n: 'Avaler', k: 'A AA AA R', deb: "Langue, deux coups, avale.", adv: "A + 2 autos → R." },
        { n: 'Engagement', k: 'Z A R', deb: "Plonge, langue, avale.", adv: "Z → A → auto → R." },
        { n: 'Défense', k: 'E', deb: "Bouclier après les coups.", adv: "E après leur [[burst]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Langue et coups pour trois marques."],
          ["Niveaux 4 à 6", "Bouclier après avoir pris des coups."],
          ["Niveau 6", "Avale-le et marche vers ta tour."],
          ["Après 14:00", "Protège ton carry en l'avalant si besoin."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] long, [[sustain]] A."],
          ["6 à 14", "R + marche vers la tour, [[tower dive]] défensif."],
          ["14 à 25", "[[Frontline]] et [[peel]] du carry."],
          ["25+", "R allié sur le carry plongé."]
        ]
      },
      waves: [
        ["Pour échanger", "Langue quand il prend un sbire."],
        ["Contre un adversaire à distance", "Laisse la vague près de ta tour."],
        ["Après un kill", "Pousse et prends des plaques."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les adversaires qui gardent la distance.",
        list: [["Niveau 6", "Avale l'ennemi"], ["Premier objet", "PV qui montent", 3084], ["Deux objets", "Contre les attaques", 3075], ["Trois objets", "Soins renforcés", 3065]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance et ses dégâts fixes ignorent tes PV. Farm à ta tour."],
          ["Fiora", "Sa parade bloque ta langue. Lance-la après sa parade."],
          ["Gwen", "Sa brume t'empêche de l'avaler. Attends qu'elle en sorte."],
          ["Mordekaiser", "Son ultime te coupe des tiens. Bouclier dès qu'il te prend."],
          ["Illaoi", "Ses tentacules te punissent. Esquive son coup d'esprit et reste loin des tentacules."]
        ],
        easy: [
          ["Irelia", "Elle se colle : trois marques vite et avale-la."],
          ["Riven", "Ses combos remplissent ta vie grise : bouclier puis avale-la."],
          ["Yasuo", "Il doit venir au contact : langue et avale."],
          ["Yone", "Il fonce : avale-le pendant son retour."],
          ["Tryndamere", "Son ultime ne t'empêche pas de l'avaler : avale-le à la fin."]
        ]
      },
      synergy: [
        ["JarvanIV", "Il engage : tu avales sa cible."],
        ["XinZhao", "Il colle la cible : tes marques montent vite."],
        ["Vi", "Elle verrouille : avale et recrache vers elle."],
        ["Orianna", "Sa boule sur toi : ta plongée l'emmène."]
      ],
      builds: [
        ["Pour les duels", [3084], "Cœuracier : PV et dégâts qui montent."],
        ["Contre des dégâts physiques", [3075, 3143], "Cotte et Présage : contre les autos et les soins."],
        ["Contre des mages", [4401, 3111], "Force de la nature et Sandales : résistance magique."],
        ["Pour tenir", [3065], "Visage spirituel : soins et bouclier renforcés."]
      ],
      teamfight: "Reste devant et protège ton carry. Avale un plongeur marqué ou ton carry en danger. Bouclier quand ta vie grise est haute.",
      mistakes: {
        deb: [
          ["Échange à deux marques", "Il te manque la troisième : un coup de plus."],
          ["Bouclier trop tôt", "Il est petit : attends la vie grise."],
          ["Avaler vers sa tour", "Tu meurs : marche vers la tienne."]
        ],
        adv: [
          ["Z d'engage sans fuite", "Tu restes coincé : garde-la contre le [[gank]]."],
          ["R allié inutile", "Il sert à sauver : garde-le pour le carry."],
          ["Langue en farm", "Pas de marque : garde-la pour lui."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Farm à ta tour, plonge quand il approche."],
          ["Ils vont plonger sur ton carry.", "Avale ton carry pour le protéger."]
        ],
        adv: [
          ["Ils ont des dégâts fixes.", "Ta vie ne te protège pas : échanges courts et bouclier tôt."],
          ["Ils ont du [[dive]].", "R allié et E en [[peel]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois marques", "Bouclier après les coups", "Langue pour te soigner"],
          mid: ["Avale et marche", "Pousse après un kill"],
          late: ["Protège ton carry", "Reste devant"],
          keys: ["A : langue qui ralentit", "E : dégâts en bouclier", "R : avale l'ennemi"]
        },
        adv: {
          early: ["Trade long", "Sustain A", "E après burst"],
          mid: ["R vers la tour", "Cœuracier en premier"],
          late: ["Frontline devant l'équipe", "R allié en peel"],
          keys: ["Trois cumuls", "Z engage ou fuite", "Vie grise convertie"]
        }
      }
    },
    support: {
      identity: {
        deb: "Tahm Kench support <b>protège</b> son tireur en l'<b>avalant</b> <kbd>R</kbd> pour le mettre à l'abri, puis le recrache plus loin. Il ralentit avec sa langue <kbd>A</kbd>, plonge pour engager <kbd>Z</kbd> et change les dégâts reçus en bouclier <kbd>E</kbd>.",
        adv: "Support tank de [[peel]] : «Dévoration» sur un allié annule un [[CC]] imminent ou un [[burst]] et le déplace. Sur un ennemi marqué 3 fois, c'est un [[pick]]. «Plongée abyssale» permet des [[roam]] et un [[engage]] surprise. Sa [[win condition]] : rendre son [[ADC]] intuable et avaler les ennemis isolés."
      },
      spells: {
        P: {
          deb: ["Tes coups posent des marques sur les ennemis. À trois, tu peux les avaler. En support, harcèle leur tireur pour les poser.", "Harceler les sbires : laisse-les à ton tireur, vise leur tireur."],
          adv: ["«Goût acquis» : cumule sur leur [[ADC]] via A et autos. 3 cumuls = [[pick]].", "Oublier de cumuler en ligne : chaque A sur leur tireur compte."],
          kw: ["Marques sur leur tireur", "Trois : avale"]
        },
        A: {
          deb: ["Ta langue ralentit l'ennemi touché et te soigne. Utilise-la sur leur tireur ou leur support.", "La lancer sur les sbires : vise un champion."],
          adv: ["«Coup de langue» : [[slow]] et marque, longue portée. [[Peel]] sur le plongeur.", "A d'ouverture sans suite : garde-la contre leur [[engage]]."],
          kw: ["A : ralentis le plongeur", "Vise un champion"]
        },
        Z: {
          deb: ["Tu plonges et ressors plus loin, en projetant les ennemis. Va aider le milieu ou engage sur leur tireur.", "Plonger sans ton tireur : attends qu'il puisse suivre."],
          adv: ["«Plongée abyssale» : [[roam]] rapide et [[engage]] de zone.", "Z en [[roam]] sans [[vision]] : vérifie leur jungler."],
          kw: ["Z : plonge pour aider", "Avec ton tireur"]
        },
        E: {
          deb: ["Les dégâts que tu prends deviennent un bouclier si tu actives E. Mets-toi devant ton tireur pour encaisser.", "Le garder trop longtemps : active-le avant de mourir."],
          adv: ["«Peau épaisse» : santé grise convertible en [[shield]]. Encaisse à la place de l'[[ADC]].", "E avant d'avoir encaissé : il est minuscule."],
          kw: ["E : bouclier des dégâts", "Devant ton tireur"]
        },
        R: {
          deb: ["Tu peux avaler ton tireur pour le protéger, puis le recracher en sécurité. Sur un ennemi marqué trois fois, tu l'avales pour l'emmener.", "Avaler ton tireur trop tôt : attends l'étourdissement ou le gros coup ennemi."],
          adv: ["«Dévoration» : allié = [[peel]] absolu contre [[CC]] ; ennemi = [[pick]].", "R allié pendant que ton [[ADC]] fait ses dégâts : attends le danger."],
          kw: ["R : avale ton tireur", "Contre le gros coup"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur leur tireur, puis attaques. Quand ils sautent sur ton tireur, <kbd>R</kbd> pour l'avaler et recule.",
        adv: "A → autos (cumuls) → R ennemi. En défense : R allié sur le [[CC]] → E → A sur le plongeur."
      },
      combos: [
        { n: 'Sauvetage', k: 'R E', deb: "Avale ton tireur, bouclier.", adv: "R allié → E → marche." },
        { n: 'Prise', k: 'A AA R', deb: "Langue, coup, avale.", adv: "A → autos → R ennemi." },
        { n: 'Engagement', k: 'Z A', deb: "Plonge, langue.", adv: "Z → A → autos." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Langue sur leur tireur."],
          ["Niveaux 4 à 6", "Plonge pour aider le milieu."],
          ["Niveau 6", "Avale ton tireur s'il est en danger."],
          ["Après 14:00", "Reste avec ton tireur et protège-le."]
        ],
        adv: [
          ["0 à 6", "Cumuls sur l'[[ADC]], [[pick]] niveau 3."],
          ["6 à 14", "[[Roam]] Z, [[drake]]."],
          ["14 à 25", "[[Peel]] et R allié."],
          ["25+", "Frontline, R sur le carry."]
        ]
      },
      waves: [
        ["Pour échanger", "Langue quand leur tireur prend un sbire."],
        ["Contre un support de poke", "Reste devant ton tireur pour encaisser."],
        ["Avant un roam", "Dis à ton tireur de reculer."]
      ],
      spikes: {
        strong: "Niveau 3 et niveau 6.",
        weak: "Contre les supports qui gardent la distance.",
        list: [["Niveau 6", "Avale un allié"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "PV qui montent", 3084], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Morgana", "Son bouclier bloque tes marques. Attends qu'elle le lance."],
          ["Janna", "Elle repousse ta plongée. Attends sa tornade avant."],
          ["Lulu", "Elle te transforme. Avale ton tireur avant sa métamorphose."],
          ["Zyra", "Ses plantes te harcèlent. Reste derrière les sbires."],
          ["Brand", "Il te brûle de loin. Plonge sur lui quand il avance."]
        ],
        easy: [
          ["Pyke", "Il attire ton tireur : avale ton tireur avant la prise."],
          ["Blitzcrank", "Son grappin est annulé : avale ton allié attrapé."],
          ["Thresh", "Sa chaîne est annulée : avale ton tireur."],
          ["Nautilus", "Son crochet est annulé : avale ton allié."],
          ["Rakan", "Il entre au contact : langue et avale-le."]
        ]
      },
      synergy: [
        ["Draven", "Il va loin : avale-le pour le sauver."],
        ["Vayne", "Elle doit survivre : tu la protèges."],
        ["Kaisa", "Elle plonge : avale-la à la sortie."],
        ["Aphelios", "Il n'a pas de fuite : tu en es une."]
      ],
      builds: [
        ["Contre une équipe qui plonge", [3190], "Médaillon de l'Iron Solari : bouclier de groupe."],
        ["Pour tenir", [3084], "Cœuracier : PV et dégâts."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques : contre les autos."],
        ["Contre des mages", [4401, 3111], "Force de la nature et Sandales : résistance magique."]
      ],
      teamfight: "Colle ton tireur. Quand ils le plongent ou l'étourdissent, avale-le. Langue sur le plongeur et bouclier quand ta vie grise est haute.",
      mistakes: {
        deb: [
          ["Avaler ton tireur trop tôt", "Il ne fait plus de dégâts : attends le danger."],
          ["Plonger sans ton tireur", "Seul, tu ne tues rien : attends-le."],
          ["Prendre les sbires", "Ton tireur en a besoin : laisse-les."]
        ],
        adv: [
          ["E avant d'encaisser", "Il est minuscule : attends la vie grise."],
          ["Roam sans vision", "Leur jungler t'attend : balise d'abord."],
          ["R ennemi au lieu de peel", "Ton [[ADC]] meurt : protège d'abord."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont attraper ton tireur.", "Avale-le dès qu'il est attrapé."],
          ["Ils vont te harceler.", "Reste devant ton tireur pour encaisser à sa place."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "R allié avant le [[CC]]."],
          ["Ils ont du [[poke]].", "Plonge sur eux au niveau 3."]
        ]
      },
      compact: {
        deb: {
          early: ["Langue sur leur tireur", "Laisse les sbires", "Devant ton tireur"],
          mid: ["Plonge pour aider", "Avale ton tireur"],
          late: ["Colle ton tireur", "Bouclier quand blessé"],
          keys: ["A : ralentis le plongeur", "R : avale ton tireur", "E : bouclier des dégâts"]
        },
        adv: {
          early: ["Cumuls sur l'ADC", "Pick niveau 3", "E après burst"],
          mid: ["Roam Z", "Médaillon en premier"],
          late: ["Peel absolu", "R sur le carry"],
          keys: ["R allié contre CC", "Z engage surprise", "A slow longue portée"]
        }
      }
    }
  }
};
