export default {
  id: 'Neeko',
  roles: {
    mid: {
      identity: {
        deb: "Neeko est une <b>magicienne</b> qui peut se <b>déguiser</b> en un allié pour tromper l'ennemi. Sa graine <kbd>A</kbd> fait des dégâts, sa spirale <kbd>E</kbd> <b>immobilise</b> tous ceux qu'elle traverse. Son ultime <kbd>R</kbd> la fait sauter et <b>étourdit</b> tous les ennemis autour à l'atterrissage.",
        adv: "Mage de [[burst]] et d'[[engage]] : «Mirage inné» déguise Neeko en allié (et cache la préparation de R), «Spirale épineuse» [[root]] tout ce qu'elle traverse, plus longtemps après un champion. «Floraison renversante» [[stun]] de zone. Sa [[win condition]] : [[flank]] déguisée, puis R au milieu d'une équipe groupée."
      },
      spells: {
        P: {
          deb: ["Tu peux prendre l'apparence d'un allié. L'ennemi croit que tu es lui, jusqu'à ce que tu lances un sort ou prennes de gros dégâts.", "Se déguiser en un allié qui ne serait jamais là : choisis-en un qui pourrait y être."],
          adv: ["«Mirage inné» : déguisement en allié, rompu par un sort offensif ou des dégâts. Cache aussi la préparation de R : approche déguisée.", "Déguisement en [[ADC]] seul dans la jungle : l'ennemi comprend."],
          kw: ["Déguisée en un allié", "Trompe l'ennemi"]
        },
        A: {
          deb: ["Tu lances une graine qui explose ; elle explose encore si elle touche un champion. Vise le mage ennemi quand il prend un sbire.", "La lancer sur la vague sans toucher le champion."],
          adv: ["«Explosion florale» : dégâts de zone, éclosions bonus sur champion ou au kill. [[Poke]] et [[waveclear]].", "A sur la vague quand le mage est à portée : tu perds l'échange."],
          kw: ["A : graine qui explose", "Explose encore sur champion"]
        },
        Z: {
          deb: ["Toutes les trois attaques, tu fais des dégâts bonus. Active-la pour envoyer un faux Neeko : l'ennemi peut le suivre.", "Envoyer le clone tout droit : l'ennemi devine que c'est un piège."],
          adv: ["«Métaclonage» : dégâts magiques toutes les 3 autos et [[MS]]. Clone redirigeable pour feinter une fuite ou un [[engage]].", "Clone dans une direction illogique : l'ennemi l'ignore."],
          kw: ["Z : clone de Neeko", "Trompe en fuite"]
        },
        E: {
          deb: ["Tu tires une spirale qui immobilise tous les ennemis traversés. Elle grandit et dure plus après avoir traversé un sbire tué ou un champion.", "La tirer sans viser un champion : elle ne s'agrandit pas."],
          adv: ["«Spirale épineuse» : [[root]] de tous les traversés, renforcée après un champion ou un kill. Vise à travers un sbire bas pour la renforcer.", "E gâchée en [[waveclear]] : plus de [[root]] contre l'assassin."],
          kw: ["E : spirale qui immobilise", "Grandit après un champion"]
        },
        R: {
          deb: ["Tu sautes en l'air : les ennemis autour sont soulevés, puis étourdis à l'atterrissage. Si tu es déguisée, l'ennemi ne voit pas venir le saut.", "Le lancer loin des ennemis : ils sortent avant l'atterrissage."],
          adv: ["«Floraison renversante» : [[knock-up]] puis [[stun]] de zone. Déguisée → R invisible ; Flash pendant la préparation.", "R visible sans déguisement : ils s'éloignent."],
          kw: ["R : saute et étourdit", "Cachée si déguisée"]
        }
      },
      links: {
        deb: "Graine <kbd>A</kbd> sur le mage. Spirale <kbd>E</kbd> pour l'immobiliser, puis graine. Pour un gros combat : déguise-toi, approche-toi, puis <kbd>R</kbd>.",
        adv: "E → A. Déguisement → R → Flash dans le groupe → E → A."
      },
      combos: [
        { n: 'Échange', k: 'E A', deb: "Spirale, puis graine.", adv: "E → A → autos." },
        { n: 'Engagement', k: 'R FL E A', deb: "Ultime, saut, spirale, graine.", adv: "R → Flash → E → A." },
        { n: 'Feinte', k: 'Z', deb: "Clone pour tromper.", adv: "Z en fuite." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Graine sur le mage quand il prend un sbire."],
          ["Niveaux 4 à 6", "Spirale à travers un sbire pour l'immobiliser plus."],
          ["Niveau 6", "Ultime déguisée sur deux ennemis ou plus."],
          ["Après 14:00", "Déguise-toi en un allié et approche leur groupe."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, [[prio]]."],
          ["6 à 14", "[[Roam]] avec R déguisée."],
          ["14 à 25", "[[Flank]] aux [[objectif]]."],
          ["25+", "R sur le groupe."]
        ]
      },
      waves: [
        ["Pour harceler", "Graine sur le mage quand il prend un sbire."],
        ["Pour bouger", "Pousse avec la graine, puis pars aider."],
        ["Contre un assassin", "Garde E pour l'immobiliser."]
      ],
      spikes: {
        strong: "Niveau 6, puis avec Écho de Luden.",
        weak: "Contre les assassins qui la rattrapent.",
        list: [["Niveau 6", "Étourdit en zone"], ["Premier objet", "Gros dégâts", 6655], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Syndra", "Sa portée et sa poussée te tiennent loin. Spirale quand elle approche pour lancer sa boule."],
          ["Zed", "Ses ombres te tombent dessus. Garde E pour son retour et achète Zhonya."],
          ["Fizz", "Il esquive ta spirale. Spirale après sa perche."],
          ["Cassiopeia", "Elle te ralentit et te harcèle. Ne joue pas au contact."],
          ["Viktor", "Sa portée te harcèle. Spirale quand il avance."]
        ],
        easy: [
          ["Xerath", "Il n'a pas de fuite : spirale à travers un sbire, puis graine."],
          ["Velkoz", "Il est fragile et lent : spirale quand il lance son rayon."],
          ["Lux", "Elle est fragile au contact : approche déguisée et spirale."],
          ["Ziggs", "Il est fragile : spirale quand il avance pour sa bombe."],
          ["Veigar", "Il est faible tôt : harcèle-le avec la graine avant ses cumuls."]
        ]
      },
      synergy: [
        ["Amumu", "Son ultime fige les ennemis : ton ultime les étourdit tous."],
        ["Orianna", "Son ultime regroupe : tu sautes au milieu."],
        ["MissFortune", "Ton ultime les retient dans son cône."],
        ["Malphite", "Vos deux ultimes de zone se suivent."]
      ],
      builds: [
        ["Pour plus de dégâts", [6655], "Écho de Luden : ta graine fait plus de dégâts."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : après ton ultime au milieu, tu deviens intouchable."],
        ["Contre de la RM", [3135], "Bâton du vide : perce la résistance magique."]
      ],
      teamfight: "Déguise-toi en un allié et approche-toi de leur groupe sur le côté. Lance ton ultime : déguisée, l'ennemi ne voit pas la préparation. Après l'étourdissement, spirale et graine, puis Zhonya si tu es au milieu.",
      mistakes: {
        deb: [
          ["Ultime sans déguisement", "L'ennemi voit la préparation et s'éloigne : déguise-toi d'abord."],
          ["Spirale sans viser un champion", "Elle est ton immobilisation : vise le champion."],
          ["Déguisement peu crédible", "Prends un allié qui pourrait être là."]
        ],
        adv: [
          ["E en [[waveclear]]", "Garde-la contre les assassins."],
          ["R sans Flash", "Flash pendant la préparation pour mieux viser."],
          ["Rester en ligne", "[[Roam]] déguisée après le niveau 6."]
        ]
      },
      enemy: {
        deb: [
          ["Ils jouent groupés.", "Ultime déguisée au milieu."],
          ["Ils ont des assassins.", "Garde la spirale et Zhonya."]
        ],
        adv: [
          ["Ils ont de la vision partout.", "Déguisement moins efficace : joue la spirale."],
          ["Ils ont du [[poke]].", "Pousse et [[roam]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Graine sur le mage", "Spirale qui immobilise", "Pousse puis aide"],
          mid: ["Ultime déguisée", "Approche-toi sans être vue"],
          late: ["Déguise-toi en allié", "Ultime au milieu"],
          keys: ["E : spirale qui immobilise", "Déguisement en allié", "R : saute et étourdit"]
        },
        adv: {
          early: ["Poke A", "Prio de vague", "Luden en premier"],
          mid: ["Roam avec R", "Flank déguisée"],
          late: ["Flash pendant R", "Zhonya après R"],
          keys: ["E via sbire bas", "Z pour feinter", "R caché par déguisement"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Neeko <b>harcèle</b> en ligne et <b>immobilise</b> avec sa spirale <kbd>E</kbd>. Son déguisement lui permet de surprendre leur tireur. Son ultime <kbd>R</kbd> étourdit tout le monde autour d'elle dans les combats.",
        adv: "Support mage de [[pick]] : «Spirale épineuse» [[root]] multi-cibles, «Explosion florale» [[poke]], «Floraison renversante» [[engage]] de zone. Le déguisement cache tes approches dans la rivière. Sa [[win condition]] : gagner la ligne au [[poke]] et engager avec R caché."
      },
      spells: {
        P: {
          deb: ["Déguise-toi en un sbire ou un allié pour approcher leur tireur.", "Se déguiser en sbire en plein combat : on le remarque, prends un allié."],
          adv: ["«Mirage inné» : se déguiser en sbire en ligne permet d'approcher pour E ou R.", "Déguisement grillé par un sort : approche sans rien lancer."],
          kw: ["Déguisée en sbire", "Approche sans être vue"]
        },
        A: {
          deb: ["Ta graine harcèle leur tireur. Ne vise pas les sbires.", "Tuer les sbires de ton tireur : il perd son or."],
          adv: ["«Explosion florale» : [[poke]] sur leur [[ADC]] uniquement.", "A sur la vague : [[push]] inutile, vise leur [[ADC]]."],
          kw: ["A : graine sur le tireur", "Laisse les sbires"]
        },
        Z: {
          deb: ["Toutes les trois attaques, dégâts bonus ; le clone trompe l'ennemi.", "Clone tout droit : envoie-le dans une direction crédible."],
          adv: ["«Métaclonage» : clone pour feinter un [[engage]] ou une fuite.", "Clone sans logique : l'ennemi l'ignore."],
          kw: ["Z : clone trompeur", "Pour fuir"]
        },
        E: {
          deb: ["La spirale immobilise leur tireur et leur support si elle les traverse tous les deux.", "La lancer à travers les sbires sans viser : elle n'immobilise personne d'utile."],
          adv: ["«Spirale épineuse» : [[root]] sur les deux de la ligne si alignés.", "E spammée : plus rien contre l'[[engage]]."],
          kw: ["E : immobilise les deux", "Vise s'ils sont alignés"]
        },
        R: {
          deb: ["Saute au milieu des deux ennemis pour les étourdir.", "Sauter loin d'eux : ils sortent avant l'atterrissage."],
          adv: ["«Floraison renversante» : [[engage]] 2v2, caché par le déguisement.", "R visible : déguise-toi avant."],
          kw: ["R : étourdit autour", "Engage la ligne"]
        }
      },
      links: {
        deb: "Graine <kbd>A</kbd> sur leur tireur. Spirale <kbd>E</kbd> s'ils sont alignés. Ultime <kbd>R</kbd> déguisée au milieu.",
        adv: "[[Poke]] A, E sur les deux, R caché en 2v2."
      },
      combos: [
        { n: 'Poke', k: 'A', deb: "Graine sur le tireur.", adv: "A." },
        { n: 'Prise', k: 'E A', deb: "Spirale, graine.", adv: "E → A." },
        { n: 'Combat', k: 'R E', deb: "Ultime, spirale.", adv: "R → E → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur."],
          ["Niveaux 4 à 6", "Spirale quand ils sont alignés."],
          ["Niveau 6", "Ultime au milieu d'eux."],
          ["Après 14:00", "Balises, ultime caché aux objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Poke]], [[lane bully]]."],
          ["6 à 14", "R caché en 2v2."],
          ["14 à 25", "[[Pick]] dans la rivière."],
          ["25+", "R sur le groupe."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires."],
        ["Pour harceler", "Graine quand leur tireur prend un sbire."],
        ["Avant un [[objectif]]", "Balises et approche déguisée."]
      ],
      spikes: {
        strong: "Niveau 6, puis avec Tourment de Liandry.",
        weak: "Contre les supports qui foncent sur elle au niveau 2.",
        list: [["Niveau 6", "Étourdit en zone"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Intouchable", 3157]]
      },
      matchups: {
        hard: [
          ["Leona", "Elle fonce sur toi et t'étourdit. Spirale quand elle arrive, puis recule."],
          ["Nautilus", "Son ancre t'attrape. Reste derrière les sbires et garde la spirale pour lui."],
          ["Blitzcrank", "Son grappin t'attrape. Reste derrière les sbires."],
          ["Pyke", "Il esquive ta spirale et fonce. Spirale à son arrivée."],
          ["Alistar", "Il t'engage au contact. Ne reste pas devant."]
        ],
        easy: [
          ["Soraka", "Elle est fragile : spirale et graine quand elle avance."],
          ["Sona", "Elle est fragile et sans fuite."],
          ["Yuumi", "Son tireur est seul : spirale sur lui."],
          ["Janna", "Elle a peu de dégâts : harcèle librement."],
          ["Karma", "Sa portée est proche de la tienne : spirale quand elle avance."]
        ]
      },
      synergy: [
        ["MissFortune", "Ton ultime retient les ennemis dans son cône de balles."],
        ["Jhin", "Ta spirale immobilise : son tir le plus fort touche."],
        ["Ezreal", "Vous harcelez tous les deux de loin."],
        ["Samira", "Ton ultime étourdit : elle entre avec son combo."]
      ],
      builds: [
        ["Pour plus de dégâts", [6653], "Tourment de Liandry : brûlure sur ceux que tu immobilises."],
        ["Pour finir", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."],
        ["Contre des plongeurs", [3157], "Sablier de Zhonya : après ton ultime, tu deviens intouchable."],
        ["Contre des soins", [3165], "Morellonomicon : réduit leurs soins."]
      ],
      teamfight: "Reste derrière ton tireur en harcelant. Si les ennemis se groupent, déguise-toi, approche-toi sur le côté et lance l'ultime au milieu, puis spirale et Zhonya. Sinon, spirale sur celui qui plonge sur ton tireur.",
      mistakes: {
        deb: [
          ["Tuer les sbires de ton tireur", "Vise leur tireur avec la graine."],
          ["Ultime loin des ennemis", "Ils sortent avant l'atterrissage : approche d'abord."],
          ["Spirale à travers les sbires sans viser", "Vise le champion."]
        ],
        adv: [
          ["R visible", "Déguise-toi avant pour cacher la préparation."],
          ["E spammée", "Garde-la contre l'[[engage]] adverse."],
          ["Jouer devant", "Tu es fragile : reste derrière les sbires."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Spirale à leur arrivée."],
          ["Ils restent loin.", "Déguise-toi pour approcher."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Zhonya et E."],
          ["Ils ont des soins.", "Morellonomicon."]
        ]
      },
      compact: {
        deb: {
          early: ["Graine sur leur tireur", "Laisse les sbires", "Spirale s'ils sont alignés"],
          mid: ["Ultime au milieu d'eux", "Balises au dragon"],
          late: ["Déguise-toi pour approcher", "Ultime sur leur groupe"],
          keys: ["E : immobilise les deux", "Déguisée en sbire", "R : étourdit autour"]
        },
        adv: {
          early: ["Poke sur l'ADC", "Lane bully", "E sur les deux alignés"],
          mid: ["R caché en 2v2", "Pick en rivière"],
          late: ["R sur le groupe", "Zhonya après R"],
          keys: ["Liandry en premier", "Morello contre soins", "Z pour feinter"]
        }
      }
    }
  }
};
