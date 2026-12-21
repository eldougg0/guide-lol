export default {
  id: 'Fizz',
  roles: {
    mid: {
      identity: {
        deb: "Fizz est un petit poisson farceur armé d'un trident. C'est un <b>assassin</b> : il fonce sur l'ennemi avec <kbd>A</kbd>, et il saute sur son trident avec <kbd>E</kbd> pour devenir <b>intouchable</b> un instant. Son ultime <kbd>R</kbd> lance un poisson qui fait sortir un <b>requin</b> sous l'ennemi.",
        adv: "Assassin AP au contact : «Combattant agile» réduit les dégâts des autos et lui permet de traverser les unités. «Joueur/Filou» le rend non ciblable (esquive n'importe quel sort ciblé ou [[skillshot]]), «Pêche au gros» grossit avec la distance parcourue par le poisson (plus il va loin, plus le requin est gros). Sa [[win condition]] : niveau 6, R de loin sur un carry, puis combo complet et E pour sortir."
      },
      spells: {
        P: {
          deb: ["Tu peux <b>traverser</b> les sbires et les champions, et tu prends un peu moins de dégâts de chaque coup.", "Croire que tu es solide : la réduction est faible contre les gros sorts."],
          adv: ["«Combattant agile» : passage à travers les unités + réduction fixe des dégâts (forte contre les autos des sbires et des tireurs tôt). Elle rend tes [[trade]] contre les tireurs du mid plus faciles.", "Compter sur la réduction contre un [[burst]] de mage : elle ne change presque rien."],
          kw: ["Traverse les unités", "Un peu moins de dégâts"]
        },
        A: {
          deb: ["Tu <b>fonces</b> à travers un ennemi et tu le frappes. Utilise-le pour arriver sur lui, ou pour traverser un sbire et t'éloigner.", "L'utiliser sur l'ennemi quand son sort de contrôle est prêt : il t'arrête à l'arrivée."],
          adv: ["«Frappe de l'oursin» : dash ciblé à travers la cible, applique les effets d'attaque (Trident marin). Il sert aussi de déplacement sur un sbire pour te repositionner.", "A sur le champion en premier : tu n'as plus de dash si le combat tourne mal (E reste)."],
          kw: ["A : fonce à travers", "Traverse aussi les sbires"]
        },
        Z: {
          deb: ["Tes attaques font <b>saigner</b> l'ennemi. Active-le pour que ta prochaine attaque fasse plus de dégâts.", "L'activer loin de l'ennemi : active-le juste avant de taper."],
          adv: ["«Trident marin» : saignement passif, auto renforcée active (recharge réduite si elle tue une unité). Active-le avant A pour que la Frappe de l'oursin l'applique.", "Z sans suite d'auto : le bonus se perd."],
          kw: ["Z : auto renforcée", "Avant A"]
        },
        E: {
          deb: ["Tu sautes sur ton trident : tu es <b>intouchable</b> pendant le saut. Ensuite tu retombes en frappant, ou tu sautes une deuxième fois plus loin.", "L'utiliser pour attaquer quand l'ennemi a un gros sort prêt : garde-le pour éviter ce sort."],
          adv: ["«Joueur/Filou» : non ciblable pendant le saut, puis atterrissage ([[slow]] de zone) ou second saut (fuite). Esquive le sort clé de l'adversaire (immobilisation, ultime) avec E.", "E pour les dégâts en début de combo : tu n'as plus d'esquive pour son [[CC]]."],
          kw: ["E : intouchable", "Garde-le pour son sort"]
        },
        R: {
          deb: ["Tu lances un poisson : s'il touche un champion, il s'accroche, puis un <b>requin</b> sort du sol et le projette. Plus le poisson va loin, plus le requin est gros.", "Le lancer de tout près : le requin est petit. Lance-le de plus loin."],
          adv: ["«Pêche au gros» : [[skillshot]], [[slow]], puis requin ([[knock-up]] + dégâts de zone) ; taille selon la distance. R de loin d'abord, puis combo pendant que le requin arrive.", "R à bout portant : petit requin, et les sbires peuvent bloquer le poisson."],
          kw: ["R : requin sous lui", "De loin : plus gros"]
        }
      },
      links: {
        deb: "Ultime <kbd>R</kbd> de loin, puis <kbd>Z</kbd> et fonce avec <kbd>A</kbd>. Le requin sort. Saute avec <kbd>E</kbd> pour éviter son sort et retombe sur lui.",
        adv: "R (de loin) → Z → A (applique Z) → auto → E (esquive du [[CC]] adverse, atterrissage pour le [[slow]]). Sans R : Z → A → E en sortie."
      },
      combos: [
        { n: 'Échange court', k: 'Z A AA E', deb: "<kbd>Z</kbd>, fonce avec <kbd>A</kbd>, attaque, puis saut <kbd>E</kbd> pour partir.", adv: "Z, A, auto, E double saut pour sortir." },
        { n: 'Burst', k: 'R Z A AA E', deb: "Ultime <kbd>R</kbd> de loin, puis <kbd>Z</kbd>, <kbd>A</kbd>, attaque, <kbd>E</kbd>.", adv: "R de loin, Z, A pendant le requin, auto, E." },
        { n: 'Esquive', k: 'E', deb: "Son gros sort arrive : saut <kbd>E</kbd>.", adv: "E pour esquiver le sort clé, atterrissage sur lui." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec tes attaques. Fonce sur l'ennemi seulement s'il a lancé ses sorts."],
          ["Niveaux 4 à 6", "Échange court : Z, A, attaque, puis saut pour partir."],
          ["Niveau 6", "Ton ultime : requin de loin, puis combo. L'ennemi meurt souvent."],
          ["Après 14:00", "Attaque le tireur ou le mage ennemi quand il est loin de son équipe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[trade]] courts quand l'ennemi a lancé son sort."],
          ["6 à 14", "[[Roam]] après un [[crash]], R sur les lignes voisines."],
          ["14 à 25", "[[Flank]] la [[backline]], E sur leur [[CC]]."],
          ["25+", "[[Pick]] des carries isolés, Zhonya en sortie."]
        ]
      },
      waves: [
        ["Pour farmer", "Autos et Z : il tue vite les sbires bas."],
        ["Avant un [[roam]]", "Pousse avec Z et autos, puis va à la rivière."],
        ["Contre un mage", "Laisse la vague près de ta tour : il doit s'approcher."]
      ],
      spikes: {
        strong: "Niveau 6 et après Fléau de liche.",
        weak: "Niveaux 1 à 5 contre les mages longue portée.",
        list: [["Niveau 6", "R : requin"], ["Premier objet", "Gros burst", 3100], ["Deux objets", "Finit les cibles", 4645], ["Trois objets", "Survit au focus", 3157]]
      },
      matchups: {
        hard: [
          ["Malzahar", "Son ultime ne peut pas être esquivé une fois lancé et son bouclier absorbe ton [[burst]]. Saute avec E au moment où il lance son ultime, et casse son bouclier avant d'engager."],
          ["Lissandra", "Son immobilisation et son ultime te bloquent à l'arrivée. Esquive son A avec E, et engage seulement après son ultime."],
          ["Galio", "Ses résistances magiques et sa provocation te coupent en plein combo. Garde E pour sa charge et [[roam]] plutôt que de forcer."],
          ["Kassadin", "Il réduit tes dégâts magiques et te rattrape en fin de partie. Prends l'avance tôt avec des [[trade]] courts."],
          ["Cassiopeia", "Son Z t'empêche de foncer et son ultime te pétrifie. Entre en lui tournant le dos (après son R) ou quand Z est en recharge."]
        ],
        easy: [
          ["Lux", "Fragile et sans fuite : esquive son immobilisation avec E, puis combo complet."],
          ["Xerath", "Il ne peut pas fuir : R de loin, A, E, il meurt."],
          ["Velkoz", "Lent à lancer et sans fuite : A à travers ses sbires, puis combo."],
          ["Ziggs", "Fragile : attends son Z de fuite, puis R et combo."],
          ["Orianna", "Elle est fragile si sa balle est loin : E pour esquiver son ultime, A sur elle."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène garde la cible sous ton requin."],
        ["Nautilus", "Son crochet immobilise : ton poisson touche à coup sûr."],
        ["Amumu", "Son étourdissement de zone : R et combo sans risque."],
        ["Galio", "Son ultime le fait arriver quand tu plonges sur la [[backline]]."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : après ton combo, tu survis à leur riposte."],
        ["Contre des tanks", [3135], "Bâton du vide : ta pénétration magique perce leur résistance."],
        ["Pour plus de [[burst]]", [3089], "Coiffe de Rabadon : le requin et la Frappe de l'oursin font beaucoup plus mal."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : ton E n'esquive qu'un seul sort."]
      ],
      teamfight: "Reste sur le côté. R de loin sur le carry, puis Z et A. Garde E pour esquiver leur [[CC]] principal. Zhonya pour survivre à la riposte.",
      mistakes: {
        deb: [
          ["Saut pour attaquer", "Ton saut est ta seule protection contre son gros sort : garde-le."],
          ["Ultime de trop près", "Le requin est petit : lance le poisson de plus loin."],
          ["Foncer quand il a son contrôle", "Il t'arrête à l'arrivée : attends qu'il l'ait lancé."]
        ],
        adv: [
          ["E en ouverture", "Tu n'as plus d'esquive pour le [[CC]] adverse."],
          ["R à travers les sbires", "Le poisson s'accroche au premier champion seulement, mais les sbires gênent ta visée : vise une ligne libre."],
          ["Combat sans R avant 6", "Ton [[burst]] ne tue pas : [[farm]] jusqu'au niveau 6."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont garder leur contrôle pour ton arrivée.", "Fais-le lancer avant de foncer, ou saute pour l'esquiver."],
          ["Ils vont rester groupés.", "Attaque l'ennemi qui s'éloigne du groupe."]
        ],
        adv: [
          ["Ils jouent beaucoup de [[CC]] ponctuel.", "Mercure, et E sur le [[CC]] qui peut te tuer."],
          ["Ils te [[focus]] après ton combo.", "Zhonya, ou double saut E pour sortir."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "Échange court puis saute", "Fonce après son sort"],
          mid: ["Requin de loin", "Aide les autres lignes"],
          late: ["Attaque l'ennemi isolé", "Saut contre son contrôle"],
          keys: ["A : fonce", "E : intouchable", "R : de loin, plus gros"]
        },
        adv: {
          early: ["Trades courts", "Farm jusqu'au 6", "Crash puis roam"],
          mid: ["Fléau de liche d'abord", "R sur la backline"],
          late: ["Flank par le côté", "Zhonya en sortie"],
          keys: ["Z puis A", "E sur leur CC", "Mercure contre CC"]
        }
      }
    }
  }
};
