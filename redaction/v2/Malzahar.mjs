export default {
  id: 'Malzahar',
  roles: {
    mid: {
      identity: {
        deb: "Malzahar est un <b>mage facile à jouer</b>. Il pose des <b>visions</b> <kbd>E</kbd> qui blessent sur la durée, appelle des <b>petites créatures</b> <kbd>Z</kbd> qui attaquent pour lui, et son ultime <kbd>R</kbd> <b>bloque complètement</b> un ennemi pendant quelques secondes. Un bouclier magique le protège du premier sort reçu.",
        adv: "Mage de contrôle et de dégâts sur la durée : «Plan du Néant» bloque le premier [[burst]] ou [[CC]] reçu, «Visions maléfiques» se propage aux sbires et nettoie les vagues, «Poigne du Néant» est une suppression qui garantit un kill avec un allié. Très bon contre les assassins. Sa [[win condition]] : [[farm]] et [[push]] sans risque, puis R sur le carry adverse au début d'un combat."
      },
      spells: {
        P: {
          deb: ["Un bouclier magique te protège du premier sort ou des premiers dégâts. Il revient si personne ne te touche pendant un moment.", "Laisser les sbires le casser : il ne te protège plus quand l'assassin arrive."],
          adv: ["«Plan du Néant» : énorme réduction des dégâts et immunité au [[CC]] jusqu'au premier coup, rechargé hors combat. Il annule l'ouverture des assassins.", "Prendre des coups de sbires : bouclier perdu pour le [[all-in]] adverse."],
          kw: ["Bouclier contre 1er sort", "Revient hors combat"]
        },
        A: {
          deb: ["Tu ouvres deux portails de chaque côté d'une zone : ils tirent l'un vers l'autre et <b>empêchent l'ennemi de lancer des sorts</b> un moment.", "Le lancer droit sur un ennemi qui bouge : vise sur son chemin."],
          adv: ["«Appel du Néant» : zone à deux portails, dégâts et silence. Coupe un dash ou une canalisation.", "A pour [[waveclear]] quand l'assassin est en ligne : plus de silence."],
          kw: ["A : deux portails", "Silence l'ennemi"]
        },
        Z: {
          deb: ["Tu appelles des petites créatures du Néant qui attaquent les ennemis proches. Elles adorent les cibles touchées par tes visions.", "Les appeler sans ennemi à côté : elles disparaissent."],
          adv: ["«Nuée du Néant» : invocations qui attaquent en priorité les cibles de E. [[Push]] et dégâts d'[[all-in]] (elles frappent pendant ton R).", "Z avant E : elles visent n'importe qui."],
          kw: ["Z : créatures du Néant", "Attaquent pour toi"]
        },
        E: {
          deb: ["Tu poses des visions sur un ennemi : il prend des dégâts pendant quelques secondes. Si un sbire meurt avec les visions, elles passent au sbire voisin.", "Le lancer sur un sbire plein de vie : il ne meurt pas et rien ne se propage."],
          adv: ["«Visions maléfiques» : dégâts sur la durée, propagation au kill, mana rendu. Ton [[waveclear]] passif et ta cible pour Z.", "E sur le champion seulement : la vague ne meurt pas."],
          kw: ["E : visions qui blessent", "Passent aux voisins"]
        },
        R: {
          deb: ["Tu <b>bloques complètement</b> un ennemi : il ne peut ni bouger ni attaquer ni lancer de sorts pendant quelques secondes, et il prend des dégâts.", "Le lancer quand un ennemi peut t'interrompre : il casse le blocage."],
          adv: ["«Poigne du Néant» : suppression canalisée + zone de dégâts. E + Z avant R pour un kill garanti ; en combat, R sur le carry ou l'assassin qui arrive.", "R sous un [[CC]] adverse prêt : interrompu."],
          kw: ["R : bloque l'ennemi", "Ne bouge plus"]
        }
      },
      links: {
        deb: "Visions <kbd>E</kbd> sur l'ennemi, créatures <kbd>Z</kbd>, portails <kbd>A</kbd>, puis <kbd>R</kbd> pour le bloquer pendant que tout le monde frappe.",
        adv: "E → Z → A (silence) → R. [[Waveclear]] : E sur un sbire bas, Z."
      },
      combos: [
        { n: 'All-in', k: 'E Z A R', deb: "Visions, créatures, portails, blocage.", adv: "E → Z → A → R." },
        { n: 'Vague', k: 'E Z', deb: "Visions sur un sbire bas, créatures.", adv: "E propagé + Z." },
        { n: 'Contre assassin', k: 'A R', deb: "Portails, puis blocage.", adv: "A silence → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Tue les sbires avec tes visions et tes créatures. Garde ton bouclier."],
          ["Niveau 6", "Blocage : avec ton jungler, tu tues ton adversaire."],
          ["Après 10:00", "Pousse ta vague et aide au dragon."],
          ["Après 14:00", "Bloque leur carry au début du combat."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[push]], bouclier gardé."],
          ["6 à 14", "[[Gank]] avec R, [[rotate]]."],
          ["14 à 25", "[[Pick]] avec R."],
          ["25+", "R sur le carry ou l'assassin."]
        ]
      },
      waves: [
        ["Pour [[push]]", "E sur un sbire presque mort : les visions passent aux autres."],
        ["Pour [[roam]]", "Pousse avec E et Z, puis pars."],
        ["Contre un assassin", "Garde ton bouclier : ne te laisse pas toucher par les sbires."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Tourment de Liandry.",
        weak: "Contre les mages qui harcèlent de loin et cassent ton bouclier.",
        list: [["Niveau 6", "Blocage"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Explosion", 4646], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il casse ton bouclier de très loin et tu ne l'atteins pas. Pousse ta vague et garde R pour ton jungler."],
          ["Velkoz", "Il casse ton bouclier à distance. Pousse vite et [[roam]] avec R."],
          ["Galio", "Il encaisse tes dégâts magiques et sa provocation t'arrête. Pousse et prends les [[plaques]]."],
          ["Kassadin", "Il réduit les dégâts magiques et te rattrape tard. Garde A pour couper sa téléportation."],
          ["Ziggs", "Il pousse aussi vite et casse ton bouclier. Pousse en même temps et [[roam]]."]
        ],
        easy: [
          ["Zed", "Ton bouclier bloque son ultime, et ton R le bloque à son retour."],
          ["Katarina", "Tes portails coupent ses sorts, ton R coupe son ultime."],
          ["Akali", "Ton bouclier bloque son combo, R quand elle sort de sa brume."],
          ["Fizz", "Ton bouclier absorbe son entrée, R après sa perche."],
          ["Yone", "Ton bouclier absorbe son premier coup, R pendant son retour."]
        ]
      },
      synergy: [
        ["JarvanIV", "Il plonge sur ta ligne : ton blocage garde la cible pendant son arène."],
        ["Nocturne", "Il arrive sur ta cible bloquée en quelques secondes."],
        ["Elise", "Son cocon puis ton blocage : la cible ne fait rien."],
        ["Amumu", "Vos deux contrôles enchaînés gardent leur carry immobile."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : un deuxième bouclier après ton blocage."],
        ["Contre de la RM", [3135], "Bâton du vide : tes visions traversent leur résistance."],
        ["Contre des tanks", [6653], "Tourment de Liandry : brûle selon leur vie."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ton blocage tue la cible."]
      ],
      teamfight: "Reste derrière ton équipe. Bloque avec R leur carry ou l'assassin qui plonge sur ton tireur. Visions et créatures sur le groupe, portails sur ceux qui sautent.",
      mistakes: {
        deb: [
          ["Perdre ton bouclier sur les sbires", "Il te protège de l'assassin : ne te laisse pas toucher par la vague."],
          ["Blocage sous un contrôle prêt", "Un ennemi peut l'interrompre : regarde qui est à côté."],
          ["Visions sur un sbire plein de vie", "Rien ne se propage : vise un sbire presque mort."]
        ],
        adv: [
          ["A pour [[push]] face à un assassin", "Garde le silence pour son entrée."],
          ["Z avant E", "Les créatures visent n'importe qui : pose E d'abord."],
          ["R sur un tank", "Bloque leur carry ou l'assassin."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont casser ton bouclier de loin.", "Pousse vite et va aider ailleurs."],
          ["Ils vont plonger sur toi.", "Portails et blocage sur celui qui arrive."]
        ],
        adv: [
          ["Ils ont un bouclier anti-[[CC]].", "Attends qu'il soit utilisé avant R."],
          ["Ils ont des mages à longue portée.", "[[Roam]] et R avec ton jungler."]
        ]
      },
      compact: {
        deb: {
          early: ["Visions sur la vague", "Garde ton bouclier", "Créatures sur sbires"],
          mid: ["Blocage avec ton jungler", "Aide au dragon"],
          late: ["Bloque leur carry", "Reste derrière"],
          keys: ["E : visions", "A : silence", "R : bloque"]
        },
        adv: {
          early: ["Farm et push", "Bouclier contre burst", "Liandry en premier"],
          mid: ["Gank avec R", "Rotate aux objectifs"],
          late: ["R sur le carry", "Silence l'assassin"],
          keys: ["E puis Z", "Zhonya après R", "A coupe les dashes"]
        }
      }
    }
  }
};
