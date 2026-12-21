export default {
  id: 'Zeri',
  roles: {
    adc: {
      identity: {
        deb: "Zeri est une <b>tireuse électrique</b> très rapide. Au lieu d'attaquer normalement, elle tire une <b>rafale</b> de balles avec <kbd>A</kbd>. Elle lance un laser qui ralentit <kbd>Z</kbd>, fait une <b>ruée</b> qui saute par-dessus les murs <kbd>E</kbd>, et son ultime <kbd>R</kbd> la <b>surcharge</b> : elle tire et court encore plus vite.",
        adv: "Tireuse de mobilité : «Rafale» est son attaque principale (7 balles, traitée comme une attaque). «Charge ionique» : ruée qui saute les murs et rend Rafale perforante. «Éruption électrique» : vitesse cumulée pendant le [[teamfight]]. Sa [[win condition]] : [[kite]] en permanence et s'étendre sur toute la durée du combat."
      },
      spells: {
        P: {
          deb: ["Ton attaque normale est faible : utilise toujours <kbd>A</kbd> pour tirer. En bougeant, tu charges un bouclier.", "Attaquer au clic : utilise A, c'est ta vraie attaque."],
          adv: ["«Batterie vivante» : AA magiques et faibles, bouclier chargé en bougeant.", "AA au clic : utilise Rafale."],
          kw: ["A est ton attaque", "Bouclier en bougeant"]
        },
        A: {
          deb: ["Rafale de balles sur le premier ennemi touché. Tu peux tirer en marchant.", "Tirer dans les sbires sur le champion : vise un angle libre ou utilise E."],
          adv: ["«Rafale» : 7 balles, portée fixe, tir en mouvement.", "A bloquée : E pour la rendre perforante."],
          kw: ["A : rafale en marchant", "Angle libre"]
        },
        Z: {
          deb: ["Un laser qui ralentit. S'il touche un mur, il traverse et va très loin.", "Le tirer droit dans les sbires : vise un mur pour le laser long."],
          adv: ["«Laser électrocuteur» : [[slow]], laser long via mur.", "Z bloqué : utilise un mur."],
          kw: ["Z : laser qui ralentit", "Par un mur"]
        },
        E: {
          deb: ["Une ruée qui saute par-dessus les murs touchés. Ensuite, tes balles traversent les ennemis.", "L'utiliser pour attaquer : garde-la pour fuir."],
          adv: ["«Charge ionique» : ruée, saut de mur, Rafale perforante.", "E offensive : garde-la pour la fuite."],
          kw: ["E : ruée par les murs", "Garde-la pour fuir"]
        },
        R: {
          deb: ["Une explosion autour de toi, puis tu tires et cours de plus en plus vite.", "La lancer seule : attends que le combat commence."],
          adv: ["«Éruption électrique» : surcharge, vitesse cumulée.", "R hors combat : attends."],
          kw: ["R : surcharge", "Au grand combat"]
        }
      },
      links: {
        deb: "Tire avec <kbd>A</kbd> en marchant, <kbd>Z</kbd> pour ralentir. Si on te saute dessus : <kbd>E</kbd> par un mur. Grand combat : <kbd>R</kbd>.",
        adv: "A en mouvement → Z → E perforante → R."
      },
      combos: [
        { n: 'Kite', k: 'A Z', deb: "Rafale, laser.", adv: "A → Z → A." },
        { n: 'Fuite', k: 'E', deb: "Ruée par un mur.", adv: "E par-dessus le mur." },
        { n: 'Combat', k: 'R A E', deb: "Surcharge, rafale, ruée.", adv: "R → A → E perforante." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme avec A, marche en tirant."],
          ["Niveaux 4 à 6", "Laser sur leur tireur."],
          ["Niveau 6", "Surcharge en combat."],
          ["Après 14:00", "Reste mobile, tire sans arrêt."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[kite]]."],
          ["6 à 14", "[[Skirmish]] au R."],
          ["14 à 25", "[[Teamfight]] long."],
          ["25+", "[[Kite]] permanent."]
        ]
      },
      waves: [
        ["Pour farmer", "Rafale sur les sbires."],
        ["Contre un support d'engage", "Garde la ruée."],
        ["Avant un dragon", "Pousse et rejoins."]
      ],
      spikes: {
        strong: "Après deux objets.",
        weak: "Niveaux 1 à 6.",
        list: [["Niveau 6", "Surcharge"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Tirs multiples", 3085]]
      },
      matchups: {
        hard: [
          ["Draven", "Il te punit tôt. Farme et attends."],
          ["Caitlyn", "Elle te harcèle. Farme à ta tour."],
          ["Lucian", "Il te bat tôt. Recule."],
          ["Kalista", "Elle te bat tôt. Évite."],
          ["Samira", "Elle fonce sur toi. Ruée quand elle saute."]
        ],
        easy: [
          ["KogMaw", "Il est lent : tire en reculant."],
          ["Jinx", "Elle est lente : pression."],
          ["Aphelios", "Il n'a pas de fuite : laser."],
          ["Sivir", "Elle est faible en duel : pression."],
          ["Twitch", "Il est fragile : laser."]
        ]
      },
      synergy: [
        ["Yuumi", "Elle te suit partout."],
        ["Lulu", "Elle te protège."],
        ["Milio", "Il te protège."],
        ["Taric", "Il te protège."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les groupes", [3085], "Ouragan de Runaan."],
        ["Contre des tanks", [3036], "Salutations de Dominik."]
      ],
      teamfight: "Reste mobile. Tire en marchant, laser sur le plus proche, surcharge quand le combat dure, ruée pour te repositionner.",
      mistakes: {
        deb: [
          ["Attaquer au clic", "Peu de dégâts : utilise A."],
          ["Ruée pour attaquer", "Plus de fuite : garde-la."],
          ["Rester immobile", "Tu meurs : tire en marchant."]
        ],
        adv: [
          ["Laser dans les sbires", "Bloqué : passe par un mur."],
          ["R hors combat", "Gâché : attends."],
          ["Combat court", "Tu ne montes pas : prolonge en [[kite]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde la ruée et passe un mur."],
          ["Ils vont te harceler tôt.", "Farme à ta tour et attends tes objets."]
        ],
        adv: [
          ["Ils ont des tanks.", "Ils encaissent : Salutations de Dominik et tire en reculant."],
          ["Ils ont du [[dive]].", "Ange gardien et E par un mur."]
        ]
      },
      compact: {
        deb: {
          early: ["Farme avec A", "Tire en marchant", "Garde la ruée"],
          mid: ["Surcharge en combat", "Laser par un mur"],
          late: ["Reste mobile", "Tire sans arrêt"],
          keys: ["A : rafale en marchant", "E : ruée par les murs", "R : surcharge"]
        },
        adv: {
          early: ["Farm et kite", "E défensive", "Z par un mur"],
          mid: ["Skirmish au R", "Yun Tal en premier"],
          late: ["Teamfight long", "Kite permanent"],
          keys: ["Rafale perforante", "Vitesse cumulée", "Saut de mur"]
        }
      }
    }
  }
};
