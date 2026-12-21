export default {
  id: 'Galio',
  roles: {
    mid: {
      identity: {
        deb: "Galio est une grande statue qui protège ses alliés. Il est très <b>solide contre les mages</b>. Son ultime <kbd>R</kbd> le fait <b>voler jusqu'à un allié</b> n'importe où sur la carte pour l'aider. Son <kbd>Z</kbd> <b>provoque</b> les ennemis proches : ils sont obligés de venir le taper.",
        adv: "Tank-mage anti-AP et de [[roam]] : «Bouclier de Durand» donne une réduction de dégâts magiques passive et une provocation de zone, «Entrée héroïque» atterrit sur un allié avec un bouclier magique pour toute la zone et un [[knock-up]]. «Vents de guerre» assure le [[waveclear]]. Sa [[win condition]] : [[push]] vite la vague, puis R sur les [[skirmish]] alliés de la carte pour transformer chaque combat en victoire."
      },
      spells: {
        P: {
          deb: ["Toutes les quelques secondes, ta prochaine attaque frappe <b>autour de toi</b> avec de gros dégâts magiques.", "Oublier cette attaque : place une attaque dès qu'elle est prête, sur l'ennemi ou sur la vague."],
          adv: ["«Frappe colossale» : auto de zone périodique (réduite par chaque sort lancé). Elle donne du [[waveclear]] et des dégâts au contact après E.", "Enchaîner les sorts sans auto : tu perds une bonne partie de tes dégâts."],
          kw: ["Attaque de zone régulière", "Place-la vite"]
        },
        A: {
          deb: ["Tu lances deux rafales de vent qui se rejoignent en une <b>tornade</b>. Elle fait des dégâts sur la durée et tue vite les sbires.", "La lancer sur un ennemi qui bouge : la tornade reste au même endroit."],
          adv: ["«Vents de guerre» : deux projectiles qui convergent en tornade de dégâts en % de PV. Ton outil de [[waveclear]] et de [[poke]] avant les [[roams|roam]].", "A sur le champion sans [[CC]] : il sort de la tornade."],
          kw: ["A : tornade", "Tue vite les sbires"]
        },
        Z: {
          deb: ["Tu prends une posture de défense : tu prends <b>moins de dégâts</b>. Quand tu relâches, les ennemis proches sont <b>provoqués</b> : ils doivent venir te taper.", "Relâcher trop vite : plus tu charges, plus la zone de provocation est grande."],
          adv: ["«Bouclier de Durand» : réduction passive de dégâts magiques, canalisation de réduction de dégâts, puis provocation en zone selon la charge. Anti-assassin : provoque celui qui plonge sur ton carry.", "Z chargé à pleine durée contre un [[burst]] rapide : il arrive avant ta provocation."],
          kw: ["Z : moins de dégâts", "Relâche : provocation"]
        },
        E: {
          deb: ["Tu recules d'un pas puis tu <b>charges</b> : le premier ennemi touché est projeté en l'air.", "La lancer à travers les sbires : tu t'arrêtes sur le premier."],
          adv: ["«Horion de la justice» : charge qui [[knock-up]] le premier champion. Entrée de combo E → Z, ou fuite dans un mur fin.", "E sur un sbire de la vague : la charge s'arrête et tu restes au milieu."],
          kw: ["E : charge", "Projette le premier"]
        },
        R: {
          deb: ["Tu choisis un allié, n'importe où sur la carte. Après quelques secondes, tu <b>atterris</b> sur lui : les ennemis autour sont projetés en l'air, et tes alliés reçoivent un bouclier.", "Le lancer quand l'allié est déjà mort : regarde la carte et lance-le dès que le combat commence."],
          adv: ["«Entrée héroïque» : bouclier magique aux alliés de la zone pendant la canalisation, puis atterrissage avec [[knock-up]]. Ton atout pour transformer un [[skirmish]] lointain en victoire.", "R sur un allié qui va mourir dans les 2 secondes : la zone part avec lui."],
          kw: ["R : vole vers un allié", "Bouclier et projection"]
        }
      },
      links: {
        deb: "Charge <kbd>E</kbd> sur l'ennemi, puis provocation <kbd>Z</kbd> : il est obligé de venir te taper. Tornade <kbd>A</kbd> sur lui. Ton ultime <kbd>R</kbd> te fait arriver dans les combats de tes alliés.",
        adv: "E ([[knock-up]]) → Z (provocation) → A (tornade sur cible fixe) → auto de zone. R vers un allié engagé : atterrissage, puis Z et E."
      },
      combos: [
        { n: 'Engage', k: 'E Z A AA', deb: "Charge <kbd>E</kbd>, provocation <kbd>Z</kbd>, tornade <kbd>A</kbd>, attaque.", adv: "E, Z (provocation), A, auto de zone." },
        { n: 'Flash provocation', k: 'Z FL', deb: "Charge ton <kbd>Z</kbd>, puis Flash au milieu d'eux et relâche.", adv: "Z chargé, Flash, relâche : provocation surprise." },
        { n: 'Arrivée', k: 'R Z E', deb: "Ultime <kbd>R</kbd> sur un allié, puis provocation et charge.", adv: "R, atterrissage, Z puis E sur le carry." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec ta tornade <kbd>A</kbd>. Tu prends peu de dégâts des mages."],
          ["Niveaux 4 à 6", "Pousse la vague vite pour pouvoir bouger."],
          ["Niveau 6", "Regarde la carte : quand un allié combat, ultime <kbd>R</kbd> sur lui."],
          ["Après 14:00", "Va aider partout avec ton ultime. Provoque les assassins qui attaquent tes alliés."]
        ],
        adv: [
          ["0 à 6", "[[Waveclear]] A, [[farm]] contre les mages."],
          ["6 à 14", "[[Push]] puis R sur chaque [[skirmish]] allié."],
          ["14 à 25", "[[Engage]] E → Z avant les objectifs."],
          ["25+", "[[Peel]] pour le carry ou engage avec Flash-Z."]
        ]
      },
      waves: [
        ["Pour bouger", "Pousse avec A et l'attaque de zone, puis regarde la carte."],
        ["Contre un assassin AD", "Laisse la vague près de ta tour : tu n'as pas de défense contre l'AD."],
        ["Avant un [[roam]]", "[[Crash]] la vague sous la tour ennemie."]
      ],
      spikes: {
        strong: "Niveau 6 (R) et contre les compos AP.",
        weak: "Contre les assassins AD et en [[lane]] contre les [[poke]] AD.",
        list: [["Niveau 6", "R : partout"], ["Premier objet", "Brûle autour", 6664], ["Deux objets", "Survit au focus", 3157], ["Trois objets", "Très solide AP", 4401]]
      },
      matchups: {
        hard: [
          ["Zed", "Ses dégâts physiques ignorent ta réduction magique et il te tue au contact. Laisse la vague près de ta tour et achète Coques en acier."],
          ["Naafiri", "Ses dégâts physiques et ses chiens ignorent ta réduction magique, et elle saute sur toi. Achète Coques en acier et garde E pour la projeter quand elle bondit."],
          ["Qiyana", "Elle est AD et t'étourdit contre les murs. Évite les murs et garde E pour sa charge."],
          ["Yasuo", "Son mur de vent bloque ta tornade. Attends qu'il le lance, et provoque-le au contact."],
          ["Kassadin", "Il te dépasse en fin de partie. Mets-lui la pression tôt avec des [[roams|roam]] à deux."]
        ],
        easy: [
          ["Syndra", "Ses dégâts magiques sont réduits par ton passif : tu [[farm]] sans risque, et ta charge l'atteint."],
          ["Lux", "Ses sorts magiques te font peu : E sur elle quand son immobilisation part ailleurs."],
          ["Veigar", "Sa cage est lente : charge E sur lui avant qu'elle ne se ferme."],
          ["Annie", "Son [[burst]] magique est réduit : provoque-la quand elle s'approche."],
          ["Lissandra", "Ses sorts te font peu : tu pousses plus vite et tu arrives avant elle avec R."]
        ]
      },
      synergy: [
        ["Camille", "Son grappin et son ultime ouvrent le combat : ton R arrive sur elle."],
        ["Nocturne", "Son ultime plonge loin : ton R arrive sur lui avec un bouclier."],
        ["JarvanIV", "Son arène fige : ton atterrissage touche tout le monde."],
        ["Shen", "Vos deux ultimes globaux arrivent ensemble sur la même ligne."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : ta réduction est magique, compense l'AD."],
        ["Contre une équipe AP", [4401], "Force de la nature : avec ton passif, les mages ne te tuent plus."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis après ta provocation."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : tes boucliers et soins tiennent."]
      ],
      teamfight: "Reste devant ou à côté de ton carry. Provoque les plongeurs avec Z, charge E sur le carry ennemi, ou R sur l'allié qui engage.",
      mistakes: {
        deb: [
          ["Ultime trop tard", "Lance-le dès que le combat commence : l'atterrissage prend quelques secondes."],
          ["Rester sur ta ligne", "Ton ultime sert à aider partout : regarde la carte."],
          ["Charge à travers les sbires", "Tu t'arrêtes sur le premier : vise une ligne libre."]
        ],
        adv: [
          ["Z chargé contre un [[burst]] rapide", "Relâche plus tôt pour une provocation plus courte mais à temps."],
          ["[[Roam]] sans [[crash]]", "Tu perds la vague et l'or."],
          ["R sur un allié condamné", "La zone part avec lui : vise l'allié qui survit au moins 2 secondes."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont jouer des assassins physiques.", "Achète Coques en acier et reste près de ta tour."],
          ["Ils vont s'écarter de ton atterrissage.", "Lance-le quand ils sont occupés à combattre."]
        ],
        adv: [
          ["Ils jouent AD : ta réduction magique ne sert pas.", "Coques en acier, et laisse la vague venir à ta tour."],
          ["Ils jouent AP : tu es presque intuable.", "Force de la nature, et entre en premier dans leur groupe."]
        ]
      },
      compact: {
        deb: {
          early: ["Tornade sur les sbires", "Pousse vite", "Regarde la carte"],
          mid: ["Ultime sur l'allié en combat", "Provoque les assassins"],
          late: ["Devant ton tireur", "Charge sur leur carry"],
          keys: ["Z : provocation", "E : charge", "R : vole vers un allié"]
        },
        adv: {
          early: ["Waveclear A", "Farm contre mages", "Crash puis roam"],
          mid: ["R sur chaque skirmish", "Rayonnement du vide d'abord"],
          late: ["Flash puis Z", "Peel le carry"],
          keys: ["E puis Z", "R dès le combat", "Coques contre AD"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Galio protège son tireur et <b>engage</b> les combats. Sa charge <kbd>E</kbd> projette en l'air et sa provocation <kbd>Z</kbd> force les ennemis à venir le taper. Son ultime <kbd>R</kbd> le fait voler vers un allié en combat, même loin.",
        adv: "Support d'[[engage]] et de [[peel]] anti-AP : E → Z bloque l'ADC adverse pour ton ADC, Z en [[peel]] arrête les plongeurs. «Entrée héroïque» sert aux [[skirmish]] du mid et de la jungle. Sa [[win condition]] : [[roam]] et R sur les [[skirmish]], et protéger le carry contre les mages et assassins AP."
      },
      spells: {
        P: {
          deb: ["Toutes les quelques secondes, ton attaque frappe autour de toi. En support, utilise-la sur l'ennemi, pas sur les sbires.", "La lancer sur la vague : l'or des sbires est pour ton tireur."],
          adv: ["«Frappe colossale» : [[poke]] au contact après E. Évite de toucher la vague en [[lane]].", "Auto de zone sur la vague : tu voles des [[last hit]]."],
          kw: ["Attaque de zone", "Pas sur la vague"]
        },
        A: {
          deb: ["Tornade de vent : en support, garde-la pour l'ennemi immobilisé.", "La lancer sur les sbires : tu pousses la vague sans le vouloir."],
          adv: ["«Vents de guerre» : dégâts de suivi après E ou Z ; évite le [[push]] involontaire.", "A en [[poke]] sur la vague : ton ADC perd le contrôle de la ligne."],
          kw: ["A après contrôle", "Pas sur les sbires"]
        },
        Z: {
          deb: ["Posture de défense, puis <b>provocation</b> : les ennemis proches viennent te taper au lieu de taper ton tireur.", "La garder pour attaquer : elle sert surtout à protéger ton tireur."],
          adv: ["«Bouclier de Durand» : [[peel]] contre les plongeurs (provocation), ou suite d'[[engage]] après E.", "Z sans être entre l'ennemi et ton ADC : la provocation ne protège personne."],
          kw: ["Z : protège ton tireur", "Provoque le plongeur"]
        },
        E: {
          deb: ["Charge : le premier ennemi touché est projeté en l'air. Attaque le tireur ennemi quand ton tireur est prêt.", "Charger quand ton tireur est loin : tu es seul."],
          adv: ["«Horion de la justice» : [[engage]] niveau 2 depuis le buisson, ou fuite dans un mur.", "E à travers la vague : tu t'arrêtes sur un sbire."],
          kw: ["E : engage", "Ton tireur proche"]
        },
        R: {
          deb: ["Tu voles vers un allié n'importe où : bouclier pour tes alliés et projection en l'air à l'arrivée. En support, aide le mid et la jungle.", "Le garder trop longtemps : utilise-le à chaque combat d'allié."],
          adv: ["«Entrée héroïque» : [[skirmish]] du mid et du jungler ; en [[teamfight]], R sur l'allié engagé pour un [[knock-up]] de zone.", "R loin pendant que ton ADC est menacé : il reste sans [[peel]]."],
          kw: ["R : aide un allié", "Pas si ton tireur est seul"]
        }
      },
      links: {
        deb: "Charge <kbd>E</kbd> sur le tireur ennemi, provocation <kbd>Z</kbd> : ton tireur le tape. Si un ennemi plonge sur ton tireur, provocation. Ultime <kbd>R</kbd> pour aider ailleurs.",
        adv: "E → Z → A pour l'[[engage]] ; Z seul en [[peel]]. R pour les [[skirmish]] du mid et de la jungle, et pour l'[[engage]] de [[teamfight]]."
      },
      combos: [
        { n: 'Engage niveau 2', k: 'E Z A', deb: "Charge, provocation, tornade : ton tireur tape.", adv: "E, Z, A : ton ADC suit." },
        { n: 'Protection', k: 'Z', deb: "Un ennemi saute sur ton tireur : provocation <kbd>Z</kbd>.", adv: "Z en [[peel]] contre le plongeur." },
        { n: 'Aide', k: 'R Z', deb: "Ultime sur un allié en combat, provocation.", adv: "R, atterrissage, Z sur le groupe." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 2", "Ne tue pas les sbires. Au niveau 2, charge sur le tireur ennemi."],
          ["Niveaux 3 à 6", "Pose des balises. Protège ton tireur avec ta provocation."],
          ["Niveau 6", "Ultime pour aider le mid et la jungle."],
          ["Après 14:00", "Reste avec ton tireur, provoque les plongeurs."]
        ],
        adv: [
          ["0 à 3", "[[Engage]] niveau 2."],
          ["3 à 6", "Vision et [[roam]] mid."],
          ["6 à 14", "R sur les [[skirmish]]."],
          ["14+", "[[Peel]] et [[engage]] Flash-Z."]
        ]
      },
      waves: [
        ["Niveau 2", "Engage quand ton tireur prend le niveau 2 en premier."],
        ["Avant un [[roam]]", "[[Crash]] la vague avec ton tireur."],
        ["Contre un engage", "Reste près de ton tireur avec Z prêt."]
      ],
      spikes: {
        strong: "Niveau 2 et niveau 6.",
        weak: "Contre les supports de [[poke]] AD.",
        list: [["Niveau 2", "Engage"], ["Niveau 6", "R : partout"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109]]
      },
      matchups: {
        hard: [
          ["Pyke", "Ses dégâts physiques ignorent ta réduction magique, et il te frappe après ta provocation. Reste près de ton tireur et garde E pour son harpon."],
          ["Senna", "Elle te tape de loin avec des dégâts physiques. Engage seulement avec ton jungler."],
          ["Thresh", "Son crochet t'attrape avant ta charge. Esquive-le et engage quand il l'a lancé."],
          ["Nautilus", "Son crochet et son ultime te bloquent. Garde Z pour répondre à son engage."],
          ["Janna", "Son tourbillon et son repoussement annulent ta charge. Attends son A avant d'engager."]
        ],
        easy: [
          ["Lux", "Ses sorts magiques te font peu : charge E quand son immobilisation part ailleurs."],
          ["Zyra", "Ses dégâts magiques sont réduits : provoque-la avec ses plantes autour."],
          ["Karma", "Son [[poke]] magique te fait peu : engage sur elle au niveau 2."],
          ["Brand", "Sa zone de feu te fait peu : charge sur lui, il n'a pas de fuite."],
          ["Velkoz", "Lent et sans fuite : E et Z, ton tireur finit."]
        ]
      },
      synergy: [
        ["Jinx", "Elle n'a pas de fuite : ta provocation arrête les plongeurs avant qu'ils ne l'atteignent."],
        ["Kaisa", "Elle plonge avec son ultime : ton R atterrit sur elle avec un bouclier magique."],
        ["Samira", "Ta projection en l'air lui donne le temps de monter son style pour l'ultime."],
        ["Draven", "Pendant ta provocation, l'ennemi est fixe : ses haches tombent sans qu'il ait à bouger."]
      ],
      builds: [
        ["Contre une équipe AP", [4401], "Force de la nature : avec ton passif, les mages ne te font presque rien."],
        ["Pour protéger le carry", [3109], "Vœu du chevalier : tu encaisses à sa place."],
        ["Avec un carry qui tape", [3050], "Convergence de Zeke : bonus de dégâts pour ton tireur."],
        ["Contre une équipe AD", [3047], "Coques en acier : ta réduction est magique, compense l'AD."]
      ],
      teamfight: "Reste près de ton carry. Provoque les plongeurs avec Z, ou engage avec E → Z sur leur [[backline]] quand ton équipe est prête.",
      mistakes: {
        deb: [
          ["Tuer les sbires", "L'or va à ton tireur : tape seulement l'ennemi."],
          ["Engager sans ton tireur", "Il doit être à côté pour taper."],
          ["Ultime loin quand ton tireur est menacé", "Il reste seul : protège-le d'abord."]
        ],
        adv: [
          ["Z mal placé", "La provocation touche autour de toi : place-toi entre la menace et ton carry avant de relâcher."],
          ["Roam sans [[crash]]", "Ton ADC se retrouve seul avec la vague qui revient : pousse-la d'abord sous leur tour."],
          ["E dans la vague", "La charge s'arrête sur le premier sbire : passe par le côté pour une ligne libre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur ton tireur.", "Reste à côté de lui et provoque-les avec <kbd>Z</kbd> quand ils arrivent."],
          ["Ils vont te taper de loin pour t'empêcher d'approcher.", "Attends ton jungler pour engager à deux."]
        ],
        adv: [
          ["Ils jouent AD : ta réduction magique ne sert pas.", "Coques en acier, et joue en [[peel]] plutôt qu'en [[engage]]."],
          ["Ils jouent AP : tu es presque intuable.", "Force de la nature, et engage en premier sur leur mage."]
        ]
      },
      compact: {
        deb: {
          early: ["Ne tue pas les sbires", "Charge au niveau 2", "Balises dans les buissons"],
          mid: ["Ultime pour aider", "Protège ton tireur"],
          late: ["Provoque les plongeurs", "Charge sur leur carry"],
          keys: ["Z protège ton tireur", "E pour engager", "R aide les alliés"]
        },
        adv: {
          early: ["Engage niveau 2", "Roam mid", "Vision de rivière"],
          mid: ["R sur skirmish", "Iron Solari d'abord"],
          late: ["Peel avec Z", "Flash puis Z"],
          keys: ["E puis Z", "Z entre menace et carry", "Force contre AP"]
        }
      }
    }
  }
};
