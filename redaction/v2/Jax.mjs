export default {
  id: 'Jax',
  roles: {
    top: {
      identity: {
        deb: "Jax est un combattant qui devient <b>très fort avec le temps</b>. Il <b>saute</b> sur un ennemi avec <kbd>A</kbd>, <b>esquive</b> les attaques puis <b>étourdit</b> autour de lui avec <kbd>E</kbd>. Plus il tape, plus il tape vite.",
        adv: "[[Bruiser]] de [[scaling]] : «Contre-attaque» esquive toutes les attaques de base et finit par un [[stun]] de zone, ce qui lui gagne les [[trade]] contre les combattants au contact. «Acharnement» et «Maître d'armes» récompensent les combats longs. Sa [[win condition]] : survivre à la ligne, atteindre deux objets, puis [[split push]] et [[1v1]] tout le monde."
      },
      spells: {
        P: {
          deb: ["Chaque attaque d'affilée te fait taper plus vite. Continue d'attaquer pour devenir de plus en plus fort.", "Arrêter d'attaquer en plein combat : les bonus retombent."],
          adv: ["«Acharnement» : AS cumulée par attaque consécutive. Tes combats longs sont gagnants ; tes [[trade]] courts moins.", "Prendre des échanges courts à pleine vie adverse : tu ne cumules rien."],
          kw: ["Attaques : plus vite", "Combats longs gagnants"]
        },
        A: {
          deb: ["Tu <b>sautes</b> sur une cible : un ennemi (tu le frappes) ou un allié, un sbire, une balise. Pratique pour fuir en sautant sur une balise.", "Sauter sur l'ennemi en premier : il voit ton esquive venir et recule."],
          adv: ["«Frappe bondissante» : bond ciblé sur toute unité, [[ward]] incluse ([[ward]] jump). Sert à l'[[engage]] après E et à la fuite par-dessus les murs.", "A en ouverture sans E : l'ennemi a le temps de réagir à ta contre-attaque."],
          kw: ["A : bond", "Sur une balise : fuite"]
        },
        Z: {
          deb: ["Ta prochaine attaque fait plus de dégâts. Utilise-la juste après une attaque pour la relancer vite.", "L'oublier : elle sert aussi à achever les sbires."],
          adv: ["«Élargissement» : renforcement d'auto, réinitialise l'auto. AA → Z → AA pour un [[burst]] court ; sert à [[last hit]] sous tour.", "Z avant la première auto : tu perds la réinitialisation."],
          kw: ["Z : coup renforcé", "Après une attaque"]
        },
        E: {
          deb: ["Pendant un court moment, tu <b>esquives toutes les attaques</b> normales. À la fin (ou si tu relances), tu <b>étourdis</b> les ennemis autour de toi.", "La lancer contre des sorts : elle n'esquive que les attaques normales, pas les sorts."],
          adv: ["«Contre-attaque» : esquive des attaques de base, réduction des dégâts de zone, [[stun]] de zone à la fin ou en recast. E → A → recast : arrivée sur la cible avec le [[stun]].", "Recast trop tôt : tu raccourcis l'esquive et le [[stun]] rate."],
          kw: ["E : esquive les coups", "Puis étourdit"]
        },
        R: {
          deb: ["Toutes les trois attaques, tu fais des dégâts en plus. Lance le sort pour frapper autour de toi et devenir <b>beaucoup plus solide</b>.", "Le garder trop longtemps : lance-le dès que le combat commence."],
          adv: ["«Maître d'armes» : passif tous les 3 coups, actif dégâts de zone + armure et RM selon les champions touchés. Ton outil de [[1v1]] et de [[teamfight]].", "R lancé seul en [[split push]] sans ennemi : aucun champion touché, peu de résistances."],
          kw: ["R : plus solide", "3e coup : bonus"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour esquiver, <kbd>A</kbd> pour sauter sur l'ennemi, relance <kbd>E</kbd> pour l'étourdir, puis <kbd>Z</kbd> après une attaque. <kbd>R</kbd> si le combat dure.",
        adv: "E → A → AA → Z → recast E ([[stun]]) → R. Contre un combattant, attends son [[engage]] et réponds avec E."
      },
      combos: [
        { n: 'Échange', k: 'E A AA Z', deb: "Esquive, saute, attaque, coup renforcé.", adv: "E, A, AA, Z, recast E." },
        { n: 'All-in', k: 'E A Z R', deb: "Esquive, saute, coup renforcé, ultime.", adv: "E, A, Z, R, autos." },
        { n: 'Fuite', k: 'A', deb: "Saute sur une balise ou un sbire allié.", adv: "[[Ward]] jump par-dessus un mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Garde <kbd>E</kbd> pour quand l'ennemi t'attaque."],
          ["Niveaux 4 à 6", "Échange avec E, A, Z, puis repars."],
          ["Niveau 6", "Tu tiens plus longtemps : combats longs."],
          ["Après 14:00", "Pousse une ligne seul et bats-toi à 1 contre 1."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], E en réponse."],
          ["6 à 14", "Trinité, [[trade]] longs."],
          ["14 à 25", "[[Split push]] et [[1v1]]."],
          ["25+", "[[Flank]], E au cœur du combat."]
        ]
      },
      waves: [
        ["Contre un ennemi qui harcèle de loin", "Laisse la vague venir vers ta tour : il doit s'approcher."],
        ["Après un bon échange", "[[Slow push]] et va voir la rivière."],
        ["Pour [[split push]]", "Pousse avec ward jump prêt pour fuir."]
      ],
      spikes: {
        strong: "Après Force de la trinité, puis à deux objets.",
        weak: "Niveaux 1 à 3 contre les champions qui harcèlent de loin.",
        list: [["Niveau 6", "Plus solide"], ["Premier objet", "Gros dégâts", 3078], ["Deux objets", "Réduit l'armure", 3071], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Teemo", "Son aveuglement annule tes attaques, et E ne l'empêche pas. Attends la fin de l'aveuglement avant d'engager."],
          ["Malphite", "Il réduit ta vitesse d'attaque et te harcèle de loin. [[Farm]] et attends deux objets avant de te battre."],
          ["Kennen", "Ses sorts passent ta contre-attaque et il fuit vite. Ne le poursuis pas : E seulement contre son saut."],
          ["Vayne", "Elle te repousse contre le mur et ses tirs te tuent vite. Garde E pour sa fenêtre d'attaques et A pour revenir."],
          ["Poppy", "Son Z arrête ton saut. Saute seulement quand son Z est utilisé."]
        ],
        easy: [
          ["Irelia", "Ton esquive annule ses attaques : E quand elle fonce."],
          ["Fiora", "Elle attaque au contact : E coupe son échange."],
          ["Tryndamere", "Il tape seulement en attaques de base : E et il perd."],
          ["Yasuo", "Ses attaques de base sont annulées : E pendant son échange."],
          ["Renekton", "Tu gagnes le combat long : attends la fin de sa fureur."]
        ]
      },
      synergy: [
        ["Lulu", "Son bouclier et son ultime te gardent en vie dans le combat long."],
        ["Orianna", "Sa boule sur toi : tu sautes, ses dégâts suivent."],
        ["Janna", "Son bouclier te donne plus de dégâts."],
        ["Amumu", "Il bloque leur équipe pendant que tu tapes."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : avec E, leurs attaques de base passent mal."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : on t'arrête moins en combat long."],
        ["Contre un [[burst]] fort", [6333], "Danse de la mort : étale les dégâts reçus."],
        ["Pour [[split push]]", [3742], "Plaque du mort : vitesse pour arriver ou fuir."]
      ],
      teamfight: "Arrive par le côté. E au milieu de leur équipe, A sur leur tireur, recast E pour étourdir, R pour tenir. Leur tireur ne peut plus te taper pendant l'esquive.",
      mistakes: {
        deb: [
          ["Lancer E contre des sorts", "Elle n'esquive que les attaques normales : contre un mage, garde-la pour son allié au contact."],
          ["Sauter en premier", "L'ennemi voit venir ton esquive et recule : lance E, puis saute avec A."],
          ["Faire des échanges courts", "Tes bonus montent avec les attaques d'affilée : reste au contact si ta vie le permet."]
        ],
        adv: [
          ["Recast E trop tôt", "Tu raccourcis l'esquive et le [[stun]] rate : recast seulement au contact."],
          ["Oublier le [[ward]] jump", "Sans lui, tu n'as pas de fuite en [[split push]] : garde une [[ward]] pour sauter par-dessus un mur."],
          ["Lancer R sans champion autour", "Les résistances dépendent des champions touchés : lance-le au cœur du combat."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin au début.", "Laisse la vague près de ta tour : ils doivent s'approcher, et ton saut les atteint."],
          ["Ils vont attendre la fin de ton esquive.", "Relance E au contact, pas avant : ils ne peuvent pas attendre si tu es déjà sur eux."]
        ],
        adv: [
          ["Ils jouent des dégâts magiques.", "E ne bloque pas les sorts : Mercure et R tôt dans le combat pour la résistance magique."],
          ["Ils jouent beaucoup de [[CC]].", "Mercure, et entre après leur [[engage]] par le côté."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "Garde l'esquive", "Échange puis repars"],
          mid: ["Combat long", "Ultime : plus solide"],
          late: ["Pousse une ligne seul", "1 contre 1"],
          keys: ["E : esquive puis étourdit", "A : saute", "Z : coup renforcé"]
        },
        adv: {
          early: ["E en réponse", "Farm avant deux objets", "AA Z AA"],
          mid: ["Trinité en premier", "Trade long"],
          late: ["Split push", "Flank le carry"],
          keys: ["Ward jump pour fuir", "E contre attaques", "Mercure contre CC"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Jax en jungle nettoie bien les camps et devient <b>très fort en fin de partie</b>. Il <b>saute</b> sur l'ennemi avec <kbd>A</kbd> pour aider une ligne, et l'<b>étourdit</b> avec <kbd>E</kbd>.",
        adv: "Jungler de [[scaling]] : clear solide grâce à «Acharnement», [[gank]] direct avec «Frappe bondissante» et [[stun]] de «Contre-attaque». Moins fort tôt que les junglers d'[[invade]] ; sa [[win condition]] est d'atteindre deux objets sans perte, puis [[skirmish]] et [[split push]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Fais tous tes camps en commençant par le Red, puis aide une ligne ou prends le crabe. Tu deviens fort plus tard : ne prends pas de risques tôt.",
        adv: "[[Full clear]] Red → Krug → Rapaces → Loups → Blue → Gromp, puis crabe. [[Gank]] seulement sur une ligne poussée ou avec du [[CC]]."
      },
      spells: {
        P: {
          deb: ["Tes attaques d'affilée te font taper plus vite. Sur les camps, ça accélère ton nettoyage.", "Changer de cible tout le temps : les bonus retombent, reste sur un monstre."],
          adv: ["«Acharnement» : AS cumulée, idéale pour les camps et les [[skirmish]] longs.", "Fuir les [[skirmish]] longs à niveau égal : c'est là que tu gagnes."],
          kw: ["Attaques : plus vite", "Nettoie vite"]
        },
        A: {
          deb: ["Tu sautes sur un ennemi, un allié, un sbire ou une balise. En jungle, tu passes par-dessus les murs en sautant sur une balise.", "Sauter sur l'ennemi depuis la rivière à découvert : il te voit et recule sous sa tour."],
          adv: ["«Frappe bondissante» : [[gank]] par-dessus les murs avec une [[ward]] ; aussi pour [[steal]] un [[objectif]] avec le [[smite]].", "Gâcher A pour arriver : garde-le pour suivre après E."],
          kw: ["A : saute", "Par-dessus les murs"]
        },
        Z: {
          deb: ["Ta prochaine attaque fait plus de dégâts. Utilise-la entre deux attaques sur les camps.", "La lancer avant d'attaquer : tu perds le coup rapide qui suit."],
          adv: ["«Élargissement» : reset d'auto pour le clear et le [[burst]] en [[gank]].", "Z hors d'une attaque : tu perds la réinitialisation, donc du temps de clear."],
          kw: ["Z : coup renforcé", "Entre deux attaques"]
        },
        E: {
          deb: ["Tu esquives les attaques normales un moment, puis tu étourdis autour de toi. Pour aider une ligne, lance-la avant de sauter.", "La lancer contre un mage : ses sorts passent quand même."],
          adv: ["«Contre-attaque» : réduit les dégâts des camps aussi. En [[gank]] : E → A → recast.", "Recast avant d'être au contact : le [[stun]] rate."],
          kw: ["E : esquive", "Puis étourdit"]
        },
        R: {
          deb: ["Toutes les trois attaques, tu fais plus de dégâts. Lance-le pour devenir beaucoup plus solide quand un combat éclate.", "Le garder pour plus tard : lance-le dès que le combat commence."],
          adv: ["«Maître d'armes» : armure et RM selon les champions touchés, ton outil de [[skirmish]] autour des [[objectif]].", "R loin des champions : presque pas de résistances."],
          kw: ["R : solide", "En combat"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> esquive, <kbd>A</kbd> saute sur l'ennemi, relance <kbd>E</kbd> pour l'étourdir. <kbd>Z</kbd> après une attaque.",
        adv: "E → A → AA → Z → recast E. Ward jump pour un [[gank]] par le mur."
      },
      combos: [
        { n: 'Gank', k: 'E A AA Z', deb: "Esquive, saute, attaque, coup renforcé.", adv: "E, A, AA, Z, recast E." },
        { n: 'Mur', k: 'A', deb: "Pose une balise derrière le mur et saute dessus.", adv: "[[Ward]] jump pour [[gank]] ou fuir." },
        { n: 'Combat', k: 'E A R', deb: "Esquive, saute, ultime.", adv: "E, A, R, autos." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tous tes camps."],
          ["Niveaux 4 à 6", "Aide une ligne poussée."],
          ["Niveau 6", "Tu tiens plus en combat."],
          ["Après 14:00", "Combats autour des objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]] et crabe."],
          ["6 à 14", "[[Gank]] avec [[ward]] jump."],
          ["14 à 25", "[[Skirmish]] et [[split push]]."],
          ["25+", "[[Flank]] sur le carry."]
        ]
      },
      pathing: [
        ["Contre un jungler fort tôt", "Évite son côté et fais tes camps."],
        ["Ligne poussée", "[[Gank]] là : E → A."],
        ["Après deux objets", "[[Invade]] sa jungle."]
      ],
      spikes: {
        strong: "Deux objets.",
        weak: "Niveaux 1 à 4 contre les junglers d'[[invade]].",
        list: [["Niveau 6", "Solide"], ["Premier objet", "Gros dégâts", 3078], ["Deux objets", "Réduit l'armure", 3071], ["Trois objets", "Bouclier", 3053]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il est plus fort que toi avant deux objets et envahit tôt. Pose une balise à ton entrée de jungle et fais tes camps du côté opposé."],
          ["Elise", "Elle gank très tôt et son cocon passe ton esquive. Va aider la ligne qu'elle vise, ou prends ses camps pendant son gank."],
          ["Nidalee", "Elle vole tes camps et te harcèle de loin. Ne la poursuis pas dans sa jungle : fais tes camps, elle ne te tue pas à 1 contre 1 plus tard."],
          ["Graves", "Ses tirs de près te tuent avant le combat long. Combats seulement avec une ligne alliée à côté."],
          ["Kindred", "Elle reste loin et fuit ton saut. Garde E et A pour quand elle saute ; tu la rattrapes à deux objets."]
        ],
        easy: [
          ["MasterYi", "Il tape avec des attaques normales : E pendant son assaut, il perd tout son combat."],
          ["Belveth", "Ses attaques rapides sont toutes esquivées par E : laisse-la engager, puis réponds."],
          ["XinZhao", "Il fonce et attaque au contact : E à son arrivée, tu gagnes le combat long."],
          ["Warwick", "Son ultime en ligne droite : saute dessus avec E déjà lancé, ton étourdissement suit."],
          ["Udyr", "Il fonce au contact : E annule son échange, tu le bats à partir de deux objets."]
        ]
      },
      synergy: [
        ["Orianna", "Sa boule sur toi : tu sautes au milieu, son ultime part avec toi."],
        ["Lulu", "Son ultime te garde en vie pendant ton combat long."],
        ["Leona", "Elle engage et immobilise : tu sautes sur la cible avec E déjà lancé."],
        ["Yasuo", "Il a besoin d'ennemis en l'air : ton étourdissement de zone garde leur groupe pour ses tornades."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : avec E, leurs attaques de base passent mal."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : on t'arrête moins en [[skirmish]]."],
        ["Contre un [[burst]] fort", [6333], "Danse de la mort : étale les dégâts reçus pendant ton combat long."],
        ["Pour [[gank]] plus vite", [3742], "Plaque du mort : vitesse pour arriver sur les lignes."]
      ],
      teamfight: "Arrive par le côté, depuis le brouillard. E au milieu de leur équipe, A sur leur tireur, recast E pour étourdir, R pour tenir. Fais-le après le premier [[engage]] adverse.",
      mistakes: {
        deb: [
          ["Te battre en jungle trop tôt", "Tu es faible avant deux objets : fais tes camps et évite les duels."],
          ["Gank une ligne qui n'est pas poussée", "L'ennemi est près de sa tour : choisis une ligne poussée vers ton côté."],
          ["Sauter avant d'esquiver", "Lance E d'abord : l'ennemi ne pourra plus te taper en retour."]
        ],
        adv: [
          ["Oublier le [[ward]] jump en [[gank]]", "Pose une [[ward]] derrière le mur de la ligne et saute : l'ennemi ne te voit pas venir."],
          ["Ne pas contester le crabe", "Prends-le avec ta ligne en [[prio]], ton clear est assez solide."],
          ["Abandonner le [[split push]]", "À deux objets, tu bats presque tout le monde seul : prends une ligne quand rien n'est à faire."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont venir dans ta jungle tôt.", "Fais tes camps du côté opposé et pose une balise à ton entrée."],
          ["Ils vont harceler de loin.", "Saute sur un sbire ou une balise pour te rapprocher."]
        ],
        adv: [
          ["Ils ont un jungler d'[[invade]].", "[[Track]] son départ et sois là où il n'est pas."],
          ["Ils ont du [[CC]] magique.", "Mercure et R tôt : E ne bloque pas les sorts."]
        ]
      },
      compact: {
        deb: {
          early: ["Fais tous tes camps", "Pas de risque tôt", "Aide une ligne poussée"],
          mid: ["Esquive puis saute", "Combats autour des objectifs"],
          late: ["Pousse une ligne seul", "Saute sur leur carry"],
          keys: ["E : esquive", "A : saute", "R : plus solide"]
        },
        adv: {
          early: ["Full clear Red", "Crabe après clear", "Gank lignes poussées"],
          mid: ["Ward jump pour gank", "Trinité en premier"],
          late: ["Invade à deux objets", "Flank le carry"],
          keys: ["E A recast", "Smite et A pour steal", "Mercure contre CC"]
        }
      }
    }
  }
};
