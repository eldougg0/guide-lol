export default {
  id: 'Rammus',
  roles: {
    jungle: {
      identity: {
        deb: "Rammus est un <b>tank</b> en carapace. Il <b>roule</b> très vite vers les ennemis <kbd>A</kbd>, se met en boule pour devenir très solide <kbd>Z</kbd> et <b>provoque</b> un ennemi pour l'obliger à l'attaquer <kbd>E</kbd>. Il est terrible contre les équipes qui attaquent beaucoup.",
        adv: "Jungler tank anti-autos : «Démolisseur» [[engage]] rapide (balle), «Boule défensive» armure + RM et renvoi de dégâts, «Provocation frénétique» oblige la cible à l'attaquer. «Frappe ascendante» [[slow]] de zone, [[knock-up]] si lancée en roulant. Sa [[win condition]] : [[gank]] en roulant, puis provoquer le carry AD adverse en [[teamfight]]."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'gank:mid', 'rap', 'red', 'krug', 'scut', 'gank:bot'],
        deb: "Fais trois camps, puis roule vers la ligne du milieu. Arrive en boule, provoque l'ennemi, et ton allié frappe.",
        adv: "[[Gank]] niveau 3 avec A (vitesse) → E. [[Clear]] avec Z contre les monstres. Vise les lignes avec un adversaire AD."
      },
      spells: {
        P: {
          deb: ["Tes attaques font plus de dégâts selon ton armure et ta résistance. Plus tu es solide, plus tu tapes fort.", "Acheter des dégâts : ce n'est pas ton rôle."],
          adv: ["«Carapace cloutée» : AD bonus selon armure et RM. Achète de la solidité, elle devient tes dégâts.", "Objets de dégâts : mauvaise valeur, achète armure et RM."],
          kw: ["Solide : tape plus fort", "Achète de la défense"]
        },
        A: {
          deb: ["Tu te mets en boule et roules de plus en plus vite. Tu frappes et ralentis le premier ennemi touché. C'est ton arrivée sur une ligne.", "Rouler en ligne droite visible depuis loin : arrive par un buisson."],
          adv: ["«Démolisseur» : [[MS]] croissante, dégâts + [[slow]] au contact. Arrive par le côté ou le buisson.", "A coupée par un mur ou un sbire : prévois un chemin libre."],
          kw: ["A : roule très vite", "Frappe à l'arrivée"]
        },
        Z: {
          deb: ["Tu deviens très solide et renvoies des dégâts à ceux qui t'attaquent. Lance-la quand ils te tapent.", "La lancer contre des mages seulement : moins utile, garde-la contre les tireurs."],
          adv: ["«Boule défensive» : armure et RM bonus, renvoi aux autos. Contre les [[ADC]] et combattants.", "Z face à des sorts : le renvoi ne marche qu'aux attaques."],
          kw: ["Z : très solide", "Renvoie les attaques"]
        },
        E: {
          deb: ["Tu provoques un ennemi : il doit t'attaquer pendant un moment. Avec ta boule, il se blesse tout seul.", "Provoquer un mage : il ne fait rien d'utile, mais lance plutôt sur leur tireur."],
          adv: ["«Provocation frénétique» : [[CC]] ciblé, la cible t'attaque. Combo Z → E sur un [[ADC]] : il se tue sur toi.", "E sur un tank : il ne fait pas de dégâts, vise l'[[ADC]]."],
          kw: ["E : provoque un ennemi", "Il doit t'attaquer"]
        },
        R: {
          deb: ["Tu sautes et retombes sur une zone : les ennemis sont blessés et ralentis. En roulant, ils sont aussi projetés en l'air.", "Le lancer sans rouler : pas de projection, roule d'abord."],
          adv: ["«Frappe ascendante» : [[slow]] de zone et dégâts, [[knock-up]] au centre si A est active. Longue portée pour [[gank]].", "R sans A active : pas de [[knock-up]], lance A avant."],
          kw: ["R : saut qui ralentit", "En roulant : soulève"]
        }
      },
      links: {
        deb: "Roule <kbd>A</kbd> vers l'ennemi, <kbd>Z</kbd> en arrivant, puis <kbd>E</kbd> pour le provoquer. Dans les combats, <kbd>R</kbd> pendant que tu roules.",
        adv: "A → R (soulève) → Z → E sur l'[[ADC]]."
      },
      combos: [
        { n: 'Gank', k: 'A Z E', deb: "Rouler, boule, provoquer.", adv: "A → Z → E." },
        { n: 'Combat', k: 'A R E', deb: "Rouler, saut, provoquer.", adv: "A → R → Z → E." },
        { n: 'Contre tireur', k: 'Z E', deb: "Boule, provoquer.", adv: "Z → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Trois camps, puis roule vers le milieu."],
          ["Niveaux 4 à 6", "Aide les lignes, prends le crabe."],
          ["Niveau 6", "Saut en roulant sur les ennemis."],
          ["Après 14:00", "Provoque leur tireur dans les combats."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] A → E."],
          ["6 à 14", "[[Gank]] R, [[drake]]."],
          ["14 à 25", "[[Engage]] et [[peel]]."],
          ["25+", "Z → E sur leur [[ADC]]."]
        ]
      },
      pathing: [
        ["Si une ligne a un ennemi AD", "Aide-la en priorité."],
        ["Si leur jungler est loin", "Prends le crabe."],
        ["Si tu es en retard", "Protège ton tireur en provoquant les plongeurs."]
      ],
      spikes: {
        strong: "Niveau 3, puis avec Cotte épineuse.",
        weak: "Contre les équipes de mages.",
        list: [["Niveau 3", "Premier gank"], ["Niveau 6", "Saut qui soulève"], ["Premier objet", "Renvoie les attaques", 3075], ["Deux objets", "Dégâts de zone", 3068]]
      },
      matchups: {
        hard: [
          ["Karthus", "Ses dégâts magiques ignorent ta boule. Gank ses lignes et prends l'avance."],
          ["Lillia", "Elle te ralentit de loin et ses dégâts sont magiques. Arrive par le buisson."],
          ["Elise", "Ses dégâts sont magiques et elle gank tôt. Couvre tes lignes."],
          ["Nidalee", "Elle te harcèle de loin. Roule vers elle quand son javelot est lancé."],
          ["Fiddlesticks", "Son ultime traverse ta boule. Achète Force de la nature."]
        ],
        easy: [
          ["MasterYi", "Ta boule et ta provocation le font se tuer sur toi : provoque-le dès qu'il saute."],
          ["Kindred", "Ses attaques te font peu de mal : boule et provocation quand elle reste dans sa zone."],
          ["Graves", "Ta boule renvoie ses tirs : provoque-le au contact."],
          ["Belveth", "Elle attaque beaucoup : boule, puis provoque-la."],
          ["Kayn", "Ses dégâts physiques sont réduits par ta boule : gank avant qu'il choisisse sa forme."]
        ]
      },
      synergy: [
        ["Orianna", "Sa sphère sur toi : ton roulement l'amène au milieu."],
        ["Yasuo", "Ton saut en roulant soulève : il enchaîne."],
        ["MissFortune", "Tes ralentissements retiennent les ennemis dans son cône."],
        ["Jinx", "Tu provoques ceux qui plongent sur elle."]
      ],
      builds: [
        ["Contre les attaques", [3075], "Cotte épineuse : renvoie les dégâts et réduit leurs soins."],
        ["Pour les dégâts de zone", [3068], "Égide solaire."],
        ["Contre les tireurs", [3110], "Cœur gelé : ralentit leurs attaques."],
        ["Contre des mages", [4401, 3111], "Force de la nature et Sandales de Mercure."]
      ],
      teamfight: "Roule vers leur groupe et saute pendant que tu roules pour les soulever. Mets-toi en boule et provoque leur tireur : il se blesse sur toi. Si un plongeur va sur ton tireur, provoque-le.",
      mistakes: {
        deb: [
          ["Acheter des dégâts", "Ta solidité devient tes dégâts : achète de la défense."],
          ["Provoquer un tank", "Provoque leur tireur."],
          ["Saut sans rouler", "Roule d'abord pour soulever."]
        ],
        adv: [
          ["Z contre des sorts", "Le renvoi ne marche qu'aux attaques."],
          ["A coupée par un mur", "Prévois ton chemin."],
          ["Ignorer les équipes AP", "Force de la nature."]
        ]
      },
      enemy: {
        deb: [
          ["Ils ont des mages.", "Force de la nature."],
          ["Ils ont des tireurs.", "Boule et provocation."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "R pour les ralentir."],
          ["Ils ont du [[CC]].", "Sandales de Mercure."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps puis roule", "Boule puis provoque", "Crabe après"],
          mid: ["Saut en roulant", "Aide les lignes AD"],
          late: ["Provoque leur tireur", "Protège ton tireur"],
          keys: ["A : roule très vite", "Z : très solide", "E : provoque un ennemi"]
        },
        adv: {
          early: ["Gank niveau 3", "Cotte en premier", "A par le côté"],
          mid: ["R en roulant", "Drake après le gank"],
          late: ["Z puis E sur ADC", "Peel les plongeurs"],
          keys: ["Défense : plus d'AD", "Cœur gelé contre ADC", "Force contre AP"]
        }
      }
    }
  }
};
