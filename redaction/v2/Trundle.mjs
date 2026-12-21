export default {
  id: 'Trundle',
  roles: {
    top: {
      identity: {
        deb: "Trundle est un <b>troll qui vole la force</b> des autres. Sa morsure vole les dégâts de l'ennemi <kbd>A</kbd>, il gèle le sol pour attaquer plus vite et mieux se soigner <kbd>Z</kbd>, pose un <b>pilier de glace</b> qui bloque le passage <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>vole la vie et les résistances</b> d'un tank.",
        adv: "[[Bruiser]] anti-tank : «Morsure» réduit l'AD ennemi et augmente le tien, en reset d'auto. «Royaume gelé» donne [[AS]], [[MS]] et soins augmentés. «Montagne de glace» bloque et [[slow]], parfait pour couper la fuite. «Soumission» vole PV, armure et résistance magique. «Tribut du roi» soigne à chaque mort proche. Sa [[win condition]] : [[split push]] et écraser les tanks avec R."
      },
      spells: {
        P: {
          deb: ["Quand un ennemi meurt près de toi, même un sbire, tu récupères de la vie. Reste près des sbires qui meurent.", "Combattre loin de la vague : bats-toi près de tes sbires pour te soigner."],
          adv: ["«Tribut du roi» : soin en % PV max de l'unité morte. [[Sustain]] en ligne.", "Échanger hors de la vague : utilise les morts de sbires."],
          kw: ["Soin quand ils meurent", "Près de la vague"]
        },
        A: {
          deb: ["Tu mords l'ennemi : il est ralenti, perd des dégâts et tu en gagnes. C'est une attaque en plus.", "La lancer avant d'être au contact : attaque, puis mords."],
          adv: ["«Morsure» : reset d'auto, [[slow]] bref, vol d'AD. Gagne les [[trade]] contre les AD.", "A sans auto avant : place-la entre deux attaques."],
          kw: ["A : morsure qui vole", "Entre deux attaques"]
        },
        Z: {
          deb: ["Tu gèles une zone : dedans, tu attaques et cours plus vite, et tes soins sont plus forts. Bats-toi dedans.", "Sortir de la zone pendant l'échange : attire l'ennemi dedans."],
          adv: ["«Royaume gelé» : [[AS]], [[MS]], soins augmentés. Ton terrain de combat.", "Z loin du combat : pose-la sous toi au début."],
          kw: ["Z : terrain gelé", "Combats dedans"]
        },
        E: {
          deb: ["Tu poses un pilier de glace qui bloque le passage et ralentit. Mets-le derrière l'ennemi pour qu'il ne puisse pas fuir.", "Le poser devant lui : il te bloque, mets-le derrière."],
          adv: ["«Montagne de glace» : terrain + [[slow]], projette au lancer. Coupe la fuite ou le [[dive]].", "E entre toi et lui : place-le derrière ou sur son chemin."],
          kw: ["E : pilier qui bloque", "Derrière l'ennemi"]
        }
        ,
        R: {
          deb: ["Tu voles une grosse partie de la vie et des résistances d'un ennemi. Contre un tank, tu deviens énorme et lui fragile.", "Le lancer sur un ennemi fragile : garde-le pour un tank ou ton adversaire direct."],
          adv: ["«Soumission» : vol de PV et résistances, doublé sur la durée. Le tank devient faible.", "R sur le carry fragile : vise le tank pour l'effet maximal."],
          kw: ["R : vole vie et armure", "Sur le tank"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> sous toi, attaque, <kbd>A</kbd>, attaque. S'il fuit, <kbd>E</kbd> derrière lui. Contre un tank, <kbd>R</kbd>.",
        adv: "Z → auto → A → auto → E coupe → R sur le tank."
      },
      combos: [
        { n: 'Échange', k: 'Z AA A AA', deb: "Terrain, coup, morsure, coup.", adv: "Z → auto → A → auto." },
        { n: 'Piège', k: 'E A', deb: "Pilier, morsure.", adv: "E derrière → A." },
        { n: 'Anti-tank', k: 'R Z A', deb: "Vol, terrain, morsure.", adv: "R → Z → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échanges courts près des sbires."],
          ["Niveaux 4 à 6", "Pilier derrière lui pour l'empêcher de fuir."],
          ["Niveau 6", "Vole sa vie et son armure."],
          ["Après 14:00", "Pousse sur le côté et prends les tours."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] près de la vague, [[sustain]]."],
          ["6 à 14", "R sur l'adversaire, [[tower dive]]."],
          ["14 à 25", "[[Split push]], tours rapides."],
          ["25+", "R sur leur tank en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Mords-le quand il prend un sbire."],
        ["Pour pousser", "Z et attaques sur la tour."],
        ["Contre un adversaire à distance", "Laisse la vague à ta tour."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les adversaires à distance.",
        list: [["Niveau 6", "Vol de résistances"], ["Premier objet", "Coups renforcés", 3078], ["Deux objets", "Survie", 3053], ["Trois objets", "Soins renforcés", 3065]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance. Pilier derrière elle quand elle approche."],
          ["Quinn", "Elle te harcèle de loin. Farm à ta tour."],
          ["Teemo", "Il t'aveugle. Attaque après sa fléchette."],
          ["Kennen", "Il t'étourdit de loin. Pilier sur sa fuite."],
          ["Jayce", "Il te harcèle de loin. Laisse la vague à ta tour."]
        ],
        easy: [
          ["Malphite", "Tank : ton ultime vole son armure."],
          ["Ornn", "Tank : ultime et terrain gelé."],
          ["Sion", "Tank lent : pilier et ultime."],
          ["Gragas", "Il est lent tôt : morsure et terrain."],
          ["TahmKench", "Tank : ultime avant qu'il t'avale."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène et ton pilier : personne ne sort."],
        ["Vi", "Elle verrouille : tu voles leur tank."],
        ["Orianna", "Sa boule sur toi : tu entres avec."],
        ["Lulu", "Son ultime te rend énorme."]
      ],
      builds: [
        ["Pour les échanges", [3078], "Force de la trinité : coups renforcés."],
        ["Contre du burst", [3053, 3111], "Sterak et Sandales : survie."],
        ["Pour tenir", [3065], "Visage spirituel : soins augmentés."],
        ["Contre des dégâts physiques", [3075, 3143], "Cotte et Présage."]
      ],
      teamfight: "Vole leur tank avec R pour devenir le tank. Pilier derrière leur carry pour l'empêcher de fuir, puis morsure et attaques dans ton terrain gelé.",
      mistakes: {
        deb: [
          ["Pilier devant lui", "Il te bloque : mets-le derrière."],
          ["R sur un fragile", "Peu d'effet : vise le tank."],
          ["Échanger loin des sbires", "Pas de soin : reste près de la vague."]
        ],
        adv: [
          ["Combat hors du Z", "Tu perds tes bonus : reste dedans."],
          ["Morsure sans auto", "Pas de reset : place-la entre deux attaques."],
          ["Rester en groupe tôt", "Ta force : [[split push]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Pilier derrière eux pour les bloquer."],
          ["Ils ont des tanks.", "Ton ultime les rend fragiles."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "E et Z pour la vitesse."],
          ["Ils ont de l'[[anti-heal]].", "Tes soins baissent : Sterak et combats courts."]
        ]
      },
      compact: {
        deb: {
          early: ["Échanges près des sbires", "Morsure entre deux coups", "Terrain gelé"],
          mid: ["Pilier derrière lui", "Vole le tank"],
          late: ["Pousse sur le côté", "Ultime sur leur tank"],
          keys: ["A : morsure qui vole", "E : pilier qui bloque", "R : vole vie et armure"]
        },
        adv: {
          early: ["Trade près de la vague", "Sustain près des sbires", "Z sous toi"],
          mid: ["R et tower dive", "Trinité en premier"],
          late: ["Split push", "R anti-tank"],
          keys: ["A reset d'auto", "E coupe la fuite", "Z soins augmentés"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Trundle en jungle nettoie vite ses camps grâce à sa morsure <kbd>A</kbd> et son terrain gelé <kbd>Z</kbd>. Il ganke en posant un <b>pilier de glace</b> derrière l'ennemi <kbd>E</kbd> pour l'empêcher de fuir. Son ultime <kbd>R</kbd> vole la vie et l'armure d'un ennemi.",
        adv: "Jungle de duel et d'[[objectif]] : «Royaume gelé» accélère le [[clear]] et les rotations. «Montagne de glace» est un [[gank]] fiable qui coupe la fuite. Très fort sur les [[objectif]]s grâce à sa morsure et son [[smite]]. Sa [[win condition]] : [[counter-jungle]] les junglers faibles, prendre les dragons et le Nashor tôt."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut', 'gank:top', 'drag'],
        deb: "Fais tous tes camps vite avec le terrain gelé, prends le crabe, puis aide le haut avec un pilier derrière l'ennemi.",
        adv: "Full [[clear]] rapide, [[crabe]], [[gank]] top au pilier. [[Invade]] si leur jungler est faible en duel."
      },
      spells: {
        P: {
          deb: ["Chaque monstre ou ennemi qui meurt près de toi te soigne. Tu restes longtemps en jungle sans rentrer.", "Rentrer à la base trop tôt : ton soin te permet de continuer."],
          adv: ["«Tribut du roi» : [[sustain]] de [[clear]], peu de retours en base.", "Retour inutile : enchaîne les camps."],
          kw: ["Soin sur chaque camp", "Reste en jungle"]
        },
        A: {
          deb: ["La morsure frappe fort les monstres et vole leurs dégâts. Sur un jungler, tu gagnes le duel.", "La garder en clear : lance-la sur chaque camp."],
          adv: ["«Morsure» : vol d'AD sur les grands monstres, gagne les duels de jungle.", "Duel sans A : ouvre avec elle."],
          kw: ["A : morsure en clear", "Gagne les duels"]
        },
        Z: {
          deb: ["Pose le terrain gelé sur le camp : tu frappes et cours plus vite. Pour les camps et les gank.", "Camp sans terrain : pose-le à chaque camp."],
          adv: ["«Royaume gelé» : [[AS]] et [[MS]] de [[clear]], soins sur [[objectif]].", "Z en gank trop tôt : pose-la au contact."],
          kw: ["Z : clear plus rapide", "Sur chaque camp"]
        },
        E: {
          deb: ["En gank, pose le pilier derrière l'ennemi sur sa route de fuite. Il est bloqué et ralenti.", "Le poser entre toi et lui : pose-le derrière lui."],
          adv: ["«Montagne de glace» : coupe la fuite en [[gank]], bloque les murs étroits de la jungle.", "E dans un espace ouvert : utilise un couloir."],
          kw: ["E : pilier de gank", "Sur sa fuite"]
        },
        R: {
          deb: ["Vole la vie et l'armure d'un ennemi. Sur un tank ou un jungler solide, tu deviens très fort.", "Le garder jusqu'à la fin : lance-le au début du duel."],
          adv: ["«Soumission» : vol de résistances, gagne les duels et les [[teamfight]] contre les tanks.", "R tard dans le duel : ouvre avec lui pour l'effet doublé."],
          kw: ["R : vole la cible", "Au début du duel"]
        }
      },
      links: {
        deb: "Arrive par le côté, <kbd>E</kbd> derrière l'ennemi, <kbd>Z</kbd> sous toi, puis <kbd>A</kbd> et attaques.",
        adv: "E derrière → Z → A → autos → R. Morsure + [[smite]] sur les objectifs."
      },
      combos: [
        { n: 'Gank', k: 'E Z A', deb: "Pilier, terrain, morsure.", adv: "E fuite → Z → A → auto." },
        { n: 'Duel', k: 'R Z A', deb: "Vol, terrain, morsure.", adv: "R → Z → A → autos." },
        { n: 'Objectif', k: 'Z A', deb: "Terrain, morsure.", adv: "Z → A → [[smite]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tous tes camps avec le terrain gelé."],
          ["Niveaux 4 à 6", "Crabe et aide le haut."],
          ["Niveau 6", "Vole leur jungler en duel."],
          ["Après 14:00", "Prends les dragons et le Nashor."]
        ],
        adv: [
          ["0 à 6", "Full [[clear]], [[invade]] si favorable."],
          ["6 à 14", "[[Drake]] et Héraut, duels au R."],
          ["14 à 25", "Nashor rapide, [[split push]]."],
          ["25+", "R sur leur tank."]
        ]
      },
      pathing: [
        ["Si leur jungler est faible en duel", "Envahis sa jungle."],
        ["Avant un dragon", "Terrain et morsure : tu le prends vite."],
        ["Si tu es en retard", "Farm et prends les objectifs."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les junglers à distance.",
        list: [["Niveau 6", "Vol de résistances"], ["Premier objet", "Coups renforcés", 3078], ["Deux objets", "Survie", 3053], ["Trois objets", "Soins renforcés", 3065]]
      },
      matchups: {
        hard: [
          ["Graves", "Il te bat à distance. Pilier sur sa fuite."],
          ["Kindred", "Elle te harcèle de loin. Évite le duel ouvert."],
          ["Nidalee", "Elle te harcèle. Ne la poursuis pas."],
          ["Lillia", "Elle te fuit. Pilier sur son chemin."],
          ["Elise", "Elle te punit tôt. Clear côté opposé."]
        ],
        easy: [
          ["Sejuani", "Tank : ultime et duel."],
          ["Zac", "Tank : ultime avant son saut."],
          ["Amumu", "Il est lent : envahis-le."],
          ["Rammus", "Tank : ultime vole son armure."],
          ["Nunu", "Tank : duel et ultime."]
        ]
      },
      synergy: [
        ["Leona", "Son étourdissement : pilier derrière."],
        ["Ahri", "Son charme : pilier et morsure."],
        ["Lissandra", "Elle gèle : pilier sur la fuite."],
        ["Pantheon", "Il étourdit : tu arrives."]
      ],
      builds: [
        ["Pour les duels", [3078], "Force de la trinité : coups renforcés."],
        ["Contre du burst", [3053, 3111], "Sterak et Sandales."],
        ["Pour tenir", [3065], "Visage spirituel : soins augmentés."],
        ["Contre des dégâts physiques", [3075, 3143], "Cotte et Présage."]
      ],
      teamfight: "Vole leur tank, puis pilier derrière leur carry. Reste dans ton terrain gelé pour attaquer et te soigner.",
      mistakes: {
        deb: [
          ["Pilier entre toi et lui", "Il te bloque : derrière lui."],
          ["Rentrer trop tôt", "Tu te soignes : continue."],
          ["R trop tard", "Effet doublé perdu : ouvre avec."]
        ],
        adv: [
          ["Duel contre un jungler à distance", "Il te [[kite]] : gank plutôt."],
          ["Ignorer les objectifs", "Ta force : drake et Nashor."],
          ["E en terrain ouvert", "Ils le contournent : utilise les couloirs."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont fuir tes gank.", "Pose le pilier sur leur chemin de fuite."],
          ["Ils ont des tanks.", "Ton ultime vole leur armure : lance-le sur eux."]
        ],
        adv: [
          ["Ils ont un jungler à distance.", "Évite le duel ouvert, [[gank]]."],
          ["Ils ont de l'[[anti-heal]].", "Tes soins baissent : Sterak et combats courts."]
        ]
      },
      compact: {
        deb: {
          early: ["Camps au terrain gelé", "Crabe puis top", "Pilier derrière"],
          mid: ["Vole leur jungler", "Prends les dragons"],
          late: ["Prends le Nashor", "Ultime sur le tank"],
          keys: ["E : pilier de gank", "Z : clear plus rapide", "R : vole la cible"]
        },
        adv: {
          early: ["Full clear", "Invade si faible", "Duel au R"],
          mid: ["Drake et Héraut", "Trinité en premier"],
          late: ["Nashor rapide", "R anti-tank"],
          keys: ["A vole l'AD", "E en couloir", "Sustain en jungle"]
        }
      }
    }
  }
};
