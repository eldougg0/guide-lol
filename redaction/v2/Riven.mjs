export default {
  id: 'Riven',
  roles: {
    top: {
      identity: {
        deb: "Riven est une <b>combattante</b> très mobile et difficile. Elle enchaîne trois petits <b>bonds</b> <kbd>A</kbd>, <b>étourdit</b> les ennemis autour d'elle <kbd>Z</kbd> et se protège en avançant <kbd>E</kbd>. Son ultime <kbd>R</kbd> allonge son épée et lui permet de lancer une <b>vague tranchante</b> qui fait très mal aux ennemis blessés.",
        adv: "[[Bruiser]] à combos : «Lame runique» charge ses autos après chaque sort (alterner sort → auto). «Ailes brisées» trois bonds (le troisième [[knock-up]]), «Décharge de ki» [[stun]] de zone, «Bravoure» ruée + [[shield]]. «Lame de l'exilée» : AD et portée, puis «Taillade du vent» ([[execute]] en cône). Sa [[win condition]] : gagner les échanges par les combos, [[snowball]] et [[split push]]."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, ta prochaine attaque fait plus de dégâts. Alterne : sort, attaque, sort, attaque.", "Lancer tous tes sorts d'un coup sans attaquer : attaque entre chaque."],
          adv: ["«Lame runique» : charges sur sorts, consommées par les autos. Le principe de tout le kit : sort → auto.", "Gâcher les charges : auto après chaque sort."],
          kw: ["Sort puis attaque", "Attaque renforcée"]
        },
        A: {
          deb: ["Trois petits bonds avec des coups ; le troisième projette les ennemis en l'air. Attaque entre chaque bond.", "Enchaîner les trois bonds sans attaquer : attaque entre chaque."],
          adv: ["«Ailes brisées» : trois activations, le troisième [[knock-up]]. Auto entre chaque (animation plus rapide).", "A gâchée pour fuir sans raison : garde un bond pour repartir."],
          kw: ["A : trois bonds", "Troisième : projette"]
        },
        Z: {
          deb: ["Tu frappes autour de toi et étourdis les ennemis proches. Lance-le au contact.", "La lancer loin de l'ennemi : entre d'abord avec E."],
          adv: ["«Décharge de ki» : [[stun]] de zone court. Après E ou A pour être au contact.", "Z hors portée : entre d'abord."],
          kw: ["Z : étourdit autour", "Au contact"]
        },
        E: {
          deb: ["Tu avances un peu et gagnes un bouclier. Utilise-le pour encaisser un coup ou pour entrer.", "Le gâcher hors combat : garde-le pour un gros coup."],
          adv: ["«Bravoure» : ruée courte + [[shield]]. Absorbe le [[burst]] adverse.", "E sans encaisser : lance-la quand leur combo arrive."],
          kw: ["E : avance et bouclier", "Encaisse un coup"]
        },
        R: {
          deb: ["Ton épée s'allonge et tu fais plus mal. Relance : une vague tranchante frappe devant toi, plus forte sur les ennemis blessés.", "Lancer la vague sur un ennemi plein de vie : attends qu'il soit blessé."],
          adv: ["«Lame de l'exilée» : AD et portée bonus, puis «Taillade du vent» ([[execute]] selon PV manquants). Finis la cible avec la vague.", "Taillade trop tôt : garde-la pour finir."],
          kw: ["R : épée plus longue", "Vague sur les blessés"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour entrer, <kbd>Z</kbd> pour étourdir, puis <kbd>A</kbd> trois fois avec une attaque entre chaque. Ultime <kbd>R</kbd>, puis la vague pour finir.",
        adv: "E → R → Z → auto → A → auto → A → auto → A → taillade."
      },
      combos: [
        { n: 'Échange', k: 'E Z AA A AA', deb: "Avance, étourdit, attaque, bond, attaque.", adv: "E → Z → auto → A → auto." },
        { n: 'All-in', k: 'E R Z A R', deb: "Avance, ultime, étourdit, bonds, vague.", adv: "E → R → Z → A x3 → taillade." },
        { n: 'Fuite', k: 'A A A E', deb: "Trois bonds, avance.", adv: "A x3 → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échanges courts : sort, attaque, puis recule."],
          ["Niveaux 4 à 6", "Bonds par-dessus les murs pour surprendre."],
          ["Niveau 6", "Ultime pour finir l'ennemi."],
          ["Après 14:00", "Pousse sur le côté et aide."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] court, alternance sort → auto."],
          ["6 à 14", "[[Snowball]], [[roam]]."],
          ["14 à 25", "[[Split push]]."],
          ["25+", "[[Flank]] la [[backline]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Bond sur lui quand il prend un sbire."],
        ["Après un kill", "Pousse et prends des plaques."],
        ["Contre un adversaire plus fort", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Contre les tanks et les immobilisations.",
        list: [["Niveau 6", "Vague tranchante"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Soin et dégâts", 6610], ["Trois objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["Renekton", "Il t'étourdit et gagne les échanges tôt. Échanges courts et attends le niveau 6."],
          ["Poppy", "Sa présence arrête tes bonds. Attends qu'elle l'ait utilisée."],
          ["Malphite", "Son armure réduit tes coups. Pousse et aide."],
          ["Pantheon", "Il t'étourdit et te bat tôt. Bouclier contre son combo."],
          ["Jax", "Sa contre-attaque t'étourdit. Recule pendant."]
        ],
        easy: [
          ["Garen", "Ton étourdissement coupe sa rotation : étourdis-le quand il tourne."],
          ["Nasus", "Il est faible tôt : échanges courts avant ses cumuls."],
          ["Gangplank", "Il est fragile tôt : bonds sur lui avant ses barils."],
          ["Kayle", "Elle est faible tôt : bondis sur elle dès le niveau 3."],
          ["Sion", "Il est lent : bonds autour de lui et étourdis sa charge."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton troisième bond soulève : il enchaîne son ultime."],
        ["Lulu", "Son ultime te garde dans le combat."],
        ["Orianna", "Sa sphère sur toi te protège."],
        ["Elise", "Son cocon et ton étourdissement enchaînent."]
      ],
      builds: [
        ["Pour les échanges", [3071], "Couperet noir : réduit l'armure."],
        ["Pour tenir", [6610], "Ciel éventré : soin sur tes coups."],
        ["Contre de gros dégâts", [3053, 6333], "Sterak et Danse de la mort."],
        ["Contre des mages", [3814], "Manteau de la nuit : bouclier de sort."]
      ],
      teamfight: "Attends sur le côté que leurs immobilisations soient utilisées. Avance, ultime, étourdis plusieurs ennemis, bonds sur leur carry, puis vague pour finir.",
      mistakes: {
        deb: [
          ["Enchaîner les sorts sans attaquer", "Attaque entre chaque sort."],
          ["Vague sur un ennemi plein", "Attends qu'il soit blessé."],
          ["Bonds pour entrer sans sortie", "Garde-en un pour repartir."]
        ],
        adv: [
          ["E hors combat", "Garde-la pour le [[burst]]."],
          ["Z hors portée", "Entre d'abord."],
          ["Rester en ligne", "[[Split push]] et [[roam]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser.", "Bouclier, puis bonds."],
          ["Ils jouent des tanks.", "Couperet noir."]
        ],
        adv: [
          ["Ils ont des mages.", "Manteau de la nuit."],
          ["Ils ont du [[peel]].", "[[Flank]] la [[backline]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Sort puis attaque", "Échanges courts", "Bonds avec attaques"],
          mid: ["Ultime pour finir", "Vague sur les blessés"],
          late: ["Pousse sur le côté", "Entre après leurs immobilisations"],
          keys: ["A : trois bonds", "Z : étourdit autour", "R : vague tranchante"]
        },
        adv: {
          early: ["Trade court", "Sort puis auto", "Couperet en premier"],
          mid: ["Snowball et roam", "Split push"],
          late: ["Flank la backline", "Taillade pour finir"],
          keys: ["E absorbe le burst", "A3 : knock-up", "Ciel éventré pour tenir"]
        }
      }
    }
  }
};
