export default {
  id: 'RekSai',
  roles: {
    jungle: {
      identity: {
        deb: "Rek'Sai est une <b>chasseuse</b> du Néant qui <b>creuse sous terre</b> <kbd>Z</kbd>. Enfouie, elle court vite, <b>sent les ennemis qui bougent</b> près d'elle et peut creuser des <b>tunnels</b> <kbd>E</kbd> pour traverser la jungle. En sortant de terre, elle projette l'ennemi en l'air.",
        adv: "Jungler [[bruiser]] de [[gank]] précoce : deux formes (en surface : autos et morsure ; enfouie : [[MS]], tunnels, sondeur à distance). Jaillissement [[knock-up]] en sortant, tunnels réutilisables pour des [[gank]] imprévus. «Rush du Néant» : saut [[execute]] selon les PV max sur une cible marquée. Sa [[win condition]] : [[gank]] tôt grâce aux tunnels et à la perception des pas."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:top', 'wolf', 'blue', 'gromp', 'gank:mid', 'scut'],
        deb: "Fais trois camps, puis va aider le haut en passant sous terre. Creuse des tunnels sur le chemin pour revenir vite.",
        adv: "[[Gank]] niveau 3 (Z sous terre → jaillissement). Pose des tunnels près des lignes et des [[objectif]] pour des [[gank]] répétés."
      },
      spells: {
        P: {
          deb: ["Tes attaques et sorts remplissent une jauge de Fureur. Sous terre, tu la dépenses pour te soigner.", "Rentrer à la base au lieu de te soigner sous terre : enfouis-toi entre deux camps."],
          adv: ["«Fureur des Xer'Sai» : jauge de Fureur, soin enfouie. Entre deux camps, enfouis-toi pour régénérer.", "Rester en surface blessée : enfouis-toi pour régénérer."],
          kw: ["Fureur sur tes coups", "Sous terre : soin"]
        },
        A: {
          deb: ["En surface : tes trois prochaines attaques frappent autour. Sous terre : tu tires un projectile qui révèle l'ennemi.", "Oublier le projectile sous terre : utilise-le pour finir un fuyard."],
          adv: ["Courroux de la reine (surface, 3 autos de zone) ou Sondeur explosif (enfouie, [[poke]] + révélation).", "A surface sans attaquer ensuite : enchaîne trois autos."],
          kw: ["A : coups de zone", "Sous terre : projectile"]
        },
        Z: {
          deb: ["Tu plonges sous terre : tu cours plus vite et sens les ennemis qui bougent près de toi. Ressors sous un ennemi pour le projeter en l'air.", "Ressortir loin de l'ennemi : il n'est pas projeté, passe sous lui."],
          adv: ["Enfouissement / Jaillissement : [[MS]], perception des pas, [[knock-up]] en sortant (un par cible). Ta clé de [[gank]].", "Jaillissement sur un ennemi déjà soulevé : pas de deuxième projection, vise un autre."],
          kw: ["Z : sous terre", "Ressors : projette en l'air"]
        },
        E: {
          deb: ["En surface : tu mords l'ennemi (plus fort si ta jauge est pleine). Sous terre : tu creuses un tunnel que tu peux réutiliser.", "Oublier de poser des tunnels : pose-en près des lignes."],
          adv: ["Morsure féroce (dégâts bruts à Fureur pleine) ou Tunnel (réseau réutilisable, destructible). Tunnels près des lignes et des [[objectif]].", "Tunnels trop loin des lignes : place-les près des buissons de ligne."],
          kw: ["E : morsure ou tunnel", "Tunnels réutilisables"]
        },
        R: {
          deb: ["Tes coups marquent l'ennemi. Ultime : tu sautes sur un ennemi marqué, sans pouvoir être touchée pendant le saut, et lui fais très mal s'il est blessé.", "Sauter sur un ennemi plein de vie : attends qu'il soit blessé."],
          adv: ["«Rush du Néant» : saut inciblable sur une cible marquée, dégâts selon les PV manquants. Finis un fuyard.", "R sur une cible pleine : peu de dégâts, attends."],
          kw: ["R : saut sur le marqué", "Finit les blessés"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> pour aller sous terre, approche, ressors sous l'ennemi pour le projeter. Puis <kbd>A</kbd>, <kbd>E</kbd>. S'il fuit blessé : <kbd>R</kbd>.",
        adv: "Z (enfouie) → jaillissement → A → E (Fureur pleine) → R pour finir."
      },
      combos: [
        { n: 'Gank', k: 'Z Z A E', deb: "Sous terre, ressors, coups, morsure.", adv: "Z → jaillissement → A → E." },
        { n: 'Finir', k: 'R', deb: "Saut sur le marqué.", adv: "R au seuil." },
        { n: 'Tunnel', k: 'Z E', deb: "Sous terre, tunnel.", adv: "Z → E tunnel." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Trois camps, puis aide le haut par en dessous."],
          ["Niveaux 4 à 6", "Pose des tunnels près des lignes."],
          ["Niveau 6", "Saut pour finir un ennemi blessé."],
          ["Après 14:00", "Tunnels près des objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 3, [[crabe]]."],
          ["6 à 14", "R pour finir, [[drake]]."],
          ["14 à 25", "Tunnels et [[pick]]."],
          ["25+", "[[Engage]] et R."]
        ]
      },
      pathing: [
        ["Si un ennemi bouge près de toi", "Tu le sens sous terre : va le chercher."],
        ["Si une ligne est avancée", "Aide-la par un tunnel."],
        ["Si tu es en retard", "Tunnels pour fuir et aider."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6, puis premier objet.",
        weak: "En fin de partie contre les tanks.",
        list: [["Niveau 3", "Premier gank"], ["Niveau 6", "Saut sur le marqué"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il est aussi fort tôt et gagne les duels. Sens ses pas sous terre et évite-le."],
          ["Kindred", "Elle vole tes camps de loin. Tunnels pour revenir vite."],
          ["Graves", "Il gagne les duels au contact. Gank plutôt que duel."],
          ["Elise", "Son cocon t'arrête en sortant de terre. Ressors quand il est utilisé."],
          ["Nidalee", "Elle te harcèle de loin. Sens ses pas sous terre et surprends-la quand son javelot est lancé."]
        ],
        easy: [
          ["MasterYi", "Tu le gênes tôt : envahis et gank ses lignes avant ses objets."],
          ["Karthus", "Il est fragile : sens ses pas et ressors sous lui."],
          ["Amumu", "Il est lent tôt : gank avant son niveau 6."],
          ["Shyvana", "Elle ne gank pas tôt : prends l'avance."],
          ["Evelynn", "Tu sens ses pas sous terre même quand elle est invisible."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton jaillissement soulève : il enchaîne son ultime."],
        ["Orianna", "Sa sphère sur toi te protège en gank."],
        ["Leona", "Elle immobilise : tu arrives par un tunnel."],
        ["Ahri", "Son charme et ton jaillissement enchaînent."]
      ],
      builds: [
        ["Pour les ganks", [3071], "Couperet noir : réduit l'armure."],
        ["Contre de gros dégâts", [3053, 6333], "Sterak et Danse de la mort."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."]
      ],
      teamfight: "Approche sous terre, ressors au milieu de leur groupe pour soulever le plus d'ennemis possible, puis frappe. Saute sur un carry blessé avec l'ultime. Les tunnels te donnent des angles imprévus.",
      mistakes: {
        deb: [
          ["Ressortir loin de l'ennemi", "Il doit être au-dessus de toi pour être projeté."],
          ["Oublier les tunnels", "Pose-les près des lignes pour revenir vite."],
          ["Ultime sur un ennemi plein", "Attends qu'il soit blessé."]
        ],
        adv: [
          ["Rester en surface blessée", "Enfouis-toi pour régénérer."],
          ["Tunnels non protégés", "Les ennemis les détruisent : pose-les hors de vue."],
          ["Défier les junglers de duel", "[[Gank]] à la place."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont se cacher.", "Sous terre, tu sens leurs pas."],
          ["Ils vont détruire tes tunnels.", "Pose-les dans des endroits peu visités."]
        ],
        adv: [
          ["Ils ont des tanks.", "Couperet noir."],
          ["Ils ont du [[CC]].", "Mercure."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps puis aide", "Ressors sous l'ennemi", "Pose des tunnels"],
          mid: ["Saut sur les blessés", "Sens leurs pas"],
          late: ["Tunnels près des objectifs", "Soulève leur groupe"],
          keys: ["Z : sous terre", "E : tunnels", "R : saut sur le marqué"]
        },
        adv: {
          early: ["Gank niveau 3", "Couperet en premier", "Crabe après le gank"],
          mid: ["R pour finir", "Tunnels près du drake"],
          late: ["Engage par tunnel", "Sterak contre burst"],
          keys: ["Jaillissement : knock-up", "Morsure à Fureur pleine", "Soin sous terre"]
        }
      }
    }
  }
};
