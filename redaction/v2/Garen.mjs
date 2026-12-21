export default {
  id: 'Garen',
  roles: {
    top: {
      identity: {
        deb: "Garen est un soldat en armure, très simple à jouer. Il n'a <b>pas de mana</b>, et sa vie <b>remonte toute seule</b> quand il n'est pas touché pendant quelques secondes. Il frappe avec <kbd>A</kbd> (qui empêche l'ennemi de lancer des sorts), <b>tourne sur lui-même</b> avec <kbd>E</kbd>, et finit les ennemis avec une épée géante <kbd>R</kbd>.",
        adv: "[[Bruiser]] tank sans ressource : «Persévérance» régénère un % de PV hors combat, «Coup décisif» purge les [[ralentissements|slow]] et réduit au silence, «Jugement» réduit l'armure au 6e coup sur un même champion. «Justice de Demacia» inflige des dégâts bruts selon les PV manquants. Sa [[win condition]] : [[trade]] courts A → E puis repli pour régénérer, et [[execute]] au R."
      },
      spells: {
        P: {
          deb: ["Si personne ne te touche pendant quelques secondes, ta vie <b>remonte vite</b> toute seule.", "Rester à portée de l'ennemi après un échange : recule pour laisser ta vie remonter."],
          adv: ["«Persévérance» : régénération % PV max hors combat (quelques secondes sans dégâts ni sorts). Elle rend les [[trade]] courts gratuits : frappe, recule, régénère.", "Rester au contact des sbires ennemis : leurs autos coupent ta régénération."],
          kw: ["Pas touché : vie remonte", "Recule après l'échange"]
        },
        A: {
          deb: ["Tu cours plus vite et ta prochaine attaque est forte : l'ennemi <b>ne peut plus lancer de sorts</b> pendant un moment.", "L'utiliser loin de l'ennemi : la vitesse dure peu, active-le quand tu es proche."],
          adv: ["«Coup décisif» : [[MS]] + purge des [[ralentissements|slow]], puis auto renforcée avec silence. Ouvre chaque [[trade]] avec A pour empêcher la riposte.", "A en fuite quand l'ennemi n'a pas de [[slow]] : tu perds ton silence d'ouverture."],
          kw: ["A : plus de sorts", "Et te rend rapide"]
        },
        Z: {
          deb: ["Tu prends moins de dégâts pendant quelques secondes, et tu as un bouclier. Utilise-le quand l'ennemi te frappe fort.", "Le lancer avant d'être touché : attends le gros coup de l'ennemi."],
          adv: ["«Courage» : armure et RM passives cumulées par les éliminations, active = réduction de dégâts, bouclier et ténacité. Lance-le juste avant le [[burst]] ou le [[CC]] adverse.", "Z en ouverture : il n'est plus là quand l'ennemi riposte."],
          kw: ["Z : moins de dégâts", "Contre son gros coup"]
        },
        E: {
          deb: ["Tu <b>tournes</b> sur toi-même avec ton épée et tu blesses tous les ennemis autour. Reste sur l'ennemi pendant que tu tournes.", "Tourner au milieu des sbires quand tu échanges : un seul ennemi près de toi fait plus de dégâts."],
          adv: ["«Jugement» : tourbillon (plus de tours avec l'AS), bonus sur une cible isolée, réduction d'armure au 6e coup. Après A, E colle la cible pendant qu'elle est réduite au silence.", "E dans la vague pendant un [[trade]] : les dégâts sur le champion sont réduits par les sbires proches."],
          kw: ["E : tourne et blesse", "Reste sur lui"]
        },
        R: {
          deb: ["Une épée géante tombe sur un ennemi : elle fait plus de dégâts <b>quand il a peu de vie</b>. Utilise-la pour finir.", "La lancer sur un ennemi plein de vie : elle fait peu. Attends qu'il soit bas."],
          adv: ["«Justice de Demacia» : [[execute]] brut ciblé selon les PV manquants. Lance-le quand la cible passe sous le seuil (la barre de vie l'indique), et en fin de [[trade]] pour tuer.", "R trop tôt sur une cible qui a un bouclier : elle survit."],
          kw: ["R : finit un ennemi bas", "Attends qu'il soit bas"]
        }
      },
      links: {
        deb: "Fonce avec <kbd>A</kbd> (il ne peut plus lancer de sorts), tourne avec <kbd>E</kbd>, puis épée <kbd>R</kbd> s'il a peu de vie. Si l'ennemi frappe fort, <kbd>Z</kbd>. Ensuite, recule : ta vie remonte.",
        adv: "A (silence + [[MS]]) → E (tourbillon pendant le silence) → R ([[execute]]). Z absorbe la riposte. Persévérance rend la [[lane]] durable : [[trade]], repli, régénération."
      },
      combos: [
        { n: 'Échange court', k: 'A E', deb: "<kbd>A</kbd> sur l'ennemi, puis tourne avec <kbd>E</kbd>, puis recule.", adv: "A (silence), E sur la cible, repli : régénération." },
        { n: 'Tuer', k: 'A E R', deb: "<kbd>A</kbd>, <kbd>E</kbd>, puis épée <kbd>R</kbd>.", adv: "A, E, R quand les PV sont sous l'[[execute]]." },
        { n: 'Contre son coup', k: 'Z', deb: "L'ennemi lance son gros sort : <kbd>Z</kbd>.", adv: "Z juste avant le [[burst]] ou le [[CC]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Échange court avec A et E, puis recule pour que ta vie remonte."],
          ["Niveaux 4 à 6", "Continue les échanges courts. Ta vie remonte, la sienne non."],
          ["Niveau 6", "Ton épée <kbd>R</kbd> finit l'ennemi bas."],
          ["Après 14:00", "Fonce sur leur tireur avec <kbd>A</kbd>, tourne, puis épée."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] courts, Persévérance pour le [[sustain]]."],
          ["6 à 14", "R pour finir, [[split push]] ou [[roam]]."],
          ["14 à 25", "[[Flank]] sur le carry, A pour le silence."],
          ["25+", "[[Frontline]] et [[execute]] au R."]
        ]
      },
      waves: [
        ["Pour farmer", "E sur la vague : il tue vite les sbires."],
        ["Pour régénérer", "Recule hors de portée des sbires après un échange."],
        ["Pour [[split push]]", "E sur la vague, et R pour le duel."]
      ],
      spikes: {
        strong: "Niveaux 1 à 9 en échange court, et après Trinité.",
        weak: "Contre les tops à distance qui le [[kite]].",
        list: [["Niveau 6", "R : finit"], ["Premier objet", "Gros dégâts", 3078], ["Deux objets", "Vitesse et dégâts", 3742], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tape de loin et te repousse contre les murs. Garde A pour coller après sa roulade, et ne prends pas de [[trade]] long."],
          ["Quinn", "Elle te [[poke]] de loin et s'envole quand tu approches. Garde A pour la purge de son ralentissement et demande un [[gank]]."],
          ["Teemo", "Son aveuglement annule tes attaques et ses champignons te ralentissent. A purge le ralentissement : attends son aveuglement avant d'engager."],
          ["Kayle", "Elle te tape de loin à partir du niveau 6. Prends l'avance tôt avec A et E, elle est faible avant."],
          ["Gnar", "Il te [[kite]] en petit et t'immobilise en grand. Engage quand il est petit et près de toi, et garde Z pour sa transformation."]
        ],
        easy: [
          ["Nasus", "Il doit [[farm]] sa A au contact : A + E à chaque sbire, et ton silence empêche son ralentissement."],
          ["Sion", "Son A chargé est réduit au silence par ton A : il ne peut plus le lancer."],
          ["Malphite", "Il n'a pas de [[sustain]] : tes échanges courts et ta régénération le font fondre."],
          ["Yorick", "Ton E tue ses goules et ta régénération l'emporte en [[lane]]."],
          ["Chogath", "Lent et prévisible : silence sur lui avant ses pics."]
        ]
      },
      synergy: [
        ["Lulu", "Sa vitesse s'ajoute à celle de ton A : tu traverses leur [[frontline]] jusqu'au carry."],
        ["Amumu", "Son étourdissement de zone fige le groupe : ton E tourne sur plusieurs ennemis sans qu'ils fuient."],
        ["Leona", "Son immobilisation te laisse le temps d'arriver : A, E entier, puis R."],
        ["Orianna", "Sa balle posée sur toi : son ultime part du centre de leur groupe où ton A t'a amené."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tes échanges courts durent plus longtemps."],
        ["Contre une équipe AP", [3111], "Sandales de Mercure : ton passif de RM et les sandales."],
        ["Contre des tanks", [3071], "Couperet noir : ton E réduit encore leur armure."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : ta régénération tient."]
      ],
      teamfight: "Fonce sur leur carry avec A (silence), tourne avec E, R quand il est bas. Z contre leur riposte.",
      mistakes: {
        deb: [
          ["Rester à portée après l'échange", "Ta vie ne remonte que si personne ne te touche : recule."],
          ["Épée sur un ennemi plein de vie", "Elle fait peu : attends qu'il soit bas."],
          ["Tourner au milieu des sbires", "Un seul ennemi près de toi prend plus de dégâts."]
        ],
        adv: [
          ["Z en ouverture", "Le bouclier part avant la riposte : lance-le quand leur [[burst]] ou leur [[CC]] arrive."],
          ["A sans être proche", "La vitesse dure peu et le coup expire : active-le à quelques pas de la cible."],
          ["R sur une cible avec bouclier", "Le bouclier absorbe l'[[execute]] : attends qu'il tombe ou force-le avec E."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te taper de loin et te ralentir.", "Fonce avec <kbd>A</kbd> : il enlève les ralentissements."],
          ["Ils vont rester loin de toi.", "Attends ton jungler pour attaquer à deux."]
        ],
        adv: [
          ["Ils te [[kite]] avec des tireurs.", "Plaque du mort pour la vitesse, et A au dernier moment pour coller."],
          ["Ils achètent de l'anti-soin contre ta régénération.", "Visage spirituel, et recule plus souvent entre les échanges."]
        ]
      },
      compact: {
        deb: {
          early: ["Échange court puis recule", "Ta vie remonte seule", "Tue les sbires au E"],
          mid: ["Épée sur ennemi bas", "Pousse ta ligne"],
          late: ["Fonce sur leur tireur", "Z contre leur coup"],
          keys: ["A : plus de sorts", "E : tourne", "R : finit"]
        },
        adv: {
          early: ["Trades courts", "Sustain par Persévérance", "Freeze avec avance"],
          mid: ["R pour finir", "Split push"],
          late: ["Flank sur le carry", "Silence d'ouverture"],
          keys: ["A puis E", "Z avant leur burst", "Plaque contre kite"]
        }
      }
    }
  }
};
