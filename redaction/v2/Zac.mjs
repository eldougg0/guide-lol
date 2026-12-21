export default {
  id: 'Zac',
  roles: {
    top: {
      identity: {
        deb: "Zac est une <b>grosse boule de gelée</b> très résistante. Il étire son bras pour <b>attraper</b> <kbd>A</kbd>, explose autour de lui <kbd>Z</kbd>, se catapulte de très loin <kbd>E</kbd> et rebondit sur les ennemis avec son ultime <kbd>R</kbd>. Quand il touche avec un sort, il laisse des <b>morceaux de gelée</b> : ramasse-les pour te soigner.",
        adv: "Tank d'engage : «Division cellulaire» : morceaux de soin, et résurrection en 4 blobs s'il meurt. «Fronde» : engage à très longue portée, chargé. «Étirements» : attrape puis claque deux cibles ensemble. Sa [[win condition]] : survivre en ligne, puis engager à la fronde sur leur arrière-ligne."
      },
      spells: {
        P: {
          deb: ["Tes sorts font tomber des morceaux de gelée. Marche dessus pour te soigner. Si tu meurs, tu te divises en blobs qui peuvent te faire revivre.", "Oublier les morceaux : ramasse-les, c'est ton soin."],
          adv: ["«Division cellulaire» : soin par morceaux, résurrection en blobs.", "Blobs isolés : meurs loin d'eux pour revivre."],
          kw: ["Ramasse tes morceaux", "Revit en blobs"]
        },
        A: {
          deb: ["Ton bras s'étire et attrape un ennemi. Frappe un autre ennemi : tu les cognes l'un contre l'autre.", "Lancer le bras dans les sbires : vise un angle libre."],
          adv: ["«Étirements» : attrape, claque contre une autre cible (sbire compris).", "A dans la vague : angle libre."],
          kw: ["A : attrape au bras", "Angle libre"]
        },
        Z: {
          deb: ["Tu exploses autour de toi : ça fait mal selon la vie de l'ennemi.", "La lancer loin des ennemis : colle-toi d'abord."],
          adv: ["«Matière instable» : %PV max, faible recharge.", "Z hors portée : colle."],
          kw: ["Z : explosion autour", "Colle-toi à eux"]
        },
        E: {
          deb: ["Maintiens pour viser loin, puis relâche : tu te catapultes et tu projettes les ennemis à l'arrivée.", "Le lâcher trop tôt : charge plus pour aller loin."],
          adv: ["«Fronde» : charge longue, knock-up de zone, franchit les murs.", "E sous charge : distance courte."],
          kw: ["E : catapulte chargée", "Charge pour aller loin"]
        },
        R: {
          deb: ["Tu rebondis quatre fois : chaque rebond projette et ralentit les ennemis touchés.", "Rebondir seul dans leur groupe : attends ton équipe."],
          adv: ["«Boing !» : 4 rebonds, knock-up, [[slow]].", "R seul : attends le suivi."],
          kw: ["R : quatre rebonds", "Avec ton équipe"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> chargé sur l'ennemi, <kbd>Z</kbd>, <kbd>A</kbd> puis frappe un sbire pour le cogner. Ramasse tes morceaux.",
        adv: "E → Z → A → claque → R."
      },
      combos: [
        { n: 'Échange', k: 'A Z', deb: "Attrape, explose.", adv: "A → claque → Z." },
        { n: 'Engage', k: 'E R', deb: "Catapulte, rebonds.", adv: "E → R → Z." },
        { n: 'Soin', k: 'Z', deb: "Explose, ramasse.", adv: "Z → morceaux." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme et ramasse tes morceaux."],
          ["Niveaux 4 à 6", "Attrape et explose."],
          ["Niveau 6", "Catapulte et rebonds."],
          ["Après 14:00", "Catapulte sur leur arrière."]
        ],
        adv: [
          ["0 à 6", "Survie et soin."],
          ["6 à 14", "TP et E."],
          ["14 à 25", "Engage E sur la backline."],
          ["25+", "R au milieu."]
        ]
      },
      waves: [
        ["Contre un combattant", "Vague près de ta tour."],
        ["Pour rejoindre", "Pousse puis catapulte."],
        ["Avant un dragon", "Pousse et rejoins par TP."]
      ],
      spikes: {
        strong: "Après deux objets.",
        weak: "Niveaux 1 à 5.",
        list: [["Niveau 6", "Rebonds"], ["Premier objet", "PV", 3084], ["Deux objets", "Résistances", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Fiora", "Elle te bat en duel. Farme et attends."],
          ["Vayne", "Elle te fond. Engage avec ton équipe."],
          ["Gwen", "Elle te traverse. Évite le duel."],
          ["Darius", "Il réduit tes soins. Échange court."],
          ["Kennen", "Il te harcèle. Farme."]
        ],
        easy: [
          ["Malphite", "Il fait peu de dégâts : farme tranquille."],
          ["Ornn", "Il est lent : farme et ramasse tes morceaux."],
          ["Sion", "Il est lent : attrape-le et ramasse tes morceaux."],
          ["Teemo", "Peu de burst : catapulte."],
          ["Garen", "Pas de soins réduits : tiens."]
        ]
      },
      synergy: [
        ["Yasuo", "Ta catapulte : son ultime."],
        ["Orianna", "Sa balle sur toi."],
        ["MissFortune", "Ses balles sur ton groupe."],
        ["Kennen", "Son ultime : ton groupe."]
      ],
      builds: [
        ["Pour les PV", [3084], "Cœuracier."],
        ["Pour les résistances", [6665], "Jak'Sho, le Protéiforme."],
        ["Contre des attaques", [3075], "Cotte épineuse."],
        ["Contre la magie", [4401], "Force de la nature."]
      ],
      teamfight: "Catapulte sur leur arrière-ligne, rebonds sur leur groupe, explosion, et ramasse tes morceaux.",
      mistakes: {
        deb: [
          ["Oublier les morceaux", "Pas de soin : ramasse-les."],
          ["Catapulte courte", "Tu rates : charge plus longtemps."],
          ["Rebonds seul", "Tu meurs : attends ton équipe."]
        ],
        adv: [
          ["Bras dans les sbires", "Il attrape un sbire : vise un angle libre."],
          ["Mort près des ennemis", "Ils tuent tes blobs : meurs vers ton équipe."],
          ["Duel contre un fort", "Tu perds : farme et attends les combats."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont réduire tes soins.", "Échanges courts et objets de PV."],
          ["Ils vont te harceler de loin.", "Farme à ta tour et ramasse tes morceaux."]
        ],
        adv: [
          ["Ils ont des dégâts %PV.", "Les PV seuls ne suffisent pas : achète des résistances."],
          ["Ils ont du [[kite]].", "Catapulte de loin sur leur arrière."]
        ]
      },
      compact: {
        deb: {
          early: ["Ramasse tes morceaux", "Attrape puis explose", "Vague près de ta tour"],
          mid: ["Catapulte et rebonds", "TP pour rejoindre"],
          late: ["Catapulte sur l'arrière", "Rebonds sur le groupe"],
          keys: ["E : catapulte chargée", "A : attrape au bras", "R : quatre rebonds"]
        },
        adv: {
          early: ["Survie et soin", "A puis claque", "Z collé"],
          mid: ["TP et E", "Cœuracier en premier"],
          late: ["E sur la backline", "R au milieu"],
          keys: ["Résurrection en blobs", "E longue portée", "Z %PV"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Zac en jungle arrive sur les lignes de <b>très loin</b> grâce à sa <b>catapulte</b> <kbd>E</kbd>, souvent par-dessus un mur. Il vide les camps avec son explosion <kbd>Z</kbd> et se soigne en ramassant ses <b>morceaux de gelée</b>.",
        adv: "Jungler de [[gank]] à longue portée : «Fronde» depuis le brouillard, par-dessus les murs. Très sain en [[clear]] grâce aux morceaux. Sa [[win condition]] : [[gank]] imprévisibles, puis engages de [[teamfight]] sur la backline."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut', 'gank:bot', 'drag'],
        deb: "Commence par le bleu, fais tous tes camps avec l'explosion, prends le crabe, puis catapulte-toi sur une ligne depuis un mur.",
        adv: "[[Full clear]] bleu vers rouge, [[crabe]], [[gank]] E depuis le brouillard."
      },
      spells: {
        P: {
          deb: ["Tes sorts sur les monstres font tomber des morceaux : ramasse-les pour rester plein de vie.", "Les laisser au sol : tu reviens plus souvent à la base."],
          adv: ["«Division cellulaire» : [[clear]] sain.", "Morceaux ignorés : tu perds du temps."],
          kw: ["Morceaux sur les camps", "Reste plein de vie"]
        },
        A: {
          deb: ["Attrape un monstre puis un autre : tu les cognes ensemble.", "Le garder en gank : utilise-le aussi sur les camps."],
          adv: ["«Étirements» : [[clear]] et suivi de [[gank]].", "A seul en gank : enchaîne la claque."],
          kw: ["A : attrape et claque", "Camps et gank"]
        },
        Z: {
          deb: ["Explosion sur les monstres : elle fait mal selon leur vie.", "La lancer hors du camp : reste au centre."],
          adv: ["«Matière instable» : %PV, base du [[clear]].", "Z mal placé : centre du camp."],
          kw: ["Z : vide les camps", "Au centre"]
        },
        E: {
          deb: ["Catapulte-toi par-dessus un mur sur une ligne. Ils ne te voient pas venir.", "Charger en vue : charge dans le brouillard."],
          adv: ["«Fronde» : [[gank]] par-dessus les murs, portée max niveau 5.", "E visible : charge hors vision."],
          kw: ["E : gank par le mur", "Charge caché"]
        },
        R: {
          deb: ["Rebondis sur leur groupe pour les projeter.", "Rebondir seul : attends ton équipe."],
          adv: ["«Boing !» : knock-up répétés, [[engage]] de groupe.", "R sans suivi : attends."],
          kw: ["R : rebonds d'engage", "Avec l'équipe"]
        }
      },
      links: {
        deb: "Charge <kbd>E</kbd> dans le brouillard, atterris sur l'ennemi, <kbd>Z</kbd>, <kbd>A</kbd> puis claque. Ramasse tes morceaux.",
        adv: "E caché → Z → A → claque → R si besoin."
      },
      combos: [
        { n: 'Gank', k: 'E Z A', deb: "Catapulte, explosion, bras.", adv: "E → Z → A." },
        { n: 'Clear', k: 'Z A', deb: "Explosion, bras.", adv: "Z → A → claque." },
        { n: 'Engage', k: 'E R', deb: "Catapulte, rebonds.", adv: "E → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps, ramasse les morceaux."],
          ["Niveaux 4 à 6", "Catapulte par-dessus un mur."],
          ["Niveau 6", "Rebonds pour les combats."],
          ["Après 14:00", "Catapulte sur leur arrière."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[gank]] E."],
          ["6 à 14", "Dragons et [[gank]]."],
          ["14 à 25", "E sur la backline."],
          ["25+", "R au milieu."]
        ]
      },
      pathing: [
        ["Si une ligne est poussée", "Catapulte par-dessus le mur."],
        ["Avant un dragon", "Prépare la vision, reste dans le brouillard."],
        ["Si tu es en retard", "Fais tes camps et engage les combats."]
      ],
      spikes: {
        strong: "Niveau 5 et après deux objets.",
        weak: "Niveaux 1 à 3 contre les envahisseurs.",
        list: [["Niveau 6", "Rebonds"], ["Premier objet", "PV", 3084], ["Deux objets", "Résistances", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Graves", "Il t'envahit tôt. Évite le duel."],
          ["Kindred", "Elle te harcèle. Garde la vision."],
          ["Nidalee", "Elle vole tes camps. Balise."],
          ["Viego", "Il te bat tôt. Évite."],
          ["Lillia", "Elle fuit ta catapulte. Engage avec l'équipe."]
        ],
        easy: [
          ["Amumu", "Il est lent tôt : gank avant lui."],
          ["Sejuani", "Elle est lente tôt : gank avant elle."],
          ["Rammus", "Il est faible tôt : gank avant lui."],
          ["Ivern", "Il ne se défend pas : envahis ses camps."],
          ["Nunu", "Il fait peu de dégâts : gank avant sa boule."]
        ]
      },
      synergy: [
        ["Yasuo", "Ta catapulte : son ultime."],
        ["Orianna", "Sa balle sur toi."],
        ["MissFortune", "Ton groupe : ses balles."],
        ["Leona", "Engage à deux."]
      ],
      builds: [
        ["Pour les PV", [3084], "Cœuracier."],
        ["Pour les résistances", [6665], "Jak'Sho, le Protéiforme."],
        ["Contre des attaques", [3075], "Cotte épineuse."],
        ["Pour les soins", [3065], "Visage spirituel."]
      ],
      teamfight: "Catapulte de loin sur leur arrière-ligne, rebonds, puis explosion. Ton équipe suit.",
      mistakes: {
        deb: [
          ["Charger en vue", "Ils fuient : charge dans le brouillard."],
          ["Oublier les morceaux", "Retours fréquents : ramasse-les."],
          ["Rebonds seul", "Tu meurs : attends ton équipe."]
        ],
        adv: [
          ["Duel tôt", "Il te bat : évite le duel avant tes objets."],
          ["E sans suivi", "Tu meurs seul : vérifie que ton équipe suit."],
          ["Mort près d'eux", "Blobs tués : meurs vers les tiens."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Évite le duel et appelle tes lignes."],
          ["Ils vont poser des balises.", "Charge ta catapulte depuis un autre angle."]
        ],
        adv: [
          ["Ils ont des dégâts %PV.", "Les PV seuls ne suffisent pas : achète des résistances."],
          ["Ils ont du [[kite]].", "Ils te fuient : catapulte depuis le brouillard."]
        ]
      },
      compact: {
        deb: {
          early: ["Morceaux sur les camps", "Catapulte par le mur", "Crabe au niveau 3"],
          mid: ["Rebonds en combat", "Prends les dragons"],
          late: ["Catapulte sur l'arrière", "Ton équipe suit"],
          keys: ["E : gank par le mur", "Z : vide les camps", "R : rebonds d'engage"]
        },
        adv: {
          early: ["Full clear bleu", "Gank E caché", "Clear sain"],
          mid: ["Dragons et gank", "Cœuracier en premier"],
          late: ["E sur la backline", "R au milieu"],
          keys: ["Fronde hors vision", "Blobs pour revivre", "Z %PV"]
        }
      }
    },
    support: {
      identity: {
        deb: "Zac support <b>engage</b> le duo adverse de loin avec sa <b>catapulte</b> <kbd>E</kbd>. Il attrape <kbd>A</kbd> leur tireur et le claque contre leur support. Il protège ton tireur en restant devant.",
        adv: "Support d'[[engage]] : «Fronde» depuis les buissons latéraux, «Étirements» pour claquer le duo ensemble. Les morceaux ne soignent que Zac : ramasse-les entre deux engages. Sa [[win condition]] : engages niveau 2-3, puis engage de groupe."
      },
      spells: {
        P: {
          deb: ["Ramasse tes morceaux pour rester en vie en ligne.", "Les laisser à l'ennemi : ils peuvent les écraser, marche dessus vite."],
          adv: ["«Division cellulaire» : soin en ligne.", "Morceaux écrasés : ramasse vite."],
          kw: ["Soin en ligne", "Ramasse vite"]
        },
        A: {
          deb: ["Attrape leur tireur, puis frappe leur support : tu les cognes ensemble.", "Le lancer dans les sbires : vise un angle libre."],
          adv: ["«Étirements» : claque le duo.", "A dans la vague : angle libre."],
          kw: ["A : claque leur duo", "Angle libre"]
        },
        Z: {
          deb: ["Explosion autour de toi quand tu es sur eux.", "La lancer loin : colle-toi."],
          adv: ["«Matière instable» : dégâts au contact.", "Z hors portée : colle."],
          kw: ["Z : explosion de contact", "Colle-toi à eux"]
        },
        E: {
          deb: ["Catapulte-toi depuis un buisson sur leur duo.", "Engager sans ton tireur : vérifie qu'il suit."],
          adv: ["«Fronde» : [[engage]] du buisson.", "E sans suivi : vérifie l'ADC."],
          kw: ["E : engage du buisson", "Ton tireur suit"]
        },
        R: {
          deb: ["Rebondis sur leur groupe pour les projeter.", "Le lancer seul : attends ton équipe."],
          adv: ["«Boing !» : [[peel]] ou [[engage]].", "R seul : attends."],
          kw: ["R : rebonds sur eux", "Avec ton équipe"]
        }
      },
      links: {
        deb: "Charge <kbd>E</kbd> dans un buisson, atterris sur leur duo, <kbd>A</kbd> puis frappe l'autre, <kbd>Z</kbd>.",
        adv: "E buisson → A → claque → Z → R."
      },
      combos: [
        { n: 'Engage', k: 'E A Z', deb: "Catapulte, bras, explosion.", adv: "E → A → Z." },
        { n: 'Claque', k: 'A', deb: "Bras, frappe l'autre.", adv: "A → claque duo." },
        { n: 'Peel', k: 'R', deb: "Rebonds sur le plongeur.", adv: "R défensif." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Engage du buisson niveau 2."],
          ["Niveaux 4 à 6", "Claque leur duo."],
          ["Niveau 6", "Rebonds sur eux."],
          ["Après 14:00", "Engage les combats."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] niveau 2."],
          ["6 à 14", "[[Roam]] et dragons."],
          ["14 à 25", "E sur la backline."],
          ["25+", "R au milieu."]
        ]
      },
      waves: [
        ["Pour engager", "Attends que leur duo avance."],
        ["Contre un duo de poke", "Recule et ramasse tes morceaux."],
        ["Avant un dragon", "Vision et catapulte prête."]
      ],
      spikes: {
        strong: "Niveaux 2 et 6.",
        weak: "Contre le poke de loin.",
        list: [["Niveau 6", "Rebonds"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "PV", 3084], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Janna", "Elle repousse ta catapulte. Attends son tourbillon."],
          ["Xerath", "Il te harcèle. Ramasse tes morceaux."],
          ["Velkoz", "Il te harcèle. Engage quand il rate."],
          ["Zyra", "Ses plantes te harcèlent. Engage quand elle est seule."],
          ["Braum", "Son bouclier bloque. Évite de face."]
        ],
        easy: [
          ["Sona", "Elle est fragile : catapulte sur elle."],
          ["Soraka", "Elle est fragile : engage avant ses soins."],
          ["Yuumi", "Son tireur est seul : engage."],
          ["Lux", "Elle est fragile : engage après sa racine."],
          ["Seraphine", "Elle est fragile : catapulte sur elle."]
        ]
      },
      synergy: [
        ["MissFortune", "Ton groupe : ses balles."],
        ["Samira", "Elle te suit."],
        ["Kaisa", "Elle plonge après toi."],
        ["Jhin", "Sa racine suit."]
      ],
      builds: [
        ["Pour le groupe", [3190], "Médaillon de l'Iron Solari."],
        ["Pour les PV", [3084], "Cœuracier."],
        ["Contre des attaques", [3075], "Cotte épineuse."],
        ["Contre la magie", [4401], "Force de la nature."]
      ],
      teamfight: "Catapulte sur leur arrière, rebonds, Médaillon pour ton équipe.",
      mistakes: {
        deb: [
          ["Engager sans ton tireur", "Tu meurs seul : vérifie qu'il suit."],
          ["Bras dans les sbires", "Raté : vise un angle libre."],
          ["Morceaux laissés", "Ils les écrasent : ramasse vite."]
        ],
        adv: [
          ["R seul", "Pas de suivi : attends ton équipe."],
          ["E sous leur tour", "Tu meurs : engage loin."],
          ["Mort près d'eux", "Blobs tués : meurs vers les tiens."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler.", "Ramasse tes morceaux et attends l'engage."],
          ["Ils vont te repousser.", "Attends leur sort de repli avant la catapulte."]
        ],
        adv: [
          ["Ils ont du [[poke]].", "Engage niveau 2 avant qu'ils te vident."],
          ["Ils ont du [[peel]].", "Ils te repoussent : attends leurs sorts avant E."]
        ]
      },
      compact: {
        deb: {
          early: ["Engage niveau 2", "Claque leur duo", "Ramasse tes morceaux"],
          mid: ["Rebonds sur eux", "Engage avec ton tireur"],
          late: ["Catapulte sur l'arrière", "Médaillon pour l'équipe"],
          keys: ["E : engage du buisson", "A : claque leur duo", "R : rebonds sur eux"]
        },
        adv: {
          early: ["Engage niveau 2", "E depuis le buisson", "A claque"],
          mid: ["Roam et dragons", "Médaillon en premier"],
          late: ["E sur la backline", "R au milieu"],
          keys: ["Duo claqué", "Blobs pour revivre", "Ton tireur suit"]
        }
      }
    }
  }
};
