export default {
  id: 'XinZhao',
  roles: {
    jungle: {
      identity: {
        deb: "Xin Zhao est un <b>soldat à lance</b> qui <b>fonce</b> sur ses ennemis. Il charge sur une cible <kbd>E</kbd>, frappe trois fois et la <b>projette en l'air</b> <kbd>A</kbd>, fait un coup de lance qui ralentit <kbd>Z</kbd>, et son ultime <kbd>R</kbd> <b>repousse</b> les autres et le protège des tirs de loin.",
        adv: "Combattant de [[gank]] précoce : «Charge audacieuse» pour arriver, «Frappe des trois serres» pour le knock-up au 3e coup. «Garde circulaire» : défie une cible, repousse les autres et bloque les dégâts de loin. Sa [[win condition]] : gagner les [[gank]] et les escarmouches avant 20 minutes."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut', 'gank:top', 'drag'],
        deb: "Commence par le rouge, fais tous tes camps, prends le crabe, puis charge sur une ligne avancée.",
        adv: "[[Full clear]] rouge vers bleu, [[crabe]], [[gank]] top ou mid au niveau 4. Gank niveau 3 possible sur une ligne poussée."
      },
      spells: {
        P: {
          deb: ["Toutes les trois attaques, tu frappes plus fort et tu te soignes.", "Changer de cible : frappe trois fois le même."],
          adv: ["«Détermination» : 3e coup bonus et soin.", "Cible changée : finis tes trois coups."],
          kw: ["Troisième coup soigne", "Même cible"]
        },
        A: {
          deb: ["Tes trois prochaines attaques font plus mal. La troisième projette l'ennemi en l'air.", "L'activer loin de l'ennemi : lance-la au contact."],
          adv: ["«Frappe des trois serres» : 3 coups, knock-up au 3e, réduit les recharges.", "A hors portée : active au contact."],
          kw: ["A : trois coups, projection", "Au contact"]
        },
        Z: {
          deb: ["Un coup de lance devant toi qui ralentit. Il marque aussi l'ennemi : ta charge peut l'atteindre de plus loin.", "Le lancer de côté : vise droit sur l'ennemi."],
          adv: ["«Vent et foudre» : [[slow]], défi, portée de E augmentée.", "Z pour engager de loin : Z puis E."],
          kw: ["Z : lance qui ralentit", "Puis charge de loin"]
        },
        E: {
          deb: ["Tu fonces sur un ennemi et tu attaques plus vite.", "Charger sur un sbire en gank : vise le champion."],
          adv: ["«Charge audacieuse» : ruée ciblée, [[slow]] de zone, vitesse d'attaque.", "E sur la [[frontline]] : vise le carry."],
          kw: ["E : charge sur lui", "Vise le champion"]
        },
        R: {
          deb: ["Un coup tout autour : les ennemis sont repoussés, sauf ta cible. Ensuite, les tirs de loin ne te touchent plus un moment.", "Le lancer seul contre un : garde-le contre leurs tireurs."],
          adv: ["«Garde circulaire» : %PV actuels, repousse les non-défiés, bloque les dégâts de loin.", "R tôt : lance-le quand leur équipe arrive."],
          kw: ["R : repousse les autres", "Bloque les tirs"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> sur l'ennemi, <kbd>A</kbd> pour le projeter, <kbd>Z</kbd> pour ralentir. Si d'autres arrivent : <kbd>R</kbd>.",
        adv: "E → A (3 coups) → Z → R. Ou Z → E de loin."
      },
      combos: [
        { n: 'Gank', k: 'E A', deb: "Charge, trois coups.", adv: "E → A → AA ×3." },
        { n: 'Longue charge', k: 'Z E', deb: "Lance, charge.", adv: "Z → E portée augmentée." },
        { n: 'Combat', k: 'E A R', deb: "Charge, coups, onde.", adv: "E → A → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps, aide une ligne poussée."],
          ["Niveaux 4 à 6", "Charge et projette sur les lignes."],
          ["Niveau 6", "Onde pour repousser les aidants."],
          ["Après 14:00", "Charge sur leur carry en combat."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] tôt, [[crabe]]."],
          ["6 à 14", "[[Skirmish]] et dragons."],
          ["14 à 25", "E sur le carry, R."],
          ["25+", "[[Peel]] ou [[pick]]."]
        ]
      },
      pathing: [
        ["Si une ligne ennemie est poussée", "Gank au niveau 3."],
        ["Si leur jungler est faible tôt", "Envahis : tu gagnes le duel."],
        ["Avant un dragon", "Reste à côté avec tes lignes."]
      ],
      spikes: {
        strong: "Niveaux 2 à 14.",
        weak: "Fin de partie contre les tanks.",
        list: [["Niveau 6", "Onde"], ["Premier objet", "Armure brisée", 3071], ["Deux objets", "Survie", 3053], ["Trois objets", "Duel", 6333]]
      },
      matchups: {
        hard: [
          ["Kindred", "Elle te fuit. Évite son ultime."],
          ["Graves", "Il te tient loin. Pas de duel tôt."],
          ["Rammus", "Il te renvoie tes coups. Évite quand il roule."],
          ["Poppy", "Son mur bloque ta charge. Contourne-la."],
          ["Kayn", "Il te bat tard. Finis vite."]
        ],
        easy: [
          ["Amumu", "Il est faible tôt : envahis."],
          ["Karthus", "Il est fragile : envahis."],
          ["Ivern", "Il ne se défend pas : prends ses camps."],
          ["Shyvana", "Faible tôt : pression."],
          ["Nunu", "Peu de dégâts : duel."]
        ]
      },
      synergy: [
        ["Yasuo", "Ta projection : son ultime."],
        ["Orianna", "Sa balle sur toi : ultime en suivant."],
        ["Taliyah", "Son mur et ta charge."],
        ["Ahri", "Son charme : charge."]
      ],
      builds: [
        ["Pour briser l'armure", [3071], "Couperet noir."],
        ["Pour survivre", [3053], "Gage de Sterak."],
        ["Contre du burst", [6333], "Danse de la mort."],
        ["Contre des tanks", [6694], "Rancune de Serylda."]
      ],
      teamfight: "Charge sur le carry, projette-le, puis onde pour repousser ceux qui viennent l'aider. Les tirs de loin ne te touchent plus : finis-le.",
      mistakes: {
        deb: [
          ["Charge sur un sbire", "Il fuit : vise le champion."],
          ["Onde trop tôt", "Ils reviennent : lance-la quand ils arrivent."],
          ["Changer de cible", "Pas de soin : trois coups sur le même."]
        ],
        adv: [
          ["Fin de partie passive", "Tu baisses : force tôt."],
          ["E sur la frontline", "Le carry tire : vise-le."],
          ["Pas de Z avant E", "Charge courte : Z pour allonger."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te ralentir.", "Garde la charge pour arriver sur eux."],
          ["Ils vont envahir ta jungle.", "Accepte le duel : tu les projettes."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Sandales et Z → E longue portée."],
          ["Ils ont des tanks.", "Rancune de Serylda et vise le carry."]
        ]
      },
      compact: {
        deb: {
          early: ["Gank une ligne poussée", "Charge et projette", "Crabe au niveau 3"],
          mid: ["Onde contre les aidants", "Prends les dragons"],
          late: ["Charge le carry", "Finis-le sous l'onde"],
          keys: ["E : charge sur lui", "A : trois coups, projection", "R : repousse les autres"]
        },
        adv: {
          early: ["Gank tôt", "Z puis E de loin", "Trois coups"],
          mid: ["Skirmish et dragons", "Couperet en premier"],
          late: ["E sur le carry", "R anti-distance"],
          keys: ["Knock-up au 3e", "R bloque les tirs", "Finis avant 25 minutes"]
        }
      }
    }
  }
};
