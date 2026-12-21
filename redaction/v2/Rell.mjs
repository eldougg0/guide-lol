export default {
  id: 'Rell',
  roles: {
    support: {
      identity: {
        deb: "Rell est une <b>support tank</b> qui engage. Elle charge à cheval avec un allié <kbd>E</kbd>, puis <b>saute de son cheval</b> pour projeter les ennemis en l'air <kbd>Z</kbd>. Son ultime <kbd>R</kbd> <b>attire</b> tous les ennemis autour d'elle.",
        adv: "Support d'[[engage]] : «Ferromancie : Descendre en piqué» [[knock-up]] de zone + [[shield]] (à cheval), «Frappe dislocatrice» [[stun]] en ligne qui brise les boucliers, «Joute endiablée» [[MS]] pour elle et un allié. «Tempête magnétique» attire tout autour. «Mise en pièces» vole armure et RM. Sa [[win condition]] : E → Z → R sur plusieurs ennemis."
      },
      spells: {
        P: {
          deb: ["Tes coups volent un peu d'armure et de résistance aux ennemis : tu deviens plus solide, eux plus fragiles.", "Oublier d'attaquer en combat : attaque leur ligne de front."],
          adv: ["«Mise en pièces» : vol d'armure et RM par coup. Attaque la [[frontline]] adverse en [[teamfight]].", "Ne pas attaquer au contact : chaque coup vole des résistances."],
          kw: ["Vole armure et résistance", "Attaque en combat"]
        },
        A: {
          deb: ["Un coup de lance devant toi : les ennemis touchés sont <b>étourdis</b> et perdent leurs boucliers. Lance-le après ton saut.", "La lancer avant le saut : ils s'écartent, saute d'abord."],
          adv: ["«Frappe dislocatrice» : [[stun]] en ligne, brise les [[shield]]. Après Z ou pour [[peel]].", "A gâchée sur un ennemi loin : garde-la pour le contact."],
          kw: ["A : étourdit en ligne", "Brise les boucliers"]
        },
        Z: {
          deb: ["À cheval : tu sautes et retombes en armure, projetant les ennemis en l'air, avec un bouclier. À pied, tu peux rappeler ton cheval pour courir.", "Sauter sans ton tireur derrière : lance la course avec lui."],
          adv: ["«Ferromancie : Descendre en piqué» : à cheval = saut [[knock-up]] + [[shield]] ; à pied = résistances, puis remonte (vitesse). Ton [[engage]] principal.", "Z puis rester à pied trop longtemps : remonte à cheval."],
          kw: ["Z : saute et soulève", "Puis remonte à cheval"]
        },
        E: {
          deb: ["Toi et un allié courez de plus en plus vite, surtout vers les ennemis. Lance-le pour arriver vite sur eux.", "La lancer loin des ennemis : la vitesse disparaît, approche d'abord."],
          adv: ["«Joute endiablée» : [[MS]] croissante pour toi et un allié, doublée vers les ennemis. E → Z pour un [[engage]] de loin.", "E sans allié lié : lie ton [[ADC]]."],
          kw: ["E : course avec un allié", "Plus vite vers eux"]
        },
        R: {
          deb: ["Tu attires violemment les ennemis proches, puis continues à les attirer un moment. Lance-le au milieu d'eux.", "Le lancer sur un seul ennemi : attends qu'ils soient plusieurs."],
          adv: ["«Tempête magnétique» : attraction de zone + attraction continue. Après Z, ou E → R → Z.", "R sans [[CC]] pour suivre : garde Z prêt."],
          kw: ["R : attire autour", "Au milieu d'eux"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> avec ton tireur pour arriver vite. <kbd>Z</kbd> pour sauter sur eux. <kbd>A</kbd> pour les étourdir. Dans les combats, <kbd>R</kbd> au milieu.",
        adv: "E → Z → A. Ou E → R → Z → A sur un groupe."
      },
      combos: [
        { n: 'Engagement', k: 'E Z A', deb: "Course, saut, étourdissement.", adv: "E → Z → A." },
        { n: 'Groupe', k: 'E R Z', deb: "Course, attire, saut.", adv: "E → R → Z → A." },
        { n: 'Protection', k: 'A', deb: "Étourdit le plongeur.", adv: "A [[peel]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Saute sur leur tireur au niveau 2."],
          ["Niveaux 4 à 6", "Course et saut quand ton jungler est là."],
          ["Niveau 6", "Ultime au milieu des deux ennemis."],
          ["Après 14:00", "Balises, engagements au dragon."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] niveau 2."],
          ["6 à 14", "[[Roam]] et R."],
          ["14 à 25", "E → R → Z en [[teamfight]]."],
          ["25+", "[[Engage]] ou [[peel]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires."],
        ["Pour engager", "Niveau 2 avant eux."],
        ["Avant un [[objectif]]", "Balises."]
      ],
      spikes: {
        strong: "Niveau 2, puis niveau 6.",
        weak: "Contre les supports qui repoussent son saut.",
        list: [["Niveau 2", "Saut et étourdissement"], ["Niveau 6", "Attire autour"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le tireur", 3109]]
      },
      matchups: {
        hard: [
          ["Janna", "Elle repousse ton saut. Engage après son tourbillon."],
          ["Morgana", "Son bouclier noir annule tes immobilisations. Engage quand il est utilisé."],
          ["Lulu", "Elle te transforme en plein saut. Engage après son sort."],
          ["Braum", "Son bouclier bloque ton étourdissement. Vise son tireur par un angle."],
          ["Alistar", "Il te renvoie. Attends son combo."]
        ],
        easy: [
          ["Sona", "Elle est fragile : saute sur elle."],
          ["Soraka", "Elle est fragile et avance pour soigner : saute quand elle s'approche."],
          ["Yuumi", "Son tireur est seul : saute sur lui."],
          ["Seraphine", "Ton étourdissement brise ses boucliers."],
          ["Karma", "Ton étourdissement brise son bouclier."]
        ]
      },
      synergy: [
        ["Kaisa", "Elle saute sur les ennemis que tu attires."],
        ["Samira", "Tes projections remplissent son style."],
        ["MissFortune", "Ton ultime les retient dans son cône."],
        ["Xayah", "Ses plumes touchent les ennemis groupés par ton ultime."]
      ],
      builds: [
        ["Pour protéger le groupe", [3190], "Médaillon de l'Iron Solari."],
        ["Pour protéger ton tireur", [3109], "Vœu du chevalier."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte épineuse et Coques en acier."],
        ["Avec un carry qui attaque", [3050], "Convergence de Zeke."],
        ["Contre des mages", [4401], "Force de la nature."]
      ],
      teamfight: "Course avec ton tireur vers leur groupe, ultime au milieu pour les attirer, puis saut pour les soulever et lance pour les étourdir. Si un plongeur arrive sur ton tireur, étourdis-le.",
      mistakes: {
        deb: [
          ["Sauter sans ton tireur", "Il doit pouvoir suivre : lance la course avec lui."],
          ["Ultime sur un seul ennemi", "Garde-le pour plusieurs."],
          ["Étourdissement avant le saut", "Ils s'écartent : saute d'abord."]
        ],
        adv: [
          ["Rester à pied", "Remonte à cheval pour la vitesse."],
          ["E sans allié", "Lie ton [[ADC]] ou ton jungler."],
          ["Oublier d'attaquer", "Ta passive vole leurs résistances."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont repousser ton saut.", "Engage après leurs sorts."],
          ["Ils ont des boucliers.", "Ton étourdissement les brise."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "E → R pour arriver avant."],
          ["Ils ont du [[poke]].", "[[Engage]] direct."]
        ]
      },
      compact: {
        deb: {
          early: ["Saut au niveau 2", "Course avec ton tireur", "Laisse les sbires"],
          mid: ["Ultime au milieu", "Balises au dragon"],
          late: ["Course, attire, saute", "Étourdis les plongeurs"],
          keys: ["Z : saute et soulève", "A : étourdit en ligne", "R : attire autour"]
        },
        adv: {
          early: ["Engage niveau 2", "E puis Z puis A", "Solari en premier"],
          mid: ["Roam et R", "Remonte à cheval"],
          late: ["E puis R puis Z", "Peel si besoin"],
          keys: ["A brise les boucliers", "Passive vole résistances", "Zeke avec un carry"]
        }
      }
    }
  }
};
