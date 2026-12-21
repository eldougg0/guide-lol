export default {
  id: 'Urgot',
  roles: {
    top: {
      identity: {
        deb: "Urgot est un <b>monstre à six jambes</b>. Ses jambes lancent des <b>flammes</b> quand il attaque, chacune à son tour. Il tire une torpille qui ralentit <kbd>A</kbd>, mitraille autour de lui <kbd>Z</kbd>, <b>fonce et projette</b> un ennemi derrière lui <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>exécute</b> un ennemi bas.",
        adv: "[[Bruiser]] de zone : «Flammes purificatrices» déclenche une jambe par direction d'attaque (recharge par jambe). «Géhenne» mitraille en ciblant les champions marqués et active les jambes. «Mépris» donne un [[shield]] et projette derrière lui. «Règne de la terreur» empale, puis [[execute]] sous 25 % et fait fuir les ennemis proches. Sa [[win condition]] : échanges longs au Z, puis exécuter un carry en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Chaque jambe lance des flammes quand tu attaques dans sa direction, puis elle se recharge. Tourne autour de l'ennemi pour utiliser toutes tes jambes.", "Attaquer toujours de face : bouge pour changer de jambe."],
          adv: ["«Flammes purificatrices» : 6 jambes, dégâts en % PV max, recharge par jambe.", "Rester immobile : tourne pour activer d'autres jambes."],
          kw: ["Flammes des jambes", "Tourne autour de lui"]
        },
        A: {
          deb: ["Une torpille qui explose dans une zone et ralentit. Elle marque l'ennemi pour ta mitrailleuse.", "La tirer sur un ennemi qui bouge : vise devant lui."],
          adv: ["«Torpille corrosive» : [[slow]] et marque pour Z.", "A sans Z ensuite : enchaîne pour cibler le champion."],
          kw: ["A : torpille qui ralentit", "Marque pour Z"]
        },
        Z: {
          deb: ["Tu mitrailles autour de toi en ralentissant. Tu vises d'abord les champions touchés par tes autres sorts.", "Mitrailler sans marquer : touche-le d'abord avec A ou E."],
          adv: ["«Géhenne» : [[slow]], déclenche les jambes, priorité aux champions marqués. Au rang 5, activable en continu.", "Z en farm avec un champion proche : marque-le pour qu'elle le vise."],
          kw: ["Z : mitrailleuse", "Marque d'abord"]
        },
        E: {
          deb: ["Tu fonces avec un bouclier. Si tu touches un champion, tu le <b>projettes</b> derrière toi et il est étourdi.", "Le projeter vers son équipe : place-toi pour le jeter vers la tienne."],
          adv: ["«Mépris» : dash, [[shield]], flip + [[stun]] sur champion.", "E à travers les sbires : vise une ligne claire."],
          kw: ["E : fonce et projette", "Vers ton équipe"]
        }
        ,
        R: {
          deb: ["Tu empales le premier champion touché. S'il passe sous un quart de sa vie, tu peux le tirer vers toi et l'<b>exécuter</b>. Les ennemis proches ont peur.", "Le lancer sur un ennemi en pleine vie : lance-le quand il est presque à un quart."],
          adv: ["«Règne de la terreur» : [[execute]] sous 25 % PV, fear de zone à l'exécution.", "R sur la [[frontline]] : vise le carry blessé."],
          kw: ["R : exécute les blessés", "Sous un quart"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur l'ennemi, <kbd>E</kbd> pour le projeter, puis <kbd>Z</kbd> et tourne autour de lui. Quand il est bas, <kbd>R</kbd>.",
        adv: "A → E (flip) → Z → rotation des jambes → R à 25 %."
      },
      combos: [
        { n: 'Échange', k: 'A Z', deb: "Torpille, mitrailleuse.", adv: "A → Z ciblée." },
        { n: 'Engagement', k: 'E Z A', deb: "Fonce, mitraille, torpille.", adv: "E flip → Z → A." },
        { n: 'Exécution', k: 'R', deb: "Empale, exécute.", adv: "R → [[execute]] → fear." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Torpille et mitrailleuse quand il farme."],
          ["Niveaux 4 à 6", "Projette-le sous ta tour."],
          ["Niveau 6", "Exécute-le quand il est bas."],
          ["Après 14:00", "Exécute un carry en combat."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] long au Z, rotation des jambes."],
          ["6 à 14", "R sur l'adversaire, [[split push]]."],
          ["14 à 25", "[[Frontline]] et R sur le carry."],
          ["25+", "[[Execute]] et fear."]
        ]
      },
      waves: [
        ["Pour échanger", "Torpille quand il prend un sbire."],
        ["Pour pousser", "Mitrailleuse sur la vague."],
        ["Contre un adversaire à distance", "Laisse la vague à ta tour."]
      ],
      spikes: {
        strong: "Niveau 6 et deux objets.",
        weak: "Contre les adversaires à distance.",
        list: [["Niveau 6", "Exécution"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Survie", 3053], ["Trois objets", "Vitesse et armure", 3742]]
      },
      matchups: {
        hard: [
          ["Fiora", "Sa parade bloque ta projection. Lance E après sa parade."],
          ["Vayne", "Elle te tient à distance. Laisse la vague."],
          ["Quinn", "Elle te harcèle. Farm à ta tour."],
          ["Teemo", "Il t'aveugle. Mitrailleuse après la fléchette."],
          ["Gwen", "Sa brume bloque ton ultime. Attends qu'elle en sorte."]
        ],
        easy: [
          ["Sion", "Il est lent : mitrailleuse et jambes."],
          ["Ornn", "Il est lent : échange long."],
          ["Malphite", "Il a peu de dégâts tôt : mitraille."],
          ["Garen", "Il fonce sur toi : projette-le."],
          ["Sett", "Il doit venir au contact : mitraille et projette."]
        ]
      },
      synergy: [
        ["Galio", "Il te rejoint : projection et mitraille."],
        ["Orianna", "Sa boule sur toi : tu fonces avec."],
        ["JarvanIV", "Son arène : ultime dedans."],
        ["Lulu", "Son ultime te garde en vie."]
      ],
      builds: [
        ["Pour les échanges", [3071], "Couperet noir : réduit l'armure."],
        ["Contre du burst", [3053, 6333], "Sterak et Danse de la mort."],
        ["Pour courir", [3742], "Plaque du mort : vitesse et armure."],
        ["Contre des mages", [3111, 3065], "Sandales et Visage spirituel."]
      ],
      teamfight: "Reste devant et mitraille. Projette un plongeur dans ton équipe. Garde l'ultime pour exécuter leur carry quand il est bas : ses alliés ont peur.",
      mistakes: {
        deb: [
          ["Attaquer de face", "Une seule jambe : tourne autour."],
          ["Projeter vers son équipe", "Il est sauvé : place-toi avant."],
          ["Ultime sur un ennemi plein", "Pas d'exécution : attends un quart."]
        ],
        adv: [
          ["Z sans marque", "Elle vise les sbires : marque le champion."],
          ["R sur la frontline", "Il ne passe pas sous un quart : vise le carry blessé."],
          ["E dans les sbires", "Tu t'arrêtes sur eux : vise une ligne claire."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Laisse la vague à ta tour."],
          ["Ils vont fuir après l'échange.", "Lance la torpille pour les ralentir et finis-les."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Plaque du mort et E."],
          ["Ils ont des tanks.", "Couperet et jambes en % PV."]
        ]
      },
      compact: {
        deb: {
          early: ["Torpille quand il farme", "Tourne autour", "Mitraille l'ennemi"],
          mid: ["Projette sous ta tour", "Exécute au quart"],
          late: ["Reste devant", "Exécute leur carry"],
          keys: ["Z : mitrailleuse", "E : fonce et projette", "R : exécute les blessés"]
        },
        adv: {
          early: ["Trade long au Z", "Rotation des jambes", "A marque"],
          mid: ["Split push", "Couperet en premier"],
          late: ["Frontline devant l'équipe", "Execute et fear"],
          keys: ["Six jambes", "Execute sous 25 %", "Flip vers l'équipe"]
        }
      }
    }
  }
};
