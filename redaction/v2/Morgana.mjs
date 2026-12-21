export default {
  id: 'Morgana',
  roles: {
    support: {
      identity: {
        deb: "Morgana est une <b>support magicienne</b>. Sa racine <kbd>A</kbd> immobilise longtemps un ennemi, et son <b>bouclier noir</b> <kbd>E</kbd> empêche un allié d'être immobilisé. Son ultime <kbd>R</kbd> enchaîne les ennemis proches : s'ils restent près d'elle, ils sont étourdis.",
        adv: "Support de [[pick]] et d'anti-[[engage]] : «Entrave sombre» est une [[root]] très longue en [[skillshot]], «Bouclier noir» absorbe les dégâts magiques et bloque les [[CC]]. «Chaînes spirituelles» [[slow]] puis [[stun]] en zone, idéal après un Flash ou avec Zhonya. Sa [[win condition]] : attraper une cible avec A, et annuler l'[[engage]] adverse avec E."
      },
      spells: {
        P: {
          deb: ["Tu récupères des PV quand tu blesses des champions ou de gros monstres.", "Compter dessus pour tenir : le soin est faible."],
          adv: ["«Siphon d'âme» : [[sustain]] léger sur les dégâts aux champions. Aide à rester en ligne après un [[poke]].", "Échanger en comptant sur le soin : il ne compense pas un échange perdu."],
          kw: ["Soin sur tes dégâts", "Petit soin seulement"]
        },
        A: {
          deb: ["Tu lances une boule noire : l'ennemi touché est <b>immobilisé</b> longtemps. Vise leur tireur quand il ne peut pas l'esquiver, par exemple quand il prend un sbire.", "La lancer à travers les sbires : elle s'arrête sur le premier touché."],
          adv: ["«Entrave sombre» : [[root]] longue en [[skillshot]], s'arrête au premier ennemi. Ton outil de [[pick]] : vise depuis un buisson ou derrière un angle sans sbire.", "A spammée : ta menace disparaît pendant la recharge."],
          kw: ["A : immobilise longtemps", "Évite les sbires"]
        },
        Z: {
          deb: ["Une zone au sol fait des dégâts aux ennemis qui y restent, plus s'ils sont blessés. Pose-la sous un ennemi immobilisé.", "La poser sous les sbires de ton tireur : elle les tue."],
          adv: ["«Tourment ténébreux» : dégâts sur la durée selon les PV manquants. Sous une cible [[root]] ; ne pousse pas la vague.", "Z sur la vague : tu fais [[push]] pour rien."],
          kw: ["Z : zone de dégâts", "Sous l'immobilisé"]
        },
        E: {
          deb: ["Tu poses un bouclier sur un allié (ou toi) : il <b>ne peut plus être immobilisé</b> tant qu'il tient, et il bloque les dégâts magiques. Mets-le sur l'allié que l'ennemi vise.", "Le lancer trop tôt : il disparaît avant l'attaque."],
          adv: ["«Bouclier noir» : bloque les [[CC]] et absorbe les dégâts magiques. Contre les [[engage]] de {c:Leona}, {c:Nautilus}, {c:Blitzcrank}. Pose-le en réponse, ou sur l'allié qui [[engage]].", "E sur toi alors que ton tireur est la cible."],
          kw: ["E : bloque les immobilisations", "Sur l'allié visé"]
        },
        R: {
          deb: ["Tu enchaînes les ennemis proches et cours plus vite. S'ils restent près de toi quelques secondes, ils sont <b>étourdis</b>. Reste au milieu d'eux.", "Le lancer puis s'éloigner : les chaînes cassent."],
          adv: ["«Chaînes spirituelles» : [[slow]] puis [[stun]] de zone si les chaînes tiennent. Flash → R, puis Zhonya pour rester au milieu.", "R sans moyen de survivre au milieu."],
          kw: ["R : enchaîne autour", "Reste près d'eux"]
        }
      },
      links: {
        deb: "Racine <kbd>A</kbd> sur un ennemi, puis zone <kbd>Z</kbd> dessous. Quand ils foncent sur ton tireur, <kbd>E</kbd> sur lui. Dans un combat groupé, <kbd>R</kbd> au milieu.",
        adv: "A → Z. E en réponse à l'[[engage]]. Flash → R → Zhonya en [[teamfight]]."
      },
      combos: [
        { n: 'Prise', k: 'A Z', deb: "Racine, puis zone dessous.", adv: "A → Z." },
        { n: 'Protéger', k: 'E', deb: "Bouclier sur l'allié visé.", adv: "E sur la cible de l'[[engage]]." },
        { n: 'Combat', k: 'FL R', deb: "Saut au milieu, puis ultime.", adv: "Flash → R → Zhonya." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Racine sur leur tireur quand il prend un sbire."],
          ["Niveaux 4 à 6", "Garde E pour leur engagement."],
          ["Niveau 6", "Ultime au milieu des deux ennemis."],
          ["Après 14:00", "Balises, racine depuis un buisson."]
        ],
        adv: [
          ["0 à 6", "Menace de A, [[root]] sur l'[[ADC]]."],
          ["6 à 14", "Vision et [[pick]] en rivière."],
          ["14 à 25", "E anti-[[engage]] aux [[objectif]]."],
          ["25+", "Flash → R → Zhonya."]
        ]
      },
      waves: [
        ["En ligne", "Ne pose pas ta zone sur la vague."],
        ["Pour attraper", "Attends que leur tireur sorte de derrière ses sbires."],
        ["Avant un [[objectif]]", "Balises et racine depuis un buisson."]
      ],
      spikes: {
        strong: "Niveau 2 (racine + zone), puis niveau 6.",
        weak: "Quand sa racine est en recharge.",
        list: [["Niveau 2", "Racine et zone"], ["Niveau 6", "Étourdissement de zone"], ["Premier objet", "Brûlure magique", 6653], ["Deux objets", "Rester au milieu", 3157]]
      },
      matchups: {
        hard: [
          ["Zyra", "Ses plantes bloquent ta racine et la harcèlent. Vise depuis un angle sans plante."],
          ["Lux", "Sa portée et son bouclier la protègent de loin. Bouclier noir sur l'allié visé par sa racine."],
          ["Karma", "Son harcèlement te touche avant ta racine. Joue derrière les sbires."],
          ["Brand", "Ses dégâts te font fondre. Racine quand il avance pour poser sa zone."],
          ["Xerath", "Il te harcèle de très loin. Avance seulement avec ton tireur."]
        ],
        easy: [
          ["Blitzcrank", "Bouclier noir sur l'allié attrapé : son grappin ne fait rien."],
          ["Leona", "Bouclier noir contre son engagement."],
          ["Nautilus", "Bouclier noir bloque son crochet et son ultime."],
          ["Alistar", "Bouclier noir contre son combo."],
          ["Rell", "Bouclier noir contre son saut."]
        ]
      },
      synergy: [
        ["MissFortune", "Ton ultime retient les ennemis dans son cône de balles."],
        ["Ezreal", "Ta racine longue lui laisse tirer toutes ses flèches."],
        ["Jhin", "Ta racine lui assure son tir qui immobilise."],
        ["Samira", "Ta racine lui laisse le temps d'entrer avec son combo."]
      ],
      builds: [
        ["Contre des plongeurs", [3157], "Sablier de Zhonya : reste au milieu pendant ton ultime."],
        ["Contre des soins", [3165], "Morellonomicon : tes sorts réduisent leurs soins."],
        ["Pour plus de dégâts", [6653], "Tourment de Liandry : brûlure sur les ennemis immobilisés."],
        ["Contre de grosses immobilisations", [3222], "Bénédiction de Mikael : libère un allié."]
      ],
      teamfight: "Reste derrière ton tireur avec ton bouclier noir prêt pour l'allié que l'ennemi vise. Racine sur leur carry quand il s'avance. Si les ennemis se groupent, saute au milieu, ultime, puis Zhonya.",
      mistakes: {
        deb: [
          ["Racine à travers les sbires", "Elle s'arrête sur le premier sbire : vise par un angle libre."],
          ["Bouclier noir trop tôt", "Il disparaît avant l'attaque : lance-le quand ils foncent."],
          ["S'éloigner pendant l'ultime", "Les chaînes cassent : reste au milieu."]
        ],
        adv: [
          ["E sur toi", "Protège ton tireur ou l'allié qui [[engage]]."],
          ["Z sur la vague", "Tu fais [[push]] et ton tireur perd son or."],
          ["A spammée", "Garde-la pour leur [[ADC]] exposé."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur ton tireur.", "Bouclier noir sur lui au moment où ils arrivent."],
          ["Ils vont esquiver ta racine derrière les sbires.", "Attends qu'ils sortent de leurs sbires."]
        ],
        adv: [
          ["Ils ont du [[poke]] magique.", "E absorbe aussi leurs dégâts."],
          ["Ils jouent groupés.", "Flash → R au milieu."]
        ]
      },
      compact: {
        deb: {
          early: ["Racine sur leur tireur", "Zone sous l'immobilisé", "Évite les sbires"],
          mid: ["Bouclier sur l'allié visé", "Balises dans la rivière"],
          late: ["Ultime au milieu", "Reste près d'eux"],
          keys: ["A : immobilise longtemps", "E : bloque les immobilisations", "R : enchaîne autour"]
        },
        adv: {
          early: ["Menace de A", "Ne pousse pas la vague", "E contre l'engage"],
          mid: ["Pick en rivière", "Vision des objectifs"],
          late: ["Flash puis R", "Zhonya après R"],
          keys: ["E sur l'ADC", "Morello contre soins", "Liandry sur root"]
        }
      }
    }
  }
};
