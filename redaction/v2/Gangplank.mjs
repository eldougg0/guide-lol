export default {
  id: 'Gangplank',
  roles: {
    top: {
      identity: {
        deb: "Gangplank est un pirate qui pose des <b>barils de poudre</b> <kbd>E</kbd>. Quand il tire dessus, ils <b>explosent</b> et blessent tous les ennemis autour. Son tir <kbd>A</kbd> lui donne de l'or bonus quand il tue un sbire, et son <kbd>Z</kbd> le <b>libère des contrôles</b>. Son ultime <kbd>R</kbd> bombarde n'importe où sur la carte.",
        adv: "Top de [[scaling]] à forte exigence mécanique : «Baril de poudre» stocke des charges, les barils se chaînent et l'explosion applique les dégâts du coup (critiques compris) en zone, en ignorant une partie de l'armure. «Pourparlers» rapporte de l'or et des Serpents d'argent, «Guérison du scorbut» purge les [[CC]], «Tir de barrage» est un [[slow]] de zone global. Sa [[win condition]] : [[farm]] avec A, scaler sur critiques, puis chaînes de barils en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Toutes les quelques secondes, ton attaque <b>enflamme</b> l'ennemi et te fait courir plus vite. Frapper un baril active aussi cet effet.", "Ne pas l'utiliser en échange : place une attaque dessus quand elle est prête."],
          adv: ["«Épreuve du feu» : auto périodique qui brûle (dégâts bruts) et donne de la [[MS]] ; détruire un baril la recharge. Elle t'aide à revenir au baril ou à fuir après une chaîne.", "Gaspiller l'auto de feu sur la vague quand l'ennemi approche."],
          kw: ["Attaque de feu régulière", "Te rend plus rapide"]
        },
        A: {
          deb: ["Tu tires une balle sur une cible. Si la balle tue un sbire, tu gagnes de l'<b>or bonus</b>. Tirer sur un baril le fait exploser à distance.", "Tirer sur le champion seulement : finis les sbires avec, pour l'or bonus."],
          adv: ["«Pourparlers» : tir ciblé qui applique les effets d'attaque, or bonus et Serpents d'argent sur kill (dépensés dans la boutique de «Tir de barrage»). A sur un baril = explosion à distance.", "Gaspiller A sur le champion en [[lane]] : tu perds l'or et ta façon de faire exploser les barils."],
          kw: ["A : or bonus en tuant", "Fait exploser un baril"]
        },
        Z: {
          deb: ["Tu manges des agrumes : tu te <b>libères</b> de tous les contrôles (étourdissement, ralentissement…) et tu te soignes.", "Le lancer pour te soigner seulement : garde-le pour te libérer d'un contrôle dangereux."],
          adv: ["«Guérison du scorbut» : purge de tous les [[CC]] + soin selon les PV manquants. Garde-le pour l'[[engage]] adverse (ultime, étourdissement) en [[teamfight]].", "Z en [[farm]] alors qu'un [[gank]] arrive : tu n'as plus de purge."],
          kw: ["Z : plus de contrôle", "Et te soigne"]
        },
        E: {
          deb: ["Tu poses un baril au sol. Frappe-le (attaque ou <kbd>A</kbd>) : il <b>explose</b>. Les barils proches explosent en chaîne. Plus le baril est vieux, plus vite il se frappe.", "Poser un baril et le frapper trop tôt : il a besoin de plusieurs coups au début. Attends que sa vie baisse."],
          adv: ["«Baril de poudre» : charges, chaîne d'explosion entre barils proches, [[slow]] et pénétration d'armure. Technique de base : un baril près de l'ennemi, un second posé au moment de faire exploser le premier.", "Laisser l'ennemi détruire ton baril : place-le hors de sa portée d'auto."],
          kw: ["E : pose un baril", "Frappe-le : explosion"]
        },
        R: {
          deb: ["Ton navire <b>bombarde</b> une zone n'importe où sur la carte : les ennemis dedans sont ralentis et blessés. Aide tes alliés de loin.", "Le lancer sur un ennemi qui fuit sans contrôle : il sort de la zone."],
          adv: ["«Tir de barrage» : zone globale de dégâts et de [[slow]], améliorable avec les Serpents d'argent. Lance-le sur les [[skirmish]] alliés ou pour finir une cible.", "R sans améliorations : dépense tes Serpents dès que possible."],
          kw: ["R : bombarde la carte", "Aide les alliés de loin"]
        }
      },
      links: {
        deb: "Pose un baril <kbd>E</kbd> près de l'ennemi, puis frappe-le avec <kbd>A</kbd> ou une attaque : il explose. Ton <kbd>Z</kbd> te libère si on t'immobilise. Ultime <kbd>R</kbd> pour aider ailleurs.",
        adv: "E → (attente de la vie du baril) → second E près de la cible → A/auto sur le premier : chaîne. Les explosions appliquent critiques et effets d'auto en zone. Z purge, R global sur les [[skirmish]]."
      },
      combos: [
        { n: 'Baril simple', k: 'E A', deb: "Baril <kbd>E</kbd> près de l'ennemi, puis <kbd>A</kbd> dessus quand il est prêt.", adv: "E, puis A sur le baril à une vie." },
        { n: 'Chaîne', k: 'E E AA', deb: "Un baril, puis un deuxième à côté de l'ennemi, et frappe le premier.", adv: "E, second E sur la cible au moment de frapper le premier : chaîne surprise." },
        { n: 'Aide globale', k: 'R', deb: "Un allié se bat loin : ultime <kbd>R</kbd> sur l'ennemi.", adv: "R sur le [[skirmish]] allié, améliorations achetées." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec <kbd>A</kbd> pour l'or bonus. Pose des barils sur les sbires."],
          ["Niveaux 4 à 6", "Baril près de l'ennemi quand il vient tuer un sbire."],
          ["Niveau 6", "Ultime pour aider tes alliés partout."],
          ["Après 14:00", "Pose des barils autour des combats et fais-les exploser sur le groupe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] avec A, barils sur la vague."],
          ["6 à 14", "R sur les [[skirmish]], Trinité."],
          ["14 à 25", "Chaînes de barils autour des objectifs."],
          ["25+", "Critiques en zone : tu domines les [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour farmer", "A sur les sbires, baril sur la rangée de casters."],
        ["Contre un bruiser fort tôt", "Laisse la vague près de ta tour et [[farm]] avec A."],
        ["Pour [[split push]]", "Barils sur la vague, R pour aider ailleurs."]
      ],
      spikes: {
        strong: "Après Trinité et en fin de partie avec les critiques.",
        weak: "Niveaux 1 à 5 contre les bruisers qui plongent.",
        list: [["Niveau 6", "R global"], ["Premier objet", "Barils renforcés", 3078], ["Deux objets", "Sorts plus souvent", 6675], ["Trois objets", "Gros critiques", 3031]]
      },
      matchups: {
        hard: [
          ["Irelia", "Ses dashes passent tes barils et elle t'étourdit. Garde Z pour son étourdissement et place les barils entre elle et toi."],
          ["Renekton", "Il plonge sur toi avec son E et gagne les échanges courts. [[Farm]] avec A sous ta tour jusqu'à Trinité."],
          ["Darius", "Il t'attrape avec son E et gagne les combats longs. Garde Z pour son attraction et ne reste pas au contact."],
          ["Riven", "Ses dashes et son étourdissement te coupent. Barils derrière toi pour la ralentir pendant qu'elle avance."],
          ["Camille", "Son grappin passe tes barils et elle te domine au contact. Z sur son étourdissement de mur, et pose les barils loin des murs."]
        ],
        easy: [
          ["Malphite", "Il n'a pas de [[sustain]] : barils sur lui à chaque vague, ton or bonus te fait scaler plus vite."],
          ["Nasus", "Il doit [[farm]] sa A au contact : baril sur les sbires où il frappe."],
          ["Chogath", "Il est lent : barils sur lui pendant qu'il [[farm]]."],
          ["Sion", "Lent et prévisible : Z sur son étourdissement chargé, barils sur son chemin."],
          ["Ornn", "Il n'a pas de [[poke]] : barils sur lui à chaque vague."]
        ]
      },
      synergy: [
        ["Amumu", "Son étourdissement de zone garde le groupe sur tes barils."],
        ["Orianna", "Son ultime regroupe : ta chaîne de barils touche tout le monde."],
        ["JarvanIV", "Son arène garde les ennemis dans la zone des barils."],
        ["Leona", "Son engage fige la cible le temps de faire exploser."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes barils ignorent déjà une partie de l'armure, Dominik complète."],
        ["Contre des assassins", [3026], "Ange gardien : tu survis à leur [[burst]] pour continuer les chaînes."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : ton Z ne purge qu'une fois."],
        ["Contre une équipe AD", [3047], "Coques en acier : tu tiens les bruisers au contact."]
      ],
      teamfight: "Reste derrière ta [[frontline]]. Pose une chaîne de barils sur le chemin des ennemis, fais-la exploser quand ils se regroupent. Garde Z pour leur [[CC]] et R sur la zone de combat.",
      mistakes: {
        deb: [
          ["Frapper un baril trop tôt", "Il a besoin de plusieurs coups au début : attends que sa vie baisse."],
          ["Oublier l'or de <kbd>A</kbd>", "Finis les sbires avec <kbd>A</kbd> pour l'or bonus."],
          ["Z pour se soigner", "Garde-le pour te libérer d'un contrôle dangereux."]
        ],
        adv: [
          ["Barils à portée de son auto", "Il les détruit et le [[slow]] passe sur toi."],
          ["Serpents non dépensés", "Achète les améliorations de R dès que tu as assez de Serpents d'argent."],
          ["Combat au contact contre un bruiser", "Tu n'es pas fait pour ça : recule et utilise les barils."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont détruire tes barils en les frappant.", "Pose-les plus loin d'eux, entre toi et eux."],
          ["Ils vont plonger sur toi.", "<kbd>Z</kbd> pour te libérer, baril derrière toi."]
        ],
        adv: [
          ["Ils jouent des bruisers qui plongent.", "Coques et barils en défense, R sur leur arrivée."],
          ["Ils jouent beaucoup de [[CC]].", "Mercure et Z sur l'[[engage]] principal."]
        ]
      },
      compact: {
        deb: {
          early: ["A pour l'or bonus", "Baril sur les sbires", "Recule s'il plonge"],
          mid: ["Ultime pour aider", "Barils près de l'ennemi"],
          late: ["Barils sur leur groupe", "Z contre les contrôles"],
          keys: ["E : baril", "A : explose le baril", "Z : plus de contrôle"]
        },
        adv: {
          early: ["Farm avec A", "Barils hors de sa portée", "Z contre gank"],
          mid: ["Trinité en premier", "R sur skirmish"],
          late: ["Chaînes de barils", "Critiques en zone"],
          keys: ["Second baril au moment", "Serpents pour R", "Mercure contre CC"]
        }
      }
    }
  }
};
