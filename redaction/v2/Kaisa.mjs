export default {
  id: 'Kaisa',
  roles: {
    adc: {
      identity: {
        deb: "Kai'Sa est une tireuse qui <b>plonge</b> dans les combats. Ses attaques posent des <b>marques</b> qui explosent au bout de plusieurs coups. Ses sorts deviennent <b>plus forts</b> grâce à ses objets, et son ultime <kbd>R</kbd> la fait <b>foncer</b> sur un ennemi déjà marqué.",
        adv: "Tireuse hybride de [[skirmish]] : «Seconde peau» cumule du Plasma (dégâts magiques, explosion selon la vie manquante) ; les [[CC]] alliés appliquent aussi des cumuls. Ses sorts évoluent quand ses objets atteignent certains seuils de statistiques (Arme vivante). «Instinct meurtrier» rejoint un champion marqué. Sa [[win condition]] : suivre l'[[engage]] de son équipe, [[burst]] une cible isolée, et ne pas combattre de face contre une [[frontline]]."
      },
      spells: {
        P: {
          deb: ["Tes attaques posent des marques sur l'ennemi. Au bout de plusieurs, elles explosent et font beaucoup de dégâts, surtout s'il a déjà perdu de la vie. Quand un allié immobilise un ennemi, ça le marque aussi.", "Changer de cible sans arrêt : tes marques s'étalent sans exploser."],
          adv: ["«Seconde peau» : cumuls de Plasma, explosion à 4 cumuls selon les PV manquants ; le [[CC]] allié applique des cumuls. Tes objets font évoluer tes sorts : regarde la barre d'évolution dans tes sorts.", "Ignorer les évolutions : ton build change la forme de ton combat."],
          kw: ["Attaques : marques", "Plusieurs : explosion"]
        },
        A: {
          deb: ["Tu tires une volée de missiles qui vont sur les ennemis proches. Plus il y a peu de cibles, plus l'ennemi reçoit de missiles : lance-la quand il est seul.", "La lancer près d'une vague de sbires : les missiles se répartissent sur eux."],
          adv: ["«Pluie d'Icathia» : missiles répartis sur les cibles proches ; isolée, la cible prend tout. Évoluée, elle tire davantage de missiles.", "A dans la vague pour [[poke]] : les sbires absorbent."],
          kw: ["A : missiles", "Cible seule : tout"]
        },
        Z: {
          deb: ["Tu tires un rayon très loin qui pose des marques et fait des dégâts. Il révèle l'ennemi un instant.", "Le tirer à travers les sbires : il s'arrête sur le premier."],
          adv: ["«Rayon du Néant» : [[skillshot]] longue portée qui ajoute des cumuls ; évolué, il en ajoute plus et sa recharge baisse s'il touche un champion. Marque une cible pour ton R.", "Z au hasard de loin : sans cumuls derrière, il est faible."],
          kw: ["Z : rayon lointain", "Pose des marques"]
        },
        E: {
          deb: ["Tu cours plus vite pendant un instant, puis tu attaques plus vite. Utilise-le pour te replacer ou fuir.", "Le lancer au contact de l'ennemi : tu ne tapes pas pendant que tu cours."],
          adv: ["«Surpresseur» : [[MS]] puis AS ; évolué, invisibilité brève. Repositionnement ou esquive d'un [[skillshot]].", "E en plein [[trade]] : tu coupes ton enchaînement d'attaques."],
          kw: ["E : cours vite", "Puis tape vite"]
        },
        R: {
          deb: ["Tu fonces sur un ennemi <b>marqué</b> par tes attaques, et tu reçois un bouclier. Saute derrière lui ou loin des autres ennemis.", "Foncer au milieu de leur équipe : tu meurs malgré le bouclier."],
          adv: ["«Instinct meurtrier» : dash vers un champion marqué, [[shield]]. Sert à l'[[engage]] sur une cible marquée par Z ou par le [[CC]] allié, ou à fuir vers un marqué loin du danger.", "R vers la [[frontline]] : tu n'atteins pas leur carry."],
          kw: ["R : fonce sur marqué", "Puis bouclier"]
        }
      },
      links: {
        deb: "Attaque pour marquer, puis <kbd>A</kbd> quand l'ennemi est seul. <kbd>Z</kbd> de loin pour marquer. Ultime <kbd>R</kbd> sur un ennemi marqué, et attaque jusqu'à l'explosion.",
        adv: "Z (marque) → R → A sur la cible isolée → AA jusqu'à l'explosion. [[CC]] allié = cumuls gratuits : suis l'[[engage]]."
      },
      combos: [
        { n: 'Burst', k: 'AA A AA', deb: "Attaque, missiles, attaque : explosion.", adv: "AA, A (cible isolée), AA jusqu'à 4 cumuls." },
        { n: 'Engage', k: 'Z R A', deb: "Rayon, fonce, missiles.", adv: "Z marque → R → A → autos." },
        { n: 'Repli', k: 'E', deb: "Cours vite pour te replacer.", adv: "E (invisibilité évoluée) pour casser le ciblage." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Attaque l'ennemi quand ton support l'immobilise."],
          ["Niveaux 4 à 6", "Missiles quand l'ennemi est seul, loin de ses sbires."],
          ["Niveau 6", "Ultime : fonce sur un ennemi marqué par ton support."],
          ["Après 14:00", "Suis ton équipe quand elle lance un combat."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] avec le [[CC]] du support."],
          ["6 à 14", "[[Roam]] et R sur les [[gank]]."],
          ["14 à 25", "Évolutions, [[skirmish]]."],
          ["25+", "[[Flank]] puis R sur la [[backline]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Tue les sbires près de l'ennemi : tes missiles vont sur lui."],
        ["Contre un [[poke]] fort", "Laisse la vague venir vers ta tour."],
        ["Avant un [[roam]]", "Pousse, puis suis ton support ou ton jungler."]
      ],
      spikes: {
        strong: "Niveau 6, puis à chaque évolution.",
        weak: "Avant ton premier objet contre les tireurs à longue portée.",
        list: [["Niveau 6", "Ultime"], ["Premier objet", "Dégâts fixes", 6672], ["Deux objets", "Rayon évolué", 3115], ["Trois objets", "Vitesse d'attaque", 3124]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Elle te harcèle de plus loin et pose ses pièges. Reste derrière les sbires et attends ton jungler."],
          ["Draven", "Il gagne les échanges tôt. [[Farm]] près de ta tour jusqu'au niveau 6."],
          ["Varus", "Il te harcèle de loin. Esquive sa flèche sur le côté avec E."],
          ["Ezreal", "Il te harcèle et fuit ton ultime. [[Farm]] et attends les combats."],
          ["Ashe", "Elle te ralentit et ton ultime atterrit à sa portée. Fonce seulement si ton support la tient."]
        ],
        easy: [
          ["Aphelios", "Pas de fuite : R sur lui quand il est marqué."],
          ["KogMaw", "Immobile : fonce sur lui avec R."],
          ["Jinx", "Pas de fuite tôt : missiles quand elle est seule."],
          ["Twitch", "Fragile : rayon puis R quand il se montre."],
          ["Sivir", "Fragile : missiles quand son bouclier est utilisé."]
        ]
      },
      synergy: [
        ["Nautilus", "Son crochet et ses immobilisations posent tes marques : R sur la cible dès qu'il l'attrape."],
        ["Leona", "Son [[engage]] marque toute la cible : tu fonces derrière elle avec R et tes missiles sur la cible seule."],
        ["Alistar", "Son combo projette et immobilise : ces [[CC]] ajoutent des marques, ton explosion arrive plus vite."],
        ["Rakan", "Son saut et son ultime immobilisent plusieurs ennemis : tu choisis la cible marquée la plus isolée."]
      ],
      builds: [
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Pour plus de dégâts magiques", [3089], "Coiffe de Rabadon : tes missiles et marques font plus mal."],
        ["Contre des tanks", [6672], "Tueur de krakens : dégâts fixes toutes les quelques attaques."],
        ["Pour tes évolutions", [3115], "Dent de Nashor : vers l'évolution du rayon."]
      ],
      teamfight: "Attends que ton équipe engage. Marque une cible isolée, puis R et missiles. Ne fonce pas sur leur [[frontline]].",
      mistakes: {
        deb: [
          ["Lancer les missiles dans les sbires", "Ils se répartissent sur eux : attends que l'ennemi soit seul."],
          ["Ultime au milieu de leur équipe", "Ton bouclier ne suffit pas : fonce sur un ennemi isolé ou loin du danger."],
          ["Changer de cible sans arrêt", "Les marques ne se cumulent pas : reste sur la même cible jusqu'à l'explosion."]
        ],
        adv: [
          ["Ignorer les évolutions", "Regarde quel sort évolue avec ton prochain objet et adapte ton combat."],
          ["E au contact", "Tu ne tapes pas pendant la course : lance-le avant le [[trade]] ou pour te replacer."],
          ["R sur la [[frontline]]", "Tu n'atteins pas leur carry : marque d'abord la [[backline]] avec Z."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin en ligne.", "Reste derrière les sbires et attends que ton support les immobilise."],
          ["Ils vont rester groupés.", "Tes missiles se répartissent : attends qu'un ennemi s'isole."]
        ],
        adv: [
          ["Ils ont du [[peel]] autour de leur carry.", "Attends qu'il soit utilisé, puis R avec Z déjà posé."],
          ["Ils ont du [[burst]] sur toi.", "Ange gardien et E pour casser le ciblage."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "Attaque après ton support", "Missiles sur ennemi seul"],
          mid: ["Ultime sur ennemi marqué", "Suis ton support"],
          late: ["Suis l'engage", "Cible isolée"],
          keys: ["A : missiles", "Z : marque de loin", "R : fonce sur marqué"]
        },
        adv: {
          early: ["Trade sur le CC", "Farm contre le poke", "Missiles cible isolée"],
          mid: ["Kraken en premier", "Roam avec R"],
          late: ["Flank la backline", "Évolutions des sorts"],
          keys: ["CC allié : cumuls", "E : invisibilité évoluée", "Ange contre burst"]
        }
      }
    }
  }
};
