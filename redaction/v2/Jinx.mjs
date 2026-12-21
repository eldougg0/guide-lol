export default {
  id: 'Jinx',
  roles: {
    adc: {
      identity: {
        deb: "Jinx est une tireuse à deux armes : une <b>mitrailleuse</b> qui tire de plus en plus vite, et un <b>lance-roquettes</b> qui tire plus loin et touche plusieurs ennemis. Elle est fragile et lente au début, mais devient énorme avec ses objets. Dès qu'elle participe à un kill, elle court et tire beaucoup plus vite : un premier kill en combat peut lui faire gagner tout le combat.",
        adv: "[[Hypercarry]] sans mobilité : «Enthousiasme !» se déclenche sur chaque participation à un [[kill]], un monstre épique ou un bâtiment, et la transforme en machine à [[reset]] dans les [[teamfight]]. Sa [[win condition]] : survivre jusqu'à 2-3 objets, puis tirer depuis la [[backline]] protégée par le [[peel]] de son équipe. Elle subit les [[lane bully]] et le [[dive]]."
      },
      spells: {
        P: {
          deb: ["Rien à faire : quand tu participes à la mort d'un ennemi, d'un gros monstre ou d'une tour, tu cours et tu tires beaucoup plus vite pendant un moment. Profites-en pour viser l'ennemi suivant.", "Fuir alors que ton bonus est actif : c'est le moment où tu es la plus forte. Si un ennemi meurt près de toi, avance et continue à tirer."],
          adv: ["«Enthousiasme !» : énorme bonus de vitesse de déplacement et d'attaque sur [[kill]], assistance, monstre épique ou tour. Un [[reset]] dans un [[teamfight]] = [[kite]] parfait sur la cible suivante ; même une tour qui tombe le déclenche pour finir un [[siege]].", "Rester en retrait après le premier [[kill]] : le bonus dure peu, il faut le convertir immédiatement en dégâts sur la cible la plus proche sans risque."],
          kw: ["Kill = cours et tire", "Reset : enchaîne la cible suivante"]
        },
        A: {
          deb: ["Tu changes d'arme. La <b>mitrailleuse</b> tire de plus en plus vite : pour un ennemi seul et proche. Les <b>roquettes</b> tirent plus loin et touchent un groupe, mais coûtent de la mana : pour les sbires en paquet et les ennemis un peu loin.", "Rester sur les roquettes tout le temps : tu vides ta mana et tu tires lentement. Reviens sur la mitrailleuse dès que l'ennemi est à portée."],
          adv: ["«Flip flap !» : «Bang-Bang» (vitesse d'attaque qui monte) pour le DPS mono-cible, «Poiscaille» (zone, portée, coût en mana) pour la [[poke]] sur [[last hit]], le [[waveclear]] et la cible hors de portée. Change d'arme à chaque situation, pas à chaque combat.", "Poiscaille sur une cible seule à portée de mitrailleuse : moins de dégâts et de la mana perdue. En ligne, roquettes seulement pour toucher le champion derrière un sbire ou pour tuer 3 sbires d'un coup."],
          kw: ["Mitrailleuse proche, roquettes loin", "Poiscaille : zone, portée, mana"]
        },
        Z: {
          deb: ["Tu tires un rayon long qui blesse, <b>ralentit</b> et montre le premier ennemi touché. Utile pour finir un ennemi qui fuit, ou pour vérifier un buisson.", "Tirer à travers tes sbires : le rayon s'arrête sur le premier touché, souvent un sbire. Tire quand le chemin est libre."],
          adv: ["«Zap !» : [[poke]] longue portée + ralentissement + révélation. Prépare le Pyromâcheurs (une cible ralentie ne sort pas de la zone) et sert à [[track]] un buisson.", "Long temps d'incantation : lancé au contact d'un plongeur, tu ne tires pas pendant ce temps. Zap = ouverture à distance, jamais au corps à corps."],
          kw: ["Rayon long : ralentit", "Slow + vision, pas au contact"]
        },
        E: {
          deb: ["Tu lances 3 grenades qui restent au sol quelques secondes. Un ennemi qui marche dessus est <b>bloqué sur place</b>. Lance-les sous tes pieds quand quelqu'un saute sur toi.", "Lancer les grenades directement sur un ennemi qui bouge : il les évite facilement. Lance-les là où il va <b>arriver</b>, ou sur un ennemi déjà immobilisé."],
          adv: ["«Pyromâcheurs !» : [[CC]] de zone différé. À poser sur la cible déjà immobilisée par ton support, sur le point d'arrivée d'un [[engage]] ennemi, ou dans un passage étroit pendant une poursuite.", "Les lancer en [[poke]] en ligne : 24 s de recharge au début, et c'est ton seul outil contre le [[dive]]. Garde-les tant que le plongeur ennemi est en vie."],
          kw: ["Grenades sous tes pieds", "Sur cible CC ou arrivée"]
        },
        R: {
          deb: ["Tu tires une énorme roquette à travers <b>toute la carte</b>. Elle fait plus de dégâts aux ennemis qui ont déjà perdu de la vie. Sers-t'en pour finir un ennemi blessé, même loin.", "Tirer sur un ennemi en pleine vie : il survit. Attends qu'il soit bas en vie (moins d'un tiers)."],
          adv: ["«Super roquette de la mort !» : exécution globale selon les PV manquants, dégâts qui augmentent avec la distance. Utilise-la pour achever après un combat ou un [[gank]] ailleurs, ou au début d'un [[teamfight]] sur un groupe déjà entamé par la [[poke]].", "La garder pour un kill de confort sur ta ligne alors qu'un combat se joue au Dragon : une roquette sur 3 cibles basses vaut plus qu'un kill en ligne."],
          kw: ["Roquette sur ennemi blessé", "Exécution globale, PV manquants"]
        }
      },
      links: {
        deb: "Ton <kbd>Z</kbd> ralentit l'ennemi : il ne peut plus éviter tes grenades <kbd>E</kbd>. Et après chaque kill, ton bonus de vitesse te permet de rester loin tout en continuant à tirer.",
        adv: "Z ralentit → E sur la trajectoire : seul enchaînement de [[CC]] autonome du kit. Le passif transforme tout [[kill]] en [[kite]] : fin de combat avec Poiscaille pour la portée, R pour l'exécution à distance."
      },
      combos: [
        { n: 'Bloquer un ennemi', k: 'Z E AA', deb: "<kbd>Z</kbd> pour ralentir, <kbd>E</kbd> là où il va passer, puis tire avec ta mitrailleuse.", adv: "Zap → Pyromâcheurs sur la trajectoire de la cible ralentie → DPS mitrailleuse. Seul [[engage]] solo de Jinx : à garder pour un ennemi isolé." },
        { n: 'Se défendre contre un plongeur', k: 'E AA A', deb: "Dès qu'un ennemi saute sur toi : grenades <kbd>E</kbd> sous tes pieds, tire, et passe sur les roquettes <kbd>A</kbd> pour le finir de loin quand il recule.", adv: "E sous tes pieds au moment du [[dive]], mitrailleuse au contact, puis Poiscaille pour le finir à distance pendant qu'il recule." },
        { n: 'Achever de loin', k: 'Z R', deb: "<kbd>Z</kbd> pour voir et ralentir l'ennemi qui fuit, puis <kbd>R</kbd> s'il lui reste peu de vie.", adv: "Zap révèle et ralentit, R à distance pour l'exécution : le Zap garantit la trajectoire de la roquette." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte les sbires derrière ton support. Tu es fragile : si l'ennemi est plus fort, recule et finis les sbires avec les roquettes."],
          ["Premier objet", "Tu commences à faire mal. Reste près de ton support et tape quand il immobilise un ennemi."],
          ["Après 14:00", "Va avec ton équipe aux Dragons et aux tours. Une tour qui tombe = ton bonus de vitesse : continue à taper."],
          ["Fin de partie", "Tu es la plus forte de ton équipe. Reste derrière, ne marche jamais seule dans le noir, et tire sur ce qui est le plus proche de toi."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] prioritaire : Poiscaille pour les [[last hit]] hors de portée, [[trade]] seulement quand ton support a un [[CC]]. Contre une [[lane bully]], [[freeze]] près de ta tour."],
          ["6 à 14", "R sur les [[gank]] des autres lanes. [[Hard push]] avec Poiscaille avant chaque Dragon pour arriver avec la [[prio]]."],
          ["14 à 25", "[[Siege]] des tours avec la portée des roquettes : chaque tour = passif. Joue groupé avec un [[frontline]] devant toi."],
          ["25+", "Tu es la [[win condition]] : place-toi à la limite de portée, tire sur la cible la plus proche, garde E pour le plongeur. Un seul [[reset]] du passif suffit à gagner le combat."]
        ]
      },
      waves: [
        ["Quand tu es derrière", "[[Freeze]] près de ta tour et [[last hit]] avec Poiscaille : ta portée de roquettes compense l'absence de mobilité."],
        ["Avant un Dragon", "[[Hard push]] avec les roquettes (dégâts de zone) 40 s avant pour arriver avec la [[prio]]."],
        ["Avant de rentrer", "Poiscaille sur la vague jusqu'au [[crash]] : tu rentres sans perdre de sbires."],
        ["Après 14:00", "Ne prends pas les vagues de côté seule sans vision : envoie la vague avec les roquettes et retourne au groupe."]
      ],
      spikes: {
        strong: "Avec 2 objets (critiques), et à chaque [[reset]] de passif. En fin de partie, un [[teamfight]] gagné tourne en massacre grâce à la vitesse du passif.",
        weak: "Avant le premier objet, et contre tout [[dive]] : aucune mobilité. Contre les [[lane bully]], elle passe la ligne à survivre.",
        list: [["Premier objet", "Vitesse d'attaque et critiques", 3032], ["Niveau 6", "Exécution globale"], ["2 objets", "Spike majeur : dégâts", 3031], ["Premier kill", "Passif : reset du combat"]]
      },
      matchups: {
        hard: [
          ["Draven", "Il gagne tous les échanges au début. [[Farm]] sous ta tour avec les roquettes et ne lui donne surtout pas le premier [[kill]]."],
          ["Caitlyn", "Elle a plus de portée que ta mitrailleuse. Utilise les roquettes pour réduire l'écart et ne marche pas dans ses pièges."],
          ["Lucian", "Échanges courts et violents avec son support : garde E pour l'endroit où il arrive avec son saut."],
          ["Samira", "Sa tornade de lames détruit tes tirs et elle plonge sur toi. E sous tes pieds quand elle arrive, et ne tire pas pendant sa tornade."],
          ["Kalista", "Elle sautille hors de tes tirs et gagne les échanges au début. [[Farm]] en sécurité, tu la dépasses avec tes objets."]
        ],
        easy: [
          ["Vayne", "Faible en ligne : [[poke]] avec les roquettes et Z dès qu'elle vient récolter."],
          ["KogMaw", "Il n'a pas de mobilité : Z puis E le bloquent facilement. [[Trade]] quand son renforcement d'attaques n'est pas actif."],
          ["Smolder", "Il doit récolter pour devenir fort : tape-le avec les roquettes à chaque sbire qu'il vient chercher."],
          ["Twitch", "Faible en ligne. Méfie-toi de son invisibilité : pose E dans le buisson d'où il peut surgir."],
          ["Kaisa", "Elle doit venir au contact pour faire ses dégâts : E sous tes pieds au moment de son arrivée, puis mitrailleuse."]
        ]
      },
      synergy: [
        ["Lulu", "Sa vitesse et son ultime te gardent en vie : la combinaison classique de l'[[hypercarry]] protégée."],
        ["Thresh", "Son crochet et sa lanterne : il t'apporte des cibles immobiles pour tes grenades et te sort des plongées."],
        ["Leona", "Chacun de ses [[CC]] garantit tes grenades : E sur la cible qu'elle vient d'étourdir."],
        ["Braum", "Son bouclier arrête les tirs vers toi, et tes attaques rapides chargent son étourdissement passif."]
      ],
      builds: [
        ["Contre les tanks", [3036], "Salutations de Dominik : tes tirs percent l'armure des [[frontline]] qui encaissent devant ta cible."],
        ["Contre les soins", [3033], "Rappel mortel : coupe les soins des cibles que tu touches."],
        ["Contre le [[dive]] et les assassins", [3026, 6673], "Ange gardien ou Arc-bouclier immortel : survivre au premier [[engage]] ennemi, c'est survivre jusqu'au [[reset]] du passif."],
        ["Contre beaucoup de [[CC]]", [3139], "Cimeterre mercuriel : enlève le [[CC]] qui t'empêche de [[kite]]."]
      ],
      teamfight: "Place-toi à la limite de portée de tes roquettes, derrière ton [[frontline]]. Tire sur la cible la plus proche sans risque, jamais sur le carry lointain si tu dois avancer pour l'atteindre. Garde E pour le plongeur qui arrive sur toi. Dès le premier [[kill]] ou la première tour, le passif s'active : avance d'un pas, mitrailleuse, et enchaîne. R au début du combat si 3 ennemis sont déjà entamés, sinon pour achever.",
      mistakes: {
        deb: [
          ["Toujours sur les roquettes", "Les roquettes vident ta mana et tirent lentement. Pour un ennemi seul et proche, la mitrailleuse fait plus de dégâts."],
          ["Grenades lancées au hasard", "Lance <kbd>E</kbd> sous tes pieds quand on saute sur toi, ou sur un ennemi immobilisé par ton support. Lancées sur un ennemi qui bouge, il les évite."],
          ["Avancer seule", "Jinx ne peut pas s'enfuir : pas de saut. Ne va jamais dans un endroit sans vision sans ton équipe."],
          ["Gâcher l'ultime", "Ta roquette fait plus de dégâts aux ennemis déjà blessés. Sur un ennemi en pleine vie, elle ne le tue pas."]
        ],
        adv: [
          ["Ignorer le passif", "Après un [[kill]] ou une tour, tu dois avancer et enchaîner : reculer gâche le seul [[reset]] que ton kit te donne."],
          ["E en [[poke]]", "Sans grenades, le premier [[dive]] te tue. Elles restent en main tant que le plongeur ennemi n'a pas utilisé son [[engage]]."],
          ["Zap au corps à corps", "L'incantation te fige : contre un ennemi au contact, mitrailleuse + E, jamais Zap."],
          ["[[Split push]] sans vision", "Une Jinx [[pick]] avant un objectif = objectif perdu. Envoie les vagues avec Poiscaille puis rejoins le groupe."]
        ]
      },
      enemy: {
        deb: [
          ["Les ennemis vont sauter sur toi, parce que tu n'as aucun moyen de t'enfuir.", "Garde tes grenades <kbd>E</kbd> pour eux et reste derrière ton équipe."],
          ["Ils vont te taper fort en début de partie, quand tu es encore faible.", "Récolte en sécurité près de ta tour : ton tour viendra avec tes objets."],
          ["Ils vont se cacher dans les buissons pour t'attraper.", "Vérifie les buissons avec ton <kbd>Z</kbd> avant de passer."]
        ],
        adv: [
          ["[[Dive]] sur toi au premier [[engage]].", "Positionnement derrière le [[frontline]], E sur le point d'arrivée, Ange gardien si leur compo est faite pour plonger."],
          ["[[Lane bully]] pour te priver d'objets.", "[[Freeze]], [[last hit]] aux roquettes, et demande des [[gank]] : ta valeur arrive à 2 objets."],
          ["[[Poke]] avant chaque objectif pour t'empêcher de rester.", "Reste hors de portée jusqu'à l'[[engage]] de ton équipe, puis Poiscaille pour la portée."]
        ]
      },
      compact: {
        deb: {
          early: ["Récolte derrière ton support", "Roquettes : sbires lointains"],
          mid: ["Pousse avant le Dragon", "Tour qui tombe : tape encore"],
          late: ["Reste derrière ton équipe", "Tire sur le plus proche"],
          keys: ["E sous tes pieds", "Mitrailleuse proche, roquettes loin", "R sur ennemi blessé"]
        },
        adv: {
          early: ["Farm : Poiscaille sur last hit", "Trade sur CC du support"],
          mid: ["Hard push avant Dragon", "R sur les ganks ailleurs"],
          late: ["Limite de portée, cible proche", "Reset passif : avance"],
          keys: ["E garde pour le dive", "Pas de Zap au contact", "Passif = enchaîne la suite"]
        }
      }
    }
  }
};
