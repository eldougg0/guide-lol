export default {
  id: 'Caitlyn',
  roles: {
    adc: {
      identity: {
        deb: "Caitlyn est une shérif avec un fusil à <b>très longue portée</b> : elle tire de plus loin que presque tous les tireurs. Elle peut donc taper l'ennemi sans qu'il puisse répondre. Elle pose des <b>pièges</b> <kbd>Z</kbd> qui immobilisent, et son filet <kbd>E</kbd> la fait <b>reculer d'un bond</b>.",
        adv: "[[Lane bully|Lane bully]] à 650 de portée : «Tir dans la tête» se déclenche toutes les quelques autos et sur toute cible prise dans un «Piège-yordle» ou un «Filet de calibre 90». Elle domine la [[Botlane|botlane]] par le [[poke]] d'autos et la [[prio]] de tours ([[Plaques|plaques]]). Sa [[win condition]] : convertir la portée en avance d'or, puis [[siege]] avec ses pièges devant les tours."
      },
      spells: {
        P: {
          deb: ["Toutes les quelques attaques, ton tir est <b>plus fort</b> (un compteur apparaît sous ta barre de vie). Un ennemi pris dans ton piège ou ton filet reçoit aussi ce tir fort.", "Lancer ton tir fort sur un sbire : garde-le pour le tireur ennemi quand le compteur est plein."],
          adv: ["«Tir dans la tête» : compteur d'autos (plus rapide depuis les buissons), et tir renforcé garanti après piège ou filet. Charge-le dans le buisson et lâche-le sur l'ADC au [[last hit]].", "Ignorer la portée doublée du tir après un piège : c'est ta plus grosse fenêtre de [[trade]]."],
          kw: ["Compteur : tir fort", "Piège ou filet : tir fort"]
        },
        A: {
          deb: ["Tu tires une balle qui traverse tout sur une longue ligne. Pratique pour toucher plusieurs sbires, ou un ennemi immobilisé.", "La lancer sur un ennemi qui bouge : elle part après un petit temps de charge, il l'esquive facilement."],
          adv: ["«Pacificateur de Piltover» : [[skillshot]] perforant après une seconde de charge. Lance-le sur une cible prise dans ton piège ou ton filet, ou pour [[push]] une vague avant une [[plaque|plaques]].", "Le spammer en [[lane]] : ta mana part et tu ne peux plus poser de pièges."],
          kw: ["A sur cible immobile", "A pour pousser la vague"]
        },
        Z: {
          deb: ["Tu poses un <b>piège</b> au sol. L'ennemi qui marche dessus est <b>immobilisé</b> et prend ton tir fort. Pose-les dans les buissons et sous ta tour.", "Poser le piège à côté de l'ennemi, en espérant qu'il marche dessus : il le voit. Pose-le <b>sous</b> un ennemi déjà immobilisé."],
          adv: ["«Piège-yordle» : [[root]] et tir renforcé à double portée. Pose-le sous une cible prise dans un [[CC]] allié (grappin, étourdissement) : elle ne peut pas l'éviter. En [[siege]], une ligne de pièges devant la tour bloque l'accès.", "Poser tous les pièges en [[lane]] tôt : ils sont visibles et ne servent qu'à zoner."],
          kw: ["Z sous un ennemi bloqué", "Pièges devant la tour"]
        },
        E: {
          deb: ["Tu tires un filet qui ralentit l'ennemi, et le recul <b>te fait sauter en arrière</b>. C'est ta fuite.", "L'utiliser pour faire des dégâts : tu n'as plus de fuite quand l'assassin arrive."],
          adv: ["«Filet de calibre 90» : [[slow]], recul de Caitlyn et tir renforcé. Combo E → A → auto : tir renforcé + Pacificateur. Il sert aussi à passer certains murs.", "E en avant pour [[engage]] : tu perds ta seule mobilité."],
          kw: ["E : saute en arrière", "Garde E pour fuir"]
        },
        R: {
          deb: ["Tu vises un ennemi très loin et tu tires une balle puissante. Parfait pour <b>finir</b> un ennemi qui fuit avec peu de vie.", "Le lancer sur un ennemi plein de vie : il ne meurt pas, et un ennemi peut se mettre devant la balle."],
          adv: ["«Tir chirurgical» : [[execute]] à très longue portée ; un autre champion ennemi peut intercepter. Tire quand la cible est seule et basse, ou pour finir après un [[teamfight]].", "R en plein combat : tu restes immobile, et le tank adverse bloque la balle."],
          kw: ["R pour finir de loin", "Pas en plein combat"]
        }
      },
      links: {
        deb: "Pose un piège <kbd>Z</kbd> ou tire ton filet <kbd>E</kbd> : l'ennemi pris reçoit ton tir fort. Ensuite, ta balle <kbd>A</kbd> le touche facilement. Ton ultime <kbd>R</kbd> finit ceux qui fuient.",
        adv: "Le [[CC]] (piège, filet, ou [[CC]] allié) garantit «Tir dans la tête» et rend le Pacificateur sûr. Z → E → A → auto est le [[burst]] le plus fort, avec deux tirs renforcés."
      },
      combos: [
        { n: 'Filet et balle', k: 'E A AA', deb: "Filet <kbd>E</kbd> sur l'ennemi, balle <kbd>A</kbd>, puis une attaque.", adv: "E (tir renforcé), A pendant le recul, auto renforcée." },
        { n: 'Piège sous la cible', k: 'Z AA A', deb: "Quand ton support immobilise l'ennemi : piège <kbd>Z</kbd> sous lui, attaque, balle.", adv: "Z sous un [[CC]] allié, auto à double portée, A sur la cible bloquée." },
        { n: 'Finir de loin', k: 'R', deb: "Un ennemi fuit avec peu de vie : ultime <kbd>R</kbd>.", adv: "R quand aucun allié ennemi ne peut intercepter." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tape le tireur ennemi dès qu'il s'approche d'un sbire : tu as plus de portée."],
          ["Niveaux 4 à 6", "Tape la tour quand l'ennemi recule : chaque plaque donne de l'or."],
          ["Niveau 6", "Ultime pour finir les ennemis qui fuient."],
          ["Après 14:00", "Pose tes pièges devant les tours et reste derrière ton équipe."]
        ],
        adv: [
          ["0 à 3", "[[Poke]] d'autos sur chaque [[last hit]] adverse, tir renforcé chargé dans le buisson."],
          ["3 à 14", "[[Prio]] et [[plaques]] : force le support adverse à reculer."],
          ["14 à 20", "[[Siege]] avec pièges devant la tour."],
          ["20+", "Pièges autour des objectifs, R pour finir."]
        ]
      },
      waves: [
        ["Avec avantage", "Pousse et tape la tour ; tes autos à longue portée y arrivent sans risque."],
        ["Contre un engage", "Laisse la vague revenir vers ta tour, pièges dans les buissons."],
        ["Avant un [[back]]", "Pousse la vague sous la tour avec A."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6 en [[lane]], et en [[siege]] avec ses pièges.",
        weak: "Mi-partie sans avance : ses dégâts continus restent faibles avant trois objets.",
        list: [["Niveau 1", "Portée : poke"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Gros tirs critiques", 3031], ["Trois objets", "Perce les tanks", 3033]]
      },
      matchups: {
        hard: [
          ["Draven", "Ses haches font plus de dégâts tôt que ta portée ne te protège. Garde ton E pour fuir son engage et ne prends pas le [[trade]] niveau 1."],
          ["Samira", "Son tourbillon bloque ton ultime et ta balle. Pièges dans ses angles d'arrivée et recule avec E avant son engage."],
          ["Yasuo", "Son mur de vent bloque ta balle, ton filet et ton ultime. Attends qu'il l'utilise, puis tape."],
          ["Sivir", "Son bouclier de sort annule un piège ou ton filet, et elle nettoie les vagues vite. Prends les [[plaques]] tôt avant qu'elle ne scale."],
          ["Nilah", "Elle esquive tes attaques et ses dashes passent tes pièges. Tape-la de loin et garde E pour son engage."]
        ],
        easy: [
          ["Jinx", "Sa mitrailleuse a moins de portée que toi et elle perd des PV à chaque passage en roquettes : tape-la à chaque [[last hit]] et prends les [[plaques]]."],
          ["Aphelios", "Ses armes changent et il est fragile tôt sans mobilité : [[poke]] d'autos et piège sous lui quand ton support l'immobilise."],
          ["KogMaw", "Sans son Z, sa portée est courte et il n'a aucune fuite : [[poke]], pousse, et R quand il recule bas."],
          ["Twitch", "Il doit s'approcher pour cumuler son poison : piège dans les buissons où il sort de son invisibilité."],
          ["Vayne", "Sa portée est très courte : tape-la à chaque sbire qu'elle veut finir, et garde E pour sa roulade d'engage."]
        ]
      },
      synergy: [
        ["Lux", "Son immobilisation laisse le temps de poser un piège sous la cible."],
        ["Morgana", "Sa chaîne longue : piège sous la cible, tir à double portée."],
        ["Thresh", "Son crochet t'offre un piège garanti."],
        ["Zyra", "Ses zones gardent l'ennemi à portée de tes pièges."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : ta portée te laisse taper longtemps les gros PV."],
        ["Contre des assassins", [3026], "Ange gardien : tu survis à leur [[burst]] et ta portée reprend la main."],
        ["Contre des soigneurs", [3033], "Rappel mortel : l'anti-soin passe dans chaque tir."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu ne fuis qu'avec E."]
      ],
      teamfight: "Reste à ta portée maximale. Pièges sur les ennemis immobilisés par tes alliés, tape le plus proche. Garde E pour fuir le plongeur, R pour finir celui qui fuit.",
      mistakes: {
        deb: [
          ["Filet utilisé pour attaquer", "C'est ta seule fuite : garde-le."],
          ["Oublier les plaques", "Ta portée te laisse taper la tour : de l'or gratuit."],
          ["Ultime en plein combat", "Tu restes immobile : finis plutôt après le combat."]
        ],
        adv: [
          ["Pièges posés à côté de l'ennemi", "Pose-les sous un [[CC]] allié."],
          ["Combat sans avance en mi-partie", "Tes dégâts arrivent après trois objets : joue la portée."],
          ["R contre un tank devant", "Il intercepte la balle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi pour annuler ta portée.", "Garde ton filet pour sauter en arrière."],
          ["Ils vont se mettre devant ton ultime.", "Tire quand l'ennemi visé est seul."]
        ],
        adv: [
          ["Ils jouent un [[engage]] fort (Leona, Nautilus).", "Pièges dans les buissons et sous ta tour."],
          ["Ils ont un mur de vent ou un bouclier.", "Attends son utilisation avant tes sorts."]
        ]
      },
      compact: {
        deb: {
          early: ["Tape-le à chaque sbire", "Tape la tour pour l'or", "Garde le filet pour fuir"],
          mid: ["Pièges devant les tours", "Ultime pour finir"],
          late: ["Reste à ta portée", "Piège sous ennemi bloqué"],
          keys: ["Piège ou filet : tir fort", "E saute en arrière", "R sur ennemi seul"]
        },
        adv: {
          early: ["Poke d'autos au last hit", "Tir chargé dans le buisson", "Prio et plaques"],
          mid: ["Siege avec pièges", "Yun Tal puis Lame d'infini"],
          late: ["Pièges autour des objectifs", "R après le combat"],
          keys: ["Z sous CC allié", "E A auto", "Dominik contre tanks"]
        }
      }
    }
  }
};
