export default {
  id: 'Aurora',
  roles: {
    mid: {
      identity: {
        deb: "Aurora est une sorcière qui passe entre le monde des vivants et celui des esprits. Elle saute beaucoup : <kbd>Z</kbd> la rend <b>invisible</b> après un saut, <kbd>E</kbd> la fait reculer après un tir. Son ultime <kbd>R</kbd> crée une zone où elle peut <b>se téléporter d'un bord à l'autre</b>.",
        adv: "Mage-assassin mobile : «Maléfice» marque puis rappelle ses projectiles, «Derrière le voile» offre un saut et un camouflage, «Sortilège» [[slow]] puis recule. «Entre les mondes» crée une arène où elle se téléporte de bord en bord. Sa [[win condition]] : [[skirmish]] et [[pick]] dans la zone de R, avec un [[sustain]] tiré des esprits du passif."
      },
      spells: {
        P: {
          deb: ["Quand tu blesses un ennemi avec un sort ou une attaque, un petit esprit sort de lui et te suit pour te <b>soigner</b>.", "Fuir sans avoir touché personne : pas d'esprit, pas de soin. Touche d'abord avec un sort."],
          adv: ["«Abjuration spirituelle» : chaque coup exorcise un esprit qui te soigne. En [[trade]] long, il te donne l'avantage contre les mages sans [[sustain]].", "Compter sur le soin contre un [[burst]] : il arrive trop lentement pour te sauver d'un one-shot."],
          kw: ["Touche : esprits te soignent", "Sustain en trade long"]
        },
        A: {
          deb: ["Tu lances un tir qui maudit les ennemis touchés. Appuie de nouveau sur <kbd>A</kbd> : les malédictions reviennent vers toi et blessent tout sur leur passage.", "Relancer tout de suite : les malédictions sont encore collées à toi. Laisse-les s'éloigner avant de rappeler."],
          adv: ["«Maléfice» : [[skillshot]] qui marque, puis rappel qui traverse les ennemis sur le chemin. Recule avant la relance pour allonger le trajet et toucher la vague entière.", "Rappeler dans le dos d'un sbire : la malédiction le touche d'abord. Place-toi pour que le chemin passe par le champion."],
          kw: ["A, recule, relance", "Rappel à travers l'ennemi"]
        },
        Z: {
          deb: ["Tu sautes et tu deviens <b>invisible</b> un court instant, en courant plus vite. Parfait pour échapper à un ennemi ou pour arriver sans être vue.", "Sauter vers l'ennemi pour attaquer : tu arrives au contact, sans saut pour repartir."],
          adv: ["«Derrière le voile» : saut + camouflage + [[MS]]. En ligne, il casse le ciblage d'un sort ; en [[roam]], il te fait traverser la rivière sans être vue.", "Le lancer sans abri à l'arrivée : un sort de zone te touche quand même invisible."],
          kw: ["Saut puis invisible", "Z casse le ciblage"]
        },
        E: {
          deb: ["Tu tires une boule qui blesse et <b>ralentit</b>, puis tu fais un saut en arrière. Utilise-le quand l'ennemi s'approche : il est ralenti et toi tu t'éloignes.", "L'utiliser dos à un mur ou à la tour ennemie : le saut arrière ne t'emmène nulle part."],
          adv: ["«Sortilège» : dégâts, [[slow]] et recul. Réponse parfaite à un [[engage]] au corps à corps : il touche puis te remet hors portée.", "L'utiliser pour [[poke]] : tu recules et perds la position de [[farm]]. Garde-le comme outil défensif."],
          kw: ["E : ralentit et recule", "Réponse à leur engage"]
        },
        R: {
          deb: ["Tu sautes et crées une zone qui ralentit les ennemis. Dans cette zone, tu peux <b>te téléporter d'un bord à l'autre</b> : c'est l'endroit idéal pour combattre.", "Combattre en dehors de la zone : tu perds la téléportation."],
          adv: ["«Entre les mondes» : onde de choc et arène de [[slow]] où tu te téléportes en touchant le bord. Lance-la au centre d'un [[skirmish]], puis tisse A et autos en sautant de bord en bord.", "R dans un couloir étroit : les bords sont trop proches, la téléportation ne te sauve pas."],
          kw: ["Zone : téléporte d'un bord", "Combats dans la zone"]
        }
      },
      links: {
        deb: "Ta malédiction <kbd>A</kbd> marque les ennemis, puis ton rappel les touche encore. Ta boule <kbd>E</kbd> ralentit et t'éloigne. Ton saut <kbd>Z</kbd> te cache. Dans la zone de <kbd>R</kbd>, tu sautes d'un bord à l'autre pendant que l'ennemi est ralenti.",
        adv: "A ouvre, E ralentit et recule, le rappel de A traverse la cible qui avance. Z casse le [[focus]], R transforme un [[skirmish]] en arène où chaque téléportation recharge un angle de A."
      },
      combos: [
        { n: 'Échange en ligne', k: 'A AA A', deb: "Tir <kbd>A</kbd>, une attaque, puis relance <kbd>A</kbd> en reculant.", adv: "A, auto, recul, rappel : deux impacts et un esprit." },
        { n: 'Arène', k: 'R A E A', deb: "Ultime <kbd>R</kbd> au milieu, tir <kbd>A</kbd>, boule <kbd>E</kbd>, relance <kbd>A</kbd>.", adv: "R au centre, A, E pour reculer vers le bord, rappel à travers la cible." },
        { n: 'Fuite', k: 'E Z', deb: "Boule <kbd>E</kbd> sur l'ennemi qui arrive, puis saut <kbd>Z</kbd> invisible.", adv: "E pour le [[slow]] et le recul, Z pour casser le ciblage." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Tir <kbd>A</kbd> sur l'ennemi qui récolte, puis relance en reculant."],
          ["Niveau 6", "Avec <kbd>R</kbd>, tu peux tuer l'ennemi dans ta zone."],
          ["Après 14:00", "Va aider les autres lignes : ton saut invisible te fait arriver sans être vue."],
          ["Fin de partie", "Ultime au centre du combat, puis saute d'un bord à l'autre."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] A-auto-rappel, E en défense. Anneau de Doran."],
          ["6 à 14", "[[Roam]] avec Z, R pour les 2v2."],
          ["14 à 25", "[[Pick]] dans la jungle avec R."],
          ["25+", "R au centre du [[teamfight]], A en téléportation."]
        ]
      },
      waves: [
        ["Contre un assassin", "[[Freeze]] près de ta tour : E répond à son engage."],
        ["Avant un [[roam]]", "A + rappel sur la vague, [[crash]] et Z."],
        ["Contre un mage", "Garde la vague au centre pour l'espace des rappels."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet : R gagne les [[skirmish]].",
        weak: "Contre les [[CC]] ciblés : sans Z, elle est immobile.",
        list: [["Niveau 3", "A-E-A"], ["Niveau 6", "R : arène"], ["Premier objet", "Burst", 3118], ["Deux objets", "One-shot", 4645]]
      },
      matchups: {
        hard: [
          ["Galio", "Il résiste à la magie et sa provocation t'arrête dans ta zone. [[Farm]] et [[roam]] quand son E est en recharge."],
          ["Malzahar", "Son ultime t'arrête même invisible si tu es révélée. Casse son bouclier avec A avant tout [[trade]]."],
          ["Annie", "Son [[stun]] chargé t'immobilise. Compte ses sorts, E dès qu'il s'allume."],
          ["Lissandra", "Elle te gèle sur place. Reste hors de portée de son Z."],
          ["Kassadin", "Il saute sur toi et résiste à la magie. Prends l'avance avant son 6."]
        ],
        easy: [
          ["Xerath", "Immobile : Z pour approcher, R et il meurt."],
          ["Lux", "Son immobilisation est lente : Z de côté, puis A."],
          ["Viktor", "Il est lent : ta zone le garde ralenti."],
          ["Velkoz", "Son ultime est un rayon qu'il canalise : téléporte-toi au bord opposé de ta zone pour en sortir, puis rappel de A pendant qu'il est immobile."],
          ["Ziggs", "Ta zone le garde dans la portée de tes rappels."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène et ta zone : personne ne sort."],
        ["Sejuani", "Son gel garde les ennemis dans ta zone."],
        ["Leona", "Elle immobilise, ton A touche à coup sûr."],
        ["Nocturne", "Il éteint la vision : ton Z invisible arrive sans être vu."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu restes dans ta zone pendant leur [[burst]]."],
        ["Contre de la RM", [3135], "Bâton du vide : tes rappels touchent deux fois, la pénétration compte double."],
        ["Pour un burst maximal", [4645], "Flamme-ombre : ton combo dans la zone tue les fragiles."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : chaque téléportation dans ta zone ouvre un rappel mortel."]
      ],
      teamfight: "Attends leurs [[CC]], puis R au centre. A + rappels en téléportation, E pour reculer, Z pour casser le [[focus]].",
      mistakes: {
        deb: [
          ["Relancer <kbd>A</kbd> trop tôt", "Laisse les malédictions s'éloigner avant de rappeler."],
          ["Combattre hors de la zone", "Reste dans ta zone pour la téléportation."],
          ["Saut vers l'ennemi", "Garde <kbd>Z</kbd> pour t'enfuir."]
        ],
        adv: [
          ["E en [[poke]]", "Garde-le en défense."],
          ["R dans un couloir", "Les bords sont trop proches."],
          ["Rappel derrière un sbire", "Place le trajet sur le champion."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser pour te tuer.", "Garde ton saut invisible pour fuir."],
          ["Ils vont rester hors de ta zone.", "Pose-la sur eux, pas à côté."]
        ],
        adv: [
          ["Ils jouent groupés.", "Cherche le [[pick]] isolé."],
          ["Ils [[dive]] sur toi.", "E puis Z."]
        ]
      },
      compact: {
        deb: {
          early: ["A, recule, relance", "E quand il approche", "Z pour fuir"],
          mid: ["Zone au milieu", "Aide les lignes"],
          late: ["Zone au centre", "Saute d'un bord"],
          keys: ["Rappel traverse l'ennemi", "Reste dans ta zone", "Z = invisible"]
        },
        adv: {
          early: ["Trade A-auto-rappel", "E en défense", "Freeze contre assassin"],
          mid: ["Roam avec Z", "R pour 2v2"],
          late: ["R après leurs CC", "A en téléportation"],
          keys: ["Recule avant le rappel", "Pas de R en couloir", "Zhonya contre burst"]
        }
      }
    },
    top: {
      identity: {
        deb: "Au top, Aurora joue contre des guerriers. Elle les fatigue de loin avec ses malédictions, les ralentit avec <kbd>E</kbd> en reculant, et s'échappe avec son saut invisible <kbd>Z</kbd>. Elle gagne en ne laissant jamais le guerrier ennemi la coller.",
        adv: "Au top, Aurora est un [[lane bully]] à distance contre les [[bruisers|bruiser]] : A et ses rappels [[poke]] sans contact, E [[kite]] l'engage, et son passif la soigne en ligne. Sa [[win condition]] : gagner la ligne au [[poke]], puis [[split push]] avec Z et R pour sortir des 1v2."
      },
      spells: {
        P: {
          deb: ["Tes esprits te soignent en ligne : touche le guerrier ennemi avec tes sorts et tu restes en forme plus longtemps que lui.", "Ne toucher que les sbires : les esprits viennent des champions surtout."],
          adv: ["«Abjuration spirituelle» : au top, le [[sustain]] des esprits gagne la guerre d'usure contre un [[bruiser]] sans [[poke]].", "Accepter le [[trade]] long au contact : ton soin ne compense pas ses dégâts."],
          kw: ["Esprits : soin en ligne", "Usure contre bruiser"]
        },
        A: {
          deb: ["Ton tir et sa relance touchent le guerrier quand il vient récolter. Recule entre les deux.", "Le lancer quand il est au contact : il te frappe pendant que tu vises."],
          adv: ["«Maléfice» : [[poke]] sur ses [[last hit]], rappel à travers lui en reculant.", "Rappel quand il est collé à toi : le chemin est trop court."],
          kw: ["Tir sur son last hit", "Recule puis rappelle"]
        },
        Z: {
          deb: ["Ton saut invisible te sauve du guerrier ennemi ou du jungler. Garde-le toujours prêt.", "Le gaspiller pour avancer : tu n'as plus de fuite."],
          adv: ["«Derrière le voile» : réponse au [[gank]] ou à l'[[engage]] d'un [[bruiser]].", "L'utiliser pour [[all-in]] : sans lui, un {c:Darius} te colle."],
          kw: ["Saut invisible pour fuir", "Z contre le gank"]
        },
        E: {
          deb: ["Ta boule ralentit le guerrier et te fait reculer : il n'arrive jamais à te toucher.", "La lancer dos à un mur : le recul est bloqué."],
          adv: ["«Sortilège» : [[slow]] + recul : le [[kite]] parfait contre un [[engage]].", "E en [[poke]] : tu perds ta défense."],
          kw: ["E quand il fonce", "Kite avec le recul"]
        },
        R: {
          deb: ["Au top, ton ultime t'aide à gagner un combat contre le guerrier et son jungler : tu sautes d'un bord à l'autre pendant qu'ils sont ralentis.", "Le lancer collée au guerrier sans réfléchir : il te frappe dans la zone."],
          adv: ["«Entre les mondes» : au top, outil de 1v2 : la zone ralentit les deux, tu te téléportes hors de leur portée.", "R au contact d'un [[bruiser]] plein de PV : le [[slow]] ne suffit pas."],
          kw: ["Zone contre deux ennemis", "Téléporte hors portée"]
        }
      },
      links: {
        deb: "Au top, ton tir <kbd>A</kbd> fatigue le guerrier, ta boule <kbd>E</kbd> le ralentit et te fait reculer, et tes esprits te soignent. Ton saut <kbd>Z</kbd> et ta zone <kbd>R</kbd> te sortent des mauvais combats.",
        adv: "A + rappel pour [[poke]], E pour [[kite]], passif pour le [[sustain]]. Z et R sont tes outils anti-[[gank]] et de [[split push]]."
      },
      combos: [
        { n: 'Poke', k: 'A A', deb: "Tir <kbd>A</kbd> sur le guerrier, recule, relance.", adv: "A sur son [[last hit]], recul, rappel." },
        { n: 'Kite', k: 'E A', deb: "Boule <kbd>E</kbd> quand il fonce, puis tir <kbd>A</kbd>.", adv: "E au moment de son engage, A pendant son [[slow]]." },
        { n: 'Sortie', k: 'R Z', deb: "Zone <kbd>R</kbd>, puis saut <kbd>Z</kbd> invisible.", adv: "R pour ralentir les deux, Z pour casser le ciblage." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fatigue le guerrier avec ton tir quand il récolte."],
          ["Niveaux 4 à 6", "Ralentis-le avec <kbd>E</kbd> quand il fonce sur toi."],
          ["Niveau 6", "Ta zone t'aide à survivre aux attaques à deux."],
          ["Après 15:00", "Pousse ta ligne en haut avec ton saut invisible prêt."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, E contre l'engage."],
          ["6 à 14", "R contre les [[ganks|gank]], [[prio]] pour le Héraut."],
          ["14 à 25", "[[Split push]] avec Z et R."],
          ["25+", "[[Flank]] avec R au centre."]
        ]
      },
      waves: [
        ["Contre un [[bruiser]]", "Garde la vague au centre pour l'espace du [[kite]]."],
        ["Avant le Héraut", "[[Crash]] avec A."],
        ["Contre les [[ganks|gank]]", "[[Freeze]] près de ta tour."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6 en [[poke]], et en [[split push]] avec R.",
        weak: "Contre les tanks et les [[CC]] ciblés.",
        list: [["Niveau 2", "A-E"], ["Niveau 6", "R : 1v2"], ["Premier objet", "Burst", 3118], ["Deux objets", "Split", 4645]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son R te projette même dans ta zone, et ton [[poke]] magique ne casse pas son bouclier vite. [[Farm]], garde Z pour sortir après son R."],
          ["Poppy", "Son mur et sa charge contre les murs annulent ton recul E. Joue au centre de la ligne, loin des murs."],
          ["Shen", "Sa provocation passe ton invisibilité. Attends qu'il la lance sur un sbire, puis [[poke]]."],
          ["Kennen", "Il te touche de loin et son [[stun]] t'empêche de fuir. Garde Z pour son ultime et [[farm]] en sécurité."],
          ["Gragas", "Son coup de ventre te bloque avant ton recul. Lance E seulement quand son E est en recharge."]
        ],
        easy: [
          ["Darius", "Il doit te coller pour cumuler son saignement : E au moment où il avance, et [[poke]] hors de sa hache."],
          ["Garen", "Il fonce avec son A : E le ralentit avant le contact, et tes esprits annulent son soin passif."],
          ["Sett", "Il doit te toucher pour charger son Z : [[poke]] avec A puis recule, il ne t'atteint jamais."],
          ["Nasus", "Il veut [[farm]] tranquille : touche-le avec A à chaque sbire qu'il frappe, il prend du retard."],
          ["Olaf", "Ses haches se voient venir : esquive de côté et E quand il court vers toi. Évite le contact pendant son R."]
        ]
      },
      synergy: [
        ["Elise", "Son cocon immobilise la cible : ton tir et son rappel touchent tous les deux."],
        ["JarvanIV", "Son arène enferme la cible dans ta zone : tu te téléportes, elle ne peut pas sortir."],
        ["Vi", "Son ultime verrouille la cible : A-E-rappel sans risque d'esquive."],
        ["Sejuani", "Son gel garde le [[bruiser]] adverse dans ta zone pendant tes rappels."]
      ],
      builds: [
        ["Contre des [[bruisers|bruiser]] AD", [3157], "Sablier de Zhonya : tu survis à leur [[all-in]]."],
        ["Contre des tanks", [3135], "Bâton du vide : sans pénétration, ton [[poke]] ne fait plus rien à un tank top."],
        ["Pour le [[split push]]", [3118], "Malfaisance : tes sorts reviennent vite."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : en [[split push]], tu gagnes tout duel dans ta zone."]
      ],
      teamfight: "[[Flank]] depuis le côté. Attends leur [[engage]], R au centre, A en téléportation.",
      mistakes: {
        deb: [
          ["Laisser le guerrier te coller", "Recule avec <kbd>E</kbd>."],
          ["Saut pour avancer", "Garde <kbd>Z</kbd> pour fuir."],
          ["Zone au contact", "Pose-la pour t'éloigner."]
        ],
        adv: [
          ["Z pour l'[[all-in]]", "Au top, ta seule défense contre le jungler est Z : ne l'utilise pas pour attaquer."],
          ["E en [[poke]]", "Sans E, le [[bruiser]] t'atteint et gagne l'échange : garde-le pour son engage."],
          ["[[Trade]] long au contact", "Tes esprits soignent lentement : au contact, un [[bruiser]] fait plus de dégâts que ton soin."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "<kbd>E</kbd> pour reculer."],
          ["Ils vont appeler leur jungler.", "Garde <kbd>Z</kbd>."]
        ],
        adv: [
          ["Ils [[freeze]] près de leur tour pour te priver de [[poke]].", "[[Roam]] mid avec Z, ou appelle ton jungler pour casser le [[freeze]]."],
          ["Ils achètent Sandales de Mercure et de la RM tôt.", "Bâton du vide en deuxième objet et joue plus sur le [[split push]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Tir sur son last hit", "E quand il fonce", "Garde Z"],
          mid: ["Zone contre deux", "Pousse en haut"],
          late: ["Arrive par le côté", "Zone au centre"],
          keys: ["Ne te fais pas coller", "Z pour fuir", "E ralentit et recule"]
        },
        adv: {
          early: ["Poke A + rappel", "E contre engage", "Freeze contre gank"],
          mid: ["Split push", "R pour 1v2"],
          late: ["Flank, R centre", "Zhonya contre AD"],
          keys: ["Kite avec E", "Z anti-gank", "Usure avec esprits"]
        }
      }
    }
  }
};
