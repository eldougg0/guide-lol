export default {
  id: 'LeeSin',
  roles: {
    jungle: {
      identity: {
        deb: "Lee Sin est un jungler <b>très mobile</b> et fort au début. Chaque sort a <b>deux temps</b> : par exemple, son onde <kbd>A</kbd> touche un ennemi, puis tu peux <b>foncer</b> dessus en relançant. Son ultime <kbd>R</kbd> est un coup de pied qui <b>repousse</b> l'ennemi, idéalement vers ton équipe.",
        adv: "Jungler de [[tempo]] et de [[skirmish]] précoce : sorts à deux activations, énergie, «Rafale» pour l'AS après chaque sort. Mobilité énorme (A2, Z sur allié ou [[ward]]). «Rage du dragon» repousse une cible et projette ceux qu'elle percute. Sa [[win condition]] : [[gank]] et [[invade]] tôt pour [[snowball]], puis kick décisif (renvoyer leur carry dans ton équipe)."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:top', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Commence au Red, puis Krugs et Rapaces. Au niveau 3, va aider une ligne avec ton onde et ton saut. Ensuite, finis tes camps.",
        adv: "Red → Krugs → Rapaces → [[gank]] niveau 3 (A1 → A2 → E). Lee est un des meilleurs junglers tôt : prends le crabe et [[invade]] si ta ligne a la [[prio]]."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, tes deux attaques suivantes sont plus rapides et te rendent de l'énergie. Mets une attaque entre chaque sort.", "Lancer tous tes sorts d'affilée : tu n'as plus d'énergie."],
          adv: ["«Rafale» : 2 autos rapides après chaque sort, rendant de l'énergie. Rythme sort → 2 autos pour le [[clear]] et les duels.", "Spam des sorts : énergie vide au moment clé."],
          kw: ["Sort puis attaques", "Rend de l'énergie"]
        },
        A: {
          deb: ["Premier temps : une onde en ligne qui touche le premier ennemi. Deuxième temps : tu <b>fonces</b> sur l'ennemi touché, avec plus de dégâts s'il a perdu de la vie.", "Foncer tout de suite au milieu d'eux : attends de voir si c'est sûr."],
          adv: ["Onde sonore puis Coup résonant : [[skillshot]] qui révèle, puis dash sur la cible (dégâts selon PV manquants). Sert à [[gank]], poursuivre, [[steal]] un [[objectif]] avec le [[smite]].", "A2 sans plan : tu arrives seul au milieu."],
          kw: ["A : onde", "Relance : fonce dessus"]
        },
        Z: {
          deb: ["Tu fonces vers un allié, une balise ou un sbire allié et tu reçois un bouclier (ton allié aussi). Relance pour te soigner un peu en frappant.", "Oublier que tu peux sauter sur ta propre balise pour fuir."],
          adv: ["Rempart puis Force d'âme : dash allié + [[shield]], puis omnivampirisme. [[Ward]] jump pour fuir, [[gank]] ou pour le kick derrière la cible.", "Z sur allié en danger sans regarder : tu entres avec lui sous la tour."],
          kw: ["Z : fonce sur allié", "Ou sur ta balise"]
        },
        E: {
          deb: ["Tu frappes le sol autour de toi : dégâts et les ennemis touchés sont révélés. Relance pour les <b>ralentir</b>.", "Oublier la relance : le ralentissement aide à les rattraper."],
          adv: ["Trombe puis Fracture : zone qui révèle (même invisibles), puis [[slow]]. Contre {c:Evelynn}, {c:Akali} ou {c:Twitch}.", "E1 sans relance en poursuite."],
          kw: ["E : frappe le sol", "Relance : ralentit"]
        },
        R: {
          deb: ["Tu donnes un coup de pied qui <b>repousse</b> l'ennemi. Ceux qu'il percute sont projetés en l'air. Essaie de le renvoyer vers ton équipe.", "Repousser l'ennemi loin de ton équipe : il s'enfuit."],
          adv: ["«Rage du dragon» : repoussement ciblé, dégâts et [[knock-up]] aux ennemis percutés. Le kick derrière la cible (Z sur [[ward]] puis R) la renvoie dans ton équipe.", "R pour finir alors qu'un kick vers ton équipe gagnerait le combat."],
          kw: ["R : coup de pied", "Vers ton équipe"]
        }
      },
      links: {
        deb: "Onde <kbd>A</kbd>, relance pour foncer, frappe <kbd>E</kbd> et relance pour ralentir, attaque entre les sorts. Si tu es en danger, <kbd>Z</kbd> sur une balise. <kbd>R</kbd> pour renvoyer l'ennemi vers ton équipe.",
        adv: "A1 → A2 → E1 → AA → E2 → AA → R. Kick inversé : A2 → [[ward]] derrière → Z → R."
      },
      combos: [
        { n: 'Gank', k: 'A A E AA', deb: "Onde, fonce, frappe, attaque.", adv: "A1 → A2 → E → autos → E2." },
        { n: 'Kick inversé', k: 'A Z R', deb: "Onde, saute sur ta balise derrière lui, coup de pied.", adv: "A2 → [[ward]] jump → R vers ton équipe." },
        { n: 'Fuite', k: 'Z', deb: "Saute sur ta balise ou un allié.", adv: "Z sur [[ward]] par-dessus un mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Red, Krugs, Rapaces, puis gank."],
          ["Niveaux 4 à 6", "Prends le crabe et aide encore."],
          ["Niveau 6", "Coup de pied : renvoie l'ennemi vers ton équipe."],
          ["Après 14:00", "Reste avec ton équipe pour un coup de pied décisif."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 3, [[invade]] avec [[prio]]."],
          ["6 à 14", "[[Snowball]] : [[objectif]] et [[dive]]."],
          ["14 à 25", "[[Pick]] et kick vers ton équipe."],
          ["25+", "Kick sur le carry ou [[peel]] du tien."]
        ]
      },
      pathing: [
        ["Ligne avec du [[CC]] ou poussée", "Gank niveau 3."],
        ["Jungler ennemi qui nettoie lentement", "[[Invade]] son camp avec ta ligne en [[prio]]."],
        ["Après le niveau 6", "Cherche le kick : renvoie le carry dans ton équipe."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6, puis après Couperet noir.",
        weak: "Fin de partie si tu n'as pas pris d'avance.",
        list: [["Niveau 3", "Onde, saut, ralentit"], ["Niveau 6", "Coup de pied"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Bouclier", 3053]]
      },
      matchups: {
        hard: [
          ["Elise", "Son cocon et ses dégâts tôt te battent en duel. Évite son côté avant le niveau 6, et gank l'autre côté."],
          ["Graves", "Il te bat en duel de près. Ne l'envahis pas seul ; attends une ligne en [[prio]]."],
          ["Nidalee", "Elle nettoie vite et te harcèle. Ne la poursuis pas dans sa jungle sans vision."],
          ["Kindred", "Elle te fuit avec sa cabriole et son ultime. Garde le kick pour l'éloigner de sa zone."],
          ["XinZhao", "Il te bat tôt au contact. Combats avec une ligne alliée."]
        ],
        easy: [
          ["Karthus", "Fragile tôt : [[invade]] dès le niveau 2."],
          ["MasterYi", "Il a besoin de [[farm]] : [[invade]] et vole ses camps."],
          ["Shyvana", "Elle [[farm]] : tes lignes prennent l'avance."],
          ["Amumu", "Lent tôt : gank avant lui."],
          ["Ivern", "Il ne te bat pas en duel : [[invade]] ses bosquets."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton kick projette en l'air ceux que la cible percute : il enchaîne son ultime."],
        ["Orianna", "Ton kick renvoie la cible au milieu de ton équipe, sous sa boule."],
        ["Lulu", "Son bouclier et son ultime te gardent en vie quand tu passes derrière leur équipe pour le kick inversé."],
        ["Galio", "Son ultime atterrit sur toi : il suit ton plongeon pour le kick."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tu tiens au contact."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : on t'arrête moins."],
        ["Contre un [[burst]] fort", [6333], "Danse de la mort : étale les dégâts reçus."],
        ["Contre de l'armure", [6694], "Rancune de Serylda : tes sorts traversent."]
      ],
      teamfight: "Cherche le coup de pied qui renvoie leur carry dans ton équipe, ou qui percute plusieurs ennemis. Sinon, protège ton tireur en repoussant celui qui plonge.",
      mistakes: {
        deb: [
          ["Lancer tes sorts d'affilée sans attaquer", "Tu vides ton énergie : mets deux attaques entre chaque sort."],
          ["Foncer au milieu d'eux avec A", "Regarde qui est autour avant de relancer : tu n'as plus de saut pour revenir."],
          ["Coup de pied loin de ton équipe", "L'ennemi s'enfuit : renvoie-le vers tes alliés."]
        ],
        adv: [
          ["Jouer pour la fin de partie", "Tu es plus faible tard : prends ton avance avant 20 minutes."],
          ["Oublier le [[ward]] jump", "Garde une [[ward]] : c'est ta fuite et ton kick inversé."],
          ["E1 sans relance en poursuite", "Fracture ralentit : relance E pour rattraper."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont surveiller ta jungle.", "Passe par un autre chemin et change l'ordre de tes camps."],
          ["Ils vont se cacher ou devenir invisibles.", "Frappe le sol avec E pour les révéler."]
        ],
        adv: [
          ["Ils ont des champions de [[scaling]].", "[[Snowball]] tôt : [[invade]] et [[objectif]] avant leurs objets."],
          ["Ils ont du [[peel]] autour de leur carry.", "Kick le protecteur loin, ou passe derrière pour le kick inversé."]
        ]
      },
      compact: {
        deb: {
          early: ["Gank niveau 3", "Sort puis attaque", "Prends le crabe"],
          mid: ["Coup de pied vers équipe", "Saute sur ta balise"],
          late: ["Reste avec ton équipe", "Renvoie leur carry"],
          keys: ["A : onde puis fonce", "Z : saute sur allié", "R : coup de pied"]
        },
        adv: {
          early: ["Gank et invade", "Snowball tôt", "Énergie entre sorts"],
          mid: ["Couperet en premier", "Dive avec ward jump"],
          late: ["Kick inversé", "Peel avec le kick"],
          keys: ["Ward jump puis R", "E révèle invisibles", "Mercure contre CC"]
        }
      }
    }
  }
};
