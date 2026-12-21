export default {
  id: 'Warwick',
  roles: {
    top: {
      identity: {
        deb: "Warwick est un <b>loup affamé</b> qui se soigne en frappant quand sa vie est basse. Il saute pour <b>mordre</b> <kbd>A</kbd>, <b>sent</b> les ennemis blessés et court vers eux <kbd>Z</kbd>, encaisse puis <b>fait fuir de peur</b> <kbd>E</kbd>, et bondit pour <b>immobiliser</b> une cible avec son ultime <kbd>R</kbd>.",
        adv: "Combattant de duel et de [[sustain]] : «Soif inextinguible» soigne fort sous 50 % de vie, ce qui rend les duels longs gagnants. «Contrainte infinie» : bond dont la portée grandit avec la vitesse, [[CC]] long. Sa [[win condition]] : gagner la ligne en duel, puis chasser les cibles blessées."
      },
      spells: {
        P: {
          deb: ["Tes attaques font plus mal. Quand ta vie passe sous la moitié, chaque coup te soigne, et encore plus sous un quart.", "Fuir à mi-vie : tu te soignes en frappant, reste si tu gagnes."],
          adv: ["«Soif inextinguible» : soin sur attaque sous 50 %, triplé sous 25 %.", "Retraite trop tôt : le soin bas est ton atout."],
          kw: ["Se soigne vie basse", "Reste dans le duel"]
        },
        A: {
          deb: ["Tu sautes sur l'ennemi et tu le mords. Si tu maintiens la touche, tu sautes derrière lui.", "Mordre au début de l'échange : garde-la pour le suivre quand il fuit."],
          adv: ["«Dents de la bête» : %PV max, soin, maintien pour passer derrière.", "A en ouverture : garde-la pour suivre une ruée."],
          kw: ["A : mord et suit", "Maintiens pour passer"]
        },
        Z: {
          deb: ["Tu sens les ennemis qui ont moins de la moitié de leur vie, et tu cours plus vite vers eux.", "Courir vers un ennemi blessé dans sa tour : vérifie qu'il est seul."],
          adv: ["«Traque sanguinaire» : vitesse vers les cibles basses, vitesse d'attaque en duel.", "Chasse dans le brouillard : vérifie la vision."],
          kw: ["Z : sent les blessés", "Seulement s'il est seul"]
        },
        E: {
          deb: ["Tu prends moins de dégâts quelques secondes, puis tu hurles : les ennemis proches fuient de peur.", "Hurler trop tôt : laisse la réduction de dégâts finir d'abord."],
          adv: ["«Hurlement bestial» : réduction de dégâts puis peur de zone.", "E relancée tout de suite : profite de la réduction."],
          kw: ["E : encaisse puis effraie", "Laisse-la finir"]
        },
        R: {
          deb: ["Tu bondis en ligne et tu immobilises le premier champion touché. Plus tu cours vite, plus tu bondis loin.", "Le lancer droit dans un sbire ou un tank : vise ta cible directement."],
          adv: ["«Contrainte infinie» : bond, [[CC]] 1,5 s, portée selon vitesse.", "R bloqué par un tank : vise le carry."],
          kw: ["R : bondit et immobilise", "Plus loin en courant"]
        }
      },
      links: {
        deb: "Frappe, <kbd>E</kbd> pour encaisser, frappe encore. Quand il fuit : <kbd>A</kbd> pour le suivre, <kbd>R</kbd> pour le bloquer.",
        adv: "AA → E → AA → A (poursuite) → R. Soin sous 50 %."
      },
      combos: [
        { n: 'Duel', k: 'E A', deb: "Encaisse, frappe, morsure.", adv: "E → AA → A." },
        { n: 'Chasse', k: 'Z R', deb: "Cours vers lui, bondis.", adv: "Z → R → A." },
        { n: 'Peur', k: 'E', deb: "Hurle quand il est collé.", adv: "E en fin de réduction." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Frappe-le quand il prend un sbire."],
          ["Niveaux 4 à 6", "Duel long : tu te soignes sous mi-vie."],
          ["Niveau 6", "Bondis sur lui quand il recule."],
          ["Après 14:00", "Chasse les ennemis blessés."]
        ],
        adv: [
          ["0 à 6", "Duel long au [[sustain]]."],
          ["6 à 14", "[[Split push]] et chasse."],
          ["14 à 25", "R sur les cibles isolées."],
          ["25+", "[[Pick]] et [[peel]]."]
        ]
      },
      waves: [
        ["Pour un duel", "Laisse la vague venir vers toi."],
        ["Pour revenir à la base", "Pousse la vague avant."],
        ["Contre un harceleur", "Vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveaux 3 à 14.",
        weak: "Contre les soins réduits.",
        list: [["Niveau 6", "Bond immobilisant"], ["Premier objet", "Duel", 3153], ["Deux objets", "Clear et dégâts", 3748], ["Trois objets", "Survie", 3053]]
      },
      matchups: {
        hard: [
          ["Teemo", "Il t'aveugle et fuit. Attends ta Lame avant le duel."],
          ["Quinn", "Elle te harcèle de loin. Farme à ta tour."],
          ["Kennen", "Il t'étourdit de loin. Évite ses sorts."],
          ["Vayne", "Elle te repousse. Attends sa roulade."],
          ["Darius", "Ses soins réduits te bloquent. Échange court."]
        ],
        easy: [
          ["Garen", "Il ne te fuit pas : duel long."],
          ["Malphite", "Peu de dégâts : soin au duel."],
          ["Sion", "Il est lent : mords et frappe."],
          ["Nasus", "Tu le bats tôt : pression."],
          ["Ornn", "Il est lent : duel long."]
        ]
      },
      synergy: [
        ["Nocturne", "Il plonge : tu suis."],
        ["Orianna", "Sa balle sur toi."],
        ["Yasuo", "Ton ultime : son ultime."],
        ["Lulu", "Elle te rend rapide : bond plus loin."]
      ],
      builds: [
        ["Pour le duel", [3153], "Lame du roi déchu."],
        ["Pour pousser", [3748], "Hydre titanesque."],
        ["Pour survivre", [3053], "Gage de Sterak."],
        ["Contre des attaques", [3742], "Plaque du mort pour courir."]
      ],
      teamfight: "Attends qu'un carry soit blessé ou isolé. Cours vers lui, bondis, mords et hurle si leur équipe arrive.",
      mistakes: {
        deb: [
          ["Fuir à mi-vie", "Ton soin commence : reste si tu frappes."],
          ["Ultime dans un sbire", "Il est bloqué : vise ta cible directement."],
          ["Hurler trop tôt", "Tu perds la réduction : laisse-la finir."]
        ],
        adv: [
          ["A en ouverture", "Plus de poursuite : garde-la pour sa ruée."],
          ["Chasse dans le brouillard", "Piège : vérifie la vision d'abord."],
          ["Duel contre soins réduits", "Ton soin baisse : échange plus court."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont réduire tes soins.", "Fais des échanges courts et recule plus tôt."],
          ["Ils vont te harceler de loin.", "Farme à ta tour et attends le niveau 6."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Plaque du mort et bond pour arriver."],
          ["Ils ont du [[burst]].", "Gage de Sterak et hurlement au contact."]
        ]
      },
      compact: {
        deb: {
          early: ["Frappe quand il farme", "Duel long", "Soin sous mi-vie"],
          mid: ["Bondis sur le fuyard", "Chasse les blessés"],
          late: ["Cible isolée", "Hurle au contact"],
          keys: ["A : mord et suit", "E : encaisse puis effraie", "R : bondit et immobilise"]
        },
        adv: {
          early: ["Duel au sustain", "A pour suivre", "E jusqu'au bout"],
          mid: ["Split et chasse", "Lame en premier"],
          late: ["Pick isolé", "Peel au E"],
          keys: ["Soin sous 50 %", "R plus loin en courant", "Z sur les blessés"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Warwick en jungle est <b>simple et solide</b> : il se soigne en vidant ses camps, <b>sent</b> les ennemis blessés sur toute la carte <kbd>Z</kbd> et court vers eux. Son ultime <kbd>R</kbd> bondit sur un ennemi pour l'<b>immobiliser</b>.",
        adv: "Jungler de [[gank]] et d'[[invade]] précoce : «Traque sanguinaire» révèle et accélère vers les cibles sous 50 %, idéal pour les [[gank]] de suivi. Très fort en duel tôt grâce au soin. Sa [[win condition]] : pression avant le niveau 6, puis bond sur les lignes blessées."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut', 'gank:mid', 'drag'],
        deb: "Commence par le bleu, fais tous tes camps : tu te soignes en frappant. Prends le crabe, puis va vers une ligne où l'ennemi est blessé.",
        adv: "[[Full clear]] bleu vers rouge, [[crabe]], suis les traces de Z sur les cibles basses."
      },
      spells: {
        P: {
          deb: ["Tes coups te soignent quand ta vie est basse : tu n'as presque jamais besoin de revenir à la base.", "Revenir trop vite : tu te soignes sur les camps."],
          adv: ["«Soif inextinguible» : [[clear]] très sain, duels gagnés tôt.", "Retour inutile : reste en jungle."],
          kw: ["Soin sur les camps", "Reste en jungle"]
        },
        A: {
          deb: ["Morsure sur un monstre ou un ennemi. Elle fait des dégâts selon sa vie max.", "La garder sur les camps : utilise-la pour suivre un ennemi en gank."],
          adv: ["«Dents de la bête» : %PV max, bon sur grands monstres et pour suivre.", "A en ouverture de [[gank]] : garde-la pour la ruée."],
          kw: ["A : morsure de poursuite", "Garde-la en gank"]
        },
        Z: {
          deb: ["Tu vois les ennemis blessés de loin, avec une trace rouge. Suis la trace : tu cours plus vite vers eux.", "Ignorer les traces : regarde la carte, elles indiquent qui aller tuer."],
          adv: ["«Traque sanguinaire» : traces sous 50 %, vitesse, ne marche pas sur les monstres seul.", "Z activé sur un camp : garde-la pour la chasse."],
          kw: ["Z : suis les traces", "Regarde la carte"]
        },
        E: {
          deb: ["Tu prends moins de dégâts, puis tu hurles et les ennemis fuient.", "Hurler avant qu'ils fuient : hurle quand ils sont collés."],
          adv: ["«Hurlement bestial» : peur de zone, [[peel]] et [[gank]].", "Peur qui les pousse loin : fais-la après le bond."],
          kw: ["E : peur de zone", "Quand ils sont collés"]
        },
        R: {
          deb: ["Bondis sur un ennemi pour l'immobiliser. Avec la course de Z, tu bondis encore plus loin.", "Bondir sans vision : il peut y avoir quelqu'un derrière."],
          adv: ["«Contrainte infinie» : portée avec la vitesse de Z.", "R en [[gank]] dans les sbires : prends un angle libre."],
          kw: ["R : bond de gank", "Plus loin avec Z"]
        }
      },
      links: {
        deb: "Suis la trace avec <kbd>Z</kbd>, bondis avec <kbd>R</kbd>, frappe, <kbd>A</kbd> s'il fuit, <kbd>E</kbd> pour qu'il ait peur près de ta tour.",
        adv: "Z → R (portée max) → AA → A → E."
      },
      combos: [
        { n: 'Gank', k: 'Z R A', deb: "Course, bond, morsure.", adv: "Z → R → AA → A." },
        { n: 'Peur', k: 'E', deb: "Hurle collé.", adv: "E après le bond." },
        { n: 'Duel', k: 'A E', deb: "Morsure, encaisse.", adv: "A → E → AA." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps, soigne-toi en frappant."],
          ["Niveaux 4 à 6", "Suis les traces rouges vers les blessés."],
          ["Niveau 6", "Bondis sur l'ennemi blessé."],
          ["Après 14:00", "Chasse le carry blessé."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[invade]] tôt."],
          ["6 à 14", "[[Gank]] au R sur cible basse."],
          ["14 à 25", "[[Pick]] et dragons."],
          ["25+", "[[Peel]] au E."]
        ]
      },
      pathing: [
        ["Si une trace rouge apparaît", "Fonce vers elle : l'ennemi est blessé."],
        ["Si leur jungler est faible tôt", "Envahis : tu gagnes le duel."],
        ["Avant un dragon", "Prépare la vision et reste à côté."]
      ],
      spikes: {
        strong: "Niveaux 3 à 14.",
        weak: "Fin de partie.",
        list: [["Niveau 6", "Bond immobilisant"], ["Premier objet", "Duel", 3153], ["Deux objets", "Survie", 3053], ["Trois objets", "Soins", 3065]]
      },
      matchups: {
        hard: [
          ["Kindred", "Son ultime t'empêche de finir. Attends sa fin."],
          ["Graves", "Il te tient loin. Évite le duel avant ta Lame."],
          ["Lillia", "Elle te fuit. Bondis quand elle est ralentie."],
          ["Nidalee", "Elle te harcèle. Garde la vision."],
          ["Kayn", "Il grandit tard. Finis vite."]
        ],
        easy: [
          ["Karthus", "Il est fragile : envahis."],
          ["Shyvana", "Faible en duel tôt : envahis."],
          ["Ivern", "Il ne se défend pas : prends ses camps."],
          ["Nunu", "Peu de dégâts : duel."],
          ["Amumu", "Il est lent tôt : envahis."]
        ]
      },
      synergy: [
        ["Leona", "Elle engage : tu bondis."],
        ["Nautilus", "Son crochet : tu suis."],
        ["Lulu", "Sa vitesse : bond plus loin."],
        ["Orianna", "Sa balle sur toi."]
      ],
      builds: [
        ["Pour le duel", [3153], "Lame du roi déchu."],
        ["Pour survivre", [3053], "Gage de Sterak."],
        ["Pour les soins", [3065], "Visage spirituel."],
        ["Contre des attaques", [3075], "Cotte épineuse."]
      ],
      teamfight: "Bondis sur un carry blessé ou isolé, mords, hurle quand leur équipe arrive. Reste près de ton tireur s'il est plongé.",
      mistakes: {
        deb: [
          ["Ignorer les traces", "Kills ratés : regarde la carte."],
          ["Bond sans vision", "Piège : vérifie qu'il est seul."],
          ["Retour à la base inutile", "Tu perds du temps : soigne-toi sur les camps."]
        ],
        adv: [
          ["Fin de partie passive", "Tu baisses : force les combats tôt."],
          ["Peur qui les éloigne", "Ils s'échappent : hurle après le bond."],
          ["Z gaspillée sur un camp", "Plus de chasse : garde-la."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont réduire tes soins.", "Échanges plus courts et retour plus tôt."],
          ["Ils vont envahir ta jungle.", "Accepte le duel : tu te soignes en frappant."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "Sandales de Mercure et bond après leurs sorts."],
          ["Ils ont des tanks.", "Lame et Cotte : tiens et protège ton tireur."]
        ]
      },
      compact: {
        deb: {
          early: ["Soin sur les camps", "Suis les traces rouges", "Crabe au niveau 3"],
          mid: ["Bondis sur le blessé", "Prends les dragons"],
          late: ["Chasse le carry", "Hurle au contact"],
          keys: ["Z : suis les traces", "A : morsure de poursuite", "R : bond de gank"]
        },
        adv: {
          early: ["Full clear bleu", "Invade tôt", "Gank sur cible basse"],
          mid: ["R portée Z", "Lame en premier"],
          late: ["Pick et dragons", "Peel au E"],
          keys: ["Traces sous 50 %", "Duel gagné tôt", "Finis avant 25 minutes"]
        }
      }
    }
  }
};
