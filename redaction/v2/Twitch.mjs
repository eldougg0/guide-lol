export default {
  id: 'Twitch',
  roles: {
    adc: {
      identity: {
        deb: "Twitch est un <b>rat tireur</b> qui devient <b>invisible</b> <kbd>A</kbd>. Ses attaques <b>empoisonnent</b> ; il lance une fiole qui ralentit <kbd>Z</kbd> et fait exploser le poison accumulé <kbd>E</kbd>. Son ultime <kbd>R</kbd> fait traverser ses tirs à travers tous les ennemis, de très loin.",
        adv: "Tireur d'embuscade et d'[[hypercarry|carry]] : «Venin mortel» cumule jusqu'à 6 poisons bruts. «Embuscade» donne invisibilité, [[MS]] et [[AS]] en sortie. «Dose de venin» [[slow]] et applique des cumuls. «Contamination» explose selon les cumuls. «Panique» donne portée et tirs perforants. Sa [[win condition]] : survivre la ligne, puis sortir d'invisibilité derrière leur équipe en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Chaque attaque ajoute du poison, jusqu'à six fois. Plus il y en a, plus ton explosion E fait mal.", "Exploser avec peu de poison : attends d'en avoir beaucoup."],
          adv: ["«Venin mortel» : 6 cumuls de dégâts bruts. Prépare la «Contamination».", "Changer de cible souvent : concentre une cible pour les cumuls."],
          kw: ["Poison jusqu'à six", "Reste sur une cible"]
        },
        A: {
          deb: ["Tu deviens invisible et tu cours vite. En sortant, tu tires beaucoup plus vite. Sers-t'en pour surprendre ou fuir.", "Sortir devant eux : contourne pour sortir derrière."],
          adv: ["«Embuscade» : camouflage + [[MS]], [[AS]] en sortie. Ton [[flank]] et tes [[gank]] avec le jungler.", "A gaspillé en ligne : garde-le pour les combats et les fuites."],
          kw: ["A : invisible et rapide", "Sors derrière eux"]
        },
        Z: {
          deb: ["Tu lances une fiole qui ralentit et empoisonne une zone. Utile pour rattraper ou fuir.", "La lancer sur un ennemi loin : vise quand il est à portée de tes attaques."],
          adv: ["«Dose de venin» : [[slow]] de zone, cumuls de poison. Ouvre l'[[all-in]].", "Z gaspillé sur la vague : garde-la pour les champions."],
          kw: ["Z : fiole qui ralentit", "Sur les champions"]
        },
        E: {
          deb: ["Fais exploser tout le poison sur les ennemis touchés. Plus de poison, plus de dégâts.", "L'utiliser trop tôt : attends cinq ou six poisons."],
          adv: ["«Contamination» : dégâts selon les cumuls. Execute en fin de combat.", "E sur deux cumuls : attends le max."],
          kw: ["E : explose le poison", "À six poisons"]
        }
        ,
        R: {
          deb: ["Pendant quelques secondes, tu tires plus loin et tes tirs traversent tous les ennemis. Aligne-toi sur leur groupe.", "Le lancer sur un ennemi seul : attends qu'ils soient en ligne."],
          adv: ["«Panique» : portée + tirs perforants. Combine avec A pour sortir derrière eux.", "R de face sur leur tank : vise une ligne qui passe par leurs carrys."],
          kw: ["R : tirs perforants", "Aligne leur groupe"]
        }
      },
      links: {
        deb: "Deviens invisible <kbd>A</kbd>, contourne, sors et attaque. <kbd>Z</kbd> pour les ralentir, puis <kbd>E</kbd> quand ils ont beaucoup de poison.",
        adv: "A → [[flank]] → R → autos → Z → E. En ligne : autos et Z, E pour finir."
      },
      combos: [
        { n: 'Embuscade', k: 'A R AA E', deb: "Invisible, ultime, coups, explosion.", adv: "A → R → autos → E." },
        { n: 'Échange', k: 'Z AA E', deb: "Fiole, coups, explosion.", adv: "Z → autos → E." },
        { n: 'Fuite', k: 'A Z', deb: "Invisible, fiole derrière.", adv: "A → Z derrière toi." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farm prudemment."],
          ["Niveaux 4 à 6", "Invisible pour aider ton jungler."],
          ["Niveau 6", "Ultime sur leur groupe."],
          ["Après 14:00", "Contourne invisible et tire derrière eux."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[gank]] invisible avec le jungler."],
          ["6 à 14", "[[Drake]] et [[skirmish]] au R."],
          ["14 à 25", "[[Flank]] invisible en [[teamfight]]."],
          ["25+", "R perforant sur la [[backline]]."]
        ]
      },
      waves: [
        ["Contre une ligne agressive", "Laisse la vague près de ta tour."],
        ["Pour pousser", "Fiole et attaques."],
        ["Avant un dragon", "Garde l'invisibilité."]
      ],
      spikes: {
        strong: "Deux et trois objets.",
        weak: "Niveaux 1 à 6.",
        list: [["Premier objet", "Vol de vie", 3153], ["Deux objets", "Coups doublés", 3124], ["Trois objets", "Tirs multiples", 3085], ["Niveau 6", "Tirs perforants"]]
      },
      matchups: {
        hard: [
          ["Draven", "Il te tue tôt. Farm à ta tour."],
          ["Caitlyn", "Sa portée te harcèle. Laisse la vague."],
          ["Lucian", "Il saute sur toi. Invisible pour fuir."],
          ["Samira", "Elle t'engage. Fiole et recul."],
          ["Kalista", "Elle te rattrape. Reste derrière les sbires."]
        ],
        easy: [
          ["KogMaw", "Il est lent : embuscade et coups."],
          ["Aphelios", "Il n'a pas de fuite : sors derrière lui."],
          ["Jinx", "Elle n'a pas de fuite : invisible et fiole."],
          ["Smolder", "Il est faible tôt : harcèle-le."],
          ["Ziggs", "Il est fragile : embuscade."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime et sa vitesse te protègent."],
        ["Yuumi", "Elle te suit invisible."],
        ["Janna", "Elle repousse ceux qui te plongent."],
        ["Braum", "Il bloque leurs tirs : tu tires derrière."]
      ],
      builds: [
        ["Contre des tanks", [3153], "Lame du roi déchu : dégâts en % PV et vol de vie."],
        ["Pour les attaques", [3124], "Guinsoo : effets doublés."],
        ["Contre des groupes", [3085], "Ouragan de Runaan : poison sur plusieurs."],
        ["Contre des assassins", [3026, 3091], "Ange gardien ou portée selon le danger."]
      ],
      teamfight: "Ne commence pas devant. Invisible, contourne leur équipe, sors derrière avec l'ultime et tire à travers eux. Explose le poison pour finir.",
      mistakes: {
        deb: [
          ["Sortir devant eux", "Ils te voient : contourne."],
          ["Explosion avec peu de poison", "Peu de dégâts : attends six."],
          ["Ultime sur un seul", "Gaspillé : aligne-les."]
        ],
        adv: [
          ["A gaspillé en ligne", "Plus de [[flank]] : garde-le."],
          ["Changer de cible", "Tes cumuls se perdent : concentre-toi sur une cible."],
          ["Avancer sans vision", "Tu es fragile : invisible d'abord."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont poser des balises de contrôle.", "Elles te révèlent : passe ailleurs."],
          ["Ils vont plonger sur toi.", "Deviens invisible et lance la fiole derrière toi."]
        ],
        adv: [
          ["Ils ont des balises de contrôle.", "Elles te voient : contourne par d'autres chemins."],
          ["Ils ont du [[dive]].", "Ange gardien et A pour fuir."]
        ]
      },
      compact: {
        deb: {
          early: ["Farm prudemment", "Garde l'invisibilité", "Fiole pour ralentir"],
          mid: ["Aide ton jungler", "Ultime sur le groupe"],
          late: ["Contourne invisible", "Explose le poison"],
          keys: ["A : invisible et rapide", "E : explose le poison", "R : tirs perforants"]
        },
        adv: {
          early: ["Farm et survie", "Gank invisible", "Z sur champions"],
          mid: ["Roi déchu en premier", "Drake au R"],
          late: ["Flank invisible", "R sur la backline"],
          keys: ["Six cumuls", "AS en sortie", "Aligne le R"]
        }
      }
    },
    support: {
      identity: {
        deb: "Twitch support <b>surprend</b> les ennemis : il arrive <b>invisible</b> <kbd>A</kbd> depuis la rivière, ralentit avec sa fiole <kbd>Z</kbd> et empoisonne. Il aide son tireur en attaquant aussi, puis fait exploser le poison <kbd>E</kbd>.",
        adv: "Twitch support : invisibilité pour des [[gank]] et [[roam]] surprises, fiole qui [[slow]] pour suivre le [[CC]] de son tireur. Fragile en ligne contre les supports d'[[engage]]. Sa [[win condition]] : tuer leur tireur au niveau 2-3 en sortant invisible du buisson, puis [[roam]] mid."
      },
      spells: {
        P: {
          deb: ["Tes attaques empoisonnent. Attaque leur tireur avec ton tireur pour qu'il ait beaucoup de poison.", "Attaquer les sbires : laisse-les à ton tireur, vise leur tireur."],
          adv: ["«Venin mortel» : cumuls sur leur [[ADC]] en duo.", "Autos sur la vague : vole l'or, vise le champion."],
          kw: ["Poison sur leur tireur", "Pas sur les sbires"]
        },
        A: {
          deb: ["Invisible, tu sors du buisson ou de la rivière pour surprendre leur tireur.", "Sortir devant leur support : vise leur tireur par le côté."],
          adv: ["«Embuscade» : [[roam]] mid invisible et embuscades de ligne.", "A en ligne sans plan : garde-la pour le [[roam]]."],
          kw: ["A : surprends leur tireur", "Roam invisible"]
        },
        Z: {
          deb: ["Ta fiole ralentit leur tireur pour que ton tireur le rattrape.", "La lancer trop tôt : lance-la quand ils fuient."],
          adv: ["«Dose de venin» : [[slow]] de suivi, cumuls de poison.", "Z en ouverture : garde-la pour la fuite."],
          kw: ["Z : ralentis leur fuite", "Quand ils fuient"]
        },
        E: {
          deb: ["Explose le poison pour finir l'ennemi.", "L'utiliser sur un ennemi plein : garde-la pour finir."],
          adv: ["«Contamination» : finisseur en duo.", "E tôt : attends les cumuls."],
          kw: ["E : finis l'ennemi", "Attends le poison"]
        },
        R: {
          deb: ["Tes tirs traversent tous les ennemis. Aligne-toi sur leur tireur et leur support.", "Le lancer sur un seul : attends qu'ils soient alignés."],
          adv: ["«Panique» : portée et perforation en [[skirmish]].", "R sans ligne : place-toi derrière eux."],
          kw: ["R : tirs perforants", "Aligne leur duo"]
        }
      },
      links: {
        deb: "Cache-toi invisible <kbd>A</kbd>, sors près de leur tireur, attaque. <kbd>Z</kbd> s'il fuit, <kbd>E</kbd> pour finir.",
        adv: "A → sortie → autos → Z → E. [[Roam]] mid invisible."
      },
      combos: [
        { n: 'Embuscade', k: 'A AA Z E', deb: "Invisible, coups, fiole, explosion.", adv: "A → autos → Z → E." },
        { n: 'Roam', k: 'A Z', deb: "Invisible, fiole.", adv: "A [[roam]] → Z." },
        { n: 'Combat', k: 'R AA E', deb: "Ultime, coups, explosion.", adv: "R → autos → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Surprends leur tireur au niveau 2."],
          ["Niveaux 4 à 6", "Va aider le milieu invisible."],
          ["Niveau 6", "Ultime sur leur duo."],
          ["Après 14:00", "Contourne et surprends."]
        ],
        adv: [
          ["0 à 6", "Embuscade niveau 2, [[roam]] mid."],
          ["6 à 14", "[[Skirmish]] au R, [[drake]]."],
          ["14 à 25", "[[Flank]] invisible."],
          ["25+", "R perforant."]
        ]
      },
      waves: [
        ["Pour surprendre", "Attends dans le buisson invisible."],
        ["Contre un support d'engage", "Reste derrière tes sbires."],
        ["Avant un roam", "Dis à ton tireur de reculer."]
      ],
      spikes: {
        strong: "Niveau 2 et niveau 6.",
        weak: "Contre les supports d'engage.",
        list: [["Niveau 2", "Embuscade"], ["Niveau 6", "Tirs perforants"], ["Premier objet", "Vol de vie", 3153], ["Deux objets", "Coups doublés", 3124]]
      },
      matchups: {
        hard: [
          ["Leona", "Elle t'engage. Reste derrière tes sbires."],
          ["Nautilus", "Son crochet te tue. Derrière les sbires."],
          ["Blitzcrank", "Son grappin te tue. Derrière les sbires."],
          ["Pyke", "Il t'attire. Garde A pour fuir."],
          ["Thresh", "Sa chaîne te tue. Derrière les sbires."]
        ],
        easy: [
          ["Sona", "Elle est fragile : embuscade."],
          ["Yuumi", "Son tireur est seul : embuscade sur lui."],
          ["Soraka", "Elle est fragile : surprends-la."],
          ["Seraphine", "Elle n'a pas de fuite : embuscade."],
          ["Zilean", "Il est fragile : surprends-le."]
        ]
      },
      synergy: [
        ["Ashe", "Sa flèche étourdit : embuscade."],
        ["Jhin", "Sa racine : poison et explosion."],
        ["Caitlyn", "Son piège : tu sors invisible."],
        ["Varus", "Sa racine : embuscade."]
      ],
      builds: [
        ["Contre des tanks", [3153], "Lame du roi déchu : % PV et vol de vie."],
        ["Pour les attaques", [3124], "Guinsoo : effets doublés."],
        ["Contre des groupes", [3085], "Ouragan de Runaan."],
        ["Contre des assassins", [3026], "Ange gardien : seconde vie."]
      ],
      teamfight: "Contourne invisible, sors derrière et tire avec l'ultime à travers leur groupe. Fiole pour ralentir la fuite.",
      mistakes: {
        deb: [
          ["Sortir devant leur support", "Il t'engage : vise leur tireur par le côté."],
          ["Prendre les sbires", "Ton tireur en a besoin."],
          ["Fiole trop tôt", "Ils sortent de la zone : garde-la pour leur fuite."]
        ],
        adv: [
          ["A gaspillé en ligne", "Plus de roam : garde-le."],
          ["Avancer contre un engage", "Tu meurs : reste derrière tes sbires."],
          ["Roam sans prévenir", "Ton tireur est seul : préviens-le."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'engager.", "Reste derrière tes sbires pour éviter leur prise."],
          ["Ils vont poser des balises.", "Elles te révèlent : passe ailleurs."]
        ],
        adv: [
          ["Ils ont des balises de contrôle.", "Elles te voient : prends d'autres chemins."],
          ["Ils ont du [[CC]].", "Achète l'Ange gardien pour survivre."]
        ]
      },
      compact: {
        deb: {
          early: ["Embuscade au niveau 2", "Laisse les sbires", "Fiole sur leur fuite"],
          mid: ["Aide le milieu", "Ultime sur leur duo"],
          late: ["Contourne invisible", "Explose le poison"],
          keys: ["A : surprends leur tireur", "Z : ralentis leur fuite", "E : finis l'ennemi"]
        },
        adv: {
          early: ["Embuscade niveau 2", "Roam mid", "Z sur la fuite"],
          mid: ["Skirmish au R", "Roi déchu"],
          late: ["Flank invisible", "R perforant"],
          keys: ["Pas d'or volé", "Roam prévenu", "Derrière les sbires"]
        }
      }
    }
  }
};
