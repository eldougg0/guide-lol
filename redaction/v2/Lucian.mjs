export default {
  id: 'Lucian',
  roles: {
    adc: {
      identity: {
        deb: "Lucian est un tireur <b>agressif</b> à courte portée. Après chaque sort, sa prochaine attaque tire <b>deux fois</b>. Il <b>saute</b> avec <kbd>E</kbd> pour esquiver et se rapprocher. Il est fort au début de la partie, surtout avec un support qui immobilise ou soigne.",
        adv: "Tireur de [[trade]] et de [[lane bully]] : «Pistolero» double l'auto après chaque sort et réduit la recharge de «Poursuite inlassable». Rythme : sort → auto doublée → sort. Les soins, boucliers et [[CC]] alliés renforcent ses attaques. Sa [[win condition]] : gagner la ligne tôt avec son support, prendre les [[plaques]], [[snowball]] avant que les tireurs de [[scaling]] le dépassent."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, ta prochaine attaque tire deux fois. Alterne : un sort, une attaque, un sort, une attaque.", "Lancer tous tes sorts d'affilée : tu perds tes doubles tirs."],
          adv: ["«Pistolero» : double tir après chaque sort ; il réduit aussi la recharge de E. Soins, boucliers et [[CC]] alliés renforcent tes 2 autos suivantes.", "Enchaîner les sorts sans auto : tu perds la moitié de tes dégâts."],
          kw: ["Sort puis double tir", "Alterne toujours"]
        },
        A: {
          deb: ["Tu tires un rayon à travers une cible : il touche aussi les ennemis derrière. Tire sur un sbire pour toucher le tireur ennemi derrière.", "Le tirer quand l'ennemi est hors de la ligne : il ne touche que le sbire."],
          adv: ["«Lumière perforante» : ciblé, rayon qui traverse ; via un sbire, [[poke]] à longue portée sur le champion derrière.", "A au contact pendant le [[kite]] : elle t'immobilise un instant."],
          kw: ["A : rayon qui traverse", "Par un sbire"]
        },
        Z: {
          deb: ["Tu tires une étoile qui marque les ennemis. Quand tu attaques un ennemi marqué, tu cours plus vite.", "L'oublier : elle donne un double tir de plus."],
          adv: ["«Flamboiement» : marque en étoile, révèle, [[MS]] sur les cibles marquées. Un sort de plus pour un double tir.", "Z sur une cible que tu ne peux pas atteindre : pas de vitesse ni de double tir utile."],
          kw: ["Z : étoile qui marque", "Vitesse en attaquant"]
        },
        E: {
          deb: ["Tu fais un petit saut. Chaque double tir réduit sa recharge. Saute pour esquiver ou pour te rapprocher.", "Sauter vers l'ennemi quand il a son contrôle prêt : il t'immobilise à l'arrivée."],
          adv: ["«Poursuite inlassable» : dash court, recharge réduite par «Pistolero». Annule le temps d'attaque (E → auto immédiate) et esquive les [[skillshot]].", "E en entrée sans sortie : tu restes au contact."],
          kw: ["E : petit saut", "Esquive ou approche"]
        },
        R: {
          deb: ["Tu tires beaucoup de balles devant toi pendant quelques secondes. Tu peux bouger pendant le tir. Pour finir un ennemi qui fuit.", "Le lancer face à des sbires : ils prennent les balles."],
          adv: ["«Déluge de balles» : canal de tirs en ligne, mobile. Pour finir une cible en fuite ou tenir une zone ; E pendant R pour te replacer.", "R au contact d'une [[frontline]] : les balles s'arrêtent dessus."],
          kw: ["R : déluge de balles", "Finit ceux qui fuient"]
        }
      },
      links: {
        deb: "Rayon <kbd>A</kbd>, attaque, saut <kbd>E</kbd>, attaque, étoile <kbd>Z</kbd>, attaque. Toujours une attaque entre deux sorts.",
        adv: "E → AA (double) → A → AA → Z → AA. Après le [[CC]] de ton support, tes autos sont renforcées."
      },
      combos: [
        { n: 'Échange', k: 'E AA A AA', deb: "Saut, attaque, rayon, attaque.", adv: "E → AA → A → AA." },
        { n: 'Poke', k: 'A', deb: "Rayon à travers un sbire sur le tireur.", adv: "A via un sbire." },
        { n: 'Finir', k: 'R', deb: "Déluge sur celui qui fuit.", adv: "R + E pour suivre la cible." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échange avec ton support : quand il immobilise, attaque."],
          ["Niveaux 4 à 6", "Rayon à travers les sbires pour harceler."],
          ["Après 10:00", "Pousse et prends les plaques de la tour."],
          ["Après 14:00", "Saute pour esquiver et attaque ce qui est proche."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]] avec le [[CC]] du support."],
          ["6 à 14", "[[Plaques]], [[roam]] au mid."],
          ["14 à 25", "[[Skirmish]] et [[objectif]]."],
          ["25+", "E pour [[kite]], ne pas entrer trop tôt."]
        ]
      },
      waves: [
        ["Pour échanger", "Pendant que leur tireur prend un sbire, rayon puis attaque."],
        ["Après un kill", "Pousse vite et prends les [[plaques]]."],
        ["Contre un [[gank]]", "Garde E pour fuir."]
      ],
      spikes: {
        strong: "Niveaux 2 à 9, puis après Percepteur.",
        weak: "Fin de partie contre les tireurs à longue portée.",
        list: [["Niveau 2", "Double tir et saut"], ["Premier objet", "Achève les bas", 6676], ["Deux objets", "Saut plus souvent", 6675], ["Trois objets", "Critiques énormes", 3031]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Elle te tire de plus loin et ses pièges coupent ton saut. Échange seulement quand ton support l'immobilise."],
          ["Draven", "Il te bat au même jeu tôt. Échange court et recule quand il a ses haches."],
          ["Varus", "Il te harcèle de loin et immobilise ton saut. Esquive sa flèche avec E."],
          ["Ashe", "Elle te ralentit et tu ne l'atteins pas. Saute après sa flèche."],
          ["Jhin", "Sa Z t'immobilise quand tu entres. Entre quand elle est utilisée."]
        ],
        easy: [
          ["Jinx", "Pas de fuite tôt : échange agressif dès le niveau 2."],
          ["KogMaw", "Faible tôt : pousse-le sous sa tour."],
          ["Aphelios", "Pas de fuite : saute sur lui avec ton support."],
          ["Twitch", "Fragile tôt : échange dès qu'il se montre."],
          ["Sivir", "Son bouclier ne bloque qu'un sort : rayon pour le faire tomber, puis échange court au double tir."]
        ]
      },
      synergy: [
        ["Nami", "Ses soins et sa bulle renforcent tes deux attaques suivantes : échange juste après son sort."],
        ["Braum", "Ton double tir monte vite ses marques d'étourdissement, et son [[CC]] renforce tes attaques."],
        ["Leona", "Son [[engage]] immobilise : tu sautes derrière elle, tes deux attaques suivantes sont renforcées."],
        ["Milio", "Son bouclier renforce tes attaques et son feu allonge ta portée : tu échanges sans risque."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes doubles tirs traversent leur armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Pour plus de sauts", [6675], "Tremblelame navori : réduit la recharge de E."],
        ["Pour achever", [6676], "Percepteur : tue les ennemis sous un seuil."]
      ],
      teamfight: "Reste à portée de la cible la plus proche. Sort, attaque, sort, attaque. Saute pour esquiver leurs sorts. Garde ton ultime pour finir.",
      mistakes: {
        deb: [
          ["Sorts d'affilée sans attaque", "Tu perds tes doubles tirs : alterne sort et attaque."],
          ["Sauter au milieu d'eux", "Le saut est court : garde-le pour esquiver."],
          ["Ultime dans les sbires", "Ils prennent les balles : vise un ennemi dégagé."]
        ],
        adv: [
          ["Jouer pour la fin de partie", "Tu es plus fort tôt : prends ton avance avant 20 minutes."],
          ["E en entrée sans sortie", "Tu restes au contact : garde la recharge réduite par tes doubles tirs."],
          ["Échanger seul sans ton support", "Ses soins et [[CC]] renforcent tes attaques : échange avec lui."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de plus loin.", "Attends que ton support les immobilise."],
          ["Ils vont t'immobiliser quand tu sautes.", "Saute après leur sort."]
        ],
        adv: [
          ["Ils ont des tireurs de [[scaling]].", "Prends les [[plaques]] et les dragons tôt : ils te dépassent après 25 minutes."],
          ["Ils ont de l'[[engage]] dur.", "Garde E pour esquiver leur premier sort, pas pour entrer."]
        ]
      },
      compact: {
        deb: {
          early: ["Échange avec ton support", "Sort puis attaque", "Rayon par un sbire"],
          mid: ["Prends les plaques", "Saute pour esquiver"],
          late: ["Cible la plus proche", "Ultime pour finir"],
          keys: ["A : rayon qui traverse", "E : petit saut", "R : déluge de balles"]
        },
        adv: {
          early: ["Lane bully niveau 2", "Trade sur le CC", "Poke A par sbire"],
          mid: ["Percepteur en premier", "Roam au mid"],
          late: ["E pour kite", "Snowball avant 20 min"],
          keys: ["E puis auto", "Dominik contre tanks", "Soins : tirs renforcés"]
        }
      }
    }
  }
};
