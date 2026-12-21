export default {
  id: 'Kled',
  roles: {
    top: {
      identity: {
        deb: "Kled chevauche <b>Skaarl</b>, un lézard qui prend les coups à sa place. Quand Skaarl n'a plus de vie, Kled tombe à pied et devient plus faible. En se battant à pied, il remplit une jauge de <b>courage</b> : quand elle est pleine, Skaarl revient. Il attrape les ennemis avec son piège <kbd>A</kbd> et fonce avec son ultime <kbd>R</kbd>.",
        adv: "[[Bruiser]] d'[[all-in]] : «Skaarl, le Lézard froussard» lui donne une seconde barre de vie (Skaarl) et une phase à pied qui recharge le courage. «Piège à ours en laisse» tire la cible vers lui, «Joute» repasse à travers elle, «Penchant pour la violence» donne quatre attaques rapides. Sa [[win condition]] : gagner les [[all-in]] tôt, puis «Chaaaaaaaargez !!!» pour lancer les combats de loin avec son équipe derrière."
      },
      spells: {
        P: {
          deb: ["Skaarl prend les dégâts. Quand il tombe à zéro, tu continues à pied ; frappe des ennemis pour remplir ton courage et faire revenir Skaarl.", "Fuir quand tu es à pied : bats-toi un peu pour récupérer Skaarl."],
          adv: ["«Skaarl, le Lézard froussard» : deux barres de vie. À pied, le courage remonte en frappant des sbires et des champions ; Skaarl revient avec une partie de sa vie. Gère ton [[trade]] pour remonter sur Skaarl au bon moment.", "Engager quand Skaarl est presque mort : tu tombes au début du combat."],
          kw: ["Skaarl prend les coups", "Courage : il revient"]
        },
        A: {
          deb: ["Sur Skaarl : tu lances un piège qui s'accroche à un ennemi. S'il reste accroché, il est <b>tiré vers toi</b>. À pied, c'est un tir de pistolet qui te repousse en arrière.", "Le lancer à travers les sbires : il s'accroche au premier."],
          adv: ["«Piège à ours en laisse» : [[skillshot]] qui accroche puis tire la cible si elle reste à portée. À pied : tir à distance qui te projette en arrière et rend du courage.", "A sans suite : la cible casse le lien en reculant."],
          kw: ["A : piège à ours", "Tire l'ennemi vers toi"]
        },
        Z: {
          deb: ["Tes quatre prochaines attaques sont très rapides, et la quatrième fait plus mal. Il se déclenche tout seul quand tu attaques.", "Le déclencher sur un sbire avant l'échange."],
          adv: ["«Penchant pour la violence» : passif, quatre autos à AS maximale, la 4e avec dégâts bonus. Fait tes dégâts d'[[all-in]].", "Ouvrir sur un sbire : la rafale est gâchée avant le champion."],
          kw: ["Z : quatre attaques", "La 4e fait mal"]
        },
        E: {
          deb: ["Tu fonces dans une direction et tu frappes ce que tu traverses. Si tu touches un champion, tu peux relancer pour repasser à travers lui.", "Le lancer pour entrer sans toucher personne : tu perds la relance."],
          adv: ["«Joute» : dash, puis recast à travers la cible touchée. Sert d'[[engage]] après A ou de fuite.", "E sans champion touché : pas de recast pour sortir."],
          kw: ["E : fonce", "Touché : repasse"]
        },
        R: {
          deb: ["Tu charges très loin vers un endroit, avec un bouclier, et tu laisses une traînée qui fait courir tes alliés. Skaarl fonce sur le premier ennemi touché.", "Charger seul : ton équipe doit pouvoir suivre la traînée."],
          adv: ["«Chaaaaaaaargez !!!» : charge à longue distance, [[shield]], traînée de [[MS]] alliée. Ton [[engage]] d'équipe et ton outil de [[flank]].", "R sans ton équipe derrière : tu arrives seul au milieu d'eux."],
          kw: ["R : charge lointaine", "Équipe suit la traînée"]
        }
      },
      links: {
        deb: "Piège <kbd>A</kbd> sur l'ennemi, attends qu'il soit tiré, attaque (quatre coups rapides), puis <kbd>E</kbd> à travers lui et relance. À pied, frappe pour faire revenir Skaarl.",
        adv: "A → tirage → AA × 4 (Z) → E → recast E. À pied : A (pistolet) pour reculer et regagner du courage."
      },
      combos: [
        { n: 'All-in', k: 'A AA E', deb: "Piège, attaques, fonce, refonce.", adv: "A → tirage → autos → E → recast." },
        { n: 'Engage', k: 'R A E', deb: "Charge, piège, fonce.", adv: "R → A → E à travers." },
        { n: 'À pied', k: 'A AA', deb: "Tir de pistolet, attaques pour le courage.", adv: "A à pied pour reculer, autos sur les sbires." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Piège sur l'ennemi quand il prend un sbire, puis attaques."],
          ["Niveaux 4 à 6", "Échange court, recule avant que Skaarl tombe."],
          ["Niveau 6", "Charge : va aider au dragon avec ton équipe."],
          ["Après 14:00", "Charge sur l'ennemi isolé, ton équipe suit."]
        ],
        adv: [
          ["0 à 6", "[[All-in]] avec Skaarl plein."],
          ["6 à 14", "[[Roam]] et [[rotate]] avec R."],
          ["14 à 25", "[[Engage]] R pour l'équipe."],
          ["25+", "[[Flank]] avec R, E de sortie."]
        ]
      },
      waves: [
        ["Pour l'[[all-in]]", "Laisse la vague près de ta tour : l'ennemi doit avancer à portée du piège."],
        ["À pied", "Frappe les sbires pour remonter ton courage avant de repartir."],
        ["Après un kill", "Pousse et prends les [[plaques]]."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6, puis après Couperet noir.",
        weak: "À pied, et contre les champions qui fuient le piège.",
        list: [["Niveau 3", "Piège, fonce"], ["Niveau 6", "Charge"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Bouclier", 3053]]
      },
      matchups: {
        hard: [
          ["Quinn", "Elle te tire de loin et te repousse quand tu fonces. Attends son repoussement avant de lancer E."],
          ["Vayne", "Elle te repousse contre le mur et fuit ton piège. Piège seulement quand son saut est utilisé."],
          ["Teemo", "Son aveuglement coupe tes quatre attaques. Engage quand l'aveuglement est en recharge."],
          ["Jax", "Son esquive annule tes quatre attaques. Attends la fin de son esquive pour attaquer."],
          ["Kennen", "Il te harcèle de loin et t'étourdit quand tu fonces. Fonce quand ses marques sont tombées."]
        ],
        easy: [
          ["Nasus", "Lent tôt : piège et [[all-in]] dès le niveau 2."],
          ["Malphite", "Il ne te bat pas tôt : [[all-in]] avec Skaarl plein."],
          ["Yorick", "Ses goules ne tiennent pas ton [[all-in]] : attaque-le avant son ultime."],
          ["Gangplank", "Fragile tôt : piège et attaque."],
          ["Kayle", "Très faible tôt : [[all-in]] à chaque piège."]
        ]
      },
      synergy: [
        ["Orianna", "Sa boule sur toi pendant ta charge : son ultime arrive avec toi au milieu d'eux."],
        ["Galio", "Il suit ta charge avec son ultime et protège ton arrivée."],
        ["Yasuo", "Ta charge ouvre le combat, ses tornades suivent les ennemis projetés."],
        ["MissFortune", "Ta charge immobilise les ennemis : sa pluie de balles les touche."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : Skaarl et toi encaissez mieux."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : on t'arrête moins après ta charge."],
        ["Contre un [[burst]] fort", [6333], "Danse de la mort : étale les dégâts reçus."],
        ["Pour courir vers eux", [3742], "Plaque du mort : vitesse pour ton [[engage]]."]
      ],
      teamfight: "Attends le bon moment, puis charge avec R vers leur [[backline]], ton équipe derrière toi sur la traînée. Piège sur la cible, quatre attaques, E à travers elle. À pied, recule et frappe pour récupérer Skaarl.",
      mistakes: {
        deb: [
          ["Engager quand Skaarl est presque mort", "Tu tombes tout de suite : attends qu'il ait de la vie."],
          ["Charger seul", "Ton équipe doit suivre la traînée."],
          ["Fuir à pied", "Frappe des sbires pour faire revenir Skaarl."]
        ],
        adv: [
          ["A sans suite", "La cible casse le lien : enchaîne E pour rester proche."],
          ["Rafale de Z sur un sbire", "Garde les quatre attaques pour le champion."],
          ["E sans champion touché", "Pas de recast : garde-le pour quand A a touché."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont reculer pour casser ton piège.", "Fonce avec E pendant que le piège tient."],
          ["Ils vont t'aveugler ou esquiver.", "Attends la fin de leur sort pour attaquer."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "Charge depuis un autre angle avec R."],
          ["Ils ont du [[kite]] à distance.", "Plaque du mort et R pour les atteindre."]
        ]
      },
      compact: {
        deb: {
          early: ["Piège puis attaques", "Échange court", "Recule avant la chute"],
          mid: ["Charge au dragon", "Équipe derrière toi"],
          late: ["Charge sur l'isolé", "À pied : frappe"],
          keys: ["A : piège à ours", "E : fonce deux fois", "R : charge lointaine"]
        },
        adv: {
          early: ["All-in Skaarl plein", "Rafale sur champion", "Freeze près tour"],
          mid: ["Couperet en premier", "Rotate avec R"],
          late: ["Engage R équipe", "Flank puis E sortie"],
          keys: ["Courage à pied", "Mercure contre CC", "A puis E collé"]
        }
      }
    }
  }
};
