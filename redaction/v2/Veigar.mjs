export default {
  id: 'Veigar',
  roles: {
    mid: {
      identity: {
        deb: "Veigar est un <b>petit mage maléfique</b> qui devient <b>toujours plus fort</b>. Chaque sbire achevé avec sa boule <kbd>A</kbd> et chaque sort qui touche un champion lui donne de la puissance pour toute la partie. Il pose une <b>cage</b> qui étourdit <kbd>E</kbd>, fait tomber de la matière noire <kbd>Z</kbd>, et son ultime <kbd>R</kbd> achève les ennemis blessés.",
        adv: "Mage de [[scaling]] infini : «Pouvoir maléfique phénoménal» cumule de la puissance sans limite. «Coup malin» donne des cumuls par kill. «Profanation» : cage de [[stun]] sur les bords. «Explosion primordiale» fait plus selon les PV manquants : [[execute]]. Sa [[win condition]] : farmer les cumuls en ligne, survivre aux assassins, puis tuer en un combo E → Z → A → R."
      },
      spells: {
        P: {
          deb: ["Chaque sort qui touche un champion, chaque kill et chaque aide te donne de la puissance pour toujours. Tu deviens énorme en fin de partie.", "Jouer prudemment sans toucher l'ennemi : touche-le avec tes sorts quand c'est sûr."],
          adv: ["«Pouvoir maléfique phénoménal» : cumuls illimités, réduit la recharge de Z.", "Échanges risqués pour des cumuls : le farm A suffit souvent."],
          kw: ["Puissance sans limite", "Touche-le sans risque"]
        },
        A: {
          deb: ["Une boule qui touche deux ennemis. Achève des sbires avec : chacun te donne de la puissance.", "Rater les sbires avec A : vise toujours deux sbires bas."],
          adv: ["«Coup malin» : cumuls sur kill, deux cibles. Ton farm de puissance.", "A sur le champion quand deux sbires sont bas : farm d'abord."],
          kw: ["A : achève pour grandir", "Deux sbires bas"]
        },
        Z: {
          deb: ["De la matière noire tombe après un court délai. Elle touche facilement un ennemi bloqué dans ta cage.", "La lancer sur un ennemi libre : vise un ennemi étourdi."],
          adv: ["«Matière noire» : gros dégâts retardés, recharge réduite par les cumuls.", "Z sans [[CC]] : vise après E."],
          kw: ["Z : matière noire", "Sur l'étourdi"]
        },
        E: {
          deb: ["Une cage : les ennemis qui touchent ses bords sont <b>étourdis</b>. Pose-la pour que le bord soit sur eux.", "Le centre sur l'ennemi : il est libre au centre, vise le bord."],
          adv: ["«Profanation» : bords qui [[stun]], centre libre. [[Peel]] contre les assassins.", "E en ouverture contre un assassin : garde-la pour son saut."],
          kw: ["E : bords qui étourdissent", "Vise le bord"]
        }
        ,
        R: {
          deb: ["Une énorme explosion sur un champion. Plus il a perdu de vie, plus elle fait mal. Finis l'ennemi avec.", "La lancer sur un ennemi plein : touche-le d'abord avec tes autres sorts."],
          adv: ["«Explosion primordiale» : ciblée, dégâts selon PV manquants. [[Execute]].", "R d'ouverture : en dernier dans le combo."],
          kw: ["R : achève le blessé", "En dernier"]
        }
      },
      links: {
        deb: "Pose la cage <kbd>E</kbd> sur le bord de l'ennemi, <kbd>Z</kbd> sur lui, <kbd>A</kbd>, puis <kbd>R</kbd> pour finir.",
        adv: "E (bord) → Z → A → R. Farm A sur deux sbires."
      },
      combos: [
        { n: 'Combo', k: 'E Z A R', deb: "Cage, matière, boule, explosion.", adv: "E → Z → A → R." },
        { n: 'Farm', k: 'A', deb: "Boule sur deux sbires.", adv: "A double kill = 2 cumuls." },
        { n: 'Défense', k: 'E', deb: "Cage sur l'assassin.", adv: "E sur son saut." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires avec la boule."],
          ["Niveaux 4 à 6", "Cage sur l'assassin qui saute."],
          ["Niveau 6", "Combo complet pour tuer."],
          ["Après 14:00", "Cage dans le combat, explosion sur le carry."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] de cumuls A."],
          ["6 à 14", "Combo et [[roam]] prudent."],
          ["14 à 25", "Cage en [[teamfight]]."],
          ["25+", "One-shot avec R."]
        ]
      },
      waves: [
        ["Pour farmer", "Boule sur deux sbires bas."],
        ["Contre un assassin", "Laisse la vague près de ta tour."],
        ["Avant un roam", "Pousse avec matière noire."]
      ],
      spikes: {
        strong: "Après 25 minutes.",
        weak: "Niveaux 1 à 6 contre les assassins.",
        list: [["Niveau 6", "Explosion"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Énorme puissance", 3089]]
      },
      matchups: {
        hard: [
          ["Kassadin", "Il résiste et saute sur toi. Cage sur son saut."],
          ["Fizz", "Il esquive ta cage. Attends son saut."],
          ["Yasuo", "Son mur bloque tes sorts. Cage d'abord."],
          ["Syndra", "Elle te harcèle de loin. Farm à ta tour."],
          ["Xerath", "Il te harcèle de très loin. Farm à A."]
        ],
        easy: [
          ["Katarina", "Elle saute : cage sur elle."],
          ["Yone", "Il fonce : cage à son arrivée."],
          ["Akali", "Elle doit se coller : cage au bord de sa brume."],
          ["Diana", "Elle saute : cage sur son arrivée."],
          ["Qiyana", "Elle fonce : cage et combo."]
        ]
      },
      synergy: [
        ["Amumu", "Son ultime : cage autour."],
        ["JarvanIV", "Son arène : cage dedans."],
        ["Sejuani", "Elle gèle : combo."],
        ["Vi", "Elle verrouille : combo."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden : burst du combo."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour la puissance", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide selon le danger."]
      ],
      teamfight: "Reste derrière. Cage sur leur groupe ou sur le plongeur, matière noire sur les étourdis, explosion sur le carry blessé.",
      mistakes: {
        deb: [
          ["Centre de cage sur lui", "Il est libre : vise le bord."],
          ["Rater les sbires", "Moins de puissance : achève-les avec A."],
          ["Explosion d'ouverture", "Elle fait peu sur un plein : garde-la en dernier."]
        ],
        adv: [
          ["E gaspillée", "Plus de défense contre l'assassin : garde-la pour son saut."],
          ["Z sans CC", "Elle rate : lance-la après la cage."],
          ["Échanges risqués", "Tu meurs pour rien : farme tes cumuls à A."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde la cage et pose-la à leur arrivée."],
          ["Ils vont te harceler en ligne.", "Farme à A près de ta tour : tu gagnes plus tard."]
        ],
        adv: [
          ["Ils ont du [[burst]].", "Achète le Sablier et active-le sous leur combo."],
          ["Ils ont de la résistance magique.", "Achète le Bâton du vide pour la percer."]
        ]
      },
      compact: {
        deb: {
          early: ["Achève les sbires", "Cage sur l'assassin", "Farm près de la tour"],
          mid: ["Combo pour tuer", "Pousse avec Z"],
          late: ["Cage dans le combat", "Explosion sur le carry"],
          keys: ["E : bords qui étourdissent", "A : achève pour grandir", "R : achève le blessé"]
        },
        adv: {
          early: ["Farm de cumuls", "E défensive", "Survie aux assassins"],
          mid: ["Combo et roam", "Luden en premier"],
          late: ["Cage de groupe", "One-shot au R"],
          keys: ["Cumuls infinis", "R en dernier", "Bord de cage"]
        }
      }
    },
    support: {
      identity: {
        deb: "Veigar support pose sa <b>cage</b> <kbd>E</kbd> pour étourdir les ennemis qui foncent sur son tireur, puis les achève avec sa matière noire <kbd>Z</kbd> et son <b>explosion</b> <kbd>R</kbd>. Il gagne de la puissance à chaque sort qui touche.",
        adv: "Support mage de contrôle : «Profanation» est un anti-[[engage]] très fort. Les cumuls viennent des sorts sur champions plutôt que du farm. Faible au [[poke]] adverse. Sa [[win condition]] : punir chaque [[engage]] avec la cage et exploser leur tireur."
      },
      spells: {
        P: {
          deb: ["Chaque sort qui touche un champion te rend plus fort pour toujours. En support, touche leur tireur avec la boule.", "Prendre les sbires : laisse-les à ton tireur."],
          adv: ["«Pouvoir maléfique phénoménal» : cumuls par sorts sur champions.", "A sur la vague : vole l'or, vise le champion."],
          kw: ["Puissance sur les champions", "Laisse les sbires"]
        },
        A: {
          deb: ["La boule touche deux ennemis. Vise leur tireur et leur support ensemble.", "La lancer à travers les sbires : vise un angle libre."],
          adv: ["«Coup malin» : [[poke]] et cumuls sur champions.", "A à travers la vague : elle s'arrête au deuxième sbire."],
          kw: ["A : touche leur duo", "Angle libre"]
        },
        Z: {
          deb: ["Matière noire sur les ennemis étourdis dans ta cage.", "La lancer sur un ennemi libre : il esquive, attends la cage."],
          adv: ["«Matière noire» : suivi du [[CC]].", "Z sans CC : vise une cible tenue."],
          kw: ["Z : sur les étourdis", "Après la cage"]
        },
        E: {
          deb: ["La cage étourdit ceux qui touchent ses bords. Pose-la entre ton tireur et ceux qui foncent.", "La poser en attaque sans danger : garde-la contre leur engage."],
          adv: ["«Profanation» : anti-[[engage]], zone de contrôle sur le [[drake]].", "E offensive : garde-la pour le [[peel]]."],
          kw: ["E : cage anti-engage", "Entre eux et ton tireur"]
        },
        R: {
          deb: ["Achève leur tireur blessé avec l'explosion.", "La lancer sur un ennemi plein : attends qu'il soit blessé."],
          adv: ["«Explosion primordiale» : [[execute]] sur l'[[ADC]].", "R sur leur tank : vise le carry."],
          kw: ["R : achève leur tireur", "Quand il est bas"]
        }
      },
      links: {
        deb: "Garde <kbd>E</kbd>. Quand ils foncent, cage sur eux, <kbd>Z</kbd>, <kbd>A</kbd>, puis <kbd>R</kbd>.",
        adv: "E anti-engage → Z → A → R. [[Poke]] A sur leur duo."
      },
      combos: [
        { n: 'Riposte', k: 'E Z A', deb: "Cage, matière, boule.", adv: "E → Z → A." },
        { n: 'Kill', k: 'E Z R', deb: "Cage, matière, explosion.", adv: "E → Z → R." },
        { n: 'Poke', k: 'A', deb: "Boule sur leur duo.", adv: "A double touche." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Boule sur leur duo."],
          ["Niveaux 4 à 6", "Cage quand ils foncent."],
          ["Niveau 6", "Explosion sur leur tireur."],
          ["Après 14:00", "Cage sur leur engage."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et cumuls."],
          ["6 à 14", "Cage au [[drake]]."],
          ["14 à 25", "[[Peel]] et R."],
          ["25+", "Cage de groupe."]
        ]
      },
      waves: [
        ["Contre un support d'engage", "Garde la cage."],
        ["Pour harceler", "Boule sur leur duo."],
        ["Avant un dragon", "Cage sur l'entrée."]
      ],
      spikes: {
        strong: "Niveau 6.",
        weak: "Contre le poke.",
        list: [["Niveau 6", "Explosion"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Puissance", 3089]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il te harcèle de loin. Reste derrière tes sbires."],
          ["Velkoz", "Son poke te vide. Reste derrière tes sbires."],
          ["Brand", "Il te brûle. Cage quand il avance."],
          ["Zyra", "Ses plantes te harcèlent. Recule."],
          ["Janna", "Elle repousse et te harcèle. Farm de cumuls."]
        ],
        easy: [
          ["Leona", "Elle fonce : cage."],
          ["Alistar", "Il fonce : cage."],
          ["Nautilus", "Il plonge : cage."],
          ["Rakan", "Il entre : cage."],
          ["Pyke", "Il fonce : cage."]
        ]
      },
      synergy: [
        ["MissFortune", "Ta cage : son ultime."],
        ["Jhin", "Ta cage : sa racine."],
        ["Ashe", "Sa flèche : ta cage."],
        ["Caitlyn", "Ses pièges et ta cage."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Contre une équipe qui soigne", [3165], "Morellonomicon."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."]
      ],
      teamfight: "Reste près de ton tireur. Cage entre eux et vous, matière noire sur les étourdis, explosion sur le carry.",
      mistakes: {
        deb: [
          ["Prendre les sbires", "Ton tireur perd de l'or : laisse-les-lui."],
          ["Cage offensive", "Plus rien contre leur engage : garde-la."],
          ["Explosion sur un plein", "Elle fait peu : attends qu'il soit blessé."]
        ],
        adv: [
          ["A à travers la vague", "Elle s'arrête sur les sbires : cherche un angle libre."],
          ["R sur le tank", "Dégâts gaspillés : vise le carry blessé."],
          ["Z sans CC", "Elle est esquivée : lance-la après la cage."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur ton tireur.", "Pose la cage entre eux et lui."],
          ["Ils vont te harceler de loin.", "Reste derrière tes sbires et attends leur avancée."]
        ],
        adv: [
          ["Ils ont un [[engage]] fort.", "Garde E pour leur arrivée : ils s'étourdissent seuls."],
          ["Ils ont du [[poke]].", "Recule hors portée : tu gagnes au niveau 6."]
        ]
      },
      compact: {
        deb: {
          early: ["Boule sur leur duo", "Garde la cage", "Laisse les sbires"],
          mid: ["Cage sur l'engage", "Explosion sur le tireur"],
          late: ["Cage de groupe", "Reste près du tireur"],
          keys: ["E : cage anti-engage", "Z : sur les étourdis", "R : achève leur tireur"]
        },
        adv: {
          early: ["Poke et cumuls", "E de peel", "Angle libre"],
          mid: ["Cage au drake", "Luden en premier"],
          late: ["Peel et R", "Cage de groupe"],
          keys: ["Cumuls sur champions", "Cage contre leur engage", "Execute ADC"]
        }
      }
    }
  }
};
