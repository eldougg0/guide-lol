export default {
  id: 'JarvanIV',
  roles: {
    jungle: {
      identity: {
        deb: "Jarvan IV est un jungler qui <b>gank tôt</b>. Il plante un <b>drapeau</b> <kbd>E</kbd>, puis lance sa lance <kbd>A</kbd> vers le drapeau : il fonce dessus et <b>projette en l'air</b> l'ennemi au passage. Son ultime <kbd>R</kbd> enferme l'ennemi dans une <b>arène</b>.",
        adv: "Jungler d'[[engage]] et de [[gank]] précoce : la combinaison E → A («Étendard demacien» puis «Frappe du dragon») est un dash long à [[knock-up]]. «Cataclysme» enferme la cible (ou plusieurs) dans un mur. Sa [[win condition]] : [[snowball]] une ligne dès le niveau 3, prendre les [[objectif]] tôt, puis [[engage]] sur la [[backline]] pour son équipe."
      },
      route: {
        path: ['red', 'blue', 'gromp', 'gank:mid', 'wolf', 'rap', 'krug', 'scut'],
        deb: "Commence au Red, puis Blue et Gromp. Au niveau 3, va aider une ligne avec ton drapeau et ta lance : c'est ton point fort.",
        adv: "Clear 3 camps (Red → Blue → Gromp) puis [[gank]] niveau 3 avec E → A ; finis ensuite le [[clear]] ou [[reset]] selon le résultat."
      },
      spells: {
        P: {
          deb: ["Ta première attaque sur un ennemi fait des dégâts selon sa vie actuelle. Plus il a de vie, plus ça fait mal.", "Attaquer plusieurs fois la même cible pour rien : l'effet a une recharge."],
          adv: ["«Cadence martiale» : dégâts physiques selon les PV actuels, une fois par cible et par délai. Fort contre les tanks pleins et pour un [[burst]] d'ouverture.", "Compter dessus pour finir une cible basse : les dégâts sont faibles."],
          kw: ["1re attaque : % vie", "Fort contre les tanks"]
        },
        A: {
          deb: ["Tu donnes un coup de lance en ligne : dégâts et moins d'armure. Si ton drapeau est au bout, tu fonces dessus et <b>projettes en l'air</b> les ennemis sur ton chemin.", "Lancer la lance sans drapeau pour aller vers l'ennemi : sans drapeau, tu ne bouges pas."],
          adv: ["«Frappe du dragon» : [[skillshot]] qui réduit l'armure ; vers le drapeau, dash avec [[knock-up]]. E → A est ton [[engage]] et ta fuite (par-dessus les murs).", "A puis E dans le mauvais ordre : le drapeau doit être posé avant."],
          kw: ["A : coup de lance", "Vers drapeau : fonce"]
        },
        Z: {
          deb: ["Tu te protèges avec un bouclier et tu ralentis les ennemis proches.", "Le lancer loin des ennemis : le ralentissement ne touche personne."],
          adv: ["«Égide dorée» : [[shield]] + [[slow]] de zone autour de toi. Après le [[knock-up]], il empêche la cible de fuir.", "Le lancer avant d'arriver : le [[slow]] ne touche personne."],
          kw: ["Z : bouclier", "Ralentit autour"]
        },
        E: {
          deb: ["Tu plantes un drapeau : il fait des dégâts et donne de la vitesse d'attaque à tes alliés proches. C'est la cible de ta lance <kbd>A</kbd>.", "Le planter trop près de toi : ta lance va moins loin."],
          adv: ["«Étendard demacien» : zone d'AS alliée et cible du dash de A. Pose-le derrière l'ennemi pour le projeter vers ton équipe.", "Drapeau posé devant la cible : le [[knock-up]] la pousse loin de toi."],
          kw: ["E : drapeau", "Puis lance dessus"]
        },
        R: {
          deb: ["Tu sautes sur un ennemi et tu l'enfermes dans une <b>arène</b> : un mur rond qu'il ne peut pas traverser sans sort de fuite.", "L'enfermer avec trop de ses alliés : tu es piégé avec eux."],
          adv: ["«Cataclysme» : saut ciblé et mur circulaire. Isole un carry de son équipe ou piège plusieurs ennemis avec ton équipe autour. Recast pour faire tomber le mur.", "R sur un tank : tu gâches l'[[engage]]."],
          kw: ["R : arène", "Isole le carry"]
        }
      },
      links: {
        deb: "Drapeau <kbd>E</kbd> derrière l'ennemi, lance <kbd>A</kbd> dessus : tu fonces et l'ennemi est projeté. Bouclier <kbd>Z</kbd> pour le ralentir. Ultime <kbd>R</kbd> pour l'enfermer.",
        adv: "E → A ([[knock-up]]) → Z ([[slow]]) → autos (passif). R → E → A dans l'arène pour garder la cible au centre."
      },
      combos: [
        { n: 'Gank', k: 'E A Z AA', deb: "Drapeau derrière lui, lance dessus, bouclier, attaque.", adv: "E derrière, A, Z, autos." },
        { n: 'Arène', k: 'R E A', deb: "Ultime sur lui, drapeau, lance.", adv: "R, E, A : [[knock-up]] dans l'arène." },
        { n: 'Fuite', k: 'E A', deb: "Drapeau de l'autre côté du mur, lance dessus.", adv: "E → A par-dessus un mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Red, Blue, Gromp, puis va aider une ligne avec drapeau et lance."],
          ["Niveaux 4 à 6", "Gank encore, et prends le crabe."],
          ["Niveau 6", "L'arène : gank sur une ligne poussée."],
          ["Après 14:00", "Enferme leur carry avec ton équipe autour."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 3, [[snowball]] une ligne."],
          ["6 à 14", "[[Objectif]] et [[tower dive]] avec R."],
          ["14 à 25", "[[Pick]] avec E → A depuis le brouillard."],
          ["25+", "R sur la [[backline]] ou sur plusieurs."]
        ]
      },
      pathing: [
        ["Ligne avec du [[CC]] ou poussée", "Gank niveau 3 : E → A depuis la rivière."],
        ["Jungler ennemi qui nettoie lentement", "[[Invade]] son camp avec ta ligne en [[prio]]."],
        ["Après un [[gank]] réussi", "Prends le crabe ou le dragon tout de suite."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6, puis après Couperet noir.",
        weak: "Si tes [[gank]] ratent tôt.",
        list: [["Niveau 3", "Drapeau + lance"], ["Niveau 6", "Arène"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il gank aussi tôt et gagne les duels. Suis-le à l'opposé de la carte et prends ses camps pendant qu'il gank."],
          ["Elise", "Elle gank tôt avec son cocon. Aide la ligne qu'elle vise ou gank l'autre côté."],
          ["Nidalee", "Elle nettoie vite et te harcèle. Ne la duel pas dans sa jungle ; [[gank]] avant qu'elle ait fini."],
          ["Kindred", "Elle te fuit et tue de loin. Garde E → A pour couper sa fuite."],
          ["Briar", "Elle te bat en duel tôt. [[Gank]] et ne la laisse pas venir chez toi seule."]
        ],
        easy: [
          ["Karthus", "Fragile et lent tôt : [[invade]] et E → A sur lui."],
          ["Shyvana", "Elle nettoie sans [[gank]] : tes lignes prennent l'avance avant elle."],
          ["MasterYi", "Il a besoin de farm : [[invade]] tôt."],
          ["Amumu", "Il est lent tôt : gank avant lui."],
          ["Nunu", "Faible en duel : prends le crabe contre lui."]
        ]
      },
      synergy: [
        ["Orianna", "Ton arène garde les ennemis groupés : sa boule sur toi, son ultime les touche tous."],
        ["Yasuo", "Ton E → A projette en l'air : il enchaîne son ultime sans attendre sa tornade."],
        ["Leona", "Elle te suit dans l'arène et ajoute son [[stun]] : la cible ne sort plus."],
        ["MissFortune", "Ton arène garde les ennemis sous sa pluie de balles pendant toute sa durée."]
      ],
      builds: [
        ["Contre un [[burst]] qui te tue dans l'arène", [3053], "Gage de Sterak : son bouclier te garde en vie enfermé avec eux."],
        ["Contre une équipe AD", [3047, 3143], "Coques en acier et Randuin : leurs tireurs tapent moins."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu tiens après ton [[engage]]."],
        ["Pour courir vers eux", [3742], "Plaque du mort : vitesse pour ton [[engage]]."]
      ],
      teamfight: "Attends le moment où leur carry est isolé. R sur lui, E → A dans l'arène, Z pour le ralentir. Ou R sur plusieurs ennemis quand ton équipe peut suivre.",
      mistakes: {
        deb: [
          ["Lance sans drapeau pour foncer", "Tu ne bouges pas : pose le drapeau d'abord."],
          ["Drapeau devant l'ennemi", "Il est projeté loin de toi : pose-le derrière lui."],
          ["Arène sur un tank", "Garde-la pour leur tireur ou leur mage."]
        ],
        adv: [
          ["Gank niveau 3 vu venir", "Ton E → A se voit de loin : approche par le brouillard et lance le drapeau derrière la cible."],
          ["R seul contre plusieurs", "Tu es enfermé avec eux : attends que ton équipe soit à portée avant de sauter."],
          ["Gâcher E → A pour entrer", "C'est aussi ta seule fuite : garde-le si ton R suffit pour l'[[engage]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont surveiller la rivière.", "Passe par un autre chemin pour aller gank."],
          ["Ils ont un sort pour sortir de l'arène.", "Attends qu'ils l'aient utilisé."]
        ],
        adv: [
          ["Ils ont du [[peel]] autour de leur carry.", "R sur le carry et ses protecteurs ensemble : l'arène les gêne tous, ton équipe frappe par-dessus."],
          ["Ils ont du [[disengage]] (repoussement, ralentissement).", "Engage d'abord à E → A ; garde R pour après leur sort, quand ils ne peuvent plus te repousser."]
        ]
      },
      compact: {
        deb: {
          early: ["Red, Blue, Gromp", "Gank au niveau 3", "Drapeau puis lance"],
          mid: ["Arène sur la ligne", "Prends le dragon"],
          late: ["Enferme leur carry", "Équipe autour de toi"],
          keys: ["E puis A : fonce", "Z : bouclier", "R : arène"]
        },
        adv: {
          early: ["Gank niveau 3", "Snowball une ligne", "Crabe après gank"],
          mid: ["Dive avec R", "Couperet en premier"],
          late: ["Pick depuis le brouillard", "R sur la backline"],
          keys: ["Drapeau derrière lui", "E A par-dessus mur", "Mercure contre CC"]
        }
      }
    }
  }
};
