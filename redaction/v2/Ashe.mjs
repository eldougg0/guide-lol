export default {
  id: 'Ashe',
  roles: {
    adc: {
      identity: {
        deb: "Ashe est une archère de glace : <b>chacune de ses flèches ralentit</b> l'ennemi. Elle peut envoyer son faucon <kbd>E</kbd> voir n'importe où sur la carte, et son ultime <kbd>R</kbd> traverse toute la carte pour <b>étourdir</b> un ennemi. Elle est simple à jouer et très utile à l'équipe.",
        adv: "Tireuse d'utilité : «Tir givrant» rend chaque auto [[slow]], «Flèche de cristal enchantée» est un [[stun]] global dont la durée augmente avec la distance, et «Rapace» donne de la vision gratuite. Sa [[win condition]] : [[kite]] sans fin grâce au [[slow]] et ouvrir les [[teamfight]] avec R. Elle n'a aucune mobilité."
      },
      spells: {
        P: {
          deb: ["Tes attaques ralentissent l'ennemi et font plus mal aux ennemis ralentis. Tu peux donc taper en reculant : l'ennemi n'arrive jamais à te rattraper.", "Rester sur place en tapant : tu ne profites pas du ralentissement. Recule entre deux attaques."],
          adv: ["«Tir givrant» : [[slow]] permanent sur auto, bonus de dégâts sur cible ralentie. Les critiques renforcent le [[slow]] : avec Lame d'infini, il devient un [[CC]] de [[peel]].", "Viser un tank : ton [[slow]] le ralentit mais tes dégâts baissent. [[Kite]] le plongeur, puis tape la cible la plus proche."],
          kw: ["Tape en reculant", "Slow sur chaque attaque"]
        },
        A: {
          deb: ["Après plusieurs attaques, tu peux lancer <kbd>A</kbd> : pendant quelques secondes, tu tires des <b>salves de flèches</b> beaucoup plus vite.", "Le lancer quand tu n'as pas les charges : il ne s'active pas. Regarde l'icône."],
          adv: ["«Concentration du ranger» : 4 charges sur auto, puis salve et AS. Lance-le avant un [[trade]] ou sur une tour pour un [[burst]] de dégâts.", "Le garder pour la vague : c'est ton spike de [[trade]]."],
          kw: ["A : salves rapides", "A avant l'échange"]
        },
        Z: {
          deb: ["Tu tires un éventail de flèches qui ralentissent. Ça touche l'ennemi même derrière ses sbires.", "Le lancer en ligne droite à travers les sbires : il s'arrête sur eux."],
          adv: ["«Salve» : cône de [[poke]] qui applique Tir givrant. Lance-le pendant le [[last hit]] adverse.", "Le spam sur la vague : la mana manque pour le [[kite]]."],
          kw: ["Z : éventail qui ralentit", "Poke sur le last hit"]
        },
        E: {
          deb: ["Tu envoies ton faucon voir un endroit lointain : il révèle la zone. Parfait pour regarder un buisson ou le Dragon.", "L'oublier : il est gratuit et recharge souvent."],
          adv: ["«Rapace» : vision gratuite. Envoie-le sur l'objectif avant le combat et dans la jungle ennemie pour [[track]] le jungler.", "Le garder : chaque charge non utilisée est de la vision perdue."],
          kw: ["E : vision gratuite", "Faucon sur objectif"]
        },
        R: {
          deb: ["Tu tires une grande flèche qui traverse <b>toute la carte</b>. Le premier champion touché est étourdi, plus longtemps si la flèche a voyagé loin.", "Le lancer de près : l'étourdissement est court. Tire-le de loin."],
          adv: ["«Flèche de cristal enchantée» : [[stun]] global dont la durée croît avec la distance. Ouvre un [[teamfight]] ou aide une autre lane à [[gank]].", "Le tirer sur une cible derrière un tank : le tank l'intercepte."],
          kw: ["R de loin : long stun", "Engage depuis la distance"]
        }
      },
      links: {
        deb: "Toutes tes flèches ralentissent : tape en reculant. Ton éventail <kbd>Z</kbd> ralentit aussi, et ton ultime <kbd>R</kbd> étourdit. Ton faucon <kbd>E</kbd> t'aide à voir le danger.",
        adv: "Tir givrant amplifie tous les dégâts sur les cibles ralenties : Z et R préparent les salves de A. E donne la vision pour un R lancé du [[brouillard de guerre]]."
      },
      combos: [
        { n: 'Échange', k: 'Z AA A', deb: "Éventail <kbd>Z</kbd>, attaque, puis <kbd>A</kbd> pour les salves.", adv: "Z pendant son [[last hit]], auto, A : [[trade]] court." },
        { n: 'Engage', k: 'R Z A', deb: "Ultime <kbd>R</kbd> sur l'ennemi, éventail <kbd>Z</kbd>, salves <kbd>A</kbd>.", adv: "R de loin, Z, A : la cible est ralentie et étourdie." },
        { n: 'Kite', k: 'AA AA', deb: "Attaque, recule, attaque, recule.", adv: "Auto, mouvement, auto : le [[slow]] fait le reste." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte derrière ton support. Éventail <kbd>Z</kbd> sur l'ennemi qui s'approche."],
          ["Niveau 6", "Ton ultime peut aider une autre ligne : tire-le de loin."],
          ["Après 14:00", "Faucon sur le Dragon avant le combat."],
          ["Fin de partie", "Tape en reculant, ultime pour lancer le combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] avec Z, [[farm]] en priorité."],
          ["6 à 14", "R pour aider mid ou jungle."],
          ["14 à 25", "E sur les objectifs, R pour ouvrir."],
          ["25+", "[[Kite]] la [[frontline]], R sur la cible clé."]
        ]
      },
      waves: [
        ["Contre une lane agressive", "[[Freeze]] près de ta tour."],
        ["Pour prendre la tour", "A sur la tour."],
        ["Avant un objectif", "[[Crash]] puis rotation."]
      ],
      spikes: {
        strong: "Après deux objets : son [[kite]] est imbattable.",
        weak: "Aucune mobilité : elle meurt aux plongeurs.",
        list: [["Premier objet", "Dégâts", 6672], ["Deux objets", "Zone", 3085], ["Niveau 6", "R global"], ["Trois objets", "Critiques", 3031]]
      },
      matchups: {
        hard: [
          ["Draven", "Ses haches font plus mal que tes flèches tôt. Ne [[trade]] pas avant deux objets : [[farm]] avec Z de loin et garde R pour son [[all-in]]."],
          ["Samira", "Elle plonge à travers ton [[slow]] avec son dash et bloque tes flèches avec son vent. Garde R pour le moment où elle entre, pas avant."],
          ["Lucian", "Ses deux dashes le sortent de ton [[slow]] et ses rafales gagnent les échanges courts. Reste derrière tes sbires et Z quand il dash pour [[last hit]]."],
          ["Kalista", "Ses sauts annulent ton [[kite]] et ses lances te harcèlent. [[Freeze]] près de ta tour et attends le niveau 6 pour R son support."],
          ["Caitlyn", "Sa portée dépasse la tienne et ses pièges punissent ton recul. [[Farm]] au bord de la vague, E pour voir son jungler, R pour retourner un [[gank]]."]
        ],
        easy: [
          ["Jinx", "Sans mobilité, elle ne sort jamais de ton [[slow]]. [[Poke]] avec Z sur ses [[last hit]] et R dès qu'elle avance."],
          ["KogMaw", "Immobile et fragile : R de loin sur lui, et il meurt avant de lancer sa rafale."],
          ["Senna", "Elle est lente et fragile : Z sur elle pendant qu'elle récupère ses âmes, puis tes salves A."],
          ["Aphelios", "Aucune fuite : ton R le garde sur place pour ton équipe, et ton [[slow]] l'empêche de changer d'arme en sécurité."],
          ["Twitch", "Il doit s'approcher invisible : E dans les buissons et ton [[slow]] le retient quand il apparaît."]
        ]
      },
      synergy: [
        ["Braum", "Ses coups et tes flèches cumulent ses marques : son étourdissement arrive en deux attaques."],
        ["Leona", "Ton R ouvre de loin, son ultime enchaîne sur la même cible."],
        ["Lulu", "Son bouclier et son ultime te gardent en vie : tu n'as aucune mobilité."],
        ["Thresh", "Sa lanterne te sort des plongeons, et ton [[slow]] lui donne des crochets faciles."]
      ],
      builds: [
        ["Contre des tanks", [3033], "Rappel mortel : pénétration et anti-soin, tes salves A touchent souvent toute la [[frontline]]."],
        ["Contre des assassins", [3026], "Ange gardien : sans dash, tu as besoin d'une seconde vie pour finir le combat."],
        ["Pour les [[teamfight]]", [3085], "Ouragan de Runaan : chaque flèche ralentit plusieurs cibles, ton équipe rattrape tout le monde."],
        ["Pour le [[kite]] et les dégâts", [3031], "Lame d'infini : tes critiques ne font pas plus de dégâts, mais leur [[slow]] devient énorme."]
      ],
      teamfight: "Envoie le faucon sur la zone du combat, puis ouvre avec R depuis le [[brouillard de guerre]] sur la cible qui compte (le carry ou le plongeur). Ensuite, tape la cible la plus proche en reculant : ton [[slow]] protège ton équipe autant que tes dégâts.",
      mistakes: {
        deb: [
          ["Taper sans bouger", "Ton ralentissement ne sert que si tu recules entre deux attaques. Attaque, clic derrière toi, attaque."],
          ["Tirer l'ultime de près", "Plus la flèche voyage, plus l'étourdissement dure. Tire-la de loin ou depuis une autre ligne."],
          ["Oublier le faucon", "Il est gratuit : envoie-le dans un buisson ou au Dragon avant d'avancer."]
        ],
        adv: [
          ["R derrière la [[frontline]]", "Le premier champion touché l'intercepte. Vise un angle où le carry est exposé."],
          ["A gâché sur la vague", "Garde les salves pour un [[trade]] ou une tour, pas pour un [[last hit]]."],
          ["Avancer sans vision", "Sans dash, la moindre embuscade te tue : E avant chaque rotation."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi parce que tu ne peux pas t'enfuir.", "Recule en tapant : chaque flèche les ralentit."],
          ["Ils vont se cacher derrière leurs tanks.", "Tape le plus proche et garde ton ultime pour le plongeur."]
        ],
        adv: [
          ["Ils [[dive]] avec plusieurs plongeurs.", "R sur le premier, Ange gardien, et [[kite]] vers ton équipe."],
          ["Ils évitent ton R en restant derrière leur [[frontline]].", "R pour aider une autre lane : une flèche globale crée un [[pick]] ailleurs."]
        ]
      },
      compact: {
        deb: {
          early: ["Tape en reculant", "Éventail qui ralentit", "Derrière ton support"],
          mid: ["Faucon sur le Dragon", "Ultime de loin"],
          late: ["Ultime pour engager", "Tape le plus proche"],
          keys: ["Chaque flèche ralentit", "R de loin", "E : vision gratuite"]
        },
        adv: {
          early: ["Poke Z sur last hit", "Farm en priorité", "Freeze si agressée"],
          mid: ["R pour aider", "E sur l'objectif"],
          late: ["Kite la frontline", "R sur la cible clé"],
          keys: ["Slow = dégâts bonus", "R long = long stun", "Runaan pour TF"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Ashe aide son tireur à distance. Son éventail <kbd>Z</kbd> ralentit et blesse les ennemis de loin, son faucon <kbd>E</kbd> donne de la vision partout, et sa flèche <kbd>R</kbd> étourdit un ennemi pour lancer le combat. Tu ne prends pas l'or des sbires : tu laisses ton tireur les finir.",
        adv: "Support de [[poke]] et d'[[engage]] à distance : «Salve» [[poke]] en cône, «Rapace» fournit une vision que les autres supports paient en balises, et «Flèche de cristal enchantée» ouvre les [[all-in]] de botlane depuis l'écran d'à côté. Sa [[win condition]] : user la lane avec Z, puis R pour un 2v2 gagné ; Mandat impérial transforme chaque [[slow]] en dégâts pour l'équipe."
      },
      spells: {
        P: {
          deb: ["Tes attaques ralentissent. En support, tape le tireur ennemi quand il vient finir un sbire : il est ralenti et ton tireur peut le toucher.", "Taper les sbires : tu voles l'or de ton tireur et tu pousses la ligne."],
          adv: ["«Tir givrant» : en support, ton auto sur l'ADC ennemi au moment de son [[last hit]] le ralentit et donne une ouverture à ton ADC. Avec Mandat impérial, le [[slow]] marque la cible pour ton équipe.", "Autos sur la vague par réflexe : tu [[push]] et tu exposes ton ADC aux [[ganks|gank]]."],
          kw: ["Tape le tireur ennemi", "Pas de sbires"]
        },
        A: {
          deb: ["Tes salves sont moins importantes en support : garde-les pour un vrai combat contre les deux ennemis.", "Les lancer sur les sbires : tu pousses la ligne pour rien."],
          adv: ["«Concentration du ranger» : utile seulement en [[all-in]], quand ton ADC suit. Monte-le en dernier.", "Le monter tôt : tu perds le [[poke]] de Z et la vision de E."],
          kw: ["Salves en vrai combat", "Monte-le en dernier"]
        },
        Z: {
          deb: ["Ton sort principal en support : l'éventail touche les ennemis de loin et les ralentit. Tire-le quand le tireur ennemi s'approche d'un sbire.", "Le tirer à travers la vague entière : il s'arrête sur les sbires. Vise par le côté."],
          adv: ["«Salve» : ta source de [[poke]], maxée en premier. Lance-la sur l'ADC qui [[last hit]] : il choisit entre l'or et la vie.", "La spammer sans regarder la mana : sans mana, plus de [[poke]] ni de R. Deux salves par vague."],
          kw: ["Z sur son last hit", "Max Z en premier"]
        },
        E: {
          deb: ["Ton faucon remplace une partie des balises : envoie-le dans la rivière pour voir le jungler ennemi arriver, ou dans un buisson.", "L'oublier : c'est ta vision gratuite."],
          adv: ["«Rapace» : vision gratuite à longue portée. Avant chaque [[all-in]], vérifie la rivière ; avant un Dragon, pose-le sur la fosse.", "Le garder pour un objectif lointain alors que la rivière est noire : ton ADC meurt au [[gank]]."],
          kw: ["Faucon dans la rivière", "Vision avant all-in"]
        },
        R: {
          deb: ["Ta flèche étourdit le premier ennemi touché. En support, lance-la sur le tireur ennemi quand ton tireur est prêt, ou sur un ennemi d'une autre ligne pour aider.", "La tirer quand ton tireur est loin : l'ennemi est étourdi mais personne ne tape."],
          adv: ["«Flèche de cristal enchantée» : [[engage]] de botlane ou aide à une autre lane. Tire-la depuis le [[brouillard de guerre]] derrière la vague : la durée augmente avec la distance.", "R sur le support tank : il est fait pour l'encaisser. Vise l'ADC ou le mage."],
          kw: ["R quand ton tireur suit", "Vise l'ADC ennemi"]
        }
      },
      links: {
        deb: "En support, ton éventail <kbd>Z</kbd> ralentit le tireur ennemi, puis ta flèche <kbd>R</kbd> l'étourdit : ton tireur a tout le temps de taper. Ton faucon <kbd>E</kbd> te dit si le jungler ennemi arrive avant de te lancer.",
        adv: "E vérifie la rivière, Z use l'ADC, R verrouille quand ses PV sont bas : chaque [[slow]] déclenche Mandat impérial pour ton ADC. Le [[poke]] prépare l'[[all-in]] sans jamais te mettre au contact."
      },
      combos: [
        { n: 'Poke en ligne', k: 'Z AA', deb: "Éventail <kbd>Z</kbd> sur le tireur ennemi, puis une attaque.", adv: "Z sur le [[last hit]] adverse, auto : [[slow]] et Mandat impérial pour ton ADC." },
        { n: 'Engage de loin', k: 'E R Z', deb: "Faucon <kbd>E</kbd> dans la rivière, flèche <kbd>R</kbd> sur le tireur ennemi, éventail <kbd>Z</kbd>.", adv: "E pour vérifier le jungler, R du [[brouillard de guerre]], Z pendant le [[stun]]." },
        { n: 'Aide à une autre ligne', k: 'R', deb: "Quand ton jungler attaque le milieu, tire ta flèche <kbd>R</kbd> depuis le bas.", adv: "R [[crossmap]] sur la cible du [[gank]] : la distance allonge le [[stun]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tape le tireur ennemi avec <kbd>Z</kbd> quand il vient finir un sbire. Ne tape pas les sbires."],
          ["Niveaux 4 à 6", "Envoie ton faucon dans la rivière pour voir le jungler ennemi."],
          ["Niveau 6", "Flèche <kbd>R</kbd> sur le tireur ennemi quand il a peu de vie et que ton tireur est prêt."],
          ["Après 14:00", "Faucon sur le Dragon, flèche pour lancer le combat."]
        ],
        adv: [
          ["0 à 6", "Max Z, [[poke]] sur chaque [[last hit]]. Pas d'autos sur la vague."],
          ["6 à 14", "R pour les [[all-in]] de botlane et pour aider mid. E avant chaque [[trade]]."],
          ["14 à 25", "Mandat impérial et vision : [[pick]] avec R avant les objectifs."],
          ["25+", "Reste derrière, R sur la cible exposée, Z pour [[peel]]."]
        ]
      },
      waves: [
        ["Pour ne pas pousser", "Aucune auto sur les sbires : ton ADC contrôle la vague, toi la vie de l'ennemi."],
        ["Avant un [[all-in]]", "Laisse la vague arriver près de ta tour, faucon dans la rivière, puis R."],
        ["Pour un [[roam]]", "Laisse ton ADC sur une vague qui pousse vers lui, et R à distance plutôt que de marcher."]
      ],
      spikes: {
        strong: "Niveau 6 et Mandat impérial : chaque [[slow]] devient des dégâts pour ton ADC.",
        weak: "Contre les supports qui engagent : elle n'a aucune fuite.",
        list: [["Niveau 2", "Z : poke"], ["Niveau 6", "R : engage"], ["Premier objet", "Slow = dégâts alliés", 4005], ["Deux objets", "Bouclier de groupe", 3190]]
      },
      matchups: {
        hard: [
          ["Leona", "Son engage te colle et tu n'as pas de fuite. Reste derrière ton ADC et garde R pour l'immobiliser à son arrivée."],
          ["Nautilus", "Son crochet t'attrape et tu n'as aucun dash. Reste derrière tes sbires, Z par le côté, et R sur lui quand il atterrit sur ton ADC."],
          ["Blitzcrank", "Son grappin te sort de la vague et tu meurs. Ne quitte jamais l'abri de tes sbires ; le faucon montre s'il se cache dans un buisson."],
          ["Pyke", "Il disparaît pour te harponner depuis un buisson. Faucon dans le buisson avant de [[poke]], et Z pendant sa charge pour le ralentir."],
          ["Rakan", "Il entre et ressort avec ses sauts. Garde R pour le moment où il revient vers son ADC : sa sortie est coupée."]
        ],
        easy: [
          ["Sona", "Fragile et lente : ton Z la touche hors de sa portée. Use-la avant le niveau 6, puis R avant son ultime."],
          ["Soraka", "Elle doit s'avancer pour soigner son ADC : Z quand elle entre en portée, R si elle n'a plus de vie."],
          ["Yuumi", "Accrochée à son ADC, elle ne peut pas bloquer ton Z : [[poke]] l'ADC sans arrêt, il n'a que ses soins."],
          ["Nami", "Ton Z porte plus loin que ses sorts : [[poke]] et esquive sa bulle de côté."],
          ["Senna", "Lente et fragile : Z quand elle ramasse une âme, et ton [[slow]] la garde dans le combat."]
        ]
      },
      synergy: [
        ["Jhin", "Ses pièges et son tir lent touchent à coup sûr une cible ralentie par Z ou étourdie par ton R."],
        ["Caitlyn", "Pose sa cible sur ton R : la cible étourdie marche dans ses pièges, et ses tirs à la tête font le reste."],
        ["Varus", "Deux [[engage]] à distance : ton R puis sa chaîne enchaînent deux contrôles sans jamais entrer au contact."],
        ["MissFortune", "Ton R étourdit le groupe le temps de son ultime, et ton [[slow]] les garde dans la zone."]
      ],
      builds: [
        ["Contre des plongeurs sur ton ADC", [3109], "Vœu du chevalier : tu prends une partie des dégâts à sa place, sans devoir entrer au contact."],
        ["Contre beaucoup d'AD", [3110], "Cœur gelé : réduit leur vitesse d'attaque autour de toi et t'évite de mourir au premier plongeon."],
        ["Ton équipe manque d'[[engage]]", [2065], "Chant de guerre de Shurelya : la vitesse donnée suit ton R pour arriver sur la cible avant la fin du [[stun]]."],
        ["Compo à dégâts lourds", [4005], "Mandat impérial : chaque Z ou auto qui ralentit marque la cible, ton ADC déclenche les dégâts bonus."]
      ],
      teamfight: "Reste derrière ton équipe. R sur la cible exposée, Z sur le groupe, faucon pour la vision.",
      mistakes: {
        deb: [
          ["Taper les sbires", "Tu voles l'or de ton tireur."],
          ["Avancer sans vision", "Faucon dans la rivière avant."],
          ["Flèche sans ton tireur", "Attends qu'il soit prêt."]
        ],
        adv: [
          ["R sur le support tank", "Il est fait pour l'encaisser et ton ADC ne le tuera pas. Vise l'ADC ou le mage."],
          ["Max A trop tôt", "Les salves ne servent qu'en [[all-in]] ; Z est ton [[poke]] et ta source de [[slow]] : max Z d'abord."],
          ["Z en spam", "Sans mana, plus de R au moment de l'[[all-in]]. Deux salves par vague, pas plus."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te sauter dessus car tu es fragile.", "Reste derrière ton tireur."],
          ["Ils vont se cacher derrière leurs sbires.", "Vise par le côté."]
        ],
        adv: [
          ["Leur support [[engage]] sur toi parce que tu es la cible la plus fragile.", "Garde R pour son arrivée et reste derrière ton ADC, pas à côté."],
          ["Ils jouent [[poke]] à plus longue portée que ton Z.", "Faucon et R depuis le [[brouillard de guerre]] : force l'[[all-in]] avant d'être trop bas."]
        ]
      },
      compact: {
        deb: {
          early: ["Z sur le tireur ennemi", "Pas de sbires", "Faucon dans la rivière"],
          mid: ["Flèche quand tireur prêt", "Faucon sur le Dragon"],
          late: ["Reste derrière", "Flèche sur cible exposée"],
          keys: ["Z puis R", "Faucon = vision", "Laisse les sbires"]
        },
        adv: {
          early: ["Max Z, poke last hit", "E avant all-in", "Pas d'autos sur vague"],
          mid: ["R du brouillard", "R crossmap"],
          late: ["Peel avec Z", "R sur la cible exposée"],
          keys: ["Mandat sur chaque slow", "R pas sur le tank", "Vision gratuite E"]
        }
      }
    }
  }
};
