export default {
  id: 'Rengar',
  roles: {
    jungle: {
      identity: {
        deb: "Rengar est un <b>chasseur</b> qui bondit depuis les <b>buissons</b>. Quand il est caché dans un buisson, son attaque le fait sauter sur l'ennemi. Après trois sorts, son prochain sort est <b>renforcé</b>. Son ultime <kbd>R</kbd> le rend <b>invisible</b> et lui montre l'ennemi le plus proche.",
        adv: "Jungler [[assassin]] : «Prédateur invisible» bond depuis les buissons (ou pendant R), Férocité (4 cumuls) qui renforce un sort : A (dégâts), Z (soin + purge des [[CC]]), E ([[root]]). «Chasseur-né» camouflage, [[MS]] et traque du champion le plus proche. Trophées au collier sur les kills. Sa [[win condition]] : [[gank]] depuis les buissons et R sur le carry isolé."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'gank:mid', 'scut', 'drag'],
        deb: "Fais tous tes camps, puis va aider la ligne la plus proche en passant par les buissons. Attends dans le buisson que l'ennemi s'approche.",
        adv: "Tous les camps rapide (bond depuis les buissons des camps), puis [[gank]] avec Férocité pleine. Garde l'E renforcée pour immobiliser la cible."
      },
      spells: {
        P: {
          deb: ["Dans un buisson, ton attaque te fait sauter sur l'ennemi. Chaque sort remplit ta Férocité ; pleine, ton prochain sort est plus fort.", "Attaquer en marchant à découvert : pas de saut, passe par un buisson."],
          adv: ["«Prédateur invisible» : bond depuis les buissons, Férocité à 4 cumuls, trophées sur kills. Prépare la Férocité avant de bondir.", "Bondir sans Férocité pleine : remplis-la avant."],
          kw: ["Buisson : saut sur l'ennemi", "Férocité pleine : renforcé"]
        },
        A: {
          deb: ["Ta prochaine attaque fait plus mal. Renforcée, elle fait encore plus et tu attaques plus vite.", "La gâcher avant le saut : garde-la pour après."],
          adv: ["«Esprit sauvage» : relance d'attaque avec dégâts bonus ; renforcée = gros [[burst]] + AS.", "A renforcée au mauvais moment : garde-la pour le [[burst]]."],
          kw: ["A : coup renforcé", "Gros dégâts"]
        },
        Z: {
          deb: ["Un rugissement blesse autour et te soigne. Renforcé, il te libère des immobilisations.", "Le gâcher alors qu'on va t'immobiliser : garde-le renforcé."],
          adv: ["«Rugissement» : dégâts de zone, soin selon les dégâts reçus. Renforcé = purge des [[CC]].", "Z renforcé gâché : garde-le contre le [[CC]]."],
          kw: ["Z : rugissement qui soigne", "Renforcé : te libère"]
        },
        E: {
          deb: ["Tu lances des bolas qui ralentissent. Renforcées, elles <b>immobilisent</b> l'ennemi.", "La lancer à travers les sbires : vise par un angle libre."],
          adv: ["«Bolas» : [[slow]], renforcées = [[root]]. Garde la Férocité pour E en [[gank]].", "E renforcée ratée : lance-la après le bond, au contact."],
          kw: ["E : bolas qui ralentissent", "Renforcées : immobilisent"]
        },
        R: {
          deb: ["Tu deviens invisible et cours vite ; tu vois l'ennemi le plus proche, même loin. Tu peux bondir sur lui sans buisson.", "Le lancer sans cible proche : regarde la carte avant."],
          adv: ["«Chasseur-né» : camouflage, [[MS]], traque, bond hors buisson et réduction d'armure. Pour atteindre un carry isolé.", "R sur un ennemi entouré : vise un isolé."],
          kw: ["R : invisible et traque", "Bond sans buisson"]
        }
      },
      links: {
        deb: "Cache-toi dans un buisson. Remplis ta Férocité. Attaque pour bondir, puis <kbd>E</kbd> renforcée pour l'immobiliser, <kbd>A</kbd>, et <kbd>Z</kbd> pour te soigner.",
        adv: "Férocité pleine → bond → E renforcée → A → Z → A. R → bond sur le carry."
      },
      combos: [
        { n: 'Gank', k: 'AA E A Z', deb: "Bond, bolas, coup, rugissement.", adv: "Bond → E renforcée → A → Z." },
        { n: 'Assassinat', k: 'R AA A', deb: "Invisible, bond, coup.", adv: "R → bond → A renforcée." },
        { n: 'Libération', k: 'Z', deb: "Rugissement renforcé.", adv: "Z purge." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps en bondissant depuis les buissons."],
          ["Niveaux 4 à 6", "Aide une ligne depuis un buisson."],
          ["Niveau 6", "Invisible, bondis sur un ennemi seul."],
          ["Après 14:00", "Chasse ceux qui sont seuls."]
        ],
        adv: [
          ["0 à 6", "Tous les camps, [[gank]] avec Férocité."],
          ["6 à 14", "R sur les cibles isolées."],
          ["14 à 25", "[[Pick]] dans le [[brouillard de guerre]]."],
          ["25+", "R sur le carry."]
        ]
      },
      pathing: [
        ["Si une ligne a un buisson proche", "Aide-la depuis le buisson."],
        ["Après le niveau 6", "R pour trouver une cible."],
        ["Si tu es en retard", "Fais tes camps et attends."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Contre les tanks et les équipes groupées.",
        list: [["Niveau 6", "Invisible et traque"], ["Premier objet", "Vitesse et létalité", 3142], ["Deux objets", "Gros dégâts", 6692], ["Trois objets", "Coups critiques", 3814]]
      },
      matchups: {
        hard: [
          ["Rammus", "Sa boule renvoie tes attaques et sa provocation te bloque. Va chasser les autres ennemis, pas lui."],
          ["Poppy", "Sa présence arrête ton bond. Bondis seulement quand elle l'a utilisée."],
          ["Kindred", "Sa zone empêche ton kill. Vise une autre cible quand sa zone est prête."],
          ["LeeSin", "Il gagne les duels tôt et vole tes camps. Joue près de tes lignes."],
          ["XinZhao", "Il te bat au contact tôt. Évite-le jusqu'au niveau 6."]
        ],
        easy: [
          ["Karthus", "Il est fragile et seul dans sa jungle : traque-le avec l'ultime."],
          ["MasterYi", "Il attend ses objets : bondis sur lui tôt."],
          ["Evelynn", "Ton ultime révèle le champion le plus proche, elle comprise."],
          ["Shyvana", "Elle est faible tôt : vole ses camps."],
          ["Lillia", "Elle est fragile au contact : bolas puis bond."]
        ]
      },
      synergy: [
        ["Nautilus", "Son ancre immobilise : tu bondis depuis un buisson."],
        ["Leona", "Elle immobilise longtemps : ton combo finit."],
        ["Ahri", "Son charme et tes bolas enchaînent."],
        ["TwistedFate", "Sa carte jaune étourdit : ton bond finit."]
      ],
      builds: [
        ["Pour bouger vite", [3142], "Lame spectre de Youmuu : vitesse avec l'ultime."],
        ["Pour tuer en un combo", [6692], "Éclipse."],
        ["Contre des mages", [3156], "Gueule de Malmortius."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Ne commence pas le combat. Reste caché dans un buisson ou invisible avec l'ultime, puis bondis sur leur carry quand leurs immobilisations sont utilisées. Bolas renforcées pour qu'il ne fuie pas.",
      mistakes: {
        deb: [
          ["Attaquer à découvert", "Passe par un buisson pour bondir."],
          ["Bondir sans Férocité", "Remplis-la avant avec tes sorts."],
          ["Ultime sur un ennemi entouré", "Vise un ennemi seul."]
        ],
        adv: [
          ["Mauvais sort renforcé", "E en [[gank]], Z contre le [[CC]], A pour le [[burst]]."],
          ["Ignorer les trophées", "Chaque kill augmente tes dégâts."],
          ["[[Engage]] en premier", "Attends leurs [[CC]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils restent groupés.", "Attends qu'un ennemi s'éloigne."],
          ["Ils posent des balises de contrôle.", "Ton ultime est révélé : vise ailleurs."]
        ],
        adv: [
          ["Ils ont des tanks.", "Serylda et chasse les carrys."],
          ["Ils ont du [[CC]].", "Z renforcé pour te libérer."]
        ]
      },
      compact: {
        deb: {
          early: ["Camps depuis les buissons", "Férocité pleine avant", "Aide depuis un buisson"],
          mid: ["Invisible puis bond", "Chasse les isolés"],
          late: ["Bond sur leur carry", "Rugissement pour te libérer"],
          keys: ["Buisson : saut", "E : bolas, immobilise", "R : invisible et traque"]
        },
        adv: {
          early: ["Full clear rapide", "Gank avec Férocité", "Youmuu en premier"],
          mid: ["R sur l'isolé", "Pick dans le brouillard"],
          late: ["R sur le carry", "Z purge le CC"],
          keys: ["E renforcée : root", "A renforcée : burst", "Trophées sur kills"]
        }
      }
    },
    top: {
      identity: {
        deb: "En haut, Rengar <b>harcèle</b> en bondissant depuis les buissons de la ligne. Il gagne vite en dégâts et peut ensuite <b>chasser</b> les ennemis seuls sur le côté de la carte avec son ultime.",
        adv: "Top [[assassin]] : utilise les buissons de la ligne pour des [[trade]] en bond, Z renforcé pour le [[sustain]]. R pour [[roam]] et [[split push]] menaçant. Sa [[win condition]] : gagner la ligne puis chasser les côtés."
      },
      spells: {
        P: {
          deb: ["Entre dans le buisson de ta ligne : ton attaque te fait bondir sur l'ennemi.", "Rester loin des buissons : joue près de celui de ta ligne."],
          adv: ["«Prédateur invisible» : bond depuis le buisson de la ligne pour [[trade]].", "[[Trade]] à découvert : passe par le buisson."],
          kw: ["Buisson de ligne", "Bond pour échanger"]
        },
        A: {
          deb: ["Coup renforcé après le bond.", "Le lancer sans bond : bondis d'abord."],
          adv: ["«Esprit sauvage» : relance d'attaque après le bond.", "A sans cible : garde-la pour le bond."],
          kw: ["A : coup après bond", "Gros dégâts"]
        },
        Z: {
          deb: ["Rugissement renforcé pour te soigner en ligne.", "Gâcher la Férocité : garde-la pour le rugissement."],
          adv: ["«Rugissement» renforcé : [[sustain]] en ligne.", "Z renforcé gâché en [[trade]] : garde-le pour te soigner."],
          kw: ["Z : soin en ligne", "Renforcé : plus fort"]
        },
        E: {
          deb: ["Bolas pour ralentir l'ennemi qui s'enfuit.", "Rater les bolas : lance-les au contact."],
          adv: ["«Bolas» : [[slow]] ou [[root]] renforcé.", "E à travers les sbires : vise par un angle libre."],
          kw: ["E : ralentit le fuyard", "Renforcées : immobilisent"]
        },
        R: {
          deb: ["Invisible, va chasser un ennemi sur une autre ligne.", "Le lancer sans cible : regarde la carte avant."],
          adv: ["«Chasseur-né» : [[roam]] et chasse sur les côtés.", "R sur un groupe : vise un isolé."],
          kw: ["R : chasse sur la carte", "Vise les isolés"]
        }
      },
      links: {
        deb: "Entre dans le buisson, attaque pour bondir, <kbd>A</kbd>, puis <kbd>Z</kbd> renforcé pour te soigner.",
        adv: "Bond → A → E → Z renforcé."
      },
      combos: [
        { n: 'Échange', k: 'AA A', deb: "Bond, coup.", adv: "Bond → A." },
        { n: 'Soin', k: 'Z', deb: "Rugissement renforcé.", adv: "Z renforcé." },
        { n: 'Chasse', k: 'R AA', deb: "Invisible, bond.", adv: "R → bond." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Bond depuis le buisson de la ligne."],
          ["Niveaux 4 à 6", "Rugissement pour te soigner."],
          ["Niveau 6", "Va chasser sur une autre ligne."],
          ["Après 14:00", "Pousse sur le côté et chasse."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] depuis le buisson."],
          ["6 à 14", "[[Roam]] avec R."],
          ["14 à 25", "[[Split push]]."],
          ["25+", "[[Pick]] sur les côtés."]
        ]
      },
      waves: [
        ["Pour échanger", "Laisse la vague près du buisson."],
        ["Avant de chasser", "Pousse ta vague."],
        ["Contre un adversaire fort", "Reste près de ta tour."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Contre les tanks.",
        list: [["Niveau 6", "Chasse sur la carte"], ["Premier objet", "Vitesse", 3142], ["Deux objets", "Gros dégâts", 6692], ["Trois objets", "Contre l'armure", 6694]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son armure bloque tes coups. Pousse et va chasser ailleurs."],
          ["Poppy", "Sa présence arrête ton bond. Attends qu'elle l'ait utilisée."],
          ["Garen", "Il encaisse ton combo et riposte. Bond depuis le buisson seulement avec Férocité pleine."],
          ["Teemo", "Il t'aveugle au moment du bond. Bondis quand son aveuglement est utilisé."],
          ["Darius", "Il te bat au contact. Échanges courts et rugissement renforcé."]
        ],
        easy: [
          ["Kayle", "Elle est faible tôt : bondis sur elle."],
          ["Gangplank", "Il est fragile tôt."],
          ["Vladimir", "Il est faible tôt."],
          ["Kennen", "Il est fragile au contact : bolas puis bond."],
          ["Gnar", "Il est fragile en petite forme."]
        ]
      },
      synergy: [
        ["Elise", "Son cocon et tes bolas : ganks sûrs."],
        ["Nidalee", "Ses javelots blessent : ton bond finit."],
        ["Nocturne", "Vos deux ultimes chassent sur la carte."],
        ["TwistedFate", "Sa carte jaune étourdit : ton bond finit."]
      ],
      builds: [
        ["Pour chasser", [3142], "Lame spectre de Youmuu."],
        ["Pour tuer vite", [6692], "Éclipse."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre des mages", [3156], "Gueule de Malmortius."]
      ],
      teamfight: "Pousse sur le côté et chasse les ennemis seuls. En combat, bondis sur leur carry quand leurs immobilisations sont utilisées.",
      mistakes: {
        deb: [
          ["Rester loin des buissons", "Ton bond vient du buisson de ligne."],
          ["Gâcher la Férocité", "Garde-la pour le rugissement ou les bolas."],
          ["Chasser sans pousser", "Pousse ta vague avant."]
        ],
        adv: [
          ["[[Trade]] à découvert", "Passe par le buisson."],
          ["R sur un groupe", "Vise les isolés."],
          ["Rester en ligne", "[[Split push]] et [[roam]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils posent une balise dans le buisson.", "Retire-la ou change de buisson."],
          ["Ils jouent des tanks.", "Chasse les autres ennemis."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "Z renforcé."],
          ["Ils restent groupés.", "[[Split push]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Bond depuis le buisson", "Rugissement pour te soigner", "Coup après le bond"],
          mid: ["Chasse sur une ligne", "Pousse avant"],
          late: ["Pousse sur le côté", "Chasse les isolés"],
          keys: ["Buisson de ligne", "Z : soin renforcé", "R : chasse sur la carte"]
        },
        adv: {
          early: ["Trade en bond", "Z sustain", "Youmuu en premier"],
          mid: ["Roam avec R", "Split push"],
          late: ["Pick sur les côtés", "Serylda contre armure"],
          keys: ["Pas de trade à découvert", "E renforcée : root", "R sur les isolés"]
        }
      }
    }
  }
};
