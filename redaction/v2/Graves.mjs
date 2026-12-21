export default {
  id: 'Graves',
  roles: {
    jungle: {
      identity: {
        deb: "Graves est un hors-la-loi avec un <b>fusil à pompe</b>. Chaque attaque tire plusieurs balles en éventail : de <b>très près</b>, elles font beaucoup plus mal. Il n'a que <b>2 cartouches</b> avant de recharger. Sa ruée <kbd>E</kbd> le fait bondir et le rend plus résistant.",
        adv: "Jungler AD de [[farm]] et de [[skirmish]] : «Nouvelle destinée» tire des plombs en cône (bonus au contact, bloqués par la première unité), 2 munitions et un rechargement. «Ruée vers l'or» réduit le temps de rechargement et cumule de l'armure (Courage) sur les champions. Sa [[win condition]] : [[clear]] très rapide, [[invade]] et [[counter-jungle]], puis [[skirmish]] avec Percepteur et Lame d'infini."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Graves tue ses camps très vite. Commence au Red, fais tout, puis vole les camps de l'ennemi quand il est loin.",
        adv: "[[Full clear]] Red → Blue, puis [[invade]] : il gagne la plupart des duels tôt. Les camps ennemis non surveillés sont ton or supplémentaire."
      },
      spells: {
        P: {
          deb: ["Tu as <b>2 tirs</b>, puis tu recharges un moment. Chaque tir lance plusieurs balles en éventail : de près, toutes touchent et font très mal. Les balles s'arrêtent sur la première unité touchée.", "Tirer de loin : la plupart des balles ratent. Rapproche-toi pour tes coups."],
          adv: ["«Nouvelle destinée» : 2 munitions, rechargement, plombs en cône (critiques renforcés). Les sbires et monstres bloquent les plombs : place-toi pour que la cible soit la plus proche.", "Tirer à travers une vague : les plombs s'arrêtent sur les sbires."],
          kw: ["2 tirs puis recharge", "De près : plus fort"]
        },
        A: {
          deb: ["Tu tires une balle qui <b>explose</b> au bout d'un moment ou quand elle touche un mur. Tirée contre un mur, elle explose tout de suite.", "La tirer dans le vide : vise pour qu'elle touche un mur ou explose sur l'ennemi."],
          adv: ["«Terminus» : projectile en ligne, explosion après 1 s ou au contact d'un mur (plus rapide). Ton [[burst]] le plus gros : vise un mur derrière la cible.", "A sans mur derrière : l'explosion arrive tard et la cible sort de la zone."],
          kw: ["A : explose sur un mur", "Vise un mur"]
        },
        Z: {
          deb: ["Tu lances une grenade de <b>fumée</b> : les ennemis dedans ne voient plus rien à l'extérieur, et sont ralentis.", "La lancer sur toi : c'est l'ennemi qui doit être dedans."],
          adv: ["«Écran de fumée» : zone qui coupe la vision des ennemis + [[slow]] à l'impact. Bloque la vision du carry pour qu'il ne puisse pas te cibler, ou pour fuir.", "Fumée sur un assassin qui a déjà ciblé : elle ne l'arrête pas."],
          kw: ["Z : fumée, ils ne voient plus", "Et ralentit"]
        },
        E: {
          deb: ["Tu bondis dans une direction : tu recharges plus vite et tu deviens <b>plus résistant</b>. Si tu bondis vers un ennemi, tu gagnes encore plus de résistance.", "Bondir sans tirer ensuite : chaque balle qui touche réduit sa recharge."],
          adv: ["«Ruée vers l'or» : dash + rechargement accéléré + cumuls de Courage (armure) sur les champions. Chaque plomb qui touche réduit sa recharge : en combat, E revient très vite.", "E vers l'arrière en duel : tu perds les cumuls d'armure."],
          kw: ["E : bondis et recharge", "Plus résistant"]
        },
        R: {
          deb: ["Tu tires un gros obus qui explose sur le premier ennemi touché. Le recul te fait <b>reculer</b> un peu.", "Le tirer sur un ennemi plein de vie : garde-le pour finir."],
          adv: ["«Dégâts collatéraux» : gros dégâts sur le premier champion, explosion en cône derrière lui, recul de Graves. [[Execute]] et repositionnement en un sort.", "R tiré face à un mur : le recul te bloque contre lui."],
          kw: ["R : gros obus", "Et tu recules"]
        }
      },
      links: {
        deb: "Bondis <kbd>E</kbd> près de l'ennemi, tire tes 2 coups. Ta balle <kbd>A</kbd> explose contre un mur. Fumée <kbd>Z</kbd> pour qu'il ne te voie plus. Obus <kbd>R</kbd> pour finir.",
        adv: "AA → E (rechargement) → AA → A (contre un mur) → R : [[burst]] complet. La fumée empêche la riposte ciblée."
      },
      combos: [
        { n: 'Duel', k: 'AA E AA A', deb: "Tir, bond <kbd>E</kbd>, tir, puis balle <kbd>A</kbd>.", adv: "AA, E (recharge), AA, A sur un mur." },
        { n: 'Burst', k: 'E AA A R', deb: "Bond, tir, balle, obus.", adv: "E, AA, A, R pour l'[[execute]]." },
        { n: 'Fuite', k: 'Z E', deb: "Fumée sur l'ennemi, puis bond loin.", adv: "Z pour couper la vision, E hors de portée." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Red, puis tous tes camps. Tu es très rapide."],
          ["Niveaux 3 à 6", "Vole les camps ennemis quand le jungler ennemi est de l'autre côté."],
          ["Niveau 6", "Ton obus finit les ennemis bas."],
          ["Après 14:00", "Combats autour des objectifs, sois devant ton tireur."]
        ],
        adv: [
          ["0 à 4", "[[Full clear]], [[invade]] si sûr."],
          ["4 à 8", "[[Counter-jungle]], [[skirmish]] aux crabes."],
          ["8 à 20", "Objectifs, Percepteur et Lame d'infini."],
          ["20+", "[[Skirmish]] au contact avec E et Courage."]
        ]
      },
      pathing: [
        ["Contre un jungler faible tôt", "[[Invade]] son côté avec ton mid."],
        ["Lanes gankables", "Celles où l'ennemi est avancé : E et deux tirs."],
        ["Avant un objectif", "Prends les camps ennemis voisins pour arriver avec un niveau de plus."]
      ],
      spikes: {
        strong: "Niveaux 3 à 9 en duel, et après Percepteur.",
        weak: "Contre les [[kites|kite]] à distance et en [[teamfight]] contre les tanks.",
        list: [["Niveau 3", "Duel fort"], ["Premier objet", "Gros burst", 6676], ["Deux objets", "Gros critiques", 3031], ["Trois objets", "Perce les tanks", 3036]]
      },
      matchups: {
        hard: [
          ["Rammus", "Sa provocation te colle à lui et sa défense renvoie des dégâts à chaque plomb. Évite le duel et [[counter-jungle]] son côté quand il [[gank]]."],
          ["Poppy", "Son mur bloque ton E et son E te plaque contre les murs. Combats loin des murs."],
          ["Kindred", "Son ultime empêche ton [[execute]] et elle te [[kite]]. Garde R pour après sa zone."],
          ["Nidalee", "Elle te [[poke]] de loin avec ses lances. Rapproche-toi avec E derrière les camps."],
          ["Nocturne", "Son bouclier de sort bloque ton A et son ultime coupe ta vision. Fais-lui lancer son bouclier sur la fumée, puis A."]
        ],
        easy: [
          ["MasterYi", "Il a besoin de [[farm]] : [[invade]] son côté, tes plombs gagnent le duel tôt."],
          ["Karthus", "Fragile et lent : [[invade]], deux tirs et il meurt."],
          ["Evelynn", "Faible avant 6 : [[invade]] son côté et prends ses camps."],
          ["Ivern", "Il ne se bat pas : prends ses camps."],
          ["Shyvana", "Elle est lente tôt : [[invade]] et duel."]
        ]
      },
      synergy: [
        ["Taliyah", "Son mur bloque la fuite de l'ennemi : ta balle A explose dessus et tes plombs touchent tous."],
        ["Orianna", "Son ultime regroupe : l'explosion en cône de ton R touche toute la ligne derrière la cible."],
        ["Leona", "Son immobilisation te laisse le temps d'arriver au contact : tous tes plombs touchent."],
        ["Lulu", "Son bouclier et son ultime te gardent en vie au contact, là où Graves fait ses dégâts."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes plombs percent leur armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu survis à leur [[burst]]."],
        ["Contre une équipe AP", [3156], "Gueule de Malmortius : bouclier contre leur [[burst]] magique."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu gardes E pour coller."]
      ],
      teamfight: "Reste au contact du plus proche avec E. Deux tirs, E, deux tirs, A contre un mur. Fumée sur leur carry pour qu'il ne te cible plus. R pour finir.",
      mistakes: {
        deb: [
          ["Tirer de loin", "Les balles s'écartent : de loin, seule une partie touche. Rapproche-toi avec <kbd>E</kbd>."],
          ["Tirer à travers les sbires", "Les balles s'arrêtent sur le premier sbire : contourne-les pour toucher le champion."],
          ["Obus sur un ennemi plein de vie", "Il survit et tu n'as plus ton gros coup : garde-le pour finir."]
        ],
        adv: [
          ["E vers l'arrière en duel", "Les cumuls d'armure viennent d'un dash vers un champion : avance, ne recule pas."],
          ["A sans mur derrière la cible", "L'explosion arrive après une seconde : la cible sort de la zone."],
          ["R face à un mur derrière toi", "Le recul ne se fait pas : tu restes au contact au lieu de te replacer."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester loin de toi.", "Bondis avec <kbd>E</kbd> pour te rapprocher."],
          ["Ils vont se cacher derrière les sbires.", "Contourne les sbires pour toucher avec toutes tes balles."]
        ],
        adv: [
          ["Ils te [[kite]].", "Fumée Z sur eux pour couper leur vision, E pour coller."],
          ["Ils jouent des tanks.", "Dominik, et cible leur [[backline]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Red puis tous les camps", "Vole les camps ennemis", "Tire de près"],
          mid: ["Obus pour finir", "Combats aux objectifs"],
          late: ["Reste au contact", "Fumée sur leur tireur"],
          keys: ["2 tirs puis recharge", "E : bondis", "A explose sur un mur"]
        },
        adv: {
          early: ["Full clear rapide", "Invade si sûr", "Vole ses camps"],
          mid: ["Percepteur en premier", "Skirmish aux crabes"],
          late: ["E vers la cible", "R pour finir"],
          keys: ["AA E AA", "A contre mur", "Dominik contre tanks"]
        }
      }
    }
  }
};
