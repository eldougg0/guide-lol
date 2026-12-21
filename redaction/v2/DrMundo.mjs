export default {
  id: 'DrMundo',
  roles: {
    top: {
      identity: {
        deb: "Dr. Mundo est un docteur fou violet qui n'utilise <b>pas de mana</b> : ses sorts coûtent de la <b>vie</b>. Il est énorme et très résistant. Il lance des <b>scies</b> <kbd>A</kbd> qui ralentissent, et son ultime <kbd>R</kbd> le <b>soigne</b> énormément pendant quelques secondes.",
        adv: "Tank de [[scaling]] sans ressource : «Il va où il veut» résiste au premier [[CC]] (et laisse une bonbonne à ramasser), «Contusion» donne de l'AD selon les PV max, «Dosage maximal» rend un gros pourcentage de PV manquants puis une régénération continue. Sa [[win condition]] : [[farm]] tranquillement avec A, empiler les PV, puis marcher à travers l'équipe adverse jusqu'au carry."
      },
      spells: {
        P: {
          deb: ["Le premier contrôle (étourdissement, immobilisation…) qui te touche ne marche pas, mais une bonbonne tombe à côté. Ramasse-la pour te soigner. Tu régénères aussi beaucoup de vie.", "Laisser la bonbonne au sol : marche dessus, elle rend de la vie et recharge ta protection plus vite."],
          adv: ["«Il va où il veut» : immunité au premier [[CC]] (recharge), bonbonne au sol ; ramassée, elle rend PV et réduit la recharge. L'ennemi peut la détruire en marchant dessus.", "Ignorer la recharge de la protection : le [[CC]] suivant te bloque pour de bon."],
          kw: ["1er contrôle : ignoré", "Ramasse la bonbonne"]
        },
        A: {
          deb: ["Tu lances une scie qui ralentit le premier ennemi touché et fait des dégâts selon sa vie. Elle coûte un peu de vie : touche, tu en récupères une partie.", "La lancer à travers les sbires : elle s'arrête sur le premier."],
          adv: ["«Scie souillée» : [[skillshot]] % PV actuels + [[slow]], rembourse des PV si elle touche. Ton outil de [[farm]] (sbires lointains), de [[poke]] et de poursuite.", "Spammer A sans toucher : tu perds de la vie pour rien."],
          kw: ["A : scie qui ralentit", "Touche : PV remboursés"]
        },
        Z: {
          deb: ["Tu t'électrocutes : tu fais des dégâts autour de toi, et une partie des dégâts que tu prends est <b>stockée</b>. Quand ça s'arrête, tu récupères cette vie.", "L'arrêter trop vite : attends d'avoir pris des coups pour récupérer plus."],
          adv: ["«Défibrillateur» : zone de dégâts, stocke une partie des dégâts subis, puis soigne à la fin (ou à la réactivation). Utilise-le en [[trade]] long ou en [[teamfight]] pour convertir les dégâts en soin.", "Réactiver Z sans avoir encaissé : ni dégâts, ni soin."],
          kw: ["Z : stocke les dégâts", "Récupère à la fin"]
        },
        E: {
          deb: ["Ta prochaine attaque est un gros coup de sacoche. Si tu frappes un sbire, il est propulsé et blesse ceux derrière lui. Plus tu as de vie, plus tu tapes fort.", "Oublier de l'utiliser : c'est une grosse partie de tes dégâts."],
          adv: ["«Contusion» : AD bonus selon les PV max (passif), auto renforcée (active) qui projette un monstre ou un sbire sur les ennemis. Projette un sbire sur le champion derrière lui.", "E sur un champion à pleine vie de ton côté : les dégâts augmentent quand tu as perdu des PV."],
          kw: ["E : coup de sacoche", "Plus de vie : plus fort"]
        },
        R: {
          deb: ["Tu te soignes tout de suite d'une partie de ta vie perdue, puis tu régénères beaucoup et tu cours plus vite. Lance-le quand tu as perdu beaucoup de vie.", "Le lancer à pleine vie : il soigne la vie <b>perdue</b>."],
          adv: ["«Dosage maximal» : soin % PV manquants instantané, puis régénération et [[MS]]. Lance-le à environ 40 % de PV en [[teamfight]] pour devenir increvable.", "R trop tard : un [[burst]] te tue avant le soin."],
          kw: ["R : gros soin", "Quand tu es bas"]
        }
      },
      links: {
        deb: "Scie <kbd>A</kbd> pour ralentir, coup de sacoche <kbd>E</kbd> au contact, <kbd>Z</kbd> pour stocker les dégâts. Quand ta vie descend, ultime <kbd>R</kbd> : tu deviens presque impossible à tuer.",
        adv: "A ([[slow]]) → contact → E (auto renforcée) → Z (stockage) → R à mi-vie. La protection contre le premier [[CC]] te laisse traverser leur [[frontline]]."
      },
      combos: [
        { n: 'Échange', k: 'A E Z', deb: "Scie <kbd>A</kbd>, puis coup de sacoche <kbd>E</kbd> et <kbd>Z</kbd>.", adv: "A ([[slow]]), contact, E, Z pour stocker." },
        { n: 'Sbire projeté', k: 'E', deb: "Coup de sacoche sur un sbire devant l'ennemi : il le reçoit.", adv: "E sur le sbire aligné avec le champion." },
        { n: 'Teamfight', k: 'Z R A', deb: "Entre avec <kbd>Z</kbd>, ultime quand ta vie baisse, scie sur le tireur.", adv: "Z, R à 40 %, A sur la [[backline]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec tes attaques et ta scie <kbd>A</kbd>. Tu n'as pas de mana : utilise-la souvent."],
          ["Niveaux 4 à 6", "Scie sur l'ennemi quand il s'approche, puis recule."],
          ["Niveau 6", "Ton ultime te soigne : tu gagnes les longs combats."],
          ["Après 14:00", "Marche devant ton équipe vers le tireur ennemi."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] avec A, [[poke]] quand l'ennemi s'avance."],
          ["6 à 14", "[[Split push]] et [[teamfight]] avec R."],
          ["14 à 25", "[[Frontline]] dominante avec Cœuracier et Warmog."],
          ["25+", "Marche jusqu'au carry ennemi."]
        ]
      },
      waves: [
        ["Pour farmer", "A sur les sbires lointains : tu n'as pas de mana."],
        ["Contre un top fort tôt", "Laisse la vague près de ta tour."],
        ["Avant un [[back]]", "Pousse avec E et Z."]
      ],
      spikes: {
        strong: "Après deux objets de PV, et en [[teamfight]] long.",
        weak: "Niveaux 1 à 5 contre les tops à dégâts bruts.",
        list: [["Niveau 6", "R : gros soin"], ["Premier objet", "Plus de PV", 3084], ["Deux objets", "Régénère sa vie", 3083], ["Trois objets", "Plus de soins", 3065]]
      },
      matchups: {
        hard: [
          ["Darius", "Ses saignements et son ultime brut ignorent ta régénération tôt. Ne prends pas de [[trade]] long avant 6 : scie A depuis la portée maximale et recule."],
          ["Fiora", "Ses dégâts bruts en % de PV max ignorent ta grosse barre de vie. Joue sous ta tour, et lance R seulement après son ultime pour profiter de la régénération."],
          ["Vayne", "Son troisième coup inflige des dégâts bruts en % de PV max. Scie A pour la ralentir, recule, et demande un [[gank]]."],
          ["Gwen", "Son brouillard bloque tes scies et ses dégâts en % de PV percent ta vie. [[Farm]] avec A hors de son brouillard et attends tes objets."],
          ["Illaoi", "Ses tentacules et son ultime gagnent tout combat long dans sa zone. Sors de la zone de son ultime, et scie quand elle n'a plus son E."]
        ],
        easy: [
          ["Malphite", "Il n'a pas de dégâts continus et ne bat pas ta régénération : [[farm]] tranquillement, tu le dépasses en fin de partie."],
          ["Sion", "Ta protection ignore son étourdissement chargé : il perd son engage, et ta sacoche gagne l'échange."],
          ["Shen", "Il a peu de dégâts : [[split push]] sur sa ligne, il doit choisir entre te suivre et téléporter."],
          ["Ornn", "Ton passif ignore son premier [[CC]] et il n'a pas de dégâts bruts : tu gagnes les [[trade]] longs."],
          ["Yorick", "Ton Z et ta sacoche tuent ses goules en zone : il perd sa force principale."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime te rend énorme : avec le tien, tu deviens presque intuable."],
        ["Yuumi", "Ses soins s'ajoutent à ta régénération quand tu marches vers leur carry."],
        ["Janna", "Ses boucliers et sa vitesse t'amènent au contact sans perdre de vie."],
        ["Orianna", "Sa balle posée sur toi : son ultime part du centre de leur groupe où tu entres."]
      ],
      builds: [
        ["Contre une équipe AD", [3075], "Cotte épineuse : leurs autos te blessent moins et leur soin baisse."],
        ["Contre une équipe AP", [4401], "Force de la nature : la RM qui monte en combat long."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : ton ultime et ton Z soignent plus fort malgré l'anti-soin."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : ton passif bloque le premier [[CC]], les sandales réduisent les suivants."]
      ],
      teamfight: "Marche devant ton équipe vers le carry ennemi. Z pour stocker leurs dégâts, R vers 40 % de PV, scie sur le tireur qui fuit.",
      mistakes: {
        deb: [
          ["Ultime à pleine vie", "Il soigne la vie <b>perdue</b> : lance-le quand tu es à moitié."],
          ["Oublier la bonbonne", "Elle rend de la vie et recharge ta protection : marche dessus vite."],
          ["Scie à travers les sbires", "Elle s'arrête sur le premier : décale-toi pour une ligne libre."]
        ],
        adv: [
          ["R trop tard", "Un [[burst]] te tue avant le soin : lance-le vers 40 % de PV."],
          ["Réactiver Z sans encaisser", "Le soin vient des dégâts stockés : laisse-les te taper d'abord."],
          ["Combat tôt contre des dégâts bruts", "Tes PV ne servent pas encore : [[farm]] jusqu'à deux objets."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont acheter de l'anti-soin contre toi.", "Achète Visage spirituel pour compenser."],
          ["Ils vont reculer pour t'éviter.", "Scie <kbd>A</kbd> pour les ralentir."]
        ],
        adv: [
          ["Ils jouent des dégâts en % de PV.", "Résistances (Cotte, Force de la nature) plutôt que PV."],
          ["Ils marchent sur ta bonbonne pour la détruire.", "Ramasse-la tout de suite, avant de chercher l'échange."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires à la scie", "Pas de mana : utilise A", "Ramasse la bonbonne"],
          mid: ["Ultime quand tu es bas", "Gagne les longs combats"],
          late: ["Marche vers leur tireur", "Z pour stocker"],
          keys: ["A ralentit", "R soigne la vie perdue", "1er contrôle ignoré"]
        },
        adv: {
          early: ["Farm avec A", "Pas de trade long tôt", "Poke quand il avance"],
          mid: ["Split push", "Cœuracier en premier"],
          late: ["Frontline increvable", "R à 40 %"],
          keys: ["E sur sbire aligné", "Z stocke", "Visage contre anti-soin"]
        }
      }
    }
  }
};
