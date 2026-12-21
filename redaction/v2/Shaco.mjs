export default {
  id: 'Shaco',
  roles: {
    jungle: {
      identity: {
        deb: "Shaco est un <b>farceur invisible</b> qui piège la jungle ennemie. Il pose des <b>boîtes</b> qui font peur aux ennemis <kbd>Z</kbd>, devient <b>invisible</b> et se téléporte <kbd>A</kbd>, et crée un <b>clone</b> de lui-même <kbd>R</kbd>. Ses coups dans le dos font plus de dégâts.",
        adv: "[[Assassin]] de [[tempo]] : «Tromperie» donne invisibilité + coup critique dans le dos. «Boîte surprise» est un fear préparé à l'avance, idéal pour un [[invade]] ou un [[clear]] rapide. «Poison double» [[slow]] et [[execute]] sous 30 %. «Hallucination» brouille les cibles et la [[vision]]. Sa [[win condition]] : [[snowball]] tôt par [[counter-jungle]] et [[gank]] surprises, puis [[pick]] des carrys isolés."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'gank:mid', 'scut', 'drag'],
        deb: "Pose tes boîtes près de ton premier camp avant qu'il apparaisse : elles l'attaquent pour toi. Fais tes camps puis va surprendre le milieu, invisible.",
        adv: "Boîtes pré-posées pour un [[clear]] rapide, puis [[gank]] mid niveau 3 avec A. Option [[invade]] sur leur premier camp avec trois boîtes."
      },
      spells: {
        P: {
          deb: ["Tes attaques et ton couteau font plus de dégâts quand tu frappes un ennemi dans le dos.", "Attaquer de face : contourne l'ennemi avant de frapper."],
          adv: ["«Traîtrise» : bonus de dégâts dans le dos sur autos et E. La A te place derrière.", "Ignorer l'angle d'arrivée : vise un point derrière la cible avec A."],
          kw: ["Frappe dans le dos", "Plus de dégâts derrière"]
        },
        A: {
          deb: ["Tu deviens invisible et tu te téléportes un peu plus loin. Ta première attaque invisible frappe fort, et encore plus dans le dos.", "L'utiliser pour arriver de face : téléporte-toi derrière ta cible."],
          adv: ["«Tromperie» : blink + invisibilité, première auto renforcée et critique dans le dos. Ton [[engage]] et ta fuite.", "A en ouverture sans fuite prévue : garde-la pour sortir si le combat tourne mal."],
          kw: ["A : invisible et téléporté", "Frappe derrière la cible"]
        },
        Z: {
          deb: ["Tu poses une boîte cachée. Quand un ennemi passe, elle lui fait <b>peur</b> puis l'attaque. Pose-la à l'avance dans un buisson.", "La poser en plein combat sous les yeux de l'ennemi : prépare-la avant."],
          adv: ["«Boîte surprise» : piège invisible, fear de zone puis dégâts. Pose plusieurs boîtes à l'avance sur les camps.", "Boîte posée devant une balise : pose-la hors de leur [[vision]]."],
          kw: ["Z : boîte qui effraie", "Pose-la à l'avance"]
        },
        E: {
          deb: ["Tes attaques ralentissent. Tu peux aussi lancer ton couteau : il fait plus de dégâts aux ennemis sous 30 % de vie.", "Lancer le couteau sur un ennemi plein : garde-le pour le finir."],
          adv: ["«Poison double» : [[slow]] passif, lancer qui [[execute]] sous 30 % PV. Ton outil pour finir.", "E dès l'ouverture : garde-le pour finir une cible qui fuit."],
          kw: ["E : couteau qui ralentit", "Finit sous 30 %"]
        },
        R: {
          deb: ["Tu crées un clone de toi qui attaque. Quand il meurt, il explose et laisse trois petites boîtes. Il sert aussi à tromper l'ennemi.", "Lancer le clone sans le diriger : envoie-le sur une autre cible pour les tromper."],
          adv: ["«Hallucination» : clone contrôlable, explosion + 3 mini-boîtes à sa mort. Esquive aussi un sort ciblé au lancement.", "R gardé trop tard : lance-le pour esquiver un ultime ciblé."],
          kw: ["R : clone qui explose", "Trompe l'ennemi"]
        }
      },
      links: {
        deb: "Pose <kbd>Z</kbd> dans un buisson, puis <kbd>A</kbd> derrière l'ennemi pour un gros coup. Il fuit vers la boîte et prend peur. Finis avec <kbd>E</kbd>.",
        adv: "Boîtes pré-posées → A dans le dos (critique) → autos → E [[execute]]. R pour esquiver ou dédoubler."
      },
      combos: [
        { n: 'Embuscade', k: 'Z A AA E', deb: "Boîte, saut, coup, couteau.", adv: "Z → A dans le dos → auto → E." },
        { n: 'Assassinat', k: 'A AA R E', deb: "Saut, coup, clone, couteau.", adv: "A → auto critique → R → E sous 30 %." },
        { n: 'Fuite', k: 'R A', deb: "Clone, puis disparais.", adv: "R (esquive) → A dans le mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Pose tes boîtes sur ton premier camp, puis surprends le milieu."],
          ["Niveaux 4 à 6", "Pose des boîtes dans leur jungle et aide une ligne."],
          ["Niveau 6", "Clone pour tromper un ennemi isolé."],
          ["Après 14:00", "Attends dans un buisson un ennemi seul."]
        ],
        adv: [
          ["0 à 6", "[[Clear]] avec boîtes, [[gank]] niveau 3, [[invade]]."],
          ["6 à 14", "[[Counter-jungle]], [[pick]] et [[drake]]."],
          ["14 à 25", "[[Flank]] invisible sur leur [[backline]]."],
          ["25+", "[[Pick]] avant les objectifs, boîtes sur les entrées."]
        ]
      },
      pathing: [
        ["Si leur jungler est faible tôt", "Pose trois boîtes sur son premier camp et vole-le."],
        ["Avant un dragon", "Pose des boîtes dans la rivière pour défendre l'entrée."],
        ["Si tu es en retard", "Reste en embuscade près de tes alliés plutôt que d'envahir."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, puis premier objet.",
        weak: "Après 25 minutes contre des équipes groupées.",
        list: [["Niveau 3", "Premier gank surprise"], ["Premier objet", "Invisible plus loin", 3142], ["Deux objets", "Burst sur cible", 6692], ["Trois objets", "Survie en plongée", 3814]]
      },
      matchups: {
        hard: [
          ["Warwick", "Il te suit à l'odeur quand tu es blessé. Ne fuis pas bas en vie : retourne en base."],
          ["LeeSin", "Il te domine en duel tôt et voit ta trajectoire. Évite ses camps et joue avec tes lignes."],
          ["XinZhao", "Il t'immobilise avant ta fuite. Garde A pour sortir après son projection."],
          ["Rammus", "Son armure renvoie tes coups. Ne le duel pas : vise ses alliés fragiles."],
          ["Udyr", "Il clear vite et te bat en duel. Pose tes boîtes sur sa route et évite le face-à-face."]
        ],
        easy: [
          ["Karthus", "Il est faible tôt : envahis son premier camp avec trois boîtes."],
          ["Shyvana", "Elle clear lentement au début : vole-lui un camp et frappe-la dans le dos."],
          ["Fiddlesticks", "Il est fragile : saut dans son dos quand il vide un camp."],
          ["Kindred", "Elle doit voler tes camps : pose des boîtes sur tes buffs."],
          ["Lillia", "Elle est fragile tôt : attends-la près de ses camps et frappe dans le dos."]
        ]
      },
      synergy: [
        ["Leona", "Son étourdissement tient la cible : arrive dans son dos avec A."],
        ["Morgana", "Sa racine longue : tu frappes dans le dos sans risque."],
        ["Lissandra", "Elle gèle la cible : boîte et saut derrière elle."],
        ["Nautilus", "Son crochet attire l'ennemi : boîte sur sa trajectoire."]
      ],
      builds: [
        ["Pour les gank", [3142], "Lame spectre de Youmuu : vitesse en invisibilité pour arriver plus loin."],
        ["Contre des cibles fragiles", [6692], "Éclipse : burst et bouclier sur ton combo."],
        ["Contre des tanks", [6694], "Rancune de Serylda : pénétration et ralentissement."],
        ["Contre du burst magique", [3156, 3111], "Gueule de Malmortius et Sandales : survis à leur riposte."]
      ],
      teamfight: "N'ouvre pas le combat. Reste invisible sur le côté, puis A dans le dos de leur carry quand leurs sorts sont lancés. Envoie le clone sur une autre cible pour semer le doute, et finis avec E.",
      mistakes: {
        deb: [
          ["Arriver de face", "Téléporte-toi derrière la cible pour le gros coup."],
          ["Poser les boîtes en plein combat", "Pose-les à l'avance dans les buissons."],
          ["Engager le premier en combat", "Attends que les sorts de l'ennemi soient lancés."]
        ],
        adv: [
          ["A d'ouverture sans fuite", "Garde un sort pour sortir : clone ou A."],
          ["Boîtes sous balise", "Contrôle la [[vision]] avant de piéger."],
          ["Duel contre un jungler fort tôt", "Joue sur les lignes, pas en face-à-face."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont poser des balises de contrôle.", "Évite-les : elles révèlent tes boîtes et toi."],
          ["Ils vont rester groupés.", "Attends un ennemi qui s'isole sur le côté."]
        ],
        adv: [
          ["Ils ont du [[CC]] ponctuel.", "Sandales de Mercure et attente de leurs sorts."],
          ["Ils ont des [[execute]] ciblés.", "R au bon moment pour esquiver."]
        ]
      },
      compact: {
        deb: {
          early: ["Boîtes sur ton camp", "Surprends le milieu", "Frappe dans le dos"],
          mid: ["Boîtes dans leur jungle", "Clone pour tromper"],
          late: ["Attends un ennemi seul", "N'ouvre pas le combat"],
          keys: ["A : invisible, téléporté", "Z : boîte qui effraie", "R : clone qui explose"]
        },
        adv: {
          early: ["Clear aux boîtes", "Gank niveau 3", "Invade sur faibles"],
          mid: ["Counter-jungle leur buff", "Pick avant drake"],
          late: ["Flank invisible", "Boîtes aux entrées"],
          keys: ["Critique dans le dos", "E finit sous 30 %", "R esquive les ciblés"]
        }
      }
    },
    support: {
      identity: {
        deb: "Shaco support joue avec ses <b>boîtes</b> : il en pose dans les buissons de la ligne pour <b>effrayer</b> ceux qui passent <kbd>Z</kbd>. Il harcèle avec son <b>couteau</b> <kbd>E</kbd>, protège son tireur avec ses pièges et se cache avec <kbd>A</kbd>.",
        adv: "Support de contrôle AP : «Boîte surprise» devient le cœur du jeu, en mur de pièges contre l'[[engage]] et en [[peel]]. «Poison double» fait du [[poke]] magique. «Hallucination» ajoute des boîtes et brouille les cibles. Sa [[win condition]] : contrôler les buissons et la [[vision]], punir chaque engage avec des fears en chaîne."
      },
      spells: {
        P: {
          deb: ["Ton couteau et tes attaques font plus de dégâts dans le dos. En support, ça compte surtout pour ton couteau.", "Courir pour frapper dans le dos : reste derrière ton tireur, tes boîtes font le travail."],
          adv: ["«Traîtrise» : bonus dans le dos sur E. Secondaire en support : priorité aux boîtes.", "Chercher l'angle du dos au prix de ta position : garde ta place près de ton [[ADC]]."],
          kw: ["Bonus dans le dos", "Secondaire en support"]
        },
        A: {
          deb: ["Tu deviens invisible et te téléportes. En support, c'est surtout ta fuite ou un moyen d'aller poser une boîte sans être vu.", "L'utiliser pour attaquer seul : garde-la pour fuir un engage."],
          adv: ["«Tromperie» : blink + invisibilité, sert surtout au [[disengage]] et aux [[roam]].", "A agressive en support : garde-la pour sortir d'un crochet."],
          kw: ["A : fuite invisible", "Garde-la pour fuir"]
        },
        Z: {
          deb: ["Tu poses une boîte cachée qui fait peur puis attaque. Mets-en plusieurs dans le buisson de ta ligne et devant ton tireur.", "Poser les boîtes loin de ton tireur : mets-les entre lui et leur support."],
          adv: ["«Boîte surprise» : fear de zone et dégâts AP. Empile-en trois ou quatre en ligne pour un mur anti-[[engage]].", "Boîtes posées pendant la [[vision]] ennemie : pose-les hors de leur balise."],
          kw: ["Z : boîtes dans le buisson", "Mur contre leur engage"]
        },
        E: {
          deb: ["Tu lances ton couteau qui ralentit. Il fait plus de dégâts aux ennemis bas en vie.", "Le lancer sur un ennemi plein trop souvent : garde du mana pour les boîtes."],
          adv: ["«Poison double» : [[poke]] ciblé et [[slow]], [[execute]] sous 30 %. Gère ton mana.", "E en boucle sans mana pour Z : priorité aux boîtes."],
          kw: ["E : couteau qui ralentit", "Garde du mana"]
        },
        R: {
          deb: ["Un clone qui attaque et explose en laissant trois petites boîtes. Envoie-le dans le groupe ennemi pour les effrayer.", "Garder le clone pour toi : envoie-le sur leur engage pour poser des boîtes."],
          adv: ["«Hallucination» : explosion + 3 boîtes, esquive un sort ciblé. Utilise-le en [[peel]] sur leur plongeur.", "R loin de ton [[ADC]] : garde-le pour le protéger."],
          kw: ["R : clone qui explose", "Boîtes sur leur engage"]
        }
      },
      links: {
        deb: "Pose plusieurs <kbd>Z</kbd> dans le buisson. Quand l'ennemi passe, il prend peur : <kbd>E</kbd> sur lui et ton tireur attaque.",
        adv: "Z ×3 en buisson → [[poke]] E → fear en chaîne sur leur engage. R sur le plongeur."
      },
      combos: [
        { n: 'Piège', k: 'Z Z E', deb: "Deux boîtes, couteau.", adv: "Z empilées → E sur la cible effrayée." },
        { n: 'Protection', k: 'Z R', deb: "Boîte, clone sur l'ennemi.", adv: "Z devant l'ADC → R sur le plongeur." },
        { n: 'Fuite', k: 'A Z', deb: "Disparais, laisse une boîte.", adv: "A → Z derrière toi." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Remplis le buisson de boîtes."],
          ["Niveaux 4 à 6", "Couteau sur leur tireur, boîtes devant le tien."],
          ["Niveau 6", "Clone sur ceux qui foncent."],
          ["Après 14:00", "Boîtes sur les entrées des objectifs."]
        ],
        adv: [
          ["0 à 6", "Contrôle des buissons, [[poke]] E."],
          ["6 à 14", "[[Vision]] et boîtes autour du [[drake]]."],
          ["14 à 25", "Mur de boîtes avant les [[teamfight]]."],
          ["25+", "[[Peel]] et contrôle des entrées."]
        ]
      },
      waves: [
        ["Pour échanger", "Couteau sur leur tireur quand il prend un sbire."],
        ["Contre un support d'engage", "Boîtes entre ton tireur et lui."],
        ["Avant un retour", "Laisse des boîtes dans le buisson pour la prochaine vague."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6 dans les buissons.",
        weak: "Contre beaucoup de balises de contrôle.",
        list: [["Niveau 3", "Boîtes en série"], ["Premier objet", "Brûlure des boîtes", 6653], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Protection", 3157]]
      },
      matchups: {
        hard: [
          ["Braum", "Son bouclier bloque ton couteau et ses coups étourdissent. Reste derrière tes boîtes."],
          ["Taric", "Il étourdit au travers des boîtes. Garde A pour fuir son étourdissement."],
          ["Alistar", "Il résiste à la peur pendant son ultime. Boîtes avant, pas pendant."],
          ["Leona", "Elle plonge sur toi. Mur de boîtes devant ton tireur."],
          ["Nautilus", "Son crochet passe par-dessus tes boîtes. Reste derrière tes sbires."]
        ],
        easy: [
          ["Sona", "Elle est fragile : couteau et boîtes sur son chemin."],
          ["Yuumi", "Elle est accrochée : boîtes sur son tireur pour l'isoler."],
          ["Soraka", "Elle doit avancer pour soigner : boîtes devant elle."],
          ["Lux", "Elle est lente : couteau puis boîte quand elle avance."],
          ["Seraphine", "Elle a peu de fuite : boîtes sur sa route."]
        ]
      },
      synergy: [
        ["Caitlyn", "Ses pièges et tes boîtes : un buisson infranchissable."],
        ["Jhin", "Sa racine suit ta peur : enchaîne-les."],
        ["Draven", "Il fonce : tes boîtes couvrent son retrait."],
        ["Samira", "Tes peurs retiennent : elle termine son combo."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : les boîtes brûlent leurs PV."],
        ["Pour le harcèlement", [4645], "Flamme-ombre : couteau et boîtes plus forts."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie à leur plongée."],
        ["Contre une équipe qui soigne", [3165], "Morellonomicon : anti-soin sur boîtes et couteau."]
      ],
      teamfight: "Prépare un mur de boîtes avant le combat sur leur chemin. Reste près de ton tireur. Envoie le clone sur le premier plongeur pour ajouter trois boîtes, et fuis avec A si on te cible.",
      mistakes: {
        deb: [
          ["Boîtes loin de ton tireur", "Pose-les entre lui et l'ennemi."],
          ["Mana vidé au couteau", "Les boîtes coûtent cher : garde du mana pour elles."],
          ["Avancer seul", "Laisse tes boîtes faire le travail."]
        ],
        adv: [
          ["Boîtes sous balise", "Retire la [[vision]] avant de piéger."],
          ["R pour attaquer", "Garde-le en [[peel]] sur le plongeur."],
          ["Ignorer les balises de contrôle", "Achète-en : elles protègent tes boîtes."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont poser des balises.", "Pose tes boîtes ailleurs, hors de leur vue."],
          ["Ils vont plonger sur ton tireur.", "Boîtes devant lui, clone sur le plongeur."]
        ],
        adv: [
          ["Ils ont du [[CC]] de zone.", "Zhonya et boîtes en arrière."],
          ["Ils ont beaucoup de soins.", "Leurs soins annulent tes dégâts : Morellonomicon tôt."]
        ]
      },
      compact: {
        deb: {
          early: ["Buissons pleins de boîtes", "Couteau sur leur tireur", "Garde ton mana"],
          mid: ["Clone sur ceux qui foncent", "Boîtes au dragon"],
          late: ["Mur de boîtes", "Reste près du tireur"],
          keys: ["Z : boîte qui effraie", "E : couteau qui ralentit", "A : fuite invisible"]
        },
        adv: {
          early: ["Contrôle des buissons", "Poke au couteau", "Mana pour Z"],
          mid: ["Vision au drake", "Liandry en premier"],
          late: ["Mur anti-engage", "R en peel"],
          keys: ["Boîtes empilées", "R ajoute trois boîtes", "Hors de leur vision"]
        }
      }
    }
  }
};
