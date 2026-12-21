export default {
  id: 'Heimerdinger',
  roles: {
    top: {
      identity: {
        deb: "Heimerdinger est un petit inventeur qui pose des <b>tourelles</b> <kbd>A</kbd> qui tirent toutes seules. Au top, il en pose 3 devant sa ligne et l'ennemi ne peut plus s'approcher. Sa grenade <kbd>E</kbd> <b>étourdit</b>, et son ultime <kbd>R</kbd> <b>améliore</b> son prochain sort.",
        adv: "Top de zone contre les bruisers au contact : «Tourelle H-28G Évolution» stocke des charges (3 tourelles actives) qui défendent la [[lane]] et tirent un laser chargé. «Grenade électro-tempête CH-2» [[stun]] au centre, «AMÉLIORATION !» renforce le sort suivant (grande tourelle, salve de roquettes, grenades en chaîne). Sa [[win condition]] : rendre la [[lane]] inaccessible avec les tourelles, puis [[split push]] sous protection de ses tourelles."
      },
      spells: {
        P: {
          deb: ["Tu cours plus vite près de tes tours et de tes tourelles.", "L'oublier : reste dans ta zone de tourelles pour courir plus vite."],
          adv: ["«Affinité Hextech» : [[MS]] près des tours alliées et de ses tourelles. Tu sors et rentres de la zone de tourelles plus vite que le bruiser.", "Te battre loin de tes tourelles : tu perds la vitesse et la protection."],
          kw: ["Vitesse près des tourelles", "Reste dans ta zone"]
        },
        A: {
          deb: ["Tu poses une <b>tourelle</b> qui tire sur les ennemis proches. Tu peux en avoir 3. Pose-les dans ta ligne, un peu en arrière, pour défendre.", "Poser les tourelles trop en avant : l'ennemi les détruit avec ses sbires."],
          adv: ["«Tourelle H-28G Évolution» : charges, 3 tourelles max ; elles priorisent la cible de Heimerdinger et tirent un laser quand elles sont chargées. En [[lane]], triangle de tourelles juste devant ta zone de [[farm]].", "Tourelles en ligne droite : un seul sort de zone les détruit toutes."],
          kw: ["A : pose une tourelle", "3 tourelles max"]
        },
        Z: {
          deb: ["Tu tires des <b>roquettes</b> qui se rejoignent là où est ta souris. Elles font beaucoup de dégâts si toutes touchent.", "Les lancer de loin : plus tu es près, plus de roquettes touchent."],
          adv: ["«Micro-roquettes Hextech» : salve qui converge vers le curseur ; les tourelles chargent quand elles touchent un champion. Ton [[poke]] et ton outil pour finir.", "Z à portée maximale sur une cible mobile : les roquettes s'écartent."],
          kw: ["Z : roquettes", "Plus près : plus de dégâts"]
        },
        E: {
          deb: ["Tu lances une grenade : l'ennemi touché au centre est <b>étourdi</b>, ceux autour sont ralentis.", "La lancer sur un ennemi qui bouge : vise devant lui."],
          adv: ["«Grenade électro-tempête CH-2» : [[stun]] au centre, [[slow]] autour, charge les tourelles. Coupe l'[[engage]] du bruiser avant qu'il atteigne tes tourelles.", "E en [[poke]] : tu n'as plus de [[stun]] quand il plonge."],
          kw: ["E : grenade qui étourdit", "Contre celui qui plonge"]
        },
        R: {
          deb: ["Ton prochain sort est <b>amélioré</b> : une grosse tourelle, une énorme salve de roquettes, ou des grenades en chaîne.", "L'utiliser sans plan : au top, la grosse tourelle est souvent le meilleur choix."],
          adv: ["«AMÉLIORATION !» : R+A grande tourelle (défense de [[lane]] et de tour), R+Z salve énorme ([[burst]]), R+E trois grenades ([[stun]] de zone). Au top : R+A contre le [[dive]], R+E en [[teamfight]].", "R gaspillé sur Z contre une cible qui ne meurt pas."],
          kw: ["R : améliore le sort suivant", "Grosse tourelle au top"]
        }
      },
      links: {
        deb: "Pose 3 tourelles <kbd>A</kbd> en arrière de ta ligne. Si l'ennemi s'approche, grenade <kbd>E</kbd> pour l'étourdir, roquettes <kbd>Z</kbd> : tes tourelles le tuent. Ultime <kbd>R</kbd> + <kbd>A</kbd> pour une grosse tourelle.",
        adv: "Tourelles en triangle → E ([[stun]], charge des tourelles) → Z → laser des tourelles. R+A contre un [[dive]], R+E en [[teamfight]]."
      },
      combos: [
        { n: 'Défense', k: 'E Z', deb: "L'ennemi entre dans tes tourelles : grenade, puis roquettes.", adv: "E ([[stun]]), Z, lasers des tourelles chargées." },
        { n: 'Grosse tourelle', k: 'R A', deb: "Ultime, puis <kbd>A</kbd> : une grosse tourelle.", adv: "R+A au moment d'un [[dive]] ou d'un [[siege]]." },
        { n: 'Grenades en chaîne', k: 'R E', deb: "Ultime, puis grenade : trois grenades.", adv: "R+E pour un [[stun]] de zone en [[teamfight]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Pose 3 tourelles devant ta tour, un peu en arrière. Tue les sbires près d'elles."],
          ["Niveaux 4 à 6", "Grenade sur l'ennemi qui entre dans tes tourelles."],
          ["Niveau 6", "Grosse tourelle avec <kbd>R</kbd> + <kbd>A</kbd> si on plonge sous ta tour."],
          ["Après 14:00", "Pose tes tourelles avant chaque combat, et pousse ta ligne."]
        ],
        adv: [
          ["0 à 6", "Zone de tourelles, [[farm]] dedans."],
          ["6 à 14", "R+A contre les [[dives|dive]], [[push]] avec les tourelles."],
          ["14 à 25", "[[Split push]] et [[siege]] avec tourelles."],
          ["25+", "Tourelles autour des objectifs avant le combat."]
        ]
      },
      waves: [
        ["Pour défendre", "Laisse la vague venir dans tes tourelles."],
        ["Pour pousser", "Tourelles près de la vague, puis Z."],
        ["Avant un [[back]]", "Laisse tes tourelles : elles défendent la vague."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6 contre les bruisers au contact.",
        weak: "Contre les tops à distance qui détruisent les tourelles.",
        list: [["Niveau 6", "R : grosse tourelle"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Ralentit tout", 3116], ["Trois objets", "Énormes dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Jayce", "Il détruit tes tourelles de loin en forme canon. Pose-les derrière ta tour et attends ses sorts avant d'avancer."],
          ["Kennen", "Ses sorts en zone détruisent tes tourelles et il t'étourdit. Écarte les tourelles les unes des autres."],
          ["Teemo", "Il te [[poke]] de loin hors de portée des tourelles. Avance les tourelles quand il [[farm]]."],
          ["Quinn", "Elle détruit les tourelles de loin et s'envole. [[Farm]] derrière ta tour."],
          ["Gangplank", "Ses barils détruisent toutes tes tourelles d'un coup. Pose-les séparées."]
        ],
        easy: [
          ["Darius", "Il doit venir au contact : tes tourelles et ta grenade l'arrêtent avant."],
          ["Garen", "Il fonce dans tes tourelles : grenade et lasers."],
          ["Sett", "Il doit venir au contact : grenade quand il entre."],
          ["Renekton", "Son E le fait entrer dans tes tourelles : grenade à l'arrivée."],
          ["Nasus", "Il doit [[farm]] au contact : tourelles sur la vague, il ne peut pas approcher."]
        ]
      },
      synergy: [
        ["Amumu", "Il immobilise : tes roquettes touchent toutes."],
        ["Orianna", "Son ultime regroupe dans tes tourelles."],
        ["Sejuani", "Elle fige l'ennemi dans ta zone."],
        ["JarvanIV", "Son arène enferme l'ennemi dans tes tourelles."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : survis pendant que tes tourelles tirent."],
        ["Contre des tanks", [3135], "Bâton du vide : perce leur résistance."],
        ["Contre une équipe AD", [3047], "Coques en acier : tu tiens contre les bruisers."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Pose tes tourelles avant le combat, sur le chemin des ennemis. R+E pour trois grenades, Z sur le groupe étourdi. Reste dans ta zone.",
      mistakes: {
        deb: [
          ["Tourelles trop en avant", "L'ennemi les détruit avec ses sbires : pose-les en arrière."],
          ["Combattre loin de tes tourelles", "Ce sont elles qui font tes dégâts."],
          ["Grenade sur un ennemi qui bouge", "Vise devant lui."]
        ],
        adv: [
          ["Tourelles en ligne", "Un sort de zone les détruit toutes : triangle."],
          ["E en [[poke]]", "Garde-la contre l'[[engage]]."],
          ["R sur Z sans kill", "Préfère R+A ou R+E."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont détruire tes tourelles de loin.", "Pose-les derrière ta tour."],
          ["Ils vont attendre que tu sois loin de tes tourelles.", "Reste près d'elles."]
        ],
        adv: [
          ["Ils ont des sorts de zone.", "Écarte les tourelles."],
          ["Ils [[dive]].", "R+A et grenade."]
        ]
      },
      compact: {
        deb: {
          early: ["3 tourelles en arrière", "Tue les sbires près d'elles", "Grenade s'il entre"],
          mid: ["Grosse tourelle au 6", "Pousse avec tourelles"],
          late: ["Tourelles avant combat", "Reste dans ta zone"],
          keys: ["A : tourelle", "E étourdit", "R : sort amélioré"]
        },
        adv: {
          early: ["Triangle de tourelles", "Farm dans ta zone", "E contre engage"],
          mid: ["R+A contre dive", "Split push"],
          late: ["Tourelles aux objectifs", "R+E en teamfight"],
          keys: ["Tourelles écartées", "Z de près", "Liandry en premier"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au mid, Heimerdinger pose ses <b>tourelles</b> <kbd>A</kbd> pour pousser la vague et empêcher l'ennemi d'approcher. Ses <b>roquettes</b> <kbd>Z</kbd> font de gros dégâts, et son ultime <kbd>R</kbd> peut lancer une <b>énorme salve</b> pour tuer.",
        adv: "Mage de contrôle de [[lane]] : tourelles en [[push]] constant, «Micro-roquettes Hextech» et «AMÉLIORATION !» (R+Z) pour le [[burst]], R+E pour le [[stun]] de zone. Sa [[win condition]] : dominer la [[lane]] contre les assassins de mêlée, prendre la [[prio]] mid, puis zone de tourelles sur les objectifs."
      },
      spells: {
        P: {
          deb: ["Tu cours plus vite près de tes tourelles et de tes tours.", "Rester loin de tes tourelles en combat."],
          adv: ["«Affinité Hextech» : [[MS]] dans ta zone de tourelles, pour [[kite]] les assassins.", "Fuir hors de ta zone : tu perds la vitesse."],
          kw: ["Vitesse près des tourelles", "Kite dans ta zone"]
        },
        A: {
          deb: ["Tourelles qui tirent toutes seules. Au mid, pose-les près de la vague pour la pousser.", "Les poser à portée des sorts ennemis."],
          adv: ["«Tourelle H-28G Évolution» : [[push]] et [[prio]] mid ; les tourelles tirent sur la cible de tes sorts.", "Tourelles groupées contre un mage de zone."],
          kw: ["A : pousse la vague", "Prio au mid"]
        },
        Z: {
          deb: ["Roquettes qui convergent vers ta souris. Au mid, c'est ton gros sort de dégâts.", "Les tirer de trop loin."],
          adv: ["«Micro-roquettes Hextech» : [[poke]] et [[burst]] ; R+Z exécute un mage. Vise le curseur sur la cible à distance moyenne.", "Z sur la vague : tu perds ton [[burst]]."],
          kw: ["Z : roquettes", "Sur l'ennemi, pas la vague"]
        },
        E: {
          deb: ["Grenade qui étourdit au centre. Contre un assassin qui saute sur toi, lance-la sur lui.", "La lancer en premier pour attaquer."],
          adv: ["«Grenade électro-tempête CH-2» : défense contre les assassins, ou ouverture de combo E → Z.", "E en avance : l'assassin arrive après."],
          kw: ["E : étourdit", "Contre l'assassin"]
        },
        R: {
          deb: ["Améliore ton sort suivant. Au mid, R puis <kbd>Z</kbd> fait une énorme salve de roquettes.", "Le garder sans l'utiliser."],
          adv: ["«AMÉLIORATION !» : R+Z ([[burst]]) pour tuer, R+E ([[stun]] de zone) en [[teamfight]], R+A en défense.", "R+Z sur une cible pleine de vie sans E avant."],
          kw: ["R puis Z : grosse salve", "R puis E en équipe"]
        }
      },
      links: {
        deb: "Tourelles <kbd>A</kbd> sur la vague, grenade <kbd>E</kbd> sur l'ennemi, roquettes <kbd>Z</kbd>. Pour tuer : ultime <kbd>R</kbd> puis <kbd>Z</kbd>.",
        adv: "E ([[stun]]) → R+Z (salve) : [[burst]] complet. Tourelles pour le [[push]] et la [[prio]]."
      },
      combos: [
        { n: 'Burst', k: 'E R Z', deb: "Grenade, ultime, roquettes.", adv: "E, R+Z : [[burst]]." },
        { n: 'Poke', k: 'Z', deb: "Roquettes sur l'ennemi près de tes tourelles.", adv: "Z, tourelles chargées." },
        { n: 'Défense', k: 'E', deb: "L'ennemi saute sur toi : grenade.", adv: "E sur l'assassin, tourelles." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tourelles près de la vague. Roquettes sur l'ennemi."],
          ["Niveaux 4 à 6", "Pousse la vague et garde ta grenade."],
          ["Niveau 6", "Ultime + roquettes pour tuer."],
          ["Après 14:00", "Tourelles autour des objectifs avant les combats."]
        ],
        adv: [
          ["0 à 6", "[[Prio]] mid avec les tourelles."],
          ["6 à 14", "R+Z pour tuer, [[push]] et suis ton jungler."],
          ["14 à 25", "Zone de tourelles aux objectifs."],
          ["25+", "R+E en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour la [[prio]]", "Tourelles sur la vague : elle pousse seule."],
        ["Contre un assassin", "Laisse la vague dans tes tourelles."],
        ["Avant un objectif", "Pousse, puis tourelles près de l'objectif."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6 contre les assassins de mêlée.",
        weak: "Contre les mages longue portée.",
        list: [["Niveau 6", "R+Z : burst"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Ralentit tout", 3116], ["Trois objets", "Énormes dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il détruit tes tourelles de très loin avec son A sans entrer dans leur portée. Pose-les derrière la vague, [[farm]] patiemment et garde E pour son approche."],
          ["Ziggs", "Ses bombes en zone détruisent plusieurs tourelles d'un coup. Écarte-les fortement et pousse quand son A est en recharge."],
          ["Velkoz", "Son rayon traverse tes tourelles en ligne. Place-les en décalé, hors de son axe, et engage avec ton jungler."],
          ["Orianna", "Sa balle tue tes tourelles et son ultime te regroupe. Écarte les tourelles et reste hors de portée de sa balle."],
          ["Syndra", "Elle te tient à distance et son E repousse dans tes propres tourelles inutiles. Tourelles derrière ta vague, et Z quand elle avance."]
        ],
        easy: [
          ["Yasuo", "Il doit dasher sur les sbires pour t'atteindre : grenade E à son arrivée, et tes tourelles finissent le travail."],
          ["Zed", "Son ombre l'amène dans ta zone : grenade sur sa position d'arrivée, les tourelles le punissent."],
          ["Katarina", "Ses dagues tombent dans ta zone de tourelles : E sur elle quand elle saute, son ultime est interrompu."],
          ["Akali", "Son brouillard ne cache rien à tes tourelles proches : elles tirent dès qu'elle entre."],
          ["Irelia", "Elle dash de sbire en sbire dans tes tourelles : grenade au dernier dash, et Z."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène enferme l'ennemi au milieu de tes tourelles : les lasers ne ratent pas."],
        ["Amumu", "Son étourdissement de zone fixe le groupe : toutes tes roquettes convergent dessus."],
        ["Sejuani", "Son ultime fige la cible dans ta zone : R+Z la tue."],
        ["Orianna", "Son ultime regroupe les ennemis sur tes tourelles posées à l'avance."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis pendant que tes tourelles tirent sur eux."],
        ["Contre des tanks", [3135], "Bâton du vide : tes roquettes percent leur résistance."],
        ["Contre des soins", [3165], "Morellonomicon : l'anti-soin passe par tes roquettes et tes tourelles."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] avant ta grenade te laisse sans défense."]
      ],
      teamfight: "Pose tes tourelles avant le combat, sur le chemin des ennemis. R+E sur leur groupe pour trois grenades, puis Z sur les étourdis. Reste dans ta zone.",
      mistakes: {
        deb: [
          ["Roquettes de trop loin", "Elles s'écartent : approche-toi un peu pour que toutes touchent."],
          ["Grenade en premier", "Elle est ta défense contre l'assassin : garde-la pour son arrivée."],
          ["Tourelles à portée de leurs sorts", "Elles meurent sans tirer : pose-les derrière la vague."]
        ],
        adv: [
          ["Tourelles groupées", "Un sort de zone les détruit toutes : écarte-les en triangle."],
          ["R+Z sans E avant", "La cible bouge et survit : étourdis-la d'abord."],
          ["Arriver sans tourelles aux objectifs", "Leur pose prend du temps : prépare-les avant le combat."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te sauter dessus.", "Reste dans tes tourelles et lance ta grenade <kbd>E</kbd> sur eux à l'arrivée."],
          ["Ils vont détruire tes tourelles de loin.", "Pose-les plus loin, derrière la vague."]
        ],
        adv: [
          ["Ils jouent des mages de zone.", "Tourelles écartées, et [[farm]] plutôt que de forcer."],
          ["Ils jouent des assassins.", "Zhonya, E garde, et tourelles autour de toi."]
        ]
      },
      compact: {
        deb: {
          early: ["Tourelles sur la vague", "Roquettes sur l'ennemi", "Garde la grenade"],
          mid: ["Ultime puis roquettes", "Pousse la vague"],
          late: ["Tourelles aux objectifs", "Grenades en chaîne"],
          keys: ["A : tourelle", "E étourdit", "R puis Z : burst"]
        },
        adv: {
          early: ["Prio mid", "Tourelles écartées", "E contre assassin"],
          mid: ["R+Z pour tuer", "Liandry en premier"],
          late: ["Zone aux objectifs", "R+E teamfight"],
          keys: ["E puis R+Z", "Z de près", "Zhonya contre assassins"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Heimerdinger pose ses <b>tourelles</b> <kbd>A</kbd> dans les buissons de la ligne du bas. L'ennemi ne peut plus s'approcher de ton tireur. Ses roquettes <kbd>Z</kbd> le touchent de loin, et sa grenade <kbd>E</kbd> l'<b>étourdit</b>.",
        adv: "Support de [[poke]] et de zone : tourelles dans les buissons de la [[Botlane|botlane]] pour la vision et la zone, Z pour le [[poke]], E en [[peel]]. Il gagne les [[lanes|lane]] contre les supports d'[[engage]] au contact. Sa [[win condition]] : [[lane bully]] avec ton ADC, puis R+E en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tu cours plus vite près de tes tourelles.", "T'éloigner de ton tireur."],
          adv: ["«Affinité Hextech» : [[MS]] dans la zone de la [[Botlane|botlane]] pour reculer après un [[poke]].", "Sortir de ta zone pour [[poke]]."],
          kw: ["Vitesse près des tourelles", "Reste avec ton tireur"]
        },
        A: {
          deb: ["Pose tes tourelles dans les buissons de la ligne : elles donnent de la vision et tirent sur l'ennemi qui s'approche.", "Les poser au milieu de la vague : elles volent l'or de ton tireur."],
          adv: ["«Tourelle H-28G Évolution» : vision des buissons, zone anti-[[engage]] ; elles ne doivent pas [[push]] la vague.", "Tourelles sur la vague : tu pousses vers leur tour."],
          kw: ["A : tourelles dans les buissons", "Pas sur la vague"]
        },
        Z: {
          deb: ["Roquettes sur le tireur ennemi quand il vient tuer un sbire.", "Les tirer sur les sbires."],
          adv: ["«Micro-roquettes Hextech» : [[poke]] au [[last hit]] adverse.", "Z sur la vague : [[push]] involontaire."],
          kw: ["Z sur leur tireur", "Pas sur les sbires"]
        },
        E: {
          deb: ["Grenade qui étourdit : contre le support ennemi qui engage, ou pour aider ton tireur à tuer.", "La gaspiller pour faire des dégâts."],
          adv: ["«Grenade électro-tempête CH-2» : [[peel]] contre l'[[engage]], ou [[stun]] pour ton ADC.", "E en [[poke]] : pas de réponse à leur [[engage]]."],
          kw: ["E contre leur engage", "Aide ton tireur"]
        },
        R: {
          deb: ["Améliore ton sort suivant. En support, R + <kbd>E</kbd> : trois grenades qui étourdissent tout le monde.", "R + <kbd>Z</kbd> sans pouvoir tuer."],
          adv: ["«AMÉLIORATION !» : R+E en [[teamfight]], R+A pour défendre une tour.", "R+Z en [[lane]] sans [[CC]] avant."],
          kw: ["R puis E : 3 grenades", "En combat d'équipe"]
        }
      },
      links: {
        deb: "Tourelles <kbd>A</kbd> dans les buissons, roquettes <kbd>Z</kbd> sur leur tireur. S'ils engagent, grenade <kbd>E</kbd>. En combat, ultime <kbd>R</kbd> puis <kbd>E</kbd>.",
        adv: "Tourelles en zone, Z en [[poke]], E en [[peel]]. R+E pour un [[stun]] de zone en [[teamfight]]."
      },
      combos: [
        { n: 'Poke', k: 'Z', deb: "Roquettes sur leur tireur.", adv: "Z au [[last hit]] adverse." },
        { n: 'Défense', k: 'E', deb: "Grenade sur le support qui engage.", adv: "E en [[peel]]." },
        { n: 'Teamfight', k: 'R E Z', deb: "Ultime, grenade, roquettes.", adv: "R+E, Z sur les étourdis." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tourelles dans les buissons. Roquettes sur leur tireur."],
          ["Niveaux 4 à 6", "Garde la grenade pour leur engage."],
          ["Niveau 6", "Ultime + grenade en combat."],
          ["Après 14:00", "Tourelles autour des objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]] avec Z."],
          ["6 à 14", "Tourelles aux Dragons."],
          ["14 à 25", "Zone aux objectifs."],
          ["25+", "R+E en [[teamfight]]."]
        ]
      },
      waves: [
        ["Contrôle de la vague", "Tourelles dans les buissons, pas sur la vague."],
        ["Contre un engage", "Laisse la vague venir, tourelles devant ton tireur."],
        ["Avant un Dragon", "Tourelles dans la rivière."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6 contre les supports au contact.",
        weak: "Contre les supports de [[poke]] longue portée.",
        list: [["Niveau 6", "R+E : 3 grenades"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Ralentit tout", 3116], ["Trois objets", "Survit au focus", 3157]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il détruit tes tourelles de très loin et te [[poke]] hors de leur portée. Pose-les derrière ton tireur et attends l'[[engage]] de ton jungler."],
          ["Velkoz", "Son rayon traverse tes tourelles en ligne. Place-les en décalé dans les buissons, hors de son axe."],
          ["Lux", "Sa zone au sol détruit tes tourelles groupées. Écarte-les et esquive son immobilisation."],
          ["Brand", "Ses sorts de zone et son ultime rebondissent sur tes tourelles. Écarte-les et reste loin de ton tireur quand il lance son ultime."],
          ["Zyra", "Ses plantes tapent tes tourelles et la zone devient la sienne. Pose tes tourelles après ses graines, et roquettes sur elle."]
        ],
        easy: [
          ["Leona", "Elle engage au contact : grenade à son arrivée, et tes tourelles la tapent pendant qu'elle est étourdie."],
          ["Alistar", "Son combo l'amène dans ta zone : grenade, et ton tireur recule pendant que les tourelles tirent."],
          ["Nautilus", "Son crochet le fait entrer dans tes tourelles : grenade dès qu'il arrive."],
          ["Rell", "Elle doit venir au contact : tourelles dans les buissons, grenade sur sa charge."],
          ["Braum", "Son bouclier bloque les projectiles de face, mais tes tourelles placées sur le côté tirent quand même."]
        ]
      },
      synergy: [
        ["Caitlyn", "Sa portée et tes tourelles : l'ennemi ne peut plus approcher d'aucun sbire."],
        ["Ezreal", "Ses tirs et tes roquettes font un [[poke]] permanent sans entrer en combat."],
        ["Jhin", "Son immobilisation fixe la cible au milieu de tes tourelles."],
        ["Varus", "Sa chaîne immobilise : toutes tes roquettes et tes lasers touchent."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis pendant que tes tourelles tirent."],
        ["Contre des soins", [3165], "Morellonomicon : l'anti-soin passe par tes roquettes."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : tes tourelles et roquettes font beaucoup plus mal."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu gardes ta grenade pour leur [[engage]]."]
      ],
      teamfight: "Pose tes tourelles avant le combat, sur le chemin des ennemis. R+E sur leur groupe, Z sur les étourdis. Reste près de ton tireur.",
      mistakes: {
        deb: [
          ["Tourelles sur la vague", "Elles tuent les sbires et volent l'or de ton tireur : pose-les dans les buissons."],
          ["Grenade pour les dégâts", "Elle arrête l'engage du support ennemi : garde-la."],
          ["T'éloigner de ton tireur", "Tes tourelles le protègent seulement si vous restez ensemble."]
        ],
        adv: [
          ["R+Z sans pouvoir tuer", "R+E étourdit tout le groupe : bien plus utile en combat."],
          ["Tourelles groupées", "Un sort de zone les détruit : écarte-les."],
          ["Pas de tourelles avant le Dragon", "Pose-les dans la rivière avant que le combat commence."]
        ]
      },
      enemy: {
        deb: [
          ["Le support ennemi va engager sur ton tireur.", "Grenade <kbd>E</kbd> sur lui dès qu'il arrive."],
          ["Ils vont détruire tes tourelles de loin.", "Pose-les plus en arrière, dans les buissons."]
        ],
        adv: [
          ["Ils jouent des mages de zone.", "Tourelles écartées, et laisse ton jungler engager."],
          ["Ils jouent un support d'[[engage]].", "E en réserve, tourelles devant ton tireur."]
        ]
      },
      compact: {
        deb: {
          early: ["Tourelles dans les buissons", "Roquettes sur leur tireur", "Garde la grenade"],
          mid: ["Ultime puis grenade", "Tourelles aux Dragons"],
          late: ["Tourelles aux objectifs", "Reste avec ton tireur"],
          keys: ["A : tourelle", "E contre engage", "R puis E"]
        },
        adv: {
          early: ["Lane bully Z", "Pas de push involontaire", "E en peel"],
          mid: ["Tourelles aux Dragons", "Liandry en premier"],
          late: ["R+E teamfight", "Zone aux objectifs"],
          keys: ["Tourelles écartées", "Z au last hit", "Zhonya si focus"]
        }
      }
    }
  }
};
