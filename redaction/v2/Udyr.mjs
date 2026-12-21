export default {
  id: 'Udyr',
  roles: {
    top: {
      identity: {
        deb: "Udyr est un <b>moine aux quatre postures</b>, sans vrai ultime. Chaque sort change sa posture et peut être <b>renforcé</b> une fois : griffes qui frappent fort <kbd>A</kbd>, bouclier et soin <kbd>Z</kbd>, course qui <b>étourdit</b> au premier coup <kbd>E</kbd>, tempête de glace autour de lui <kbd>R</kbd>.",
        adv: "[[Bruiser]] de duel : «Canalisation des esprits» donne des charges de réveil pour renforcer une posture, et des autos bonus après chaque changement. «Piétinement flamboyant» [[stun]] chaque cible une fois. «Cape de fer» : [[shield]] + soin. «Tempête spirituelle» : [[slow]] de zone. Sa [[win condition]] : gagner les échanges longs en tournant les postures, puis [[split push]]."
      },
      spells: {
        P: {
          deb: ["Après chaque changement de posture, tes deux attaques suivantes sont plus rapides. Ta barre se remplit pour renforcer un sort.", "Rester dans une seule posture : change souvent pour les attaques rapides."],
          adv: ["«Canalisation des esprits» : charges de réveil pour la réactivation, autos bonus à chaque changement.", "Réveil gaspillé en farm : garde-le pour l'échange."],
          kw: ["Change de posture souvent", "Réveil pour l'échange"]
        },
        A: {
          deb: ["Griffes : tu attaques plus vite et tes deux coups suivants font mal. Renforcée, la foudre tombe sur la cible.", "La lancer loin de l'ennemi : active-la au contact."],
          adv: ["«Griffe sauvage» : [[AS]] + autos bonus ; réveil = foudre. Posture de dégâts en duel.", "Réveil A contre un tank : préfère R pour la zone."],
          kw: ["A : griffes de dégâts", "Au contact"]
        },
        Z: {
          deb: ["Bouclier et soin sur tes deux attaques. Renforcé, gros bouclier et soin selon ta vie max.", "L'activer plein de vie : garde-la quand tu as pris des coups."],
          adv: ["«Cape de fer» : [[shield]] et soin, réveil = soin en % PV max. Ton [[sustain]] d'échange.", "Z au début de l'échange : place-la après leurs dégâts."],
          kw: ["Z : bouclier et soin", "Après les coups"]
        },
        E: {
          deb: ["Tu cours plus vite et ton premier coup sur chaque ennemi l'<b>étourdit</b>. Renforcé, tu ne peux plus être immobilisé.", "Courir sans frapper : touche-le pour l'étourdir."],
          adv: ["«Piétinement flamboyant» : [[MS]], [[stun]] par cible, réveil = immunité aux [[CC]].", "E sans réveil contre leurs contrôles : renforce-le."],
          kw: ["E : course qui étourdit", "Un coup par ennemi"]
        }
        ,
        R: {
          deb: ["Une tempête de glace autour de toi blesse et ralentit. Renforcée, elle part sur les ennemis.", "Rester loin des ennemis : la tempête agit autour de toi."],
          adv: ["«Tempête spirituelle» : [[slow]] de zone, réveil = tempête qui suit les ennemis. [[Waveclear]] et zone.", "R contre un seul ennemi mobile : préfère A pour le duel."],
          kw: ["R : tempête de glace", "Au milieu d'eux"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour courir et l'étourdir, puis <kbd>A</kbd> et attaques. Quand tu as pris des coups, <kbd>Z</kbd>.",
        adv: "E → auto (stun) → A réveil → autos → Z après leurs dégâts → R."
      },
      combos: [
        { n: 'Échange', k: 'E AA A AA', deb: "Course, coup, griffes, coups.", adv: "E → stun → A → autos." },
        { n: 'Survie', k: 'Z R', deb: "Bouclier, tempête.", adv: "Z réveil → R." },
        { n: 'Push', k: 'R A', deb: "Tempête, griffes.", adv: "R réveil sur la vague → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échanges longs en changeant de posture."],
          ["Niveaux 4 à 6", "Étourdis-le quand il prend un sbire."],
          ["Niveau 6", "Renforce le bouclier contre ses gros coups."],
          ["Après 14:00", "Pousse sur le côté."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] long, rotation de postures."],
          ["6 à 14", "[[Split push]] et duels."],
          ["14 à 25", "[[Flank]] avec E réveil."],
          ["25+", "[[Frontline]] et R en zone."]
        ]
      },
      waves: [
        ["Pour échanger", "Course et coup quand il prend un sbire."],
        ["Pour pousser", "Tempête sur la vague."],
        ["Contre un adversaire à distance", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6 et premier objet.",
        weak: "Contre les adversaires à distance.",
        list: [["Niveau 3", "Toutes les postures"], ["Premier objet", "Coups renforcés", 3078], ["Deux objets", "Très solide", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance. Course avec réveil pour arriver."],
          ["Quinn", "Elle te harcèle. Farm à ta tour."],
          ["Teemo", "Il t'aveugle. Attaque après la fléchette."],
          ["Kennen", "Il t'étourdit de loin. Course renforcée."],
          ["Jayce", "Il te harcèle. Laisse la vague à ta tour."]
        ],
        easy: [
          ["Garen", "Il échange court : bouclier et duel long."],
          ["Nasus", "Il est faible tôt : écrase-le."],
          ["Yorick", "Ta tempête tue ses goules."],
          ["Sion", "Il est lent : course et duel."],
          ["Gragas", "Il est lent tôt : échange long."]
        ]
      },
      synergy: [
        ["Orianna", "Sa boule sur toi : tu cours au milieu d'eux."],
        ["JarvanIV", "Son arène : tempête dedans."],
        ["Lulu", "Sa vitesse et ta course."],
        ["Yuumi", "Elle te suit en duel."]
      ],
      builds: [
        ["Pour les duels", [3078], "Force de la trinité : coups renforcés."],
        ["Contre des mages", [6665, 4401], "Jak'Sho et Force de la nature."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques."],
        ["Pour tenir", [3065], "Visage spirituel : boucliers et soins."]
      ],
      teamfight: "Course renforcée pour ignorer leurs contrôles, étourdis plusieurs ennemis, puis tempête au milieu d'eux. Bouclier renforcé quand ils te visent.",
      mistakes: {
        deb: [
          ["Une seule posture", "Pas d'attaques rapides : change souvent."],
          ["Bouclier trop tôt", "Il part dans le vide : après les coups."],
          ["Course sans frapper", "Pas d'étourdissement : touche-le."]
        ],
        adv: [
          ["Réveil en farm", "Plus rien pour l'échange : garde-le."],
          ["E sans réveil contre du CC", "Ils t'arrêtent : renforce-la."],
          ["R contre un duel", "A fait plus en un contre un."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Ils te ralentissent : lance la course E pour arriver au contact."],
          ["Ils vont t'immobiliser.", "Course renforcée pour être immunisé."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Ils te fuient : réveil E pour arriver et Coques pour encaisser."],
          ["Ils ont des tanks.", "R réveil pour la zone."]
        ]
      },
      compact: {
        deb: {
          early: ["Change de posture", "Course qui étourdit", "Bouclier après les coups"],
          mid: ["Pousse sur le côté", "Tempête sur la vague"],
          late: ["Course renforcée", "Tempête au milieu"],
          keys: ["E : course qui étourdit", "Z : bouclier et soin", "R : tempête de glace"]
        },
        adv: {
          early: ["Trade long", "Rotation de postures", "Réveil réservé"],
          mid: ["Split push", "Trinité en premier"],
          late: ["Flank au E", "Frontline devant l'équipe"],
          keys: ["Stun par cible", "Immunité au réveil", "Autos après changement"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Udyr en jungle nettoie très vite ses camps et <b>court</b> pour ganker <kbd>E</kbd> : son premier coup <b>étourdit</b>. Sa tempête de glace <kbd>R</kbd> nettoie les camps en zone, ses griffes <kbd>A</kbd> font mal en duel et son bouclier <kbd>Z</kbd> le soigne.",
        adv: "Jungle de [[clear]] rapide et de [[gank]] par la course : «Piétinement flamboyant» donne [[MS]] et [[stun]]. «Tempête spirituelle» accélère le [[clear]] en zone. Fort en duel tôt et en [[invade]]. Sa [[win condition]] : [[tempo]] de [[clear]] + [[gank]] à la course, puis [[frontline]] imparable."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut', 'gank:top', 'drag'],
        deb: "Fais tous tes camps avec la tempête, prends le crabe, puis cours vers une ligne avec <kbd>E</kbd> pour étourdir.",
        adv: "Full [[clear]] rapide à la tempête, [[crabe]], [[gank]] à la course. [[Invade]] si leur jungler est faible tôt."
      },
      spells: {
        P: {
          deb: ["Change de posture entre chaque camp : tes attaques deviennent plus rapides.", "Une seule posture sur les camps : alterne."],
          adv: ["«Canalisation des esprits» : rotation de postures pour le [[clear]], réveil pour les gank.", "Réveil sur un camp : garde-le pour le [[gank]]."],
          kw: ["Alterne en clear", "Réveil pour le gank"]
        },
        A: {
          deb: ["Griffes pour le duel et les grands monstres.", "Les utiliser seules en clear : la tempête est plus rapide."],
          adv: ["«Griffe sauvage» : duel et [[objectif]]s, foudre au réveil.", "A en [[clear]] de groupe : R est meilleur."],
          kw: ["A : duel et objectifs", "Foudre au réveil"]
        },
        Z: {
          deb: ["Bouclier et soin pendant le clear pour ne pas rentrer à la base.", "Rentrer trop tôt : soigne-toi avec Z."],
          adv: ["«Cape de fer» : [[sustain]] de [[clear]] et de duel.", "Z gardé en clear : utilise-la pour rester en jungle."],
          kw: ["Z : soin en clear", "Reste en jungle"]
        },
        E: {
          deb: ["Tu cours vite vers une ligne et ton premier coup étourdit. C'est ton gank.", "Courir de loin à découvert : arrive par un buisson."],
          adv: ["«Piétinement flamboyant» : [[gank]] à la course, [[stun]], réveil = immunité.", "E sans réveil contre un [[CC]] ennemi : renforce-la."],
          kw: ["E : course de gank", "Étourdit au premier coup"]
        },
        R: {
          deb: ["La tempête nettoie les camps en zone. Renforcée, elle suit les monstres et les ennemis.", "La garder pour le combat en clear : elle est faite pour les camps."],
          adv: ["«Tempête spirituelle» : [[clear]] de zone, réveil pour l'explosion.", "R sur un seul monstre : A est meilleure."],
          kw: ["R : tempête de clear", "Sur les groupes"]
        }
      },
      links: {
        deb: "Arrive par un buisson, <kbd>E</kbd> pour courir et étourdir, puis <kbd>A</kbd> et attaques. <kbd>Z</kbd> si tu prends des coups.",
        adv: "E réveil → stun → A → autos → Z. R en [[clear]]."
      },
      combos: [
        { n: 'Gank', k: 'E AA A', deb: "Course, coup, griffes.", adv: "E → stun → A → autos." },
        { n: 'Clear', k: 'R Z A', deb: "Tempête, bouclier, griffes.", adv: "R → Z → A selon le camp." },
        { n: 'Duel', k: 'A Z E', deb: "Griffes, bouclier, course.", adv: "A réveil → Z → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tous tes camps avec la tempête."],
          ["Niveaux 4 à 6", "Crabe et gank à la course."],
          ["Niveau 6", "Envahis si leur jungler est faible."],
          ["Après 14:00", "Ouvre les combats en courant."]
        ],
        adv: [
          ["0 à 6", "Full [[clear]], [[invade]] si favorable."],
          ["6 à 14", "[[Gank]] à la course, [[drake]]."],
          ["14 à 25", "[[Frontline]] et [[engage]] au E."],
          ["25+", "Réveil E dans leur équipe."]
        ]
      },
      pathing: [
        ["Si leur jungler est faible tôt", "Envahis après ton premier tour."],
        ["Avant un dragon", "Griffes et tempête : prends-le vite."],
        ["Si tu es en retard", "Farm vite et attends les combats."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6 et premier objet.",
        weak: "Après 25 minutes contre du kite.",
        list: [["Niveau 3", "Gank à la course"], ["Premier objet", "Coups renforcés", 3078], ["Deux objets", "Très solide", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Graves", "Il te bat à distance. Gank plutôt que duel."],
          ["Kindred", "Elle te harcèle de loin. Course pour l'attraper."],
          ["Nidalee", "Elle te harcèle. Ne la poursuis pas."],
          ["Lillia", "Elle te fuit. Course et étourdissement."],
          ["Elise", "Elle te punit tôt. Clear côté opposé."]
        ],
        easy: [
          ["Karthus", "Il est faible tôt : envahis-le."],
          ["Shyvana", "Elle clear lentement tôt : vole ses camps."],
          ["Amumu", "Il est lent : envahis-le."],
          ["Ivern", "Il ne se bat pas : envahis."],
          ["Fiddlesticks", "Il est fragile : duel."]
        ]
      },
      synergy: [
        ["Leona", "Son étourdissement : tu arrives en courant."],
        ["Ahri", "Son charme : course et coups."],
        ["Galio", "Il te suit en gank."],
        ["Lissandra", "Elle gèle : étourdissement en suivi."]
      ],
      builds: [
        ["Pour les duels", [3078], "Force de la trinité : coups renforcés."],
        ["Contre des mages", [6665, 4401], "Jak'Sho et Force de la nature."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques."],
        ["Contre du CC", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Course renforcée pour entrer sans être arrêté, étourdis tous ceux que tu touches, puis tempête au milieu d'eux.",
      mistakes: {
        deb: [
          ["Une seule posture en clear", "Clear plus lent : alterne."],
          ["Gank à découvert", "Ils fuient : arrive par un buisson."],
          ["Rentrer trop tôt", "Ton bouclier soigne : continue."]
        ],
        adv: [
          ["Réveil sur un camp", "Gank sans étourdissement : garde-le pour le [[gank]]."],
          ["Duel contre un jungler à distance", "Il te [[kite]] : gank plutôt."],
          ["R sur un seul monstre", "Clear plus lent : utilise A sur les camps seuls."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te ralentir.", "Lance la course renforcée : elle ignore les ralentissements."],
          ["Ils vont envahir ta jungle.", "Duel avec griffes et bouclier."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Ils te fuient : réveil E pour arriver et Coques pour encaisser."],
          ["Ils ont du [[CC]].", "Prends les Sandales et entre avec le réveil E."]
        ]
      },
      compact: {
        deb: {
          early: ["Camps à la tempête", "Crabe ensuite", "Course de gank"],
          mid: ["Envahis si possible", "Bouclier en clear"],
          late: ["Ouvre en courant", "Tempête au milieu"],
          keys: ["E : course de gank", "R : tempête de clear", "Z : soin en clear"]
        },
        adv: {
          early: ["Full clear rapide", "Invade si faible", "Réveil pour gank"],
          mid: ["Gank au E", "Trinité en premier"],
          late: ["Engage au E", "Frontline devant l'équipe"],
          keys: ["Immunité au réveil", "Stun par cible", "Alterne les postures"]
        }
      }
    }
  }
};
