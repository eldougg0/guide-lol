export default {
  id: 'Yorick',
  roles: {
    top: {
      identity: {
        deb: "Yorick est un <b>fossoyeur</b> qui fait sortir des <b>goules</b> des tombes. Sa pelle <kbd>A</kbd> frappe fort, le soigne et crée une tombe. Il pose un <b>mur de morts</b> qui enferme l'ennemi <kbd>Z</kbd>, lance une brume qui marque et réveille ses goules <kbd>E</kbd>, et appelle une grande <b>Vierge</b> qui se bat avec lui <kbd>R</kbd>.",
        adv: "[[Split push]]eur pur : «Berger des âmes» : goules invoquées depuis les tombes. «Élégie des Îles» : la Vierge pousse seule une ligne et amplifie les dégâts sur sa cible. «Sombre cortège» : cage destructible. Sa [[win condition]] : pousser une ligne avec la Vierge pendant que l'équipe joue ailleurs, et prendre les tours."
      },
      spells: {
        P: {
          deb: ["Les tombes créées par ta pelle deviennent des goules quand tu lances la brume. Elles attaquent avec toi.", "Te battre sans goules : prépare des tombes avant l'échange."],
          adv: ["«Berger des âmes» : goules depuis les tombes, jusqu'à 4.", "Engage sans tombes : farme des tombes avant."],
          kw: ["Tombes deviennent goules", "Prépare-les avant"]
        },
        A: {
          deb: ["Ta prochaine attaque frappe plus fort, te soigne et crée une tombe. Avec assez de tombes, relance pour réveiller les goules.", "L'utiliser sans achever le sbire : vise un sbire bas pour la tombe."],
          adv: ["«Derniers sacrements» : [[auto]] renforcé, soin, tombe ; relance à 3 tombes.", "A sans kill : tombe seulement sur un champion ou un sbire achevé."],
          kw: ["A : pelle et tombe", "Achève le sbire"]
        },
        Z: {
          deb: ["Un mur de morts en cercle : l'ennemi doit le casser pour sortir.", "Le poser sur un ennemi qui peut sauter : vise après son saut."],
          adv: ["«Sombre cortège» : cage destructible, piège contre les mobiles.", "Z quand il a une ruée : attends qu'il la lance."],
          kw: ["Z : cage de morts", "Après son saut"]
        },
        E: {
          deb: ["Une brume qui ralentit et marque. Tes goules courent vers l'ennemi marqué.", "La lancer sans goules : prépare-les d'abord."],
          adv: ["«Brume endeuillée» : réduction d'armure, [[slow]], marque, goules accélérées.", "E sans tombes : peu d'effet."],
          kw: ["E : brume qui marque", "Les goules suivent"]
        },
        R: {
          deb: ["La Vierge se bat avec toi. Laisse-la pousser une ligne toute seule pendant que tu vas ailleurs.", "La garder avec toi en combat d'équipe : elle est plus utile à pousser."],
          adv: ["«Élégie des Îles» : Vierge autonome en [[split push]], bonus sur sa cible.", "Vierge en [[teamfight]] : envoie-la sur une ligne."],
          kw: ["R : Vierge qui pousse", "Envoie-la seule"]
        }
      },
      links: {
        deb: "Fais des tombes avec <kbd>A</kbd>, puis <kbd>E</kbd> sur l'ennemi pour envoyer tes goules, <kbd>Z</kbd> pour l'enfermer.",
        adv: "A (tombes) → E → Z → A. Split : R puis va sur une autre ligne."
      },
      combos: [
        { n: 'Goules', k: 'A E', deb: "Tombes, brume.", adv: "A ×3 tombes → E." },
        { n: 'Cage', k: 'E Z', deb: "Brume, mur de morts.", adv: "E → Z → AA." },
        { n: 'Split', k: 'R', deb: "Vierge sur une ligne.", adv: "R → ligne voisine." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires avec la pelle."],
          ["Niveaux 4 à 6", "Goules et brume sur l'ennemi."],
          ["Niveau 6", "Vierge : pousse ta ligne."],
          ["Après 14:00", "Vierge sur une ligne, toi sur une autre."]
        ],
        adv: [
          ["0 à 6", "Tombes et échanges."],
          ["6 à 14", "[[Split push]] avec la Vierge."],
          ["14 à 25", "Tours avec les goules."],
          ["25+", "Deux lignes à la fois."]
        ]
      },
      waves: [
        ["Pour pousser", "Goules et Vierge sur la vague."],
        ["Contre un combattant tôt", "Vague près de ta tour."],
        ["Avant un dragon", "Pousse ailleurs pour attirer."]
      ],
      spikes: {
        strong: "Niveau 6 et après deux objets.",
        weak: "Niveaux 1 à 3.",
        list: [["Niveau 6", "Vierge"], ["Premier objet", "Duel", 3078], ["Deux objets", "Armure brisée", 3071], ["Trois objets", "Survie", 3053]]
      },
      matchups: {
        hard: [
          ["Jax", "Ses tournoiements tuent tes goules. Échange sans elles."],
          ["Fiora", "Elle te bat en duel. Pousse au lieu de te battre."],
          ["Irelia", "Elle saute sur tes goules. Garde la cage."],
          ["Gwen", "Elle tue tes goules vite. Farme."],
          ["Kennen", "Il te harcèle de loin. Farme à ta tour."]
        ],
        easy: [
          ["Malphite", "Peu de dégâts : pousse."],
          ["Ornn", "Il est lent : goules."],
          ["Garen", "Il ne tue pas les goules vite : cage."],
          ["Nasus", "Il est faible tôt : pression."],
          ["Sion", "Il est lent : cage."]
        ]
      },
      synergy: [
        ["Shen", "Il vient sur ta ligne de split."],
        ["TwistedFate", "Il téléporte : deux lignes."],
        ["Galio", "Il te rejoint."],
        ["Karthus", "Il aide depuis loin."]
      ],
      builds: [
        ["Pour pousser", [3078], "Force de la trinité."],
        ["Pour briser l'armure", [3071], "Couperet noir."],
        ["Pour survivre", [3053], "Gage de Sterak."],
        ["Contre du burst", [6333], "Danse de la mort."]
      ],
      teamfight: "Évite le combat à cinq. Envoie la Vierge sur une ligne et pousse l'autre. Si tu dois combattre, cage sur leur carry et goules.",
      mistakes: {
        deb: [
          ["Échange sans goules", "Tu perds : prépare des tombes d'abord."],
          ["Cage avant son saut", "Il en sort : attends sa ruée."],
          ["Vierge gardée en combat", "Pas de pression : envoie-la pousser."]
        ],
        adv: [
          ["A sans tombe", "Gâché : achève un sbire."],
          ["Teamfight à cinq", "Tu es faible : pousse ailleurs."],
          ["Split sans vision", "Tu meurs : balise et recule."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont tuer tes goules.", "Échange quand leurs sorts de zone sont partis."],
          ["Ils vont venir à plusieurs.", "Recule : la Vierge continue de pousser."]
        ],
        adv: [
          ["Ils ont du [[waveclear]].", "Vierge sur la ligne la plus faible."],
          ["Ils ont un duelliste fort.", "Pousse l'autre côté, évite le duel."]
        ]
      },
      compact: {
        deb: {
          early: ["Achève avec la pelle", "Tombes avant l'échange", "Brume sur l'ennemi"],
          mid: ["Vierge pousse seule", "Cage après son saut"],
          late: ["Deux lignes poussées", "Évite le combat à cinq"],
          keys: ["A : pelle et tombe", "Z : cage de morts", "R : Vierge qui pousse"]
        },
        adv: {
          early: ["Tombes et échanges", "Z après la ruée", "E avec goules"],
          mid: ["Split avec la Vierge", "Trinité en premier"],
          late: ["Tours aux goules", "Deux lignes à la fois"],
          keys: ["Quatre goules max", "Vierge autonome", "Cage destructible"]
        }
      }
    }
  }
};
