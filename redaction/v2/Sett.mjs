export default {
  id: 'Sett',
  roles: {
    top: {
      identity: {
        deb: "Sett est un <b>bagarreur</b> simple et solide. Les coups qu'il reçoit remplissent une jauge : il la vide pour un <b>énorme coup de poing</b> avec un bouclier <kbd>Z</kbd>. Il attrape les ennemis de chaque côté pour les <b>étourdir</b> <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>soulève</b> un ennemi pour l'écraser sur ses alliés.",
        adv: "[[Bruiser]] d'[[all-in]] : «Roi de l'arène» alterne les poings (le droit plus fort) et régénère selon les PV manquants. «Rogne» : deux autos en % des PV max + [[MS]] vers les champions. «Coup cathartique» : bouclier + dégâts bruts au centre selon l'agressivité stockée. «Casse-tête» [[stun]] si des ennemis des deux côtés. «Le Clou du spectacle» : saisie et écrasement selon les PV de la cible. Sa [[win condition]] : gagner les échanges longs et R sur le tank vers leur [[backline]]."
      },
      spells: {
        P: {
          deb: ["Tes coups alternent gauche et droite ; le droit est plus fort. Quand tu as perdu des PV, tu en récupères plus vite.", "Fuir dès que tu es blessé : reste un peu, ta régénération augmente quand tu perds des PV."],
          adv: ["«Roi de l'arène» : punch droit renforcé, régénération selon PV manquants. Les [[trade]] longs te sont favorables.", "Couper les autos : enchaîne-les pour placer le punch droit, plus fort."],
          kw: ["Gauche puis droite", "Blessé : se soigne vite"]
        },
        A: {
          deb: ["Tes deux prochaines attaques font plus de dégâts selon la vie max de l'ennemi, et tu cours plus vite vers lui.", "La lancer loin de l'ennemi : la vitesse ne sert à rien."],
          adv: ["«Rogne» : deux autos renforcées + [[MS]] vers les champions. Ton approche.", "A pour fuir : la vitesse ne marche que vers un champion, garde-la pour l'approche."],
          kw: ["A : coups plus forts", "Cours vers lui"]
        },
        Z: {
          deb: ["Les coups que tu reçois remplissent ta jauge. Vide-la : un gros coup de poing devant toi, avec un bouclier. Vise avec le <b>centre</b> du coup.", "Le lancer avec une jauge vide : encaisse quelques coups avant."],
          adv: ["«Coup cathartique» : [[shield]] + dégâts (bruts au centre) selon l'agressivité. Lance-le après avoir encaissé.", "Z décentré : place l'ennemi au centre pour les dégâts bruts."],
          kw: ["Z : gros coup et bouclier", "Vise avec le centre"]
        },
        E: {
          deb: ["Tu attrapes les ennemis devant et derrière toi et les cognes ensemble. S'il y en a des deux côtés, ils sont <b>étourdis</b>, sinon seulement ralentis.", "La lancer avec des ennemis d'un seul côté."],
          adv: ["«Casse-tête» : [[stun]] si unités des deux côtés (sbires compris), sinon [[slow]]. Place un sbire derrière toi.", "E sans unité de l'autre côté : attends qu'un sbire passe derrière toi."],
          kw: ["E : cogne des deux côtés", "Les deux côtés : étourdit"]
        },
        R: {
          deb: ["Tu saisis un ennemi, sautes et l'écrases au sol. Les ennemis autour de l'atterrissage prennent de gros dégâts. Saisis le tank et écrase-le sur leur carry.", "Saisir un ennemi bas au milieu de ses alliés : finis-le seulement s'il est seul."],
          adv: ["«Le Clou du spectacle» : saisie + écrasement, dégâts de zone selon les PV de la cible. R sur leur [[frontline]] vers la [[backline]].", "R sur une cible fragile : prends le tank, ses PV font les dégâts de zone."],
          kw: ["R : soulève et écrase", "Le tank sur leur carry"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> pour courir vers lui, attaques. Place un sbire derrière toi et <kbd>E</kbd> pour l'étourdir. Après avoir pris des coups, <kbd>Z</kbd> avec le centre.",
        adv: "A → autos → E (deux côtés) → Z centré. R sur le tank → Z."
      },
      combos: [
        { n: 'Échange', k: 'A AA E Z', deb: "Coups forts, cogne, gros coup.", adv: "A → autos → E → Z." },
        { n: 'Engagement', k: 'R E Z', deb: "Saisis, cogne, gros coup.", adv: "R → E → Z." },
        { n: 'Contre', k: 'Z', deb: "Gros coup après avoir encaissé.", adv: "Z jauge pleine." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échange long : coups forts et gros coup."],
          ["Niveaux 4 à 6", "Étourdis-le avec un sbire derrière toi."],
          ["Niveau 6", "Ultime pour finir un échange."],
          ["Après 14:00", "Ultime sur leur tank vers leurs carrys."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] long, Z après avoir encaissé."],
          ["6 à 14", "R + [[tower dive]]."],
          ["14 à 25", "[[Engage]] R sur [[frontline]]."],
          ["25+", "[[Split push]] ou [[engage]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Attaque-le quand il prend un sbire, avec un sbire derrière toi."],
        ["Après un kill", "Pousse et prends des plaques."],
        ["Contre un adversaire à distance", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, puis premier objet.",
        weak: "Contre ceux qui le tiennent à distance.",
        list: [["Niveau 3", "Échanges forts"], ["Niveau 6", "Saisis et écrase"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance et ses dégâts fixes te font mal. Laisse la vague près de ta tour."],
          ["Teemo", "Il t'aveugle et te harcèle. Rogne pour courir vers lui quand l'aveuglement est en recharge."],
          ["Quinn", "Elle te harcèle et repousse. Cogne-la avec un sbire derrière toi."],
          ["Fiora", "Sa parade bloque ton étourdissement. Lance-le après sa parade."],
          ["Gwen", "Ses dégâts magiques ignorent ta solidité. Gros coup après avoir encaissé."]
        ],
        easy: [
          ["Darius", "Ses saignements remplissent ta jauge : esquive sa A et réponds par un Z centré."],
          ["Garen", "Il échange court : reste au contact, ta régénération gagne l'échange long."],
          ["Nasus", "Il est faible tôt : frappe-le à chaque sbire qu'il prend."],
          ["Malphite", "Ses dégâts sont faibles en ligne : échange long dès que son bouclier tombe."],
          ["Sion", "Il est lent et charge sa massue : étourdis-le avec E pour l'annuler."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton écrasement ne projette pas : engage, puis laisse-le enchaîner sur ton E."],
        ["Orianna", "Sa boule sur toi : saute avec R, son ultime regroupe ceux que tu écrases."],
        ["MissFortune", "Ton E les retient : écrase-les dans son cône d'ultime."],
        ["Lulu", "Son ultime te rend des PV et remplit ta jauge : fonce au milieu."]
      ],
      builds: [
        ["Pour les échanges", [3071], "Couperet noir : réduit l'armure en échange long, ton terrain."],
        ["Contre de gros dégâts", [3053, 6333], "Sterak et Danse de la mort : tu survis au burst et finis avec Z."],
        ["Pour tenir", [3065], "Visage spirituel : renforce ta passive et ton bouclier."],
        ["Contre des dégâts physiques", [3047], "Coques en acier : réduit les dégâts de leurs autos."]
      ],
      teamfight: "Saisis leur tank avec l'ultime et écrase-le sur leurs carrys. Reste au milieu pour encaisser, puis vide ta jauge avec un gros coup centré sur plusieurs ennemis. Étourdis ceux qui sont des deux côtés.",
      mistakes: {
        deb: [
          ["Gros coup jauge vide", "Encaisse d'abord pour remplir ta jauge."],
          ["Cogner un seul côté", "Il faut des ennemis des deux côtés pour étourdir."],
          ["Ultime sur un ennemi fragile au milieu", "Saisis le tank, écrase-le sur eux."]
        ],
        adv: [
          ["Z décentré", "Le centre fait des dégâts bruts : vise-le sur le carry."],
          ["Couper les autos", "Le punch droit fait plus : enchaîne deux autos avant de bouger."],
          ["Fuir blessé", "Tu régénères vite : recule un peu, puis reviens."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Rogne pour courir vers eux, avec le Flash si besoin."],
          ["Ils jouent groupés.", "Ultime sur leur tank, atterris au milieu d'eux."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "A pour le [[MS]], et coques ou bottes de vitesse."],
          ["Ils ont des tanks.", "Couperet noir puis R sur eux pour les dégâts de zone."]
        ]
      },
      compact: {
        deb: {
          early: ["Échanges longs", "Sbire derrière pour étourdir", "Gros coup après les coups"],
          mid: ["Ultime pour finir", "Pousse après un kill"],
          late: ["Tank écrasé sur eux", "Gros coup centré"],
          keys: ["Z : gros coup, bouclier", "E : cogne des deux côtés", "R : soulève et écrase"]
        },
        adv: {
          early: ["Trade long", "Couperet en premier", "Z jauge pleine"],
          mid: ["R et tower dive", "Engage frontline"],
          late: ["R vers la backline", "Split push"],
          keys: ["Centre du Z : brut", "Punch droit fort", "Visage pour la régén"]
        }
      }
    }
  }
};
