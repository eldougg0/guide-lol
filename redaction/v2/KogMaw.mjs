export default {
  id: 'KogMaw',
  roles: {
    adc: {
      identity: {
        deb: "Kog'Maw est un tireur <b>très lent</b> mais qui devient <b>terrible</b> en fin de partie. Son <kbd>Z</kbd> lui donne plus de portée et des dégâts selon la vie de l'ennemi : il fait fondre les tanks. Il n'a <b>aucune fuite</b> : son équipe doit le protéger. Même mort, il explose après quelques secondes.",
        adv: "[[Hypercarry]] immobile : «Barrage bio-arcanique» donne portée et dégâts selon les PV max, ce qui détruit la [[frontline]] en fin de partie. «Bave caustique» réduit armure et RM, «Artillerie vivante» [[poke]] de très loin à coût croissant. Sans fuite, il dépend du [[peel]]. Sa [[win condition]] : survivre à la ligne, atteindre deux objets, puis tirer derrière ses protecteurs."
      },
      spells: {
        P: {
          deb: ["Quand tu meurs, tu exploses après quelques secondes : cours vers les ennemis pour les toucher.", "Rester immobile après ta mort : avance vers eux."],
          adv: ["«Surprise d'Icathia» : explosion de dégâts bruts quelques secondes après la mort. Utile pour finir un ennemi bas ou dissuader un [[dive]].", "Oublier de diriger ta forme morte : elle bouge vers où tu cliques."],
          kw: ["Mort : tu exploses", "Cours vers eux"]
        },
        A: {
          deb: ["Tu craches une bave qui baisse les défenses de l'ennemi. Tu attaques aussi plus vite grâce à ce sort.", "La lancer à travers les sbires : elle s'arrête sur le premier."],
          adv: ["«Bave caustique» : [[skillshot]] qui réduit armure et RM ; passif d'AS. Lance-la en début de combat sur la cible principale.", "A gâchée sur la vague avant le combat."],
          kw: ["A : bave", "Baisse ses défenses"]
        },
        Z: {
          deb: ["Pendant quelques secondes, tu tires plus loin et chaque attaque fait des dégâts selon la vie maximale de l'ennemi. C'est ton sort principal.", "L'utiliser sans ennemi à portée : il est perdu."],
          adv: ["«Barrage bio-arcanique» : portée + dégâts magiques selon PV max. Ton outil anti-tank : active-le au début du combat, reste à portée maximale.", "Avancer pendant Z : tu perds ton avantage de portée."],
          kw: ["Z : plus loin", "Fond les tanks"]
        },
        E: {
          deb: ["Tu lances une flaque en ligne qui blesse et <b>ralentit</b> les ennemis qui la traversent. Pour fuir ou garder les plongeurs loin.", "La lancer loin de toi : pose-la entre toi et celui qui arrive."],
          adv: ["«Limon du Néant» : traînée de [[slow]]. Ton seul outil de [[kite]] contre les plongeurs.", "E pour [[poke]] : tu n'en as plus quand ils plongent."],
          kw: ["E : flaque", "Ralentit les plongeurs"]
        },
        R: {
          deb: ["Tu tires un obus très loin qui fait beaucoup de dégâts aux ennemis presque morts. Chaque tir d'affilée coûte plus de mana.", "En tirer beaucoup d'affilée : tu n'as plus de mana."],
          adv: ["«Artillerie vivante» : [[poke]] longue portée, dégâts augmentés sur les cibles basses, révèle, coût croissant. Finisseur et vision.", "Spammer R : coût de mana énorme."],
          kw: ["R : obus lointain", "Finit les bas"]
        }
      },
      links: {
        deb: "Active <kbd>Z</kbd>, crache <kbd>A</kbd> sur la cible, attaque. Si quelqu'un fonce sur toi, flaque <kbd>E</kbd>. Obus <kbd>R</kbd> pour finir ceux qui fuient.",
        adv: "Z → A → autos sur la cible la plus proche en sécurité. E entre toi et le plongeur. R pour finir ou [[poke]] avant le combat."
      },
      combos: [
        { n: 'Combat', k: 'Z A AA', deb: "Portée, bave, attaques.", adv: "Z → A → autos." },
        { n: 'Défense', k: 'E', deb: "Flaque entre toi et l'ennemi.", adv: "E sur l'axe du plongeur." },
        { n: 'Finir', k: 'R', deb: "Obus sur l'ennemi presque mort.", adv: "R sur les cibles basses." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Prends tes sbires. Ne te bats pas sans ton support."],
          ["Niveaux 6 à 10", "Obus sur les ennemis presque morts."],
          ["Deux objets", "Tu deviens fort : bats-toi avec ton équipe."],
          ["Après 25:00", "Reste derrière tes protecteurs et attaque."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[trade]] avec le [[CC]] du support."],
          ["6 à 14", "[[Farm]], R en [[poke]]."],
          ["14 à 25", "Groupe, Z sur la [[frontline]]."],
          ["25+", "[[Hypercarry]] derrière le [[peel]]."]
        ]
      },
      waves: [
        ["Au début", "Laisse la vague près de ta tour : tu n'as pas de fuite."],
        ["Contre un [[gank]]", "Ne pousse pas sans vision."],
        ["Après deux objets", "Groupe avec ton équipe plutôt que pousser seul."]
      ],
      spikes: {
        strong: "Après deux objets, puis en fin de partie.",
        weak: "Niveaux 1 à 10, et contre les plongeurs.",
        list: [["Niveau 6", "Obus"], ["Premier objet", "Vol de vie", 3153], ["Deux objets", "Vitesse d'attaque", 3124], ["Trois objets", "Plusieurs cibles", 3085]]
      },
      matchups: {
        hard: [
          ["Draven", "Il te tue tôt avant tes objets. Reste sous ta tour et [[farm]] jusqu'à deux objets."],
          ["Caitlyn", "Elle te harcèle de plus loin tôt. Prends ce que tu peux et attends tes objets."],
          ["Lucian", "Il saute sur toi pendant que tu es immobile. Flaque entre vous et recule."],
          ["Samira", "Elle te tombe dessus sans que tu puisses fuir. Reste derrière ton support."],
          ["Kalista", "Elle te domine tôt. Évite les échanges et attends deux objets."]
        ],
        easy: [
          ["Aphelios", "Lui aussi est immobile : ta portée en Z le bat plus tard."],
          ["Jinx", "Lente tôt : [[farm]] tranquille."],
          ["Sivir", "Pas de [[dive]] : tu la bats en fin de partie."],
          ["Twitch", "Fragile : Z et attaques quand il se montre."],
          ["Senna", "Faible en dégâts : tu la bats tard."]
        ]
      },
      synergy: [
        ["Lulu", "Son bouclier te donne de la vitesse d'attaque et son ultime t'agrandit quand on plonge sur toi."],
        ["Janna", "Sa tornade et son ultime repoussent les plongeurs : tu continues de tirer sans bouger."],
        ["Braum", "Son bouclier arrête les projectiles qui te visent pendant ton Z."],
        ["Taric", "Son ultime te rend invulnérable pendant que tu fonds leur [[frontline]]."]
      ],
      builds: [
        ["Contre des tanks", [3091], "Au bout du rouleau : dégâts magiques bonus sur les attaques."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Contre une équipe groupée", [3085], "Ouragan de Runaan : tes attaques touchent plusieurs cibles."],
        ["Pour les combats longs", [3153], "Lame du roi déchu : vol de vie sur les cibles pleines."]
      ],
      teamfight: "Reste derrière tes protecteurs. Z, bave, attaque la cible la plus proche en sécurité. Flaque contre les plongeurs. Ne cours pas après personne : ta portée en Z suffit.",
      mistakes: {
        deb: [
          ["Te battre avant deux objets", "Tu es faible tôt : prends tes sbires et attends tes objets."],
          ["Pousser sans vision", "Tu n'as aucune fuite : reste près de ta tour si leur jungler n'est pas vu."],
          ["Tirer l'obus encore et encore", "Chaque tir d'affilée coûte plus de mana : garde-le pour les ennemis presque morts."]
        ],
        adv: [
          ["Avancer pendant Z", "Ta portée bonus te protège : reste à portée maximale."],
          ["Utiliser E pour [[poke]]", "C'est ton seul outil contre les plongeurs : garde-la."],
          ["Chasser la [[backline]] lointaine", "Tape ce qui est à portée en sécurité : Z fond aussi la [[frontline]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Reste derrière ton support et pose la flaque entre vous."],
          ["Ils vont te harceler au début.", "Reste près de ta tour et prends les sbires que tu peux."]
        ],
        adv: [
          ["Ils ont des assassins.", "Ange gardien, et reste collé à ton [[peel]]."],
          ["Ils ont de l'[[engage]] dur.", "Place-toi derrière ton support : il doit pouvoir répondre avant qu'ils t'atteignent."]
        ]
      },
      compact: {
        deb: {
          early: ["Prends tes sbires", "Ne te bats pas seul", "Reste près de la tour"],
          mid: ["Obus sur les bas", "Attends deux objets"],
          late: ["Reste derrière", "Z puis attaque"],
          keys: ["Z : plus loin", "E : flaque qui ralentit", "R : obus lointain"]
        },
        adv: {
          early: ["Farm avant objets", "Trade sur le CC", "Pas de push seul"],
          mid: ["Roi déchu en premier", "R en poke"],
          late: ["Hypercarry au late", "Z sur la frontline"],
          keys: ["A réduit résistances", "Ange contre burst", "Reste à portée max"]
        }
      }
    }
  }
};
