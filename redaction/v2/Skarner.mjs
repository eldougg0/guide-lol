export default {
  id: 'Skarner',
  roles: {
    top: {
      identity: {
        deb: "Skarner est un <b>scorpion de cristal</b> très solide. Il arrache un rocher qui renforce ses coups ou se lance <kbd>A</kbd>, se protège avec un bouclier qui ralentit autour de lui <kbd>Z</kbd>, <b>charge et écrase</b> un ennemi contre un mur <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>attrape</b> des ennemis pour les traîner.",
        adv: "[[Tank]] de contrôle : «Échos des vibrations» cumule des dégâts en % PV max. Terre brisée renforce les autos, Soulèvement lance le rocher en [[poke]]. «Bastion sismique» donne [[shield]] + [[slow]]. «Impact d'Ixtal» traverse les murs et [[stun]] contre un mur. «Empalement» neutralise et traîne plusieurs champions. Sa [[win condition]] : gagner les échanges longs et ramener un carry dans son équipe."
      },
      spells: {
        P: {
          deb: ["Tes coups et tes sorts posent des marques. Avec assez de marques, l'ennemi perd de la vie sur la durée selon sa vie max.", "Faire des échanges trop courts : enchaîne les coups pour atteindre le maximum de marques."],
          adv: ["«Échos des vibrations» : cumuls Tectonique, dégâts magiques en % PV max au maximum.", "Couper l'échange avant le maximum : garde le contact pour les cumuls."],
          kw: ["Marques qui brûlent", "Échanges longs"]
        },
        A: {
          deb: ["Tu arraches un rocher : tes attaques sont plus fortes. Tu peux aussi le lancer de loin, pour harceler ou finir.", "Lancer le rocher tout de suite : frappe d'abord, lance-le pour finir."],
          adv: ["Terre brisée : autos renforcées ; Soulèvement : rocher lancé en [[poke]] et [[slow]].", "Rocher lancé en ouverture : garde-le pour l'ennemi qui fuit."],
          kw: ["A : rocher qui renforce", "Lance-le pour finir"]
        },
        Z: {
          deb: ["Tu reçois un bouclier et le sol tremble autour de toi : les ennemis proches sont blessés et ralentis.", "La lancer loin d'eux : reste au contact pour l'onde."],
          adv: ["«Bastion sismique» : [[shield]] + onde de zone qui [[slow]]. Ton [[trade]] et ton [[clear]].", "Z avant leurs dégâts : garde-la pour encaisser leur combo."],
          kw: ["Z : bouclier et onde", "Au contact"]
        },
        E: {
          deb: ["Tu charges et traverses les murs. Si tu touches un champion, tu le pousses jusqu'au prochain mur et il est <b>étourdi</b>.", "Charger loin d'un mur : place-toi pour l'écraser contre un mur proche."],
          adv: ["«Impact d'Ixtal» : charge à travers les murs, [[stun]] contre un mur. [[Engage]] ou fuite.", "E en ligne ouverte : utilise les murs de ligne ou la tour."],
          kw: ["E : charge contre un mur", "Mur proche = étourdi"]
        },
        R: {
          deb: ["Tu frappes devant toi et <b>neutralises</b> les ennemis touchés. Tu peux ensuite te déplacer en les traînant.", "Les traîner vers leur équipe : ramène-les vers la tienne ou ta tour."],
          adv: ["«Empalement» : [[CC]] multi-cibles, tu traînes les cibles. Ramène un carry dans ton équipe.", "R sur un seul tank : vise leur carry ou plusieurs."],
          kw: ["R : attrape et traîne", "Vers ton équipe"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> pour renforcer tes coups. <kbd>Z</kbd> pour te protéger. Si l'ennemi est près d'un mur, <kbd>E</kbd> pour l'étourdir contre lui.",
        adv: "A → autos → Z → E au mur. R pour traîner leur carry vers ton équipe."
      },
      combos: [
        { n: 'Échange', k: 'A AA Z', deb: "Rocher, coups, bouclier.", adv: "A → autos → Z au contact." },
        { n: 'Écrasement', k: 'E A Z', deb: "Charge au mur, coups.", adv: "E au mur → A → Z." },
        { n: 'Enlèvement', k: 'R E', deb: "Attrape, charge vers ta tour.", adv: "R → déplace → E au mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échanges longs avec le rocher."],
          ["Niveaux 4 à 6", "Charge l'ennemi contre le mur de la ligne."],
          ["Niveau 6", "Attrape-le et traîne-le sous ta tour."],
          ["Après 14:00", "Attrape leur carry en combat."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] long pour les cumuls, E au mur."],
          ["6 à 14", "R vers ta tour, [[tower dive]] inversé."],
          ["14 à 25", "[[Flank]] et R sur la [[backline]]."],
          ["25+", "[[Frontline]] et [[pick]] au R."]
        ]
      },
      waves: [
        ["Pour échanger", "Frappe quand il prend un sbire près d'un mur."],
        ["Avant le niveau 6", "Laisse la vague près de ta tour."],
        ["Après le niveau 6", "Traîne-le sous ta tour avec l'ultime."]
      ],
      spikes: {
        strong: "Niveau 6 et à deux objets.",
        weak: "Contre les adversaires à distance tôt.",
        list: [["Niveau 6", "Attrape et traîne"], ["Premier objet", "PV qui montent", 3084], ["Deux objets", "Très solide", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Fiora", "Sa parade bloque ta charge et ton ultime. Lance-les après sa parade."],
          ["Vayne", "Elle te tient à distance. Laisse la vague à ta tour et charge au mur."],
          ["Gwen", "Sa brume bloque ton ultime. Attends qu'elle en sorte."],
          ["Quinn", "Elle te harcèle de loin. Farm à ta tour et lance le rocher."],
          ["Kayle", "Elle devient forte tard. Pousse-la tôt au rocher."]
        ],
        easy: [
          ["Garen", "Il échange court : garde le contact pour tes marques."],
          ["Nasus", "Il est faible tôt : écrase-le contre le mur."],
          ["Yorick", "Ton onde tue ses goules : bouclier et échange long."],
          ["Gragas", "Il est lent : charge-le au mur après son bond."],
          ["Ornn", "Vous êtes tanks : traîne-le sous ta tour au niveau 6."]
        ]
      },
      synergy: [
        ["Orianna", "Tu traînes l'ennemi : son ultime finit le groupe."],
        ["Yasuo", "Ta charge te rapproche : il suit dans ton combat."],
        ["MissFortune", "Tu ramènes leur carry : elle le canarde."],
        ["Lulu", "Son ultime te garde en vie pendant que tu traînes."]
      ],
      builds: [
        ["Pour cumuler des PV", [3084], "Cœuracier : PV en échange long."],
        ["Contre des mages", [6665, 4401], "Jak'Sho et Force de la nature : résistances."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques : contre les autos."],
        ["Pour tenir", [3065], "Visage spirituel : boucliers et soins renforcés."]
      ],
      teamfight: "Contourne par un mur, attrape leur carry avec l'ultime et traîne-le dans ton équipe. Charge au mur sur celui qui fuit et reste devant avec ton bouclier.",
      mistakes: {
        deb: [
          ["Charge loin d'un mur", "Écrase-le contre un mur proche."],
          ["Traîner vers leur équipe", "Tu les sauves : ramène-les vers la tienne."],
          ["Échange trop court", "Garde le contact pour les marques."]
        ],
        adv: [
          ["Rocher lancé trop tôt", "Tu perds tes coups renforcés : garde-le pour finir."],
          ["R sur un tank", "Le tank n'a pas besoin d'être tenu : vise le carry."],
          ["Z avant leurs dégâts", "Le bouclier part dans le vide : garde-la pour leur combo."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Farm à ta tour, lance le rocher."],
          ["Ils vont rester loin des murs.", "Attends qu'ils s'approchent d'un mur."]
        ],
        adv: [
          ["Ils ont des parades ou du spell shield.", "Ultime après leur sort de défense."],
          ["Ils ont du [[kite]].", "E à travers un mur pour arriver."]
        ]
      },
      compact: {
        deb: {
          early: ["Échanges longs", "Rocher pour finir", "Charge au mur"],
          mid: ["Traîne sous ta tour", "Bouclier au contact"],
          late: ["Attrape leur carry", "Ramène vers l'équipe"],
          keys: ["A : rocher qui renforce", "E : charge contre un mur", "R : attrape et traîne"]
        },
        adv: {
          early: ["Trade long", "Cumuls au maximum", "E au mur"],
          mid: ["R vers ta tour", "Cœuracier en premier"],
          late: ["Flank par un mur", "Pick au R"],
          keys: ["E traverse les murs", "R multi-cibles", "Z encaisse le combo"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Skarner en jungle fait des <b>gank</b> très forts : il traverse les murs pour <b>écraser</b> un ennemi contre un autre mur <kbd>E</kbd>, puis l'<b>attrape</b> et le traîne avec son ultime <kbd>R</kbd>. Son bouclier <kbd>Z</kbd> et son rocher <kbd>A</kbd> l'aident à nettoyer ses camps.",
        adv: "[[Tank]] de [[gank]] : «Impact d'Ixtal» arrive à travers les murs de la jungle et étourdit contre le mur de la ligne. «Empalement» ramène la cible sous ta tour ou dans ton équipe. Clear correct avec «Bastion sismique» et les cumuls de «Échos des vibrations». Sa [[win condition]] : [[gank]] par les murs et contrôler les [[objectif]]s en [[frontline]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'gank:top', 'scut', 'drag'],
        deb: "Fais tes camps, puis va aider une ligne en passant à travers un mur. Prends le crabe et prépare le dragon.",
        adv: "Clear complet, puis [[gank]] par le mur de la rivière (E traverse). [[Crabe]] et [[drake]] avec ta prio."
      },
      spells: {
        P: {
          deb: ["Tes coups et sorts posent des marques. Au maximum, l'ennemi perd de la vie selon sa vie max. Utile sur les gros monstres.", "Changer de cible en combat : reste sur la même pour le maximum de marques."],
          adv: ["«Échos des vibrations» : % PV max au maximum de cumuls, bon sur les grands monstres et tanks.", "Répartir les autos : concentre une cible pour les cumuls."],
          kw: ["Marques qui brûlent", "Reste sur une cible"]
        },
        A: {
          deb: ["Tu arraches un rocher pour des attaques plus fortes. Tu peux le lancer pour ralentir un ennemi qui fuit.", "Le lancer sur un camp : garde le rocher pour tes attaques en clear."],
          adv: ["Terre brisée renforce le [[clear]] ; Soulèvement ralentit à distance pour finir un [[gank]].", "Rocher lancé avant la charge : garde-le pour celui qui fuit après."],
          kw: ["A : rocher qui renforce", "Lance-le sur un fuyard"]
        },
        Z: {
          deb: ["Bouclier et onde qui blesse et ralentit autour de toi. Utile sur les camps et au contact.", "La garder en clear : utilise-la sur chaque camp pour aller vite."],
          adv: ["«Bastion sismique» : [[shield]] + [[slow]] de zone, rotation de [[clear]] et entrée en combat.", "Z en arrivée de gank trop tôt : lance-la au contact."],
          kw: ["Z : bouclier et onde", "Sur chaque camp"]
        },
        E: {
          deb: ["Tu charges à travers les murs. En touchant un champion, tu le pousses au prochain mur et il est étourdi. Parfait pour surprendre une ligne.", "Charger de face sans mur derrière : arrive par le côté pour l'écraser contre le mur de la ligne."],
          adv: ["«Impact d'Ixtal» : charge à travers les murs, [[stun]] contre un mur. Ton [[gank]] imprévisible.", "Gank en ligne droite par la rivière : passe à travers le mur de la jungle."],
          kw: ["E : charge par les murs", "Écrase contre un mur"]
        },
        R: {
          deb: ["Tu attrapes les ennemis devant toi et tu peux les traîner. Ramène-les sous la tour alliée.", "Les traîner vers leur tour : ramène-les vers la tienne."],
          adv: ["«Empalement» : neutralise plusieurs champions et les traîne. [[Gank]] sous la tour et [[pick]].", "R sur le tank en combat : vise leur carry."],
          kw: ["R : attrape et traîne", "Sous ta tour"]
        }
      },
      links: {
        deb: "Passe à travers un mur avec <kbd>E</kbd> pour écraser l'ennemi contre le mur de la ligne. Puis <kbd>R</kbd> et traîne-le vers ta tour.",
        adv: "E par le mur → R → traîne → A rocher sur le fuyard. Z au contact."
      },
      combos: [
        { n: 'Gank', k: 'E R A', deb: "Charge, attrape, rocher.", adv: "E par le mur → R → A lancé." },
        { n: 'Clear', k: 'A Z AA', deb: "Rocher, bouclier, coups.", adv: "A → Z → autos sur le camp." },
        { n: 'Combat', k: 'R E Z', deb: "Attrape, charge, bouclier.", adv: "R carry → traîne → E au mur → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps puis aide une ligne par un mur."],
          ["Niveaux 4 à 6", "Prends le crabe et le dragon avec ta ligne."],
          ["Niveau 6", "Attrape l'ennemi et traîne-le sous ta tour."],
          ["Après 14:00", "Attrape leur carry en combat."]
        ],
        adv: [
          ["0 à 6", "[[Clear]], [[gank]] par les murs, [[crabe]]."],
          ["6 à 14", "R de [[gank]] sous tour, [[drake]]."],
          ["14 à 25", "[[Pick]] et [[flank]] au R."],
          ["25+", "[[Frontline]] et R sur la [[backline]]."]
        ]
      },
      pathing: [
        ["Si une ligne est poussée vers toi", "Aide-la par le mur de la rivière."],
        ["Avant un dragon", "Garde l'ultime pour leur jungler."],
        ["Si tu es en retard", "Protège ton carry avec le bouclier et l'ultime."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Avant le niveau 3 contre les invasions.",
        list: [["Niveau 3", "Gank par les murs"], ["Niveau 6", "Attrape et traîne"], ["Premier objet", "PV qui montent", 3084], ["Deux objets", "Très solide", 6665]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il t'envahit tôt. Clear du côté opposé et garde E pour fuir."],
          ["Graves", "Il te bat en duel. Évite le face-à-face et joue avec les lignes."],
          ["Kindred", "Elle vole tes camps. Balise tes buffs et contre-attaque avec une ligne."],
          ["Nidalee", "Elle te harcèle. Ne la poursuis pas : gank à la place."],
          ["Belveth", "Elle te bat en duel tard. Prends les objectifs avant elle."]
        ],
        easy: [
          ["Amumu", "Il est lent tôt : gank plus vite que lui."],
          ["Ivern", "Il ne se bat pas : vole ses camps."],
          ["Karthus", "Il est fragile : charge-le contre un mur dans sa jungle."],
          ["Fiddlesticks", "Il est fragile : traîne-le avec ton ultime."],
          ["Lillia", "Elle fuit vite : ton étourdissement au mur l'arrête."]
        ]
      },
      synergy: [
        ["Orianna", "Ta charge lance sa boule : son ultime finit."],
        ["Ahri", "Son charme ramène : tu attrapes la suite."],
        ["Leona", "Elle étourdit : tu traînes le groupe."],
        ["Nautilus", "Son crochet ramène : écrase contre le mur."]
      ],
      builds: [
        ["Pour cumuler des PV", [3084], "Cœuracier : PV en combat et en gank."],
        ["Contre des mages", [6665, 4401], "Jak'Sho et Force de la nature : résistances."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques : contre les autos."],
        ["Contre du CC", [3111], "Sandales de Mercure : moins de contrôles."]
      ],
      teamfight: "Passe par un mur sur le côté, attrape leur carry avec l'ultime et traîne-le dans ton équipe. Bouclier et onde pour ralentir le groupe.",
      mistakes: {
        deb: [
          ["Gank par la rivière", "Passe à travers le mur de la jungle."],
          ["Traîner vers leur tour", "Tu les sauves : ramène-les vers la tienne."],
          ["Charger loin d'un mur", "Vise le mur de la ligne."]
        ],
        adv: [
          ["Rocher lancé trop tôt", "Tu perds tes coups renforcés : garde-le pour le fuyard."],
          ["R sur un tank", "Le tank n'a pas besoin d'être tenu : vise le carry."],
          ["Duel contre un jungler fort", "Il te bat seul à seul : joue avec les lignes."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester au milieu de la ligne.", "Attends qu'ils s'approchent d'un mur."],
          ["Ils vont envahir ta jungle.", "Balise et aide tes lignes."]
        ],
        adv: [
          ["Ils ont un spell shield.", "Il bloque ton ultime : R après leur bouclier."],
          ["Ils ont des [[invade]].", "Ils t'attendent sur tes camps : clear du côté opposé."]
        ]
      },
      compact: {
        deb: {
          early: ["Camps puis aide", "Charge par un mur", "Crabe ensuite"],
          mid: ["Traîne sous ta tour", "Dragon avec la ligne"],
          late: ["Attrape leur carry", "Ramène vers l'équipe"],
          keys: ["E : charge par les murs", "R : attrape et traîne", "Z : bouclier et onde"]
        },
        adv: {
          early: ["Clear complet", "Gank par les murs", "Crabe et drake"],
          mid: ["R sous tour", "Cœuracier en premier"],
          late: ["Flank par un mur", "Pick au R"],
          keys: ["Stun contre un mur", "Rocher sur le fuyard", "Cumuls sur une cible"]
        }
      }
    }
  }
};
