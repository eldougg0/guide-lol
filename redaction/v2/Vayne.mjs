export default {
  id: 'Vayne',
  roles: {
    top: {
      identity: {
        deb: "Vayne en haut est une <b>chasseuse à distance</b> sur une ligne de combattants. Elle roule pour esquiver et frapper fort <kbd>A</kbd>. Sa troisième attaque sur la même cible fait des <b>dégâts fixes</b> selon sa vie max <kbd>Z</kbd>. Elle <b>repousse</b> un ennemi, et s'il percute un mur, il est <b>étourdi</b> <kbd>E</kbd>.",
        adv: "Vayne top : contre-pick des combattants de mêlée et des tanks. «Condamnation» contre un mur de la ligne punit chaque [[engage]]. «Carreaux d'argent» fait des dégâts bruts en % PV max : les tanks fondent. Faible aux [[gank]] et aux contrôles à distance. Sa [[win condition]] : gagner la ligne en [[kite]], puis [[split push]] imbattable en duel."
      },
      spells: {
        P: {
          deb: ["Tu cours plus vite vers les ennemis proches. Utile pour rattraper.", "Poursuivre trop loin : reste près de ta tour."],
          adv: ["«Chasseresse nocturne» : [[MS]] vers les champions.", "Poursuite sous leur tour : arrête-toi."],
          kw: ["Vitesse vers l'ennemi", "Ne poursuis pas loin"]
        },
        A: {
          deb: ["Tu roules et ta prochaine attaque frappe plus fort. Roule loin du combattant après l'avoir frappé.", "Rouler vers lui : roule de côté ou en arrière."],
          adv: ["«Roulade» : reset d'auto, repositionnement. [[Kite]] contre la mêlée.", "A vers l'ennemi en ligne : garde la distance."],
          kw: ["A : roule et frappe", "Garde la distance"]
        },
        Z: {
          deb: ["Toutes les trois attaques sur la même cible, gros dégâts fixes. Parfait contre les tanks du haut.", "Changer de cible : reste sur la même pour le troisième coup."],
          adv: ["«Carreaux d'argent» : dégâts bruts en % PV max au 3e coup.", "Duel sans compter : place le 3e coup avant qu'il recule."],
          kw: ["Z : troisième coup fixe", "Même cible"]
        },
        E: {
          deb: ["Tu tires un gros carreau qui repousse. Contre un mur, il est étourdi. Les murs de la ligne du haut sont proches : sers-t'en.", "Le repousser loin des murs : place-toi pour le pousser vers un mur."],
          adv: ["«Condamnation» : knock-back, [[stun]] contre un mur. Coupe chaque [[engage]].", "E pour attaquer au lieu de te défendre : garde-la contre son [[engage]]."],
          kw: ["E : contre un mur", "Garde-la contre son engage"]
        }
        ,
        R: {
          deb: ["Tu frappes plus fort, et ta roulade te rend invisible un instant. Pour un duel ou un combat.", "Le lancer sans duel : garde-le pour un vrai combat."],
          adv: ["«Combat ultime» : AD, roulade invisible et plus fréquente. Gagne les duels en [[split push]].", "R contre du [[CC]] de zone : attends qu'ils l'utilisent."],
          kw: ["R : duel renforcé", "Roulade invisible"]
        }
      },
      links: {
        deb: "Attaque deux fois, roule <kbd>A</kbd> en arrière et frappe. S'il fonce, <kbd>E</kbd> contre un mur.",
        adv: "Auto → auto → A (3e coup) → recul. E mur sur l'[[engage]]. R en duel."
      },
      combos: [
        { n: 'Échange', k: 'AA AA A', deb: "Deux coups, roulade.", adv: "Auto → auto → A." },
        { n: 'Défense', k: 'E', deb: "Repousse contre un mur.", adv: "E mur → [[stun]]." },
        { n: 'Duel', k: 'R A E', deb: "Ultime, roulade, repousse.", adv: "R → A invisible → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Frappe-le et recule."],
          ["Niveaux 4 à 6", "Garde E contre son attaque."],
          ["Niveau 6", "Duel avec l'ultime."],
          ["Après 14:00", "Pousse sur le côté."]
        ],
        adv: [
          ["0 à 6", "[[Kite]], E défensif."],
          ["6 à 14", "[[Split push]], duels au R."],
          ["14 à 25", "[[Split push]] et tours."],
          ["25+", "Duels et [[pick]]."]
        ]
      },
      waves: [
        ["Contre un combattant", "Frappe et recule."],
        ["Contre leur jungler", "Reste près de ta tour."],
        ["Pour pousser", "Pousse quand leur jungler est loin."]
      ],
      spikes: {
        strong: "Deux objets et au-delà.",
        weak: "Contre les gank et les contrôles.",
        list: [["Premier objet", "Dégâts en % PV", 3153], ["Deux objets", "Coups doublés", 3124], ["Trois objets", "Vitesse", 3046], ["Niveau 6", "Duel renforcé"]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son ultime t'attrape. Garde A pour l'esquiver."],
          ["Pantheon", "Il t'étourdit. Reste loin et E contre son saut."],
          ["Teemo", "Il t'aveugle. Attaque après la fléchette."],
          ["Quinn", "Elle t'aveugle et te harcèle. Farm."],
          ["Kennen", "Il t'étourdit de loin. Farm à ta tour."]
        ],
        easy: [
          ["Garen", "Il fonce : E contre un mur."],
          ["Darius", "Il doit venir au contact : kite."],
          ["Sion", "Tank lent : troisième coup."],
          ["Ornn", "Tank lent : troisième coup."],
          ["Nasus", "Il est lent : kite."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène : troisième coup."],
        ["Lulu", "Son ultime te garde en vie."],
        ["Orianna", "Son bouclier te protège."],
        ["Janna", "Elle repousse les plongeurs."]
      ],
      builds: [
        ["Contre des tanks", [3153], "Lame du roi déchu : % PV."],
        ["Pour les attaques", [3124], "Guinsoo : coups doublés."],
        ["Pour le split push", [3046], "Danseur fantôme : vitesse."],
        ["Contre des assassins", [3026, 3031], "Ange gardien ou Lame d'infini."]
      ],
      teamfight: "Pousse sur le côté plutôt que de te battre à cinq. Si tu rejoins, reste derrière et repousse les plongeurs.",
      mistakes: {
        deb: [
          ["Rouler vers lui", "Il te tape : roule loin."],
          ["E loin des murs", "Pas d'étourdissement : place-toi."],
          ["Pousser sans vision", "Le jungler te tue : pose une balise avant d'avancer."]
        ],
        adv: [
          ["E pour attaquer", "Plus de défense : garde-la."],
          ["Changer de cible", "Pas de troisième coup : finis-le sur la même cible."],
          ["Combat à cinq", "Tu fonds face à eux : pousse sur le côté."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Recule près d'un mur et repousse-les contre lui avec E."],
          ["Ils vont te ganker.", "Reste près de ta tour."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "Achète l'Ange gardien et reste loin de leur contrôle."],
          ["Ils ont des tanks.", "Roi déchu et troisièmes coups : tu les fais fondre."]
        ]
      },
      compact: {
        deb: {
          early: ["Frappe et recule", "Garde E", "Reste près de la tour"],
          mid: ["Duel avec l'ultime", "Pousse sur le côté"],
          late: ["Split push", "Repousse les plongeurs"],
          keys: ["A : roule et frappe", "E : contre un mur", "Z : troisième coup fixe"]
        },
        adv: {
          early: ["Kite en reculant", "E défensive", "Vision contre gank"],
          mid: ["Split push", "Roi déchu en premier"],
          late: ["Duels sur le côté", "Pick isolé"],
          keys: ["Brut en % PV", "Murs de ligne", "R invisible"]
        }
      }
    },
    adc: {
      identity: {
        deb: "Vayne en bas est une <b>tireuse de fin de partie</b>. Faible au début, elle devient très forte avec ses objets. Ses <b>trois coups</b> font des dégâts fixes <kbd>Z</kbd>, elle roule pour frapper fort <kbd>A</kbd>, repousse les plongeurs contre les murs <kbd>E</kbd> et devient <b>invisible</b> en roulant pendant son ultime <kbd>R</kbd>.",
        adv: "Vayne bot : [[hypercarry|carry]] de [[scaling]] et anti-tank. Courte portée : ligne difficile contre les tireurs de poke. «Condamnation» est son [[peel]] principal contre les plongeurs. Sa [[win condition]] : survivre la ligne avec un support protecteur, puis [[kite]] en [[teamfight]] avec R."
      },
      spells: {
        P: {
          deb: ["Tu cours plus vite vers les ennemis. Sers-t'en pour te replacer pendant le combat.", "Foncer seule vers eux : reste derrière ton équipe."],
          adv: ["«Chasseresse nocturne» : [[MS]], repositionnement en combat.", "Poursuite en solo : reste avec l'équipe."],
          kw: ["Vitesse en combat", "Reste avec l'équipe"]
        },
        A: {
          deb: ["Roulade pour te replacer et frapper plus fort. En combat, roule entre deux coups.", "Rouler sur leur groupe : roule de côté."],
          adv: ["«Roulade» : reset d'auto, [[kite]]. Invisible en R.", "A vers l'avant en combat : roule de côté."],
          kw: ["A : roule entre les coups", "Sur le côté"]
        },
        Z: {
          deb: ["Le troisième coup sur une même cible fait de gros dégâts fixes. Les tanks fondent.", "Changer de cible : reste sur la plus proche."],
          adv: ["«Carreaux d'argent» : brut en % PV max, anti-tank.", "Cibles changées sans arrêt : finis tes trois coups."],
          kw: ["Z : dégâts fixes", "Trois coups"]
        },
        E: {
          deb: ["Repousse le plongeur loin de toi. Contre un mur, il est étourdi.", "L'utiliser pour attaquer : garde-la contre ceux qui sautent."],
          adv: ["«Condamnation» : [[peel]] personnel, [[stun]] au mur.", "E sur un tank qui ne te menace pas : garde-la pour l'assassin."],
          kw: ["E : repousse le plongeur", "Garde-la pour lui"]
        },
        R: {
          deb: ["Dégâts en plus et roulade invisible. Lance-le au début du combat.", "Le lancer seule : avec ton équipe."],
          adv: ["«Combat ultime» : AD, roulade invisible, [[MS]]. [[Teamfight]].", "R tard : lance-le dès l'[[engage]]."],
          kw: ["R : roulade invisible", "Au début du combat"]
        }
      },
      links: {
        deb: "Frappe deux fois, roule <kbd>A</kbd>, frappe. Si un ennemi plonge, <kbd>E</kbd>. En combat, <kbd>R</kbd> puis roulades.",
        adv: "Auto → auto → A → auto. E sur le plongeur. R → A invisible."
      },
      combos: [
        { n: 'Échange', k: 'AA A AA', deb: "Coup, roulade, coup.", adv: "Auto → A → auto." },
        { n: 'Défense', k: 'E A', deb: "Repousse, roule.", adv: "E → A recul." },
        { n: 'Combat', k: 'R A AA', deb: "Ultime, roulade, coups.", adv: "R → A invisible → autos." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farm près de ta tour."],
          ["Niveaux 4 à 6", "Laisse ton support protéger."],
          ["Niveau 6", "Ultime en combat avec ton équipe."],
          ["Après 14:00", "Reste derrière, frappe le plus proche."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et survie."],
          ["6 à 14", "[[Farm]], objets."],
          ["14 à 25", "[[Teamfight]] au R."],
          ["25+", "[[Carry]] anti-tank."]
        ]
      },
      waves: [
        ["Contre un duo de poke", "Laisse la vague près de ta tour."],
        ["Pour farmer", "Roulade pour un dernier coup."],
        ["Avant un combat", "Garde E pour repousser le plongeur."]
      ],
      spikes: {
        strong: "Deux et trois objets.",
        weak: "Niveaux 1 à 6.",
        list: [["Premier objet", "Dégâts en % PV", 3153], ["Deux objets", "Coups doublés", 3124], ["Trois objets", "Vitesse", 3046], ["Quatre objets", "Critiques", 3031]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Sa portée te harcèle. Farm à ta tour."],
          ["Draven", "Il te tue tôt. Farm et attends."],
          ["Ashe", "Elle te ralentit de loin. Farm."],
          ["Jhin", "Il t'immobilise de loin. Évite ses pièges."],
          ["Varus", "Il te harcèle. Reste derrière les sbires."]
        ],
        easy: [
          ["Twitch", "Il est fragile : E quand il sort."],
          ["KogMaw", "Il est lent : roulade et coups."],
          ["Aphelios", "Il n'a pas de fuite : duel tard."],
          ["Smolder", "Il est faible tôt : farm à égalité."],
          ["Nilah", "Elle doit venir au contact : E contre un mur."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime te garde en vie."],
        ["Yuumi", "Elle te suit et te soigne."],
        ["Taric", "Son ultime : invincible."],
        ["Braum", "Il bloque leurs tirs."]
      ],
      builds: [
        ["Contre des tanks", [3153], "Lame du roi déchu : % PV."],
        ["Pour les attaques", [3124], "Guinsoo : coups doublés."],
        ["Pour le kite", [3046], "Danseur fantôme : vitesse."],
        ["Contre des assassins", [3026, 3031], "Ange gardien ou Lame d'infini."]
      ],
      teamfight: "Reste derrière ton équipe. Frappe le plus proche, roule de côté, et repousse le plongeur contre un mur. Ultime au début du combat.",
      mistakes: {
        deb: [
          ["Échanger tôt", "Tu es faible : farm."],
          ["E pour attaquer", "Plus de défense : garde-la."],
          ["Rouler vers eux", "Tu entres dans leurs sorts : roule de côté."]
        ],
        adv: [
          ["Changer de cible", "Dégâts perdus : finis tes trois coups sur la même."],
          ["R trop tard", "Tu meurs avant : lance-le dès l'engage."],
          ["Avancer seule", "Tu te fais attraper : reste derrière l'équipe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Garde E et repousse le premier contre un mur."],
          ["Ils vont te harceler en ligne.", "Farme près de ta tour : tu gagnes plus tard."]
        ],
        adv: [
          ["Ils ont des tanks.", "Roi déchu et troisièmes coups : tu les fais fondre."],
          ["Ils ont du [[dive]].", "Achète l'Ange gardien et garde E pour eux."]
        ]
      },
      compact: {
        deb: {
          early: ["Farm près de ta tour", "Laisse ton support", "Garde E"],
          mid: ["Ultime avec l'équipe", "Farm tes objets"],
          late: ["Reste derrière", "Repousse le plongeur"],
          keys: ["Z : dégâts fixes", "E : repousse le plongeur", "R : roulade invisible"]
        },
        adv: {
          early: ["Farm et survie", "E peel", "Support protecteur"],
          mid: ["Roi déchu en premier", "Guinsoo ensuite"],
          late: ["Teamfight au R", "Kite de côté"],
          keys: ["Fond les tanks", "Trois coups", "R dès l'engage"]
        }
      }
    }
  }
};
