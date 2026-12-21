export default {
  id: 'Thresh',
  roles: {
    support: {
      identity: {
        deb: "Thresh est un <b>geôlier</b> qui attrape les ennemis. Il lance un <b>crochet</b> qui attire l'ennemi <kbd>A</kbd>, et peut se tirer jusqu'à lui. Il lance une <b>lanterne</b> à un allié pour le ramener près de lui et le protéger <kbd>Z</kbd>, <b>repousse ou attire</b> avec sa chaîne <kbd>E</kbd>, et pose une <b>cage</b> qui ralentit <kbd>R</kbd>.",
        adv: "Support de [[pick]] et de [[peel]] polyvalent : «Peine capitale» attrape et permet de se tirer à la cible. «Lien des ténèbres» donne un [[shield]] et une relocalisation alliée (sauvetage ou [[engage]] à deux). «Fauchage» projette dans la direction choisie : avant pour repousser, arrière pour ramener. «Damnation» : les âmes augmentent armure et puissance. Sa [[win condition]] : crochets décisifs et lanternes qui sauvent ou amènent un allié."
      },
      spells: {
        P: {
          deb: ["Les ennemis qui meurent près de toi laissent parfois une âme. Ramasse-la : tu deviens plus solide et plus fort pour toujours.", "Oublier les âmes : passe dessus entre deux échanges."],
          adv: ["«Damnation» : âmes = armure et puissance permanentes. Ton [[scaling]] personnel.", "Ignorer les âmes en roam : ramasse-les avant de partir."],
          kw: ["Ramasse les âmes", "Plus solide à chaque âme"]
        },
        A: {
          deb: ["Tu lances un crochet qui attrape l'ennemi et l'attire. Relance pour te tirer jusqu'à lui. Vise leur tireur quand il prend un sbire.", "Lancer le crochet au hasard : attends qu'il soit en train d'attaquer ou bloqué."],
          adv: ["«Peine capitale» : [[pick]] + ruée optionnelle. Rater coûte très cher : vise les cibles qui ne peuvent pas esquiver.", "Se tirer sur un ennemi au milieu des siens : relance seulement si ton équipe suit."],
          kw: ["A : crochet qui attire", "Vise quand il attaque"]
        },
        Z: {
          deb: ["Tu lances une lanterne près d'un allié. S'il clique dessus, il est ramené près de toi avec un bouclier. Elle sauve un allié ou l'amène au combat.", "La lancer sans prévenir : préviens ton allié, ou lance-la quand il fuit."],
          adv: ["«Lien des ténèbres» : [[shield]] + relocalisation alliée. Sauvetage, [[engage]] avec le jungler, retour sous tour.", "Lanterne trop loin de ton allié : lance-la sur sa trajectoire de fuite."],
          kw: ["Z : lanterne de sauvetage", "Sur sa fuite"]
        },
        E: {
          deb: ["Ta chaîne balaie devant toi : elle repousse les ennemis vers l'avant ou les ramène vers l'arrière selon ta visée. Sert à repousser un plongeur.", "Le ramener vers toi quand il plonge sur ton tireur : repousse-le."],
          adv: ["«Fauchage» : knock directionnel, [[slow]], autos chargées en passif. [[Peel]] ou suivi de crochet.", "Direction ratée : arrière pour ramener, avant pour repousser."],
          kw: ["E : repousse ou ramène", "Choisis la direction"]
        }
        ,
        R: {
          deb: ["Tu crées une cage autour de toi. Les ennemis qui traversent ses murs sont ralentis et blessés.", "La lancer loin des ennemis : mets-toi au milieu d'eux."],
          adv: ["«La cage» : murs qui [[slow]] lourdement. Le premier mur brisé est le plus fort.", "R sans ennemis piégés : place-toi pour qu'ils doivent traverser."],
          kw: ["R : cage qui ralentit", "Au milieu d'eux"]
        }
      },
      links: {
        deb: "Crochet <kbd>A</kbd> sur leur tireur, puis <kbd>E</kbd> pour le ramener vers toi. Lanterne <kbd>Z</kbd> à ton tireur s'il est en danger.",
        adv: "A → E arrière → relance A → R. En défense : E avant sur le plongeur → Z sur l'[[ADC]]."
      },
      combos: [
        { n: 'Prise', k: 'A E R', deb: "Crochet, chaîne, cage.", adv: "A → relance → E arrière → R." },
        { n: 'Sauvetage', k: 'Z E', deb: "Lanterne, repousse.", adv: "Z sur l'ADC → E avant." },
        { n: 'Engage du jungler', k: 'Z A', deb: "Lanterne au jungler, crochet.", adv: "Z jungler → A → relance." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Crochet quand leur tireur prend un sbire."],
          ["Niveaux 4 à 6", "Lanterne pour faire venir ton jungler."],
          ["Niveau 6", "Cage autour des ennemis attrapés."],
          ["Après 14:00", "Attrape un ennemi isolé avant les objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Pick]] niveau 2, âmes."],
          ["6 à 14", "[[Roam]] mid, lanterne pour le jungler."],
          ["14 à 25", "[[Pick]] avant le [[drake]]."],
          ["25+", "[[Peel]] et cage sur leur [[engage]]."]
        ]
      },
      waves: [
        ["Pour attraper", "Crochet quand leur tireur prend un sbire."],
        ["Contre un support de poke", "Reste derrière tes sbires et attends."],
        ["Pour les âmes", "Passe près des sbires qui meurent."]
      ],
      spikes: {
        strong: "Niveau 2 et niveau 6.",
        weak: "Contre les boucliers anti-sorts.",
        list: [["Niveau 6", "Cage"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Morgana", "Son bouclier annule ton crochet. Attends qu'elle le pose."],
          ["Braum", "Son bouclier bloque ton crochet. Vise par le côté."],
          ["Janna", "Elle repousse tes engages. Attends sa tornade."],
          ["Lulu", "Elle transforme ta cible. Attaque après sa métamorphose."],
          ["Soraka", "Elle soigne tes prises. Vise-la en premier."]
        ],
        easy: [
          ["Sona", "Elle est fragile : crochet dès qu'elle avance."],
          ["Yuumi", "Son tireur est seul : crochet sur lui."],
          ["Seraphine", "Elle n'a pas de fuite : crochet."],
          ["Milio", "Il ne repousse pas : crochet sur son tireur."],
          ["Zilean", "Il est fragile : crochet après sa bombe."]
        ]
      },
      synergy: [
        ["Kalista", "Elle te lance : crochet à l'atterrissage."],
        ["Lucian", "Il suit vite ton crochet."],
        ["Draven", "Ton crochet lui donne un kill."],
        ["Samira", "Elle suit ton crochet avec son combo."]
      ],
      builds: [
        ["Contre une équipe qui plonge", [3190], "Médaillon de l'Iron Solari : bouclier de groupe."],
        ["Pour protéger le tireur", [3109], "Vœu du chevalier : tu prends ses dégâts."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques : contre les autos."],
        ["Pour le tireur", [3050, 4401], "Zeke ou Force de la nature selon leurs dégâts."]
      ],
      teamfight: "Cherche un crochet sur un carry isolé avant le combat. En combat, repousse les plongeurs avec la chaîne, lance la lanterne au tireur en danger et pose la cage au milieu d'eux.",
      mistakes: {
        deb: [
          ["Crochet au hasard", "Il revient lentement : vise quand il attaque."],
          ["Se tirer seul sur eux", "Tu meurs : relance si ton équipe suit."],
          ["Oublier les âmes", "Tu restes faible : ramasse-les."]
        ],
        adv: [
          ["Mauvaise direction du E", "Il s'échappe : arrière pour ramener."],
          ["Lanterne sans prévenir", "Ton allié ne clique pas : préviens-le."],
          ["Crochet sur un bouclier", "Annulé : attends leur bouclier."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur ton tireur.", "Chaîne vers l'avant pour les repousser loin de lui."],
          ["Ils vont rester derrière leurs sbires.", "Le crochet s'arrête sur les sbires : attends un angle libre."]
        ],
        adv: [
          ["Ils ont un bouclier anti-sorts.", "Ton crochet serait annulé : lance-le après leur bouclier."],
          ["Ils ont du [[dive]].", "Médaillon tôt et lanterne pour sortir ton tireur."]
        ]
      },
      compact: {
        deb: {
          early: ["Crochet quand il farme", "Ramasse les âmes", "Lanterne en danger"],
          mid: ["Lanterne au jungler", "Cage autour d'eux"],
          late: ["Attrape un isolé", "Repousse les plongeurs"],
          keys: ["A : crochet qui attire", "Z : lanterne de sauvetage", "E : repousse ou ramène"]
        },
        adv: {
          early: ["Pick niveau 2", "Âmes ramassées", "Angle libre"],
          mid: ["Roam mid", "Médaillon en premier"],
          late: ["Pick avant drake", "Cage sur l'engage"],
          keys: ["Relance A si suivi", "E arrière ou avant", "Z sur la fuite"]
        }
      }
    }
  }
};
