export default {
  id: 'Nautilus',
  roles: {
    support: {
      identity: {
        deb: "Nautilus est un <b>support tank</b> qui attrape les ennemis. Son ancre <kbd>A</kbd> le tire vers un ennemi, et sa première attaque sur chaque cible <b>l'immobilise</b>. Son ultime <kbd>R</kbd> poursuit un ennemi et <b>l'étourdit</b> à coup sûr.",
        adv: "Support d'[[engage]] à [[CC]] multiples : «Coup écrasant» [[root]] à la première auto par cible, «Abordage» crochet (ou grappin sur le terrain), «Répliques» [[slow]] de zone, «Grenade ASM» ciblé qui [[knock-up]] tout sur son trajet. Sa [[win condition]] : enchaîner les [[CC]] sur une cible pour que ton équipe la tue."
      },
      spells: {
        P: {
          deb: ["Ta première attaque sur un ennemi l'immobilise un instant. Attaque juste après ton ancre ou ton ultime.", "Oublier l'attaque après l'ancre : tu perds une immobilisation."],
          adv: ["«Coup écrasant» : [[root]] à la première auto par cible (délai par cible). Allonge ta chaîne de [[CC]].", "Auto sur une cible déjà immobilisée par toi : délai actif, change de cible."],
          kw: ["Première attaque : immobilise", "Une fois par cible"]
        },
        A: {
          deb: ["Tu lances ton ancre : si elle touche un ennemi, vous êtes tirés l'un vers l'autre. Si elle touche un mur, tu te tires vers le mur. Vise leur tireur quand il prend un sbire.", "La lancer à travers les sbires : elle s'arrête sur eux."],
          adv: ["«Abordage» : crochet qui tire les deux, ou grappin sur le terrain pour [[engage]] ou fuir. Vise par un angle libre.", "A spammée : ta menace disparaît pendant sa longue recharge."],
          kw: ["A : ancre qui tire", "Mur : tu te tires"]
        },
        Z: {
          deb: ["Tu gagnes un bouclier, et tes attaques font des dégâts autour tant qu'il tient. Lance-le avant d'aller au contact.", "Le lancer loin des ennemis : il expire avant le contact."],
          adv: ["«Colère du titan» : [[shield]] + dégâts de zone sur les autos. Avant d'[[engage]].", "Z après les dégâts : trop tard, lance-le à l'engagement."],
          kw: ["Z : bouclier", "Tes coups font des dégâts"]
        },
        E: {
          deb: ["Trois explosions autour de toi blessent et ralentissent. Lance-la juste après l'ancre.", "La lancer sur les sbires : tu pousses pour rien."],
          adv: ["«Répliques» : [[slow]] de zone en trois vagues. Après A pour garder la cible.", "E en [[waveclear]] : ton tireur perd son or."],
          kw: ["E : explosions autour", "Ralentit autour de toi"]
        },
        R: {
          deb: ["Une onde poursuit un ennemi et le projette en l'air ; tous ceux qu'elle traverse sont aussi soulevés. Il ne peut pas l'esquiver. Vise leur carry.", "Le lancer sur le tank : leur carry reste libre."],
          adv: ["«Grenade ASM» : ciblé, [[knock-up]] + [[stun]] final, [[knock-up]] de tous sur le trajet. Sur le carry, ou à travers leur [[frontline]].", "R sur le tank : peu d'impact, vise à travers lui."],
          kw: ["R : poursuit et étourdit", "Soulève sur le trajet"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> pour le bouclier, ancre <kbd>A</kbd> sur l'ennemi, attaque (il est immobilisé), puis <kbd>E</kbd>. Ultime <kbd>R</kbd> sur leur carry.",
        adv: "Z → A → auto ([[root]]) → E → R. Grappin sur le mur pour [[engage]] ou fuir."
      },
      combos: [
        { n: 'Engagement', k: 'Z A AA E', deb: "Bouclier, ancre, attaque, explosions.", adv: "Z → A → auto → E." },
        { n: 'Chaîne', k: 'A AA R', deb: "Ancre, attaque, ultime.", adv: "A → auto → R." },
        { n: 'Fuite', k: 'A', deb: "Ancre sur un mur.", adv: "A sur le terrain." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Ancre sur leur tireur au niveau 2."],
          ["Niveaux 4 à 6", "Ancre quand ton jungler est proche."],
          ["Niveau 6", "Ultime sur leur carry."],
          ["Après 14:00", "Balises, ancre sur ceux qui sortent du groupe."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] niveau 2."],
          ["6 à 14", "[[Roam]] au mid avec R."],
          ["14 à 25", "[[Pick]] avec A."],
          ["25+", "R sur le carry, [[peel]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires."],
        ["Pour engager", "Attends le niveau 2 avant eux."],
        ["Avant un [[objectif]]", "Balises et ancre sur ceux qui entrent."]
      ],
      spikes: {
        strong: "Niveau 2, puis niveau 6.",
        weak: "Quand son ancre est en recharge.",
        list: [["Niveau 2", "Ancre et attaque"], ["Niveau 6", "Ultime ciblé"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le tireur", 3109]]
      },
      matchups: {
        hard: [
          ["Morgana", "Son bouclier noir annule ton ancre et ton ultime. Fais-lui lancer son bouclier sur un autre, puis engage."],
          ["Janna", "Son tourbillon et son ultime repoussent ton engagement. Engage juste après son tourbillon."],
          ["Braum", "Son bouclier bloque ton ancre et ton ultime. Ancre par un angle hors de son bouclier."],
          ["Lulu", "Elle te ralentit en plein engagement et grossit son tireur. Vise-la, elle, avec l'ancre."],
          ["Alistar", "Son combo te renvoie vers ses alliés. Engage après qu'il a lancé son coup de tête."]
        ],
        easy: [
          ["Sona", "Elle est fragile et sans fuite : ancre, attaque, et ton jungler finit."],
          ["Soraka", "Elle est fragile et doit avancer pour soigner : ancre quand elle s'approche."],
          ["Yuumi", "Quand elle est sur son tireur, il est seul : ancre-le."],
          ["Seraphine", "Elle est fragile au contact : ancre quand son immobilisation est utilisée."],
          ["Zyra", "Ses plantes meurent vite et elle est fragile : ancre-la directement."]
        ]
      },
      synergy: [
        ["Samira", "Tes immobilisations remplissent son style : elle entre juste après ton ancre."],
        ["Draven", "Ses dégâts tôt finissent ce que tu attrapes au niveau 2."],
        ["Kaisa", "Elle saute sur la cible que tu immobilises."],
        ["Lucian", "Ses échanges rapides suivent ton ancre."]
      ],
      builds: [
        ["Pour protéger le groupe", [3190], "Médaillon de l'Iron Solari : bouclier pour toute l'équipe au combat."],
        ["Pour protéger ton tireur", [3109], "Vœu du chevalier : tu prends une partie de ses dégâts."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte épineuse et Coques en acier."],
        ["Contre des mages", [4401], "Force de la nature : résistance magique."],
        ["Avec un carry qui attaque vite", [3050], "Convergence de Zeke : renforce ton allié après ton ultime."]
      ],
      teamfight: "Reste devant ton équipe. Lance ton ultime sur leur carry à travers leur ligne de front : tout ce qu'il traverse est soulevé. Puis ancre, attaque et explosions sur ceux qui restent. Si leurs plongeurs arrivent, garde l'ancre pour eux.",
      mistakes: {
        deb: [
          ["Ancre à travers les sbires", "Elle s'arrête sur eux : vise par un angle libre."],
          ["Oublier l'attaque après l'ancre", "Ta première attaque immobilise : enchaîne-la."],
          ["Ultime sur le tank", "Vise leur carry, même s'il est derrière."]
        ],
        adv: [
          ["A spammée en ligne", "Garde-la pour un vrai [[engage]] : sa recharge est longue."],
          ["Z après le contact", "Lance-le avant pour encaisser."],
          ["Engage sans ton [[ADC]]", "Regarde s'il peut suivre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester derrière leurs sbires.", "Attends qu'ils sortent pour un sbire, ou passe par un angle."],
          ["Ils ont des boucliers qui bloquent ton ancre.", "Engage après qu'ils les ont utilisés."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "R d'abord, A ensuite."],
          ["Ils ont du [[poke]].", "Solari et [[engage]] direct."]
        ]
      },
      compact: {
        deb: {
          early: ["Ancre au niveau 2", "Attaque après l'ancre", "Laisse les sbires"],
          mid: ["Ultime sur leur carry", "Balises au dragon"],
          late: ["Ancre sur ceux qui sortent", "Reste devant ton équipe"],
          keys: ["A : ancre qui tire", "Attaque : immobilise", "R : poursuit et étourdit"]
        },
        adv: {
          early: ["Engage niveau 2", "Z avant le contact", "A par angle libre"],
          mid: ["Roam au mid", "Solari en premier"],
          late: ["R sur le carry", "Peel si besoin"],
          keys: ["Grappin sur le mur", "Root à chaque cible", "Vœu sur le carry"]
        }
      }
    }
  }
};
