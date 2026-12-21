export default {
  id: 'Renekton',
  roles: {
    top: {
      identity: {
        deb: "Renekton est un <b>crocodile guerrier</b> très fort en début de partie. Ses attaques remplissent une jauge de <b>Fureur</b> : à moitié pleine, ses sorts deviennent plus forts. Il fonce <kbd>E</kbd>, frappe et <b>étourdit</b> <kbd>Z</kbd>, puis repart avec une deuxième ruée.",
        adv: "[[Bruiser]] de [[lane bully]] : la Fureur (50+) renforce chaque sort. «Prédateur impitoyable» [[stun]] (plus long renforcé, brise les [[shield]]), «Tranche et coupe» deux ruées, «Destruction des faibles» soin de zone. «Dominus» PV et dégâts de zone. Combo : E → Z → A → E. Sa [[win condition]] : gagner la ligne tôt et [[snowball]] avant que les adversaires deviennent plus forts."
      },
      spells: {
        P: {
          deb: ["Tes attaques remplissent ta Fureur. À moitié pleine, ton prochain sort est renforcé. Garde-la pour l'étourdissement.", "Gâcher la Fureur sur les sbires : garde-la pour l'étourdissement."],
          adv: ["«Règne de la colère» : Fureur sur autos (plus quand tu es bas), renforce le sort suivant à 50+. Choisis : Z renforcé pour [[all-in]], A renforcée pour [[sustain]].", "Fureur gâchée en A sur la vague avant un [[trade]] : garde-la pour Z."],
          kw: ["Fureur sur tes coups", "Moitié pleine : renforcé"]
        },
        A: {
          deb: ["Tu frappes en cercle autour de toi et te soignes. Plus il y a d'ennemis touchés, plus tu te soignes.", "La lancer loin de l'ennemi : approche d'abord."],
          adv: ["«Destruction des faibles» : dégâts de zone + soin (renforcé à 50+ Fureur). Touche le champion et des sbires pour plus de soin.", "A sans le champion dedans : touche-le pour plus de soin."],
          kw: ["A : frappe en cercle", "Te soigne"]
        },
        Z: {
          deb: ["Tu frappes deux fois l'ennemi et l'<b>étourdis</b>. Avec la Fureur, trois coups et un étourdissement plus long.", "L'utiliser sans Fureur quand tu peux attendre : remplis-la d'abord."],
          adv: ["«Prédateur impitoyable» : [[stun]] court, ou renforcé (trois coups, [[stun]] plus long, brise les [[shield]]). Relance l'attaque.", "Z renforcé gâché sur un sbire : vise le champion."],
          kw: ["Z : frappe et étourdit", "Plus fort avec Fureur"]
        },
        E: {
          deb: ["Tu fonces dans une direction. Tu peux foncer une deuxième fois juste après. Entre avec la première, repars avec la seconde.", "Utiliser les deux ruées pour entrer : garde la seconde pour repartir."],
          adv: ["«Tranche et coupe» : deux ruées (la seconde renforcée réduit l'armure). E sur un sbire pour atteindre le champion, puis E pour sortir.", "Seconde ruée gâchée : garde-la pour sortir."],
          kw: ["E : deux ruées", "Entre puis repars"]
        },
        R: {
          deb: ["Tu deviens plus gros : plus de PV, dégâts autour de toi et Fureur qui se remplit seule. Lance-le au début d'un combat.", "Le lancer quand tu es presque mort : lance-le au début."],
          adv: ["«Dominus» : PV bonus, dégâts de zone, génération de Fureur. Pour les [[all-in]] et les [[tower dive]].", "R trop tard : lance-le au début de l'[[all-in]]."],
          kw: ["R : plus gros et solide", "Fureur qui se remplit"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> sur l'ennemi, <kbd>Z</kbd> pour l'étourdir, <kbd>A</kbd> pour frapper et te soigner, puis <kbd>E</kbd> pour repartir.",
        adv: "E → Z renforcé → A → E. [[All-in]] : R → E → Z → A → autos."
      },
      combos: [
        { n: 'Échange', k: 'E Z A E', deb: "Ruée, étourdit, cercle, ruée.", adv: "E → Z → A → E." },
        { n: 'All-in', k: 'R E Z A', deb: "Ultime, ruée, étourdit, cercle.", adv: "R → E → Z → A." },
        { n: 'Soin', k: 'A', deb: "Cercle sur la vague et le champion.", adv: "A renforcée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Remplis ta Fureur, puis échange avec la ruée."],
          ["Niveaux 4 à 6", "Ruée, étourdissement, et repars."],
          ["Niveau 6", "Ultime pour gagner les combats."],
          ["Après 14:00", "Aide les autres lignes et les objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]], [[trade]] E → Z → E."],
          ["6 à 14", "[[Tower dive]] avec ton jungler."],
          ["14 à 25", "[[Pick]] et [[objectif]]."],
          ["25+", "Tu baisses : groupe."]
        ]
      },
      waves: [
        ["Pour échanger", "Remplis ta Fureur sur les sbires, puis ruée."],
        ["Après un kill", "Pousse et prends des plaques."],
        ["Contre un adversaire qui devient fort", "Joue agressif tôt."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6, puis premier objet.",
        weak: "En fin de partie.",
        list: [["Niveau 3", "Combo complet"], ["Niveau 6", "Plus gros"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance et te repousse contre un mur. Joue près de ta tour et attends ton jungler."],
          ["Quinn", "Elle te harcèle et repousse ta ruée. Garde la seconde ruée pour la rattraper."],
          ["Teemo", "Il t'aveugle et te harcèle. Ruée quand l'aveuglement est en recharge."],
          ["Illaoi", "Ses tentacules te punissent au contact. Échanges courts hors de ses tentacules."],
          ["Kennen", "Il te harcèle de loin. Ruée sur un sbire pour l'atteindre."]
        ],
        easy: [
          ["Nasus", "Il est faible tôt : ruée, étourdissement, et empêche-le de farmer."],
          ["Kayle", "Elle est très faible tôt : ruée et étourdissement dès le niveau 3."],
          ["Gangplank", "Il est fragile tôt : ruée sur lui avant ses barils."],
          ["Sion", "Il est lent : échanges courts, et étourdis sa charge."],
          ["Gragas", "Ton étourdissement coupe sa charge : garde-le pour son entrée."]
        ]
      },
      synergy: [
        ["Elise", "Son cocon et ton étourdissement font des ganks sûrs."],
        ["Nidalee", "Ses javelots blessent la cible : ton combo finit."],
        ["Lulu", "Son ultime te garde dans le combat."],
        ["Orianna", "Sa sphère sur toi : vitesse et bouclier pour entrer."]
      ],
      builds: [
        ["Pour les échanges", [3071], "Couperet noir : réduit l'armure."],
        ["Contre de gros dégâts", [3053, 6333], "Sterak et Danse de la mort."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."]
      ],
      teamfight: "Ultime au début, ruée sur leur carry, étourdissement renforcé, cercle pour te soigner, puis seconde ruée pour repartir ou poursuivre. En fin de partie, tu es moins fort : joue avec ton équipe.",
      mistakes: {
        deb: [
          ["Utiliser les deux ruées pour entrer", "Garde la seconde pour repartir."],
          ["Gâcher la Fureur sur les sbires", "Garde-la pour l'étourdissement renforcé."],
          ["Jouer passif tôt", "Tu es fort tôt : échange."]
        ],
        adv: [
          ["R trop tard", "Lance-le au début du combat."],
          ["Oublier le [[snowball]]", "Ton jeu baisse après 25 minutes."],
          ["A sans le champion", "Touche-le pour plus de soin."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont devenir plus forts que toi.", "Gagne tôt et aide les autres lignes."],
          ["Ils vont te tenir à distance.", "Ruée sur un sbire près d'eux."]
        ],
        adv: [
          ["Ils ont des tanks.", "Couperet noir."],
          ["Ils ont des boucliers.", "Z renforcé les brise."]
        ]
      },
      compact: {
        deb: {
          early: ["Remplis ta Fureur", "Ruée, étourdis, repars", "Échange souvent"],
          mid: ["Ultime au début", "Aide les autres lignes"],
          late: ["Joue avec ton équipe", "Ruée sur leur carry"],
          keys: ["E : deux ruées", "Z : étourdit", "A : cercle qui soigne"]
        },
        adv: {
          early: ["Lane bully", "E puis Z puis E", "Couperet en premier"],
          mid: ["Tower dive", "Pick et objectifs"],
          late: ["Tu baisses : groupe", "Sterak contre burst"],
          keys: ["Fureur 50 : renforcé", "Z brise les boucliers", "R au début du combat"]
        }
      }
    }
  }
};
