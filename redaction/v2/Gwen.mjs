export default {
  id: 'Gwen',
  roles: {
    top: {
      identity: {
        deb: "Gwen est une poupée couturière armée de <b>ciseaux</b>. Ses attaques font des dégâts selon la <b>vie de l'ennemi</b> : elle est très forte contre les gros tanks. Sa <b>brume</b> <kbd>Z</kbd> la protège : les ennemis qui sont dehors ne peuvent pas la toucher.",
        adv: "[[Bruiser]] AP anti-tank : «Mille coupures» inflige des dégâts en % de PV max et soigne contre les champions. «Tchac, tchac !» cumule des Fils (via les autos) et inflige des dégâts bruts au centre du cône. «Brume sacrée» rend Gwen inciblable depuis l'extérieur. Sa [[win condition]] : [[scaling]] sur Créateur de failles et Nashor, puis [[split push]] et [[teamfight]] longs contre une [[frontline]] lourde."
      },
      spells: {
        P: {
          deb: ["Tes attaques font des dégâts bonus selon la <b>vie maximale</b> de l'ennemi, et te soignent un peu contre les champions.", "Taper un ennemi fragile en pensant faire beaucoup : tes dégâts bonus sont meilleurs contre les gros."],
          adv: ["«Mille coupures» : dégâts magiques en % PV max (autos, A, R) + soin sur champions. Tes [[trade]] longs contre les tanks et les bruisers sont gagnants.", "Prendre un [[trade]] court contre un assassin : ton passif n'a pas le temps de faire la différence."],
          kw: ["Dégâts selon sa vie", "Fort contre les tanks"]
        },
        A: {
          deb: ["Tu coupes plusieurs fois devant toi. Plus tu as attaqué avant (jusqu'à 4 fois), plus il y a de coups. L'ennemi au <b>centre</b> prend beaucoup plus de dégâts.", "Le lancer sans avoir attaqué avant : attends d'avoir 4 marques pour le gros coup."],
          adv: ["«Tchac, tchac !» : cône, 2 coups de base + 1 par Fil (4 max via les autos), dégâts bruts au centre. Charge 4 autos puis A centré sur la cible.", "A à 0 Fil : dégâts faibles et pas de soin."],
          kw: ["4 attaques puis A", "Centre : plus de dégâts"]
        },
        Z: {
          deb: ["Tu crées une <b>brume</b> autour de toi : les ennemis qui sont <b>dehors</b> ne peuvent pas te toucher (ni attaques ni sorts). Ceux qui entrent dedans peuvent.", "Sortir de ta brume : tu perds sa protection. Reste dedans."],
          adv: ["«Brume sacrée» : Gwen est inciblable depuis l'extérieur (tours comprises), avec résistances bonus ; la brume suit Gwen une fois. Utilise-la contre les tireurs, les tours en [[dive]] et le [[burst]] à distance.", "Brume contre un bruiser au contact : il entre et elle ne protège plus."],
          kw: ["Z : brume protectrice", "Dehors : ne te touche pas"]
        },
        E: {
          deb: ["Tu fais un petit bond, et tes attaques deviennent plus rapides avec plus de portée pendant quelques secondes.", "L'utiliser sans attaquer après : son bonus sert pendant les secondes qui suivent."],
          adv: ["«Élan incisif» : dash court + AS, portée et dégâts à l'impact ; la recharge baisse si la première auto touche. Il sert à coller la cible et charger les Fils pour A.", "E en fuite sans besoin : tu n'as plus de moyen de coller."],
          kw: ["E : bond, tape plus vite", "Charge tes marques"]
        },
        R: {
          deb: ["Tu lances une aiguille qui ralentit et fait des dégâts selon la vie. Tu peux la relancer <b>2 fois</b> : 3 aiguilles en tout, la dernière tire plusieurs aiguilles à la fois.", "Lancer les 3 d'un coup : espace-les en attaquant entre chaque."],
          adv: ["«Piqûre» : 3 lancers (1, 3 puis 5 aiguilles), [[slow]] et passif sur chaque champion touché. Place des autos entre les relances pour charger A.", "R entier lancé de loin : les aiguilles s'espacent et ratent."],
          kw: ["R : 3 lancers d'aiguilles", "Attaque entre chaque"]
        }
      },
      links: {
        deb: "Bond <kbd>E</kbd>, 4 attaques, puis <kbd>A</kbd> avec l'ennemi au centre. Brume <kbd>Z</kbd> si l'ennemi te tape de loin. Ultime <kbd>R</kbd> : trois lancers d'aiguilles, avec des attaques entre.",
        adv: "E (AS) → 4 autos (Fils) → A centré → R → autos → R → R. Z bloque les sources externes ; le passif soigne pendant tout le combat long."
      },
      combos: [
        { n: 'Échange', k: 'E AA AA A', deb: "Bond <kbd>E</kbd>, attaques, puis <kbd>A</kbd> centré.", adv: "E, 4 autos, A au centre." },
        { n: 'Combat long', k: 'R AA A R R', deb: "Ultime, attaques, <kbd>A</kbd>, puis les deux autres lancers.", adv: "R, autos, A, R, R." },
        { n: 'Contre un tireur', k: 'Z E AA', deb: "Brume <kbd>Z</kbd>, puis bond et attaques.", adv: "Z (inciblable depuis l'extérieur), E, autos." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Tu es faible tôt : ne force pas."],
          ["Niveaux 4 à 6", "Échange avec E, attaques et A centré, puis recule."],
          ["Niveau 6", "Ton ultime ralentit et te fait gagner les combats longs."],
          ["Après 14:00", "Pousse une ligne seule ou combats contre leurs tanks."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[trade]] A centré à 4 Fils."],
          ["6 à 14", "Créateur de failles, [[split push]]."],
          ["14 à 25", "[[Split push]] sous Brume aux tours."],
          ["25+", "[[Teamfight]] sur la [[frontline]], Zhonya."]
        ]
      },
      waves: [
        ["Pour farmer", "A centré sur la vague après quelques attaques."],
        ["Contre un top fort tôt", "Laisse la vague près de ta tour."],
        ["Pour [[split push]]", "Brume sous la tour ennemie : elle ne te touche pas."]
      ],
      spikes: {
        strong: "Après Créateur de failles et en fin de partie contre les tanks.",
        weak: "Niveaux 1 à 5 contre les tops à distance.",
        list: [["Niveau 6", "R : combat long"], ["Premier objet", "Soins et dégâts", 4633], ["Deux objets", "Attaques fortes", 3115], ["Trois objets", "Survit au focus", 3157]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tape de loin et te repousse : ta brume l'oblige à entrer, mais son E te sort. Attends son E avant d'engager."],
          ["Quinn", "Elle te [[poke]] de loin et s'envole. Brume contre son [[poke]], et demande un [[gank]]."],
          ["Kayle", "Elle te tape de loin à partir du niveau 6. Prends l'avance tôt avec A centré."],
          ["Teemo", "Son aveuglement annule tes Fils. Brume contre son aveuglement, puis engage."],
          ["Kennen", "Il te [[poke]] et t'étourdit de loin. Garde Z pour son ultime."]
        ],
        easy: [
          ["Sion", "Ses énormes PV nourrissent ton passif en % : prends des [[trade]] longs, il fond plus vite que toi."],
          ["Malphite", "Son armure ne bloque pas tes dégâts magiques en % de PV : il ne gagne aucun échange après ton premier objet."],
          ["Ornn", "Il est très gros et lent : ton A centré et ton passif le déchirent en combat long."],
          ["Chogath", "Ses cumuls de PV sont ta cible favorite : plus il grandit, plus tu lui fais mal."],
          ["Shen", "Il a peu de dégâts : [[split push]] sur sa ligne, il doit choisir entre toi et son ultime."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime te donne des PV et repousse au moment où tu entres sur leur [[frontline]]."],
        ["Orianna", "Sa balle posée sur toi : son ultime part de leur [[frontline]] où tu te bats."],
        ["JarvanIV", "Son arène garde les tanks dans le cône de ton A centré."],
        ["Yuumi", "Ses soins prolongent les combats longs où ton passif fait la différence."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tes [[trade]] longs contre leurs autos durent plus."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ta brume te fait sortir de la zone."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : ton passif soigne plus malgré l'anti-soin."],
        ["Contre des tanks", [3135], "Bâton du vide : perce leur résistance magique, ton passif fait le reste."]
      ],
      teamfight: "Entre sur leur [[frontline]] avec E, 4 attaques, A centré. Brume contre leurs tireurs, R en trois lancers. Zhonya si tu es [[focus]].",
      mistakes: {
        deb: [
          ["<kbd>A</kbd> sans attaquer avant", "Il fait plus de coups après 4 attaques : attends tes 4 marques."],
          ["Sortir de ta brume", "Elle ne te protège que si tu restes dedans."],
          ["Lancer les 3 aiguilles d'un coup", "Attaque entre chaque lancer pour charger ton <kbd>A</kbd>."]
        ],
        adv: [
          ["Brume contre un bruiser au contact", "Il entre dedans et elle ne protège plus : garde-la pour les tireurs et les tours."],
          ["A pas centré", "Les dégâts bruts sont au centre du cône : place la cible au milieu."],
          ["[[Trade]] court contre un assassin", "Ton passif a besoin d'un combat long : refuse l'échange rapide."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont entrer dans ta brume pour te frapper.", "Elle ne protège plus : utilise-la plutôt contre ceux qui tapent de loin."],
          ["Ils vont te taper de loin.", "Brume <kbd>Z</kbd> : tant que tu restes dedans, ils ne te touchent plus."]
        ],
        adv: [
          ["Ils jouent des tanks.", "Bâton du vide, et combats longs sur leur [[frontline]]."],
          ["Ils achètent de l'anti-soin.", "Visage spirituel, et recule entre les échanges."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "Faible au début", "4 attaques puis A"],
          mid: ["Ultime en 3 lancers", "Pousse une ligne seule"],
          late: ["Combats sur leurs tanks", "Brume contre les tireurs"],
          keys: ["Dégâts selon sa vie", "Z : brume", "Centre de A : fort"]
        },
        adv: {
          early: ["Farm patient", "A à 4 Fils", "Trades longs"],
          mid: ["Créateur de failles d'abord", "Split push"],
          late: ["Brume sous la tour", "R sur la frontline"],
          keys: ["E puis autos", "A centré", "Bâton contre tanks"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Gwen tue ses camps avec ses ciseaux et se soigne. Elle est faible au début, mais devient très forte contre les tanks. Sa <b>brume</b> <kbd>Z</kbd> la rend intouchable pour ceux qui restent dehors, même pour la tour.",
        adv: "Jungler AP de [[scaling]] : [[clear]] sain grâce au soin de «Mille coupures» sur les monstres et à «Tchac, tchac !». Peu de [[gank]] tôt (pas de [[CC]] avant le R), mais «Brume sacrée» permet des [[dives|dive]] sans prendre les tirs de la tour. Sa [[win condition]] : [[farm]] jusqu'à Créateur de failles, puis [[skirmish]] longs et [[dive]] sous Brume."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut'],
        deb: "Gwen commence au Blue et fait toute sa jungle. Ses coups au centre de <kbd>A</kbd> tuent vite les gros monstres.",
        adv: "[[Full clear]] Blue → Red, crabe au niveau 4 ; elle a besoin de [[farm]] et n'a pas de [[CC]] avant 6 pour [[gank]]."
      },
      spells: {
        P: {
          deb: ["Tes attaques font des dégâts selon la vie de la cible : les gros monstres prennent beaucoup.", "Croire qu'elle te soigne sur les monstres autant que sur les champions : le soin est surtout contre les champions."],
          adv: ["«Mille coupures» : dégâts % PV max, efficaces sur les grands monstres et les objectifs.", "Ne pas finir les camps avec A centré : ton [[clear]] ralentit."],
          kw: ["Fort sur les gros", "Monstres et tanks"]
        },
        A: {
          deb: ["Coupe en cône. En jungle, attaque 4 fois puis <kbd>A</kbd> avec le gros monstre au centre.", "Le lancer sans viser le gros monstre."],
          adv: ["«Tchac, tchac !» : [[clear]] des camps avec 4 Fils et le gros monstre au centre.", "A à 0 Fil sur un camp : [[clear]] lent."],
          kw: ["4 attaques puis A", "Gros monstre au centre"]
        },
        Z: {
          deb: ["Brume : ceux qui sont dehors ne te touchent pas. En jungle, utilise-la pour plonger sous une tour avec ton allié.", "L'utiliser dans un camp : les monstres sont dedans."],
          adv: ["«Brume sacrée» : [[dive]] sans tirs de tour (la tour est dehors), protection contre le [[poke]] en [[skirmish]].", "Brume en [[clear]] : elle n'est plus prête pour le [[dive]]."],
          kw: ["Z : plonge sous la tour", "La tour ne te touche pas"]
        },
        E: {
          deb: ["Bond et attaques plus rapides. En jungle, il accélère tes camps.", "Le garder trop longtemps : utilise-le sur chaque camp."],
          adv: ["«Élan incisif» : [[clear]] rapide (recharge réduite si l'auto touche) et rapprochement en [[gank]].", "E pour fuir en [[gank]] : tu n'as plus de quoi coller."],
          kw: ["E sur chaque camp", "Rapproche-toi en combat"]
        },
        R: {
          deb: ["Trois lancers d'aiguilles qui ralentissent. C'est ton seul moyen de ralentir l'ennemi pour l'aider sur sa ligne.", "Aider une ligne sans ultime avant le niveau 6 : tu ne ralentis pas l'ennemi."],
          adv: ["«Piqûre» : ton seul [[CC]] ([[slow]]) pour les [[ganks|gank]] à partir du 6.", "R entier au début du [[gank]] : plus de [[slow]] quand il utilise Flash."],
          kw: ["R : seul ralentissement", "Aide les lignes au 6"]
        }
      },
      links: {
        deb: "Dans les camps : <kbd>E</kbd>, 4 attaques, <kbd>A</kbd> centré. Pour aider une ligne, attends le niveau 6 : ultime <kbd>R</kbd> pour ralentir, brume <kbd>Z</kbd> sous la tour.",
        adv: "[[Clear]] : E → 4 autos → A centré. [[Gank]] : R ([[slow]]) → E → autos → A → R → R ; Z pour le [[dive]]."
      },
      combos: [
        { n: 'Camp', k: 'E AA AA A', deb: "Bond, attaques, <kbd>A</kbd> avec le gros monstre au centre.", adv: "E, 4 autos, A centré." },
        { n: 'Gank', k: 'R E AA A R', deb: "Ultime pour ralentir, bond, attaques, <kbd>A</kbd>, relance.", adv: "R, E, autos, A, R." },
        { n: 'Plongée', k: 'Z E AA A', deb: "Brume sous la tour, puis bond et attaques.", adv: "Z (la tour est dehors), E, autos, A." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Blue, puis tous tes camps."],
          ["Niveaux 3 à 5", "Continue tes camps : tu n'as pas de ralentissement."],
          ["Niveau 6", "Ultime : va aider les lignes."],
          ["Après 14:00", "Combats contre leurs tanks, brume contre les tireurs."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], crabe."],
          ["6 à 14", "[[Ganks|Gank]] avec R, [[dive]] sous Brume."],
          ["14 à 25", "Objectifs : passif sur Dragon et Baron."],
          ["25+", "[[Teamfight]] sur la [[frontline]]."]
        ]
      },
      pathing: [
        ["Avant le niveau 6", "[[Farm]] et crabe ; pas de [[gank]] sans [[CC]] allié."],
        ["Après le niveau 6", "[[Dive]] sur les lanes poussées sous leur tour."],
        ["Avant un objectif", "Ton passif accélère le Dragon et le Baron."]
      ],
      spikes: {
        strong: "Après Créateur de failles et en fin de partie.",
        weak: "Niveaux 1 à 5, sans [[CC]].",
        list: [["Niveau 6", "R : gank"], ["Premier objet", "Soins et dégâts", 4633], ["Deux objets", "Attaques fortes", 3115], ["Trois objets", "Survit au focus", 3157]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il [[invade]] tôt et gagne les duels quand tu n'as pas d'objet. [[Track]]-le et laisse-lui le camp plutôt que de combattre."],
          ["Elise", "Son cocon te coupe et elle domine les niveaux 3 à 6 pendant que tu n'as pas de [[CC]]. Évite son côté avant 6."],
          ["XinZhao", "Il te projette en l'air et colle sans que ta brume l'arrête. Combats près de tes alliés."],
          ["Kindred", "Elle vole tes camps et te [[kite]] de loin. Brume contre ses flèches et joue avec tes lignes."],
          ["Nidalee", "Elle te [[poke]] avec ses lances et [[invade]]. Brume quand elle lance, puis E pour coller."]
        ],
        easy: [
          ["Sejuani", "Ses gros PV nourrissent ton passif : après ton premier objet, tu gagnes chaque duel."],
          ["Zac", "Très gros et lent : ton passif en % et ton A centré le déchirent."],
          ["Amumu", "Il est lent et a beaucoup de PV : duel gagné dès ton premier objet."],
          ["Rammus", "Ton passif est magique : sa défense physique et ses épines ne te gênent pas."],
          ["Skarner", "Gros et lent : ton passif et ton A centré, brume contre son ultime."]
        ]
      },
      synergy: [
        ["Leona", "Son immobilisation compense ton manque de [[CC]] avant 6."],
        ["Lulu", "Son ultime te garde en vie pendant tes combats longs."],
        ["Orianna", "Son ultime regroupe les ennemis dans le cône de ton A."],
        ["Nautilus", "Son crochet t'amène la cible : tu as enfin un [[gank]] avant 6."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tes duels contre leurs autos durent plus."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ta brume te fait sortir."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : ton passif soigne plus malgré l'anti-soin."],
        ["Contre des tanks", [3135], "Bâton du vide : perce leur résistance magique."]
      ],
      teamfight: "Entre sur leur [[frontline]] avec E, brume contre leurs tireurs, A centré et R en trois lancers. Zhonya si tu es [[focus]].",
      mistakes: {
        deb: [
          ["Aider une ligne avant le niveau 6", "Tu n'as aucun ralentissement : l'ennemi part en marchant."],
          ["Brume dans un camp", "Les monstres sont dedans avec toi : elle ne sert à rien."],
          ["<kbd>A</kbd> sans 4 attaques avant", "Le camp met plus longtemps à mourir : attends tes 4 marques."]
        ],
        adv: [
          ["R entier au début du [[gank]]", "Garde un lancer pour ralentir après son Flash."],
          ["Duel tôt contre un jungler fort", "Tu perds avant ton premier objet : laisse le camp."],
          ["Brume contre un bruiser", "Il entre dedans : garde-la pour la tour ou les tireurs."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont venir dans ta jungle tôt.", "Reste près de tes alliés et prends l'autre côté."],
          ["Ils vont te taper de loin.", "Brume <kbd>Z</kbd> : ils ne te touchent plus tant que tu restes dedans."]
        ],
        adv: [
          ["Ils [[invade]] avant ton objet.", "[[Track]] leur jungler et demande à ton mid de bouger avec toi."],
          ["Ils jouent des tanks.", "Bâton du vide, et prends les combats longs."]
        ]
      },
      compact: {
        deb: {
          early: ["Blue d'abord", "Tous les camps", "Pas d'aide avant 6"],
          mid: ["Ultime pour aider", "Brume sous la tour"],
          late: ["Combats sur leurs tanks", "Brume contre tireurs"],
          keys: ["4 attaques puis A", "Z : brume", "R : ralentit"]
        },
        adv: {
          early: ["Full clear rapide", "Crabe niveau 4", "Pas de gank sans CC"],
          mid: ["Dive sous Brume", "Créateur de failles d'abord"],
          late: ["Teamfight frontline", "Zhonya si focus"],
          keys: ["R garde un lancer", "Z contre la tour", "Bâton contre tanks"]
        }
      }
    }
  }
};
