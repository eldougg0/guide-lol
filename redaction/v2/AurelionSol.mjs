export default {
  id: 'AurelionSol',
  roles: {
    mid: {
      identity: {
        deb: "Aurelion Sol est un dragon des étoiles qui devient <b>de plus en plus fort</b> pendant la partie. Chaque fois que ses sorts touchent un ennemi, il gagne de la <b>poussière d'étoile</b> qui améliore ses sorts pour toujours. Faible au début, il devient un monstre en fin de partie.",
        adv: "Mage de [[scale|scaling]] infini : «Créateur cosmique» cumule de la poussière d'étoile sur chaque sort qui touche, et «Trou noir» en donne aussi sur les sbires et les champions qui y restent. Sa [[win condition]] : survivre à la phase de ligne en [[farm]] avec A et E, puis [[siege]] et [[teamfight]] avec «Étoile finale/Apocalypse» et «Vol astral» pour repositionner le souffle."
      },
      spells: {
        P: {
          deb: ["Un compteur de poussière d'étoile monte quand tes sorts touchent : les sbires tués dans ton trou noir et les champions touchés comptent. Plus tu en as, plus tous tes sorts sont forts.", "Jouer la partie sans regarder le compteur : chaque vague ratée, c'est de la poussière perdue pour toute la partie."],
          adv: ["«Créateur cosmique» : poussière d'étoile sur les dégâts des sorts, gros bonus sur les [[execute]] du centre de E et sur les champions touchés par R. Le [[farm]] avec E est ta source principale avant 14 minutes.", "Prendre des [[trade]] risqués pour la poussière : une mort coûte plus que les cumuls gagnés. Le [[scale|scaling]] passe d'abord par la survie."],
          kw: ["Poussière : sorts plus forts", "Farm E = poussière"]
        },
        A: {
          deb: ["Tu craches un souffle continu sur l'ennemi devant toi. Plus tu le gardes sur la même cible, plus il fait mal. Il touche aussi un peu les ennemis autour.", "Le lancer sur un ennemi qui peut te sauter dessus : tu restes immobile pendant le souffle."],
          adv: ["«Souffle de lumière» : canalisation qui monte en dégâts par seconde passée sur la cible. Pendant «Vol astral», il n'a plus de durée maximale : Z puis A pour poursuivre une cible ou [[siege]] une tour.", "Le garder sur une cible hors de portée de ton équipe : tu canalises sans protection, un [[CC]] te coupe."],
          kw: ["Souffle sur la même cible", "Z puis souffle illimité"]
        },
        Z: {
          deb: ["Tu t'envoles dans une direction. Pendant le vol, ton souffle <kbd>A</kbd> n'a plus de limite de temps : tu peux poursuivre un ennemi en crachant.", "T'envoler au milieu des ennemis : tu atterris sans fuite."],
          adv: ["«Vol astral» : déplacement long où A devient illimité et plus fort. Les [[kill]] réduisent sa recharge : en [[teamfight]], entre après les [[CC]] ennemis.", "L'utiliser comme seule fuite en ligne : sa recharge est longue avant la poussière, tu restes exposé aux [[ganks|gank]]."],
          kw: ["Vol : souffle illimité", "Entre après leurs contrôles"]
        },
        E: {
          deb: ["Tu poses un trou noir qui attire lentement les ennemis vers le centre. Les sbires faibles au centre meurent d'un coup et te donnent de la poussière.", "Le poser loin de la vague : il ne tue aucun sbire et tu perds de la poussière."],
          adv: ["«Trou noir» : zone d'aspiration avec [[execute]] au centre. Sur la vague, il tue les sbires bas et donne de la poussière ; sur un champion, chaque seconde dans la zone en donne aussi.", "Le lancer pour [[poke]] un champion qui sort en une seconde : tu perds le [[waveclear]] de la vague suivante."],
          kw: ["Trou noir sur la vague", "Centre exécute les sbires"]
        },
        R: {
          deb: ["Une étoile tombe sur une zone : les ennemis touchés sont blessés et <b>étourdis</b>. Avec assez de poussière, elle devient une <b>Apocalypse</b> encore plus grande qui projette les ennemis.", "La lancer sur un seul ennemi au début : garde-la pour plusieurs ennemis, elle donne de la poussière par champion touché."],
          adv: ["«Étoile finale/Apocalypse» : [[stun]] de zone qui devient une [[knock-up]] géante après assez de poussière. Engage ou [[peel]] de zone, et grosse source de cumuls quand elle touche plusieurs champions.", "La lancer sans suivi de souffle : la zone se vide avant que A ne fasse ses dégâts. R puis A immédiatement sur la cible au centre."],
          kw: ["Étoile sur plusieurs ennemis", "R puis souffle au centre"]
        }
      },
      links: {
        deb: "Ton trou noir <kbd>E</kbd> attire les ennemis, ton souffle <kbd>A</kbd> les brûle pendant qu'ils sont dedans. Ton étoile <kbd>R</kbd> les étourdit. Ton vol <kbd>Z</kbd> rend le souffle illimité. Chaque sort qui touche te rend plus fort.",
        adv: "E regroupe et garde la cible en place, R l'étourdit, A canalise la montée de dégâts sur une cible immobile. Z rallonge A et repositionne l'angle. Tout le kit alimente la poussière : plus le combat est long, plus tu gagnes."
      },
      combos: [
        { n: 'Combo de zone', k: 'E R A', deb: "Trou noir <kbd>E</kbd> sur les ennemis, étoile <kbd>R</kbd> au centre, puis souffle <kbd>A</kbd>.", adv: "E pour les grouper, R au centre ([[stun]] multi-cibles), A pendant le [[stun]]." },
        { n: 'Poursuite en vol', k: 'Z A', deb: "Envole-toi <kbd>Z</kbd> vers l'ennemi qui fuit, puis souffle <kbd>A</kbd> pendant le vol.", adv: "Z vers la cible, A illimité pendant le vol : la poursuite fait monter les dégâts." },
        { n: 'Farm de poussière', k: 'E A', deb: "Trou noir <kbd>E</kbd> sur la vague, puis souffle <kbd>A</kbd> sur les sbires.", adv: "E au centre de la vague pour les [[execute]], A pour finir : [[waveclear]] + cumuls." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte avec ton trou noir et ton souffle. Ne te bats pas : tu es faible au début."],
          ["Niveau 6", "Ton étoile aide à défendre ta ligne. Garde-la pour plusieurs ennemis."],
          ["Après 14:00", "Tu as beaucoup de poussière : va aux combats autour des objectifs."],
          ["Fin de partie", "Étoile sur le groupe, puis souffle sur la cible la plus proche."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et cumuls avec E sur la vague ; Anneau de Doran, zéro [[trade]] risqué."],
          ["6 à 14", "[[Waveclear]], [[prio]] pour suivre le jungler, R défensif contre les [[ganks|gank]]."],
          ["14 à 25", "Bâton séculaire + Liandry : [[siege]] avec A en vol, la poussière s'accumule."],
          ["25+", "Apocalypse : [[teamfight]] gagné en un R, puis A en vol sur la [[backline]]."]
        ]
      },
      waves: [
        ["Contre un assassin", "[[Freeze]] près de ta tour et E sur la vague : tu gardes le [[farm]] sans t'exposer."],
        ["Pour la poussière", "Laisse la vague se grouper, puis E au centre : chaque sbire exécuté compte."],
        ["En [[siege]]", "A en vol sur la tour quand la vague est dessous."]
      ],
      spikes: {
        strong: "Après 15-20 minutes et l'Apocalypse : il devient le meilleur mage de [[teamfight]].",
        weak: "Niveaux 1 à 9 contre les assassins et les [[lane bullies|lane bully]] : il n'a pas de fuite rapide.",
        list: [["Niveau 6", "R : stun de zone"], ["Premier objet", "Dégâts continus", 6657], ["Deux objets", "Brûle les tanks", 6653], ["Apocalypse", "R géant de zone"]]
      },
      matchups: {
        hard: [
          ["Zed", "Il te [[burst]] avant que ton souffle ne monte. [[Farm]] près de ta tour, garde R pour son ultime."],
          ["Fizz", "Il esquive ton étoile et te tue en une rotation. Garde Z pour sortir, Zhonya tôt."],
          ["Katarina", "Ton E la ralentit, mais elle te tue avant 6. Garde R pour couper son ultime."],
          ["Kassadin", "Il saute sur toi et résiste à la magie. Joue la [[prio]] tôt et [[roam]]."],
          ["Leblanc", "Elle te [[burst]] et repart. Reste près de la tour, E sur sa chaîne."]
        ],
        easy: [
          ["Viktor", "Il est lent : ton souffle le suit. [[Farm]] et [[scale|scaling]]."],
          ["Lux", "Ses sorts sont lents : esquive et souffle."],
          ["Xerath", "Il est immobile : Z puis A le rattrape."],
          ["Ziggs", "Il [[poke]] mais ne te tue pas : [[farm]] ta poussière."],
          ["Malzahar", "Il veut [[farm]] aussi : tu gagnes en fin de partie."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son ultime enferme le groupe : ton E et ton R au centre."],
        ["Amumu", "Il immobilise, tu canalises A sur une cible fixe."],
        ["Orianna", "Son R regroupe pour ton Apocalypse."],
        ["Rell", "Elle engage et groupe : ton R tombe sur tout le monde."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : ton souffle continu applique la brûlure en % des PV."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur [[burst]] pendant ton souffle."],
        ["Contre de la RM", [3135], "Bâton du vide : tes dégâts sont continus et magiques."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : la poussière et la puissance multiplient ton souffle."]
      ],
      teamfight: "Reste derrière ton équipe. E sur le groupe, R au centre, puis A en vol sur la cible la plus proche. Garde Z pour suivre ou sortir.",
      mistakes: {
        deb: [
          ["Se battre au début", "Tu es faible avant 14 minutes : récolte et gagne de la poussière."],
          ["Trou noir loin de la vague", "Pose-le sur les sbires pour gagner de la poussière."],
          ["Étoile sur un seul ennemi", "Garde-la pour plusieurs."]
        ],
        adv: [
          ["Z pour fuir en ligne", "Sa recharge est longue avant les cumuls : garde de la distance."],
          ["A sans suivi", "Ne canalise pas loin de ton équipe."],
          ["R sans A ensuite", "Le [[stun]] doit être suivi du souffle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'attaquer tôt car tu es faible.", "Reste près de ta tour et récolte."],
          ["Ils vont t'interrompre pendant ton souffle.", "Ne souffle pas quand ils ont leurs contrôles."]
        ],
        adv: [
          ["Ils [[dive]] tôt.", "R et E sous ta tour, Zhonya tôt."],
          ["Ils te coupent avec des [[CC]].", "Entre après leurs contrôles."]
        ]
      },
      compact: {
        deb: {
          early: ["Trou noir sur la vague", "Ne te bats pas", "Récolte la poussière"],
          mid: ["Étoile sur plusieurs", "Vol puis souffle"],
          late: ["Étoile sur le groupe", "Souffle au plus proche"],
          keys: ["E puis R puis A", "Poussière = puissance", "Vol : souffle illimité"]
        },
        adv: {
          early: ["E execute la vague", "Zéro trade risqué", "Freeze contre assassin"],
          mid: ["Siège A en vol", "Liandry contre tanks"],
          late: ["Apocalypse sur groupe", "Z après leurs CC"],
          keys: ["Cumuls avant 14 min", "R puis souffle", "Zhonya contre burst"]
        }
      }
    }
  }
};
