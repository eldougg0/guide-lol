export default {
  id: 'Shyvana',
  roles: {
    jungle: {
      identity: {
        deb: "Shyvana est une <b>combattante qui devient dragon</b>. Elle nettoie la jungle très vite avec <kbd>A</kbd> et <kbd>Z</kbd>, ralentit de loin avec sa boule de feu <kbd>E</kbd>, et son ultime <kbd>R</kbd> la transforme en <b>dragon</b> : elle bondit, fait fuir les ennemis et ses sorts deviennent plus forts.",
        adv: "[[Bruiser]] de [[clear]] rapide : «Frappe enflammée» frappe en zone et gagne une réactivation de gros dégâts en dragon. «Égide de feu» donne [[shield]] + [[MS]], et soigne en dragon. «Éruption» [[slow]] et marque. «Vol du dragon» est un [[engage]] de zone qui fait fuir. «Armure d'écailles» cumule des résistances sur les kills et les [[objectif]]s. Sa [[win condition]] : [[farm]] vite, prendre les [[drake]] et entrer en dragon dans le [[teamfight]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut', 'drag'],
        deb: "Fais tous tes camps vite, puis prends le crabe. Tu es plus forte en faisant tes camps qu'en allant aider trop tôt.",
        adv: "Full clear rapide, [[crabe]], puis [[drake]] ou [[gank]] sur une ligne qui a du [[CC]]. Tes cumuls d'écailles viennent des grands monstres."
      },
      spells: {
        P: {
          deb: ["Chaque champion tué, grand monstre ou dragon te donne un peu plus de résistance pour toute la partie.", "Laisser les dragons à l'ennemi : chaque dragon te rend plus solide, prends-les."],
          adv: ["«Armure d'écailles» : résistances permanentes sur kills, grands sbires et grands monstres.", "Négliger les [[objectif]]s : chaque drake et camp épique compte pour tes cumuls."],
          kw: ["Plus solide à chaque dragon", "Prends les objectifs"]
        },
        A: {
          deb: ["Ta prochaine attaque frappe la cible et tout autour d'elle. Tu peux la relancer. En dragon, tu as un coup en plus très puissant sur une seule cible.", "Gaspiller le gros coup en dragon sur un sbire : garde-le pour un champion."],
          adv: ["«Frappe enflammée» : auto en zone réactivable, réactivation bonus en dragon = gros dégâts monocible.", "Lancer la dernière réactivation dragon sur un tank : vise leur carry."],
          kw: ["A : coup en zone", "Dragon : coup puissant"]
        },
        Z: {
          deb: ["Tu reçois un bouclier et tu cours plus vite, puis la zone autour de toi explose. En dragon, l'explosion te soigne si elle touche un champion.", "La lancer loin des ennemis : reste au contact pour l'explosion."],
          adv: ["«Égide de feu» : [[shield]] + [[MS]], explosion retardée, soin en dragon. Ton approche et ton [[sustain]].", "Z trop tôt avant de toucher : lance-la au moment où tu arrives sur eux."],
          kw: ["Z : bouclier et vitesse", "Dragon : te soigne"]
        },
        E: {
          deb: ["Tu lances une boule de feu qui explose sur le premier grand ennemi et le ralentit. En dragon, elle traverse et laisse une traînée de feu.", "La tirer à travers les sbires : vise un chemin libre vers le champion."],
          adv: ["«Éruption» : projectile qui [[slow]], explosion de zone ; en dragon, traverse et laisse du feu au sol.", "E gâchée en début de combat : garde-la pour ralentir celui qui fuit."],
          kw: ["E : boule qui ralentit", "Dragon : traverse"]
        },
        R: {
          deb: ["Tu deviens un <b>dragon</b> et tu bondis en avant. Les ennemis sur ton chemin <b>fuient</b> de peur. En dragon, tous tes sorts sont plus forts.", "Bondir seule sur cinq ennemis : attends que ton équipe suive."],
          adv: ["«Vol du dragon» : transformation + bond qui fait fuir. Renforce A, Z et E. Ton [[engage]] de [[teamfight]].", "R pour fuir à travers eux : bondis vers ton équipe, pas dans la leur."],
          kw: ["R : bondit en dragon", "Les ennemis fuient"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> pour courir vers l'ennemi, <kbd>E</kbd> pour le ralentir, puis <kbd>A</kbd> en attaquant. En combat, <kbd>R</kbd> pour bondir en dragon.",
        adv: "Z → E → A (relance). En dragon : R → E → Z → A et réactivation finale sur le carry."
      },
      combos: [
        { n: 'Gank', k: 'Z E A', deb: "Cours, ralentis, frappe.", adv: "Z (MS) → E → A réactivée." },
        { n: 'Dragon', k: 'R E Z A', deb: "Bondis, boule, bouclier, coup.", adv: "R → E traversante → Z → A + réactivation." },
        { n: 'Objectif', k: 'A Z E', deb: "Frappe, bouclier, boule.", adv: "Clear en zone, puis [[smite]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tous tes camps vite."],
          ["Niveaux 4 à 6", "Prends le crabe et aide une ligne qui a un étourdissement."],
          ["Niveau 6", "Bondis en dragon sur les combats autour du dragon."],
          ["Après 14:00", "Prends tous les dragons possibles."]
        ],
        adv: [
          ["0 à 6", "Full [[clear]] rapide, [[crabe]]."],
          ["6 à 14", "[[Drake]] et [[gank]] avec R."],
          ["14 à 25", "[[Teamfight]] en dragon, Jak'Sho."],
          ["25+", "R d'[[engage]] sur leur [[backline]]."]
        ]
      },
      pathing: [
        ["Si une ligne a un étourdissement", "Aide-la après ton premier tour de camps."],
        ["Avant un dragon", "Arrive avec tes sorts prêts et prends-le."],
        ["Si tu es en retard", "Farm et joue autour des objectifs, pas en duel."]
      ],
      spikes: {
        strong: "Niveau 6 et à deux objets.",
        weak: "Avant le niveau 6 contre les invasions.",
        list: [["Niveau 6", "Forme de dragon"], ["Premier objet", "Gros coup", 3078], ["Deux objets", "Très solide", 6665], ["Trois objets", "Survie", 3053]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il envahit tôt et te bat en duel. Reste près de tes lignes avant le niveau 6."],
          ["Kindred", "Elle vole tes camps. Place une balise près de tes buffs et reste en groupe."],
          ["Nidalee", "Elle te harcèle et vole tes camps. Clear vite et évite le duel tôt."],
          ["Graves", "Il te bat en duel et envahit. Joue avec tes lignes et prends l'autre côté de la carte."],
          ["Elise", "Elle te punit tôt. Clear du côté opposé à elle avant le niveau 6."]
        ],
        easy: [
          ["Amumu", "Il est lent à nettoyer : farm plus vite et prends les dragons."],
          ["Ivern", "Il ne se bat pas tôt : vole-lui ses camps."],
          ["Sejuani", "Elle est lente tôt : envahis son côté après ton premier tour."],
          ["Zac", "Il n'a pas de dégâts tôt : prends les dragons avant lui."],
          ["Nunu", "Il a peu de dégâts : bats-le en duel autour du crabe."]
        ]
      },
      synergy: [
        ["Nautilus", "Son crochet tient l'ennemi : arrive en dragon dessus."],
        ["Orianna", "Sa boule sur toi : ton bond l'emmène au milieu d'eux."],
        ["Yasuo", "Pas de projection, mais tes ennemis groupés : il nettoie derrière ton bond."],
        ["Malphite", "Son ultime projette : bondis sur eux pendant qu'ils sont en l'air."]
      ],
      builds: [
        ["Contre des cibles fragiles", [3078], "Force de la trinité : gros coup en dragon."],
        ["Contre du burst", [3053, 3111], "Sterak et Sandales : survis au début du combat."],
        ["Contre des tanks", [3071], "Couperet noir : réduit leur armure en combat long."],
        ["Pour tenir", [6665, 3065], "Jak'Sho et Visage spirituel : résistances et soins."]
      ],
      teamfight: "Attends que ton tank engage ou que leurs sorts soient partis, puis bondis en dragon sur leur groupe. Boule qui traverse, bouclier qui soigne, et frappe leur carry avec le gros coup.",
      mistakes: {
        deb: [
          ["Aider trop tôt", "Fais tes camps d'abord, tu es plus forte ensuite."],
          ["Bondir seule", "Attends que ton équipe suive."],
          ["Laisser les dragons", "Chaque dragon te rend plus solide."]
        ],
        adv: [
          ["Réactivation dragon sur un tank", "Le tank encaisse sans risque : garde-la pour le carry."],
          ["Duel contre un jungler fort tôt", "Il gagne tôt : clear du côté opposé et joue ton [[scaling]]."],
          ["R pour fuir vers eux", "Tu atterris au milieu d'eux : bondis vers ton équipe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Place une balise et reste près de tes alliés."],
          ["Ils vont te ralentir.", "Bouclier et vitesse pour approcher."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "R pour arriver d'un coup, Z pour le [[MS]]."],
          ["Ils ont un jungler d'[[invade]].", "Clear côté opposé à lui."]
        ]
      },
      compact: {
        deb: {
          early: ["Tous tes camps vite", "Crabe ensuite", "Aide une ligne contrôlée"],
          mid: ["Dragon en dragon", "Bondis avec l'équipe"],
          late: ["Prends les dragons", "Gros coup sur le carry"],
          keys: ["A : coup en zone", "E : boule qui ralentit", "R : bondit en dragon"]
        },
        adv: {
          early: ["Full clear rapide", "Évite les duels", "Crabe puis drake"],
          mid: ["Gank avec R", "Trinité en premier"],
          late: ["Engage en dragon", "Jak'Sho pour tenir"],
          keys: ["Écailles sur objectifs", "Réactivation dragon", "Z soigne en dragon"]
        }
      }
    }
  }
};
