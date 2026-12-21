export default {
  id: 'Ezreal',
  roles: {
    adc: {
      identity: {
        deb: "Ezreal est un explorateur qui tire avec un gant magique. Contrairement aux autres tireurs, il fait surtout ses dégâts avec ses <b>sorts</b> : son tir <kbd>A</kbd> se recharge vite et se lance sans arrêt. Il peut se <b>téléporter</b> sur une courte distance avec <kbd>E</kbd>, ce qui le rend difficile à attraper.",
        adv: "Tireur de [[poke]] à [[skillshots|skillshot]] : «Tir mystique» réduit tous ses temps de recharge quand il touche, «Force grandissante» cumule de l'AS à chaque sort qui touche. «Transfert arcanique» est un blink à courte recharge. Sa [[win condition]] : [[scaling]] sur Manamune (Muramana) + Trinité, [[poke]] de loin en [[siege]], et éviter tout combat où il doit rester au contact."
      },
      spells: {
        P: {
          deb: ["Chaque sort qui touche un ennemi te fait taper plus vite (jusqu'à 5 fois).", "Rater tes sorts : tu perds ce bonus. Vise bien plutôt que vite."],
          adv: ["«Force grandissante» : 5 cumuls d'AS via les sorts qui touchent. Entretiens-les avec A sur les sbires entre deux combats.", "Laisser retomber les cumuls avant un combat : tu entres sans ton AS bonus."],
          kw: ["Sort qui touche : plus vite", "Jusqu'à 5 cumuls"]
        },
        A: {
          deb: ["Tu tires un trait d'énergie en ligne droite. S'il touche, <b>tous tes sorts se rechargent un peu</b>. Lance-le dès qu'il est prêt, sur un ennemi ou un sbire.", "Le lancer à travers les sbires vers l'ennemi : il s'arrête sur le premier sbire."],
          adv: ["«Tir mystique» : [[skillshot]] qui applique les effets d'attaque et réduit toutes les recharges. Ta source principale de dégâts et de [[farm]] : [[last hit]] les sbires hors de portée avec.", "Le spammer sans viser : chaque raté coûte de la mana et la réduction de recharge."],
          kw: ["A : tire et recharge", "Ligne libre de sbires"]
        },
        Z: {
          deb: ["Tu tires un orbe qui se colle sur un ennemi (ou une tour, un objectif). Si tu le touches ensuite avec une attaque ou un sort, il <b>explose</b>.", "Le coller sans le faire exploser : enchaîne tout de suite avec <kbd>A</kbd> ou une attaque."],
          adv: ["«Flux essentiel» : marque qui explose au prochain coup d'Ezreal et rend de la mana. Combo Z → A pour un [[poke]] lourd ; sur une tour, il accélère la destruction.", "Z lancé sans A prêt : la marque disparaît sans exploser."],
          kw: ["Z : colle un orbe", "Fais-le exploser"]
        },
        E: {
          deb: ["Tu te <b>téléportes</b> un peu plus loin et tu tires un petit projectile sur l'ennemi le plus proche. C'est ta fuite principale.", "L'utiliser pour attaquer : tu n'as plus de fuite quand l'ennemi saute sur toi."],
          adv: ["«Transfert arcanique» : blink + projectile autoguidé (priorise une cible marquée par Z). Il passe les murs fins et esquive les [[skillshots|skillshot]].", "E vers l'avant sans menace de mort : tu te retrouves sans échappatoire face au [[engage]] suivant."],
          kw: ["E : téléportation", "Garde-le pour fuir"]
        },
        R: {
          deb: ["Tu tires une énorme vague qui traverse <b>toute la carte</b>. Elle touche tous les ennemis sur la ligne. Utile pour finir un ennemi qui fuit ou toucher un groupe.", "La lancer sur un ennemi qui a de la vie et qui bouge : il l'esquive. Vise les ennemis immobilisés."],
          adv: ["«Arc térébrant» : [[skillshot]] global, dégâts réduits sur sbires. Sert à [[execute]], à toucher un groupe engagé sur un objectif, ou à nettoyer une vague lointaine.", "R sans [[CC]] sur une cible mobile : temps de charge visible, elle l'esquive."],
          kw: ["R : vague sur toute la carte", "Sur un ennemi immobilisé"]
        }
      },
      links: {
        deb: "Colle ton orbe <kbd>Z</kbd>, puis tire <kbd>A</kbd> pour le faire exploser. Chaque tir qui touche recharge tes sorts. Si l'ennemi saute sur toi, téléporte-toi avec <kbd>E</kbd>.",
        adv: "Z → A (explosion + réduction de recharge) en boucle. E priorise la cible marquée par Z : E → A finit une cible. R global en [[execute]] ou sur un [[engage]] adverse."
      },
      combos: [
        { n: 'Poke', k: 'Z A', deb: "Orbe <kbd>Z</kbd>, puis tir <kbd>A</kbd> : explosion.", adv: "Z puis A : [[poke]] lourd et mana récupérée." },
        { n: 'Finir', k: 'Z E A', deb: "Orbe, téléportation <kbd>E</kbd> (le projectile explose l'orbe), tir.", adv: "Z, E (projectile sur la cible marquée), A." },
        { n: 'Tir global', k: 'R', deb: "Un ennemi est immobilisé loin : ultime <kbd>R</kbd>.", adv: "R sur une cible prise dans un [[CC]] allié ou un groupe sur objectif." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec tes attaques et ton tir <kbd>A</kbd>. Tire sur l'ennemi quand il s'approche."],
          ["Niveaux 4 à 6", "Garde ta téléportation <kbd>E</kbd> pour fuir. Ne prends pas de risques."],
          ["Niveau 6", "Ultime sur un ennemi immobilisé ou qui fuit, même loin."],
          ["Après 14:00", "Reste derrière ton équipe et tire sans arrêt."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et [[poke]] A, Manamune tôt (Larme)."],
          ["6 à 14", "Trinité : [[poke]] et [[siege]] de tours avec Z."],
          ["14 à 25", "[[Poke]] avant les objectifs, E en réserve."],
          ["25+", "[[Kite]] en fond de [[teamfight]], A sur le plus proche."]
        ]
      },
      waves: [
        ["Pour farmer", "A sur les sbires que tu ne peux pas finir à l'attaque."],
        ["Contre un engage", "Laisse la vague revenir vers ta tour, E prêt."],
        ["Pour une tour", "Z sur la tour, puis attaque : elle tombe plus vite."]
      ],
      spikes: {
        strong: "Après Manamune et Trinité, en [[poke]] et [[siege]].",
        weak: "Niveaux 1 à 6 contre les [[lane bullies|lane bully]], et en [[teamfight]] au contact.",
        list: [["Premier objet", "Plus de mana", 3004], ["Deux objets", "Tir renforcé", 3078], ["Trois objets", "Perce l'armure", 6694], ["Niveau 6", "R global"]]
      },
      matchups: {
        hard: [
          ["Draven", "Ses haches gagnent les échanges tôt. [[Farm]] avec A hors de sa portée, et garde E pour fuir son engage."],
          ["Samira", "Son tourbillon bloque ton A et ton R, et elle plonge sur toi. Garde E pour après son dash, et tire seulement quand son Z est en recharge."],
          ["Caitlyn", "Elle te tape de plus loin et ses pièges sont autour de toi. [[Farm]] avec A et attends tes objets."],
          ["Lucian", "Ses dashes et ses tirs rapides gagnent les échanges courts. Garde E pour sortir de son engage."],
          ["Yasuo", "Son mur de vent bloque tous tes sorts. Attends qu'il l'utilise avant de lancer."]
        ],
        easy: [
          ["Jinx", "Elle n'a pas de fuite : [[poke]] avec Z → A et elle perd sa ligne."],
          ["KogMaw", "Sans fuite et lent : [[poke]] et R quand il est immobilisé."],
          ["Aphelios", "Fragile et sans fuite : [[poke]] et prends les [[plaques]]."],
          ["Twitch", "Il doit s'approcher : [[poke]] et E pour garder la distance."],
          ["Sivir", "Son bouclier ne bloque qu'un sort : fais-lui le lancer sur A, puis Z."]
        ]
      },
      synergy: [
        ["Karma", "Son A renforcé et ton Z → A font un [[poke]] double : l'ennemi doit reculer à chaque vague."],
        ["Lux", "Son immobilisation fixe la cible assez longtemps pour ton A puis ton R."],
        ["Yuumi", "Elle reste attachée pendant tes téléportations : soins et vitesse sans qu'elle soit exposée."],
        ["Braum", "Son bouclier bloque les projectiles qui te visent, et tes tirs complètent son passif d'étourdissement."]
      ],
      builds: [
        ["Contre des assassins", [3026], "Ange gardien : tu survis à leur [[burst]] et tu reprends le [[kite]]."],
        ["Contre une équipe AP", [3156], "Gueule de Malmortius : bouclier contre leur [[burst]] magique."],
        ["Contre des tanks", [3036], "Salutations de Dominik : tes sorts déclenchent les effets d'attaque."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu gardes E plus souvent."]
      ],
      teamfight: "Reste derrière ton équipe et tire A sur le plus proche. Z → A pour le [[poke]] avant le combat. Garde E pour fuir le plongeur, et R sur un groupe immobilisé.",
      mistakes: {
        deb: [
          ["Tirer à travers les sbires", "Ton tir s'arrête sur le premier : décale-toi pour une ligne libre."],
          ["Téléportation pour attaquer", "C'est ta fuite : sans elle, l'ennemi te tue."],
          ["Ultime sur un ennemi qui bouge", "Il l'esquive : vise un ennemi immobilisé."]
        ],
        adv: [
          ["Combat au contact", "Tes dégâts viennent des sorts à distance : recule à chaque A et garde la portée maximale."],
          ["Oublier de charger Manamune", "Elle se transforme après assez de sorts : tire A sur les sbires dès que tu as de la mana en trop."],
          ["Z sans A prêt", "La marque disparaît sans exploser : lance Z seulement quand A ou une attaque peut suivre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde ta téléportation <kbd>E</kbd> pour fuir."],
          ["Ils vont se cacher derrière leurs sbires.", "Tire sur les sbires pour les tuer, et attends une ligne libre."]
        ],
        adv: [
          ["Ils ont un mur de vent ou un bouclier.", "Fais-leur lancer sur A, puis Z et R."],
          ["Ils jouent des plongeurs.", "Ange gardien et E pour sortir."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires au tir A", "Garde E pour fuir", "Pas de risque"],
          mid: ["Orbe puis tir", "Ultime sur ennemi bloqué"],
          late: ["Derrière ton équipe", "Tire sans arrêt"],
          keys: ["A recharge tes sorts", "Z puis A : explosion", "E : téléportation"]
        },
        adv: {
          early: ["Farm et poke A", "Larme tôt", "E en réserve"],
          mid: ["Trinité puis siege", "Z sur la tour"],
          late: ["Kite en fond", "R sur groupe bloqué"],
          keys: ["Z A en boucle", "E priorise Z", "Malmortius contre AP"]
        }
      }
    }
  }
};
