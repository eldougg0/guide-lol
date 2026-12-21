export default {
  id: 'Viego',
  roles: {
    jungle: {
      identity: {
        deb: "Viego est un <b>roi fantôme</b> qui <b>prend le corps</b> des ennemis qu'il tue. Quand un ennemi meurt, frappe son fantôme : tu deviens lui, avec ses sorts, et tu te soignes. Il frappe avec sa lame <kbd>A</kbd>, charge un dash qui étourdit <kbd>Z</kbd>, se cache dans la brume <kbd>E</kbd>, et achève les blessés avec son ultime <kbd>R</kbd>.",
        adv: "Combattant à [[reset]] : «Assujettissement» : possession des ennemis tués (soin %PV, leurs sorts et objets). «Cœur brisé» : téléportation courte qui exécute selon PV manquants. «Chemin tourmenté» : camouflage + vitesse. Sa [[win condition]] : entrer pour finir les combats après le premier kill, et enchaîner les possessions."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut', 'gank:top', 'drag'],
        deb: "Commence par le bleu, fais tous tes camps, prends le crabe, puis cherche un ennemi déjà blessé sur une ligne.",
        adv: "[[Full clear]] bleu vers rouge, [[crabe]], [[gank]] en brume E. Après le 6, suis les combats pour les [[reset]]."
      },
      spells: {
        P: {
          deb: ["Quand un ennemi meurt près de toi, frappe son fantôme : tu prends sa forme et ses sorts, et tu récupères de la vie.", "Ignorer le fantôme : frappe-le tout de suite pour te soigner."],
          adv: ["«Assujettissement» : possession = soin + sorts et objets de la cible.", "Possession d'un tank sans utilité : prends le carry ou garde ta forme."],
          kw: ["Prends leurs corps", "Frappe le fantôme"]
        },
        A: {
          deb: ["Un coup d'épée. Tes attaques font plus mal sur les ennemis pleins de vie, et frappent deux fois après un sort.", "Attaquer sans enchaîner : lance un sort avant chaque attaque."],
          adv: ["«Lame du roi déchu» : %PV actuels, double coup après sort, vol de vie.", "Spam de sorts sans AA : tisse une attaque entre chaque."],
          kw: ["A : coup d'épée", "Sort puis attaque"]
        },
        Z: {
          deb: ["Maintiens pour charger, puis relâche : tu fonces et le premier ennemi touché est étourdi.", "Le lâcher sans charge : la portée est courte, charge un peu."],
          adv: ["«Gueule spectrale» : charge, ruée, [[stun]] du premier touché.", "Z dans les sbires : passe par la brume."],
          kw: ["Z : charge et étourdit", "Évite les sbires"]
        },
        E: {
          deb: ["La brume entoure un mur. Dedans, tu es caché et plus rapide.", "Entrer sans brume : pose-la sur le mur proche avant le combat."],
          adv: ["«Chemin tourmenté» : camouflage, vitesse de déplacement et d'attaque.", "E en fuite seule : utilise-la pour entrer en [[gank]]."],
          kw: ["E : brume cachée", "Plus rapide dedans"]
        },
        R: {
          deb: ["Tu sautes sur un ennemi proche et tu le frappes. Plus il est blessé, plus ça fait mal.", "La lancer sur un ennemi plein : vise le plus blessé."],
          adv: ["«Cœur brisé» : téléport, [[execute]] %PV manquants, repousse ses alliés.", "R sans cible basse : garde-le pour le [[reset]]."],
          kw: ["R : achève le blessé", "Puis possède-le"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> sur un mur, <kbd>Z</kbd> pour étourdir, frappe, <kbd>A</kbd>. Quand il est bas : <kbd>R</kbd>, puis frappe son fantôme.",
        adv: "E → Z → AA → A → AA → R → possession → sorts de la cible."
      },
      combos: [
        { n: 'Gank', k: 'E Z A', deb: "Brume, dash, épée.", adv: "E → Z → AA → A." },
        { n: 'Reset', k: 'R', deb: "Achève, puis prends son corps.", adv: "R → possession → nouveau combo." },
        { n: 'Duel', k: 'A Z', deb: "Épée, dash, épée.", adv: "A → AA → Z → AA." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps, sort puis attaque."],
          ["Niveaux 4 à 6", "Aide une ligne où l'ennemi est blessé."],
          ["Niveau 6", "Achève les blessés pour prendre leur corps."],
          ["Après 14:00", "Entre après le premier kill de ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[gank]] en brume."],
          ["6 à 14", "[[Skirmish]] pour les [[reset]]."],
          ["14 à 25", "Finir les [[teamfight]]."],
          ["25+", "Possède le carry adverse."]
        ]
      },
      pathing: [
        ["Si un combat éclate près de toi", "Va-y : les morts sont tes corps."],
        ["Avant un dragon", "Brume dans la rivière, attends leur entrée."],
        ["Si tu es en retard", "Farme et entre seulement en fin de combat."]
      ],
      spikes: {
        strong: "Niveau 6 et après deux objets.",
        weak: "Niveaux 1 à 3 contre les envahisseurs.",
        list: [["Niveau 6", "Exécution et possession"], ["Premier objet", "Vol de vie", 3153], ["Deux objets", "Vitesse d'attaque", 6672], ["Trois objets", "Armure brisée", 3071]]
      },
      matchups: {
        hard: [
          ["Rammus", "Il te provoque et renvoie tes coups. Évite le duel quand il roule."],
          ["Poppy", "Son mur bloque ton dash. Contourne-la."],
          ["Kindred", "Son ultime t'empêche d'achever. Attends sa fin."],
          ["Jax", "Il esquive tes coups. Attends la fin de sa contre-attaque."],
          ["Warwick", "Il te bat tôt. Ne duel pas avant le niveau 6."]
        ],
        easy: [
          ["Karthus", "Il est fragile : envahis et achève."],
          ["Shyvana", "Elle est faible en duel tôt : envahis."],
          ["Ivern", "Il ne se défend pas : prends ses camps."],
          ["Nunu", "Peu de dégâts : attaque-le en jungle."],
          ["Amumu", "Il est lent tôt : envahis."]
        ]
      },
      synergy: [
        ["Leona", "Elle immobilise : tu achèves."],
        ["Nautilus", "Son crochet t'offre la cible."],
        ["Orianna", "Son ultime groupe les cibles."],
        ["Ahri", "Son charme te donne un kill."]
      ],
      builds: [
        ["Pour le duel", [3153], "Lame du roi déchu : soin et dégâts %PV."],
        ["Contre des tanks", [6672], "Tueur de krakens."],
        ["Pour briser l'armure", [3071], "Couperet noir."],
        ["Contre du burst", [3026], "Ange gardien pour survivre aux plongées."]
      ],
      teamfight: "N'entre pas en premier. Attends le premier kill, achève avec l'ultime, prends le corps et continue avec ses sorts.",
      mistakes: {
        deb: [
          ["Entrer en premier", "Tu meurs sans corps à prendre : attends le premier kill."],
          ["Oublier le fantôme", "Tu perds le soin : frappe-le aussitôt."],
          ["Ultime sur un ennemi plein", "Pas d'exécution : vise le plus blessé."]
        ],
        adv: [
          ["Possession inutile", "Sorts faibles : garde ta forme si le corps n'aide pas."],
          ["Z dans les sbires", "Pas de stun : passe par la brume ou un autre angle."],
          ["Spam de sorts", "Dégâts perdus : tisse une attaque entre chaque."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'étourdir en entrant.", "Attends qu'ils utilisent leurs contrôles avant d'entrer."],
          ["Ils vont envahir ta jungle tôt.", "Reste près de tes lignes et appelle à l'aide."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Sandales de Mercure et entrée tardive."],
          ["Ils ont des tanks.", "Tueur de krakens et possession du carry."]
        ]
      },
      compact: {
        deb: {
          early: ["Sort puis attaque", "Gank une ligne blessée", "Brume avant d'entrer"],
          mid: ["Achève puis possède", "Combats pour les corps"],
          late: ["Entre après un kill", "Prends le carry"],
          keys: ["Passif : prends leurs corps", "Z : charge et étourdit", "R : achève le blessé"]
        },
        adv: {
          early: ["Full clear bleu", "Gank en brume", "AA entre les sorts"],
          mid: ["Skirmish pour reset", "Lame du roi en premier"],
          late: ["Cleanup de combat", "Possède le carry"],
          keys: ["Possession = soin", "R garde pour reset", "E camoufle"]
        }
      }
    }
  }
};
