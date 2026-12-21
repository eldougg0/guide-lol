export default {
  id: 'Senna',
  roles: {
    support: {
      identity: {
        deb: "En support, Senna est une <b>tireuse</b> qui <b>soigne</b> son tireur avec son rayon <kbd>A</kbd> et harcèle l'ennemi de loin. Quand des sbires ou ennemis meurent près d'elle, des <b>âmes</b> apparaissent : en les tirant, elle devient plus forte toute la partie. Son ultime <kbd>R</kbd> traverse toute la carte.",
        adv: "Support tireuse de [[scaling]] : «Absolution» lui fait récolter des âmes (AD, portée, [[crit]]) ; elle ne prend pas l'or des sbires grâce à la Faux spectrale. «Ombre perforante» soigne les alliés et blesse les ennemis sur la ligne, «Dernière étreinte» [[root]] de zone à retard, «Malédiction de la Brume noire» camoufle l'équipe. «Ténèbres aveuglantes» : rayon global, bouclier allié. Sa [[win condition]] : [[poke]] en ligne, cumuler les âmes, puis jouer de loin."
      },
      spells: {
        P: {
          deb: ["Des âmes apparaissent quand des unités meurent près de toi. Tire dessus pour devenir plus forte pour toujours.", "Ignorer les âmes : tu restes faible, tire dessus."],
          adv: ["«Absolution» : âmes sur les sbires morts (et chaque champion) : AD, portée, [[crit]]. Autos lentes mais longues : [[poke]] puis recule.", "Prendre l'or des sbires : laisse-le à ton tireur, la Faux spectrale te donne de l'or."],
          kw: ["Tire sur les âmes", "Plus forte pour toujours"]
        },
        A: {
          deb: ["Tu tires un rayon à travers une cible (ennemi, sbire ou allié). Il soigne les alliés sur la ligne et blesse les ennemis.", "Le tirer sans toucher ni allié ni ennemi : vise à travers ton tireur."],
          adv: ["«Ombre perforante» : soin allié + dégâts ennemis en ligne, recharge réduite par les autos. Vise à travers ton [[ADC]] vers l'ennemi.", "A sans aligner ton [[ADC]] : place-toi pour le traverser."],
          kw: ["A : rayon qui soigne", "Et blesse les ennemis"]
        },
        Z: {
          deb: ["Tu lances une brume : l'ennemi touché, et ceux autour, sont <b>immobilisés</b> après un court moment.", "La lancer à travers les sbires : vise par un angle libre."],
          adv: ["«Dernière étreinte» : [[root]] à retard sur la cible et ceux autour. Contre l'[[engage]] adverse ou pour le [[pick]].", "Z gâchée en [[poke]] : garde-la contre l'[[engage]]."],
          kw: ["Z : brume qui immobilise", "Après un court moment"]
        },
        E: {
          deb: ["Tu crées une tempête : tes alliés dedans deviennent invisibles de loin et courent plus vite. Pour fuir ou surprendre.", "La lancer sans allié autour : attends que ton équipe soit proche."],
          adv: ["«Malédiction de la Brume noire» : camouflage de groupe et [[MS]]. Fuite, [[engage]] surprise ou approche d'un [[objectif]].", "E en plein combat sans raison : garde-la pour fuir."],
          kw: ["E : alliés invisibles", "Pour fuir ou surprendre"]
        },
        R: {
          deb: ["Tu tires un rayon à travers toute la carte : il protège les alliés touchés et blesse les ennemis au centre. Aide une autre ligne de loin.", "Le garder sans l'utiliser : sauve un allié sur une autre ligne."],
          adv: ["«Ténèbres aveuglantes» : rayon global, [[shield]] large et dégâts au centre. Sauve un allié ou finis un ennemi loin.", "R sur un ennemi plein : garde-le pour finir ou protéger."],
          kw: ["R : rayon sur toute la carte", "Protège et blesse"]
        }
      },
      links: {
        deb: "Tire sur les âmes. <kbd>A</kbd> à travers ton tireur vers l'ennemi. <kbd>Z</kbd> sur celui qui fonce. Pour aider une autre ligne, <kbd>R</kbd>.",
        adv: "Auto → A ([[poke]] + soin) → auto. [[Peel]] : Z. Global : R."
      },
      combos: [
        { n: 'Harcèlement', k: 'AA A', deb: "Attaque, rayon.", adv: "Auto → A." },
        { n: 'Défense', k: 'Z A', deb: "Brume, rayon sur ton tireur.", adv: "Z → A soin." },
        { n: 'Aide', k: 'R', deb: "Rayon sur toute la carte.", adv: "R global." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur et tire sur les âmes."],
          ["Niveaux 4 à 6", "Rayon à travers ton tireur."],
          ["Niveau 6", "Rayon sur toute la carte pour aider."],
          ["Après 14:00", "Joue de loin derrière ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[Poke]], âmes, [[lane bully]]."],
          ["6 à 14", "R global, [[vision]]."],
          ["14 à 25", "Âmes et [[peel]]."],
          ["25+", "Joue en [[carry]] de loin."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires : tire seulement sur les âmes."],
        ["Pour harceler", "Attaque leur tireur quand il prend un sbire."],
        ["Avant un [[objectif]]", "Tempête pour approcher invisible."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, puis avec beaucoup d'âmes.",
        weak: "Contre les supports qui foncent sur elle.",
        list: [["Niveau 2", "Harcèlement fort"], ["Niveau 6", "Rayon global"], ["Premier objet", "Or sans sbires", 3508], ["Deux objets", "Perce l'armure", 6694]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin t'attrape et tu es fragile. Reste derrière les sbires, brume après son grappin."],
          ["Nautilus", "Son ancre t'attrape. Garde la brume pour lui."],
          ["Leona", "Elle fonce sur toi. Brume quand elle arrive."],
          ["Pyke", "Il arrive invisible. Garde la brume."],
          ["Rakan", "Il fonce sur toi. Brume à son arrivée."]
        ],
        easy: [
          ["Soraka", "Tu la harcèles plus loin qu'elle."],
          ["Sona", "Elle est fragile : harcèle-la."],
          ["Yuumi", "Son tireur est seul : harcèle-le."],
          ["Janna", "Elle a peu de dégâts : harcèle librement."],
          ["Karma", "Ta portée la bat en échange long."]
        ]
      },
      synergy: [
        ["TahmKench", "Il t'avale et te protège pendant que tu tires."],
        ["Ezreal", "Vous harcelez de loin."],
        ["Jhin", "Ta brume immobilise : son tir touche."],
        ["Lucian", "Ton rayon et ses échanges rapides."]
      ],
      builds: [
        ["Pour l'or", [3508], "Faux spectrale : or sans prendre les sbires."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre les tanks", [3036], "Salutations de Dominik."],
        ["Contre les assassins", [3026], "Ange gardien."]
      ],
      teamfight: "Reste derrière ton tireur et tire de loin. Rayon à travers ton tireur pour le soigner, brume sur celui qui fonce. Tempête pour faire fuir ton équipe ou la cacher.",
      mistakes: {
        deb: [
          ["Ignorer les âmes", "Tire dessus : elles te rendent plus forte."],
          ["Tuer les sbires de ton tireur", "Laisse-lui l'or."],
          ["Jouer devant", "Tu es fragile : reste derrière les sbires."]
        ],
        adv: [
          ["A sans aligner ton [[ADC]]", "Vise à travers lui."],
          ["Z en [[poke]]", "Garde-la contre l'[[engage]]."],
          ["Oublier R", "Utilise-le pour les autres lignes."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Brume quand ils arrivent."],
          ["Ils ont des assassins.", "Ange gardien."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Z et E pour fuir."],
          ["Ils ont du [[poke]].", "Soin avec A."]
        ]
      },
      compact: {
        deb: {
          early: ["Tire sur les âmes", "Harcèle leur tireur", "Laisse les sbires"],
          mid: ["Rayon sur toute la carte", "Rayon à travers ton tireur"],
          late: ["Joue de loin", "Brume sur les plongeurs"],
          keys: ["A : rayon qui soigne", "Z : brume qui immobilise", "R : rayon sur la carte"]
        },
        adv: {
          early: ["Poke et âmes", "Faux spectrale", "Lane bully"],
          mid: ["R global", "Vision en rivière"],
          late: ["Carry de loin", "Peel avec Z"],
          keys: ["E camoufle l'équipe", "Serylda contre armure", "Ange contre assassins"]
        }
      }
    },
    adc: {
      identity: {
        deb: "En tireuse, Senna <b>prend les sbires</b> comme les autres tireurs et récolte des <b>âmes</b> pour devenir de plus en plus forte. Elle tire de <b>très loin</b> mais attaque lentement. Un support solide la protège.",
        adv: "[[ADC]] de [[scaling]] et de portée : cumul d'âmes (portée et [[crit]]), [[poke]] au rayon. Faible en mobilité : dépend du [[peel]] de son support. Sa [[win condition]] : survivre en ligne, cumuler, puis tirer de très loin en fin de partie."
      },
      spells: {
        P: {
          deb: ["Tire sur les âmes en plus des sbires : ta portée augmente.", "Oublier les âmes en prenant les sbires : tire dessus dès qu'elles apparaissent."],
          adv: ["«Absolution» : âmes et or des sbires ; ta portée grandit au fil de la partie.", "Rater des âmes : ta portée grandit moins vite, vise-les."],
          kw: ["Âmes et sbires", "Portée qui grandit"]
        },
        A: {
          deb: ["Rayon sur leur tireur à travers un sbire.", "Le tirer sans toucher le champion : vise à travers un sbire près de lui."],
          adv: ["«Ombre perforante» : [[poke]] et soin pour toi ou ton support.", "A gâchée sur la vague : vise leur [[ADC]]."],
          kw: ["A : rayon sur leur tireur", "Te soigne aussi"]
        },
        Z: {
          deb: ["Brume contre celui qui fonce sur toi.", "La gâcher en harcèlement : garde-la pour te défendre."],
          adv: ["«Dernière étreinte» : [[root]] de défense.", "Z en [[poke]] : garde-la contre le [[dive]]."],
          kw: ["Z : immobilise le plongeur", "Garde-la pour te défendre"]
        },
        E: {
          deb: ["Tempête pour fuir invisible.", "La lancer en ligne sans danger : garde-la pour fuir."],
          adv: ["«Malédiction de la Brume noire» : fuite.", "E gâchée : c'est ta seule fuite, garde-la."],
          kw: ["E : fuite invisible", "Garde-la pour fuir"]
        },
        R: {
          deb: ["Rayon sur toute la carte pour finir ou protéger.", "Le garder trop longtemps : utilise-le pour aider une ligne."],
          adv: ["«Ténèbres aveuglantes» : finir à distance.", "R sur un ennemi plein : garde-le pour finir."],
          kw: ["R : rayon global", "Finit ou protège"]
        }
      },
      links: {
        deb: "Prends les sbires et les âmes. <kbd>A</kbd> sur leur tireur. Si on fonce sur toi : <kbd>Z</kbd>, puis <kbd>E</kbd> pour fuir.",
        adv: "Autos longues → A [[poke]]. Défense : Z → E."
      },
      combos: [
        { n: 'Poke', k: 'AA A', deb: "Attaque, rayon.", adv: "Auto → A." },
        { n: 'Défense', k: 'Z E', deb: "Brume, tempête.", adv: "Z → E." },
        { n: 'Finir', k: 'R', deb: "Rayon global.", adv: "R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Prends les sbires et les âmes."],
          ["Niveaux 4 à 6", "Rayon sur leur tireur."],
          ["Niveau 6", "Rayon global pour finir."],
          ["Après 14:00", "Tire de très loin derrière ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et âmes."],
          ["6 à 14", "R global, [[drake]]."],
          ["14 à 25", "Portée accrue."],
          ["25+", "[[Carry]] de très loin."]
        ]
      },
      waves: [
        ["En ligne", "Prends tous les sbires et les âmes."],
        ["Contre un support d'engagement", "Reste derrière les sbires."],
        ["Après un kill", "Pousse et prends des plaques."]
      ],
      spikes: {
        strong: "Avec beaucoup d'âmes, en fin de partie.",
        weak: "Tôt, contre les supports d'engagement.",
        list: [["Niveau 6", "Rayon global"], ["Premier objet", "Gros dégâts", 3508], ["Deux objets", "Contre les tanks", 3036], ["Trois objets", "Perce l'armure", 6694]]
      },
      matchups: {
        hard: [
          ["Draven", "Ses haches te tuent tôt. Reste derrière les sbires."],
          ["Lucian", "Il saute sur toi et gagne les échanges courts. Brume à son arrivée, puis recule."],
          ["Samira", "Elle entre et son tourbillon bloque ta brume. Fuis avec la tempête."],
          ["Kalista", "Elle te rattrape en sautant. Brume quand elle approche."],
          ["Tristana", "Elle saute sur toi. Brume à l'atterrissage, puis tempête pour fuir."]
        ],
        easy: [
          ["Jinx", "Ta portée la harcèle tôt : rayon quand elle prend un sbire."],
          ["KogMaw", "Tu le harcèles avant ses objets : attaque-le de loin."],
          ["Aphelios", "Tu le harcèles de loin : rayon à travers ses sbires."],
          ["Smolder", "Il est faible tôt : harcèle-le pour l'empêcher de cumuler."],
          ["Twitch", "Il est fragile : rayon quand il se montre."]
        ]
      },
      synergy: [
        ["TahmKench", "Il t'avale quand on fonce sur toi."],
        ["Lulu", "Son ultime et ses boucliers te gardent en vie."],
        ["Braum", "Son bouclier te protège."],
        ["Janna", "Elle repousse les plongeurs."]
      ],
      builds: [
        ["Pour les dégâts", [3508], "Faux spectrale."],
        ["Contre les tanks", [3036], "Salutations de Dominik."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre les assassins", [3026, 3814], "Ange gardien et Manteau de la nuit."]
      ],
      teamfight: "Reste très loin derrière. Tire sur ce qui est à portée. Brume sur le plongeur, tempête pour fuir avec ton équipe.",
      mistakes: {
        deb: [
          ["Oublier les âmes", "Elles augmentent ta portée."],
          ["Jouer devant", "Tu es lente et fragile."],
          ["Brume en harcèlement", "Garde-la pour te défendre."]
        ],
        adv: [
          ["Sans support solide", "Tu dépends de son [[peel]]."],
          ["R sur cible pleine", "Garde-la pour finir."],
          ["E gâchée", "Ta seule fuite."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Brume, puis tempête."],
          ["Ils ont des assassins.", "Ange gardien."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Reste derrière ton [[frontline]]."],
          ["Ils ont de la portée.", "Âmes pour les dépasser."]
        ]
      },
      compact: {
        deb: {
          early: ["Sbires et âmes", "Rayon sur leur tireur", "Derrière les sbires"],
          mid: ["Rayon global", "Âmes en continu"],
          late: ["Tire de très loin", "Brume sur le plongeur"],
          keys: ["Âmes : portée", "Z : immobilise", "E : fuite invisible"]
        },
        adv: {
          early: ["Farm et âmes", "Survis tôt", "Support solide"],
          mid: ["R global", "Drake de loin"],
          late: ["Carry de loin", "Dominik contre tanks"],
          keys: ["Z en défense", "Ange contre assassins", "E pour fuir"]
        }
      }
    }
  }
};
