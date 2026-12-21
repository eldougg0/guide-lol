export default {
  id: 'Kayle',
  roles: {
    top: {
      identity: {
        deb: "Kayle est <b>très faible au début</b> et devient <b>l'une des plus fortes à la fin</b>. Elle commence au corps à corps, puis tire de loin à partir du niveau 6, lance des vagues de feu au niveau 11, et devient puissante au niveau 16. Son ultime <kbd>R</kbd> rend un allié <b>invincible</b>.",
        adv: "[[Hypercarry]] de [[scaling]] : «Ascension divine» transforme Kayle par paliers (portée au 6, vagues de feu au 11, forme finale au 16). Elle doit survivre à une ligne difficile avec «Bénédiction céleste» et un [[farm]] à distance au E. «Jugement divin» rend une cible invulnérable. Sa [[win condition]] : [[farm]] sans mourir jusqu'aux niveaux 11 et 16, puis tout détruire en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Plus tu montes de niveau, plus tu deviens forte : tu tires de loin, puis tu lances du feu en attaquant. Regarde tes ailes : elles s'allument.", "Te battre tôt comme si tu étais déjà forte : tu ne l'es pas avant le niveau 6."],
          adv: ["«Ascension divine» : AS et [[MS]] cumulées en attaquant, portée au niveau 6, vagues de feu au 11, forme finale au 16. Chaque palier change ton rôle dans les combats.", "Jouer pour les kills avant le 11 : tu perds du [[farm]] et retardes tes paliers."],
          kw: ["Niveaux : plus forte", "6, 11 puis 16"]
        },
        A: {
          deb: ["Tu tires une épée en ligne : elle ralentit les ennemis et baisse leurs défenses. Utilise-la pour ralentir l'ennemi qui fonce sur toi.", "La gâcher sur les sbires quand l'ennemi s'approche : garde-la pour lui."],
          adv: ["«Incandescence» : [[skillshot]] qui [[slow]] et réduit armure et RM. Ton outil de [[kite]] contre les combattants et ta prise de sbires d'urgence.", "A tirée de trop loin : elle part lentement et se voit."],
          kw: ["A : épée en ligne", "Ralentit l'ennemi"]
        },
        Z: {
          deb: ["Tu te soignes, ainsi que l'allié le plus proche, et vous courez plus vite. Pour fuir ou pour revenir en ligne.", "L'utiliser à pleine vie : garde-le pour le soin et la fuite."],
          adv: ["«Bénédiction céleste» : soin + [[MS]] pour toi et l'allié le plus proche. Ton [[sustain]] en ligne et ta fuite contre un [[gank]].", "Z en ligne sans raison : tu n'as plus de fuite."],
          kw: ["Z : soin", "Et vitesse"]
        },
        E: {
          deb: ["Tes attaques font plus de dégâts. Active-le : la prochaine attaque fait des dégâts selon la vie perdue de la cible. Très utile pour finir un sbire de loin.", "Rater tes sbires : sers-toi de E pour les finir en sécurité."],
          adv: ["«Lame de feu stellaire» : dégâts magiques passifs, actif = attaque à distance qui frappe selon les PV manquants. Ton [[last hit]] sûr au niveau 1 à 5.", "E sur une cible pleine vie : l'actif frappe selon la vie manquante."],
          kw: ["E : finit les sbires", "Selon la vie perdue"]
        },
        R: {
          deb: ["Tu rends un allié (ou toi) <b>invincible</b> quelques secondes, et des épées tombent autour de lui. Pour sauver un allié qui va mourir.", "Le lancer trop tôt : attends que l'allié soit vraiment en danger."],
          adv: ["«Jugement divin» : invulnérabilité ciblée + dégâts de zone autour. Sur ton carry au moment du [[burst]], ou sur toi en plein combat.", "R sur toi quand ton carry meurt à côté."],
          kw: ["R : invincible", "Sauve un allié"]
        }
      },
      links: {
        deb: "Au début, finis les sbires avec <kbd>E</kbd>. Si l'ennemi fonce, <kbd>A</kbd> pour le ralentir et <kbd>Z</kbd> pour fuir. Plus tard, attaque de loin et garde <kbd>R</kbd> pour un allié.",
        adv: "Ligne : E pour [[last hit]], A pour [[kite]], Z en fuite. Late : A → E → autos, R sur le carry visé."
      },
      combos: [
        { n: 'Fuite', k: 'A Z', deb: "Épée sur l'ennemi, soin et vitesse.", adv: "A [[slow]] → Z [[MS]]." },
        { n: 'Combat', k: 'A E AA', deb: "Épée, attaque renforcée, attaques.", adv: "A réduit les résistances → E → autos." },
        { n: 'Sauvetage', k: 'R', deb: "Rends ton allié invincible.", adv: "R sur le carry au moment du [[burst]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Prends tes sbires avec <kbd>E</kbd>. Ne te bats pas."],
          ["Niveaux 6 à 10", "Tu tires de loin : prends tes sbires sans risque."],
          ["Niveau 11", "Tes attaques lancent du feu : tu peux te battre."],
          ["Niveau 16", "Tu es très forte : reste avec ton équipe et attaque."]
        ],
        adv: [
          ["1 à 5", "[[Farm]] au E, Z pour tenir."],
          ["6 à 10", "[[Farm]] à distance, évite les [[trade]]."],
          ["11 à 16", "[[Split push]] et [[teamfight]]."],
          ["16+", "[[Hypercarry]] : [[kite]] derrière ta [[frontline]]."]
        ]
      },
      waves: [
        ["Au début", "Laisse la vague venir vers ta tour : tu ne peux pas échanger."],
        ["Contre un [[gank]]", "Garde Z pour fuir, ne pousse pas."],
        ["Après le niveau 11", "Pousse et [[split push]] : tes vagues de feu tuent vite."]
      ],
      spikes: {
        strong: "Niveau 11, puis niveau 16.",
        weak: "Niveaux 1 à 5, contre tout le monde.",
        list: [["Niveau 6", "Portée"], ["Niveau 11", "Vagues de feu"], ["Premier objet", "Dégâts magiques", 3115], ["Niveau 16", "Forme finale"]]
      },
      matchups: {
        hard: [
          ["Darius", "Il te tue au contact au début et te rattrape. Reste loin, prends tes sbires avec E, et garde A pour le ralentir s'il avance."],
          ["Renekton", "Il saute deux fois et te tue avant le 6. Ne t'approche pas de la vague quand son saut est prêt."],
          ["Jax", "Son esquive annule tes attaques. Prends tes sbires de loin et ne l'attaque pas pendant son esquive."],
          ["Pantheon", "Il te harcèle et t'étourdit tôt. Reste derrière tes sbires et ne prends que les sbires sûrs."],
          ["Riven", "Elle saute et échange fort. Garde A pour la ralentir et Z pour fuir."]
        ],
        easy: [
          ["Nasus", "Il [[farm]] aussi : tu arrives au 11 avant qu'il soit dangereux."],
          ["Malphite", "Il ne te tue pas tôt : [[farm]] tranquille."],
          ["Ornn", "Peu de dégâts tôt : tu [[farm]] sans risque."],
          ["Sion", "Il pousse sans te tuer : [[farm]] au E."],
          ["Yorick", "Il [[split push]] : tu le bats en duel après le 11."]
        ]
      },
      synergy: [
        ["Lulu", "Son bouclier et son ultime te gardent en vie pendant que tu tires de loin."],
        ["Orianna", "Sa boule sur toi ralentit ceux qui plongent : tu continues d'attaquer."],
        ["Braum", "Son bouclier arrête les tirs qui te visent pendant ton combat."],
        ["Janna", "Sa tornade et son ultime repoussent les plongeurs loin de toi."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : invulnérable pendant leur [[burst]]."],
        ["Contre de la RM", [3135], "Bâton du vide : tes vagues de feu traversent."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : tes vagues de feu font plus mal."],
        ["Pour attaquer plus vite", [3124], "Lame enragée de Guinsoo : tes attaques frappent plus souvent."]
      ],
      teamfight: "Reste derrière ta [[frontline]]. Attaque ce qui est le plus proche en sécurité. Garde ton ultime pour toi ou pour ton carry quand on plonge sur vous.",
      mistakes: {
        deb: [
          ["Te battre avant le niveau 6", "Tu perds au corps à corps : prends tes sbires et attends."],
          ["Rater tes sbires", "E les finit à distance : c'est ce qui te fait monter de niveau."],
          ["Ultime trop tôt", "Attends que l'allié soit vraiment sur le point de mourir."]
        ],
        adv: [
          ["Mourir avant le niveau 11", "Chaque mort retarde tes paliers : joue la sécurité."],
          ["Te placer devant en [[teamfight]]", "Tu es fragile : reste derrière ta [[frontline]] et [[kite]]."],
          ["R sur toi par réflexe", "Ton carry peut en avoir plus besoin : regarde qui est visé."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler au début.", "Reste loin de la vague et finis les sbires avec E."],
          ["Leur jungler va venir tôt.", "Garde Z pour fuir et ne pousse pas la vague."]
        ],
        adv: [
          ["Ils ont des assassins.", "Sablier de Zhonya et position derrière ta [[frontline]]."],
          ["Ils ont un [[engage]] fort.", "R sur la cible qu'ils visent au moment de l'[[engage]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Prends tes sbires", "Ne te bats pas", "E pour les finir"],
          mid: ["Niveau 6 : de loin", "Niveau 11 : feu"],
          late: ["Reste derrière", "Ultime sur ton carry"],
          keys: ["A : ralentit", "Z : soin et vitesse", "R : invincible"]
        },
        adv: {
          early: ["Farm au E", "Z pour tenir", "Évite les trade"],
          mid: ["Nashor en premier", "Split push au 11"],
          late: ["Hypercarry au 16", "Kite derrière"],
          keys: ["A réduit résistances", "Zhonya contre burst", "R sur le carry"]
        }
      }
    }
  }
};
