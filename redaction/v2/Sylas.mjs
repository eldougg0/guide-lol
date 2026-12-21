export default {
  id: 'Sylas',
  roles: {
    top: {
      identity: {
        deb: "Sylas est un <b>combattant mage</b> armé de chaînes. Après chaque sort, sa prochaine attaque frappe <b>tout autour</b> de lui. Il ralentit avec ses chaînes croisées <kbd>A</kbd>, se soigne en sautant sur un ennemi <kbd>Z</kbd> et se rapproche avec <kbd>E</kbd>. Son ultime <kbd>R</kbd> <b>vole l'ultime</b> d'un ennemi.",
        adv: "[[Bruiser]] AP de [[skirmish]] : «Volée de pétricite» renforce une auto en zone après chaque sort. «Régicide» soigne selon les PV manquants : ton [[sustain]] d'échange. Évasion / Enlèvement donne un dash puis une chaîne qui rapproche. «Détournement» vole un ultime, souvent celui d'un tank. Sa [[win condition]] : gagner les échanges longs en alternant sort et auto, puis voler un ultime de [[engage]]."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, ta prochaine attaque frappe tout autour de toi avec tes chaînes. Alterne toujours : sort, attaque, sort, attaque.", "Lancer tous tes sorts d'un coup : place une attaque entre chaque sort."],
          adv: ["«Volée de pétricite» : charge par sort, auto de zone qui consomme une charge. Base de ton [[trade]].", "Enchaîner les sorts sans auto : tu perds la moitié de tes dégâts."],
          kw: ["Sort puis attaque", "Alterne toujours"]
        },
        A: {
          deb: ["Tes chaînes se croisent sur une zone : elles blessent et ralentissent, puis le centre explose. Vise pour qu'il soit au centre.", "La lancer à côté de lui : vise le croisement sur lui."],
          adv: ["«Croix du forçat» : [[slow]] puis explosion au croisement. [[Waveclear]] et [[poke]].", "A sans viser l'explosion : centre-la sur sa trajectoire."],
          kw: ["A : chaînes en croix", "Centre sur lui"]
        },
        Z: {
          deb: ["Tu sautes sur un ennemi et le frappes. Contre un champion, tu te soignes, plus encore si tu es bas.", "La lancer en premier quand tu es plein : garde-la pour quand tu es blessé."],
          adv: ["«Régicide» : saut ciblé, soin selon PV manquants. Ton outil de fin d'échange et de survie.", "Z d'ouverture : garde-la pour la fin, quand tu es bas."],
          kw: ["Z : saut qui soigne", "Quand tu es blessé"]
        },
        E: {
          deb: ["Tu bondis dans une direction, puis tu peux relancer pour lancer tes chaînes et te rapprocher de l'ennemi touché.", "Utiliser les deux parties pour attaquer sans fuite : garde le bond pour esquiver."],
          adv: ["Évasion / Enlèvement : dash puis chaîne qui te tire et étourdit brièvement. [[Engage]] ou esquive.", "Chaîne à travers les sbires : elle s'arrête sur le premier touché."],
          kw: ["E : bond puis chaîne", "Garde le bond"]
        },
        R: {
          deb: ["Tu voles l'ultime d'un ennemi et tu peux le lancer toi-même. Choisis un ultime puissant, souvent celui d'un tank.", "Voler un ultime inutile : regarde les ultimes ennemis et choisis le plus fort."],
          adv: ["«Détournement» : vol d'ultime, recharge propre à l'ultime volé. Priorité aux [[engage]] de zone.", "Voler en début de combat sans plan : vole avant, lance au bon moment."],
          kw: ["R : vole un ultime", "Choisis le plus fort"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur l'ennemi, attaque. <kbd>E</kbd> pour te rapprocher, attaque. Quand tu es blessé, <kbd>Z</kbd> puis attaque.",
        adv: "A → auto → E (chaîne) → auto → Z bas en PV → auto. R : vole l'ultime de leur tank."
      },
      combos: [
        { n: 'Échange', k: 'A AA Z AA', deb: "Chaînes, coup, saut, coup.", adv: "A → auto → Z → auto." },
        { n: 'Engagement', k: 'E AA A AA', deb: "Chaîne, coup, croix, coup.", adv: "E (stun) → auto → A → auto." },
        { n: 'Vol', k: 'R', deb: "Vole l'ultime du tank.", adv: "R sur l'[[engage]] ennemi." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Alterne sort et attaque dans chaque échange."],
          ["Niveaux 4 à 6", "Saut pour te soigner à la fin."],
          ["Niveau 6", "Vole l'ultime de ton adversaire."],
          ["Après 14:00", "Vole l'ultime d'un tank et engage."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] long, Z en fin d'échange."],
          ["6 à 14", "R volé, [[skirmish]] avec le jungler."],
          ["14 à 25", "[[Flank]] et ultime de zone volé."],
          ["25+", "[[Engage]] à l'ultime volé."]
        ]
      },
      waves: [
        ["Pour échanger", "Chaînes quand il prend un sbire, puis attaque."],
        ["Contre un combattant fort", "Laisse la vague près de ta tour."],
        ["Après un kill", "Pousse avec les chaînes."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Niveaux 1 à 3 contre les combattants.",
        list: [["Niveau 6", "Vol d'ultime"], ["Premier objet", "Saut en plus", 3152], ["Deux objets", "Burst", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Darius", "Il te punit en échange long. Échanges courts et Z pour fuir ses saignements."],
          ["Fiora", "Sa parade bloque ta chaîne. Lance-la après sa parade."],
          ["Irelia", "Elle te dépasse en duel. Laisse la vague et vole son ultime."],
          ["Renekton", "Il gagne les premiers échanges. Farm à la tour jusqu'au niveau 6."],
          ["Olaf", "Il ignore tes ralentissements en ultime. Recule pendant son ultime."]
        ],
        easy: [
          ["Malphite", "Son ultime est excellent : vole-le pour les combats."],
          ["Sion", "Il est lent : échange long et vole sa charge."],
          ["Ornn", "Son ultime est fort : vole-le et engage."],
          ["Kennen", "Son ultime est de zone : vole-le."],
          ["Gragas", "Il est lent tôt : échange long et vole son baril."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène enferme : tu frappes en zone dedans."],
        ["LeeSin", "Il renvoie l'ennemi vers toi : chaîne et coups."],
        ["Amumu", "Son ultime les tient : ultime volé dessus."],
        ["Orianna", "Sa boule sur toi : tu l'emmènes au milieu."]
      ],
      builds: [
        ["Pour l'engage", [3152], "Ceinture-roquette Hextech : saut en plus et burst."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre : dégâts magiques renforcés."],
        ["Contre des combattants", [3157, 3047], "Sablier et Coques : survie au combat."],
        ["Contre des tanks", [3135], "Bâton du vide : pénétration magique."]
      ],
      teamfight: "Vole l'ultime le plus fort avant le combat. Entre par le côté avec la chaîne, frappe en zone après chaque sort, et lance l'ultime volé sur le groupe.",
      mistakes: {
        deb: [
          ["Enchaîner les sorts sans attaquer", "Tu perds tes coups de zone : attaque entre chaque sort."],
          ["Saut en premier", "Il soigne plus quand tu es bas : garde-le pour la fin."],
          ["Voler un ultime inutile", "Choisis celui d'un tank ou de zone."]
        ],
        adv: [
          ["Chaîne dans les sbires", "Elle s'arrête au premier : vise une ligne claire."],
          ["Bond gaspillé en attaque", "Tu n'as plus d'esquive : garde-le contre leur [[CC]]."],
          ["R lancé tout de suite", "Vole avant et garde-le pour le vrai combat."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te punir en échange long.", "Échanges courts et saut pour fuir."],
          ["Ils ont un gros ultime.", "Vole-le avant le combat."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "Garde le bond pour esquiver."],
          ["Ils ont des tanks.", "Bâton du vide et ultime volé."]
        ]
      },
      compact: {
        deb: {
          early: ["Sort puis attaque", "Saut quand tu es blessé", "Chaînes sur sa route"],
          mid: ["Vole un ultime", "Pousse après un kill"],
          late: ["Ultime de tank volé", "Entre par le côté"],
          keys: ["Z : saut qui soigne", "E : bond puis chaîne", "R : vole un ultime"]
        },
        adv: {
          early: ["Trade long", "Z en fin d'échange", "Auto après chaque sort"],
          mid: ["Skirmish avec jungler", "Ceinture-roquette en premier"],
          late: ["Flank par le côté", "Engage à l'ultime volé"],
          keys: ["Auto de zone", "Chaîne en ligne claire", "Vol d'engage de zone"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Sylas au milieu est un <b>assassin mage</b>. Il harcèle avec ses chaînes croisées <kbd>A</kbd>, saute sur les mages pour se soigner <kbd>Z</kbd> et s'approche avec <kbd>E</kbd>. Son ultime <kbd>R</kbd> vole l'ultime ennemi, souvent pour <b>tuer</b> leur carry.",
        adv: "Sylas mid : contre les mages, son Z et son E lui donnent un fort [[all-in]] niveau 6. Il [[roam]] pour voler des ultimes de zone et [[snowball]]. Sa [[win condition]] : gagner la ligne contre les mages immobiles, puis [[pick]] des carrys avec E et l'ultime volé."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, ton attaque suivante frappe autour de toi. Contre un mage, approche-toi pour placer ces coups.", "Rester loin du mage : approche-toi pour placer tes coups renforcés."],
          adv: ["«Volée de pétricite» : contre les mages, ton [[burst]] au contact. Une auto entre chaque sort.", "Combo à distance : tu perds tes autos renforcées, rapproche-toi."],
          kw: ["Coups renforcés au contact", "Approche-toi du mage"]
        },
        A: {
          deb: ["Tes chaînes harcèlent le mage et ralentissent. Le croisement fait plus de dégâts.", "Harceler sans gérer ton mana : garde-en pour le combo."],
          adv: ["«Croix du forçat» : [[poke]] et [[waveclear]] en mid, [[slow]] pour lancer E.", "A en [[poke]] avec un mana bas : garde du mana pour E et Z."],
          kw: ["A : harcèle le mage", "Garde du mana"]
        },
        Z: {
          deb: ["Tu sautes sur le mage et tu te soignes. C'est un saut ciblé : il ne peut pas l'esquiver.", "Sauter sur un mage plein : attends qu'il soit à moitié vie."],
          adv: ["«Régicide» : saut ciblé imparable, soin selon PV manquants. Exécute le mage bas.", "Z quand il a son bouclier ou son étourdissement : attends sa recharge."],
          kw: ["Z : saut ciblé imparable", "Sur le mage blessé"]
        },
        E: {
          deb: ["Le bond esquive, la chaîne te rapproche du mage. Lance la chaîne quand il a utilisé son sort de contrôle.", "Chaîne dans les sbires : vise une ligne claire."],
          adv: ["Évasion / Enlèvement : dash d'esquive puis chaîne d'[[engage]]. Esquive son [[CC]] avant.", "Chaîne avant son [[CC]] : esquive d'abord avec le bond."],
          kw: ["E : esquive puis chaîne", "Après son contrôle"]
        },
        R: {
          deb: ["Tu voles l'ultime du mage d'en face et tu le lui renvoies. Choisis le plus utile.", "Le voler et l'oublier : relance-le sur lui ou sur le prochain combat."],
          adv: ["«Détournement» : vole un ultime de mage, [[roam]] pour en voler d'autres.", "Garder un ultime volé faible : va en voler un plus fort."],
          kw: ["R : vole son ultime", "Roam pour d'autres"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour esquiver son sort, puis relance pour te rapprocher. <kbd>A</kbd>, attaque, <kbd>Z</kbd>, attaque.",
        adv: "E dash (esquive) → chaîne → auto → A → auto → Z → auto. R volé pour finir."
      },
      combos: [
        { n: 'All-in', k: 'E A Z R', deb: "Chaîne, croix, saut, ultime.", adv: "E → auto → A → auto → Z → R." },
        { n: 'Harcèlement', k: 'A AA', deb: "Croix, coup.", adv: "A → auto si au contact." },
        { n: 'Esquive', k: 'E', deb: "Bond pour esquiver.", adv: "Dash sur son [[CC]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle le mage avec les chaînes."],
          ["Niveaux 4 à 6", "Approche-toi quand son sort est en recharge."],
          ["Niveau 6", "Vole son ultime et engage."],
          ["Après 14:00", "Va voler des ultimes et attrape leur carry."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, [[all-in]] niveau 6."],
          ["6 à 14", "[[Roam]] et vol d'ultimes."],
          ["14 à 25", "[[Pick]] avec E et R volé."],
          ["25+", "[[Flank]] sur la [[backline]]."]
        ]
      },
      waves: [
        ["Contre un mage", "Pousse et harcèle, il ne peut pas répondre."],
        ["Avant un roam", "Pousse avec les chaînes."],
        ["Contre un assassin", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les mages avec beaucoup de contrôle.",
        list: [["Niveau 6", "Vol d'ultime"], ["Premier objet", "Saut en plus", 3152], ["Deux objets", "Burst", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Cassiopeia", "Elle te ralentit et t'empoisonne. Attends son regard avant d'engager."],
          ["Kassadin", "Il résiste à tes sorts. Pousse et roam avant son niveau 16."],
          ["Galio", "Il résiste à la magie et te provoque. Échange court et roam."],
          ["Malzahar", "Son ultime t'empêche d'agir. Engage quand il est en recharge."],
          ["Yasuo", "Son mur bloque ta chaîne. Lance-la après son mur."]
        ],
        easy: [
          ["Lux", "Elle est immobile : esquive son étourdissement et saute sur elle."],
          ["Xerath", "Il est fragile : chaîne après son étourdissement."],
          ["Velkoz", "Son ultime est fort : vole-le et saute sur lui."],
          ["Annie", "Son ours est fort : vole son ultime."],
          ["Orianna", "Son ultime est excellent : vole-le pour les combats."]
        ]
      },
      synergy: [
        ["Nocturne", "Il plonge : tu suis avec la chaîne."],
        ["Rengar", "Il attrape le carry : tu finis avec le saut."],
        ["Leona", "Son étourdissement tient : tout ton combo."],
        ["Galio", "Son ultime te suit sur la cible."]
      ],
      builds: [
        ["Pour l'engage", [3152], "Ceinture-roquette Hextech : saut et burst."],
        ["Contre des mages fragiles", [4645], "Flamme-ombre : dégâts renforcés sur les cibles basses."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie à leur combo."],
        ["Contre de la résistance magique", [3135, 3089], "Bâton du vide et Rabadon : dégâts en fin de partie."]
      ],
      teamfight: "Vole l'ultime le plus fort avant. Contourne, esquive leur contrôle avec le bond, chaîne sur leur carry, puis saut et ultime volé.",
      mistakes: {
        deb: [
          ["Rester loin du mage", "Tes coups renforcés sont au contact : approche-toi."],
          ["Saut sur un mage plein", "Il soigne peu : attends qu'il soit à moitié vie."],
          ["Oublier l'ultime volé", "Il est puissant : relance-le au bon moment."]
        ],
        adv: [
          ["Chaîne avant son CC", "Il te contrôle : esquive d'abord avec le bond."],
          ["Mana vidé en poke", "Pas de combo : garde du mana pour E et Z."],
          ["Rester en ligne", "Tu perds des ultimes à voler : [[roam]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'étourdir.", "Garde le bond pour esquiver."],
          ["Ils ont un gros ultime.", "Vole-le avant le combat."]
        ],
        adv: [
          ["Ils ont de la résistance magique.", "Bâton du vide tôt."],
          ["Ils ont du [[burst]].", "Sablier de Zhonya."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle le mage", "Mana pour le combo", "Approche après son sort"],
          mid: ["Vole son ultime", "Va aider les lignes"],
          late: ["Attrape leur carry", "Esquive avec le bond"],
          keys: ["Z : saut ciblé imparable", "E : esquive puis chaîne", "R : vole son ultime"]
        },
        adv: {
          early: ["Poke A", "All-in niveau 6", "Dash sur son CC"],
          mid: ["Roam et vol", "Ceinture-roquette en premier"],
          late: ["Pick au E", "Flank sur la backline"],
          keys: ["Z exécute le mage", "Ultime de zone volé", "Auto entre sorts"]
        }
      }
    }
  }
};
