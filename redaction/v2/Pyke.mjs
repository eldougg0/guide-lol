export default {
  id: 'Pyke',
  roles: {
    support: {
      identity: {
        deb: "Pyke est un <b>support assassin</b>. Il attire un ennemi avec son harpon <kbd>A</kbd>, devient <b>invisible</b> pour approcher <kbd>Z</kbd> et fonce en laissant un fantôme qui <b>étourdit</b> <kbd>E</kbd>. Son ultime <kbd>R</kbd> <b>exécute</b> les ennemis bas et donne de l'or à un allié.",
        adv: "Support de [[pick]] et d'[[execute]] : «Harponnage» attire (maintenu) ou frappe (court), «Plongée spectrale» camouflage + [[MS]], «Ressac fantôme» ruée + [[stun]] au retour. «Don des noyés» régénère les dégâts hors vue, mais ses PV bonus deviennent de l'AD. «Exécution abyssale» : [[execute]] en X, relançable au kill, or partagé. Sa [[win condition]] : [[pick]] et [[roam]] pour enchaîner les R."
      },
      spells: {
        P: {
          deb: ["Quand les ennemis ne te voient plus, tu récupères une partie des PV perdus. Cache-toi dans un buisson après un échange.", "Rester visible après avoir pris des dégâts."],
          adv: ["«Don des noyés» : régénération hors vision, pas de PV bonus (convertis en AD). Recule dans le [[brouillard de guerre]] après un [[trade]].", "Acheter des PV : ils deviennent de l'AD, pas de la vie."],
          kw: ["Caché : récupère des PV", "Buisson après l'échange"]
        },
        A: {
          deb: ["Maintiens pour lancer ton harpon : il attire l'ennemi touché vers toi. Appuie brièvement pour un coup court.", "Lancer le harpon à travers les sbires."],
          adv: ["«Harponnage» : maintenu = crochet qui attire, court = coup + [[slow]]. Vise par un angle sans sbire ; le maintien te ralentit.", "A maintenue trop longtemps : tu es lent et visible."],
          kw: ["A : harpon qui attire", "Maintiens pour lancer"]
        },
        Z: {
          deb: ["Tu deviens invisible et cours très vite. Sers-t'en pour approcher sans être vu, ou pour aller aider une autre ligne.", "L'utiliser près d'une balise de contrôle : tu restes visible."],
          adv: ["«Plongée spectrale» : camouflage + grosse [[MS]] dégressive. [[Engage]] surprise ou [[roam]].", "Z dans leur vision : il ne sert à rien."],
          kw: ["Z : invisible et rapide", "Approche sans être vu"]
        },
        E: {
          deb: ["Tu fonces dans une direction ; un fantôme revient vers ta position de départ et <b>étourdit</b> les ennemis qu'il traverse. Fonce à travers l'ennemi.", "Foncer à côté de l'ennemi : le fantôme le rate."],
          adv: ["«Ressac fantôme» : ruée + [[stun]] au retour du fantôme. Après A, fonce à travers la cible ; ou fuis en le laissant derrière.", "E sans traverser la cible : le fantôme rate, passe à travers."],
          kw: ["E : fonce, fantôme étourdit", "Traverse l'ennemi"]
        },
        R: {
          deb: ["Une croix frappe une zone : les ennemis assez bas meurent d'un coup. Si tu tues, tu peux recommencer, et l'allié qui t'a aidé reçoit de l'or.", "Le lancer sur un ennemi trop haut en PV : il survit."],
          adv: ["«Exécution abyssale» : [[execute]] en X sous le seuil, relance au kill, or partagé. Repère les PV bas ; l'indicateur sur la barre de vie montre le seuil.", "R sur une cible au-dessus du seuil : elle survit, attends."],
          kw: ["R : exécute les bas", "Kill : relance"]
        }
      },
      links: {
        deb: "Invisible <kbd>Z</kbd> pour approcher, harpon <kbd>A</kbd> maintenu sur leur tireur, puis <kbd>E</kbd> à travers lui. Quand il est bas : <kbd>R</kbd>.",
        adv: "Z → A maintenu → E à travers → R au seuil. Fuite : E en laissant le fantôme derrière."
      },
      combos: [
        { n: 'Prise', k: 'A E', deb: "Harpon, puis ruée à travers.", adv: "A → E à travers → autos." },
        { n: 'Surprise', k: 'Z A E', deb: "Invisible, harpon, ruée.", adv: "Z → A → E." },
        { n: 'Exécution', k: 'R R', deb: "Ultime, puis encore s'il tue.", adv: "R → R au kill." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harpon sur leur tireur au niveau 2."],
          ["Niveaux 4 à 6", "Cache-toi dans les buissons après un échange."],
          ["Niveau 6", "Exécute les ennemis bas, partout."],
          ["Après 14:00", "Approche invisible, harpon sur ceux qui sont seuls."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] niveau 2, [[trade]] court."],
          ["6 à 14", "[[Roam]] mid avec Z, R."],
          ["14 à 25", "[[Pick]] dans le [[brouillard de guerre]]."],
          ["25+", "R sur le [[teamfight]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires : laisse l'or à ton tireur."],
        ["Pour attraper", "Attends que leur tireur sorte de ses sbires."],
        ["Avant un [[objectif]]", "Contre-balises et embuscades."]
      ],
      spikes: {
        strong: "Niveau 2, puis niveau 6.",
        weak: "Contre les supports solides qui l'immobilisent.",
        list: [["Niveau 2", "Harpon et ruée"], ["Niveau 6", "Exécution"], ["Premier objet", "Vitesse pour approcher", 3142], ["Deux objets", "Vision des balises", 3179]]
      },
      matchups: {
        hard: [
          ["Braum", "Son bouclier bloque ton harpon et sa passive t'étourdit. Harpon par un angle sans lui."],
          ["Morgana", "Son bouclier noir annule ton harpon et ton étourdissement. Engage après son bouclier."],
          ["Leona", "Elle t'engage et t'immobilise longtemps. Ruée quand elle arrive."],
          ["Alistar", "Il te renvoie. Attends son combo."],
          ["Taric", "Il étourdit et protège son tireur. Engage après son étourdissement."]
        ],
        easy: [
          ["Soraka", "Elle est fragile : harpon et ruée."],
          ["Sona", "Elle est fragile et sans fuite."],
          ["Yuumi", "Son tireur est seul : harpon sur lui."],
          ["Seraphine", "Elle est fragile au contact."],
          ["Zyra", "Elle est fragile au contact."]
        ]
      },
      synergy: [
        ["Draven", "Ses haches mettent l'ennemi bas : ton ultime l'exécute."],
        ["Samira", "Elle entre après ton harpon, et ton ultime finit."],
        ["Lucian", "Ses échanges rapides suivent ton harpon."],
        ["Kalista", "Son ultime t'envoie sur leur tireur."]
      ],
      builds: [
        ["Pour bouger", [3142], "Lame spectre de Youmuu : vitesse pour approcher et aider."],
        ["Pour la vision", [3179], "Glaive d'ombre : révèle les balises proches."],
        ["Contre l'armure", [6694], "Rancune de Serylda : perce l'armure et ralentit."],
        ["Contre des mages", [3814], "Manteau de la nuit : bouclier de sort."],
        ["Contre des tanks", [3071], "Couperet noir."]
      ],
      teamfight: "Ne commence pas le combat : approche invisible sur le côté. Harpon sur un carry qui s'avance, ou attends que des ennemis soient bas pour enchaîner les exécutions. Laisse le fantôme derrière toi pour fuir.",
      mistakes: {
        deb: [
          ["Acheter de la vie", "Pyke transforme la vie en dégâts : achète des objets de dégâts."],
          ["Harpon à travers les sbires", "Vise par un angle libre."],
          ["Ultime sur un ennemi trop haut", "Regarde sa barre : attends qu'il soit sous le seuil."]
        ],
        adv: [
          ["Rester visible après un [[trade]]", "Va dans le [[brouillard de guerre]] pour régénérer."],
          ["Z dans leur vision", "Contre-balise d'abord."],
          ["[[Engage]] en premier en [[teamfight]]", "Attends les PV bas."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser.", "Ruée pour sortir."],
          ["Ils vont mettre des balises.", "Glaive d'ombre et balises de contrôle."]
        ],
        adv: [
          ["Ils ont des boucliers.", "[[Engage]] après."],
          ["Ils ont du [[peel]].", "[[Pick]] isolé, pas en groupe."]
        ]
      },
      compact: {
        deb: {
          early: ["Harpon niveau 2", "Ruée à travers lui", "Cache-toi après"],
          mid: ["Exécute les bas", "Aide le milieu"],
          late: ["Approche invisible", "Enchaîne les exécutions"],
          keys: ["A : harpon qui attire", "E : fantôme étourdit", "R : exécute les bas"]
        },
        adv: {
          early: ["Engage niveau 2", "Angle sans sbires", "Brouillard pour régénérer"],
          mid: ["Roam avec Z", "Youmuu en premier"],
          late: ["Pick dans le brouillard", "R sur le teamfight"],
          keys: ["Pas d'objets de PV", "Glaive pour la vision", "E pour fuir"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au milieu, Pyke est un <b>assassin</b> qui <b>se déplace beaucoup</b> : il pousse sa vague puis va surprendre les autres lignes, invisible. Son ultime exécute les ennemis bas et donne de l'or à son équipe.",
        adv: "Mid [[roam]] : Z pour [[roam]] invisible, A + E pour [[pick]], R pour finir les [[skirmish]] partout sur la carte. [[Waveclear]] faible : pousse au coup court (A) et aux autos. Sa [[win condition]] : profiter de chaque [[skirmish]] pour enchaîner les R."
      },
      spells: {
        P: {
          deb: ["Caché, tu récupères des PV. Après un échange, recule dans un buisson.", "Revenir en ligne blessé sans te cacher : passe par un buisson."],
          adv: ["«Don des noyés» : régénération hors vision, pratique entre deux [[roam]].", "Rentrer à la base au lieu de régénérer caché : reste dans le brouillard."],
          kw: ["Caché : récupère des PV", "Entre deux sorties"]
        },
        A: {
          deb: ["Le coup court touche les sbires et le mage ; le harpon attire un ennemi seul.", "Harpon sur le mage à travers les sbires : il s'arrête, vise par un angle."],
          adv: ["«Harponnage» : coup court en [[poke]] et sur la vague, harpon en [[pick]].", "A maintenue en ligne : tu es lent, garde-la pour les sorties."],
          kw: ["A : coup ou harpon", "Court pour la vague"]
        },
        Z: {
          deb: ["Invisible et rapide : va surprendre le haut ou le bas.", "Partir sans pousser ta vague : tu perds des sbires."],
          adv: ["«Plongée spectrale» : [[roam]] invisible.", "Z dans leur vision : enlève la balise d'abord."],
          kw: ["Z : invisible pour bouger", "Surprends les lignes"]
        },
        E: {
          deb: ["Ruée qui laisse un fantôme étourdissant : sur le mage quand il avance.", "Ruée sans le traverser : le fantôme le rate, passe à travers."],
          adv: ["«Ressac fantôme» : [[stun]] en ligne, ou fuite.", "E gâchée : plus de fuite, garde-la."],
          kw: ["E : fantôme étourdit", "Puis fuite possible"]
        },
        R: {
          deb: ["Exécute les ennemis bas, même sur une autre ligne proche.", "Le lancer trop tôt : attends qu'il soit sous le seuil."],
          adv: ["«Exécution abyssale» : nettoie les [[skirmish]], or partagé.", "R sur une cible au-dessus du seuil : elle survit, regarde sa barre."],
          kw: ["R : exécute les bas", "Partout sur la carte"]
        }
      },
      links: {
        deb: "Coup court <kbd>A</kbd> sur la vague. Puis <kbd>Z</kbd> pour aller sur une autre ligne, harpon et <kbd>E</kbd>, et <kbd>R</kbd> pour finir.",
        adv: "Vague : A court + autos. [[Roam]] : Z → A → E → R."
      },
      combos: [
        { n: 'Vague', k: 'A AA', deb: "Coup court, attaque.", adv: "A court → autos." },
        { n: 'Sortie', k: 'Z A E', deb: "Invisible, harpon, ruée.", adv: "Z → A → E." },
        { n: 'Finir', k: 'R', deb: "Exécution.", adv: "R → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Pousse au coup court."],
          ["Niveaux 4 à 6", "Va surprendre le haut ou le bas."],
          ["Niveau 6", "Exécute dans les escarmouches."],
          ["Après 14:00", "Harpon sur ceux qui sont seuls."]
        ],
        adv: [
          ["0 à 6", "[[Push]] et [[roam]]."],
          ["6 à 14", "R dans les [[skirmish]]."],
          ["14 à 25", "[[Pick]] dans le [[brouillard de guerre]]."],
          ["25+", "R en [[teamfight]]."]
        ]
      },
      waves: [
        ["Avant de bouger", "Pousse avec le coup court."],
        ["Contre un mage fort", "Laisse la vague près de ta tour."],
        ["Après une sortie", "Reviens prendre ta vague."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Contre les mages qui tuent vite la vague.",
        list: [["Niveau 6", "Exécution"], ["Premier objet", "Vitesse pour bouger", 3142], ["Deux objets", "Vision des balises", 3179], ["Trois objets", "Contre l'armure", 6694]]
      },
      matchups: {
        hard: [
          ["Malzahar", "Sa coque bloque ton harpon et son ultime te retient. Pousse et pars aider ailleurs."],
          ["Anivia", "Elle tue ta vague vite et son mur coupe ta ruée. Joue les sorties quand son mur est utilisé."],
          ["Galio", "Il encaisse tes coups et te suit avec son ultime. Préviens tes alliés quand tu pars."],
          ["Lissandra", "Elle t'immobilise à l'arrivée. Harpon depuis l'invisibilité, puis ruée."],
          ["Viktor", "Il pousse fort et te harcèle. Laisse la vague près de ta tour."]
        ],
        easy: [
          ["Xerath", "Il n'a pas de fuite : harpon et ruée."],
          ["Velkoz", "Il est fragile et lent."],
          ["Lux", "Elle est fragile au contact : approche invisible."],
          ["Ziggs", "Il est fragile : harpon quand il avance."],
          ["Veigar", "Sa cage se voit : contourne-la et harpon."]
        ]
      },
      synergy: [
        ["Draven", "Ta sortie sur le bas lui donne des kills, et ton ultime partage l'or."],
        ["Nautilus", "Son ancre immobilise : ta ruée et ton ultime finissent."],
        ["Elise", "Vos deux immobilisations font des ganks sûrs."],
        ["Leona", "Elle immobilise : ton harpon et ton ultime suivent."]
      ],
      builds: [
        ["Pour bouger", [3142], "Lame spectre de Youmuu : vitesse pour les sorties."],
        ["Pour la vision", [3179], "Glaive d'ombre : révèle les balises proches."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre des mages", [3814], "Manteau de la nuit."]
      ],
      teamfight: "Attends sur le côté, invisible. Quand des ennemis sont bas, enchaîne les exécutions. Sinon, harpon sur leur carry qui s'avance.",
      mistakes: {
        deb: [
          ["Partir sans pousser", "Tu perds des sbires : pousse au coup court d'abord."],
          ["Harpon à travers les sbires", "Vise par un angle libre."],
          ["Ultime sur un ennemi trop haut", "Attends qu'il soit sous le seuil."]
        ],
        adv: [
          ["Acheter de la vie", "Elle devient de l'AD : achète des dégâts."],
          ["Rester en ligne", "Ton jeu, c'est le [[roam]]."],
          ["Z dans leur vision", "Glaive d'ombre et balise de contrôle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont tuer ta vague vite.", "Laisse-la près de ta tour, puis bouge."],
          ["Ils vont te suivre.", "Préviens ton équipe."]
        ],
        adv: [
          ["Ils ont de la vision partout.", "Glaive d'ombre."],
          ["Ils jouent groupés.", "R seulement sur les PV bas."]
        ]
      },
      compact: {
        deb: {
          early: ["Pousse au coup court", "Puis va surprendre", "Cache-toi pour tes PV"],
          mid: ["Exécute les bas", "Aide les escarmouches"],
          late: ["Harpon sur les isolés", "Exécutions en combat"],
          keys: ["Z : invisible pour bouger", "A : coup ou harpon", "R : exécute partout"]
        },
        adv: {
          early: ["Push puis roam", "Youmuu en premier", "A court sur la vague"],
          mid: ["R dans les skirmish", "Pick dans le brouillard"],
          late: ["R en teamfight", "Glaive pour la vision"],
          keys: ["Pas d'objets de PV", "Régénère caché", "E pour fuir"]
        }
      }
    }
  }
};
