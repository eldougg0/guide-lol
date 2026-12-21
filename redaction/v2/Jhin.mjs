export default {
  id: 'Jhin',
  roles: {
    adc: {
      identity: {
        deb: "Jhin est un tireur qui tire <b>lentement mais fort</b>. Son arme n'a que <b>4 balles</b> : la 4e fait toujours un <b>coup critique</b> énorme, puis il doit recharger. Il pose des <b>pièges</b>, immobilise de très loin avec <kbd>Z</kbd> et finit les ennemis en fuite avec son ultime <kbd>R</kbd>.",
        adv: "Tireur à cadence fixe : «Murmure» transforme l'AS en AD et la 4e balle est un [[crit]] d'[[execute]] partiel. Il gère son chargeur comme une ressource : tirer la 4e balle sur un champion, recharger loin du combat. «Floraison mortelle» [[root]] à très longue portée toute cible touchée récemment par ton équipe. Sa [[win condition]] : [[poke]] et [[pick]] de loin, et un ultime qui achève les fuyards."
      },
      spells: {
        P: {
          deb: ["Tu as 4 balles. La 4e est toujours très forte. Après, tu recharges : attends un peu loin des ennemis. Regarde le chiffre de balles sous ton personnage.", "Tirer ta 4e balle sur un sbire quand l'ennemi est à portée : garde-la pour lui."],
          adv: ["«Murmure» : cadence fixe, AD bonus selon l'AS et le [[crit]], 4e balle critique et [[execute]] partiel, [[MS]] après un [[crit]]. Compte tes balles : un [[trade]] commence avec une 4e balle prête.", "Recharger au mauvais moment : 4 balles vides pendant l'[[engage]] adverse."],
          kw: ["4 balles, 4e forte", "Puis recharge"]
        },
        A: {
          deb: ["Tu lances une grenade qui rebondit sur plusieurs cibles. Elle fait plus mal après chaque cible tuée. Lance-la sur un sbire presque mort à côté de l'ennemi : elle rebondit sur lui en plus fort.", "La lancer directement sur l'ennemi : elle fait moins mal."],
          adv: ["«Grenade dansante» : rebonds jusqu'à 4 cibles, dégâts augmentés à chaque kill. Lance-la sur un sbire bas près du champion pour le [[poke]] amplifié.", "A sur un sbire plein : pas de bonus au rebond."],
          kw: ["A : grenade rebondit", "Kill : plus forte"]
        },
        Z: {
          deb: ["Tu tires une balle à très longue portée. Si l'ennemi a été touché récemment par toi, un allié ou ton piège, il est <b>immobilisé</b>.", "La tirer sur un ennemi que personne n'a touché : il est juste blessé, pas immobilisé."],
          adv: ["«Floraison mortelle» : [[skillshot]] énorme portée, traverse les sbires, [[root]] si la cible a été marquée par ton équipe. Enchaîne après le sort d'un allié ou d'un [[gank]].", "Z sans marque : tu gâches ton seul [[CC]]."],
          kw: ["Z : très loin", "Touché avant : immobilisé"]
        },
        E: {
          deb: ["Tu poses un <b>piège</b> invisible. Quand un ennemi marche dessus, il est ralenti puis blessé. Pose-les dans les buissons, devant toi quand on te poursuit, ou au bout de ta ligne.", "Les poser tous au même endroit : étale-les sur les chemins de l'ennemi."],
          adv: ["«Public captif» : pièges invisibles, [[slow]] et dégâts, et ils marquent pour Z. Sur un kill, un piège apparaît sur le corps. Sert à la vision, au [[zoner]] et à préparer un Z.", "Pièges posés au hasard : place-les sur ses chemins de retour et dans les buissons."],
          kw: ["E : piège invisible", "Ralentit et marque"]
        },
        R: {
          deb: ["Tu t'arrêtes et tu tires 4 grosses balles très loin. Elles ralentissent et font plus de dégâts aux ennemis blessés. La 4e est critique.", "Le lancer au milieu des ennemis : tu ne bouges plus pendant que tu tires."],
          adv: ["«Rappel de rideau» : 4 tirs canalisés en cône, dégâts selon la vie manquante, [[slow]], 4e critique. Pour achever les fuyards ou [[poke]] avant un combat.", "R au début d'un combat sur une [[frontline]] : tes tirs touchent le tank devant."],
          kw: ["R : 4 tirs lointains", "Achève les blessés"]
        }
      },
      links: {
        deb: "Attaque l'ennemi, puis tire <kbd>Z</kbd> : il est immobilisé. Grenade <kbd>A</kbd> sur un sbire presque mort à côté de lui. Pièges <kbd>E</kbd> dans les buissons. Ultime <kbd>R</kbd> pour finir ceux qui fuient.",
        adv: "AA (marque) → Z ([[root]]) → E sous la cible → 4e balle. A sur un sbire bas pour [[poke]]. R pour achever ou [[poke]] avant un [[objectif]]."
      },
      combos: [
        { n: 'Immobiliser', k: 'AA Z E', deb: "Attaque, balle lointaine, piège sous l'ennemi.", adv: "AA → Z [[root]] → E sous la cible." },
        { n: 'Harcèlement', k: 'A AA', deb: "Grenade sur un sbire presque mort, puis 4e balle.", adv: "A sur sbire bas (rebond amplifié) → 4e balle." },
        { n: 'Achever', k: 'R', deb: "Ultime sur ceux qui fuient.", adv: "R sur les cibles basses, 4e tir critique." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Garde ta 4e balle pour l'ennemi quand il s'approche."],
          ["Niveaux 4 à 6", "Quand ton support touche l'ennemi, tire <kbd>Z</kbd> pour l'immobiliser."],
          ["Niveau 6", "Ultime : finis les ennemis qui fuient, même loin."],
          ["Après 14:00", "Reste derrière ton équipe et pose des pièges devant elle."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] à la 4e balle, A amplifié."],
          ["6 à 14", "R sur les [[gank]] des autres lignes, [[plaques]]."],
          ["14 à 25", "[[Pick]] Z depuis le brouillard, pièges en vision."],
          ["25+", "[[Poke]] R avant le combat, recharge loin."]
        ]
      },
      waves: [
        ["Pour harceler", "Laisse des sbires bas près de l'ennemi : ta grenade rebondit sur lui plus forte."],
        ["Contre un [[engage]] fort", "Reste près de ta tour : pièges devant toi."],
        ["Avant un [[objectif]]", "Pousse la vague, puis pose des pièges autour de l'objectif."]
      ],
      spikes: {
        strong: "Niveau 6 et après Percepteur.",
        weak: "Après ta 4e balle, pendant la recharge.",
        list: [["Niveau 6", "Ultime : tirs lointains"], ["Premier objet", "Achève les bas", 6676], ["Deux objets", "Portée de la 4e balle", 3094], ["Trois objets", "Critiques énormes", 3031]]
      },
      matchups: {
        hard: [
          ["Draven", "Il gagne les échanges pendant ta recharge. Échange seulement avec la 4e balle prête, et recule après."],
          ["Samira", "Son Z bloque ta 4e balle et ton ultime. Tire Z quand elle a utilisé son vent, pas avant."],
          ["Lucian", "Il te tombe dessus pendant ta recharge. Pose un piège devant toi et recule quand tu recharges."],
          ["Kalista", "Elle saute partout et esquive ta Z. Vise-la quand elle est ralentie par ton piège."],
          ["Yasuo", "Son mur de vent bloque ta Z et ton ultime. Attends qu'il l'ait utilisé."]
        ],
        easy: [
          ["Ashe", "Elle a peu de fuite : Z après sa flèche ou après ton attaque."],
          ["Aphelios", "Pas de fuite : pièges et Z sur lui."],
          ["Varus", "Il est fragile et immobile : 4e balle et Z."],
          ["Jinx", "Elle a peu de fuite tôt : harcèle à la grenade."],
          ["KogMaw", "Pas de fuite : Z quand ton support le touche."]
        ]
      },
      synergy: [
        ["Thresh", "Son crochet marque la cible : ta Z l'immobilise à la suite."],
        ["Nautilus", "Son crochet et son [[CC]] marquent : ta Z suit pour un long [[root]]."],
        ["Zyra", "Ses racines marquent : ta Z prolonge l'immobilisation."],
        ["Leona", "Son [[engage]] marque : ta Z et tes pièges suivent."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes balles traversent leur armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Pour harceler plus loin", [3094], "Canon ultrarapide : ta 4e balle a plus de portée."],
        ["Pour achever", [6676], "Percepteur : tue les ennemis sous un seuil de vie."]
      ],
      teamfight: "Reste loin derrière. Pose des pièges devant ton équipe. Tire <kbd>Z</kbd> sur l'ennemi que ton équipe vient de toucher. Garde ton ultime pour finir ceux qui fuient, ou harcèle avant le combat.",
      mistakes: {
        deb: [
          ["Gâcher la 4e balle sur un sbire", "Garde-la pour l'ennemi quand il s'approche."],
          ["Z sur un ennemi non touché", "Il est juste blessé : attaque-le d'abord ou attends ton support."],
          ["Ultime au milieu des ennemis", "Tu ne bouges plus : lance-le de loin."]
        ],
        adv: [
          ["Recharger au mauvais moment", "Recharge loin du combat : les 4 balles doivent être prêtes à l'[[engage]]."],
          ["Pièges en tas", "Étale-les sur les chemins de fuite et dans les buissons."],
          ["R sur la [[frontline]]", "Vise la [[backline]] ou les fuyards, tes tirs s'arrêtent sur le premier champion."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont attaquer pendant que tu recharges.", "Recule après ta 4e balle."],
          ["Ils vont se cacher derrière les sbires.", "Ta Z traverse les sbires : vise-les."]
        ],
        adv: [
          ["Ils ont des boucliers ou des murs de projectiles.", "Attends qu'ils les utilisent avant Z ou R."],
          ["Ils ont du [[dive]].", "Pièges devant toi et Ange gardien."]
        ]
      },
      compact: {
        deb: {
          early: ["Garde ta 4e balle", "Grenade sur sbire bas", "Pièges dans les buissons"],
          mid: ["Z après ton support", "Ultime sur les fuyards"],
          late: ["Reste loin derrière", "Recharge hors combat"],
          keys: ["4e balle : forte", "Z : immobilise", "E : piège"]
        },
        adv: {
          early: ["Trade avec la 4e balle", "A amplifié sur sbire", "Pièges en vision"],
          mid: ["Percepteur en premier", "R sur les gank"],
          late: ["Pick Z de loin", "R avant le combat"],
          keys: ["Z après une marque", "Dominik contre tanks", "Recharge loin"]
        }
      }
    }
  }
};
