export default {
  id: 'Tristana',
  roles: {
    adc: {
      identity: {
        deb: "Tristana est une <b>tireuse qui saute</b>. Sa portée grandit à chaque niveau, elle tire plus vite avec <kbd>A</kbd>, pose une <b>bombe</b> qui explose après quelques coups <kbd>E</kbd> et <b>saute</b> loin avec une roquette <kbd>Z</kbd>. Son ultime <kbd>R</kbd> <b>repousse</b> un ennemi.",
        adv: "Tireuse d'[[all-in]] et de [[push]] : «Charge explosive» cumule 4 autos puis explose. «Saut roquette» se recharge sur kill ou bombe pleine : [[reset]] en combat. «Tir à impact» repousse et sert à [[peel]] ou à renvoyer une cible vers ta tour. «Tir de précision» la rend longue portée en fin de partie. Sa [[win condition]] : pousser vite les tours, sauter sur les cibles basses et [[reset]]."
      },
      spells: {
        P: {
          deb: ["Ta portée augmente à chaque niveau. En fin de partie, tu tires de très loin.", "Jouer au contact en fin de partie : profite de ta portée et reste loin."],
          adv: ["«Tir de précision» : portée qui grandit par niveau. Faible tôt, longue tard.", "Coller la cible au niveau 18 : utilise ta portée."],
          kw: ["Portée qui grandit", "Reste loin tard"]
        },
        A: {
          deb: ["Tu tires plus vite pendant quelques secondes. Active-le avant un échange ou sur une tour.", "L'activer quand tu ne frappes rien : garde-le pour le combat."],
          adv: ["«Tir rapide» : [[AS]] temporaire. Charge la bombe plus vite.", "A en farm normal : garde-le pour le [[burst]] avec E."],
          kw: ["A : tir plus rapide", "Avec la bombe"]
        },
        Z: {
          deb: ["Tu sautes loin et ralentis à l'atterrissage. Il revient si tu tues un champion ou fais exploser une bombe pleine sur lui.", "Sauter pour attaquer sans kill assuré : garde-le pour fuir."],
          adv: ["«Saut roquette» : dash, [[slow]] d'atterrissage, reset sur kill/assist ou bombe pleine.", "Z d'engage sur une cible pleine : saute quand la bombe est pleine."],
          kw: ["Z : saut roquette", "Revient sur un kill"]
        },
        E: {
          deb: ["Tu poses une bombe sur un ennemi ou une tour. Chaque attaque la charge ; à quatre, elle explose fort.", "Poser la bombe puis ne plus attaquer : enchaîne quatre attaques."],
          adv: ["«Charge explosive» : bombe à 4 cumuls, explosion de zone. Excellente sur les tours.", "E sur un champion qui fuit : pose-la sur la tour à la place."],
          kw: ["E : bombe à quatre coups", "Aussi sur les tours"]
        },
        R: {
          deb: ["Un gros boulet qui repousse l'ennemi. Sert à repousser un plongeur ou à le renvoyer vers ta tour.", "Le repousser vers son équipe : vise pour qu'il parte vers la tienne."],
          adv: ["«Tir à impact» : knock-back, explosion de la bombe agrandie. [[Peel]] ou kill.", "R qui sauve l'ennemi : repousse-le seulement s'il s'éloigne de ses alliés."],
          kw: ["R : repousse l'ennemi", "Vers ta tour"]
        }
      },
      links: {
        deb: "Pose <kbd>E</kbd>, active <kbd>A</kbd>, attaque quatre fois. Si l'ennemi est bas, <kbd>Z</kbd> sur lui, puis <kbd>R</kbd> pour le finir.",
        adv: "E → A → 4 autos (explosion) → Z reset → R. En défense : R sur le plongeur."
      },
      combos: [
        { n: 'All-in', k: 'E A AA Z', deb: "Bombe, tir rapide, coups, saut.", adv: "E → A → autos → Z sur bombe pleine." },
        { n: 'Tour', k: 'E A', deb: "Bombe sur la tour.", adv: "E + A sur la tourelle." },
        { n: 'Défense', k: 'R Z', deb: "Repousse, saute loin.", adv: "R plongeur → Z fuite." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farm, bombe sur leur tireur avec ton support."],
          ["Niveaux 4 à 6", "Saute sur un ennemi bas."],
          ["Niveau 6", "Repousse les plongeurs."],
          ["Après 14:00", "Bombe sur les tours pour les prendre vite."]
        ],
        adv: [
          ["0 à 6", "[[All-in]] niveau 2-3 avec le support."],
          ["6 à 14", "[[Push]] tours à la bombe, [[drake]]."],
          ["14 à 25", "[[Reset]] au Z en [[teamfight]]."],
          ["25+", "Longue portée, R en [[peel]]."]
        ]
      },
      waves: [
        ["Pour pousser", "Bombe sur un sbire : elle tue les autres."],
        ["Sur une tour", "Bombe sur la tour et tir rapide."],
        ["Contre une ligne plus forte", "Farm et garde le saut."]
      ],
      spikes: {
        strong: "Niveau 2-3 et deux objets.",
        weak: "Niveaux 4 à 9 contre la longue portée.",
        list: [["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critiques forts", 3031], ["Trois objets", "Contre les tanks", 3036], ["Niveau 18", "Très longue portée"]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Sa portée te dépasse tôt. Farm et attends son erreur."],
          ["Draven", "Il gagne les échanges. Saute seulement s'il est bas."],
          ["Lucian", "Il te bat en duel court. Farm et prends les tours."],
          ["Varus", "Son poke te vide. Reste derrière les sbires."],
          ["Ashe", "Sa portée et ses ralentissements. Saute quand sa flèche est partie."]
        ],
        easy: [
          ["KogMaw", "Il est lent tôt : saute sur lui."],
          ["Jinx", "Elle n'a pas de fuite : bombe et saut."],
          ["Aphelios", "Il n'a pas de fuite : all-in."],
          ["Smolder", "Il est faible tôt : saute sur lui."],
          ["Sivir", "Elle doit bloquer ta bombe : pose-la après son bouclier."]
        ]
      },
      synergy: [
        ["Leona", "Elle étourdit : tu sautes et tu finis."],
        ["Nautilus", "Son crochet : bombe et saut."],
        ["Alistar", "Il projette : bombe pleine."],
        ["Rell", "Elle engage : tu suis au saut."]
      ],
      builds: [
        ["Pour les critiques", [3032], "Flèches des Yun Tal : vitesse d'attaque et critique."],
        ["Pour les dégâts", [3031], "Lame d'infini : critiques plus forts."],
        ["Contre des tanks", [3036], "Salutations de Dominik : pénétration."],
        ["Contre des assassins", [3026, 3046], "Ange gardien et Danseur fantôme."]
      ],
      teamfight: "Reste loin grâce à ta portée. Bombe sur la cible la plus proche, saute sur un ennemi bas pour récupérer le saut, et repousse le plongeur avec R.",
      mistakes: {
        deb: [
          ["Sauter sans kill", "Plus de fuite : garde-le."],
          ["Bombe sans attaques", "Elle n'explose pas : enchaîne quatre coups."],
          ["Repousser vers leur équipe", "Il est sauvé : vise vers ta tour."]
        ],
        adv: [
          ["Oublier les tours", "Ta force : bombe sur la tour."],
          ["Au contact tard", "Ta portée te protège : reste loin."],
          ["R en kill sans risque", "Garde-le pour le [[peel]] si besoin."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Repousse le premier plongeur avec R, puis saute loin."],
          ["Ils vont te harceler de loin.", "Farm et attends ton support."]
        ],
        adv: [
          ["Ils ont des tanks.", "Leur armure te ralentit : Dominik en troisième."],
          ["Ils ont du [[dive]].", "Ange gardien et R en [[peel]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Bombe avec ton support", "Garde le saut", "Farm prudemment"],
          mid: ["Bombe sur les tours", "Saute sur un ennemi bas"],
          late: ["Reste loin", "Repousse le plongeur"],
          keys: ["E : bombe à quatre coups", "Z : saut roquette", "R : repousse l'ennemi"]
        },
        adv: {
          early: ["All-in niveau 2", "Bombe pleine", "Push de tour"],
          mid: ["Yun Tal en premier", "Drake et tours"],
          late: ["Reset au Z", "Portée max"],
          keys: ["Z revient sur kill", "R en peel", "E sur les tours"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Tristana au milieu est une <b>assassine à distance</b>. Elle pose sa <b>bombe</b> sur le mage <kbd>E</kbd>, saute sur lui <kbd>Z</kbd>, et le finit avec son boulet <kbd>R</kbd>. Elle pousse aussi très vite les tours.",
        adv: "Tristana mid : contre les mages immobiles, son combo E → A → Z → R tue au niveau 6. Elle [[roam]] après avoir poussé et détruit les plaques de tour avec E. Sa [[win condition]] : [[snowball]] tôt contre un mage, puis [[split push]] rapide avec la bombe."
      },
      spells: {
        P: {
          deb: ["Ta portée grandit avec tes niveaux. Au milieu, tu montes vite de niveau : tu dépasses vite la portée des assassins.", "Combattre au contact d'un assassin : utilise ta portée pour le tenir loin."],
          adv: ["«Tir de précision» : au mid, les niveaux arrivent vite, la portée suit.", "Ignorer ta portée contre un mage : tu peux le toucher de loin."],
          kw: ["Portée qui grandit vite", "Tiens-le loin"]
        },
        A: {
          deb: ["Tir rapide pour charger ta bombe vite sur le mage.", "L'activer sans bombe : pose E d'abord."],
          adv: ["«Tir rapide» : [[AS]] pour remplir la bombe en 4 autos.", "A sans E : la bombe fait le [[burst]]."],
          kw: ["A : charge la bombe", "Après E"]
        },
        Z: {
          deb: ["Tu sautes sur le mage quand ta bombe est presque pleine. Si tu le tues, le saut revient.", "Sauter avant la bombe : remplis-la d'abord."],
          adv: ["«Saut roquette» : engage sur bombe pleine, [[reset]] sur kill. Ton [[roam]] aussi.", "Z dans la tour ennemie sans kill : garde-le pour fuir."],
          kw: ["Z : saute sur le mage", "Bombe pleine d'abord"]
        },
        E: {
          deb: ["Ta bombe sur le mage : quatre coups et elle explose. Pose-la aussi sur les sbires pour pousser.", "Garder la bombe pour le mage en ligne : utilise-la sur la vague puis la tour."],
          adv: ["«Charge explosive» : [[burst]] sur le mage et [[waveclear]]. Plaques de tour rapides.", "E toujours sur le champion : pense aux plaques."],
          kw: ["E : bombe sur le mage", "Et sur les tours"]
        },
        R: {
          deb: ["Ton boulet finit le mage. Repousse-le seulement s'il fuit vers toi ou s'il te saute dessus.", "Le repousser loin alors qu'il est presque mort : finis-le au contact."],
          adv: ["«Tir à impact» : finisseur et [[peel]] contre les assassins.", "R qui renvoie la cible hors de portée : vise vers ta tour."],
          kw: ["R : finis le mage", "Ou repousse l'assassin"]
        }
      },
      links: {
        deb: "Bombe <kbd>E</kbd> sur le mage, <kbd>A</kbd>, attaques. Bombe presque pleine : <kbd>Z</kbd> sur lui, puis <kbd>R</kbd>.",
        adv: "E → A → autos → Z → R finisseur. Puis E sur la tour."
      },
      combos: [
        { n: 'Assassinat', k: 'E A Z R', deb: "Bombe, tir, saut, boulet.", adv: "E → A → Z → R." },
        { n: 'Push', k: 'E A', deb: "Bombe sur la vague.", adv: "E sbire → A → tour." },
        { n: 'Défense', k: 'R Z', deb: "Repousse, saute.", adv: "R assassin → Z fuite." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Bombe sur la vague et harcèle le mage."],
          ["Niveaux 4 à 6", "Saute sur lui quand la bombe est pleine."],
          ["Niveau 6", "Combo complet avec le boulet."],
          ["Après 14:00", "Pousse les tours sur le côté."]
        ],
        adv: [
          ["0 à 6", "[[Push]] et plaques à la bombe."],
          ["6 à 14", "[[Roam]] au Z, kills."],
          ["14 à 25", "[[Split push]] rapide."],
          ["25+", "Longue portée et [[peel]]."]
        ]
      },
      waves: [
        ["Pour pousser", "Bombe sur un sbire au centre de la vague."],
        ["Contre un assassin", "Garde saut et boulet."],
        ["Avant un roam", "Pousse avec la bombe."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les mages de contrôle.",
        list: [["Niveau 6", "Combo complet"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critiques forts", 3031], ["Trois objets", "Contre les tanks", 3036]]
      },
      matchups: {
        hard: [
          ["Malzahar", "Son ultime t'arrête. Saute quand il est en recharge."],
          ["Lissandra", "Elle te gèle à l'arrivée. Saute après son ultime."],
          ["Syndra", "Elle te repousse. Saute quand son étourdissement est parti."],
          ["Galio", "Il résiste et te provoque. Pousse et roam."],
          ["Annie", "Son étourdissement t'arrête. Saute quand il n'est pas chargé."]
        ],
        easy: [
          ["Veigar", "Il est lent : bombe et saut."],
          ["Xerath", "Il est immobile : saute sur lui."],
          ["Velkoz", "Il est fragile : combo complet."],
          ["Lux", "Elle n'a pas de fuite : saute après sa racine."],
          ["Ziggs", "Il est fragile : saut et bombe."]
        ]
      },
      synergy: [
        ["JarvanIV", "Il enferme : bombe et saut."],
        ["Elise", "Son cocon : combo complet."],
        ["Nocturne", "Il plonge : tu suis."],
        ["Vi", "Elle verrouille : tu finis."]
      ],
      builds: [
        ["Pour le burst", [3032], "Flèches des Yun Tal : bombe plus rapide."],
        ["Pour les dégâts", [3031], "Lame d'infini : critiques forts."],
        ["Contre des tanks", [3036], "Dominik : pénétration."],
        ["Contre des assassins", [3026], "Ange gardien : seconde vie."]
      ],
      teamfight: "Reste loin et bombe le plus proche. Saute sur une cible basse pour récupérer le saut et repousse l'assassin qui plonge.",
      mistakes: {
        deb: [
          ["Sauter avant la bombe", "Pas assez de dégâts : remplis-la d'abord."],
          ["Oublier les tours", "Ton atout : bombe sur la tour."],
          ["Repousser loin un ennemi bas", "Il survit : finis-le au contact."]
        ],
        adv: [
          ["Z dans leur tour", "Plus de fuite : garde-le."],
          ["R mal orienté", "Il s'échappe : vise pour l'envoyer vers ta tour."],
          ["Rester mid tard", "[[Split push]] sur le côté."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Repousse le premier plongeur avec R, puis saute loin."],
          ["Ils vont te contrôler.", "Ils t'arrêtent en l'air : saute après leur contrôle."]
        ],
        adv: [
          ["Ils ont des tanks.", "Achète Dominik pour percer leur armure."],
          ["Ils ont du [[CC]].", "Ange gardien et reste hors de leur portée."]
        ]
      },
      compact: {
        deb: {
          early: ["Bombe sur la vague", "Harcèle le mage", "Garde le saut"],
          mid: ["Combo au niveau 6", "Pousse les tours"],
          late: ["Reste loin", "Repousse l'assassin"],
          keys: ["E : bombe sur le mage", "Z : saute sur le mage", "R : finis le mage"]
        },
        adv: {
          early: ["Push et plaques", "Burst au niveau 6", "Roam au Z"],
          mid: ["Yun Tal en premier", "Split push"],
          late: ["Portée max", "R en peel"],
          keys: ["Bombe pleine puis Z", "Reset sur kill", "Tours à la bombe"]
        }
      }
    }
  }
};
