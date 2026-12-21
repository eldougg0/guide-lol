export default {
  id: 'Ambessa',
  roles: {
    top: {
      identity: {
        deb: "Ambessa est une générale de Noxus qui se bat avec deux lames. Chaque fois que tu lances un sort puis que tu bouges ou attaques, elle fait une <b>petite ruée</b> et sa prochaine attaque est renforcée. Elle gagne en enchaînant vite ses sorts, et son ultime <kbd>R</kbd> attrape l'ennemi le plus loin dans une ligne.",
        adv: "[[Bruiser]] à énergie et micro-dashes : «Ruée des chiens-dragons» transforme chaque sort en repositionnement et en auto renforcée. Sa [[win condition]] : [[all-in]] courts avec A1 → A2, «Égide dévastatrice» pour gagner les [[trade]] contre les sorts, puis «Exécution publique» pour verrouiller un carry en [[teamfight]]. Elle souffre contre les [[kite]] longue portée et les tanks qui ignorent son [[burst]]."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, clique pour bouger ou attaquer : tu fais une petite ruée, et ton attaque suivante porte plus loin et fait plus mal. Elle te rend aussi de l'énergie.", "Lancer tes sorts sans attaquer entre deux : tu perds l'attaque renforcée et ton énergie se vide."],
          adv: ["«Ruée des chiens-dragons» : chaque sort suivi d'un ordre de déplacement ou d'attaque déclenche un dash court, une auto renforcée (portée, dégâts, AS) et rend de l'énergie. Tisse une auto entre chaque sort : c'est ton [[DPS|burst]] et ton [[sustain]] d'énergie.", "Lancer le dash dans la mauvaise direction (clic réflexe vers l'avant) : il te place au milieu de la vague ennemie. Oriente ton clic avant chaque sort."],
          kw: ["Sort, bouge, attaque", "Auto entre chaque sort"]
        },
        A: {
          deb: ["Premier coup : un demi-cercle devant toi qui fait plus mal avec le <b>bout des lames</b>. S'il touche, tu peux relancer <kbd>A</kbd> pour un coup en ligne droite.", "Lancer le premier coup collée à l'ennemi : le bout des lames passe derrière lui."],
          adv: ["«Frappe fourbe / Frappe fracassante» : A1 en demi-cercle avec bonus au bord, puis A2 en ligne si A1 touche. Place-toi à distance moyenne pour A1, puis la ruée du passif te remet à portée de A2.", "A2 lancé hors de portée après la ruée : vise d'abord, le dash du passif s'oriente sur ton clic."],
          kw: ["Bord du demi-cercle", "A1 touche : A2 en ligne"]
        },
        Z: {
          deb: ["Tu gagnes un bouclier et tu te protèges un instant, puis tu frappes le sol. Si un champion te tape pendant la protection, le coup au sol fait <b>plus mal</b>.", "Le lancer quand seuls les sbires te tapent : il ne compte que les champions et les monstres."],
          adv: ["«Égide dévastatrice» : bouclier, posture de blocage puis frappe de zone ; bonus de dégâts si tu bloques un champion. Lance-le en réponse au sort principal adverse : tu gagnes le [[trade]] et tu enchaînes avec la ruée.", "L'ouvrir en premier : l'adversaire attend la fin de la posture. C'est une réponse, comme une contre-attaque."],
          kw: ["Z quand il te frappe", "Bloque un sort, riposte"]
        },
        E: {
          deb: ["Tu fais tourner tes lames autour de toi : les ennemis proches sont blessés et <b>ralentis</b>. Si tu fais ta ruée juste après, une frappe de plus tombe à l'arrivée.", "Le lancer quand l'ennemi est déjà loin : la zone est autour de toi seulement."],
          adv: ["«Lacération» : zone et [[slow]] ; la ruée du passif déclenche une seconde frappe à l'arrivée. E au contact puis dash vers la cible qui fuit : le [[slow]] se cumule avec la seconde frappe.", "Le garder trop longtemps : sans [[slow]], une cible mobile s'échappe avant A2."],
          kw: ["E : ralentit autour", "E puis ruée : 2e frappe"]
        },
        R: {
          deb: ["Tu te téléportes sur l'ennemi <b>le plus loin</b> dans la ligne que tu vises, tu le bloques, puis tu le plaques au sol pour l'étourdir.", "Viser une ligne où un tank est plus loin que le tireur : tu attrapes le tank."],
          adv: ["«Exécution publique» : blink sur la cible la plus éloignée de la ligne, [[CC]] puis [[stun]]. Vise derrière la [[frontline]] : la cible la plus loin est souvent le carry.", "Le lancer quand le carry est devant un sbire ou un allié plus éloigné : la règle « le plus éloigné » choisit à ta place. Recadre la ligne."],
          kw: ["R sur le plus loin", "Vise derrière la frontline"]
        }
      },
      links: {
        deb: "Chaque sort lancé te donne une petite ruée et une attaque renforcée : enchaîne sort, attaque, sort, attaque. <kbd>E</kbd> ralentit l'ennemi, puis <kbd>A</kbd> et sa relance le finissent. <kbd>Z</kbd> te protège quand il riposte.",
        adv: "Le kit est un rythme : sort → dash → auto. A1-A2 et E fournissent les dashes offensifs, Z le dash défensif et le contre. R ouvre la séquence en [[teamfight]] : après le [[stun]], E-A1-A2 sur la cible tirée garantit le kill."
      },
      combos: [
        { n: 'Enchaînement de base', k: 'A AA A AA', deb: "Premier coup <kbd>A</kbd>, attaque, relance <kbd>A</kbd>, attaque : à chaque fois une petite ruée.", adv: "A1, auto renforcée après le dash, A2, auto : le [[trade]] standard en ligne." },
        { n: 'All-in complet', k: 'E AA A A Z', deb: "<kbd>E</kbd> pour ralentir, attaque, <kbd>A</kbd> deux fois, puis <kbd>Z</kbd> quand il riposte.", adv: "E (dash + seconde frappe), auto, A1-A2, Z en réponse à son [[burst]]." },
        { n: 'Prise de carry', k: 'R E A A', deb: "Ultime <kbd>R</kbd> sur le tireur derrière, puis <kbd>E</kbd> et tes coups <kbd>A</kbd>.", adv: "R derrière la [[frontline]], E à l'atterrissage, A1-A2 pendant le [[stun]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échange quand l'ennemi s'approche d'un sbire : <kbd>A</kbd>, attaque, relance <kbd>A</kbd>. Ne vide pas ton énergie."],
          ["Niveaux 4 à 6", "Garde <kbd>Z</kbd> pour son grand coup, puis riposte."],
          ["Niveau 6", "Ton <kbd>R</kbd> te permet d'attraper l'ennemi qui fuit. Utilise-le surtout avec ton jungler."],
          ["Après 15:00", "Va aux combats. Vise le tireur ennemi avec <kbd>R</kbd>, derrière ses tanks."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] A1-A2 avec autos renforcées. Garde Z pour répondre. Lame de Doran."],
          ["6 à 14", "[[All-in]] quand Z est prêt. Hydre profane pour [[waveclear]] et dash de plus."],
          ["14 à 25", "[[Split push]] ou [[flank]] : ton R ouvre les [[teamfight]] sur un carry."],
          ["25+", "Attends le premier [[CC]] ennemi, puis R sur la [[backline]]."]
        ]
      },
      waves: [
        ["Contre un tank", "[[Slow push]] et prends les plaques avec tes autos renforcées."],
        ["Contre un [[lane bully]] à distance", "[[Freeze]] près de ta tour : son engage tombe dans tes dashes."],
        ["Avant un objectif", "Hydre profane pour [[crash]] vite, puis rivière."]
      ],
      spikes: {
        strong: "Niveaux 3 à 9 en duel, et Hydre profane : ses dashes deviennent un [[burst]] de zone.",
        weak: "Contre les [[kite]] longue portée et quand Z est en recharge.",
        list: [["Niveau 3", "Rythme complet sort-auto"], ["Niveau 6", "R : prise de carry"], ["Premier objet", "Burst et waveclear", 6698], ["Deux objets", "Survit au focus", 3053]]
      },
      matchups: {
        hard: [
          ["Fiora", "Sa riposte bloque ton R et peut t'étourdir. Lance R quand sa riposte est en recharge."],
          ["Teemo", "Il te [[kite]] et t'aveugle. Joue près de ta tour et force les échanges quand il approche."],
          ["Vayne", "Elle te repousse contre les murs. [[Farm]] et appelle ton jungler."],
          ["Poppy", "Son mur coupe tes dashes. Ne dash pas près d'elle."],
          ["Ornn", "Il est trop solide pour ton [[burst]]. [[Farm]] et [[split push]]."]
        ],
        easy: [
          ["Garen", "Il doit venir au contact : Z bloque son silence et tu ripostes."],
          ["Darius", "Tes dashes évitent son attraction. Ne reste pas dans sa zone."],
          ["Nasus", "Il est faible tôt : [[trade]] à chaque [[last hit]]."],
          ["Sion", "Son grand coup est lent : Z puis tes dashes."],
          ["Tryndamere", "E ralentit sa fuite, et R le verrouille pendant son ultime."]
        ]
      },
      synergy: [
        ["Orianna", "Sa balle sur toi pendant ton R : le groupe arrive avec toi."],
        ["Amumu", "Ses bandages immobilisent : tes coups touchent à coup sûr."],
        ["Lulu", "Son ultime te rend énorme pendant ton plongeon."],
        ["Sejuani", "Son gel garde la cible sur place pour ton enchaînement."]
      ],
      builds: [
        ["Contre des tanks", [3071], "Couperet noir réduit leur armure à chaque auto renforcée."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure pour continuer tes dashes."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Tu dois tenir longtemps", [3053], "Gage de Sterak : bouclier pendant ton plongeon."]
      ],
      teamfight: "Attends le premier [[engage]] adverse, puis R sur la cible la plus éloignée derrière la [[frontline]]. Enchaîne E, A1-A2, et garde Z pour la riposte.",
      mistakes: {
        deb: [
          ["Oublier d'attaquer entre les sorts", "Chaque sort doit être suivi d'une attaque : sinon tu perds ta ruée et ton énergie."],
          ["Ultime sur le tank", "Vise une ligne où le tireur est le plus loin."],
          ["<kbd>Z</kbd> trop tôt", "Lance <kbd>Z</kbd> quand l'ennemi te frappe, pas avant."]
        ],
        adv: [
          ["Dash vers la vague", "Oriente ton clic avant chaque sort."],
          ["R mal cadré", "La cible la plus éloignée de la ligne est prise : recadre."],
          ["A2 hors portée", "Vise A2 après le dash, pas avant."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester loin pour éviter tes ruées.", "Avance quand leur sort principal est en recharge."],
          ["Ils vont te taper pendant que ton bouclier <kbd>Z</kbd> est en recharge.", "Recule et attends qu'il revienne."]
        ],
        adv: [
          ["Ils te [[kite]] en [[teamfight]].", "R pour fermer la distance, puis E."],
          ["Ils placent un tank devant leur carry.", "Contourne pour que le carry soit le plus loin."]
        ]
      },
      compact: {
        deb: {
          early: ["Sort puis attaque", "Bout des lames", "Garde Z pour riposter"],
          mid: ["R sur un fuyard", "Vise le tireur"],
          late: ["Attends leur premier sort", "R derrière les tanks"],
          keys: ["Attaque entre les sorts", "R vise le plus loin", "Z quand il frappe"]
        },
        adv: {
          early: ["A1-A2 + autos", "Z en réponse", "Freeze contre poke"],
          mid: ["Hydre pour waveclear", "Split ou flank"],
          late: ["R derrière la frontline", "E-A1-A2 sur stun"],
          keys: ["Rythme sort-dash-auto", "Couperet noir contre tanks", "Oriente le clic"]
        }
      }
    }
  }
};
