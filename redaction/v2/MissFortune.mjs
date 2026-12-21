export default {
  id: 'MissFortune',
  roles: {
    adc: {
      identity: {
        deb: "Miss Fortune est une <b>tireuse</b> simple et forte en ligne. Ses attaques font plus mal quand elle <b>change de cible</b>, et sa balle <kbd>A</kbd> rebondit sur l'ennemi derrière la première cible. Son ultime <kbd>R</kbd> est une <b>pluie de balles</b> en cône : dans un combat groupé, il peut tout raser.",
        adv: "[[ADC]] de [[lane bully]] et de [[teamfight]] : «Cœur volage» récompense le changement de cible, «Doublé» rebondit et peut [[crit]] la seconde cible (fort quand le sbire meurt). «Barrage de plomb» est un cône de canalisation énorme mais interrompable. Sa [[win condition]] : [[snowball]] en ligne, puis R sur une équipe immobilisée par ses alliés."
      },
      spells: {
        P: {
          deb: ["Ta première attaque sur une nouvelle cible fait plus de dégâts. Alterne entre le champion ennemi et les sbires.", "Taper toujours le même sbire : tu perds le bonus."],
          adv: ["«Cœur volage» : bonus sur chaque nouvelle cible. En ligne, auto le support puis le tireur ; en [[last hit]], alterne les sbires.", "Rester sur une seule cible en duel : moins de dégâts."],
          kw: ["Nouvelle cible : bonus", "Alterne tes cibles"]
        },
        A: {
          deb: ["Tu tires une balle sur une cible, qui rebondit sur l'ennemi derrière. Vise un sbire presque mort avec le tireur ennemi derrière : le rebond lui fait très mal.", "La tirer directement sur le champion quand un sbire bas est juste devant lui."],
          adv: ["«Doublé» : rebond sur la cible la plus proche derrière, bonus si le premier coup tue. Ton [[poke]] principal en ligne via un sbire bas.", "Rebond qui part sur un sbire : regarde l'angle avant de tirer."],
          kw: ["A : rebondit derrière", "Sbire bas : gros rebond"]
        },
        Z: {
          deb: ["Tu cours plus vite quand on ne te tape pas. Active-la pour attaquer beaucoup plus vite pendant un moment.", "L'activer quand tu ne peux pas attaquer."],
          adv: ["«Fanfaronne» : [[MS]] passive hors combat, AS active ; «Cœur volage» réduit sa recharge. Active-la au début d'un [[trade]] ou sur une tour.", "Activer Z pour fuir : c'est de la vitesse d'attaque, pas de la vitesse de course."],
          kw: ["Z : attaque plus vite", "Vitesse hors combat"]
        },
        E: {
          deb: ["Une pluie de balles sur une zone ralentit les ennemis et révèle l'endroit. Lance-la pour ralentir celui qui fuit ou pour voir dans un buisson.", "La lancer juste pour faire des dégâts sur les sbires."],
          adv: ["«Pluie de balles» : zone de [[slow]] et de vision. Prépare R (les ennemis ne sortent pas du cône) et [[peel]] contre les plongeurs.", "E gâchée en [[waveclear]] : plus de [[slow]] contre l'[[engage]]."],
          kw: ["E : zone qui ralentit", "Révèle les buissons"]
        },
        R: {
          deb: ["Pendant quelques secondes, tu tires des vagues de balles dans un cône devant toi. Ne bouge pas, sinon il s'arrête. Lance-le quand les ennemis sont groupés et ne peuvent pas te toucher.", "Le lancer quand un ennemi peut t'étourdir : le tir s'arrête aussitôt."],
          adv: ["«Barrage de plomb» : canalisation en cône, chaque vague peut [[crit]]. Combo avec les [[CC]] de zone de tes alliés ; Flash avant pour un meilleur angle.", "R dans le champ d'un [[stun]] adverse prêt : interrompu."],
          kw: ["R : cône de balles", "Ne bouge pas pendant"]
        }
      },
      links: {
        deb: "En ligne : <kbd>A</kbd> sur un sbire presque mort, le rebond touche le tireur. En combat : attends que ton équipe immobilise les ennemis, <kbd>E</kbd> pour les ralentir, puis <kbd>R</kbd> sans bouger.",
        adv: "A via sbire bas → auto (nouvelle cible) → Z pour le [[trade]]. En [[teamfight]] : E → R derrière un [[CC]] de zone allié, Flash pour l'angle."
      },
      combos: [
        { n: 'Harcèlement', k: 'A AA', deb: "Balle rebondie, puis attaque sur le tireur.", adv: "A via sbire bas → auto." },
        { n: 'Échange', k: 'AA Z A AA', deb: "Attaque, Z, balle, attaque.", adv: "Auto → Z → A → auto." },
        { n: 'Combat', k: 'E R', deb: "Zone qui ralentit, puis pluie de balles.", adv: "E → R." },
        { n: 'Angle', k: 'FL R', deb: "Saut, puis pluie de balles.", adv: "Flash → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Balle sur un sbire bas, le rebond touche le tireur."],
          ["Niveaux 4 à 6", "Avec ton support, attaque quand leur tireur prend un sbire."],
          ["Niveau 6", "Pluie de balles si les deux ennemis sont immobilisés."],
          ["Après 14:00", "Reste avec ton équipe, ultime dans les combats groupés."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]] : A rebondie, [[trade]] court."],
          ["6 à 14", "R sur les [[engage]] du support, [[dragon]]."],
          ["14 à 25", "[[Teamfight]] autour des [[objectif]]."],
          ["25+", "R derrière les [[CC]] de zone alliés."]
        ]
      },
      waves: [
        ["Pour harceler", "Laisse un sbire bas devant leur tireur et tire ta balle dessus."],
        ["Avec un support agressif", "Pousse pour qu'il puisse engager près de leur tour."],
        ["Après un kill", "Pousse et prends des plaques de tour."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6 en ligne, puis dans les combats groupés.",
        weak: "Contre les plongeurs qui arrêtent son ultime.",
        list: [["Niveau 2", "Échanges forts"], ["Premier objet", "Gros dégâts tôt", 6676], ["Deux objets", "Létalité", 3142], ["Trois objets", "Contre l'armure", 6694]]
      },
      matchups: {
        hard: [
          ["Draven", "Il gagne les échanges longs et sa hache punit ta balle. Joue derrière tes sbires et ne tire ta balle que via un sbire bas."],
          ["Caitlyn", "Sa portée te touche avant ta balle. Laisse-la pousser et attends ton support pour engager."],
          ["Samira", "Son mur bloque ta balle et ton ultime. Lance l'ultime après son mur, pas avant."],
          ["Sivir", "Son bouclier de sort annule ta balle. Fais-lui lancer son bouclier sur autre chose avant."],
          ["Yasuo", "Son mur de vent bloque ta balle et ton ultime. Attends son mur avant ton ultime."]
        ],
        easy: [
          ["Jinx", "Elle est lente au début : balle rebondie et échanges courts."],
          ["KogMaw", "Fragile et sans saut : ta balle le punit."],
          ["Aphelios", "Il n'a pas de saut : écrase-le en ligne."],
          ["Kaisa", "Elle est faible avant son premier objet : harcèle-la."],
          ["Twitch", "Il est fragile en ligne et sans saut."]
        ]
      },
      synergy: [
        ["Leona", "Son ultime immobilise toute une zone : ta pluie de balles tombe dessus."],
        ["Amumu", "Son ultime fige les ennemis : ton ultime fait tous ses dégâts."],
        ["Nautilus", "Son crochet et son ultime t'ouvrent des échanges faciles en ligne."],
        ["Rell", "Elle groupe les ennemis : ton cône les touche tous."]
      ],
      builds: [
        ["Contre des équipes fragiles", [6676, 3142], "Percepteur et Youmuu : tes balles tuent vite les ennemis bas."],
        ["Contre l'armure", [6694], "Rancune de Serylda : perce l'armure et ralentit."],
        ["Pour les coups critiques", [3031], "Lame d'infini : ton ultime peut faire des coups critiques."],
        ["Contre les tanks", [3036], "Salutations de Dominik : plus de dégâts sur les gros PV."]
      ],
      teamfight: "Reste derrière ton équipe et attends que ton support ou ton jungler immobilise plusieurs ennemis. Lance la zone pour les ralentir, puis l'ultime sans bouger. Si un plongeur arrive sur toi, attaque-le avant de lancer l'ultime.",
      mistakes: {
        deb: [
          ["Lancer l'ultime quand un ennemi peut t'étourdir", "Il s'arrête : attends que ses immobilisations soient utilisées."],
          ["Bouger pendant l'ultime", "Il s'arrête : reste immobile jusqu'à la fin."],
          ["Tirer la balle droit sur le champion", "Vise un sbire bas devant lui : le rebond fait plus mal."]
        ],
        adv: [
          ["R sans [[CC]] allié", "Les ennemis sortent du cône : attends un [[engage]]."],
          ["Rester sur une cible", "«Cœur volage» veut des nouvelles cibles."],
          ["Ignorer les murs", "Mur de vent et mur de Samira bloquent ta balle et ton R."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi pendant ton ultime.", "Garde la zone pour les ralentir, puis ultime une fois à l'abri."],
          ["Ils ont des murs ou des boucliers de sort.", "Attends qu'ils les utilisent avant ton ultime."]
        ],
        adv: [
          ["Ils ont des [[stun]] en point-and-click.", "R seulement après leur utilisation."],
          ["Ils jouent à distance.", "Flash → R sur leur [[backline]] quand ton équipe [[engage]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Balle via un sbire bas", "Alterne tes cibles", "Attaque avec ton support"],
          mid: ["Ultime sur ennemis immobilisés", "Ne bouge pas pendant"],
          late: ["Reste derrière ton équipe", "Zone puis ultime"],
          keys: ["A : rebondit derrière", "E : ralentit la zone", "R : cône, reste immobile"]
        },
        adv: {
          early: ["Lane bully niveau 2", "A via sbire bas", "Z au début du trade"],
          mid: ["R sur les engages", "Percepteur puis Youmuu"],
          late: ["Flash puis R", "R après leurs stun"],
          keys: ["Murs bloquent ta balle", "E prépare le R", "Change de cible souvent"]
        }
      }
    }
  }
};
