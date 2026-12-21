export default {
  id: 'Shen',
  roles: {
    top: {
      identity: {
        deb: "Shen est un <b>tank protecteur</b>. Il pose une <b>lame</b> au sol et la rappelle pour renforcer ses coups <kbd>A</kbd>, fonce pour <b>provoquer</b> les ennemis <kbd>E</kbd> et bloque les attaques autour de sa lame <kbd>Z</kbd>. Son ultime <kbd>R</kbd> le <b>téléporte</b> sur un allié n'importe où sur la carte, avec un bouclier.",
        adv: "[[Tank]] global : «Assaut crépusculaire» fait des dégâts en % PV max et renforce trois autos, bien plus si la lame touche un champion. «Rush des ombres» provoque en ligne et rend de l'énergie. «Refuge spirituel» bloque les autos. «Soutien indéfectible» est un [[shield]] + téléportation sur un allié. Sa [[win condition]] : tenir sa ligne, [[split push]] et rejoindre chaque combat avec R."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, tu reçois un petit bouclier. Toucher des champions avec tes sorts le recharge plus vite.", "Échanger sans lancer de sort : utilise A ou E pour obtenir ton bouclier."],
          adv: ["«Barrière de ki» : [[shield]] après un sort, recharge réduite en touchant des champions.", "Ignorer le bouclier dans le calcul d'échange : lance A juste avant ses coups."],
          kw: ["Bouclier après un sort", "Recharge en touchant"]
        },
        A: {
          deb: ["Ta lame revient vers toi. Tes trois prochaines attaques sont renforcées, beaucoup plus si la lame a traversé un ennemi.", "Rappeler la lame sans qu'elle traverse l'ennemi : place-toi pour qu'elle passe par lui."],
          adv: ["«Assaut crépusculaire» : dégâts % PV max, autos renforcées et [[slow]] si la lame touche. Ton [[trade]] principal.", "A sans viser la trajectoire : laisse la lame derrière lui avant de la rappeler."],
          kw: ["A : rappelle la lame", "Fais-la passer par lui"]
        },
        Z: {
          deb: ["Autour de ta lame, les attaques contre toi et tes alliés sont bloquées quelques instants.", "La lancer loin de la lame : bats-toi près de ta lame."],
          adv: ["«Refuge spirituel» : bloque les autos dans la zone de la lame. Parfait contre les tireurs et les combattants à autos.", "Z contre des sorts : elle ne bloque que les autos, garde-la contre eux."],
          kw: ["Z : bloque les attaques", "Près de ta lame"]
        },
        E: {
          deb: ["Tu fonces en ligne et tu <b>provoques</b> les ennemis touchés : ils sont forcés de t'attaquer.", "La lancer de trop loin : approche-toi avant, elle a une portée courte."],
          adv: ["«Rush des ombres» : dash + taunt, rend de l'énergie. [[Engage]], [[peel]] et fuite à travers un mur.", "E en premier sans plan : attends son sort de fuite avant."],
          kw: ["E : fonce et provoque", "Approche-toi d'abord"]
        },
        R: {
          deb: ["Tu donnes un bouclier à un allié n'importe où sur la carte, puis tu te <b>téléportes</b> à côté de lui.", "L'attendre trop tard : lance-la avant que ton allié tombe trop bas."],
          adv: ["«Soutien indéfectible» : [[shield]] global + téléportation après une canalisation. Change les combats à 2v2 ou les [[dive]].", "R sur un allié déjà mort : surveille la carte et anticipe."],
          kw: ["R : bouclier et téléport", "Lance-la avant la mort"]
        }
      },
      links: {
        deb: "Laisse ta lame derrière l'ennemi, puis <kbd>A</kbd> pour la rappeler à travers lui. Attaque trois fois. Quand il te frappe, <kbd>E</kbd> pour le provoquer.",
        adv: "A (lame à travers) → autos → E taunt → Z contre ses autos. R pour rejoindre les combats."
      },
      combos: [
        { n: 'Échange', k: 'A AA AA', deb: "Rappelle la lame, frappe.", adv: "A à travers lui → 2-3 autos." },
        { n: 'Provocation', k: 'E A AA', deb: "Fonce, puis frappe.", adv: "E taunt → A → autos." },
        { n: 'Sauvetage', k: 'R E Z', deb: "Téléport, fonce, protège.", adv: "R → E sur le plongeur → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échange quand la lame passe par lui."],
          ["Niveaux 4 à 6", "Provoque-le si son jungler vient."],
          ["Niveau 6", "Regarde la carte pour aider avec l'ultime."],
          ["Après 14:00", "Pousse ta ligne et téléporte-toi aux combats."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] à la lame, [[freeze]] si besoin."],
          ["6 à 14", "R sur les [[skirmish]] bot et [[dive]] alliés."],
          ["14 à 25", "[[Split push]] puis R dans le [[teamfight]]."],
          ["25+", "R sur le carry, E pour le [[peel]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Laisse la lame derrière lui quand il prend un sbire."],
        ["Avant ton ultime", "Pousse la vague pour ne rien perdre en partant."],
        ["Contre un adversaire plus fort", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveau 6 et dès que l'ultime est prêt.",
        weak: "Contre les dégâts en % PV et les mages de ligne.",
        list: [["Niveau 6", "Téléport sur un allié"], ["Premier objet", "Ralentit autour", 6662], ["Deux objets", "Contre les attaques", 3075], ["Trois objets", "Plus de soins", 3065]]
      },
      matchups: {
        hard: [
          ["Gwen", "Ses dégâts magiques ignorent ton armure et sa brume bloque ta provocation. Joue la vague et l'ultime."],
          ["Mordekaiser", "Son ultime t'empêche de rejoindre. Pousse et évite ses coups de masse."],
          ["Vayne", "Ses dégâts fixes te font mal. Z quand elle tire et provoque-la près de la tour."],
          ["Quinn", "Elle te harcèle de loin. Laisse la vague à ta tour et R ailleurs."],
          ["Illaoi", "Ses tentacules te punissent. Esquive son coup d'esprit et provoque-la après."]
        ],
        easy: [
          ["Tryndamere", "Il vit de ses autos : Z quand il cherche le critique."],
          ["Yasuo", "Ses coups sont bloqués : Z pendant son échange et E après son mur."],
          ["Yone", "Il dépend de ses autos : Z sur son engagement et E à son retour."],
          ["Riven", "Ses autos sont bloquées : Z quand elle enchaîne ses coups."],
          ["Jax", "Z contre ses autos, et provoque-le après son esquive."]
        ]
      },
      synergy: [
        ["Kaisa", "Elle plonge : ton ultime la protège et tu la suis."],
        ["Vayne", "Ton Z bloque les autos sur elle : elle tire en paix."],
        ["Diana", "Elle engage au milieu : ultime sur elle, puis provoque."],
        ["JarvanIV", "Son arène enferme : arrive dedans avec R et provoque."]
      ],
      builds: [
        ["Contre des combattants", [6662], "Gantelet givrant : ralentit autour, tes autos font de la zone."],
        ["Contre des dégâts physiques", [3075, 3143], "Cotte épineuse et Présage : réduit les soins et leurs autos."],
        ["Contre des mages", [4401, 3111], "Force de la nature et Sandales : résistance magique."],
        ["Pour tenir", [3065], "Visage spirituel : boucliers et soins renforcés."]
      ],
      teamfight: "Reste près de ton carry ou rejoins-le avec l'ultime. Provoque ceux qui plongent sur lui et pose la lame près de lui pour bloquer leurs attaques avec Z. Tu n'es pas là pour tuer : tu protèges.",
      mistakes: {
        deb: [
          ["Ultime trop tard", "Lance-la quand l'allié est à moitié vie."],
          ["Provocation de trop loin", "Sa portée est courte : approche-toi avant de foncer."],
          ["Oublier la lame", "Laisse-la derrière l'ennemi pour la rappeler."]
        ],
        adv: [
          ["R qui abandonne ta ligne", "Tu perds la vague et des plaques : pousse avant de partir."],
          ["Z contre des sorts", "Elle ne bloque pas les sorts : garde-la contre les autos."],
          ["Gros échange sans énergie", "Garde de l'énergie pour E."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur ton carry.", "Ultime ou provocation sur le plongeur."],
          ["Ils vont pousser ta ligne quand tu pars.", "Pousse la vague avant ton ultime."]
        ],
        adv: [
          ["Ils ont des dégâts en % PV.", "Joue la vague, évite les longs [[trade]]."],
          ["Ils ont un [[split push]].", "Reste en ligne, R depuis ta tour."]
        ]
      },
      compact: {
        deb: {
          early: ["Lame à travers lui", "Trois coups forts", "Provoque son jungler"],
          mid: ["Regarde la carte", "Ultime sur les alliés"],
          late: ["Pousse puis téléporte", "Protège ton carry"],
          keys: ["A : rappelle la lame", "E : fonce et provoque", "R : téléport sur un allié"]
        },
        adv: {
          early: ["Trade à la lame", "Z contre les autos", "Énergie pour E"],
          mid: ["R sur les skirmish", "Dive avec le jungler"],
          late: ["Split puis R", "E en peel"],
          keys: ["Lame : % PV max", "Z bloque les autos", "R avant la mort"]
        }
      }
    },
    support: {
      identity: {
        deb: "Shen support <b>protège</b> son tireur. Il <b>provoque</b> les ennemis en fonçant <kbd>E</kbd>, bloque les attaques autour de sa lame <kbd>Z</kbd> et peut <b>se téléporter</b> sur n'importe quel allié avec un bouclier <kbd>R</kbd>. Sa lame <kbd>A</kbd> renforce ses coups.",
        adv: "Support tank d'[[engage]] et de [[peel]] : «Rush des ombres» provoque en ligne pour lancer ou couper les combats. «Refuge spirituel» annule les autos du tireur ennemi. «Soutien indéfectible» sauve un allié de n'importe où et permet des [[roam]] mid. Sa [[win condition]] : provoquer leur tireur au niveau 2, puis rejoindre chaque [[skirmish]] avec R."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, tu reçois un petit bouclier. Toucher des champions recharge ce bouclier plus vite.", "Se placer devant sans sort : lance A pour gagner ton bouclier avant leur engage."],
          adv: ["«Barrière de ki» : [[shield]] après sort, recharge accélérée. Encaisse le premier coup de leur engage.", "Bouclier gaspillé hors combat : garde un sort pour la vraie riposte."],
          kw: ["Bouclier après sort", "Encaisse leur engage"]
        },
        A: {
          deb: ["Ta lame revient vers toi et renforce tes trois prochaines attaques. Elle ralentit les ennemis qu'elle traverse.", "Frapper les sbires avec : tu voles l'or, vise leur tireur."],
          adv: ["«Assaut crépusculaire» : [[slow]] si la lame traverse un champion, puis autos renforcées. Laisse la lame près de ton [[ADC]].", "Lame posée loin de ton tireur : garde-la près de lui pour Z."],
          kw: ["A : lame qui ralentit", "Lame près du tireur"]
        },
        Z: {
          deb: ["Près de ta lame, les attaques contre toi et ton tireur sont bloquées. Pose la lame près de lui.", "La lancer quand leur tireur ne tire pas : attends qu'il attaque."],
          adv: ["«Refuge spirituel» : bloque les autos autour de la lame. Annule l'[[all-in]] de leur [[ADC]].", "Z loin de la lame : bats-toi autour d'elle."],
          kw: ["Z : bloque les attaques", "Lame près du tireur"]
        },
        E: {
          deb: ["Tu fonces en ligne et provoques les ennemis touchés : ils doivent t'attaquer. Vise leur tireur.", "La lancer à travers les sbires sans viser : avance pour une ligne claire."],
          adv: ["«Rush des ombres» : dash + taunt, [[engage]] niveau 2 ou [[peel]] sur un plongeur.", "E d'engage sans ton tireur : attends qu'il puisse suivre."],
          kw: ["E : provoque leur tireur", "Engage au niveau 2"]
        },
        R: {
          deb: ["Tu donnes un bouclier à un allié n'importe où et te téléportes à lui. Aide le milieu ou le haut quand ils se battent.", "Partir quand ton tireur est en danger : reste avec lui si leur support est là."],
          adv: ["«Soutien indéfectible» : [[shield]] + téléportation globale. Retourne un [[dive]] ou un [[gank]] sur une autre ligne.", "R en laissant ton [[ADC]] seul contre deux : prévient-le de reculer."],
          kw: ["R : sauve un allié", "Prévient ton tireur"]
        }
      },
      links: {
        deb: "Pose la lame près de ton tireur. Quand leur tireur avance, <kbd>E</kbd> pour le provoquer, puis <kbd>A</kbd> et <kbd>Z</kbd> si on vous attaque.",
        adv: "E taunt niveau 2 → A (lame à travers) → Z contre la riposte. R global sur les [[skirmish]]."
      },
      combos: [
        { n: 'Engagement', k: 'E A AA', deb: "Provoque, puis frappe.", adv: "E sur l'ADC → A → autos." },
        { n: 'Protection', k: 'Z E', deb: "Bloque, provoque.", adv: "Z sur leur all-in → E sur le plongeur." },
        { n: 'Arrivée', k: 'R E', deb: "Téléport, provoque.", adv: "R sur l'allié → E sur sa cible." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Provoque leur tireur dès le niveau 2."],
          ["Niveaux 4 à 6", "Lame près de ton tireur, bloque leurs attaques."],
          ["Niveau 6", "Ultime sur un allié en danger."],
          ["Après 14:00", "Colle ton tireur, provoque les plongeurs."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] niveau 2, [[vision]] rivière."],
          ["6 à 14", "R sur les [[gank]] top et mid, [[drake]]."],
          ["14 à 25", "[[Peel]] du carry, E sur les plongeurs."],
          ["25+", "R sur le carry isolé, [[engage]] au taunt."]
        ]
      },
      waves: [
        ["Pour engager", "Attends le niveau 2 avant eux pour provoquer."],
        ["Avant un ultime", "Dis à ton tireur de reculer sous la tour."],
        ["Contre un support de poke", "Reste derrière tes sbires et engage quand il avance."]
      ],
      spikes: {
        strong: "Niveau 2 et dès que l'ultime est prêt.",
        weak: "Contre les supports de poke à distance.",
        list: [["Niveau 2", "Provocation"], ["Niveau 6", "Téléport global"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109]]
      },
      matchups: {
        hard: [
          ["Brand", "Il te harcèle de loin et ses flammes te font mal. Engage seulement quand il a lancé son étourdissement."],
          ["Velkoz", "Son poke te vide avant l'engage. Avance par les buissons et provoque quand il a tiré."],
          ["Xerath", "Il te harcèle de très loin. Engage quand son étourdissement est en recharge."],
          ["Morgana", "Son bouclier bloque ta provocation. Attends qu'elle le pose avant d'engager."],
          ["Janna", "Sa tornade te renvoie pendant l'engage. Provoque après son soulèvement."]
        ],
        easy: [
          ["Yuumi", "Elle ne protège pas d'un engage : provoque son tireur."],
          ["Sona", "Elle est fragile : engage sur son tireur au niveau 2."],
          ["Soraka", "Elle soigne mais ne repousse pas : provoque son tireur."],
          ["Seraphine", "Elle doit se rapprocher : provoque-la quand elle avance."],
          ["Milio", "Il a peu de repousse : engage quand son ultime est en recharge."]
        ]
      },
      synergy: [
        ["Kalista", "Elle te lance : tu atterris sur eux, puis provoque."],
        ["Draven", "Il gagne vite : ta provocation lui donne le kill."],
        ["Kaisa", "Elle plonge : ton ultime la protège."],
        ["Vayne", "Elle doit survivre : Z bloque leurs autos sur elle."]
      ],
      builds: [
        ["Contre une équipe qui plonge", [3190], "Médaillon de l'Iron Solari : bouclier de groupe."],
        ["Pour protéger un carry", [3109], "Vœu du chevalier : tu prends une partie de ses dégâts."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte épineuse et Coques : contre leurs autos."],
        ["Contre des mages", [4401, 3111], "Force de la nature et Sandales : résistance magique."]
      ],
      teamfight: "Reste près de ton carry avec ta lame. Provoque le premier plongeur, bloque leurs attaques avec Z, et garde ton ultime pour sauver le carry ou l'allié qui se fait plonger ailleurs.",
      mistakes: {
        deb: [
          ["Provoquer sans ton tireur", "Seul, tu meurs sous leurs coups : attends qu'il puisse suivre."],
          ["Lame loin de l'équipe", "Garde-la près de ton tireur."],
          ["Ultime en laissant ton tireur seul", "Il reste seul contre deux : dis-lui de reculer avant."]
        ],
        adv: [
          ["Engage contre un spell shield", "Attends le bouclier de leur support."],
          ["R pour une petite escarmouche", "Garde-le pour un vrai combat."],
          ["Taunt dans les sbires", "Les sbires prennent la provocation : vise une ligne claire."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont harceler de loin.", "Avance par les buissons et engage d'un coup."],
          ["Ils vont plonger sur ton tireur.", "Z près de lui et provoque le plongeur."]
        ],
        adv: [
          ["Ils ont du [[poke]].", "Engage niveau 2 ou recule, rien entre les deux."],
          ["Ils ont du [[dive]].", "Médaillon et E en [[peel]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Provoque au niveau 2", "Lame près du tireur", "Bloque leurs attaques"],
          mid: ["Ultime sur un allié", "Prévient ton tireur"],
          late: ["Colle ton tireur", "Provoque les plongeurs"],
          keys: ["E : provoque leur tireur", "Z : bloque les attaques", "R : sauve un allié"]
        },
        adv: {
          early: ["Engage niveau 2", "Vision rivière", "Z contre all-in"],
          mid: ["R sur les gank", "Médaillon en premier"],
          late: ["Peel du carry", "Taunt d'engage"],
          keys: ["Taunt en ligne claire", "Lame : slow", "R global"]
        }
      }
    }
  }
};
