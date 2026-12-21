export default {
  id: 'Smolder',
  roles: {
    adc: {
      identity: {
        deb: "Smolder est un <b>petit dragon</b> qui grandit pendant la partie. Chaque fois que ses sorts touchent un champion ou que sa boule de feu <kbd>A</kbd> tue un sbire, il gagne des <b>cumuls</b>. À 225 cumuls, sa boule de feu brûle tout autour ; à 400, elle achève les ennemis bas. Il <b>vole</b> au-dessus des murs <kbd>E</kbd>.",
        adv: "Tireur hybride de [[scaling]] : «Dragon en herbe» cumule sur chaque sort qui touche et chaque kill de «Boule de feu draconique». Paliers : 25 explosion, 125 brûlure, 225 traînée de feu, 400 [[execute]]. «Atchoum !» est un [[poke]] de zone, «Flap, flap, flap !» une fuite au-dessus des murs, «MAMAAAN !» une zone qui [[slow]] et te soigne. Sa [[win condition]] : survivre à la ligne, farmer les cumuls et dominer après 25 minutes."
      },
      spells: {
        P: {
          deb: ["Tes sorts qui touchent un champion et tes boules de feu qui tuent te donnent des cumuls. Plus tu en as, plus tes sorts sont forts.", "Oublier de tuer les sbires avec A : achève-les avec la boule de feu pour cumuler."],
          adv: ["«Dragon en herbe» : cumuls sur sorts qui touchent et kills de A ; paliers 25, 125, 225 et 400.", "Jouer l'échange au lieu du farm : chaque dernier coup avec A compte plus qu'un [[trade]]."],
          kw: ["Cumuls à chaque sort", "Achève les sbires avec A"]
        },
        A: {
          deb: ["Tu craches une boule de feu sur un ennemi. Elle devient plus forte avec tes cumuls : explosion, brûlure, puis exécution des ennemis bas.", "La lancer au hasard : garde-la pour achever un sbire et cumuler."],
          adv: ["«Boule de feu draconique» : ton dernier coup et ta source de cumuls. Devient [[execute]] à 400.", "A en harcèlement sur le tireur sans kill de sbire : alterne pour garder tes cumuls."],
          kw: ["A : boule qui grandit", "Achève pour cumuler"]
        },
        Z: {
          deb: ["Tu éternues une flamme qui ralentit et explose sur les champions. Elle te donne un cumul si elle touche.", "La tirer sur les sbires : vise leur tireur pour le cumul."],
          adv: ["«Atchoum !» : projectile à [[slow]], explosion sur champion = cumul. Ton [[poke]] de ligne.", "Z dans les sbires : vise un angle libre vers le champion."],
          kw: ["Z : éternuement qui ralentit", "Vise le champion"]
        },
        E: {
          deb: ["Tu t'envoles par-dessus les murs et tu bombardes l'ennemi le plus faible. C'est ta seule fuite.", "L'utiliser pour attaquer : garde-la pour fuir un engage."],
          adv: ["«Flap, flap, flap !» : vol au-dessus des murs, tirs auto sur la cible la plus basse. Seule fuite.", "E agressive en ligne : tu n'as plus de fuite contre leur [[gank]]."],
          kw: ["E : vol au-dessus des murs", "Ta seule fuite"]
        },
        R: {
          deb: ["Ta mère crache du feu depuis le ciel. Les ennemis au centre sont ralentis, et toi au centre, tu es soigné.", "La lancer loin de tout : vise le groupe ennemi ou toi pour te soigner."],
          adv: ["«MAMAAAN !» : zone globale en ligne, [[slow]] au centre, soin si elle passe sur toi.", "R sur une cible seule : vise le groupe en [[teamfight]]."],
          kw: ["R : feu depuis le ciel", "Soigne au centre"]
        }
      },
      links: {
        deb: "Achève les sbires avec <kbd>A</kbd>. Quand leur tireur avance, <kbd>Z</kbd> sur lui. Garde <kbd>E</kbd> pour fuir.",
        adv: "Farm A → Z sur le champion → A. En combat : R sur le groupe → Z → A en zone."
      },
      combos: [
        { n: 'Farm', k: 'A', deb: "Boule sur le sbire bas.", adv: "A kill = cumul." },
        { n: 'Harcèlement', k: 'Z A', deb: "Éternuement, boule.", adv: "Z → A sur le champion." },
        { n: 'Combat', k: 'R Z A', deb: "Feu du ciel, éternuement, boule.", adv: "R → Z → A à la traînée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires avec la boule de feu."],
          ["Niveaux 4 à 6", "Éternuement sur leur tireur, recule ensuite."],
          ["Niveau 6", "Feu du ciel sur leurs combats autour du dragon."],
          ["Après 14:00", "Reste derrière ton équipe et tire en zone."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] de cumuls, évite les [[all-in]]."],
          ["6 à 14", "125 cumuls, R sur les [[skirmish]]."],
          ["14 à 25", "225 cumuls : zone en [[teamfight]]."],
          ["25+", "400 cumuls : [[execute]] et [[carry]]."]
        ]
      },
      waves: [
        ["Pour farmer", "Achève avec A, pas avec les attaques."],
        ["Contre un tireur agressif", "Laisse la vague près de ta tour."],
        ["Après un retour", "Repars avec le Z pour harceler."]
      ],
      spikes: {
        strong: "Après 225 cumuls et deux objets.",
        weak: "Niveaux 1 à 6 contre les lignes agressives.",
        list: [["Premier objet", "Farm et cumuls", 3508], ["Deux objets", "Coups renforcés", 3078], ["Trois objets", "Critiques forts", 3031], ["225 cumuls", "Boule de feu en zone"]]
      },
      matchups: {
        hard: [
          ["Draven", "Il te punit tôt. Farm à ta tour et garde E pour fuir."],
          ["Lucian", "Il saute sur toi. Ne pousse pas et recule après son échange."],
          ["Caitlyn", "Sa portée te harcèle. Farm avec A depuis loin et attends le niveau 6."],
          ["Kalista", "Elle te rattrape. Reste derrière tes sbires et garde E."],
          ["Samira", "Elle t'engage. Éternuement quand elle avance, E pour fuir."]
        ],
        easy: [
          ["Aphelios", "Il n'a pas de fuite : éternuement et boule sur lui."],
          ["Jinx", "Elle farme aussi : achève plus vite et gagne les cumuls."],
          ["Twitch", "Il est fragile : éternuement quand il apparaît."],
          ["Ashe", "Elle est lente : harcèle à l'éternuement et recule."],
          ["KogMaw", "Il est faible tôt : farm tranquille et harcèle."]
        ]
      },
      synergy: [
        ["Lulu", "Elle te protège pendant que tu cumules."],
        ["Braum", "Il bloque leurs tirs : tu farmes en paix."],
        ["Janna", "Elle repousse les engages : tu restes en vie."],
        ["Orianna", "Son ultime regroupe : feu du ciel sur le paquet."]
      ],
      builds: [
        ["Pour farmer vite", [3508], "Faux spectrale : farm et vitesse pour tes cumuls."],
        ["Pour les sorts", [3078], "Force de la trinité : boules de feu renforcées."],
        ["Pour les critiques", [3031], "Lame d'infini : coups critiques plus forts."],
        ["Contre des tanks ou du burst", [3036, 3026], "Dominik et Ange gardien : pénétration et seconde chance."]
      ],
      teamfight: "Reste loin derrière ton tank. Feu du ciel sur le groupe, puis éternuement et boule de feu à travers eux. Garde E pour voler par-dessus un mur si on plonge sur toi.",
      mistakes: {
        deb: [
          ["Échanger au lieu de farmer", "Chaque sbire achevé par A te fait grandir."],
          ["Utiliser E pour attaquer", "C'est ta seule fuite : garde-la pour te sauver."],
          ["Avancer devant l'équipe", "Reste derrière et tire de loin."]
        ],
        adv: [
          ["Oublier les paliers", "225 change tes combats : farme jusque-là."],
          ["R sur une cible seule", "Vise le groupe ou toi pour le soin."],
          ["Lame d'infini trop tôt", "Tes sorts manquent de force : Faux puis Trinité d'abord."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'engager tôt.", "Farm à ta tour et garde E."],
          ["Ils vont plonger sur toi en combat.", "Vole au-dessus d'un mur avec E."]
        ],
        adv: [
          ["Ils ont un [[engage]] fort.", "Ange gardien et position loin."],
          ["Ils ont des tanks.", "Dominik et cumuls à 400."]
        ]
      },
      compact: {
        deb: {
          early: ["Achève avec la boule", "Laisse la vague à ta tour", "Garde E pour fuir"],
          mid: ["Feu du ciel au dragon", "Éternuement sur le tireur"],
          late: ["Reste derrière l'équipe", "Tire en zone"],
          keys: ["A : boule qui grandit", "E : vol au-dessus des murs", "R : feu depuis le ciel"]
        },
        adv: {
          early: ["Farm de cumuls", "Évite les all-in", "Z sur le champion"],
          mid: ["Palier 125 puis 225", "Faux puis Trinité"],
          late: ["Execute à 400", "R sur le groupe"],
          keys: ["Cumul sur sort touché", "E : seule fuite", "R soigne au centre"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Smolder au milieu joue comme un <b>mage de portée</b> qui grandit. Il harcèle avec sa boule de feu <kbd>A</kbd> et son éternuement <kbd>Z</kbd>, gagne des cumuls à chaque sort qui touche, et aide les autres lignes avec son ultime <kbd>R</kbd> qui traverse toute la carte.",
        adv: "Smolder mid : ligne plus courte, donc plus de [[poke]] et de cumuls sur champions. «MAMAAAN !» a une portée globale : utilise-le pour aider bot ou top. «Flap, flap, flap !» passe les murs contre les [[gank]] et les assassins. Sa [[win condition]] : survivre aux assassins, cumuler via Z et A sur champion, puis faire des [[teamfight]] de zone."
      },
      spells: {
        P: {
          deb: ["Au milieu, la ligne est courte : tes sorts touchent souvent l'ennemi et te donnent des cumuls en plus des sbires.", "Ne farmer qu'avec A : touche aussi l'ennemi avec Z pour cumuler plus vite."],
          adv: ["«Dragon en herbe» : en mid, alterne kills de A et Z sur le champion pour accélérer les paliers.", "Négliger le cumul sur champion : chaque Z qui touche compte."],
          kw: ["Cumuls sur le champion", "Z en plus des sbires"]
        },
        A: {
          deb: ["Ta boule de feu harcèle l'adversaire ou achève les sbires. Plus tard, elle brûle tout autour.", "La lancer sur le champion pendant qu'un sbire meurt : achève d'abord le sbire."],
          adv: ["«Boule de feu draconique» : dernier coup et [[poke]] court. Plus tard, [[waveclear]] en zone.", "A lancée sur l'assassin quand il saute : garde du recul, A après son combo."],
          kw: ["A : harcèle ou achève", "Sbire d'abord"]
        },
        Z: {
          deb: ["Ton éternuement ralentit et explose sur le champion. Lance-le quand l'adversaire prend un sbire.", "Le lancer quand il esquive facilement : attends qu'il se rapproche de sa vague."],
          adv: ["«Atchoum !» : [[poke]] + [[slow]] en ligne courte. Arrête l'avancée d'un assassin.", "Z en harcèlement quand son jungler arrive : garde-le pour le ralentir."],
          kw: ["Z : harcèle et ralentit", "Quand il prend un sbire"]
        },
        E: {
          deb: ["Tu voles au-dessus des murs du milieu. C'est ta fuite contre les assassins et le jungler.", "La gaspiller en ligne : garde-la contre leur assassin."],
          adv: ["«Flap, flap, flap !» : fuite par-dessus les murs. Contre-[[gank]] par le mur du mid.", "E en ouverture d'échange : l'assassin attend que tu l'utilises."],
          kw: ["E : fuite par-dessus les murs", "Garde-la contre l'assassin"]
        },
        R: {
          deb: ["Le feu traverse toute la carte en ligne. Depuis le milieu, tu peux aider le bas ou le haut.", "Le garder pour ta ligne : regarde la carte et aide une autre ligne."],
          adv: ["«MAMAAAN !» : portée globale, aide aux [[skirmish]] des autres lignes et soin sur toi.", "R mal aligné : vise la trajectoire de fuite de l'ennemi."],
          kw: ["R : traverse la carte", "Aide une autre ligne"]
        }
      },
      links: {
        deb: "Quand l'adversaire prend un sbire, <kbd>Z</kbd> puis <kbd>A</kbd>. S'il saute sur toi, <kbd>E</kbd> par-dessus un mur.",
        adv: "Z → A sur champion pour cumuler. R global sur les combats de bot. E contre l'assassin."
      },
      combos: [
        { n: 'Échange', k: 'Z A', deb: "Éternuement, boule.", adv: "Z (slow) → A." },
        { n: 'Aide à distance', k: 'R', deb: "Feu sur une autre ligne.", adv: "R global sur la fuite." },
        { n: 'Survie', k: 'Z E', deb: "Ralentis, puis vole.", adv: "Z sur l'assassin → E mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle quand il prend un sbire."],
          ["Niveaux 4 à 6", "Reste loin si leur jungler est proche."],
          ["Niveau 6", "Regarde la carte et aide une autre ligne."],
          ["Après 14:00", "Reste avec ton équipe pour les combats."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] Z et cumul sur champion."],
          ["6 à 14", "R global sur les [[skirmish]]."],
          ["14 à 25", "[[Waveclear]] et [[teamfight]] de zone."],
          ["25+", "[[Carry]] de zone, [[execute]] à 400."]
        ]
      },
      waves: [
        ["Contre un assassin", "Laisse la vague près de ta tour."],
        ["Pour harceler", "Z quand il prend un sbire."],
        ["Avant l'ultime", "Pousse puis vise l'autre ligne."]
      ],
      spikes: {
        strong: "Deux objets et 225 cumuls.",
        weak: "Niveaux 3 à 6 contre les assassins.",
        list: [["Niveau 6", "Feu sur la carte"], ["Premier objet", "Farm et cumuls", 3508], ["Deux objets", "Boules renforcées", 3078], ["Trois objets", "Critiques forts", 3031]]
      },
      matchups: {
        hard: [
          ["Zed", "Il te tue au niveau 6. Garde E pour son ultime et farm à ta tour."],
          ["Fizz", "Il esquive tes sorts. Attends qu'il saute avant Z."],
          ["Akali", "Sa brume la cache de tes sorts. Recule quand elle la pose et garde E."],
          ["Katarina", "Elle te tue avec ses lames. Z quand elle arrive, puis E."],
          ["Yasuo", "Son mur bloque tes sorts. Lance Z après son mur."]
        ],
        easy: [
          ["Anivia", "Elle est lente : harcèle quand son œuf est en recharge."],
          ["Malzahar", "Il farme : pousse plus vite et cumule sur lui."],
          ["Veigar", "Il est lent : Z dès qu'il pose sa cage."],
          ["Xerath", "Il est fragile : E pour esquiver et Z sur lui."],
          ["Lux", "Elle n'a pas de fuite : Z quand son bouclier est parti."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène enferme : feu du ciel dedans."],
        ["Amumu", "Il étourdit : feu et boule sur le groupe."],
        ["Leona", "Elle immobilise bot : ton feu global finit."],
        ["Lulu", "Elle te protège contre les assassins."]
      ],
      builds: [
        ["Pour farmer", [3508], "Faux spectrale : cumuls et vitesse."],
        ["Pour les sorts", [3078], "Force de la trinité : boules plus fortes."],
        ["Contre des assassins", [3026], "Ange gardien : seconde vie contre leur combo."],
        ["Pour les dégâts", [3031, 3036], "Lame d'infini puis Dominik."]
      ],
      teamfight: "Reste derrière ta ligne de front. Feu du ciel sur le groupe dès le début, puis éternuement et boule. Garde E pour l'assassin qui plonge.",
      mistakes: {
        deb: [
          ["Pousser contre un assassin", "Laisse la vague près de ta tour."],
          ["Garder l'ultime pour toi", "Il traverse la carte : aide une autre ligne."],
          ["Gaspiller E", "Sans elle, il te tue : garde-la contre leur assassin."]
        ],
        adv: [
          ["Farm sans cumul sur champion", "Z sur lui à chaque occasion."],
          ["R mal aligné", "Vise la trajectoire de fuite."],
          ["Combat avant 225", "Tes sorts sont trop faibles : farm jusqu'au palier."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envoyer un assassin.", "Farm à ta tour, E prêt."],
          ["Ils vont te ganker.", "Reste loin si leur jungler manque."]
        ],
        adv: [
          ["Ils ont du [[burst]].", "Ils te tuent d'un coup : Ange gardien et reste derrière."],
          ["Ils jouent bot fort.", "R global sur leurs [[skirmish]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle quand il farme", "Laisse la vague", "E contre l'assassin"],
          mid: ["Feu sur une autre ligne", "Regarde la carte"],
          late: ["Reste avec l'équipe", "Feu sur le groupe"],
          keys: ["Z : harcèle et ralentit", "E : fuite par les murs", "R : traverse la carte"]
        },
        adv: {
          early: ["Poke au Z", "Cumul sur champion", "Contre-gank E"],
          mid: ["R global", "Faux puis Trinité"],
          late: ["Waveclear de zone", "Execute à 400"],
          keys: ["Z arrête l'assassin", "R vise la fuite", "Palier 225 décisif"]
        }
      }
    },
    top: {
      identity: {
        deb: "Smolder en haut est un <b>tireur sur une ligne de combattants</b>. Il harcèle de loin avec sa boule de feu <kbd>A</kbd> et son éternuement <kbd>Z</kbd>, mais il est fragile : il doit fuir par-dessus les murs <kbd>E</kbd> quand on lui saute dessus. Il devient très fort en fin de partie.",
        adv: "Smolder top est un choix de [[scaling]] à risque : longue ligne, gros [[gank]] adverses, combattants qui l'engagent. Il joue le [[poke]] à distance et le farm à la tour. «MAMAAAN !» aide le reste de la carte. Sa [[win condition]] : sortir de la ligne à égalité, cumuler, puis [[split push]] ou [[teamfight]] de zone après 25 minutes."
      },
      spells: {
        P: {
          deb: ["Tes cumuls viennent des sbires tués par ta boule de feu et des sorts qui touchent. En haut, la vague arrive souvent sous ta tour : profites-en pour farmer.", "Prendre des risques pour cumuler : farme en sécurité près de ta tour."],
          adv: ["«Dragon en herbe» : en top, farm sous tour et cumuls lents mais sûrs. Évite d'échanger les PV contre des cumuls.", "Échanger tôt contre un combattant : tu perds plus que tu ne gagnes."],
          kw: ["Farm sous ta tour", "Cumuls en sécurité"]
        },
        A: {
          deb: ["Ta boule de feu achève les sbires de loin, même sous ta tour. Elle grandit avec tes cumuls.", "Rater des sbires sous la tour : achève-les tous avec A."],
          adv: ["«Boule de feu draconique» : dernier coup à distance contre un combattant qui pousse.", "A sur le combattant au lieu du sbire : le farm compte plus."],
          kw: ["A : achève sous la tour", "Ne rate aucun sbire"]
        },
        Z: {
          deb: ["L'éternuement ralentit le combattant qui fonce sur toi. Lance-le quand il approche.", "Le gaspiller en harcèlement : garde-le pour le ralentir quand il charge."],
          adv: ["«Atchoum !» : [[slow]] défensif contre l'[[engage]] du combattant, puis recul.", "Z en [[poke]] quand il a son engagement prêt : garde-le pour te défendre."],
          kw: ["Z : ralentis le combattant", "Garde-le pour te défendre"]
        },
        E: {
          deb: ["Tu voles au-dessus des murs : en haut, c'est ta vie. Garde-la contre le combattant et le jungler.", "L'utiliser pour attaquer : tu n'as plus de fuite."],
          adv: ["«Flap, flap, flap !» : fuite par-dessus les murs de la longue ligne. Ta survie contre les [[gank]].", "E en échange : le combattant attend ce moment pour plonger."],
          kw: ["E : fuite vitale", "Garde-la en ligne"]
        }
        ,
        R: {
          deb: ["Le feu traverse la carte. Depuis le haut, aide le bas ou le milieu quand ils se battent.", "Le garder sans l'utiliser : aide une autre ligne au bon moment."],
          adv: ["«MAMAAAN !» : portée globale, soin sur toi. Aide le [[drake]] depuis le top.", "R sur ta ligne alors que bot se bat : aide le combat qui compte."],
          kw: ["R : aide une autre ligne", "Combat au dragon"]
        }
      },
      links: {
        deb: "Achève les sbires avec <kbd>A</kbd> près de ta tour. Si le combattant fonce, <kbd>Z</kbd> pour le ralentir et <kbd>E</kbd> pour fuir.",
        adv: "Farm A sous tour → Z défensif → E mur. R global sur les [[objectif]]s."
      },
      combos: [
        { n: 'Défense', k: 'Z E', deb: "Ralentis, puis vole.", adv: "Z sur l'engage → E par le mur." },
        { n: 'Harcèlement prudent', k: 'A', deb: "Boule de loin.", adv: "A sur sbire ou champion selon le risque." },
        { n: 'Aide', k: 'R', deb: "Feu sur le dragon.", adv: "R global sur le [[drake]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farm près de ta tour, ne te bats pas."],
          ["Niveaux 4 à 6", "Ralentis le combattant et recule."],
          ["Niveau 6", "Aide les autres lignes avec ton ultime."],
          ["Après 14:00", "Pousse prudemment, puis rejoins l'équipe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] sous tour, [[freeze]] défensif."],
          ["6 à 14", "R global, cumuls sûrs."],
          ["14 à 25", "[[Split push]] avec [[vision]]."],
          ["25+", "[[Teamfight]] de zone, [[execute]]."]
        ]
      },
      waves: [
        ["Contre un combattant", "Laisse la vague près de ta tour."],
        ["S'il recule", "Pousse avec A et éternuement."],
        ["Avant un dragon", "Pousse puis prépare l'ultime."]
      ],
      spikes: {
        strong: "Après 25 minutes et trois objets.",
        weak: "Niveaux 1 à 9 contre les combattants.",
        list: [["Premier objet", "Farm et cumuls", 3508], ["Deux objets", "Boules renforcées", 3078], ["Trois objets", "Critiques forts", 3031], ["225 cumuls", "Zone de feu"]]
      },
      matchups: {
        hard: [
          ["Darius", "Il te tue s'il t'attrape. Garde Z et E et farm à ta tour."],
          ["Irelia", "Elle saute sur toi par les sbires. Laisse la vague à ta tour."],
          ["Renekton", "Il plonge sur toi. Ralentis-le et vole par-dessus le mur."],
          ["Jax", "Il saute sur toi. E après son saut, pas avant."],
          ["Malphite", "Son armure réduit tes dégâts. Farm et attends tes objets."]
        ],
        easy: [
          ["Sion", "Il est lent : harcèle à la boule et éloigne-toi."],
          ["Ornn", "Il est lent : farm et harcèle sans risque."],
          ["Singed", "Il court après toi : boule et éternuement sans le suivre."],
          ["Gragas", "Il est lent tôt : harcèle et évite sa charge."],
          ["TahmKench", "Il doit venir te toucher : ralentis-le et recule."]
        ]
      },
      synergy: [
        ["Sejuani", "Elle engage pour toi : feu sur le groupe."],
        ["Galio", "Il protège : tu tires derrière lui."],
        ["Nautilus", "Il immobilise : feu au centre."],
        ["Janna", "Elle repousse : tu restes loin."]
      ],
      builds: [
        ["Pour farmer", [3508], "Faux spectrale : farm sûr et cumuls."],
        ["Pour les sorts", [3078], "Force de la trinité : boules plus fortes."],
        ["Contre des combattants", [3026], "Ange gardien : seconde vie contre leur engage."],
        ["Pour les dégâts", [3031, 3036], "Lame d'infini puis Dominik contre les tanks."]
      ],
      teamfight: "Reste loin derrière. Feu du ciel au début, puis boule et éternuement. Le combattant ennemi va te chercher : garde E pour lui.",
      mistakes: {
        deb: [
          ["Se battre au niveau 1", "Farm près de ta tour."],
          ["Gaspiller E", "Sans elle, il te rattrape : garde-la pour le combattant."],
          ["Pousser sans vision", "Le jungler t'attend : reste près de ta tour."]
        ],
        adv: [
          ["Échanger PV contre cumuls", "Tu perds la ligne : farm sûr d'abord."],
          ["R sur ta ligne", "Aide le combat qui compte."],
          ["Split sans vision", "Tu es fragile seul : balise avant de pousser."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Ralentis-les et vole par-dessus un mur."],
          ["Ils vont te ganker.", "Reste près de ta tour."]
        ],
        adv: [
          ["Ils ont un combattant d'[[all-in]].", "Ils te tuent au contact : [[freeze]] et Ange gardien."],
          ["Ils ont du [[split push]].", "Tu ne gagnes pas le duel : nettoie les vagues avec [[vision]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Farm près de la tour", "Ne te bats pas", "Garde E pour fuir"],
          mid: ["Ultime sur le dragon", "Ralentis et recule"],
          late: ["Reste loin derrière", "Feu au début du combat"],
          keys: ["A : achève sous la tour", "Z : ralentis le combattant", "E : fuite vitale"]
        },
        adv: {
          early: ["Freeze défensif", "Cumuls sûrs", "Z défensif"],
          mid: ["R global au drake", "Faux puis Trinité"],
          late: ["Split avec vision", "Zone et execute"],
          keys: ["Évite le all-in", "Ange gardien tôt", "E après leur saut"]
        }
      }
    }
  }
};
