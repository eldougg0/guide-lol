export default {
  id: 'Taliyah',
  roles: {
    jungle: {
      identity: {
        deb: "Taliyah en jungle est une <b>mage qui ganke vite</b>. Elle lance une rafale de pierres <kbd>A</kbd>, pose un champ de mines qui ralentit <kbd>E</kbd>, puis <b>projette</b> l'ennemi par-dessus pour l'<b>étourdir</b> <kbd>Z</kbd>. Son ultime <kbd>R</kbd> crée un <b>mur immense</b> sur lequel elle surfe pour arriver de loin.",
        adv: "Jungle de [[tempo]] : clear rapide grâce à «Rafale filée» sur les camps. «Surf tellurique» donne du [[MS]] près des murs. Combo E + Z : projeter la cible sur les mines = [[stun]]. «Mur de la tisseuse» est un [[gank]] global et un mur qui coupe la fuite. Sa [[win condition]] : [[gank]] dès le niveau 3, puis R pour arriver sur toutes les lignes."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:mid', 'wolf', 'blue', 'gromp', 'scut', 'gank:bot'],
        deb: "Fais trois camps, puis aide le milieu. Termine tes camps, prends le crabe et aide le bas.",
        adv: "3 camps → [[gank]] mid niveau 3 → reste du [[clear]] → [[crabe]] → [[gank]] bot. Ton [[tempo]] est ta force."
      },
      spells: {
        P: {
          deb: ["Près des murs, tu cours plus vite. Passe le long des murs de la jungle pour arriver plus tôt.", "Traverser les espaces ouverts : longe les murs pour la vitesse."],
          adv: ["«Surf tellurique» : [[MS]] près des murs, accélère ton [[tempo]] de jungle.", "Chemins en plein milieu : prends les couloirs qui longent les murs."],
          kw: ["Vitesse près des murs", "Longe les murs"]
        },
        A: {
          deb: ["Tu lances cinq pierres en avançant. Elle laisse un sol usé sous toi : sur ce sol, tu ne lances qu'une pierre. Change de camp pour retrouver les cinq.", "Rester sur le sol usé : bouge vers un nouveau camp avant de relancer."],
          adv: ["«Rafale filée» : 5 pierres, réduite à 1 sur sol ouvragé. [[Clear]] et [[burst]] en mouvement.", "Combat sur ton sol ouvragé : déplace le combat hors de ta zone."],
          kw: ["A : rafale de pierres", "Change de sol"]
        },
        Z: {
          deb: ["Le sol explose et projette l'ennemi dans la direction que tu choisis. Projette-le sur tes mines pour l'étourdir.", "Le projeter vers son équipe : vise vers tes mines ou ta tour."],
          adv: ["«Poussée sismique» : knock-up directionnel. Pousse la cible dans E pour un [[stun]].", "Z sans E : tu perds l'étourdissement."],
          kw: ["Z : projette l'ennemi", "Sur tes mines"]
        },
        E: {
          deb: ["Tu poses un champ de mines qui ralentit. Si un ennemi bondit ou est projeté dessus, les mines explosent et l'étourdissent.", "Les poser après Z : pose E d'abord, puis projette."],
          adv: ["«Défilage tellurique» : [[slow]], [[stun]] si dash ou projection dessus. Anti-dash.", "E sans menace de dash : garde-le pour l'enchaîner avec Z."],
          kw: ["E : mines qui ralentissent", "Pose-les d'abord"]
        },
        R: {
          deb: ["Tu crées un mur très long et tu surfes dessus. Arrive sur une ligne de loin ou coupe la fuite d'un ennemi.", "Couper ton équipe en deux : pose le mur derrière l'ennemi."],
          adv: ["«Mur de la tisseuse» : mur infranchissable + surf. [[Gank]] global et coupure de fuite.", "Surf trop visible : lance-le depuis le [[brouillard de guerre]]."],
          kw: ["R : mur et surf", "Derrière l'ennemi"]
        }
      },
      links: {
        deb: "Arrive par un mur, pose <kbd>E</kbd> devant l'ennemi, puis <kbd>Z</kbd> pour le projeter dessus. Finis avec <kbd>A</kbd>.",
        adv: "E → Z (vers E) → A. R pour le [[gank]] global ou couper la fuite."
      },
      combos: [
        { n: 'Gank', k: 'E Z A', deb: "Mines, projection, pierres.", adv: "E → Z vers les mines → A." },
        { n: 'Surf', k: 'R E Z', deb: "Mur, mines, projection.", adv: "R → E → Z → A." },
        { n: 'Clear', k: 'A E', deb: "Pierres, mines.", adv: "A hors sol usé → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Trois camps, puis aide le milieu."],
          ["Niveaux 4 à 6", "Aide le bas après le crabe."],
          ["Niveau 6", "Mur pour arriver sur une autre ligne."],
          ["Après 14:00", "Coupe leur fuite avec le mur."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 3, [[tempo]] maximal."],
          ["6 à 14", "R global, [[drake]] et Héraut."],
          ["14 à 25", "[[Pick]] et mur derrière la cible."],
          ["25+", "R qui coupe leur équipe."]
        ]
      },
      pathing: [
        ["Si le milieu a du contrôle", "Aide-le au niveau 3."],
        ["Avant un dragon", "Garde le mur pour isoler leur jungler."],
        ["Si tu es en retard", "Farm vite avec la rafale et attends les combats."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6 et niveau 6.",
        weak: "Après 25 minutes contre des tanks.",
        list: [["Niveau 3", "Projection sur mines"], ["Niveau 6", "Mur et surf"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il t'envahit tôt. Clear côté opposé et aide une ligne."],
          ["Graves", "Il te bat en duel. Évite-le et ganke ailleurs."],
          ["Kindred", "Elle vole tes camps. Balise et ganke la ligne près d'elle."],
          ["Elise", "Elle te punit tôt. Reste près de tes lignes."],
          ["Khazix", "Il te tue seule. Clear près de tes alliés."]
        ],
        easy: [
          ["Amumu", "Il est lent tôt : ganke plus vite que lui."],
          ["Sejuani", "Elle est lente tôt : vole son crabe."],
          ["Zac", "Il dépend des sauts : tes mines l'étourdissent."],
          ["Ivern", "Il ne se bat pas : ganke partout."],
          ["Nunu", "Il est lent : projette-le sur tes mines."]
        ]
      },
      synergy: [
        ["Yasuo", "Ta projection les met en l'air : il enchaîne."],
        ["Yone", "Ta projection : il enchaîne son ultime."],
        ["Leona", "Elle immobilise : projection sur tes mines."],
        ["Nautilus", "Son crochet ramène : mines et projection."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden : dégâts sur la rafale."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre : dégâts magiques renforcés."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie à leur combo."],
        ["Contre des tanks", [3135, 3089], "Bâton du vide et Rabadon : dégâts tard."]
      ],
      teamfight: "Pose ton mur derrière leur groupe pour couper leur fuite. Mines sous leurs plongeurs, projection sur les mines et rafale.",
      mistakes: {
        deb: [
          ["Projeter avant les mines", "Tu perds l'étourdissement : mines d'abord."],
          ["Mur entre toi et ton équipe", "Il te coupe des alliés : pose-le derrière eux."],
          ["Rester sur le sol usé", "Une seule pierre : change de zone."]
        ],
        adv: [
          ["Farm au lieu de ganker", "Ton tempo se perd : [[gank]] au niveau 3."],
          ["R visible", "Ils s'enfuient : lance-le depuis le [[brouillard de guerre]]."],
          ["Duel contre un jungler fort", "Tu perds : ganke ailleurs."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Aide une ligne au lieu de te battre."],
          ["Ils vont sauter sur toi.", "Mines devant toi pour les étourdir."]
        ],
        adv: [
          ["Ils ont des bonds.", "E sous eux, [[stun]] garanti."],
          ["Ils ont des tanks.", "Bâton du vide et [[pick]] sur les carrys."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps puis mid", "Mines puis projection", "Longe les murs"],
          mid: ["Mur sur une autre ligne", "Crabe et bot"],
          late: ["Mur derrière eux", "Projette sur les mines"],
          keys: ["E : mines qui ralentissent", "Z : projette l'ennemi", "R : mur et surf"]
        },
        adv: {
          early: ["Gank niveau 3", "Tempo maximal", "Change de sol"],
          mid: ["R global", "Luden en premier"],
          late: ["Pick au mur", "Coupe leur équipe"],
          keys: ["E puis Z = stun", "MS près des murs", "R depuis le brouillard"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Taliyah au milieu est une <b>mage de harcèlement et de déplacement</b>. Elle vide la vague avec sa rafale <kbd>A</kbd>, piège les sauteurs avec ses mines <kbd>E</kbd> et les projette dessus <kbd>Z</kbd>. Son mur <kbd>R</kbd> lui permet d'aller aider les autres lignes.",
        adv: "Taliyah mid : «Rafale filée» fait du [[poke]] et du [[waveclear]] mais s'affaiblit sur le sol ouvragé, donc elle bouge entre les vagues. Les mines punissent les assassins à bonds. «Mur de la tisseuse» permet des [[roam]] très rapides. Sa [[win condition]] : [[push]] puis [[roam]] avec R, et contrôler les combats avec mines et murs."
      },
      spells: {
        P: {
          deb: ["Tu cours plus vite près des murs. Au milieu, longe les murs de la ligne pour aller aider les autres.", "Revenir au milieu en ligne droite : longe les murs pour revenir vite."],
          adv: ["«Surf tellurique» : [[MS]] près des murs, accélère les [[roam]].", "Roam par les zones ouvertes : prends les couloirs."],
          kw: ["Vitesse le long des murs", "Pour aller aider"]
        },
        A: {
          deb: ["Cinq pierres qui vident la vague ou harcèlent le mage. Sur le sol usé, une seule pierre : change de place.", "Pousser deux fois de la même place : avance ou recule pour un sol neuf."],
          adv: ["«Rafale filée» : [[waveclear]] et [[poke]]. Gère tes zones de sol ouvragé pendant la ligne.", "Combat sur ton propre sol usé : attire-le ailleurs."],
          kw: ["A : vide la vague", "Bouge pour un sol neuf"]
        },
        Z: {
          deb: ["Tu projettes l'adversaire. Envoie-le sur tes mines, ou loin de toi s'il veut te sauter dessus.", "Projeter vers toi un assassin : envoie-le loin de toi ou sur tes mines."],
          adv: ["«Poussée sismique» : knock-up directionnel, outil de [[disengage]] contre les assassins.", "Z offensif contre un assassin : garde-la pour le repousser."],
          kw: ["Z : projette au loin", "Loin de toi"]
        },
        E: {
          deb: ["Tes mines ralentissent, et étourdissent ceux qui sautent dessus. Pose-les devant toi contre un assassin qui bondit.", "Les poser loin de toi : pose-les entre toi et lui."],
          adv: ["«Défilage tellurique» : anti-saut, [[stun]] sur projection. Ta défense contre les assassins.", "E en [[poke]] : garde-la contre son saut."],
          kw: ["E : mines anti-saut", "Entre toi et lui"]
        },
        R: {
          deb: ["Ton mur te fait surfer très loin. Après avoir poussé ta vague, va aider le bas ou le haut.", "Surfer sans pousser ta vague : vide-la avant de partir."],
          adv: ["«Mur de la tisseuse» : [[roam]] global ou coupe en [[teamfight]].", "R de [[roam]] vu par leur [[vision]] : passe par le [[brouillard de guerre]]."],
          kw: ["R : surf vers une ligne", "Pousse avant"]
        }
      },
      links: {
        deb: "Vide la vague avec <kbd>A</kbd>. Si l'adversaire saute, <kbd>E</kbd> devant toi, puis <kbd>Z</kbd> pour le projeter dessus.",
        adv: "A sur la vague → [[roam]] R. Contre assassin : E → Z → A."
      },
      combos: [
        { n: 'Défense', k: 'E Z', deb: "Mines, projection.", adv: "E → Z sur l'assassin." },
        { n: 'Roam', k: 'A R', deb: "Pousse, surf.", adv: "A [[waveclear]] → R." },
        { n: 'Prise', k: 'E Z A', deb: "Mines, projection, pierres.", adv: "E → Z → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Vide la vague et harcèle le mage."],
          ["Niveaux 4 à 6", "Mines contre l'assassin."],
          ["Niveau 6", "Pousse, puis surf vers une autre ligne."],
          ["Après 14:00", "Coupe leur fuite avec le mur."]
        ],
        adv: [
          ["0 à 6", "[[Push]] et [[poke]], mines défensives."],
          ["6 à 14", "[[Roam]] R, [[drake]]."],
          ["14 à 25", "[[Pick]] avec mines et Z."],
          ["25+", "Mur qui coupe leur équipe."]
        ]
      },
      waves: [
        ["Pour pousser", "Rafale depuis un sol neuf."],
        ["Contre un assassin", "Mines devant toi et laisse-le venir."],
        ["Avant un roam", "Vide la vague, puis surfe."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les assassins avant le niveau 6.",
        list: [["Niveau 6", "Surf sur la carte"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Zed", "Il ne saute pas sur tes mines. Garde Z pour le repousser après son ultime."],
          ["Fizz", "Il esquive tes sorts. Mines après son saut."],
          ["Yasuo", "Son mur bloque ta rafale. Attends sa recharge."],
          ["Katarina", "Elle saute partout. Mines sous elle au moment de son saut."],
          ["Akali", "Sa brume te cache sa position. Pose les mines au bord de la brume."]
        ],
        easy: [
          ["Veigar", "Il est lent : harcèle à la rafale."],
          ["Anivia", "Elle est lente : pousse et roam."],
          ["Malzahar", "Il farme : roam pendant qu'il pousse."],
          ["Xerath", "Il est immobile : projection sur tes mines."],
          ["Ziggs", "Il pousse aussi : roam plus vite que lui."]
        ]
      },
      synergy: [
        ["Vi", "Elle verrouille : mines et projection."],
        ["Sejuani", "Elle gèle : projection sur tes mines."],
        ["Amumu", "Il étourdit : rafale sur le groupe."],
        ["Rakan", "Il charme : mur derrière eux."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden : burst de la rafale."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre : dégâts renforcés."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie."],
        ["Contre des tanks", [3135, 3089], "Bâton du vide et Rabadon."]
      ],
      teamfight: "Reste derrière ton équipe. Mines sous leurs plongeurs, projection sur les mines, puis rafale. Le mur coupe leur retraite.",
      mistakes: {
        deb: [
          ["Rester sur le sol usé", "Une pierre seule : bouge."],
          ["Projeter l'assassin vers toi", "Il te tue : envoie-le loin."],
          ["Surfer sans pousser", "Tu perds ta vague : vide-la avant."]
        ],
        adv: [
          ["E en poke", "Plus de défense : garde-la contre son saut."],
          ["R vu par leur vision", "Ils fuient : passe par le brouillard."],
          ["Rester en ligne", "Ton atout est le roam : bouge."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Pose tes mines devant toi : leur saut les étourdit."],
          ["Ils vont pousser ta ligne quand tu pars.", "Vide la vague avant de partir."]
        ],
        adv: [
          ["Ils ont du [[burst]].", "Sablier, et projette le plongeur loin de toi."],
          ["Ils ont un mur anti-projectiles.", "Attends sa recharge pour la rafale."]
        ]
      },
      compact: {
        deb: {
          early: ["Vide la vague", "Mines contre l'assassin", "Bouge entre les rafales"],
          mid: ["Surf vers une ligne", "Pousse avant de partir"],
          late: ["Reste derrière", "Mur qui coupe la fuite"],
          keys: ["A : vide la vague", "E : mines anti-saut", "R : surf vers une ligne"]
        },
        adv: {
          early: ["Push et poke", "E défensive", "Sol neuf"],
          mid: ["Roam R", "Luden en premier"],
          late: ["Pick mines et Z", "Mur de coupure"],
          keys: ["Z en disengage", "Roam par le brouillard", "Mines contre les sauts"]
        }
      }
    }
  }
};
