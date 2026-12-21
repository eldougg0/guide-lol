export default {
  id: 'Ziggs',
  roles: {
    mid: {
      identity: {
        deb: "Ziggs est un <b>poseur de bombes</b>. Il lance une bombe qui <b>rebondit</b> <kbd>A</kbd>, pose une charge qui le <b>propulse</b> ou repousse les ennemis et <b>détruit les tours</b> abîmées <kbd>Z</kbd>, sème des <b>mines</b> qui ralentissent <kbd>E</kbd>, et lance une <b>méga bombe</b> très loin <kbd>R</kbd>.",
        adv: "Mage de [[siege]] : «Charge explosive» exécute les tours sous un seuil. «Mines Hexplosives» : zone de contrôle et [[peel]]. «Méga bombe infernale» : portée globale-ish, aide les autres lignes. Sa [[win condition]] : pousser et détruire les tours tôt, [[poke]] avant les combats."
      },
      spells: {
        P: {
          deb: ["De temps en temps, ton attaque fait beaucoup plus mal. Utilise-la sur les tours et les sbires.", "Ne jamais attaquer : frappe avec le passif prêt."],
          adv: ["«Mèche courte» : AA renforcée, double sur les tours.", "Passif ignoré : sur tour, c'est énorme."],
          kw: ["Attaque explosive", "Sur les tours"]
        },
        A: {
          deb: ["Une bombe qui rebondit. Vise un peu devant l'ennemi.", "La lancer sur un ennemi derrière les sbires : elle explose sur eux, vise au-dessus."],
          adv: ["«Bombe rebondissante» : rebonds, [[poke]] principal.", "A dans la vague : arc au-dessus."],
          kw: ["A : bombe rebondissante", "Vise devant lui"]
        },
        Z: {
          deb: ["Une charge qui explose et repousse. Lance-la sous toi pour sauter, ou sur un ennemi pour l'éloigner. Elle détruit les tours abîmées.", "La gaspiller en harcèlement : garde-la pour fuir."],
          adv: ["«Charge explosive» : repousse, fuite, exécution de tour.", "Z offensive : garde la fuite."],
          kw: ["Z : saute ou repousse", "Finit les tours"]
        },
        E: {
          deb: ["Des mines au sol qui ralentissent. Pose-les entre toi et l'assassin.", "Les poser au hasard : mets-les sur son chemin."],
          adv: ["«Mines Hexplosives» : [[slow]], zone de [[peel]].", "E au hasard : sur son chemin."],
          kw: ["E : mines au sol", "Sur son chemin"]
        },
        R: {
          deb: ["Une énorme bombe lancée très loin. Aide une autre ligne ou finis un ennemi qui fuit.", "La lancer sur un ennemi qui bouge : vise un ennemi ralenti."],
          adv: ["«Méga bombe infernale» : très longue portée, centre plus fort.", "R sur cible mobile : vise un immobilisé."],
          kw: ["R : méga bombe", "Sur un ralenti"]
        }
      },
      links: {
        deb: "Harcèle avec <kbd>A</kbd>. Si on te saute dessus : <kbd>E</kbd> puis <kbd>Z</kbd> sous toi pour fuir. Pour finir : <kbd>R</kbd>.",
        adv: "Poke A ; E → Z (repousse) → A. R pour aider ou finir."
      },
      combos: [
        { n: 'Poke', k: 'A', deb: "Bombe rebondissante.", adv: "A au rebond." },
        { n: 'Fuite', k: 'E Z', deb: "Mines puis saut.", adv: "E → Z sous soi." },
        { n: 'Tour', k: 'Z', deb: "Charge sur la tour abîmée.", adv: "Z exécute la tour." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle avec les bombes."],
          ["Niveaux 4 à 6", "Pousse vite et prends la tour."],
          ["Niveau 6", "Méga bombe pour aider."],
          ["Après 14:00", "Pousse les tours sur les côtés."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et [[push]]."],
          ["6 à 14", "Tours avec Z."],
          ["14 à 25", "[[Siege]] et R."],
          ["25+", "[[Poke]] d'[[objectif]]."]
        ]
      },
      waves: [
        ["Pour pousser", "Bombes sur la vague."],
        ["Contre un assassin", "Mines prêtes, vague poussée."],
        ["Pour une tour", "Vague poussée, puis charge."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les assassins qui sautent.",
        list: [["Niveau 6", "Méga bombe"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Fizz", "Il esquive et saute. Mines après son saut."],
          ["Kassadin", "Il te rattrape tard. Pousse et finis vite."],
          ["Zed", "Il te tue au 6. Charge pour fuir."],
          ["Yasuo", "Son mur bloque. Attends sa recharge."],
          ["Katarina", "Elle te saute dessus. Mines et fuite."]
        ],
        easy: [
          ["Malzahar", "Il est lent : harcèle."],
          ["Veigar", "Il farme : harcèle."],
          ["Annie", "Courte portée : harcèle."],
          ["Lissandra", "Elle doit avancer : harcèle."],
          ["Orianna", "Elle a moins de portée : harcèle."]
        ]
      },
      synergy: [
        ["Amumu", "Il groupe : méga bombe."],
        ["JarvanIV", "Son arène : bombe."],
        ["Leona", "Elle immobilise : bombe."],
        ["Sejuani", "Elle gèle : bombe."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour les dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide."]
      ],
      teamfight: "Reste loin. Bombes sur leur groupe, mines contre les plongeurs, méga bombe sur un groupe immobilisé.",
      mistakes: {
        deb: [
          ["Charge gaspillée", "Plus de fuite : garde-la."],
          ["Bombe dans les sbires", "Elle explose sur eux : vise au-dessus."],
          ["Oublier les tours", "Tu perds ton avantage : charge sur la tour abîmée."]
        ],
        adv: [
          ["R sur cible mobile", "Ratée : vise un ralenti."],
          ["Mines au hasard", "Peu d'effet : sur son chemin."],
          ["Pas de push", "Pas de tours : pousse."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Mines sur leur chemin et charge sous toi."],
          ["Ils vont défendre la tour.", "Harcèle-les de loin puis charge sur la tour."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Sablier, mines et charge pour fuir."],
          ["Ils ont un mur de vent.", "Attends sa recharge avant ton poke."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle aux bombes", "Pousse vite", "Garde la charge"],
          mid: ["Prends les tours", "Méga bombe pour aider"],
          late: ["Reste loin", "Bombe sur le groupe"],
          keys: ["A : bombe rebondissante", "Z : saute ou repousse", "R : méga bombe"]
        },
        adv: {
          early: ["Poke et push", "Z de fuite", "Mines défensives"],
          mid: ["Tours au Z", "Luden en premier"],
          late: ["Siege et R", "Poke d'objectif"],
          keys: ["Exécution de tour", "R longue portée", "Passif sur tour"]
        }
      }
    },
    adc: {
      identity: {
        deb: "Ziggs en bas remplace un tireur par des <b>bombes</b>. Il pousse la ligne très vite et <b>détruit les tours</b> avec sa charge <kbd>Z</kbd>. Il est fragile : reste derrière ton support.",
        adv: "Ziggs bot : mage de [[siege]] en duo, très fort contre les tireurs immobiles. Faible contre les supports d'[[engage]]. Sa [[win condition]] : prendre la première tour bot tôt et ouvrir la carte."
      },
      spells: {
        P: {
          deb: ["Ton attaque renforcée détruit les tours vite. Frappe la tour quand le passif est prêt.", "L'utiliser sur un sbire en plein siège : garde-la pour la tour."],
          adv: ["«Mèche courte» : dégâts doublés sur tour.", "Passif hors tour pendant un siège : garde-le."],
          kw: ["Passif sur la tour", "Pendant le siège"]
        },
        A: {
          deb: ["Bombe sur leur tireur quand il prend un sbire.", "La lancer droit dans la vague : vise au-dessus."],
          adv: ["«Bombe rebondissante» : [[poke]] et [[waveclear]].", "A dans la vague : arc."],
          kw: ["A : bombe sur leur tireur", "Quand il farme"]
        },
        Z: {
          deb: ["Charge pour fuir le support qui engage, ou pour finir la tour.", "La lancer en harcèlement : garde-la pour leur engage."],
          adv: ["«Charge explosive» : [[peel]] et tour.", "Z offensive : garde-la."],
          kw: ["Z : fuis leur engage", "Ou finis la tour"]
        },
        E: {
          deb: ["Mines devant ton support pour ralentir ceux qui foncent.", "Les poser loin : mets-les devant toi."],
          adv: ["«Mines Hexplosives» : anti-[[engage]] bot.", "E loin : devant toi."],
          kw: ["E : mines anti-engage", "Devant toi"]
        },
        R: {
          deb: ["Méga bombe sur leur duo quand ton support les immobilise.", "La lancer sans contrôle : attends ton support."],
          adv: ["«Méga bombe infernale» : suivi du [[CC]] support.", "R seul : attends le [[CC]]."],
          kw: ["R : après ton support", "Sur leur duo"]
        }
      },
      links: {
        deb: "Harcèle avec <kbd>A</kbd>, pousse la vague, <kbd>Z</kbd> sur la tour abîmée. Si leur support fonce : <kbd>E</kbd> puis <kbd>Z</kbd>.",
        adv: "A [[poke]] → push → Z tour. Engage adverse : E → Z."
      },
      combos: [
        { n: 'Siège', k: 'A Z', deb: "Bombes, charge sur la tour.", adv: "A → Z tour." },
        { n: 'Défense', k: 'E Z', deb: "Mines, charge.", adv: "E → Z repousse." },
        { n: 'Kill', k: 'R', deb: "Méga bombe après ton support.", adv: "CC → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle et pousse."],
          ["Niveaux 4 à 6", "Prends la tour bot."],
          ["Niveau 6", "Méga bombe avec ton support."],
          ["Après 14:00", "Pousse les tours avec l'équipe."]
        ],
        adv: [
          ["0 à 6", "[[Push]] et [[poke]]."],
          ["6 à 14", "Première tour, [[drake]]."],
          ["14 à 25", "[[Siege]]."],
          ["25+", "[[Poke]] d'[[objectif]]."]
        ]
      },
      waves: [
        ["Pour pousser", "Bombes sur la vague."],
        ["Contre un support d'engage", "Mines devant toi."],
        ["Pour une tour", "Charge sur la tour abîmée."]
      ],
      spikes: {
        strong: "Niveaux 1 à 14 pour les tours.",
        weak: "Contre les supports d'engage.",
        list: [["Niveau 6", "Méga bombe"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Draven", "Il te punit au contact. Reste loin."],
          ["Samira", "Elle fonce sur toi. Mines et charge."],
          ["Lucian", "Il te bat tôt. Reste derrière."],
          ["Kalista", "Elle te poursuit. Charge pour fuir."],
          ["Tristana", "Elle saute sur toi. Charge quand elle arrive."]
        ],
        easy: [
          ["KogMaw", "Il est lent : harcèle."],
          ["Jinx", "Elle est lente tôt : harcèle."],
          ["Aphelios", "Il n'a pas de fuite : harcèle."],
          ["Sivir", "Elle pousse moins vite : harcèle."],
          ["Smolder", "Il est faible tôt : harcèle."]
        ]
      },
      synergy: [
        ["Lux", "Ses racines : bombes."],
        ["Karma", "Elle harcèle avec toi."],
        ["Braum", "Il te protège."],
        ["Leona", "Elle immobilise : méga bombe."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour les dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre l'engage", [3157], "Sablier de Zhonya."]
      ],
      teamfight: "Reste très loin derrière. Bombes sur leur groupe, mines contre les plongeurs, méga bombe quand ton équipe les tient.",
      mistakes: {
        deb: [
          ["Avancer devant ton support", "Ils te tuent : reste derrière."],
          ["Charge en harcèlement", "Plus de fuite : garde-la."],
          ["Oublier la tour", "Avantage perdu : charge sur la tour."]
        ],
        adv: [
          ["R sans CC", "Ratée : attends ton support."],
          ["Mines loin", "Peu d'effet : devant toi."],
          ["Passif sur un sbire", "Siège lent : garde-le pour la tour."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Mines devant toi et charge pour fuir."],
          ["Ils vont défendre leur tour.", "Harcèle de loin, puis charge sur la tour."]
        ],
        adv: [
          ["Ils ont un support d'[[engage]].", "Ils foncent sur toi : garde la charge et achète le Sablier."],
          ["Ils ont du [[dive]].", "Ils plongent : mines devant toi et recule derrière l'équipe."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle et pousse", "Reste derrière ton support", "Garde la charge"],
          mid: ["Prends la tour bot", "Méga bombe avec le support"],
          late: ["Reste très loin", "Mines contre les plongeurs"],
          keys: ["A : bombe sur leur tireur", "Z : fuis leur engage", "R : après ton support"]
        },
        adv: {
          early: ["Push et poke", "Z gardée", "E anti-engage"],
          mid: ["Première tour", "Luden en premier"],
          late: ["Siège des tours", "Poke d'objectif"],
          keys: ["Tours au Z", "Passif sur tour", "R sur CC"]
        }
      }
    }
  }
};
