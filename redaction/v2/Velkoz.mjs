export default {
  id: 'Velkoz',
  roles: {
    mid: {
      identity: {
        deb: "Vel'Koz est un <b>œil volant</b> qui harcèle de très loin. Il tire un plasma qui se <b>divise</b> en deux <kbd>A</kbd>, ouvre une faille en ligne <kbd>Z</kbd>, <b>projette en l'air</b> dans une zone <kbd>E</kbd> et tire un énorme <b>rayon</b> qui suit sa souris <kbd>R</kbd>. Trois sorts sur un ennemi : il explose.",
        adv: "Mage de [[poke]] à longue portée : «Décomposition organique» : 3 cumuls = dégâts bruts. «Fission du plasma» se divise à 90° et [[slow]]. «Ouverture de faille» : [[waveclear]] et [[poke]]. «Dislocation tectonique» : knock-up de zone. «Désintégrateur de formes de vie» : rayon canalisé, dégâts bruts sur les cibles marquées. Sa [[win condition]] : [[poke]] puis rayon sur un groupe tenu."
      },
      spells: {
        P: {
          deb: ["Tes sorts posent des marques. À trois, l'ennemi prend une explosion de dégâts fixes.", "Changer de cible : vise le même ennemi trois fois."],
          adv: ["«Décomposition organique» : 3 cumuls = brut. Ton [[burst]].", "Cumuls dispersés : concentre une cible."],
          kw: ["Trois marques : explosion", "Même cible"]
        },
        A: {
          deb: ["Un plasma qui se divise en deux quand il touche ou quand tu relances. Vise à côté de l'ennemi et divise-le sur lui.", "Le tirer droit dans les sbires : divise-le pour passer à côté."],
          adv: ["«Fission du plasma» : division à 90°, [[slow]]. Contourne les sbires.", "A droite à travers la vague : divise-la."],
          kw: ["A : plasma qui se divise", "Contourne les sbires"]
        },
        Z: {
          deb: ["Une faille en ligne qui explose ensuite. Pousse la vague et touche l'ennemi.", "La lancer seulement sur les sbires : touche aussi le champion."],
          adv: ["«Ouverture de faille» : [[waveclear]] + [[poke]], 2 charges.", "Z seulement en farm : poke en même temps."],
          kw: ["Z : faille en ligne", "Vague et champion"]
        },
        E: {
          deb: ["Une zone qui projette en l'air après un délai. Vise là où l'ennemi va. Les proches sont repoussés.", "La lancer sur un ennemi qui bouge : vise devant lui ou après un ralentissement."],
          adv: ["«Dislocation tectonique» : knock-up retardé, [[peel]] contre les assassins.", "E en ouverture : garde-la contre le plongeur."],
          kw: ["E : projette en l'air", "Vise devant lui"]
        }
        ,
        R: {
          deb: ["Un énorme rayon qui suit ta souris. Tu ne peux pas bouger pendant qu'il tire. Lance-le sur un ennemi immobilisé.", "Le lancer quand un assassin est proche : reste hors de sa portée."],
          adv: ["«Désintégrateur de formes de vie» : canalisé, brut sur les marqués. Sur un groupe tenu.", "R sans [[CC]] : vise après E ou un contrôle allié."],
          kw: ["R : rayon canalisé", "Sur un immobilisé"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> devant l'ennemi, <kbd>A</kbd> divisé sur lui, <kbd>Z</kbd>. Trois sorts : explosion. Puis <kbd>R</kbd>.",
        adv: "E → A divisé → Z → R canalisé. [[Poke]] A/Z."
      },
      combos: [
        { n: 'Poke', k: 'Z A', deb: "Faille, plasma.", adv: "Z → A divisé." },
        { n: 'Burst', k: 'E A Z R', deb: "Projection, plasma, faille, rayon.", adv: "E → A → Z → R." },
        { n: 'Défense', k: 'E', deb: "Projection sur l'assassin.", adv: "E sur son saut." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Faille sur la vague et l'ennemi."],
          ["Niveaux 4 à 6", "Projection sur l'assassin qui saute."],
          ["Niveau 6", "Rayon sur un ennemi étourdi."],
          ["Après 14:00", "Harcèle avant les combats."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et [[waveclear]]."],
          ["6 à 14", "R sur les [[skirmish]]."],
          ["14 à 25", "[[Poke]] avant les [[objectif]]s."],
          ["25+", "R sur un groupe tenu."]
        ]
      },
      waves: [
        ["Pour pousser", "Faille sur la vague."],
        ["Contre un assassin", "Garde la projection."],
        ["Avant un roam", "Vide la vague."]
      ],
      spikes: {
        strong: "Niveau 6 et deux objets.",
        weak: "Contre les assassins qui sautent.",
        list: [["Niveau 6", "Rayon"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Zed", "Il te tue au niveau 6. Projection à son retour."],
          ["Fizz", "Il esquive tes sorts. Projection après son saut."],
          ["Katarina", "Elle saute sur toi. Projection quand elle arrive."],
          ["Yasuo", "Son mur bloque tes sorts. Attends la recharge."],
          ["Akali", "Sa brume la cache. Projection au bord."]
        ],
        easy: [
          ["Veigar", "Il est lent : harcèle de loin."],
          ["Malzahar", "Il farme : harcèle."],
          ["Annie", "Elle a une courte portée : harcèle."],
          ["Orianna", "Elle a une courte portée : faille sur elle."],
          ["Ziggs", "Il est fragile : harcèle."]
        ]
      },
      synergy: [
        ["Sejuani", "Elle gèle : rayon."],
        ["Amumu", "Son ultime : rayon sur le groupe."],
        ["Leona", "Son ultime : rayon."],
        ["Rell", "Elle engage : rayon."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour les dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide."]
      ],
      teamfight: "Harcèle avant le combat. Quand ton équipe immobilise, rayon sur le groupe. Garde la projection pour l'assassin.",
      mistakes: {
        deb: [
          ["Plasma dans les sbires", "Il s'arrête : divise-le pour passer à côté."],
          ["Rayon près d'un assassin", "Il te tue : recule."],
          ["Changer de cible", "Pas d'explosion : mets trois marques sur une seule."]
        ],
        adv: [
          ["E en ouverture", "Plus de défense : garde-la contre le plongeur."],
          ["R sans CC", "Il est esquivé : lance-le après un contrôle."],
          ["Z seulement en farm", "Occasion perdue : touche aussi le champion."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde la projection et lance-la sur leur arrivée."],
          ["Ils vont se cacher derrière les sbires.", "Divise le plasma pour passer à côté."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Sablier et E sur le plongeur à son arrivée."],
          ["Ils ont des tanks.", "Trois marques puis rayon : les dégâts bruts les ignorent."]
        ]
      },
      compact: {
        deb: {
          early: ["Faille sur la vague", "Plasma divisé", "Garde la projection"],
          mid: ["Rayon sur l'étourdi", "Harcèle de loin"],
          late: ["Harcèle avant combat", "Rayon sur le groupe"],
          keys: ["A : plasma qui se divise", "E : projette en l'air", "R : rayon canalisé"]
        },
        adv: {
          early: ["Poke et waveclear", "E défensive", "Divise A"],
          mid: ["R en skirmish", "Luden en premier"],
          late: ["Poke d'objectif", "R sur groupe tenu"],
          keys: ["Brut à 3 cumuls", "R après CC", "Division à 90°"]
        }
      }
    },
    support: {
      identity: {
        deb: "Vel'Koz support <b>harcèle</b> le duo adverse de très loin avec sa faille <kbd>Z</kbd> et son plasma <kbd>A</kbd>. Sa projection <kbd>E</kbd> arrête les ennemis qui foncent, et son rayon <kbd>R</kbd> fait d'énormes dégâts en combat.",
        adv: "Support de [[poke]] : vide le duo adverse avant chaque [[engage]], contrôle la ligne avec la menace des marques. Fragile contre les supports d'[[engage]] et les crochets. Sa [[win condition]] : gagner la ligne au [[poke]], puis rayon sur leurs combats tenus par son équipe."
      },
      spells: {
        P: {
          deb: ["Trois sorts sur le même ennemi : explosion. Vise leur tireur pour qu'il recule.", "Toucher les sbires : vise le champion."],
          adv: ["«Décomposition organique» : 3 cumuls sur l'[[ADC]] = brut.", "Cumuls sur le support : vise l'[[ADC]]."],
          kw: ["Trois marques sur le tireur", "Vise le champion"]
        },
        A: {
          deb: ["Divise le plasma pour toucher leur tireur derrière ses sbires.", "Le tirer droit dans les sbires : divise-le."],
          adv: ["«Fission du plasma» : contourne les sbires, [[slow]].", "A droite dans la vague : divise."],
          kw: ["A : contourne les sbires", "Divise sur lui"]
        },
        Z: {
          deb: ["La faille touche leur duo. Ne pousse pas trop la vague.", "La lancer sur les sbires seuls : tu pousses à la place de ton tireur."],
          adv: ["«Ouverture de faille» : [[poke]], attention au [[push]] involontaire.", "Z sur la vague : vise le champion."],
          kw: ["Z : faille sur leur duo", "Évite les sbires"]
        },
        E: {
          deb: ["Projection en l'air sur celui qui fonce sur ton tireur.", "La gaspiller en harcèlement : garde-la."],
          adv: ["«Dislocation tectonique» : [[peel]] et suivi de [[CC]].", "E en [[poke]] : garde-la contre l'[[engage]]."],
          kw: ["E : projette le plongeur", "Garde-la contre eux"]
        },
        R: {
          deb: ["Rayon sur leur duo quand il est immobilisé.", "Le lancer près d'un plongeur : il t'interrompt."],
          adv: ["«Désintégrateur de formes de vie» : rayon sur [[skirmish]] tenu.", "R sans [[CC]] : après E."],
          kw: ["R : rayon sur le duo", "Après un contrôle"]
        }
      },
      links: {
        deb: "Harcèle avec <kbd>Z</kbd> et <kbd>A</kbd>. Quand ils foncent, <kbd>E</kbd>, puis <kbd>R</kbd>.",
        adv: "Poke Z/A → E sur l'[[engage]] → R."
      },
      combos: [
        { n: 'Poke', k: 'Z A', deb: "Faille, plasma.", adv: "Z → A divisé." },
        { n: 'Riposte', k: 'E R', deb: "Projection, rayon.", adv: "E → R." },
        { n: 'Kill', k: 'E A Z', deb: "Projection, plasma, faille.", adv: "E → A → Z (3 cumuls)." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur."],
          ["Niveaux 4 à 6", "Garde la projection."],
          ["Niveau 6", "Rayon sur leur duo."],
          ["Après 14:00", "Harcèle avant le dragon."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] sans [[push]]."],
          ["6 à 14", "R en [[skirmish]]."],
          ["14 à 25", "[[Poke]] d'[[objectif]]."],
          ["25+", "R sur groupe tenu."]
        ]
      },
      waves: [
        ["Pour harceler", "Faille sur leur duo, pas la vague."],
        ["Contre un support d'engage", "Reste derrière tes sbires."],
        ["Avant un dragon", "Harcèle leur duo."]
      ],
      spikes: {
        strong: "Niveaux 1 à 3 et niveau 6.",
        weak: "Contre les supports d'engage.",
        list: [["Niveau 6", "Rayon"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin te tue. Derrière les sbires."],
          ["Pyke", "Il t'attire. Derrière les sbires."],
          ["Nautilus", "Son crochet te tue. Projection quand il arrive."],
          ["Leona", "Elle t'engage. Projection à son arrivée."],
          ["Morgana", "Son bouclier bloque ta projection. Attends."]
        ],
        easy: [
          ["Sona", "Elle est fragile : harcèle."],
          ["Soraka", "Elle doit avancer : harcèle."],
          ["Yuumi", "Son tireur est seul : harcèle."],
          ["Milio", "Il a peu de portée : harcèle."],
          ["Taric", "Il doit se coller : harcèle."]
        ]
      },
      synergy: [
        ["Ezreal", "Vos deux poke : ligne gagnée."],
        ["Varus", "Sa racine : rayon."],
        ["Ashe", "Sa flèche : rayon."],
        ["Jinx", "Ses pièges : projection et rayon."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Contre une équipe qui soigne", [3165], "Morellonomicon."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."]
      ],
      teamfight: "Harcèle avant. Projection sur le plongeur, rayon sur le groupe tenu.",
      mistakes: {
        deb: [
          ["Pousser la vague", "Ton tireur perd la ligne : vise le champion."],
          ["Rayon près d'un plongeur", "Il t'interrompt : recule."],
          ["Projection gaspillée", "Plus de défense : garde-la."]
        ],
        adv: [
          ["Cumuls sur le support", "Peu d'impact : vise leur [[ADC]]."],
          ["R sans CC", "Il est esquivé : lance-le après E."],
          ["A dans les sbires", "Elle s'arrête : divise-la pour passer."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'engager.", "Derrière les sbires, projection prête."],
          ["Ils vont se cacher derrière leurs sbires.", "Divise le plasma pour les atteindre."]
        ],
        adv: [
          ["Ils ont un crochet.", "Reste derrière tes sbires : il ne passe pas."],
          ["Ils ont du [[dive]].", "Sablier et E sur le plongeur à son arrivée."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle leur tireur", "Évite les sbires", "Garde la projection"],
          mid: ["Rayon sur leur duo", "Harcèle avant le dragon"],
          late: ["Projection sur le plongeur", "Rayon sur le groupe"],
          keys: ["A : contourne les sbires", "E : projette le plongeur", "R : rayon sur le duo"]
        },
        adv: {
          early: ["Poke sans push", "E de peel", "Cumuls sur l'ADC"],
          mid: ["R en skirmish", "Luden en premier"],
          late: ["Poke d'objectif", "R sur groupe tenu"],
          keys: ["Brut à 3 cumuls", "Divise A", "Derrière les sbires"]
        }
      }
    }
  }
};
