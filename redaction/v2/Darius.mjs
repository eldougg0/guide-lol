export default {
  id: 'Darius',
  roles: {
    top: {
      identity: {
        deb: "Darius est un général à la hache, très fort en duel. Chacun de ses coups fait <b>saigner</b> l'ennemi. Au bout de 5 saignements, il devient <b>enragé</b> et frappe beaucoup plus fort. Son ultime <kbd>R</kbd> <b>exécute</b> un ennemi bas, et se recharge s'il le tue.",
        adv: "[[Bruiser]] de [[lane]] dominant : «Plaie béante» cumule 5 saignements, puis Puissance noxienne donne un gros bonus d'AD et applique 5 cumuls à chaque coup. «Décimation» soigne sur la lame (bord extérieur), «Crampon» attire et pénètre l'armure, «Guillotine noxienne» inflige des dégâts bruts croissants et se réinitialise sur un kill. Sa [[win condition]] : gagner la [[lane]] en [[trade]] longs, puis [[reset]] R en [[teamfight]] contre une [[frontline]] immobile."
      },
      spells: {
        P: {
          deb: ["Chaque coup fait saigner l'ennemi (jusqu'à 5 fois). Au 5e saignement, tu deviens <b>enragé</b> : tu frappes très fort pendant un moment.", "Fuir après 3 coups : le 5e saignement fait la différence. Reste au contact."],
          adv: ["«Plaie béante» : saignement jusqu'à 5 cumuls, puis Puissance noxienne (gros AD, chaque coup applique 5 cumuls). Un [[trade]] long que tu commences à 3 cumuls est presque toujours gagné.", "Prendre un [[trade]] court qui te laisse à 2 cumuls : l'ennemi part et tu as pris des dégâts pour rien."],
          kw: ["5 saignements : enragé", "Reste au contact"]
        },
        A: {
          deb: ["Tu fais tourner ta hache autour de toi. Les ennemis touchés par la <b>lame</b> (le bord) prennent plus de dégâts et te <b>soignent</b>.", "Être trop près de l'ennemi : seul le manche le touche. Recule un peu pour le toucher avec le bord."],
          adv: ["«Décimation» : anneau extérieur = plus de dégâts, soin par champion touché, et un cumul de saignement. Lance-la au moment où l'ennemi est à distance de lame, pas collé.", "A collé à la cible : le manche ne soigne pas et ne fait presque rien."],
          kw: ["A : touche avec le bord", "Le bord te soigne"]
        },
        Z: {
          deb: ["Ta prochaine attaque fait plus de dégâts et ralentit beaucoup l'ennemi. Utile pour l'empêcher de fuir.", "L'utiliser au début : garde-le pour quand l'ennemi essaie de partir."],
          adv: ["«Estropiaison» : auto renforcée, gros [[slow]], réinitialise l'auto. Enchaîne AA → Z → AA pour cumuler vite, ou Z quand la cible sort de ta portée.", "Z avant d'être au contact : la cible s'éloigne avant ton coup."],
          kw: ["Z : ralentit beaucoup", "Garde-le pour la fuite"]
        },
        E: {
          deb: ["Tu lances ta hache et tu <b>attires</b> les ennemis devant toi vers toi. Utilise-le quand l'ennemi s'enfuit ou te tape de loin.", "Le lancer quand l'ennemi est déjà collé à toi : il te sert à le ramener."],
          adv: ["«Crampon» : attraction en cône + [[slow]], passif de pénétration d'armure. Garde-le contre un dash de fuite, ou pour amener un tireur dans ton A.", "E pour ouvrir le [[trade]] : l'ennemi a encore sa fuite et sort de ta portée."],
          kw: ["E : attire vers toi", "Contre sa fuite"]
        },
        R: {
          deb: ["Tu sautes sur un ennemi et tu frappes un gros coup. Plus il saigne, plus le coup est fort. S'il meurt, ton ultime se recharge <b>immédiatement</b>.", "Le lancer sur un ennemi plein de vie : il survit et tu perds ton ultime."],
          adv: ["«Guillotine noxienne» : dégâts bruts augmentés par les cumuls, réinitialisation sur kill. En [[teamfight]], enchaîne les [[execute]] : chaque kill relance R.", "R trop tôt : la cible survit, pas de [[reset]]. Attends que ses PV soient sous tes dégâts."],
          kw: ["R : finit un ennemi bas", "Tue : R revient"]
        }
      },
      links: {
        deb: "Frappe, ralentis avec <kbd>Z</kbd>, attire avec <kbd>E</kbd> si l'ennemi fuit, et touche avec le bord de <kbd>A</kbd> pour te soigner. Au 5e saignement, tu es enragé. Finis avec <kbd>R</kbd>, qui revient si tu tues.",
        adv: "AA + Z + A au bord pour monter à 5 cumuls ; E coupe la fuite ; R exécute avec dégâts bruts. En [[teamfight]], la Puissance noxienne applique 5 cumuls sur chaque nouvelle cible : R s'enchaîne."
      },
      combos: [
        { n: 'Échange long', k: 'AA Z AA A', deb: "Attaque, <kbd>Z</kbd>, attaque, puis <kbd>A</kbd> avec le bord.", adv: "AA → Z → AA → A au bord : 4 cumuls et soin." },
        { n: 'Il fuit', k: 'E Z R', deb: "Attire avec <kbd>E</kbd>, ralentis avec <kbd>Z</kbd>, finis avec <kbd>R</kbd>.", adv: "E (attraction), Z ([[slow]]), R quand les PV sont sous l'[[execute]]." },
        { n: 'Teamfight', k: 'A R R', deb: "<kbd>A</kbd> sur plusieurs ennemis, puis ultime sur chaque ennemi bas.", adv: "A sur le groupe (soin), R, [[reset]], R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tu es très fort au contact. Frappe l'ennemi quand il vient tuer un sbire."],
          ["Niveaux 4 à 6", "Si l'ennemi fuit, attire-le avec <kbd>E</kbd>."],
          ["Niveau 6", "Ton ultime finit l'ennemi : à 5 saignements, il fait très mal."],
          ["Après 14:00", "Fonce sur les ennemis devant. Chaque ultime qui tue revient."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] longs au niveau 1 et 2, [[freeze]] si tu as l'avance."],
          ["6 à 14", "R en [[1v1]], [[dive]] avec le jungler."],
          ["14 à 25", "Groupe pour les objectifs, [[frontline]] qui saigne tout."],
          ["25+", "Plonge sur la [[frontline]] adverse, [[reset]] R."]
        ]
      },
      waves: [
        ["Avec avantage", "[[Freeze]] près de ta tour : l'ennemi doit s'approcher de toi."],
        ["Pour un [[trade]]", "Laisse la vague s'approcher de toi : il doit venir dans ta portée."],
        ["Avant un [[back]]", "Pousse avec A sur la vague."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6 en [[lane]], et en [[teamfight]] contre une [[frontline]] immobile.",
        weak: "Contre les [[kites|kite]] à distance, et quand il ne peut pas toucher.",
        list: [["Niveau 1", "Duel fort"], ["Niveau 6", "R : exécute"], ["Premier objet", "Ralentit, tient", 6631], ["Deux objets", "Vitesse et dégâts", 3742]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tape de loin et te repousse avec son E. Attends qu'elle l'utilise, puis E pour l'attirer."],
          ["Quinn", "Elle te [[poke]] de loin et son E la sort de ta portée. Garde ton E pour sa fuite et demande un [[gank]]."],
          ["Teemo", "Son aveuglement annule tes attaques et tu ne cumules pas. Attends qu'il l'utilise avant d'engager."],
          ["Gnar", "Il te [[kite]] en petit et t'immobilise en grand. Engage quand il est petit et près de toi."],
          ["Kennen", "Il te [[poke]] de loin et t'étourdit. Avance seulement quand il a lancé son E."]
        ],
        easy: [
          ["Nasus", "Il doit [[farm]] sa A en paix : [[trade]] long à chaque sbire, il ne gagne pas avant 6."],
          ["Garen", "Il doit venir au contact : tu gagnes les [[trade]] longs avec ton saignement."],
          ["Sion", "Lent et prévisible : esquive sa charge et cumule sur lui."],
          ["Yorick", "Ses goules meurent sous ton A au bord : chaque A te soigne."],
          ["Mordekaiser", "Ton saignement s'applique même dans son royaume : prends l'échange."]
        ]
      },
      synergy: [
        ["Lulu", "Sa vitesse et sa métamorphose te font atteindre le tireur qui te [[kite]]."],
        ["Amumu", "Son étourdissement de zone garde plusieurs ennemis dans ton A : tu montes à 5 cumuls sur tous."],
        ["Leona", "Son immobilisation te laisse cumuler les 5 saignements avant que la cible ne bouge."],
        ["Orianna", "Son ultime regroupe les ennemis au bord de ton A : soin maximal et cumuls partout."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tes [[trade]] longs contre leurs autos durent assez pour monter à 5 cumuls."],
        ["Contre des tanks", [3071], "Couperet noir : chaque coup réduit leur armure, ta Puissance noxienne les déchire."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] avant ton E et tu ne touches personne."],
        ["Contre des [[kites|kite]] à distance", [3742], "Plaque du mort : la vitesse cumulée te fait atteindre le tireur avant qu'il ne recule."]
      ],
      teamfight: "Fonce sur la [[frontline]] ennemie. A au bord sur plusieurs ennemis pour te soigner et cumuler. Quand un ennemi est sous tes dégâts, R. Chaque kill relance R : enchaîne sur le suivant.",
      mistakes: {
        deb: [
          ["A collé à l'ennemi", "Seul le manche le touche : recule d'un pas pour le toucher avec le bord et te soigner."],
          ["Ultime trop tôt", "S'il survit, ton ultime ne revient pas : attends qu'il soit bas."],
          ["Fuir à 3 saignements", "Le 5e saignement te rend enragé : reste au contact si tu as encore de la vie."]
        ],
        adv: [
          ["E pour ouvrir le [[trade]]", "L'ennemi garde sa fuite : ouvre aux autos et garde E pour le dash de sortie."],
          ["[[Trade]] court contre un [[Bruiser|bruiser]]", "Tu ne montes pas à 5 cumuls : force des [[trade]] longs ou n'en prends pas."],
          ["[[Dive]] sans R", "Sans [[execute]], la tour te tue avant lui : attends ton ultime."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester loin de toi et te taper de loin.", "Garde E pour les attirer quand ils s'approchent d'un sbire."],
          ["Ils vont te ralentir pour t'empêcher d'arriver.", "Avance avec ton équipe, pas seul devant."]
        ],
        adv: [
          ["Ils jouent des tireurs qui te [[kite]].", "Mercure ou Plaque du mort, et engage depuis un angle mort."],
          ["Ils te [[focus]] dès que tu entres.", "Gage de Sterak pour le bouclier, et A au bord sur plusieurs cibles pour te soigner."]
        ]
      },
      compact: {
        deb: {
          early: ["Frappe sur chaque sbire", "Bord de A pour soigner", "E s'il fuit"],
          mid: ["Ultime sur ennemi bas", "5 saignements"],
          late: ["Fonce devant", "Ultime en chaîne"],
          keys: ["5 saignements : enragé", "A avec le bord", "R revient si tu tues"]
        },
        adv: {
          early: ["Trades longs niveau 1", "Freeze avec avance", "E contre fuite"],
          mid: ["R en duel", "Dive avec jungler"],
          late: ["Frontline qui saigne", "Reset R"],
          keys: ["AA Z AA A", "R sous l'execute", "Coques contre AD"]
        }
      }
    }
  }
};
