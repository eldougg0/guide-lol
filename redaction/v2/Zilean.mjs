export default {
  id: 'Zilean',
  roles: {
    support: {
      identity: {
        deb: "Zilean est un <b>mage du temps</b>. Il lance des <b>bombes à retardement</b> <kbd>A</kbd> : deux bombes sur le même ennemi l'<b>étourdissent</b>. Il recharge ses sorts <kbd>Z</kbd>, <b>ralentit un ennemi ou accélère un allié</b> <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>fait revivre</b> un allié qui allait mourir.",
        adv: "Support utilitaire : «Bombe à retardement» ×2 = [[stun]] de zone. «Retour rapide» réinitialise A et E pour la double bombe. «Retour temporel» : résurrection sur place, retarde les morts. Sa [[win condition]] : garder le [[carry]] en vie avec R, et contrôler les combats avec double bombe."
      },
      spells: {
        P: {
          deb: ["Tu stockes de l'expérience et tu peux la donner à un allié pour qu'il monte de niveau.", "L'oublier : donne-la à ton tireur proche d'un niveau important."],
          adv: ["«Temps dans une bouteille» : XP transférée à un allié.", "XP gardée : donne-la avant un pic."],
          kw: ["Donne de l'expérience", "Avant un pic"]
        },
        A: {
          deb: ["Une bombe qui colle à l'ennemi et explose après 3 secondes. Deux bombes sur le même : il est étourdi.", "Une seule bombe : relance-en une sur lui, avec Z si besoin."],
          adv: ["«Bombe à retardement» : double bombe = [[stun]].", "A seule : Z → A pour la double."],
          kw: ["A : bombe à retardement", "Deux bombes : étourdi"]
        },
        Z: {
          deb: ["Recharge tes autres sorts tout de suite. Utilise-la pour lancer deux bombes d'affilée.", "L'utiliser pour rien : garde-la pour la double bombe."],
          adv: ["«Retour rapide» : reset A/E.", "Z gâchée : garde-la pour A-Z-A."],
          kw: ["Z : recharge tes sorts", "Pour deux bombes"]
        },
        E: {
          deb: ["Ralentit fort un ennemi, ou accélère un allié.", "Accélérer au hasard : ralentis celui qui fonce ou accélère celui qui fuit."],
          adv: ["«Distorsion temporelle» : [[slow]] ou vitesse.", "E sans but : [[peel]] ou chasse."],
          kw: ["E : ralentit ou accélère", "Selon le combat"]
        },
        R: {
          deb: ["Pose l'ultime sur un allié : s'il meurt, il revit sur place après un court délai.", "Le lancer trop tard : pose-le quand il descend vite."],
          adv: ["«Retour temporel» : résurrection, à lancer avant le [[burst]].", "R après sa mort : trop tard, anticipe."],
          kw: ["R : fait revivre", "Avant sa mort"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur l'ennemi, <kbd>Z</kbd>, <kbd>A</kbd> encore : il est étourdi. <kbd>E</kbd> pour ralentir. <kbd>R</kbd> sur ton tireur en danger.",
        adv: "A → Z → A (stun) → E ; R sur le [[carry]] en [[burst]]."
      },
      combos: [
        { n: 'Étourdir', k: 'A Z A', deb: "Bombe, recharge, bombe.", adv: "A → Z → A." },
        { n: 'Peel', k: 'E A', deb: "Ralentis, bombe.", adv: "E → A → Z → A." },
        { n: 'Sauver', k: 'R', deb: "Ultime sur l'allié.", adv: "R avant le [[burst]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Bombes sur leur duo."],
          ["Niveaux 4 à 6", "Double bombe pour étourdir."],
          ["Niveau 6", "Ultime sur ton tireur."],
          ["Après 14:00", "Ultime sur le carry en combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, double bombe."],
          ["6 à 14", "R sur le [[carry]], [[roam]]."],
          ["14 à 25", "Double bombe en [[teamfight]]."],
          ["25+", "R au bon moment."]
        ]
      },
      waves: [
        ["Pour harceler", "Bombe sur leur duo."],
        ["Contre un support d'engage", "Ralentis à leur arrivée."],
        ["Avant un dragon", "Bombes sur l'entrée."]
      ],
      spikes: {
        strong: "Niveau 6.",
        weak: "Contre les crochets.",
        list: [["Niveau 6", "Résurrection"], ["Premier objet", "Soins", 6617], ["Deux objets", "Soins plus forts", 6616], ["Trois objets", "Soin de groupe", 3107]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin te tue. Derrière tes sbires."],
          ["Pyke", "Il t'attire. Derrière tes sbires."],
          ["Nautilus", "Son crochet. Ralentis à son arrivée."],
          ["Xerath", "Il te harcèle de loin. Recule."],
          ["Leona", "Elle engage sur toi. Ralentis-la avant qu'elle arrive."]
        ],
        easy: [
          ["Sona", "Elle est fragile : bombes."],
          ["Soraka", "Elle doit avancer : bombes."],
          ["Yuumi", "Son tireur est seul : bombes."],
          ["Janna", "Elle est passive : bombes."],
          ["Milio", "Il est passif : bombes."]
        ]
      },
      synergy: [
        ["KogMaw", "Tu le gardes en vie."],
        ["Jinx", "Elle repart après ta résurrection."],
        ["Twitch", "Tu l'accélères."],
        ["MissFortune", "Ta double bombe : son ultime."]
      ],
      builds: [
        ["Pour les soins", [6617], "Régénérateur de pierre de lune."],
        ["Pour renforcer", [6616], "Bâton des flots."],
        ["Pour les combats d'équipe", [3107], "Rédemption."],
        ["Contre le contrôle", [3222], "Bénédiction de Mikael."]
      ],
      teamfight: "Reste près du carry. Ultime sur lui avant qu'ils le visent, double bombe sur le plongeur, ralentissement.",
      mistakes: {
        deb: [
          ["Ultime trop tard", "Il est déjà mort : pose-le quand il descend."],
          ["Une seule bombe", "Pas d'étourdissement : utilise Z pour la deuxième."],
          ["Avancer devant les sbires", "Crochet : reste derrière."]
        ],
        adv: [
          ["Z gaspillée", "Pas de double : garde-la."],
          ["XP gardée", "Gâchée : donne-la."],
          ["E sans but", "Inutile : peel ou chasse."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont crocheter.", "Reste derrière tes sbires : le crochet s'y arrête."],
          ["Ils vont plonger ton tireur.", "Ultime sur lui et ralentis le plongeur."]
        ],
        adv: [
          ["Ils ont du [[burst]].", "R avant leur combo, pas après."],
          ["Ils ont des soins réduits.", "Ton R reste utile : vise le [[carry]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Bombes sur leur duo", "Double bombe", "Derrière les sbires"],
          mid: ["Ultime sur le tireur", "Ralentis l'engage"],
          late: ["Près du carry", "Ultime avant sa mort"],
          keys: ["A : bombe à retardement", "Z : recharge tes sorts", "R : fait revivre"]
        },
        adv: {
          early: ["Poke au A", "A-Z-A stun", "E peel"],
          mid: ["R sur le carry", "Pierre de lune en premier"],
          late: ["Double bombe", "R au bon moment"],
          keys: ["Stun double", "R anticipé", "XP transférée"]
        }
      }
    }
  }
};
