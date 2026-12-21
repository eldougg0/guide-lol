export default {
  id: 'Kennen',
  roles: {
    top: {
      identity: {
        deb: "Kennen est un petit <b>mage à distance</b> qui joue au top. Chaque sort qui touche pose une <b>marque</b> ; à la troisième, l'ennemi est <b>étourdi</b>. Il harcèle de loin avec son shuriken <kbd>A</kbd>, fonce en boule d'électricité avec <kbd>E</kbd>, et son ultime <kbd>R</kbd> étourdit tout un groupe.",
        adv: "Mage de [[lane bully]] à l'énergie : «Marque de tempête» transforme trois touches en [[stun]], ce qui fait de lui un [[poke]] et un [[engage]] de zone. «Maelström» combiné à Ceinture-roquette et Flash est un des meilleurs [[engage]] de [[teamfight]]. Sa [[win condition]] : gagner la ligne contre les mêlées, puis lancer un R sur plusieurs ennemis à la fois."
      },
      spells: {
        P: {
          deb: ["Tes sorts posent des marques. À trois marques, l'ennemi est étourdi. Compte-les au-dessus de sa tête.", "Lancer tes sorts sans compter : tu rates l'étourdissement."],
          adv: ["«Marque de tempête» : 3 marques = [[stun]], puis immunité courte. Tes [[trade]] se construisent sur A + autos + Z.", "Rester au contact après le [[stun]] : il riposte une fois réveillé."],
          kw: ["3 marques : étourdi", "Compte les marques"]
        },
        A: {
          deb: ["Tu lances un shuriken en ligne : il touche le premier ennemi et pose une marque. C'est ton harcèlement principal.", "Le lancer à travers les sbires : il s'arrête sur le premier."],
          adv: ["«Shuriken foudroyant» : [[skillshot]] rapide, marque. [[Poke]] constant à l'énergie contre les mêlées.", "A gâchée sur la vague quand il avance : plus rien pour le punir."],
          kw: ["A : shuriken", "Pose une marque"]
        },
        Z: {
          deb: ["Toutes les quelques attaques, une marque en plus. Active-le : tous les ennemis déjà marqués autour reçoivent une autre marque.", "L'activer sur un ennemi sans marque : rien ne se passe."],
          adv: ["«Surtension» : marque passive toutes les quelques autos ; actif sur tous les marqués à portée. Finit ton [[stun]] de loin.", "Z avant A : aucune cible marquée."],
          kw: ["Z : marque les marqués", "Finit l'étourdissement"]
        },
        E: {
          deb: ["Tu deviens une boule d'électricité : tu cours vite, tu traverses les unités et tu marques ceux que tu touches. En sortant, tu attaques plus vite.", "Foncer au milieu d'eux au début : tu n'as plus de fuite."],
          adv: ["«Rush foudroyant» : [[MS]], traversée, marque, puis AS. Ton [[engage]] et ta fuite.", "E en entrée sans [[stun]] derrière : tu restes au contact sans contrôle."],
          kw: ["E : boule rapide", "Traverse et marque"]
        },
        R: {
          deb: ["Une tempête autour de toi frappe tous les ennemis proches plusieurs fois : ils reçoivent des marques et sont étourdis.", "Le lancer seul contre un ennemi : garde-le pour un groupe."],
          adv: ["«Maelström» : zone autour de toi, marques répétées, [[stun]] de groupe. Entre avec Ceinture-roquette ou Flash au milieu de leur équipe.", "R sans Zhonya ni fuite : tu meurs au centre."],
          kw: ["R : tempête autour", "Étourdit le groupe"]
        }
      },
      links: {
        deb: "Shuriken <kbd>A</kbd>, attaque, puis <kbd>Z</kbd> : trois marques, l'ennemi est étourdi. Pour le combat, <kbd>E</kbd> au milieu d'eux puis <kbd>R</kbd>.",
        adv: "[[Trade]] : A → AA → Z ([[stun]]). [[Teamfight]] : Ceinture-roquette ou Flash → R → E → Z → Zhonya."
      },
      combos: [
        { n: 'Étourdir', k: 'A AA Z', deb: "Shuriken, attaque, Z : étourdi.", adv: "A → AA → Z." },
        { n: 'Engage', k: 'E R Z', deb: "Boule, tempête, Z.", adv: "E (ou Ceinture) → R → Z." },
        { n: 'Fuite', k: 'E', deb: "Boule pour courir.", adv: "E à travers la vague." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle au shuriken quand l'ennemi prend un sbire."],
          ["Niveaux 4 à 6", "Étourdis-le avec A, attaque, Z, et échange."],
          ["Niveau 6", "Ultime : va aider au dragon avec ton équipe."],
          ["Après 14:00", "Entre au milieu d'eux et ultime."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] à l'énergie, [[lane bully]]."],
          ["6 à 14", "Ceinture, [[rotate]] au dragon."],
          ["14 à 25", "[[Flank]] et R de groupe."],
          ["25+", "R + Zhonya au centre."]
        ]
      },
      waves: [
        ["Contre un combattant de mêlée", "Laisse la vague au milieu : il doit venir te chercher sous ton shuriken."],
        ["Après un bon échange", "Pousse et prends les [[plaques]]."],
        ["Avant un [[objectif]]", "Pousse et rejoins ton équipe."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Ceinture-roquette Hextech.",
        weak: "Contre les tanks qui encaissent et les champions à distance.",
        list: [["Niveau 6", "Tempête"], ["Premier objet", "Saut pour entrer", 3152], ["Deux objets", "Intouchable", 3157], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Jayce", "Il te harcèle de plus loin au canon. Reste derrière tes sbires et étourdis-le quand il saute au marteau."],
          ["Teemo", "Son aveuglement coupe tes attaques et il pousse vite. Harcèle au shuriken plutôt qu'aux attaques."],
          ["Gnar", "Il a de la portée et fonce sur toi en grand. Recule quand sa jauge est pleine."],
          ["Malphite", "Il encaisse tes dégâts magiques et son ultime t'atteint. Pousse et prends tes sbires."],
          ["Vayne", "Elle te tue au contact et esquive tes shurikens. Étourdis-la avant qu'elle t'atteigne."]
        ],
        easy: [
          ["Darius", "Il doit venir au contact : shuriken et recule."],
          ["Garen", "Il fonce sans fuite : étourdis-le puis recule."],
          ["Renekton", "Il saute sur toi : étourdis-le à l'arrivée."],
          ["Sett", "Au contact seulement : shuriken et boule pour fuir."],
          ["Nasus", "Il [[farm]] : harcèle-le à chaque sbire."]
        ]
      },
      synergy: [
        ["Orianna", "Son ultime regroupe : ta tempête touche tout le monde."],
        ["Yasuo", "Tes étourdissements de zone lui laissent le temps de foncer."],
        ["MissFortune", "Ta tempête garde les ennemis sous sa pluie de balles."],
        ["JarvanIV", "Son arène enferme les ennemis dans ta tempête."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable pendant ta tempête."],
        ["Contre de la RM", [3135], "Bâton du vide : tes sorts traversent leur résistance."],
        ["Pour plus de dégâts", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."],
        ["Pour entrer plus loin", [3152], "Ceinture-roquette : un saut de plus pour lancer ta tempête."]
      ],
      teamfight: "Attends sur le côté. Saute avec Ceinture-roquette ou Flash au milieu de leur équipe, lance ta tempête, puis Z. Active Zhonya pendant que la tempête continue.",
      mistakes: {
        deb: [
          ["Lancer tes sorts sans compter", "À trois marques, l'ennemi est étourdi : regarde les marques au-dessus de lui avant Z."],
          ["Ultime sur un seul ennemi", "Il touche tous ceux qui sont autour : garde-le pour un groupe au dragon ou en combat."],
          ["Boule au milieu d'eux sans tempête", "Tu restes au contact sans contrôle : garde la boule pour fuir si ton ultime n'est pas prêt."]
        ],
        adv: [
          ["R sans Zhonya ni fuite", "Tu es au centre de leur équipe : active Zhonya pendant la tempête."],
          ["A gâchée sur la vague", "Le combattant avance sans punition : garde-la pour son approche."],
          ["Rester au contact après le [[stun]]", "Il est immunisé un moment ensuite : recule avant qu'il se réveille."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Reste derrière tes sbires : ton shuriken passe moins, le leur aussi."],
          ["Ils vont plonger sur toi.", "Garde la boule pour traverser la vague et fuir vers ta tour."]
        ],
        adv: [
          ["Ils ont des tanks qui encaissent.", "Bâton du vide, et vise leurs carrys avec ta tempête."],
          ["Ils ont du [[burst]] sur toi.", "Zhonya juste après ta tempête : ils frappent dans le vide."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle au shuriken", "Compte les marques", "Trois : étourdi"],
          mid: ["Ultime au dragon", "Boule pour entrer"],
          late: ["Saute au milieu", "Tempête puis Z"],
          keys: ["A : shuriken", "E : boule rapide", "R : tempête"]
        },
        adv: {
          early: ["Lane bully au top", "Poke à l'énergie", "A puis AA puis Z"],
          mid: ["Ceinture en premier", "Rotate au dragon"],
          late: ["Flank et R groupe", "Zhonya pendant R"],
          keys: ["Flash puis R", "Bâton contre tanks", "Recule après stun"]
        }
      }
    }
  }
};
