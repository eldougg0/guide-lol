export default {
  id: 'MonkeyKing',
  roles: {
    top: {
      identity: {
        deb: "Wukong est un <b>combattant</b> malin. Il peut devenir <b>invisible</b> en laissant un clone derrière lui <kbd>Z</kbd>, foncer sur un ennemi <kbd>E</kbd> et frapper fort <kbd>A</kbd>. Son ultime <kbd>R</kbd> fait tournoyer son bâton et <b>projette en l'air</b> les ennemis autour de lui.",
        adv: "[[Bruiser]] d'[[all-in]] : «Peau de pierre» donne armure et régénération en combat, «Écrasement» réduit l'armure, «Nimbus» est un ruée ciblé. «Guerrier espiègle» : invisibilité courte + clone pour esquiver ou feinter. «Cyclone» : double [[knock-up]] de zone. Sa [[win condition]] : gagner la ligne en [[trade]] court, puis [[engage]] R dans les [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["En combat contre un champion, tu gagnes de l'armure et tu récupères des PV. Plus le combat dure, plus tu es solide.", "Fuir dès le début de l'échange : tu n'en profites pas, reste quelques secondes."],
          adv: ["«Peau de pierre» : armure et régénération cumulables en combat. Favorise les [[trade]] un peu longs contre les combattants physiques.", "Ignorer les cumuls : [[trade]] un peu plus long contre les combattants physiques."],
          kw: ["Combat : plus solide", "Armure et régénération"]
        },
        A: {
          deb: ["Ta prochaine attaque porte plus loin, fait plus mal et réduit l'armure de l'ennemi. Utilise-la juste après ta ruée.", "La lancer sur un sbire alors que le champion est là."],
          adv: ["«Écrasement» : auto renforcée à portée accrue, réduction d'armure. Relance l'attaque juste après E.", "A avant E : tu perds la portée bonus."],
          kw: ["A : coup renforcé", "Réduit l'armure"]
        },
        Z: {
          deb: ["Tu deviens invisible un court instant et tu fonces dans une direction ; un clone reste à ta place. Sers-t'en pour <b>esquiver</b> un gros sort ou t'enfuir.", "L'utiliser pour attaquer : tu n'as plus rien pour fuir."],
          adv: ["«Guerrier espiègle» : ruée + invisibilité, clone qui attaque. Esquive les [[skillshot]] et les ciblés au bon moment ; feinte en fuite.", "Z gâché en [[trade]] : plus d'échappatoire."],
          kw: ["Z : invisible et clone", "Esquive les gros sorts"]
        },
        E: {
          deb: ["Tu fonces sur un ennemi ciblé, et des images frappent ceux qui sont autour. C'est ton entrée dans l'échange.", "Foncer sous la tour ennemie : elle te tape, attends qu'il en sorte."],
          adv: ["«Nimbus» : ruée ciblé, touche plusieurs cibles autour. Peut viser un sbire pour approcher.", "E sans A prêt : ton [[trade]] est faible, attends sa recharge."],
          kw: ["E : fonce sur un ennemi", "Puis coup renforcé"]
        },
        R: {
          deb: ["Tu fais tournoyer ton bâton : les ennemis autour sont <b>projetés en l'air</b>. Tu peux le relancer une deuxième fois pour les projeter encore.", "Le lancer loin des ennemis : fonce d'abord au milieu avec E."],
          adv: ["«Cyclone» : double [[knock-up]] de zone + [[MS]]. E → R sur une [[backline]] groupée, ou R → Flash en [[teamfight]].", "R sur un seul ennemi en ligne sans kill sûr : garde-le pour les combats."],
          kw: ["R : projette en l'air", "Relance une fois"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour foncer, puis <kbd>A</kbd> et attaques. Si l'ennemi lance un gros sort, <kbd>Z</kbd> pour l'esquiver. Dans un combat groupé, <kbd>E</kbd> sur un ennemi au milieu, puis <kbd>R</kbd>.",
        adv: "E → A (relance d'attaque) → autos → Z pour sortir. [[Teamfight]] : E → R → R, ou Flash dans R."
      },
      combos: [
        { n: 'Échange', k: 'E A AA', deb: "Fonce, coup renforcé, attaque.", adv: "E → A → auto." },
        { n: 'Feinte', k: 'Z', deb: "Invisible pour esquiver.", adv: "Z sur le sort adverse." },
        { n: 'Engagement', k: 'E R R', deb: "Fonce, puis deux tours de bâton.", adv: "E → R → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fonce, coup renforcé, et recule."],
          ["Niveaux 4 à 6", "Garde Z pour esquiver son gros sort."],
          ["Niveau 6", "Ultime pour finir un échange gagnant."],
          ["Après 14:00", "Rejoins les combats, ultime au milieu."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] court E → A."],
          ["6 à 14", "Kill en solo avec R, puis [[roam]]."],
          ["14 à 25", "Téléportation et [[engage]]."],
          ["25+", "R dans la [[backline]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Fonce quand il prend un sbire."],
        ["Contre un adversaire plus fort", "Laisse la vague près de ta tour."],
        ["Avant de te téléporter", "Pousse la vague."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, puis à deux objets.",
        weak: "En fin de partie contre les tanks.",
        list: [["Niveau 2", "Fonce et frappe"], ["Niveau 6", "Projection de zone"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["Jax", "Sa contre-attaque esquive tes coups et t'étourdit. Fonce seulement quand elle est utilisée, et sors avec l'invisibilité."],
          ["Fiora", "Sa parade bloque ton ultime et elle gagne les échanges longs. Fonce juste après sa parade, puis recule."],
          ["Teemo", "Il te harcèle de loin et t'aveugle. Fonce sur un sbire proche de lui pour le rattraper."],
          ["Malphite", "Son armure réduit tes coups et son ultime te punit. Pousse la vague et rejoins les combats."],
          ["Vayne", "Elle te tient à distance et te repousse contre un mur. Joue près de ta tour et attends ton jungler."]
        ],
        easy: [
          ["Garen", "Son ultime se voit venir : l'invisibilité l'esquive, et tes échanges courts le battent tôt."],
          ["Sion", "Il est lent et sa charge se voit : fonce, frappe et repars avant son coup chargé."],
          ["Gangplank", "Il est fragile au début : fonce sur lui avant ses barils."],
          ["Kayle", "Elle est très faible avant le niveau 6 : écrase-la tôt."],
          ["Nasus", "Il a peu de cumuls au début : échanges courts pour l'empêcher de farmer."]
        ]
      },
      synergy: [
        ["Orianna", "Son ultime regroupe les ennemis autour de toi."],
        ["Yasuo", "Ton ultime projette en l'air : il enchaîne avec le sien."],
        ["MissFortune", "Ta double projection retient les ennemis dans son cône."],
        ["Lulu", "Son ultime te donne des PV au milieu."]
      ],
      builds: [
        ["Pour les duels", [3071], "Couperet noir : ton coup renforcé et tes attaques réduisent encore plus l'armure."],
        ["Contre de gros dégâts", [3053, 6333], "Sterak et Danse de la mort : tu restes au milieu."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Attends sur le côté que les ennemis se groupent. Fonce sur l'un d'eux au milieu, ultime deux fois, puis attaque leur carry. Garde l'invisibilité pour sortir ou esquiver leur sort clé.",
      mistakes: {
        deb: [
          ["Invisibilité gâchée pour attaquer", "Garde-la pour esquiver leur gros sort ou fuir."],
          ["Coup renforcé avant de foncer", "Fonce d'abord : il porte plus loin après."],
          ["Ultime loin des ennemis", "Fonce au milieu d'abord."]
        ],
        adv: [
          ["[[Trade]] long contre les duellistes", "E → A et recule."],
          ["R en ligne sans kill", "Garde-le pour le [[teamfight]]."],
          ["Oublier le Téléportation", "Ton R gagne les combats de [[dragon]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont lancer un gros sort sur toi.", "Invisibilité au moment où il part : le sort touche ton clone."],
          ["Ils jouent groupés en combat.", "Fonce sur l'un d'eux au milieu, puis ultime deux fois."]
        ],
        adv: [
          ["Ils ont des duellistes en ligne.", "[[Trade]] court E → A, puis recule avant leur riposte."],
          ["Ils ont des tanks.", "Couperet noir dès le premier objet pour réduire leur armure."]
        ]
      },
      compact: {
        deb: {
          early: ["Fonce puis frappe", "Recule après l'échange", "Garde Z pour esquiver"],
          mid: ["Ultime pour finir", "Pousse avant de partir"],
          late: ["Ultime au milieu", "Deux tours de bâton"],
          keys: ["E : fonce sur l'ennemi", "Z : invisible et clone", "R : projette en l'air"]
        },
        adv: {
          early: ["Trade court E puis A", "Couperet en premier", "Z sur leur skillshot"],
          mid: ["Solo kill avec R", "TP sur le dragon"],
          late: ["R dans la backline", "Flash dans R"],
          keys: ["A : auto reset", "Sterak contre burst", "Coques contre AD"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Wukong <b>surprend</b> les lignes : il arrive invisible, fonce sur l'ennemi et le <b>projette en l'air</b> avec son ultime. Il est très fort tôt et dans les combats groupés.",
        adv: "Jungler de [[gank]] et d'[[engage]] : «Guerrier espiègle» approche invisible, «Nimbus» colle la cible, «Cyclone» la [[knock-up]] deux fois. Fort en début de partie et en [[teamfight]]. Sa [[win condition]] : [[gank]] après le niveau 3, puis [[engage]] R sur les [[objectif]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:top', 'wolf', 'blue', 'gromp', 'gank:mid', 'scut', 'drag'],
        deb: "Fais trois camps, puis va aider le haut ou le milieu. Approche en restant invisible avec <kbd>Z</kbd>, fonce sur l'ennemi avec <kbd>E</kbd>, puis frappe.",
        adv: "[[Gank]] après trois camps (niveau 3 : E A Z), puis [[full clear]] de l'autre côté. Prépare le [[dragon]] avec un [[gank]] bas au niveau 6."
      },
      spells: {
        P: {
          deb: ["En combat, contre un champion ou un monstre, tu gagnes de l'armure et tu récupères des PV.", "Changer de camp au milieu du combat : tu perds tes cumuls, finis le camp."],
          adv: ["«Peau de pierre» : armure et régénération en combat, aussi contre les monstres ; bon [[sustain]] en jungle.", "Rentrer à la base trop souvent : ta régénération suffit, enchaîne les camps."],
          kw: ["Combat : plus solide", "Soin contre les monstres"]
        },
        A: {
          deb: ["Coup renforcé qui réduit l'armure. Utilise-le sur les gros monstres pour aller plus vite.", "Le lancer sur un petit monstre : vise le gros pour aller plus vite."],
          adv: ["«Écrasement» : réduction d'armure, utile sur les camps et le [[dragon]].", "A sur le petit monstre : le gros garde son armure."],
          kw: ["A : coup renforcé", "Sur le gros monstre"]
        },
        Z: {
          deb: ["Invisible : approche une ligne sans être vu, ou fuis.", "L'utiliser au milieu d'un camp : plus d'approche invisible pour le gank."],
          adv: ["«Guerrier espiègle» : approche invisible en [[gank]], clone qui distrait.", "Z gâché en jungle : garde-le pour approcher la ligne."],
          kw: ["Z : approche invisible", "Ou fuis"]
        },
        E: {
          deb: ["Tu fonces sur un ennemi ou un monstre. Les images frappent aussi ceux autour : bien pour les camps groupés.", "Foncer de trop loin sur un ennemi : il te voit venir."],
          adv: ["«Nimbus» : ruée ciblé et dégâts de zone ; ton [[clear]] principal.", "E en [[gank]] trop tôt : approche invisible avant."],
          kw: ["E : fonce sur la cible", "Frappe aussi autour"]
        },
        R: {
          deb: ["Tu projettes les ennemis autour en l'air deux fois. Parfait pour qu'ils ne s'enfuient pas.", "Le lancer avant d'être au contact : fonce d'abord."],
          adv: ["«Cyclone» : double [[knock-up]]. Garde-le pour [[gank]] sous la tour ou [[engage]] un [[objectif]].", "R sans tes alliés à côté : attends qu'ils puissent frapper."],
          kw: ["R : projette en l'air", "Deux fois"]
        }
      },
      links: {
        deb: "Approche invisible avec <kbd>Z</kbd>, fonce avec <kbd>E</kbd>, coup renforcé <kbd>A</kbd>. Ton ultime <kbd>R</kbd> les empêche de fuir.",
        adv: "Z → E → A → R. En [[teamfight]] : E → R → R sur le groupe."
      },
      combos: [
        { n: 'Gank', k: 'Z E A', deb: "Invisible, fonce, frappe.", adv: "Z → E → A." },
        { n: 'Kill', k: 'E A R', deb: "Fonce, frappe, ultime.", adv: "E → A → R → R." },
        { n: 'Engagement', k: 'FL R', deb: "Saut, puis ultime.", adv: "Flash → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Trois camps, puis aide une ligne."],
          ["Niveaux 4 à 6", "Aide les lignes où l'ennemi a avancé."],
          ["Niveau 6", "Ultime pour finir un ennemi."],
          ["Après 14:00", "Ultime au milieu des ennemis aux objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 3, [[scuttle]]."],
          ["6 à 14", "[[Dragon]] et [[gank]] avec R."],
          ["14 à 25", "[[Engage]] sur les [[objectif]]."],
          ["25+", "R sur la [[backline]]."]
        ]
      },
      pathing: [
        ["Si une ligne a avancé", "Va l'aider après trois camps."],
        ["Si leur jungler est loin", "Prends le crabe et le dragon."],
        ["Si tu es en retard", "Fais tes camps et rattrape avec tes objets."]
      ],
      spikes: {
        strong: "Niveau 3, puis niveau 6 et deux objets.",
        weak: "En fin de partie contre les tanks.",
        list: [["Niveau 3", "Premier gank"], ["Niveau 6", "Projection de zone"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il est plus fort que toi au début et envahit tes camps. Joue près de tes lignes et garde l'invisibilité pour fuir."],
          ["Elise", "Elle gank tôt avec son cocon qui étourdit. Couvre tes lignes au lieu de la défier."],
          ["Kindred", "Elle gagne les duels et vole tes camps avec ses marques. Joue du côté de ses marques avec ton équipe."],
          ["Graves", "Il fait très mal au contact et te repousse. Ne le défie pas seul : aide une ligne à la place."],
          ["Nidalee", "Elle vole tes camps et te harcèle de loin. Mets des balises dans ta jungle et gank pendant qu'elle envahit."]
        ],
        easy: [
          ["Amumu", "Il est lent à faire ses camps : gank tôt et prends le crabe."],
          ["MasterYi", "Il a besoin de temps : envahis-le et gank ses lignes avant ses objets."],
          ["Karthus", "Il est fragile : si tu le trouves seul, fonce et ultime."],
          ["Shyvana", "Elle ne gank pas tôt : prends l'avance sur les lignes."],
          ["Sejuani", "Elle est lente au début : gank avant son niveau 6."]
        ]
      },
      synergy: [
        ["Yasuo", "Il enchaîne son ultime sur tes projections en l'air."],
        ["Orianna", "Son ultime regroupe les ennemis autour de toi avant ton ultime."],
        ["MissFortune", "Ton ultime retient les ennemis dans son cône de balles."],
        ["Malphite", "Vos deux ultimes de zone se suivent et gardent les ennemis en l'air."]
      ],
      builds: [
        ["Pour les ganks tôt", [3071], "Couperet noir : tes coups réduisent l'armure de la cible."],
        ["Contre de gros dégâts", [3053, 6333], "Sterak et Danse de la mort : tu restes au milieu après ton ultime."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure : tu sors plus vite des immobilisations."]
      ],
      teamfight: "Attends que les ennemis se groupent autour d'un objectif. Fonce sur l'un d'eux au milieu, ultime deux fois, puis attaque leur carry. Garde l'invisibilité pour sortir.",
      mistakes: {
        deb: [
          ["Aider une ligne avant le niveau 3", "Tu n'as pas tous tes sorts : fais trois camps d'abord."],
          ["Foncer de trop loin", "Approche invisible d'abord, puis fonce."],
          ["Ultime seul sans ton équipe", "Personne ne frappe derrière : attends tes alliés."]
        ],
        adv: [
          ["Ignorer le [[crabe]]", "Prends-le après ton premier [[gank]]."],
          ["Défier les junglers de duel", "[[Gank]] une ligne à la place : ton ultime y vaut plus."],
          ["R gâché en [[gank]] facile", "Garde-le si la ligne peut tuer sans lui."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Balises à l'entrée et va aider une ligne de l'autre côté."],
          ["Ils jouent groupés.", "Ultime au milieu du groupe."]
        ],
        adv: [
          ["Ils ont un jungler de duel.", "[[Gank]] au lieu de le défier."],
          ["Ils ont des tanks.", "Couperet noir dès le premier objet."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps puis aide", "Approche invisible", "Fonce puis frappe"],
          mid: ["Ultime pour finir", "Crabe et dragon"],
          late: ["Ultime au milieu", "Avec ton équipe"],
          keys: ["Z : approche invisible", "E : fonce sur la cible", "R : projette en l'air"]
        },
        adv: {
          early: ["Gank niveau 3", "Scuttle à 3:30", "Z puis E puis A"],
          mid: ["Dragon et gank R", "Couperet en premier"],
          late: ["R sur la backline", "Flash dans R"],
          keys: ["A : shred d'armure", "Sterak contre burst", "Mercure contre CC"]
        }
      }
    }
  }
};
