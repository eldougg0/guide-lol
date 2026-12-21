export default {
  id: 'Yasuo',
  roles: {
    mid: {
      identity: {
        deb: "Yasuo est un <b>épéiste du vent</b>, rapide et difficile à jouer. Il donne des coups d'estoc <kbd>A</kbd> : au troisième, il lance une <b>tornade</b> qui projette en l'air. Il <b>traverse</b> les ennemis et les sbires <kbd>E</kbd>, pose un <b>mur de vent</b> qui bloque les tirs <kbd>Z</kbd>, et son ultime <kbd>R</kbd> saute sur les ennemis projetés en l'air.",
        adv: "Combattant à critique doublé : «Voie du vagabond» donne un bouclier en marchant. «Cercle tranchant» : ruées en chaîne via les sbires. «Mur de vent» annule [[poke]] et ultimes à projectile. «Dernier soupir» demande une projection (la sienne ou celle d'un allié). Sa [[win condition]] : gagner la ligne au bouclier et à la tornade, puis ultime sur plusieurs en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tu fais deux fois plus de coups critiques. En marchant, tu charges un bouclier qui bloque un coup.", "Échanger sans bouclier : attends que la barre sous ta vie soit pleine."],
          adv: ["«Voie du vagabond» : critique doublé, bouclier de mouvement.", "Échange bouclier vide : recharge en marchant."],
          kw: ["Bouclier en marchant", "Échange bouclier plein"]
        },
        A: {
          deb: ["Un coup d'estoc. Touche deux fois, et le troisième est une tornade qui projette en l'air.", "Gâcher la tornade sur les sbires : garde-la pour le champion."],
          adv: ["«Tempête d'acier» : 2 cumuls = tornade, E+A = coup circulaire.", "Tornade sur la vague : garde-la pour l'échange."],
          kw: ["A : tornade au troisième", "Garde-la pour lui"]
        },
        Z: {
          deb: ["Un mur qui bloque tous les tirs pendant quelques secondes : flèches, boules, ultimes de loin.", "Le poser pour rien : garde-le contre leur sort le plus dangereux."],
          adv: ["«Mur de vent» : bloque tous les projectiles 4 s.", "Z sur un [[poke]] mineur : garde-le pour un ultime."],
          kw: ["Z : mur qui bloque", "Contre leur gros sort"]
        },
        E: {
          deb: ["Tu traverses un ennemi ou un sbire. Tu peux enchaîner sur plusieurs sbires pour avancer ou fuir.", "Foncer sous leur tour par les sbires : regarde où tu atterris."],
          adv: ["«Cercle tranchant» : ruée ciblée, une fois par cible, dégâts qui montent.", "E sous la tour : calcule ton arrivée."],
          kw: ["E : traverse les sbires", "Regarde où tu atterris"]
        },
        R: {
          deb: ["Tu sautes sur un ennemi projeté en l'air et tu le gardes en l'air. Utilise ta tornade d'abord.", "Attendre trop : lance-le pendant qu'il est en l'air."],
          adv: ["«Dernier soupir» : knock-up requis, tous les projetés de la zone.", "R tard : il retombe, lance-le vite."],
          kw: ["R : sur ceux en l'air", "Tornade d'abord"]
        }
      },
      links: {
        deb: "Charge <kbd>A</kbd> deux fois sur les sbires, puis tornade sur l'ennemi. Approche avec <kbd>E</kbd> par les sbires, et <kbd>R</kbd> s'il est en l'air.",
        adv: "E → A (coup circulaire) ; tornade → E → R. Z contre le gros sort."
      },
      combos: [
        { n: 'Tornade', k: 'A A A', deb: "Deux coups, puis tornade.", adv: "A ×2 puis tornade." },
        { n: 'Combo', k: 'A E R', deb: "Tornade, traverse, ultime.", adv: "Tornade → E → R." },
        { n: 'Coup circulaire', k: 'E A', deb: "Traverse puis coup.", adv: "E + A : zone." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme et garde ton bouclier plein."],
          ["Niveaux 4 à 6", "Tornade sur l'ennemi quand il farme."],
          ["Niveau 6", "Tornade puis ultime."],
          ["Après 14:00", "Ultime quand ton équipe projette."]
        ],
        adv: [
          ["0 à 6", "Échanges au bouclier."],
          ["6 à 14", "[[Roam]] par les sbires."],
          ["14 à 25", "Z anti-[[poke]], R en [[teamfight]]."],
          ["25+", "R multiple."]
        ]
      },
      waves: [
        ["Pour échanger", "Garde des sbires pour traverser."],
        ["Contre un harceleur", "Vague près de ta tour."],
        ["Avant un roam", "Pousse et passe par les sbires."]
      ],
      spikes: {
        strong: "Après deux objets.",
        weak: "Contre le contrôle et la mêlée solide.",
        list: [["Niveau 6", "Ultime"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Recharges", 6675]]
      },
      matchups: {
        hard: [
          ["Annie", "Son étourdissement te coupe. Mur sur son ultime."],
          ["Malzahar", "Son ultime te tient. Évite de l'avoir sur toi."],
          ["Galio", "Il résiste à la magie et te provoque. Ne traverse pas vers lui quand son Z est prêt."],
          ["Vex", "Elle punit tes ruées. Ne traverse pas près d'elle."],
          ["Lissandra", "Elle te gèle. Attends son ultime."]
        ],
        easy: [
          ["Xerath", "Ses tirs : bloque au mur, puis fonce."],
          ["Lux", "Ses sorts : bloque et fonce."],
          ["Ziggs", "Ses bombes : bloque et fonce."],
          ["Velkoz", "Ses rayons : mur et fonce."],
          ["Syndra", "Ses sphères : bloque au mur."]
        ]
      },
      synergy: [
        ["Malphite", "Son ultime projette : ton ultime."],
        ["Diana", "Elle attire : tornade et ultime."],
        ["Gragas", "Son tonneau projette."],
        ["Alistar", "Il projette."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les recharges", [6675], "Tremblelame navori."],
        ["Contre du burst", [3053, 3026], "Gage de Sterak ou Ange gardien."]
      ],
      teamfight: "Garde ton mur pour leur gros sort de loin. Attends que ton équipe projette, ou tornade sur leur groupe, puis ultime sur le plus de monde possible.",
      mistakes: {
        deb: [
          ["Échange sans bouclier", "Tu prends tout : marche pour le recharger."],
          ["Traverser sous leur tour", "La tour te tue : regarde ton arrivée."],
          ["Mur pour rien", "Leur ultime passe : garde-le."]
        ],
        adv: [
          ["Tornade sur la vague", "Plus d'échange : garde-la."],
          ["R trop tard", "Il retombe : lance pendant la projection."],
          ["E hors de portée des sbires", "Coincé : garde un chemin de sbires."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'étourdir.", "Approche quand leur contrôle est parti."],
          ["Ils vont te harceler de loin.", "Mur sur leur tir et fonce par les sbires."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Sandales et entrée après leurs sorts."],
          ["Ils ont du [[burst]].", "Ils te tuent vite : Ange gardien et entre bouclier plein."]
        ]
      },
      compact: {
        deb: {
          early: ["Bouclier plein", "Tornade sur lui", "Garde le mur"],
          mid: ["Tornade puis ultime", "Passe par les sbires"],
          late: ["Mur contre leur sort", "Ultime sur plusieurs"],
          keys: ["A : tornade au troisième", "Z : mur qui bloque", "R : sur ceux en l'air"]
        },
        adv: {
          early: ["Échanges au bouclier", "E + A circulaire", "Garde les sbires"],
          mid: ["Roam par les sbires", "Yun Tal en premier"],
          late: ["Z anti-poke", "R multiple"],
          keys: ["Critique doublé", "Knock-up requis", "Une ruée par cible"]
        }
      }
    },
    top: {
      identity: {
        deb: "Yasuo en haut affronte des <b>combattants au contact</b>. Il compte sur son <b>bouclier de marche</b> et sa <b>tornade</b> <kbd>A</kbd> pour gagner les échanges, et sur ses traversées de sbires <kbd>E</kbd> pour entrer et sortir.",
        adv: "Yasuo top : ligne longue, moins de [[poke]] à bloquer, plus de duels au contact. Le bouclier absorbe le premier coup des combattants. Sa [[win condition]] : [[split push]] avec la tornade, puis rejoindre pour l'ultime quand un allié projette."
      },
      spells: {
        P: {
          deb: ["Ton bouclier bloque le premier gros coup d'un combattant. Laisse-le se recharger avant de retourner au contact.", "Rester au contact bouclier vide : recule et marche pour le recharger."],
          adv: ["«Voie du vagabond» : absorbe l'ouverture des combattants.", "Duel sans bouclier : recule d'abord."],
          kw: ["Bouclier contre son ouverture", "Recharge en reculant"]
        },
        A: {
          deb: ["Charge la tornade sur les sbires, puis projette l'ennemi quand il avance.", "Tornade lancée de loin : il la voit venir, lance-la de près."],
          adv: ["«Tempête d'acier» : tornade en riposte à son engage.", "Tornade à longue distance : esquivée."],
          kw: ["A : tornade en riposte", "Lance-la de près"]
        },
        Z: {
          deb: ["Le mur bloque surtout le jungler qui tire, ou les sorts lancés des autres lignes.", "Le gaspiller sur un combattant au contact : il ne bloque que les tirs."],
          adv: ["«Mur de vent» : utile contre les tops à distance.", "Z contre un mêlée : inutile."],
          kw: ["Z : bloque les tirs", "Pas contre la mêlée"]
        },
        E: {
          deb: ["Traverse les sbires pour échapper au combattant, puis reviens par un autre sbire.", "Traverser vers lui sans plan : garde des sbires pour repartir."],
          adv: ["«Cercle tranchant» : entrée et sortie par la vague.", "E sans sortie : garde des sbires derrière."],
          kw: ["E : entre et sors", "Garde une sortie"]
        },
        R: {
          deb: ["Ultime sur l'adversaire après ta tornade, ou sur leur groupe en combat quand un allié projette.", "Le lancer en ligne sans tornade : il faut qu'il soit en l'air."],
          adv: ["«Dernier soupir» : utilise les knock-up alliés en [[teamfight]].", "R en duel sans plan : garde-le pour le groupe."],
          kw: ["R : après projection", "Avec ton équipe"]
        }
      },
      links: {
        deb: "Charge la tornade sur les sbires, attends qu'il avance, tornade, <kbd>E</kbd> sur lui, frappe, <kbd>E</kbd> sur un sbire pour sortir.",
        adv: "Tornade en riposte → E → AA → E sortie. [[Split push]]."
      },
      combos: [
        { n: 'Riposte', k: 'A E', deb: "Tornade, traverse.", adv: "Tornade → E → AA." },
        { n: 'Sortie', k: 'E', deb: "Traverse un sbire derrière.", adv: "E vers la vague alliée." },
        { n: 'Combat', k: 'R', deb: "Ultime après la projection.", adv: "R sur knock-up allié." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme, garde ton bouclier plein."],
          ["Niveaux 4 à 6", "Tornade quand il avance."],
          ["Niveau 6", "Tornade et ultime."],
          ["Après 14:00", "Pousse sur le côté, rejoins pour l'ultime."]
        ],
        adv: [
          ["0 à 6", "Riposte au bouclier."],
          ["6 à 14", "[[Split push]]."],
          ["14 à 25", "TP pour les combats."],
          ["25+", "R sur knock-up allié."]
        ]
      },
      waves: [
        ["Contre un combattant", "Vague au milieu, sbires pour sortir."],
        ["Pour pousser", "Tornade sur la vague."],
        ["Contre un jungler qui rôde", "Garde des sbires pour fuir."]
      ],
      spikes: {
        strong: "Deux objets.",
        weak: "Contre les combattants solides tôt.",
        list: [["Niveau 6", "Ultime"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Recharges", 6675]]
      },
      matchups: {
        hard: [
          ["Renekton", "Il gagne au contact. Farme et attends."],
          ["Pantheon", "Il te harcèle tôt. Évite les échanges."],
          ["Malphite", "Son armure bloque tes coups. Pousse la vague."],
          ["Poppy", "Son mur bloque tes ruées. Ne traverse pas près d'elle."],
          ["Garen", "Il te coupe. Échange au bouclier plein."]
        ],
        easy: [
          ["Teemo", "Ses fléchettes : mur et fonce."],
          ["Kennen", "Ses shurikens : mur."],
          ["Quinn", "Ses flèches : mur et fonce."],
          ["Gnar", "Ses boomerangs : mur."],
          ["Vayne", "Elle est fragile : tornade."]
        ]
      },
      synergy: [
        ["Gragas", "Son tonneau projette."],
        ["Diana", "Elle attire : ultime."],
        ["Alistar", "Il projette."],
        ["Malphite", "Son ultime : ton ultime."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les recharges", [6675], "Tremblelame navori."],
        ["Contre des combattants", [3053], "Gage de Sterak."]
      ],
      teamfight: "Arrive par le côté. Attends une projection de ton équipe ou tornade sur leur groupe, puis ultime.",
      mistakes: {
        deb: [
          ["Duel bouclier vide", "Il te bat : recule et recharge."],
          ["Tornade lancée de loin", "Il l'esquive : lance-la de près."],
          ["Traverser sans sortie", "Coincé : garde des sbires derrière."]
        ],
        adv: [
          ["Mur contre la mêlée", "Gaspillé : garde-le pour les tirs."],
          ["R en duel sans plan", "Plus rien pour le groupe : garde-le."],
          ["Rester sur la ligne tard", "Combats ratés : TP pour rejoindre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te frapper fort au contact.", "Bouclier plein et sortie par les sbires."],
          ["Ils vont te ganker.", "Garde des sbires pour traverser et fuir."]
        ],
        adv: [
          ["Ils ont beaucoup d'armure.", "Pousse sur le côté au lieu du duel."],
          ["Ils ont du [[CC]].", "Ils te bloquent : Sandales et entre après leurs sorts."]
        ]
      },
      compact: {
        deb: {
          early: ["Bouclier plein", "Tornade de près", "Sbires pour sortir"],
          mid: ["Tornade et ultime", "Pousse sur le côté"],
          late: ["Arrive par le côté", "Ultime après projection"],
          keys: ["A : tornade en riposte", "E : entre et sors", "R : après projection"]
        },
        adv: {
          early: ["Riposte au bouclier", "Vague au milieu", "Sortie par sbires"],
          mid: ["Split push", "Yun Tal en premier"],
          late: ["TP pour les combats", "R sur knock-up allié"],
          keys: ["Bouclier absorbe", "Z contre les tirs", "Garde une sortie"]
        }
      }
    },
    adc: {
      identity: {
        deb: "Yasuo en bas joue comme un <b>tireur au contact</b>, avec un support qui <b>projette</b> les ennemis. Son <b>mur de vent</b> <kbd>Z</kbd> bloque les tirs de leur tireur, et son ultime <kbd>R</kbd> saute sur ceux que son support projette.",
        adv: "Yasuo bot : duo avec un support à knock-up (Alistar, Rell, Rakan…). Le mur annule [[poke]] et ultimes de tireurs. Risqué contre le [[poke]] et le contrôle. Sa [[win condition]] : engages à deux avec le knock-up du support, critique en fin de partie."
      },
      spells: {
        P: {
          deb: ["Ton bouclier bloque le premier tir de leur tireur. Avance quand il est plein.", "Avancer bouclier vide : leur tireur te touche, attends qu'il se recharge."],
          adv: ["«Voie du vagabond» : bouclier contre l'AA du tireur.", "Engage bouclier vide : recharge d'abord."],
          kw: ["Bouclier contre le tireur", "Avance bouclier plein"]
        },
        A: {
          deb: ["Coups sur les sbires pour farmer. Garde la tornade pour aider l'engage de ton support.", "Tornade sur les sbires : tu perds ton engage."],
          adv: ["«Tempête d'acier» : [[farm]] et tornade d'appoint.", "Tornade gâchée : garde-la pour l'engage."],
          kw: ["A : farme les sbires", "Tornade pour l'engage"]
        },
        Z: {
          deb: ["Le mur bloque les tirs du tireur ennemi et les sorts de leur support.", "Le poser trop tôt : pose-le quand ils tirent."],
          adv: ["«Mur de vent» : annule l'ultime du tireur.", "Z mal placé : entre toi et leur tireur."],
          kw: ["Z : bloque leurs tirs", "Quand ils tirent"]
        },
        E: {
          deb: ["Traverse les sbires pour arriver sur leur tireur après l'engage de ton support.", "Avancer seul : attends ton support."],
          adv: ["«Cercle tranchant» : suit l'[[engage]] du support.", "E en solo : attends l'[[engage]]."],
          kw: ["E : suis ton support", "Attends l'engage"]
        },
        R: {
          deb: ["Quand ton support projette leur duo, saute dessus.", "Attendre trop : saute dès qu'ils sont en l'air."],
          adv: ["«Dernier soupir» : sur le knock-up du support.", "R tardif : ils retombent."],
          kw: ["R : sur la projection", "Dès qu'ils montent"]
        }
      },
      links: {
        deb: "Ton support projette, tu fais <kbd>E</kbd> par les sbires, <kbd>R</kbd>, puis tornade et coups. <kbd>Z</kbd> contre leurs tirs.",
        adv: "Knock-up support → E → R → AA → tornade."
      },
      combos: [
        { n: 'Engage', k: 'E R', deb: "Traverse, ultime.", adv: "Knock-up → E → R." },
        { n: 'Défense', k: 'Z', deb: "Mur contre leurs tirs.", adv: "Z sur l'ultime du tireur." },
        { n: 'Farm', k: 'A', deb: "Coups sur les sbires.", adv: "A sur la vague." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme, bouclier plein."],
          ["Niveaux 4 à 6", "Suis l'engage de ton support."],
          ["Niveau 6", "Ultime sur leur duo projeté."],
          ["Après 14:00", "Mur contre leur tireur en combat."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], engage niveau 2-3."],
          ["6 à 14", "R sur le knock-up."],
          ["14 à 25", "Z anti-[[ADC]]."],
          ["25+", "R multiple."]
        ]
      },
      waves: [
        ["Pour engager", "Garde des sbires pour traverser."],
        ["Contre un duo de poke", "Vague près de ta tour."],
        ["Avant un dragon", "Pousse et rejoins."]
      ],
      spikes: {
        strong: "Niveaux 2 et 6 avec un support qui projette.",
        weak: "Contre le poke de loin.",
        list: [["Niveau 6", "Ultime"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Recharges", 6675]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Elle te harcèle de loin. Farme et attends ton support."],
          ["Draven", "Il te punit au contact. Ne cherche pas le duel."],
          ["Ziggs", "Il pousse et harcèle. Farme à ta tour."],
          ["Lucian", "Il te bat au contact tôt. Attends ton 6."],
          ["Ezreal", "Il te harcèle. Mur sur sa flèche."]
        ],
        easy: [
          ["Jinx", "Ses roquettes : mur."],
          ["Ashe", "Sa flèche : mur."],
          ["Jhin", "Son ultime : mur."],
          ["KogMaw", "Il est lent : fonce."],
          ["Aphelios", "Il n'a pas de fuite : fonce."]
        ]
      },
      synergy: [
        ["Alistar", "Il projette : ultime."],
        ["Rell", "Elle projette : ultime."],
        ["Rakan", "Il projette : ultime."],
        ["Nautilus", "Son ultime projette."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les recharges", [6675], "Tremblelame navori."],
        ["Contre du burst", [3026], "Ange gardien."]
      ],
      teamfight: "Reste avec ton support. Mur contre leur tireur, puis ultime quand ton équipe projette.",
      mistakes: {
        deb: [
          ["Avancer seul", "Ils te tuent : attends ton support."],
          ["Mur trop tôt", "Leur tir passe ensuite : pose-le quand ils tirent."],
          ["Tornade sur les sbires", "Plus d'engage : garde-la."]
        ],
        adv: [
          ["Support sans projection", "Pas d'ultime : choisis avec lui."],
          ["R tardif", "Ils retombent : saute vite."],
          ["Engage bouclier vide", "Tu prends tout : recharge d'abord."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Farme à ta tour et mur sur leurs tirs."],
          ["Ils vont t'étourdir.", "Ton engage échoue sinon : attends que leur contrôle parte."]
        ],
        adv: [
          ["Ils ont un duo de [[poke]].", "Vague près de ta tour, engage à deux."],
          ["Ils ont du [[CC]].", "Ils t'arrêtent : Ange gardien et entre après leurs sorts."]
        ]
      },
      compact: {
        deb: {
          early: ["Farme bouclier plein", "Suis ton support", "Garde la tornade"],
          mid: ["Ultime sur la projection", "Mur contre leurs tirs"],
          late: ["Reste avec ton support", "Ultime sur plusieurs"],
          keys: ["Z : bloque leurs tirs", "E : suis ton support", "R : sur la projection"]
        },
        adv: {
          early: ["Engage niveau 2", "Bouclier contre l'AA", "Sbires pour entrer"],
          mid: ["R sur knock-up", "Yun Tal en premier"],
          late: ["Z anti-ADC", "R multiple"],
          keys: ["Support à knock-up", "Z sur leur ultime", "Engage à deux"]
        }
      }
    }
  }
};
