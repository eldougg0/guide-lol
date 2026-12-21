export default {
  id: 'Samira',
  roles: {
    adc: {
      identity: {
        deb: "Samira est une <b>tireuse</b> qui aime le <b>contact</b>. En alternant ses attaques et ses sorts, elle monte un <b>style</b> de E à S. Au style S, son ultime <kbd>R</kbd> tire une <b>pluie de balles</b> tout autour d'elle. Son tourbillon <kbd>Z</kbd> <b>détruit les projectiles</b> ennemis.",
        adv: "[[ADC]] d'[[all-in]] : «Élan téméraire» monte le style en alternant actions différentes, dash auto sur les cibles [[CC]]. «Charge sauvage» traverse une cible (reset au kill), «Tourbillon de lame» détruit les projectiles. «Gâchette infernale» n'est disponible qu'au style S. Sa [[win condition]] : entrer après le [[CC]] de son support et enchaîner les kills (reset E)."
      },
      spells: {
        P: {
          deb: ["Chaque action différente (attaque, A, Z, E) fait monter ton style. Au maximum (S), ton ultime est prêt. Varie tes actions.", "Répéter la même action : le style ne monte pas, alterne."],
          adv: ["«Élan téméraire» : style E → S en alternant ; autos au contact = dégâts magiques ; auto sur une cible [[CC]] = ruée vers elle.", "Entrer sans style : monte-le avant le combat."],
          kw: ["Varie tes actions", "Style S : ultime prêt"]
        },
        A: {
          deb: ["De loin, tu tires une balle ; de près, tu donnes un coup d'épée. Pendant ta charge, tu frappes tout sur ton chemin.", "La lancer seule sans alterner : enchaîne avec une attaque."],
          adv: ["«Panache» : tir ou coup selon la distance ; E → A = frappe en ligne pendant la ruée.", "A sans E en [[all-in]] : lance-la pendant la ruée."],
          kw: ["A : balle ou épée", "Pendant la charge : ligne"]
        },
        Z: {
          deb: ["Tu tournes ton épée : ça blesse autour et <b>détruit les projectiles</b> qui arrivent. Lance-le contre le gros sort ennemi.", "Le gâcher juste pour les dégâts : garde-le pour leur gros sort."],
          adv: ["«Tourbillon de lame» : détruit les projectiles (pas les sorts ciblés au contact). Contre les ultimes à projectile et les [[skillshot]] de [[CC]].", "Z avant leur projectile : lance-le quand il arrive."],
          kw: ["Z : détruit les projectiles", "Contre leur gros sort"]
        },
        E: {
          deb: ["Tu te rues à travers un ennemi en le tailladant et attaques plus vite. Si tu tues un champion, tu peux te ruer à nouveau.", "Se ruer au milieu sans moyen de survivre : attends ton support."],
          adv: ["«Charge sauvage» : ruée à travers une unité (bâtiments compris), AS, reset au kill. Enchaîne d'une cible à l'autre.", "E sans kill proche : pas de reset, vise une cible basse."],
          kw: ["E : ruée à travers", "Kill : recommence"]
        },
        R: {
          deb: ["Au style S seulement : tu tires une pluie de balles sur tous les ennemis autour de toi. Lance-la au milieu d'eux.", "Le lancer seul avec un seul ennemi pas blessé : attends d'en avoir plusieurs."],
          adv: ["«Gâchette infernale» : dégâts de zone tournants, vol de vie. Combo : style S → E au milieu → R.", "R sans style S : impossible, alterne tes actions avant."],
          kw: ["R : balles autour", "Seulement au style S"]
        }
      },
      links: {
        deb: "Attaque, <kbd>A</kbd>, <kbd>Z</kbd>, attaque : le style monte. Quand ton support immobilise, <kbd>E</kbd> sur un ennemi, puis <kbd>R</kbd> au milieu.",
        adv: "Auto → A → Z → auto (style S) → E → R. [[Reset]] E sur kill."
      },
      combos: [
        { n: 'Style', k: 'AA A Z AA', deb: "Attaque, balle, tourbillon, attaque.", adv: "Auto → A → Z → auto." },
        { n: 'All-in', k: 'E R', deb: "Ruée, puis pluie de balles.", adv: "E → R → E au kill." },
        { n: 'Protection', k: 'Z', deb: "Tourbillon contre leur sort.", adv: "Z contre le projectile." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires, échange quand ton support immobilise."],
          ["Niveaux 4 à 6", "Monte ton style avant d'entrer."],
          ["Niveau 6", "Ruée puis pluie de balles sur les deux ennemis."],
          ["Après 14:00", "Entre après l'engagement de ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[All-in]] avec support d'[[engage]]."],
          ["6 à 14", "E → R, [[drake]]."],
          ["14 à 25", "[[Teamfight]] après [[CC]] allié."],
          ["25+", "Enchaîne les kills avec E."]
        ]
      },
      waves: [
        ["En ligne", "Achève les sbires et attends l'engagement de ton support."],
        ["Après un kill", "Pousse et prends des plaques."],
        ["Contre une ligne à distance", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveau 6, puis deux objets.",
        weak: "Contre les équipes qui la gardent loin.",
        list: [["Niveau 6", "Pluie de balles"], ["Premier objet", "Soin et bouclier", 3072], ["Deux objets", "Coups critiques", 3031], ["Trois objets", "Sorts plus souvent", 6675]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Sa portée te harcèle et ses pièges t'arrêtent. Laisse la vague près de ta tour et attends ton support."],
          ["Ashe", "Ses ralentissements te tiennent loin. Tourbillon contre sa flèche géante."],
          ["Varus", "Son harcèlement et sa racine te gardent loin. Tourbillon contre sa racine."],
          ["Ziggs", "Il te harcèle de loin. Entre quand ses bombes sont lancées."],
          ["Jhin", "Son tir qui immobilise te garde loin. Tourbillon contre ses tirs."]
        ],
        easy: [
          ["MissFortune", "Ton tourbillon bloque ses balles : entre pendant son ultime."],
          ["Jinx", "Elle n'a pas de fuite : ruée sur elle quand ton support immobilise."],
          ["Aphelios", "Il n'a pas de fuite : all-in au niveau 2 avec ton support."],
          ["KogMaw", "Il est fragile au contact : ruée sur lui."],
          ["Twitch", "Il est fragile au contact : tourbillon contre ses carreaux, puis ruée."]
        ]
      },
      synergy: [
        ["Nautilus", "Son ancre immobilise : ta ruée automatique t'y amène."],
        ["Leona", "Elle immobilise longtemps : tu montes ton style."],
        ["Rell", "Ses projections te font foncer sur elles."],
        ["Rakan", "Ses projections et son charme remplissent ton style."]
      ],
      builds: [
        ["Pour tenir au contact", [3072], "Soif-de-sang : soin et bouclier."],
        ["Pour les coups critiques", [3031], "Lame d'infini."],
        ["Pour lancer plus de sorts", [6675], "Tremblelame navori."],
        ["Contre les tanks", [3036], "Salutations de Dominik."],
        ["Contre les assassins", [3026], "Ange gardien."]
      ],
      teamfight: "Monte ton style avant le combat. Attends que ton support ou ta ligne de front immobilise, puis ruée au milieu et pluie de balles. Si tu tues, ruée sur le suivant. Tourbillon contre leur gros projectile.",
      mistakes: {
        deb: [
          ["Entrer en premier", "Attends que ton équipe immobilise."],
          ["Répéter la même action", "Varie pour monter ton style."],
          ["Tourbillon gâché", "Garde-le contre leur gros sort."]
        ],
        adv: [
          ["R sans E au milieu", "Entre d'abord pour toucher plus d'ennemis."],
          ["Ignorer les [[CC]] alliés", "Ta ruée automatique va sur les cibles immobilisées."],
          ["Jouer loin du support", "Tu as besoin de son [[engage]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te garder loin.", "Attends ton support."],
          ["Ils ont de gros sorts à projectile.", "Tourbillon au bon moment."]
        ],
        adv: [
          ["Ils ont du [[peel]].", "Entre après leurs [[CC]]."],
          ["Ils ont des tanks.", "Salutations de Dominik."]
        ]
      },
      compact: {
        deb: {
          early: ["Varie tes actions", "Attends ton support", "Achève les sbires"],
          mid: ["Ruée puis balles", "Style S avant d'entrer"],
          late: ["Entre après ton équipe", "Ruée sur le suivant"],
          keys: ["Z : détruit les projectiles", "E : ruée, recommence au kill", "R : balles au style S"]
        },
        adv: {
          early: ["All-in avec engage", "Soif-de-sang en premier", "Style avant E"],
          mid: ["E puis R", "Drake avec le support"],
          late: ["Reset E sur kill", "Z sur leur projectile"],
          keys: ["Ruée sur les CC", "Ange contre assassins", "Dominik contre tanks"]
        }
      }
    }
  }
};
