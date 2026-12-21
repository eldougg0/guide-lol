export default {
  id: 'Nilah',
  roles: {
    adc: {
      identity: {
        deb: "Nilah est une <b>tireuse au contact</b> : elle combat de près avec un fouet. Elle se rue sur ses cibles <kbd>E</kbd>, <b>esquive toutes les attaques</b> pendant quelques secondes <kbd>Z</kbd> et attire les ennemis autour d'elle avec son ultime <kbd>R</kbd>. Elle devient très forte quand son support la soigne ou la protège.",
        adv: "[[ADC]] de mêlée d'[[all-in]] : «Joie éternelle» donne plus d'XP sur les sbires et renforce les soins et boucliers alliés reçus. «Voile de liesse» esquive toutes les autos (pas les sorts), «Torrent» deux ruées sur cible. «Apothéose» attire tout autour. Sa [[win condition]] : [[snowball]] en ligne avec un support d'[[engage]] ou de soin, puis [[all-in]] sur leur [[backline]]."
      },
      spells: {
        P: {
          deb: ["Tu gagnes plus d'expérience sur les sbires, et les soins et boucliers de ton support sont plus forts sur toi.", "Jouer loin de ton support : tu perds ses soins renforcés."],
          adv: ["«Joie éternelle» : XP bonus au [[last hit]], soins et boucliers alliés amplifiés et partagés. Ton niveau d'avance permet l'[[all-in]].", "Rater des sbires : tu perds ton avance de niveau."],
          kw: ["Plus d'expérience", "Soins alliés renforcés"]
        },
        A: {
          deb: ["Un coup de fouet en ligne droite ; tes attaques portent plus loin un moment. Ton harcèlement en ligne.", "Le lancer sans toucher le champion : vise-le pour harceler."],
          adv: ["«Lame fluide» : [[poke]] en ligne, portée d'auto accrue un instant, se recharge vite. Peut [[crit]].", "A sans auto ensuite : tu perds la portée bonus, attaque juste après."],
          kw: ["A : coup de fouet", "Portée accrue un moment"]
        },
        Z: {
          deb: ["Tu esquives <b>toutes les attaques</b> un moment et tu cours plus vite. Les alliés que tu touches en profitent aussi. Lance-le quand leur tireur te tape.", "Le lancer contre des sorts : il n'esquive que les attaques, garde-le pour leur tireur."],
          adv: ["«Voile de liesse» : esquive des autos + [[MS]], partagé aux alliés touchés. Gagne un [[trade]] contre un [[ADC]] adverse.", "Z contre un mage : inutile, garde-le contre l'[[ADC]]."],
          kw: ["Z : esquive les attaques", "Pas les sorts"]
        },
        E: {
          deb: ["Tu te rues sur un ennemi (ou un sbire) en frappant ceux sur ton chemin. Tu as deux charges.", "Se ruer sous la tour ennemie : elle te tape, attends ton support."],
          adv: ["«Torrent» : deux charges de ruée ciblée. Entre sur un sbire, finis sur le champion.", "Gâcher les deux charges : plus de sortie, garde-en une."],
          kw: ["E : ruée sur la cible", "Deux charges"]
        },
        R: {
          deb: ["Tu fais tourner ton fouet : les ennemis autour subissent des dégâts, puis sont attirés vers toi. Lance-le au milieu d'eux.", "Le lancer quand un seul ennemi est là, sans kill : garde-le pour un groupe."],
          adv: ["«Apothéose» : dégâts de zone puis attraction, soins de groupe via les dégâts. Après E au milieu d'un groupe.", "R au bord : il en attire peu, entre au milieu."],
          kw: ["R : fouet qui attire", "Au milieu d'eux"]
        }
      },
      links: {
        deb: "Fouet <kbd>A</kbd> pour harceler. Quand ton support immobilise : <kbd>E</kbd> sur l'ennemi, <kbd>Z</kbd> si leur tireur te tape, puis <kbd>R</kbd>.",
        adv: "A → auto. [[All-in]] : E → Z → A → R → E."
      },
      combos: [
        { n: 'Harcèlement', k: 'A AA', deb: "Fouet, attaque.", adv: "A → auto." },
        { n: 'All-in', k: 'E Z A R', deb: "Ruée, esquive, fouet, ultime.", adv: "E → Z → A → R → E." },
        { n: 'Entrée', k: 'E E', deb: "Ruée sur un sbire, puis sur le champion.", adv: "E sbire → E champion." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires et harcèle au fouet."],
          ["Niveaux 4 à 6", "Fonce quand ton support immobilise."],
          ["Niveau 6", "Ultime sur les deux ennemis."],
          ["Après 14:00", "Entre au combat après ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], avance de niveau, [[all-in]] niveau 2-3."],
          ["6 à 14", "R sur les [[engage]] du support."],
          ["14 à 25", "[[Flank]] la [[backline]]."],
          ["25+", "R sur le groupe, Z contre leur [[ADC]]."]
        ]
      },
      waves: [
        ["Pour gagner un niveau", "Achève chaque sbire : ton expérience bonus compte."],
        ["Contre une ligne à distance", "Laisse la vague près de ta tour."],
        ["Après un kill", "Pousse et prends des plaques."]
      ],
      spikes: {
        strong: "Niveaux 2 et 3, puis à deux objets.",
        weak: "Contre les lignes qui la tiennent à distance.",
        list: [["Niveau 2", "Avance d'expérience"], ["Premier objet", "Attaque vite", 3032], ["Deux objets", "Coups critiques", 3031], ["Trois objets", "Sorts plus souvent", 6675]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Sa portée te harcèle avant que tu arrives. Laisse la vague près de ta tour et attends ton support."],
          ["Ashe", "Ses ralentissements te tiennent loin. Ruée sur un sbire pour la rattraper."],
          ["Varus", "Son harcèlement te touche de loin. Joue derrière tes sbires."],
          ["Ziggs", "Ses sorts traversent ton esquive. Ruée quand sa bombe est en recharge."],
          ["Seraphine", "Ses sorts ne sont pas des attaques : ton esquive ne sert pas. Entre seulement après son immobilisation."]
        ],
        easy: [
          ["Jinx", "Elle n'a pas de fuite tôt : ruée sur elle et esquive ses attaques."],
          ["Vayne", "Elle est faible tôt et attaque seulement : ton esquive gagne l'échange."],
          ["KogMaw", "Il n'a pas de fuite : ruée et ultime quand ton support immobilise."],
          ["Twitch", "Il est fragile au contact : ruée sur lui dès qu'il se montre."],
          ["Aphelios", "Il n'a pas de fuite : all-in au niveau 2 avec ton support."]
        ]
      },
      synergy: [
        ["Leona", "Elle immobilise : tu te rues et tu finis."],
        ["Taric", "Ses soins et boucliers sont renforcés sur toi."],
        ["Soraka", "Ses soins sont amplifiés par ta passive."],
        ["Nautilus", "Son ancre te donne des all-in faciles."]
      ],
      builds: [
        ["Pour attaquer vite", [3032], "Flèches des Yun Tal : vitesse d'attaque et coups critiques."],
        ["Pour les coups critiques", [3031], "Lame d'infini : plus de dégâts critiques."],
        ["Pour lancer plus de sorts", [6675], "Tremblelame navori : tes sorts reviennent plus vite."],
        ["Pour tenir au contact", [3072], "Soif-de-sang : soin et bouclier."],
        ["Contre les assassins", [3026], "Ange gardien : une deuxième vie."]
      ],
      teamfight: "Attends que ton support ou ta ligne de front engage. Ruée sur un ennemi au milieu, esquive si leur tireur te vise, ultime pour attirer tout le monde, puis finis leur carry.",
      mistakes: {
        deb: [
          ["Entrer seule en premier", "Attends que ton équipe engage."],
          ["Esquive contre un mage", "Elle n'esquive que les attaques."],
          ["Utiliser les deux ruées pour entrer", "Garde-en une pour sortir."]
        ],
        adv: [
          ["Rater des sbires", "Ta passive te donne de l'avance de niveau."],
          ["R au bord du groupe", "Ruée au milieu, puis R."],
          ["Jouer loin du support", "Ses soins sont renforcés sur toi."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Ruée sur un sbire près d'eux."],
          ["Ils ont des mages.", "Ton esquive ne les gêne pas : entre après leurs sorts."]
        ],
        adv: [
          ["Ils ont du [[peel]].", "Entre après leur [[CC]]."],
          ["Ils ont des [[ADC]] à autos.", "Z gagne le combat."]
        ]
      },
      compact: {
        deb: {
          early: ["Achève chaque sbire", "Harcèle au fouet", "Fonce après ton support"],
          mid: ["Ultime au milieu", "Esquive leur tireur"],
          late: ["Entre après ton équipe", "Garde une ruée"],
          keys: ["Z : esquive les attaques", "E : deux ruées", "R : fouet qui attire"]
        },
        adv: {
          early: ["All-in niveau 2", "Avance de niveau", "Support d'engage"],
          mid: ["Yun Tal puis Infini", "R sur les engages"],
          late: ["Flank la backline", "Z contre leur ADC"],
          keys: ["Soins alliés amplifiés", "A puis auto", "Ange contre assassins"]
        }
      }
    }
  }
};
