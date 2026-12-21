export default {
  id: 'Zaahen',
  roles: {
    top: {
      identity: {
        deb: "Zaahen est un <b>guerrier Darkin</b> à glaive. Chaque coup sur un champion le rend <b>plus fort</b>, et une fois au maximum il peut <b>revenir à la vie</b>. Son glaive frappe deux fois et peut <b>projeter</b> <kbd>A</kbd>, il <b>attire</b> les ennemis d'un coup d'estoc <kbd>Z</kbd>, fonce en tranchant <kbd>E</kbd>, et plonge du ciel avec son ultime <kbd>R</kbd>.",
        adv: "Combattant de duel : «Guerrier immortel» cumule de la Détermination sur champion ; au maximum, dégâts bonus et retour à la vie possible. «Glaive des Darkin» : double coup + soin, relance pour projeter. «Retour redoutable» : attire. Sa [[win condition]] : cumuler tôt en échanges, puis gagner les duels longs et les combats."
      },
      spells: {
        P: {
          deb: ["Chaque coup sur un champion te donne un cumul. Au maximum, tu fais plus de dégâts et tu peux revenir à la vie une fois.", "Échanger trop peu : touche-le souvent pour monter tes cumuls."],
          adv: ["«Guerrier immortel» : cumuls sur champion, résurrection au maximum.", "Combat sans cumuls : échange avant."],
          kw: ["Cumuls sur champion", "Revient à la vie"]
        },
        A: {
          deb: ["Ta prochaine attaque frappe deux fois et te soigne. Relance-la pour projeter l'ennemi en l'air.", "Oublier la relance : elle projette, garde-la pour qu'il ne fuie pas."],
          adv: ["«Glaive des Darkin» : double coup, soin, relance knock-up.", "Relance gâchée : garde-la contre sa fuite."],
          kw: ["A : double coup", "Relance pour projeter"]
        },
        Z: {
          deb: ["Un coup d'estoc qui attire les ennemis touchés vers toi.", "Le lancer de trop loin : rapproche-toi, puis attire."],
          adv: ["«Retour redoutable» : ligne, attire.", "Z hors portée : rapproche-toi avec E."],
          kw: ["Z : attire vers toi", "D'assez près"]
        },
        E: {
          deb: ["Tu fonces dans une direction et tu tranches autour de toi.", "L'utiliser pour entrer sans plan : garde-le pour suivre ou fuir."],
          adv: ["«Incursion dorée» : ruée + taillade de zone.", "E d'entrée sans suivi : garde-le."],
          kw: ["E : fonce et tranche", "Suivre ou fuir"]
        },
        R: {
          deb: ["Tu t'élèves dans les airs puis tu plonges sur une zone. Tu te soignes avec les dégâts.", "Le lancer sur un seul : vise plusieurs ennemis."],
          adv: ["«Libération inexorable» : plongée de zone, soin.", "R sur un seul : vise le groupe."],
          kw: ["R : plonge du ciel", "Sur plusieurs"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour arriver, <kbd>Z</kbd> pour attirer, <kbd>A</kbd> double coup, relance <kbd>A</kbd> s'il fuit. En combat : <kbd>R</kbd> sur le groupe.",
        adv: "E → Z → A → A (knock-up). Teamfight : R → Z → A."
      },
      combos: [
        { n: 'Échange', k: 'A Z', deb: "Double coup, attire.", adv: "A → AA → Z." },
        { n: 'Engage', k: 'E Z A', deb: "Fonce, attire, coup.", adv: "E → Z → A → A." },
        { n: 'Combat', k: 'R Z', deb: "Plongée, attire.", adv: "R → Z → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Touche-le pour tes cumuls."],
          ["Niveaux 4 à 6", "Attire puis double coup."],
          ["Niveau 6", "Plongée pour finir."],
          ["Après 14:00", "Plongée sur leur groupe."]
        ],
        adv: [
          ["0 à 6", "Cumuls en échanges."],
          ["6 à 14", "Duels et [[split push]]."],
          ["14 à 25", "R sur le groupe."],
          ["25+", "Résurrection en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour un duel", "Vague au milieu."],
        ["Contre un harceleur", "Vague près de ta tour."],
        ["Pour pousser", "Tranche la vague."]
      ],
      spikes: {
        strong: "Cumuls au maximum et deux objets.",
        weak: "Contre les harceleurs de loin.",
        list: [["Niveau 6", "Plongée"], ["Premier objet", "Armure brisée", 3071], ["Deux objets", "Survie", 3053], ["Trois objets", "Duel", 6333]]
      },
      matchups: {
        hard: [
          ["Teemo", "Il t'aveugle de loin. Attire quand il approche."],
          ["Kennen", "Il te harcèle. Farme à ta tour."],
          ["Quinn", "Elle fuit et harcèle. Attends le jungler."],
          ["Vayne", "Elle te repousse. Attire après sa roulade."],
          ["Fiora", "Elle te bat en duel. Joue pour les combats."]
        ],
        easy: [
          ["Malphite", "Peu de dégâts : duel."],
          ["Ornn", "Il est lent : cumuls."],
          ["Sion", "Il est lent : attire."],
          ["Nasus", "Il est faible tôt : pression."],
          ["Garen", "Il ne fuit pas : duel long."]
        ]
      },
      synergy: [
        ["Orianna", "Sa balle sur toi."],
        ["Lulu", "Elle te protège."],
        ["JarvanIV", "Son arène."],
        ["Amumu", "Il groupe : plongée."]
      ],
      builds: [
        ["Pour briser l'armure", [3071], "Couperet noir."],
        ["Pour survivre", [3053], "Gage de Sterak."],
        ["Contre du burst", [6333], "Danse de la mort."],
        ["Contre des attaques", [3742], "Plaque du mort pour entrer."]
      ],
      teamfight: "Monte tes cumuls avant le combat. Plongée sur leur groupe, attire le carry, double coup. Ta résurrection te donne une seconde chance.",
      mistakes: {
        deb: [
          ["Combat sans cumuls", "Moins de dégâts : échange d'abord."],
          ["Attirer de loin", "Raté : rapproche-toi."],
          ["Relance gâchée", "Il fuit : garde-la."]
        ],
        adv: [
          ["E d'entrée sans suivi", "Plus de fuite : garde-le."],
          ["R sur un seul", "Peu de soin : vise le groupe."],
          ["Duel contre un fort tôt", "Tu perds : attends tes cumuls."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Farme à ta tour et attire quand ils approchent."],
          ["Ils vont réduire tes soins.", "Ton soin baisse : échanges courts pour monter tes cumuls."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Plaque du mort et E pour arriver."],
          ["Ils ont du [[burst]].", "Danse de la mort et cumuls au maximum."]
        ]
      },
      compact: {
        deb: {
          early: ["Touche-le souvent", "Attire puis frappe", "Garde la relance"],
          mid: ["Plongée pour finir", "Duel avec cumuls"],
          late: ["Plongée sur le groupe", "Attire le carry"],
          keys: ["A : double coup", "Z : attire vers toi", "R : plonge du ciel"]
        },
        adv: {
          early: ["Cumuls en échanges", "Relance contre la fuite", "E gardé"],
          mid: ["Duels et split", "Couperet en premier"],
          late: ["R sur le groupe", "Résurrection au maximum"],
          keys: ["Cumuls sur champion", "Knock-up en relance", "Z attire"]
        }
      }
    }
  }
};
