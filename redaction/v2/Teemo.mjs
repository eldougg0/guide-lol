export default {
  id: 'Teemo',
  roles: {
    top: {
      identity: {
        deb: "Teemo est un <b>petit tireur empoisonneur</b>. Ses attaques empoisonnent <kbd>E</kbd>, sa fléchette <b>aveugle</b> l'ennemi : il rate ses attaques <kbd>A</kbd>. Il court vite <kbd>Z</kbd>, devient <b>invisible</b> s'il reste immobile ou dans les buissons, et pose des <b>champignons</b> explosifs cachés <kbd>R</kbd>.",
        adv: "Harceleur de ligne : «Fléchette aveuglante» annule les autos du combattant. «Tir toxique» empoisonne à chaque auto. «Guérilla» donne invisibilité et vitesse d'attaque en sortie. «Piège nocif» pose des champignons pour la [[vision]] et le [[slow]]. Sa [[win condition]] : gagner la ligne au harcèlement contre les combattants au contact, puis contrôler la carte avec les champignons."
      },
      spells: {
        P: {
          deb: ["Immobile un instant ou dans un buisson, tu deviens invisible. En sortant, tes attaques sont plus rapides.", "Bouger sans cesse dans le buisson : arrête-toi pour devenir invisible, puis frappe."],
          adv: ["«Guérilla» : invisibilité à l'arrêt ou en buisson, [[AS]] en sortie. Embuscades et [[vision]].", "Rester visible au bord du buisson : avance dedans."],
          kw: ["Immobile : invisible", "Sors pour frapper vite"]
        },
        A: {
          deb: ["Une fléchette qui blesse et <b>aveugle</b> : l'ennemi rate toutes ses attaques. Lance-la quand le combattant veut te frapper.", "La lancer sur un mage : garde-la contre ceux qui attaquent."],
          adv: ["«Fléchette aveuglante» : [[CC]] anti-auto. Annule l'[[all-in]] d'un combattant.", "A en ouverture : garde-la pour quand il engage."],
          kw: ["A : aveugle l'ennemi", "Quand il attaque"]
        },
        Z: {
          deb: ["Tu cours plus vite tant qu'on ne te frappe pas. Active-la pour un sprint.", "Garder le sprint en fuite : active-le dès qu'il fonce."],
          adv: ["«Vélocité» : [[MS]] passive hors coups, sprint actif. Ton [[kite]] et ta fuite.", "Échanger sans bouger : [[kite]] avec la vitesse."],
          kw: ["Z : sprint rapide", "Recule en tirant"]
        },
        E: {
          deb: ["Toutes tes attaques empoisonnent : dégâts au coup puis sur quelques secondes. Attaque l'ennemi dès qu'il prend un sbire.", "Attaquer seulement les sbires : touche l'adversaire à chaque occasion."],
          adv: ["«Tir toxique» : poison à chaque auto, cumule la durée. Ton [[poke]] de base.", "Poison non rafraîchi : une auto toutes les quelques secondes."],
          kw: ["E : attaques empoisonnées", "Touche-le souvent"]
        }
        ,
        R: {
          deb: ["Tu poses un champignon caché. S'il est touché, il explose, empoisonne et ralentit. Pose-les dans les buissons et sur les chemins.", "Les poser au hasard : mets-les là où le jungler passe."],
          adv: ["«Piège nocif» : piège invisible, [[slow]] + poison de zone. [[Vision]] et contrôle de zone.", "Champignons tous au même endroit : couvre les entrées de ta ligne."],
          kw: ["R : champignons cachés", "Sur leurs chemins"]
        }
      },
      links: {
        deb: "Attaque l'ennemi dès qu'il prend un sbire. S'il fonce sur toi, <kbd>A</kbd> pour l'aveugler, puis <kbd>Z</kbd> et recule en tirant.",
        adv: "Autos (poison) → A sur l'[[all-in]] → Z [[kite]]. R sur les chemins du jungler."
      },
      combos: [
        { n: 'Harcèlement', k: 'AA', deb: "Attaque quand il farme.", adv: "Auto poison sur chaque last hit ennemi." },
        { n: 'Défense', k: 'A Z', deb: "Aveugle, sprint.", adv: "A → Z → [[kite]]." },
        { n: 'Contrôle', k: 'R', deb: "Champignons sur les chemins.", adv: "R sur la rivière et les buissons." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Attaque-le chaque fois qu'il prend un sbire."],
          ["Niveaux 4 à 6", "Aveugle-le quand il fonce."],
          ["Niveau 6", "Champignons sur les chemins du jungler."],
          ["Après 14:00", "Pousse sur le côté, champignons autour de toi."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et domination de ligne."],
          ["6 à 14", "Champignons et [[split push]]."],
          ["14 à 25", "Contrôle de zone avant les [[objectif]]s."],
          ["25+", "Champignons et [[kite]] en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour harceler", "Attaque-le quand il prend un sbire."],
        ["Pour pousser", "Pousse et pose des champignons derrière toi."],
        ["Contre un adversaire plus fort", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6 contre les combattants, puis deux objets.",
        weak: "Contre les tanks et les adversaires à distance.",
        list: [["Niveau 6", "Champignons"], ["Premier objet", "Attaques magiques", 3115], ["Deux objets", "Brûlure", 6653], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Malphite", "Il ignore ton aveuglement avec ses sorts. Farm à ta tour et évite son ultime."],
          ["Jayce", "Il te harcèle de plus loin. Reste derrière tes sbires."],
          ["Quinn", "Elle a la portée et la vitesse. Farm prudemment."],
          ["Kennen", "Ses sorts t'étourdissent de loin. Garde Z pour fuir."],
          ["Pantheon", "Il t'étourdit avant ton aveuglement. Reste loin."]
        ],
        easy: [
          ["Darius", "Il vit de ses attaques : aveugle-le et recule."],
          ["Jax", "Ses attaques sont aveuglées : fléchette sur son saut."],
          ["Tryndamere", "Il rate tout aveuglé : fléchette sur son engagement."],
          ["Nasus", "Il est lent : harcèle-le à chaque sbire."],
          ["Riven", "Elle échange court : aveugle-la sur son combo."]
        ]
      },
      synergy: [
        ["Ivern", "Son bouclier te garde en vie au harcèlement."],
        ["Lulu", "Sa vitesse te rend insaisissable."],
        ["Zilean", "Sa vitesse et ta fuite."],
        ["Rammus", "Il provoque : tu empoisonnes."]
      ],
      builds: [
        ["Pour les attaques", [3115], "Dent de Nashor : attaques magiques et vitesse d'attaque."],
        ["Contre des tanks", [6653, 3135], "Liandry et Bâton du vide."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie."],
        ["Pour les champignons", [3089], "Coiffe de Rabadon : champignons énormes."]
      ],
      teamfight: "Pose des champignons sur le chemin de leur engage. Reste loin et tire avec le poison. Aveugle le combattant qui plonge sur ton carry.",
      mistakes: {
        deb: [
          ["Fléchette sur un mage", "Il n'attaque pas : garde-la contre un combattant."],
          ["Champignons au hasard", "Inutiles : mets-les sur les chemins."],
          ["Bouger dans le buisson", "Tu restes visible : arrête-toi."]
        ],
        adv: [
          ["A en ouverture", "Il attend la fin : garde-la pour son engage."],
          ["Combat de face", "Tu es fragile : [[kite]] avec Z."],
          ["Champignons sur un seul point", "Ils passent ailleurs : couvre toutes les entrées."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Aveugle le premier qui frappe, puis sprinte."],
          ["Ils vont te harceler de loin.", "Tu perds le harcèlement : farm à ta tour."]
        ],
        adv: [
          ["Ils ont des tanks.", "Liandry et une auto toutes les quelques secondes."],
          ["Ils ont des balises de contrôle.", "Ils les trouvent : déplace tes champignons."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle quand il farme", "Aveugle quand il fonce", "Recule en tirant"],
          mid: ["Champignons sur les chemins", "Pousse sur le côté"],
          late: ["Reste loin", "Aveugle le plongeur"],
          keys: ["A : aveugle l'ennemi", "E : attaques empoisonnées", "R : champignons cachés"]
        },
        adv: {
          early: ["Poke au poison", "A sur l'all-in", "Kite au Z"],
          mid: ["Split push", "Nashor en premier"],
          late: ["Contrôle de zone", "Champignons d'objectif"],
          keys: ["Invisible en buisson", "AS en sortie", "Entrées couvertes"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Teemo en jungle tend des <b>pièges</b>. Il clear avec ses attaques empoisonnées <kbd>E</kbd>, pose des champignons <kbd>R</kbd> dans la jungle ennemie et aux entrées des lignes, et surprend les ennemis en sortant invisible d'un buisson. Sa fléchette <kbd>A</kbd> aveugle les junglers qui attaquent.",
        adv: "Jungle de [[vision]] et de [[counter-jungle]] : les champignons contrôlent la rivière et les camps adverses. [[Clear]] correct grâce au poison de zone de Nashor puis Liandry. «Fléchette aveuglante» gagne les duels contre les junglers à autos. Sa [[win condition]] : contrôler la carte, [[gank]] depuis les buissons après le niveau 6."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut', 'gank:mid', 'drag'],
        deb: "Fais tous tes camps, prends le crabe, puis aide le milieu en sortant d'un buisson. Tu es plus fort après le niveau 6 avec les champignons.",
        adv: "Full [[clear]], [[crabe]], puis champignons sur la rivière dès le niveau 6. [[Gank]] depuis les buissons, [[counter-jungle]] sur les camps piégés."
      },
      spells: {
        P: {
          deb: ["Dans un buisson, tu deviens invisible. Attends près d'une ligne pour surprendre un ennemi qui passe.", "Attendre au milieu de la rivière : cache-toi dans un buisson."],
          adv: ["«Guérilla» : embuscades depuis les buissons, [[AS]] en sortie. Ton [[gank]] principal.", "Gank à découvert : passe de buisson en buisson."],
          kw: ["Embuscade en buisson", "Sors pour frapper"]
        },
        A: {
          deb: ["La fléchette aveugle : contre un jungler qui attaque, il rate tout. Utilise-la en duel.", "La gaspiller sur un camp : garde-la contre leur jungler."],
          adv: ["«Fléchette aveuglante» : gagne les duels contre les junglers à autos.", "A sur un monstre pendant un [[invade]] : garde-la pour le duel."],
          kw: ["A : aveugle le jungler", "Gagne le duel"]
        },
        Z: {
          deb: ["Tu cours vite entre les camps. Le sprint sert aussi à arriver en gank.", "Gank sans sprint : active-le à l'approche."],
          adv: ["«Vélocité» : [[MS]] pour le [[tempo]] de [[clear]] et les [[gank]].", "Z gardé pour fuir pendant un gank : sers-t'en pour arriver."],
          kw: ["Z : vitesse entre camps", "Sprint en gank"]
        }
        ,
        E: {
          deb: ["Tes attaques empoisonnent : les camps meurent plus vite. Sur un ennemi, le poison le fait fuir.", "Rester sur un seul monstre : le poison continue, change de cible."],
          adv: ["«Tir toxique» : poison constant, alterne les cibles en [[clear]].", "Taper la même cible pendant que le poison agit : répartis tes autos."],
          kw: ["E : poison sur les camps", "Change de cible"]
        },
        R: {
          deb: ["Pose des champignons dans la jungle ennemie, à la rivière et aux entrées des lignes. Ils révèlent et ralentissent.", "Les poser seulement dans ta jungle : pose-les aussi chez eux."],
          adv: ["«Piège nocif» : [[vision]], [[counter-jungle]] et contrôle des [[objectif]]s.", "Champignons hors des chemins : vise les passages obligés."],
          kw: ["R : pièges dans leur jungle", "Passages obligés"]
        }
      },
      links: {
        deb: "Cache-toi dans un buisson près d'une ligne. Quand l'ennemi passe, sors, <kbd>A</kbd> et attaque. <kbd>Z</kbd> pour le suivre.",
        adv: "Embuscade → A → autos → Z. Champignons sur leur chemin de fuite."
      },
      combos: [
        { n: 'Embuscade', k: 'A AA Z', deb: "Fléchette, coups, sprint.", adv: "Sortie invisible → A → autos → Z." },
        { n: 'Duel', k: 'A AA', deb: "Aveugle, coups.", adv: "A sur le jungler → autos." },
        { n: 'Piège', k: 'R', deb: "Champignons dans leur jungle.", adv: "R sur leurs camps et la rivière." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tous tes camps."],
          ["Niveaux 4 à 6", "Prends le crabe et aide le milieu."],
          ["Niveau 6", "Champignons dans la rivière et leur jungle."],
          ["Après 14:00", "Champignons autour des objectifs."]
        ],
        adv: [
          ["0 à 6", "Full [[clear]], [[crabe]]."],
          ["6 à 14", "[[Vision]] et [[counter-jungle]] au R."],
          ["14 à 25", "Champignons au [[drake]] et Nashor."],
          ["25+", "Contrôle de zone avant les [[objectif]]s."]
        ]
      },
      pathing: [
        ["Si leur jungler attaque", "Aveugle-le et gagne le duel."],
        ["Avant un dragon", "Champignons sur toutes les entrées."],
        ["Si tu es en retard", "Pièges et vision plutôt que gank."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Niveaux 1 à 5 contre les envahisseurs.",
        list: [["Niveau 6", "Champignons"], ["Premier objet", "Clear rapide", 3115], ["Deux objets", "Brûlure", 6653], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il t'envahit tôt. Clear côté opposé jusqu'au niveau 6."],
          ["Graves", "Il te bat en duel. Évite-le et pose des champignons."],
          ["Rammus", "Son armure et sa provocation te battent. Évite le duel."],
          ["XinZhao", "Il colle et ignore ta fuite. Aveugle-le et recule."],
          ["Warwick", "Il te suit quand tu es blessé. Rentre à la base."]
        ],
        easy: [
          ["MasterYi", "Il vit de ses attaques : aveugle-le."],
          ["Shyvana", "Elle clear lentement tôt : pièges sur ses camps."],
          ["Belveth", "Elle vit de ses attaques : aveugle-la."],
          ["Ivern", "Il ne se bat pas : envahis-le."],
          ["Karthus", "Il est fragile : embuscade dans sa jungle."]
        ]
      },
      synergy: [
        ["Leona", "Elle étourdit : tu sors du buisson."],
        ["Ahri", "Son charme ramène dans ton buisson."],
        ["Lux", "Sa racine tient : poison et coups."],
        ["Morgana", "Sa racine longue : embuscade."]
      ],
      builds: [
        ["Pour le clear", [3115], "Dent de Nashor : attaques magiques."],
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie."],
        ["Pour la fin de partie", [3089, 3135], "Rabadon et Bâton du vide."]
      ],
      teamfight: "Pose tes champignons sur leur chemin avant le combat. Reste derrière et tire avec le poison. Aveugle celui qui attaque ton carry.",
      mistakes: {
        deb: [
          ["Champignons dans ta jungle seulement", "Tu ne vois rien chez eux : pose-les aussi là-bas."],
          ["Gank à découvert", "Ils te voient : passe par les buissons."],
          ["Duel contre un tank", "Tu perds : évite-le."]
        ],
        adv: [
          ["A sur un camp", "Plus de défense : garde-la."],
          ["Ignorer les objectifs", "Tu perds la vision : pose des champignons autour."],
          ["Taper une seule cible en clear", "Le poison agit déjà : répartis."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Piège tes camps : ils marcheront dessus."],
          ["Ils vont poser des balises.", "Ils les trouvent : déplace tes champignons."]
        ],
        adv: [
          ["Ils ont un jungler de duel.", "Il gagne au contact : aveugle-le et recule."],
          ["Ils ont des balises de contrôle.", "Ils nettoient tes pièges : change d'endroits."]
        ]
      },
      compact: {
        deb: {
          early: ["Tous tes camps", "Crabe ensuite", "Embuscade en buisson"],
          mid: ["Champignons dans leur jungle", "Aide le milieu"],
          late: ["Champignons aux objectifs", "Reste derrière"],
          keys: ["R : pièges dans leur jungle", "A : aveugle le jungler", "Z : vitesse entre camps"]
        },
        adv: {
          early: ["Full clear", "Évite les invasions", "Crabe sécurisé"],
          mid: ["Counter-jungle au R", "Nashor en premier"],
          late: ["Champignons au drake", "Vision de zone"],
          keys: ["Embuscades en buisson", "A gagne les duels", "Passages obligés"]
        }
      }
    },
    support: {
      identity: {
        deb: "Teemo support <b>harcèle</b> le tireur ennemi avec ses attaques empoisonnées <kbd>E</kbd> et l'<b>aveugle</b> quand il veut frapper <kbd>A</kbd>. Ses <b>champignons</b> <kbd>R</kbd> protègent ta ligne et donnent de la vision. Il se cache dans les buissons de la ligne.",
        adv: "Support de [[poke]] et de [[vision]] : «Fléchette aveuglante» annule l'[[ADC]] ennemi pendant un [[all-in]]. Les champignons couvrent les buissons et la rivière contre les [[gank]]. Faible contre les supports d'[[engage]]. Sa [[win condition]] : gagner la ligne au harcèlement et contrôler la vision avec les champignons."
      },
      spells: {
        P: {
          deb: ["Dans le buisson de la ligne, tu deviens invisible. Leur tireur ne sait pas où tu es.", "Sortir du buisson sans raison : reste caché et frappe quand il farme."],
          adv: ["«Guérilla» : contrôle des buissons de ligne, [[AS]] en sortie pour le [[poke]].", "Buisson sans [[vision]] alliée : vérifie qu'il n'y a pas leur support."],
          kw: ["Caché dans le buisson", "Frappe quand il farme"]
        },
        A: {
          deb: ["Aveugle leur tireur quand il attaque : il ne fait plus de dégâts pendant quelques secondes.", "L'utiliser sur leur support : vise le tireur."],
          adv: ["«Fléchette aveuglante» : annule l'[[ADC]] pendant l'[[all-in]].", "A en [[poke]] : garde-la pour leur engage."],
          kw: ["A : aveugle leur tireur", "Pendant leur attaque"]
        },
        Z: {
          deb: ["Tu cours vite, et plus encore avec le sprint. Fuis leur support quand il engage.", "Le gaspiller en harcèlement : garde-le contre leur engage."],
          adv: ["«Vélocité» : [[MS]], fuite contre l'[[engage]] et [[roam]].", "Z en [[poke]] : garde-le pour leur crochet."],
          kw: ["Z : fuis leur engage", "Garde le sprint"]
        },
        E: {
          deb: ["Tes attaques empoisonnent. Frappe leur tireur quand il prend un sbire.", "Attaquer les sbires : laisse l'or à ton tireur."],
          adv: ["«Tir toxique» : [[poke]] par autos, sans voler l'or.", "Autos sur la vague : vise le champion."],
          kw: ["E : poison sur leur tireur", "Pas sur les sbires"]
        },
        R: {
          deb: ["Pose des champignons dans les buissons et la rivière. Ils protègent ton tireur des surprises.", "Les poser devant toi au hasard : couvre les entrées du jungler."],
          adv: ["«Piège nocif» : [[vision]] gratuite, anti-[[gank]] et contrôle du [[drake]].", "Champignons tous en ligne : couvre aussi la rivière."],
          kw: ["R : champignons de vision", "Contre leur jungler"]
        }
      },
      links: {
        deb: "Cache-toi dans le buisson. Quand leur tireur prend un sbire, sors et attaque. S'il riposte, <kbd>A</kbd>.",
        adv: "Autos poison → A sur leur [[all-in]] → Z. R sur la rivière."
      },
      combos: [
        { n: 'Harcèlement', k: 'AA AA', deb: "Coups empoisonnés.", adv: "Sortie de buisson → autos." },
        { n: 'Défense', k: 'A Z', deb: "Aveugle, sprint.", adv: "A sur l'ADC → Z." },
        { n: 'Vision', k: 'R', deb: "Champignons à la rivière.", adv: "R anti-gank." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur depuis le buisson."],
          ["Niveaux 4 à 6", "Aveugle leur tireur s'il riposte."],
          ["Niveau 6", "Champignons dans la rivière."],
          ["Après 14:00", "Champignons autour du dragon."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et contrôle des buissons."],
          ["6 à 14", "[[Vision]] au R, [[drake]]."],
          ["14 à 25", "Contrôle de zone et [[peel]] A."],
          ["25+", "Champignons sur leur [[engage]]."]
        ]
      },
      waves: [
        ["Pour harceler", "Attaque leur tireur quand il farme."],
        ["Contre un support d'engage", "Reste derrière tes sbires."],
        ["Avant un retour", "Laisse des champignons dans les buissons."]
      ],
      spikes: {
        strong: "Niveaux 1 à 3 et niveau 6.",
        weak: "Contre les supports d'engage.",
        list: [["Niveau 6", "Champignons"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Attaques magiques", 3115], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Leona", "Elle t'engage. Reste derrière tes sbires et Z pour fuir."],
          ["Nautilus", "Son crochet te tue. Derrière les sbires."],
          ["Blitzcrank", "Son grappin te tue. Derrière les sbires."],
          ["Alistar", "Il plonge sur toi. Champignons devant toi."],
          ["Rakan", "Il entre vite. Garde Z pour fuir."]
        ],
        easy: [
          ["Sona", "Elle est fragile : harcèle-la."],
          ["Yuumi", "Elle est accrochée : harcèle son tireur."],
          ["Soraka", "Elle doit avancer : harcèle-la."],
          ["Milio", "Il a peu de dégâts : harcèle."],
          ["Taric", "Il doit se coller : aveugle et recule."]
        ]
      },
      synergy: [
        ["Caitlyn", "Ses pièges et tes champignons : zone interdite."],
        ["Jhin", "Ses pièges et les tiens : contrôle de ligne."],
        ["Ashe", "Elle ralentit : tes champignons finissent."],
        ["Varus", "Son poke et ton poison : ligne gagnée."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure."],
        ["Pour le harcèlement", [3115], "Dent de Nashor : attaques magiques."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie."],
        ["Contre une équipe qui soigne", [3165], "Morellonomicon : anti-soin."]
      ],
      teamfight: "Pose des champignons sur leur chemin. Reste derrière ton tireur et aveugle leur tireur ou leur plongeur.",
      mistakes: {
        deb: [
          ["Prendre les sbires", "Ton tireur en a besoin : laisse-les."],
          ["Sortir du buisson sans raison", "Il te voit : frappe quand il farme."],
          ["Avancer contre un engage", "Tu meurs : reste derrière tes sbires."]
        ],
        adv: [
          ["A en poke", "Plus de défense : garde-la."],
          ["Champignons au hasard", "Couvre les entrées du jungler."],
          ["Z gaspillé", "C'est ta seule fuite : garde-le contre leur crochet."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'engager.", "Derrière tes sbires, Z prêt."],
          ["Ils vont poser des balises.", "Ils les trouvent : déplace tes champignons."]
        ],
        adv: [
          ["Ils ont un support d'[[engage]].", "Reste loin de leur portée et achète Zhonya."],
          ["Ils ont beaucoup de soins.", "Morellonomicon pour couper leurs soins."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle depuis le buisson", "Laisse les sbires", "Aveugle s'il riposte"],
          mid: ["Champignons à la rivière", "Contrôle des buissons"],
          late: ["Champignons au dragon", "Reste derrière"],
          keys: ["A : aveugle leur tireur", "E : poison sur leur tireur", "R : champignons de vision"]
        },
        adv: {
          early: ["Poke en buisson", "A sur l'all-in", "Z contre le crochet"],
          mid: ["Vision au R", "Liandry en premier"],
          late: ["Zone de champignons", "Peel au A"],
          keys: ["Pas d'or volé", "Anti-gank au R", "Buissons de ligne"]
        }
      }
    }
  }
};
