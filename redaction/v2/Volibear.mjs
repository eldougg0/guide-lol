export default {
  id: 'Volibear',
  roles: {
    top: {
      identity: {
        deb: "Volibear est un <b>ours de tonnerre</b> qui fonce et mord. Il court vers l'ennemi et l'<b>étourdit</b> <kbd>A</kbd>, le griffe deux fois pour se soigner <kbd>Z</kbd>, fait tomber la foudre qui ralentit <kbd>E</kbd>, et saute avec son ultime <kbd>R</kbd> pour <b>éteindre les tours</b> un moment.",
        adv: "Combattant tank de [[dive]] : «Tempête impitoyable» : vitesse d'attaque cumulée et éclairs en chaîne. «Folie mutilatrice» : marque puis soin à la 2e morsure. «Tempête incarnée» : désactive les tours, permet de [[dive]]. Sa [[win condition]] : gagner la ligne en duel tôt, puis plonger les tours avec R."
      },
      spells: {
        P: {
          deb: ["Chaque attaque et chaque sort te rend plus rapide. Après quelques coups, des éclairs touchent aussi les ennemis autour.", "Frapper par petites touches : reste au contact pour les éclairs."],
          adv: ["«Tempête impitoyable» : vitesse d'attaque cumulée, éclairs à 5 cumuls.", "Échange court : tu perds tes cumuls, reste au contact."],
          kw: ["Plus rapide en frappant", "Reste au contact"]
        },
        A: {
          deb: ["Tu cours vers l'ennemi et ta prochaine attaque l'étourdit.", "La lancer de trop loin : il fuit, lance-la plus près."],
          adv: ["«Coup fulgurant» : vitesse vers la cible, [[stun]] à l'impact.", "A de trop loin : il marche hors portée."],
          kw: ["A : court et étourdit", "Lance-la près"]
        },
        Z: {
          deb: ["Une morsure qui marque. Mords encore la même cible : plus de dégâts et tu te soignes.", "Mordre deux ennemis différents : mords deux fois le même."],
          adv: ["«Folie mutilatrice» : marque puis soin %PV manquants.", "Z sur deux cibles : relance sur la marquée."],
          kw: ["Z : deux morsures", "Même cible"]
        },
        E: {
          deb: ["La foudre tombe après un délai et ralentit. Si tu es dedans, tu gagnes un bouclier.", "La lancer loin de toi : place-toi dedans pour le bouclier."],
          adv: ["«Foudroiement» : zone retardée, [[slow]], bouclier si dedans.", "E loin de toi : reste dans la zone."],
          kw: ["E : foudre qui ralentit", "Reste dedans"]
        },
        R: {
          deb: ["Tu sautes à un endroit : tu ralentis ceux en dessous, tu gagnes de la vie, et les tours proches s'éteignent un moment.", "Plonger sans ultime sous la tour : saute près d'elle pour l'éteindre."],
          adv: ["«Tempête incarnée» : saut, PV bonus, tours désactivées.", "R loin de la tour en [[dive]] : vise près d'elle."],
          kw: ["R : éteint les tours", "Saute près d'elle"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> pour étourdir, <kbd>Z</kbd>, <kbd>E</kbd> sur toi, <kbd>Z</kbd> encore. Sous sa tour : <kbd>R</kbd> près d'elle d'abord.",
        adv: "A → Z → E (sur toi) → Z. [[Dive]] : R sur la tour → A → Z → Z."
      },
      combos: [
        { n: 'Échange', k: 'A Z Z', deb: "Course, morsure, morsure.", adv: "A → Z → AA → Z." },
        { n: 'Plongée', k: 'R A Z', deb: "Saut, course, morsure.", adv: "R sur la tour → A → Z." },
        { n: 'Bouclier', k: 'E', deb: "Foudre sur toi.", adv: "E sous soi en duel." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Mords deux fois le même ennemi."],
          ["Niveaux 4 à 6", "Course, morsures, reste au contact."],
          ["Niveau 6", "Saute sous sa tour pour l'éteindre."],
          ["Après 14:00", "Saute sur leur groupe en combat."]
        ],
        adv: [
          ["0 à 6", "Duel au Z, [[trade]] long."],
          ["6 à 14", "[[Dive]] avec R."],
          ["14 à 25", "[[Split push]] ou engage."],
          ["25+", "R sur leur backline."]
        ]
      },
      waves: [
        ["Pour plonger", "Pousse la vague sous sa tour avant le saut."],
        ["Contre un harceleur", "Laisse la vague venir vers toi."],
        ["Avant un dragon", "Pousse puis rejoins."]
      ],
      spikes: {
        strong: "Niveaux 3 à 14.",
        weak: "Contre les tireurs qui fuient.",
        list: [["Niveau 6", "Tours éteintes"], ["Premier objet", "Duel", 3078], ["Deux objets", "Résistances", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te repousse et te fuit. Course quand sa roulade est partie."],
          ["Quinn", "Elle t'aveugle et fuit. Attends le jungler."],
          ["Kennen", "Il te harcèle de loin. Farme à ta tour."],
          ["Gnar", "Il te tient loin. Avance quand il est grand."],
          ["Teemo", "Il t'aveugle. Ne le chasse pas dans ses champignons."]
        ],
        easy: [
          ["Malphite", "Il ne te bat pas en duel : mords-le."],
          ["Ornn", "Il est lent : échange long."],
          ["Sion", "Il est faible au contact : mords."],
          ["Garen", "Tu le bats au contact : course et morsures."],
          ["Nasus", "Il est faible tôt : pression."]
        ]
      },
      synergy: [
        ["Nocturne", "Son noir : vous plongez ensemble."],
        ["JarvanIV", "Plongez la tour ensemble."],
        ["Amumu", "Il groupe : saute dessus."],
        ["Orianna", "Sa balle te suit dans le saut."]
      ],
      builds: [
        ["Pour le duel", [3078], "Force de la trinité."],
        ["Pour les résistances", [6665], "Jak'Sho, le Protéiforme."],
        ["Contre des attaques", [3075], "Cotte épineuse."],
        ["Contre la magie", [4401], "Force de la nature."]
      ],
      teamfight: "Saute sur leur arrière-ligne avec l'ultime, étourdis leur carry à la course, mords-le deux fois. La foudre sur toi pour tenir.",
      mistakes: {
        deb: [
          ["Mordre deux cibles", "Pas de soin : mords deux fois la même."],
          ["Plonger sans ultime", "La tour te tue : saute près d'elle d'abord."],
          ["Course de trop loin", "Il fuit : lance-la plus près."]
        ],
        adv: [
          ["Échange court", "Tu perds tes cumuls : reste au contact."],
          ["E loin de toi", "Pas de bouclier : place-la sous toi."],
          ["Chasser un tireur", "Il te fuit : saute avec ton équipe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Garde la course pour arriver au contact."],
          ["Ils vont te ralentir.", "Attends leur ralentissement avant de foncer."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Sandales et saut d'ultime pour arriver."],
          ["Ils ont des soins réduits.", "Ton soin baisse : échanges plus courts et objets de résistance."]
        ]
      },
      compact: {
        deb: {
          early: ["Mords deux fois", "Reste au contact", "Course pour étourdir"],
          mid: ["Saute sous la tour", "Plonge avec le jungler"],
          late: ["Saut sur l'arrière", "Foudre sur toi"],
          keys: ["A : court et étourdit", "Z : deux morsures", "R : éteint les tours"]
        },
        adv: {
          early: ["Trade long au Z", "Cumuls de passif", "E sous soi"],
          mid: ["Dive avec R", "Trinité en premier"],
          late: ["Split ou engage", "R sur la backline"],
          keys: ["Tours désactivées", "Z soin à la 2e", "Éclairs à 5 cumuls"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Volibear en jungle <b>court vers une ligne</b> et étourdit l'ennemi <kbd>A</kbd>. Il vide les camps vite avec ses morsures <kbd>Z</kbd> et sa foudre <kbd>E</kbd>. Avec son ultime <kbd>R</kbd>, il plonge sous les tours ennemies en les éteignant.",
        adv: "Jungler de [[gank]] et de [[dive]] : «Coup fulgurant» rend les [[gank]] simples (vitesse + [[stun]]). «Tempête incarnée» permet les plongées à deux sous la tour. Faible en [[clear]] au tout début. Sa [[win condition]] : plonger les lignes avancées dès le niveau 6 et prendre les dragons."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut', 'gank:bot', 'drag'],
        deb: "Commence par le rouge, fais tous tes camps, prends le crabe, puis cours sur une ligne avancée avec <kbd>A</kbd>.",
        adv: "[[Full clear]] rouge vers bleu, [[crabe]], [[gank]] bot. Niveau 6 : [[dive]] avec R sur la ligne poussée."
      },
      spells: {
        P: {
          deb: ["Tes attaques deviennent plus rapides. Après quelques coups, des éclairs touchent tous les monstres autour.", "Changer de monstre sans cesse : reste sur un camp pour les éclairs."],
          adv: ["«Tempête impitoyable» : éclairs en chaîne, accélère le [[clear]].", "Clear dispersé : reste au centre du camp."],
          kw: ["Éclairs sur les camps", "Au centre du camp"]
        },
        A: {
          deb: ["Tu cours vers l'ennemi et tu l'étourdis. Parfait pour arriver sur une ligne.", "La lancer avant d'être en vue : lance-la quand tu sors du buisson."],
          adv: ["«Coup fulgurant» : vitesse de [[gank]], [[stun]].", "A trop tôt en [[gank]] : sors du brouillard d'abord."],
          kw: ["A : course de gank", "Au sortir du buisson"]
        },
        Z: {
          deb: ["Mords deux fois le même monstre : tu te soignes. Tu tiens longtemps en jungle.", "Mordre sans relancer : mords deux fois pour le soin."],
          adv: ["«Folie mutilatrice» : soin en [[clear]], duel en [[skirmish]].", "Z sur deux monstres : relance sur le marqué."],
          kw: ["Z : soin en jungle", "Deux morsures"]
        },
        E: {
          deb: ["La foudre tombe sur le camp et ralentit. Reste dedans pour le bouclier.", "La lancer à côté du camp : pose-la au centre."],
          adv: ["«Foudroiement» : dégâts %PV, [[clear]] et bouclier.", "E hors du camp : centre-la."],
          kw: ["E : foudre sur le camp", "Au centre"]
        },
        R: {
          deb: ["Saute sous la tour ennemie : elle s'éteint, et ton équipe peut plonger avec toi.", "Plonger sans tes alliés : attends que ta ligne soit prête."],
          adv: ["«Tempête incarnée» : [[dive]] à deux, tours désactivées.", "R seul sous la tour : plonge avec ton allié."],
          kw: ["R : plonge sous la tour", "Avec ton allié"]
        }
      },
      links: {
        deb: "Sors du buisson, <kbd>A</kbd>, <kbd>Z</kbd>, <kbd>E</kbd>, <kbd>Z</kbd>. Sous leur tour : <kbd>R</kbd> près d'elle, avec ton allié.",
        adv: "A → Z → E → Z. [[Dive]] : R sur la tour → A → Z."
      },
      combos: [
        { n: 'Gank', k: 'A Z', deb: "Course, morsures.", adv: "A → Z → AA → Z." },
        { n: 'Dive', k: 'R A', deb: "Saut, course.", adv: "R sur la tour → A." },
        { n: 'Clear', k: 'E Z', deb: "Foudre, morsures.", adv: "E → Z → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps, foudre au centre."],
          ["Niveaux 4 à 6", "Cours sur une ligne avancée."],
          ["Niveau 6", "Plonge sous la tour avec ton allié."],
          ["Après 14:00", "Saute sur leur groupe en combat."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[gank]] bot."],
          ["6 à 14", "[[Dive]] et [[drake]]."],
          ["14 à 25", "Engage en [[teamfight]]."],
          ["25+", "R sur la backline."]
        ]
      },
      pathing: [
        ["Si une ligne est poussée sous ta tour", "Va la défendre avec la course."],
        ["Après ton niveau 6", "Plonge la ligne ennemie avancée avec ton allié."],
        ["Avant un dragon", "Pose la vision et reste à côté."]
      ],
      spikes: {
        strong: "Niveaux 6 à 14.",
        weak: "Premier tour de jungle.",
        list: [["Niveau 6", "Plongée sous tour"], ["Premier objet", "Duel", 3078], ["Deux objets", "Résistances", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Kindred", "Elle te fuit et ses marques te punissent. Évite son ultime."],
          ["Graves", "Il te tient loin. Ne duel pas tôt."],
          ["Nidalee", "Elle te vole les camps. Pose la vision."],
          ["Lillia", "Elle te fuit. Garde la course pour elle."],
          ["Kayn", "Il te bat tard. Finis la partie tôt."]
        ],
        easy: [
          ["Amumu", "Il est faible tôt : envahis."],
          ["Sejuani", "Elle est lente au début : envahis."],
          ["Zac", "Tu le bats tôt : attaque ses camps."],
          ["Rammus", "Il est faible tôt : pression."],
          ["Ivern", "Il ne se défend pas : envahis."]
        ]
      },
      synergy: [
        ["Leona", "Plongée bot à deux."],
        ["Nautilus", "Son crochet : tu sautes."],
        ["Yasuo", "Ton étourdissement : son ultime."],
        ["Orianna", "Sa balle te suit."]
      ],
      builds: [
        ["Pour le duel", [3078], "Force de la trinité."],
        ["Pour les résistances", [6665], "Jak'Sho, le Protéiforme."],
        ["Contre des attaques", [3075], "Cotte épineuse."],
        ["Pour les soins", [3065], "Visage spirituel."]
      ],
      teamfight: "Saute sur leur arrière-ligne avec ton ultime, course sur leur carry, morsures. Ton équipe suit ta plongée.",
      mistakes: {
        deb: [
          ["Course lancée trop tôt", "Ils te voient : lance-la en sortant du buisson."],
          ["Plongée seul", "La tour te tue : attends ton allié."],
          ["Foudre à côté du camp", "Clear lent : pose-la au centre."]
        ],
        adv: [
          ["Gank niveau 2", "Clear faible : finis tes camps d'abord."],
          ["R sans allié", "Plongée perdue : plonge à deux."],
          ["Z dispersé", "Pas de soin : relance sur le marqué."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Pose une balise et appelle ton allié le plus proche."],
          ["Ils vont te ralentir.", "Garde la course pour arriver sur eux."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Ils te fuient : Sandales et saut d'ultime pour arriver."],
          ["Ils ont des soins réduits.", "Ton soin baisse : prends des résistances et échange moins longtemps."]
        ]
      },
      compact: {
        deb: {
          early: ["Foudre au centre", "Course de gank", "Crabe au niveau 3"],
          mid: ["Plonge avec ton allié", "Prends les dragons"],
          late: ["Saut sur l'arrière", "Course sur le carry"],
          keys: ["A : course de gank", "Z : soin en jungle", "R : plonge sous la tour"]
        },
        adv: {
          early: ["Full clear rouge", "Gank bot", "Clear au centre"],
          mid: ["Dive et drake", "Trinité en premier"],
          late: ["Engage en teamfight", "R sur la backline"],
          keys: ["Dive à deux", "Stun en gank", "Soin à la 2e"]
        }
      }
    }
  }
};
