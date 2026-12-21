export default {
  id: 'Nasus',
  roles: {
    top: {
      identity: {
        deb: "Nasus devient <b>de plus en plus fort</b> au fil de la partie : chaque sbire achevé avec sa frappe <kbd>A</kbd> la rend plus puissante pour toujours. Il est faible au début, mais en fin de partie ses coups détruisent les tours. Son sort <kbd>Z</kbd> <b>ralentit fortement</b> un ennemi.",
        adv: "[[Scaling]] pur : «Buveuse d'âmes» gagne des cumuls permanents à chaque kill. «Flétrissement» est un [[slow]] énorme qui réduit aussi l'AS, «Esprit enflammé» une zone qui réduit l'armure. «Fureur des sables» le rend très solide en combat. Sa [[win condition]] : [[farm]] A en sécurité, puis [[split push]] et casser les tours à 300+ cumuls."
      },
      spells: {
        P: {
          deb: ["Tes attaques te soignent un peu. Ça t'aide à tenir en ligne.", "Compter sur ce soin pour gagner un échange tôt."],
          adv: ["«Mangeur d'âmes» : [[vol de vie]] passif. Avec «Buveuse d'âmes», permet de rester longtemps en ligne.", "Échanger tôt en comptant sur le vol de vie."],
          kw: ["Tes coups te soignent", "Reste plus longtemps"]
        },
        A: {
          deb: ["Ta prochaine attaque fait plus mal. Si elle tue un sbire, elle devient plus forte pour toujours. Utilise-la pour achever chaque sbire possible.", "La lancer sur le champion au lieu d'achever un sbire tôt."],
          adv: ["«Buveuse d'âmes» : cumuls permanents au kill (plus sur champions et gros sbires). Recharge faible : achève un sbire à chaque recharge.", "Rater des cumuls pour [[trade]] : ton jeu repose dessus."],
          kw: ["A : frappe renforcée", "Kill : plus forte"]
        },
        Z: {
          deb: ["Tu ralentis fortement un ennemi pendant quelques secondes, et il attaque moins vite. Lance-le sur celui qui fuit ou qui te tape.", "Le lancer sur un ennemi qui ne bouge pas."],
          adv: ["«Flétrissement» : [[slow]] croissant + réduction d'AS. Contre les combattants à autos et pour coller un [[kite]].", "Z sur un mage : la réduction d'AS ne sert à rien."],
          kw: ["Z : ralentit fortement", "Attaque moins vite"]
        },
        E: {
          deb: ["Une zone au sol fait des dégâts et réduit l'armure. Utile pour prendre plusieurs sbires quand tu es en difficulté.", "La lancer pour harceler en continu : tu n'as plus de mana."],
          adv: ["«Esprit enflammé» : zone de dégâts + réduction d'armure. [[Farm]] sous la tour et [[poke]] léger.", "E spammée : plus de mana pour A."],
          kw: ["E : zone au sol", "Réduit l'armure"]
        },
        R: {
          deb: ["Tu deviens énorme : plus de PV, de résistances et ta frappe revient plus vite. Lance-le au début d'un combat.", "Le garder trop longtemps : tu meurs avant."],
          adv: ["«Fureur des sables» : PV, résistances, dégâts de zone et recharge de A réduite. Pour le [[teamfight]] et les [[tower dive]].", "R pour fuir : il dure, mais ne te fait pas courir."],
          kw: ["R : énorme et solide", "Frappe plus souvent"]
        }
      },
      links: {
        deb: "Achève les sbires avec <kbd>A</kbd>. Quand l'ennemi s'approche, <kbd>Z</kbd> pour le ralentir. Dans les combats, <kbd>R</kbd> d'abord, puis <kbd>A</kbd> à chaque recharge.",
        adv: "A sur chaque sbire possible. [[Trade]] : Z → A. Combat : R → Z → A → E."
      },
      combos: [
        { n: 'Farm', k: 'A', deb: "Frappe renforcée sur un sbire bas.", adv: "A au [[last hit]]." },
        { n: 'Échange', k: 'Z A', deb: "Ralentis, puis frappe.", adv: "Z → A." },
        { n: 'Combat', k: 'R Z A', deb: "Énorme, ralentis, frappe.", adv: "R → Z → A → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires avec la frappe, ne combats pas."],
          ["Niveaux 4 à 6", "Joue près de ta tour et continue les frappes."],
          ["Niveau 6", "Avec l'ultime, tu peux répondre aux échanges."],
          ["Après 14:00", "Pousse sur le côté et casse les tours."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] A en sécurité, [[freeze]] si possible."],
          ["6 à 14", "Cumuls, Force de la trinité."],
          ["14 à 25", "[[Split push]] avec 200+ cumuls."],
          ["25+", "Tours en quelques coups, R en [[teamfight]]."]
        ]
      },
      waves: [
        ["Au début", "Laisse la vague près de ta tour pour achever en sécurité."],
        ["En difficulté", "Achève avec la frappe sous ta tour."],
        ["En fin de partie", "Pousse sur le côté pendant que ton équipe tient le milieu."]
      ],
      spikes: {
        strong: "Après beaucoup de cumuls, vers 20 minutes.",
        weak: "Avant le niveau 6 et contre les champions à distance.",
        list: [["Niveau 6", "Énorme et solide"], ["Premier objet", "Frappes fortes", 3078], ["Deux objets", "Soins renforcés", 3065], ["Trois objets", "Contre les tireurs", 3110]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te harcèle de loin et ses dégâts fixes ignorent ta solidité. Achève avec E sous ta tour et attends ton jungler."],
          ["Teemo", "Il t'aveugle et te harcèle. Achète des Coques en acier et achève sous ta tour."],
          ["Quinn", "Elle te harcèle et fuit. Garde Z pour quand elle s'approche."],
          ["Darius", "Il te tue tôt. Évite les échanges et achève avec la frappe."],
          ["Illaoi", "Ses tentacules te punissent. Achève loin de ses tentacules."]
        ],
        easy: [
          ["Malphite", "Il n'a pas assez de dégâts pour te gêner."],
          ["Garen", "Z le ralentit et réduit ses attaques."],
          ["Sion", "Il est lent : achève tranquillement."],
          ["Ornn", "Il ne peut pas te punir tôt."],
          ["Tryndamere", "Z réduit fortement ses attaques."]
        ]
      },
      synergy: [
        ["Shen", "Son ultime te protège pendant que tu pousses sur le côté."],
        ["Lulu", "Son ultime te rend encore plus solide."],
        ["Orianna", "Sa boule sur toi : bouclier et vitesse pour entrer."],
        ["Yuumi", "Elle te soigne en continu."]
      ],
      builds: [
        ["Pour les frappes", [3078], "Force de la trinité : tes frappes font beaucoup plus de dégâts."],
        ["Pour tenir", [3065], "Visage spirituel : ton vol de vie soigne plus."],
        ["Contre les tireurs", [3110], "Cœur gelé : ralentit leurs attaques."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."],
        ["Contre des attaques rapides", [3075], "Cotte épineuse : renvoie et réduit leurs soins."]
      ],
      teamfight: "Ultime au début du combat, puis va sur leur tireur. Ralentis-le, et frappe à chaque recharge. Si ton équipe tient le milieu, va plutôt casser une tour sur le côté.",
      mistakes: {
        deb: [
          ["Combattre au début", "Tu es faible avant d'avoir des cumuls : achève les sbires."],
          ["Rater des frappes sur les sbires", "Chaque frappe ratée, c'est de la force en moins."],
          ["Rester au milieu en fin de partie", "Pousse sur le côté avec tes frappes."]
        ],
        adv: [
          ["Z sur un mage", "Garde-le pour les combattants à autos."],
          ["E spammée", "Garde du mana pour A."],
          ["R trop tard", "Lance-le au début du combat."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler tôt.", "Achève sous ta tour avec la frappe."],
          ["Ils vont te tenir à distance.", "Ralentis-les avec Z."]
        ],
        adv: [
          ["Ils ont des tireurs.", "Cœur gelé et Z."],
          ["Ils ont des mages.", "Visage spirituel et Mercure."]
        ]
      },
      compact: {
        deb: {
          early: ["Achève avec la frappe", "Ne combats pas tôt", "Joue près de ta tour"],
          mid: ["Ultime pour répondre", "Continue les frappes"],
          late: ["Pousse sur le côté", "Casse les tours"],
          keys: ["A : plus forte au kill", "Z : ralentit fortement", "R : énorme et solide"]
        },
        adv: {
          early: ["Farm A en sécurité", "Freeze si possible", "Trinité en premier"],
          mid: ["200 cumuls puis split", "Z contre les autos"],
          late: ["Tours en peu de coups", "R au début du combat"],
          keys: ["Cœur gelé contre ADC", "E pour farm sous tour", "Ne rate pas de cumul"]
        }
      }
    }
  }
};
