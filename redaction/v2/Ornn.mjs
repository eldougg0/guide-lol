export default {
  id: 'Ornn',
  roles: {
    top: {
      identity: {
        deb: "Ornn est un <b>tank</b> forgeron. Il peut <b>acheter ses objets n'importe où</b> sur la carte, et plus tard il <b>améliore les objets de ses alliés</b>. Il fonce contre les murs pour projeter les ennemis en l'air <kbd>E</kbd> et invoque un bélier de feu géant avec son ultime <kbd>R</kbd>.",
        adv: "Tank d'[[engage]] et de [[scaling]] : «Forgeron ambulant» achète partout et améliore les objets alliés (chefs-d'œuvre). «Fournaise» rend les ennemis fragiles (prochain coup = [[knock-up]] ou dégâts), «Ruée ardente» [[knock-up]] contre un mur ou une colonne de lave. «Appel du dieu de la forge» : [[slow]] puis [[knock-up]] avec sa ruée. Sa [[win condition]] : tenir la ligne, puis [[engage]] R en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tu peux acheter tes objets sans rentrer à la base. Plus tard, tu améliores aussi les objets de tes alliés.", "Rentrer à la base pour acheter : tu perds du temps, forge sur place."],
          adv: ["«Forgeron ambulant» : achat partout (temps de forge), bonus de résistances, chefs-d'œuvre alliés au niveau 13+. Reste en ligne plus longtemps.", "Oublier de forger quand tu as l'or : forge dès que la vague est loin."],
          kw: ["Achète partout", "Améliore les objets alliés"]
        },
        A: {
          deb: ["Tu frappes le sol : une fissure ralentit et laisse une colonne de lave au bout. Tu peux foncer contre cette colonne avec ta ruée.", "Lancer la colonne loin de la cible : pose-la derrière elle pour la ruée."],
          adv: ["«Fracture magmatique» : [[slow]] et colonne de lave, terrain utilisable par E. A → E sur la colonne = [[knock-up]].", "A sans E prêt : la colonne ne sert pas, attends sa recharge."],
          kw: ["A : fissure et colonne", "Ralentit sur la ligne"]
        },
        Z: {
          deb: ["Tu crache des flammes en avançant ; les ennemis touchés deviennent fragiles. Ta prochaine attaque sur eux les projette en l'air ou fait plus mal.", "Ne pas attaquer après la flamme : attaque tout de suite pour projeter."],
          adv: ["«Fournaise» : rend fragile, auto suivante = [[knock-up]] / dégâts bonus. Ton [[trade]] principal.", "Z puis recul : la fragilité est perdue, attaque d'abord."],
          kw: ["Z : rend fragile", "Puis attaque"]
        },
        E: {
          deb: ["Tu fonces dans une direction. Si tu percutes un mur (ou ta colonne), les ennemis autour sont projetés en l'air.", "Foncer sans mur ni colonne : pas de projection, vise un mur."],
          adv: ["«Ruée ardente» : [[knock-up]] de zone à l'impact contre un terrain, détruit la colonne. A → E, ou E contre un mur.", "E pour entrer sans terrain : peu d'effet, pose la colonne avant."],
          kw: ["E : fonce contre un mur", "Projette en l'air"]
        },
        R: {
          deb: ["Tu invoques un bélier de feu qui revient vers toi en ralentissant les ennemis. Relance pour foncer dessus : il repart et projette les ennemis en l'air.", "Ne pas relancer : tu perds la projection, fonce dessus."],
          adv: ["«Appel du dieu de la forge» : [[slow]] + fragilité, puis relance (ruée + [[knock-up]] de tous sur le trajet). [[Engage]] de longue portée.", "R mal orienté : la relance part de côté, vise vers leur groupe."],
          kw: ["R : bélier de feu", "Relance : projette"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> pour poser la colonne, <kbd>E</kbd> pour foncer dessus. <kbd>Z</kbd> puis attaque pour projeter. Dans les combats : <kbd>R</kbd>, puis relance quand le bélier te rejoint.",
        adv: "A → E (colonne) → Z → auto. R → relance au contact."
      },
      combos: [
        { n: 'Échange', k: 'A E Z AA', deb: "Colonne, ruée dessus, flammes, attaque.", adv: "A → E → Z → auto." },
        { n: 'Engagement', k: 'R R', deb: "Bélier, puis relance pour foncer.", adv: "R → R." },
        { n: 'Contrôle', k: 'Z AA', deb: "Flammes, attaque.", adv: "Z → auto." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires, échanges courts."],
          ["Niveaux 4 à 6", "Achète tes objets sans rentrer."],
          ["Niveau 6", "Bélier dans les combats."],
          ["Après 14:00", "Améliore les objets alliés et engage."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[trade]] A → E."],
          ["6 à 14", "R pour [[drake]]."],
          ["14 à 25", "Chefs-d'œuvre, [[engage]]."],
          ["25+", "R sur le groupe."]
        ]
      },
      waves: [
        ["Pour rester en ligne", "Achète sans rentrer."],
        ["Contre un adversaire plus fort", "Laisse la vague près de ta tour."],
        ["Avant un dragon", "Pousse et rejoins."]
      ],
      spikes: {
        strong: "Niveau 6, puis niveau 13 (objets alliés).",
        weak: "Contre les champions qui le harcèlent.",
        list: [["Niveau 6", "Bélier de feu"], ["Premier objet", "Solide", 6665], ["Deux objets", "Dégâts de zone", 3068], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Vayne", "Ses dégâts fixes ignorent ton armure et elle te tient à distance. Laisse la vague près de ta tour et achète sans rentrer."],
          ["Fiora", "Ses coups fixes te font mal et sa parade bloque ta projection. Projette-la après sa parade pour couper son combo."],
          ["Gwen", "Ses dégâts magiques te font fondre et sa brume bloque ta ruée. Échanges courts, puis recule."],
          ["Teemo", "Il te harcèle de loin et t'aveugle. Forge sur place pour rester en ligne et attends ton jungler."],
          ["Kayle", "Elle devient très forte plus tard. Écrase-la tôt avec colonne et ruée."]
        ],
        easy: [
          ["Malphite", "Ses dégâts sont faibles en ligne : farme tranquillement et forge sur place."],
          ["Sion", "Il est lent : colonne et ruée pendant sa charge pour la couper."],
          ["Garen", "Il doit venir au contact : flammes, puis attaque pour le projeter."],
          ["Nasus", "Il est faible tôt : échanges courts pour l'empêcher de farmer."],
          ["Sett", "Tu le tiens à distance avec la fissure et le ralentissement."]
        ]
      },
      synergy: [
        ["Orianna", "Elle attache sa sphère sur toi et ultime quand tu arrives."],
        ["Yasuo", "Il enchaîne son ultime sur ta projection."],
        ["MissFortune", "Tes projections retiennent les ennemis dans son cône."],
        ["Kaisa", "Elle saute sur les cibles que tu projettes."]
      ],
      builds: [
        ["Pour tenir", [6665], "Jak'Sho : très solide dans les combats longs."],
        ["Pour les dégâts de zone", [3068], "Égide solaire : brûle autour de toi."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte épineuse et Coques en acier."],
        ["Contre des mages", [4401, 3111], "Force de la nature et Sandales de Mercure."]
      ],
      teamfight: "Lance ton bélier de loin vers leur groupe, puis relance quand il te rejoint pour les projeter. Ensuite, flammes et attaques sur ceux qui sont fragiles. Reste devant ton équipe et colonne plus ruée sur ceux qui plongent sur ton carry.",
      mistakes: {
        deb: [
          ["Oublier de relancer le bélier", "La relance projette les ennemis : fonce dessus."],
          ["Rentrer pour acheter", "Tu peux forger sur place : reste en ligne."],
          ["Ruée sans mur ni colonne", "Pose la colonne avant, ou fonce contre un mur."]
        ],
        adv: [
          ["Oublier les chefs-d'œuvre", "Au niveau 13, améliore les objets de tes alliés."],
          ["R mal orienté", "Place-le pour que la relance traverse leur groupe."],
          ["Z puis recul", "Attaque la cible fragile tout de suite."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler en ligne.", "Forge sur place et attends ton jungler."],
          ["Ils jouent groupés.", "Bélier et relance au milieu."]
        ],
        adv: [
          ["Ils ont des dégâts fixes.", "Échanges courts : ton armure ne les réduit pas."],
          ["Ils ont du [[dive]].", "A → E pour [[peel]] ton carry."]
        ]
      },
      compact: {
        deb: {
          early: ["Achève les sbires", "Colonne puis ruée", "Achète sans rentrer"],
          mid: ["Bélier en combat", "Relance pour projeter"],
          late: ["Améliore les objets alliés", "Engage avec le bélier"],
          keys: ["E : fonce contre un mur", "Z : rend fragile", "R : bélier de feu"]
        },
        adv: {
          early: ["Trade A puis E", "Farm en sécurité", "Jak'Sho en premier"],
          mid: ["R au drake", "Chefs-d'œuvre niveau 13"],
          late: ["R sur le groupe", "Peel ton carry"],
          keys: ["Fragile : auto projette", "Cotte contre AD", "Forge sans rentrer"]
        }
      }
    }
  }
};
