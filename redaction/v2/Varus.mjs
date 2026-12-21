export default {
  id: 'Varus',
  roles: {
    adc: {
      identity: {
        deb: "Varus est un <b>archer corrompu</b>. Ses attaques posent des <b>marques</b> que ses sorts font exploser <kbd>Z</kbd>. Il charge une <b>flèche</b> qui va très loin <kbd>A</kbd>, fait pleuvoir des flèches qui ralentissent <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>immobilise</b> un ennemi puis se propage aux voisins.",
        adv: "Tireur hybride : «Carquois meurtri» pose jusqu'à 3 marques ; chaque sort les fait éclater en % PV max. «Flèche perforante» chargée fait du [[poke]] à très longue portée. «Pluie de flèches» [[slow]] et réduit les soins. «Chaîne corruptrice» est un [[engage]] ou un [[disengage]] qui se propage. Sa [[win condition]] : [[poke]] en ligne, puis immobiliser plusieurs ennemis en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Après un kill ou une aide, tu fais plus de dégâts pendant quelques secondes. Enchaîne les cibles en combat.", "S'arrêter après un kill : enchaîne vers la cible suivante."],
          adv: ["«Vengeance incarnée» : bonus d'AD et de puissance sur kill/assist. [[Reset]] en combat.", "Recul après un kill : profite du bonus."],
          kw: ["Bonus après un kill", "Enchaîne les cibles"]
        },
        A: {
          deb: ["Maintiens le sort pour charger la flèche : plus elle est chargée, plus elle va loin et fait mal. Vise leur tireur derrière les sbires.", "La garder chargée trop longtemps : relâche avant la fin, sinon tu perds du mana."],
          adv: ["«Flèche perforante» : [[poke]] longue portée, perfore, éclate les marques.", "A pleine charge sans marques : pose 3 marques avant si possible."],
          kw: ["A : flèche chargée", "Vise derrière les sbires"]
        },
        Z: {
          deb: ["Tes attaques posent des marques. Tes sorts les font exploser. Trois attaques puis un sort, c'est ton combo.", "Lancer tes sorts sans marques : attaque trois fois d'abord."],
          adv: ["«Carquois meurtri» : 3 marques, éclat en % PV max. Actif : la prochaine flèche fait plus selon les PV manquants.", "Éclater une marque seule : attends les trois."],
          kw: ["Z : trois marques", "Puis un sort"]
        },
        E: {
          deb: ["Une pluie de flèches sur une zone : elle ralentit et réduit les soins des ennemis.", "La lancer sans raison : garde-la contre ceux qui se soignent ou foncent."],
          adv: ["«Pluie de flèches» : [[slow]] + [[anti-heal]] de zone. Éclate les marques.", "E en [[poke]] simple : garde-la pour le [[peel]]."],
          kw: ["E : pluie qui ralentit", "Réduit les soins"]
        }
        ,
        R: {
          deb: ["Une vrille qui <b>immobilise</b> le premier ennemi touché, puis se propage aux ennemis proches. Vise le premier qui fonce sur toi.", "La lancer sur un ennemi seul loin : attends qu'ils soient groupés."],
          adv: ["«Chaîne corruptrice» : [[root]] qui se propage. [[Engage]] de groupe ou [[peel]].", "R sur la cible la plus loin : vise le plus proche pour la propagation."],
          kw: ["R : immobilise et se propage", "Sur le premier qui fonce"]
        }
      },
      links: {
        deb: "Attaque trois fois leur tireur, puis <kbd>A</kbd> chargée pour exploser les marques. S'ils foncent, <kbd>R</kbd> et <kbd>E</kbd>.",
        adv: "3 autos → A/E (éclat) → R sur l'[[engage]]. [[Poke]] A pleine charge."
      },
      combos: [
        { n: 'Échange', k: 'AA AA AA A', deb: "Trois coups, flèche.", adv: "3 autos → A." },
        { n: 'Défense', k: 'R E', deb: "Vrille, pluie.", adv: "R plongeur → E." },
        { n: 'Poke', k: 'A', deb: "Flèche chargée.", adv: "A pleine charge sur leur ADC." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Flèche chargée sur leur tireur."],
          ["Niveaux 4 à 6", "Trois coups puis un sort."],
          ["Niveau 6", "Vrille sur le premier qui fonce."],
          ["Après 14:00", "Reste derrière et immobilise leur groupe."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, marques en échange."],
          ["6 à 14", "R en [[skirmish]], [[drake]]."],
          ["14 à 25", "R d'[[engage]] sur le groupe."],
          ["25+", "[[Peel]] au R et E."]
        ]
      },
      waves: [
        ["Pour harceler", "Flèche sur leur tireur derrière ses sbires."],
        ["Pour pousser", "Pluie de flèches sur la vague."],
        ["Contre un support d'engage", "Garde la vrille."]
      ],
      spikes: {
        strong: "Niveau 6 et deux objets.",
        weak: "Contre les tireurs qui sautent.",
        list: [["Niveau 6", "Vrille de groupe"], ["Premier objet", "Dégâts en % PV", 3153], ["Deux objets", "Coups doublés", 3124], ["Trois objets", "Plus de portée", 3091]]
      },
      matchups: {
        hard: [
          ["Draven", "Il te punit tôt. Flèche seulement de loin."],
          ["Lucian", "Il saute sur toi. Vrille à son arrivée."],
          ["Samira", "Elle bloque ta flèche. Attends son mur."],
          ["Kalista", "Elle esquive tes flèches. Vise ses atterrissages."],
          ["Tristana", "Elle saute sur toi. Vrille et pluie."]
        ],
        easy: [
          ["Jinx", "Elle est lente : flèche chargée."],
          ["Aphelios", "Il n'a pas de fuite : flèche et vrille."],
          ["KogMaw", "Il est lent : harcèle-le."],
          ["Smolder", "Il est faible tôt : harcèle-le."],
          ["Ashe", "Elle est lente : flèche."]
        ]
      },
      synergy: [
        ["Leona", "Elle étourdit : flèche et vrille."],
        ["Nautilus", "Son crochet : vrille qui se propage."],
        ["Amumu", "Son ultime groupe : vrille."],
        ["Rell", "Elle engage : vrille sur le groupe."]
      ],
      builds: [
        ["Contre des tanks", [3153], "Lame du roi déchu : % PV."],
        ["Pour les attaques", [3124], "Guinsoo : effets doublés."],
        ["Pour la portée", [3091], "Au bout du rouleau : portée et dégâts."],
        ["Contre des groupes", [3085, 3026], "Runaan ou Ange gardien selon le danger."]
      ],
      teamfight: "Reste derrière. Vrille sur le premier plongeur ou sur leur groupe pour la propagation. Trois coups puis un sort, et pluie de flèches sur ceux qui se soignent.",
      mistakes: {
        deb: [
          ["Sorts sans marques", "Ils font peu : trois coups d'abord."],
          ["Flèche gardée trop longtemps", "Elle part à vide : relâche."],
          ["Vrille sur un seul loin", "Pas de propagation : vise le groupe."]
        ],
        adv: [
          ["E en poke", "Plus de [[peel]] : garde-la."],
          ["R sur le plus loin", "Il se propage mal : vise le plus proche du groupe."],
          ["Recul après un kill", "Bonus gâché : continue d'attaquer la cible suivante."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Garde la vrille et lance-la sur le premier qui arrive."],
          ["Ils vont se soigner.", "Pluie de flèches sur eux."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "R et E en [[peel]]."],
          ["Ils ont des tanks.", "Achète Roi déchu et éclate trois marques sur eux."]
        ]
      },
      compact: {
        deb: {
          early: ["Flèche sur leur tireur", "Trois coups puis sort", "Garde la vrille"],
          mid: ["Vrille sur le plongeur", "Pluie sur la vague"],
          late: ["Reste derrière", "Vrille sur le groupe"],
          keys: ["A : flèche chargée", "Z : trois marques", "R : immobilise et propage"]
        },
        adv: {
          early: ["Poke A", "Marques en trade", "R réservé"],
          mid: ["Skirmish au R", "Roi déchu en premier"],
          late: ["R d'engage", "E anti-heal"],
          keys: ["Éclat à trois", "R sur le proche", "Bonus après kill"]
        }
      }
    }
  }
};
