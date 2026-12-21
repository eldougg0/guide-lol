export default {
  id: 'Fiora',
  roles: {
    top: {
      identity: {
        deb: "Fiora est une duelliste à l'épée. Des <b>points faibles</b> apparaissent autour de l'ennemi (un symbole sur un côté de lui) : frappe-les pour faire de gros dégâts, te soigner et courir plus vite. Son <kbd>Z</kbd> <b>pare</b> une attaque ou un sort et la renvoie. Elle est faite pour gagner les <b>duels</b>.",
        adv: "[[Split pusher|Split push]] à dégâts bruts : «Danse de la duelliste» révèle des points faibles (dégâts bruts en % de PV max, soin, [[MS]]). «Riposte» pare tous les dégâts et [[CC]] puis renvoie un [[stun]] si elle a paré un [[CC]]. «Défi suprême» révèle quatre points faibles et crée une zone de soin si tous sont frappés. Sa [[win condition]] : gagner chaque [[1v1]], [[split push]] et forcer deux ennemis à venir la chercher."
      },
      spells: {
        P: {
          deb: ["Un symbole apparaît d'un côté de l'ennemi : c'est son <b>point faible</b>. Frappe-le de ce côté (avec une attaque ou ton <kbd>A</kbd>) : gros dégâts, soin et vitesse. Un autre apparaît ensuite.", "Frapper l'ennemi de face sans regarder le symbole : tu perds la moitié de tes dégâts."],
          adv: ["«Danse de la duelliste» : point faible directionnel, dégâts bruts % PV max + soin + [[MS]]. Le prochain point apparaît à l'opposé ou de côté : utilise A pour atteindre le bon angle.", "Rester immobile en duel : tu laisses les points faibles hors de portée."],
          kw: ["Frappe le point faible", "Dégâts, soin, vitesse"]
        },
        A: {
          deb: ["Tu te fends dans une direction et tu frappes l'ennemi proche. Elle vise le <b>point faible</b> en priorité. Si elle touche, sa recharge diminue.", "L'utiliser pour avancer sans cible : garde-le pour toucher un point faible ou fuir."],
          adv: ["«Fente» : dash court + coup (priorise point faible et cibles basses), recharge réduite si touche. Ton outil d'angle pour les points faibles, et de fuite par-dessus certains murs fins.", "A de face sur un champion sans point faible accessible : peu de dégâts et pas de réduction utile."],
          kw: ["A : fente vers le point", "Touche : recharge plus vite"]
        },
        Z: {
          deb: ["Tu <b>pares</b> pendant un court instant : tu ne prends <b>aucun dégât ni contrôle</b>. Puis tu frappes devant toi. Si tu as paré un contrôle (étourdissement…), l'ennemi est étourdi à son tour.", "La lancer au hasard : garde-la pour le sort le plus dangereux de l'ennemi."],
          adv: ["«Riposte» : bloque tous les dégâts et [[CC]] pendant 0,75 s, puis estoc en ligne ([[slow]], ou [[stun]] si un [[CC]] a été paré). Apprends le sort clé de l'adversaire et attends-le.", "Riposte sur des autos : tu perds ton anti-[[CC]] pour le vrai engage."],
          kw: ["Z : pare tout", "Pare son contrôle"]
        },
        E: {
          deb: ["Tes deux prochaines attaques sont plus rapides : la première ralentit, la deuxième fait un <b>coup critique</b>.", "Ne pas enchaîner les deux attaques : la deuxième est la plus forte."],
          adv: ["«Botte secrète» : 2 autos rapides ([[slow]] puis critique), réinitialise l'auto. Utilise-la après A pour finir le [[trade]] sur le point faible suivant.", "E sans être au contact : le bonus se perd."],
          kw: ["E : deux coups rapides", "Le 2e est critique"]
        },
        R: {
          deb: ["Quatre points faibles apparaissent autour de l'ennemi. Frappe-les tous : une <b>zone de soin</b> apparaît pour toi et tes alliés.", "Le lancer sur un ennemi qui peut fuir : il sort et tu ne frappes pas les quatre."],
          adv: ["«Défi suprême» : 4 points faibles + [[MS]] près de la cible ; les 4 frappés (ou la mort de la cible) créent une zone de soin. En [[teamfight]], R sur la [[frontline]] pour soigner ton équipe ou sur le carry isolé.", "R sur une cible avec un dash de fuite : tu ne termines pas les 4 points."],
          kw: ["R : 4 points faibles", "Tous frappés : soin"]
        }
      },
      links: {
        deb: "Frappe les points faibles avec tes attaques et ta fente <kbd>A</kbd>. Enchaîne avec <kbd>E</kbd> (deux coups rapides). Garde ta parade <kbd>Z</kbd> pour le sort dangereux de l'ennemi. Ultime <kbd>R</kbd> : quatre points faibles d'un coup.",
        adv: "A sur un point faible → E (auto + critique) → A sur le point suivant. Riposte sur le [[CC]] adverse pour retourner l'échange. R garantit un [[1v1]] gagné grâce au soin."
      },
      combos: [
        { n: 'Échange court', k: 'A E AA', deb: "Fente <kbd>A</kbd> sur le point faible, <kbd>E</kbd>, puis attaque.", adv: "A (point faible), E, auto critique." },
        { n: 'Parade', k: 'Z A', deb: "<kbd>Z</kbd> au moment où l'ennemi lance son sort, puis fente.", adv: "Riposte sur le [[CC]] ([[stun]] renvoyé), A sur le point faible." },
        { n: 'Duel', k: 'R A E AA A', deb: "Ultime <kbd>R</kbd>, puis frappe les 4 points faibles avec A, E et attaques.", adv: "R, A et autos sur chaque point, E pour l'AS." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Frappe le point faible de l'ennemi quand il vient tuer un sbire, puis recule."],
          ["Niveaux 4 à 6", "Garde ta parade <kbd>Z</kbd> pour son sort dangereux."],
          ["Niveau 6", "Ton ultime te fait gagner presque tous les duels."],
          ["Après 14:00", "Pousse une ligne seule, loin de ton équipe : l'ennemi doit envoyer deux joueurs."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] courts sur les points faibles, Riposte prête."],
          ["6 à 14", "R en [[1v1]], [[split push]] tôt."],
          ["14 à 25", "[[Split push]] sur la ligne opposée aux objectifs."],
          ["25+", "[[Split push]] ou R sur la [[frontline]] en [[teamfight]] pour soigner."]
        ]
      },
      waves: [
        ["Pour [[split push]]", "Pousse sur la ligne opposée à ton équipe, avec une balise sur ton chemin de fuite."],
        ["Contre un top fort tôt", "Laisse la vague près de ta tour, Riposte prête."],
        ["Avec avantage", "[[Freeze]] près de ta tour et prends des [[trade]] à chaque sbire."]
      ],
      spikes: {
        strong: "Niveau 6, et en [[split push]] après deux objets.",
        weak: "Niveaux 1 à 3 contre les tops à distance, et en [[teamfight]] contre beaucoup de [[CC]].",
        list: [["Niveau 6", "R : duel gagné"], ["Premier objet", "Soins et dégâts", 3074], ["Deux objets", "Gros dégâts", 3078], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son armure et son ultime ne peuvent pas être parés s'il te projette pendant que ta Riposte est en recharge. Garde Z pour son ultime, et achète Couperet noir."],
          ["Poppy", "Son Z coupe ta fente et son E te plaque contre les murs. Combats-la loin des murs et attends son Z avant A."],
          ["Teemo", "Son aveuglement annule tes attaques et tu ne touches pas les points faibles. Pare son aveuglement avec Z, puis échange."],
          ["Quinn", "Elle te tape de loin et son E te repousse. Pare son E avec Z, puis A sur le point faible."],
          ["Kennen", "Il te [[poke]] de loin et t'étourdit. Garde Z pour son étourdissement, et demande un [[gank]]."]
        ],
        easy: [
          ["Darius", "Il doit cumuler ses saignements au contact : Riposte sur son E d'attraction ([[stun]] renvoyé), puis points faibles."],
          ["Garen", "Son silence peut être paré : Z sur son A, et tes dégâts bruts dépassent son bouclier."],
          ["Sion", "Pare son A chargé : il est étourdi, et tes points faibles percent ses PV."],
          ["Nasus", "Ses PV ne te ralentissent pas : tes dégâts bruts en % le tuent, pare son ralentissement."],
          ["Mordekaiser", "Ta Riposte pare son A et son E ; dans son royaume, ton ultime te soigne."]
        ]
      },
      synergy: [
        ["Shen", "Son ultime te protège pendant ton [[split push]], il arrive sur toi."],
        ["TwistedFate", "Son ultime le fait arriver quand ils viennent te chercher à deux."],
        ["Lulu", "Sa vitesse et son ultime te gardent en vie dans un duel à deux contre un."],
        ["Orianna", "Son ultime regroupe la [[frontline]] dans ta zone de soin."]
      ],
      builds: [
        ["Contre des tanks", [3071], "Couperet noir : tes points faibles et tes autos réduisent leur armure."],
        ["Contre une équipe AD", [3047], "Coques en acier : tes duels contre leurs autos durent plus longtemps."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : ta Riposte ne pare qu'un seul [[CC]]."],
        ["Contre des assassins", [6333], "Danse de la mort : leur [[burst]] est étalé dans le temps."]
      ],
      teamfight: "Reste sur le côté ou [[split push]]. En combat, R sur la [[frontline]] pour créer la zone de soin, ou sur le carry isolé. Garde Riposte pour leur [[CC]] principal.",
      mistakes: {
        deb: [
          ["Frapper l'ennemi de face", "Le point faible est d'un seul côté : déplace-toi ou utilise ta fente <kbd>A</kbd>."],
          ["Parade au hasard", "Elle sert contre le sort dangereux : attends-le."],
          ["Rester avec ton équipe", "Fiora est forte seule : pousse une ligne loin d'eux."]
        ],
        adv: [
          ["Riposte sur des autos", "Tu n'as plus d'anti-[[CC]] pour le vrai engage."],
          ["R sur une cible avec dash", "Elle sort avant les 4 points : force son dash d'abord."],
          ["[[Split push]] sans vision", "Une balise sur ton chemin de fuite évite le [[gank]] à trois."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envoyer deux joueurs contre toi quand tu pousses.", "Recule vers ta tour avec ta fente."],
          ["Ils vont t'étourdir pour t'empêcher de bouger.", "Pare l'étourdissement avec <kbd>Z</kbd> : il revient sur eux."]
        ],
        adv: [
          ["Ils jouent beaucoup de [[CC]] en [[teamfight]].", "[[Split push]] et Mercure plutôt que d'entrer dans leur groupe."],
          ["Ils te [[kite]] à distance.", "Garde A pour le point faible et Riposte pour leur [[CC]] de sortie."]
        ]
      },
      compact: {
        deb: {
          early: ["Frappe le point faible", "Recule après l'échange", "Garde la parade"],
          mid: ["Ultime en duel", "Pousse une ligne seule"],
          late: ["Pousse loin de l'équipe", "Parade sur leur contrôle"],
          keys: ["Symbole : point faible", "Z pare tout", "R : 4 points, soin"]
        },
        adv: {
          early: ["Trades courts sur points", "Riposte sur CC", "Freeze avec avance"],
          mid: ["R en duel", "Split push tôt"],
          late: ["Split opposé aux objectifs", "R zone de soin"],
          keys: ["A vers le point", "Riposte sur CC clé", "Couperet contre tanks"]
        }
      }
    }
  }
};
