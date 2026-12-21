export default {
  id: 'Soraka',
  roles: {
    support: {
      identity: {
        deb: "Soraka est une <b>guérisseuse</b>. Elle se soigne en touchant un ennemi avec son étoile <kbd>A</kbd>, puis donne une partie de sa vie pour <b>soigner un allié</b> <kbd>Z</kbd>. Elle pose une zone qui empêche les sorts puis <b>immobilise</b> <kbd>E</kbd>, et son ultime <kbd>R</kbd> soigne <b>toute l'équipe</b>, partout sur la carte.",
        adv: "[[Enchanteur]] de soin pur : «Appel de l'étoile» [[slow]] et la soigne si elle touche un champion, ce qui alimente «Infusion astrale». «Équinoxe» empêche les sorts puis [[root]]. «Souhait» est un soin global. Sa [[win condition]] : gagner les longs [[trade]] par le [[sustain]] et retourner les combats avec R."
      },
      spells: {
        P: {
          deb: ["Tu cours plus vite vers les alliés blessés. Utile pour aller les soigner.", "Ignorer ce bonus : va vers l'allié blessé pour le rejoindre vite."],
          adv: ["«Salut» : [[MS]] vers les alliés bas en PV. Accélère tes rotations de soin.", "Courir vers un allié perdu : soigne celui qui peut encore être sauvé."],
          kw: ["Vitesse vers les blessés", "Va les soigner"]
        },
        A: {
          deb: ["Une étoile tombe sur une zone : elle blesse et ralentit. Si elle touche un champion, tu récupères de la vie.", "La lancer sur les sbires : vise le champion pour te soigner."],
          adv: ["«Appel de l'étoile» : [[slow]] + soin sur toi si champion touché. Ressource de ton Z.", "A ratée : vise où il va, pas où il est."],
          kw: ["A : étoile qui te soigne", "Vise le champion"]
        },
        Z: {
          deb: ["Tu donnes une partie de ta vie pour soigner un allié. Touche d'abord un ennemi avec l'étoile pour te soigner toi aussi.", "Soigner en étant bas : touche d'abord avec A pour remonter."],
          adv: ["«Infusion astrale» : soin coûteux en PV. Boucle A → Z pour un [[sustain]] infini.", "Z en boucle sans A : tu te vides et deviens une cible."],
          kw: ["Z : soigne un allié", "A d'abord"]
        },
        E: {
          deb: ["Une zone empêche les ennemis de lancer des sorts, puis immobilise ceux qui y restent.", "La lancer sur un ennemi libre : pose-la sur celui qui plonge."],
          adv: ["«Équinoxe» : zone qui coupe les sorts puis [[root]]. Contre [[dive]] et canalisations.", "E sans menace : garde-la contre leur [[engage]]."],
          kw: ["E : coupe les sorts", "Puis immobilise"]
        },
        R: {
          deb: ["Tu soignes immédiatement toute ton équipe, où qu'elle soit sur la carte.", "La lancer trop tard : utilise-la avant qu'un allié meure."],
          adv: ["«Souhait» : soin global instantané. Sauve un [[dive]] ou retourne un [[teamfight]].", "R gardé pour toi : surveille les barres de vie de la carte."],
          kw: ["R : soin global", "Avant leur mort"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur leur tireur pour te soigner, puis <kbd>Z</kbd> sur ton tireur blessé. S'ils foncent, <kbd>E</kbd> sur eux.",
        adv: "A (soin) → Z → A → Z. E sur l'[[engage]], R global."
      },
      combos: [
        { n: 'Boucle de soin', k: 'A Z', deb: "Étoile, puis soin.", adv: "A touche → Z." },
        { n: 'Défense', k: 'E A', deb: "Zone, étoile.", adv: "E sur le plongeur → A." },
        { n: 'Sauvetage', k: 'R Z', deb: "Soin global, puis soin.", adv: "R → Z sur le carry." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Touche leur tireur avec l'étoile."],
          ["Niveaux 4 à 6", "Soigne ton tireur après chaque échange."],
          ["Niveau 6", "Soin global sur les combats de la carte."],
          ["Après 14:00", "Reste derrière l'équipe et soigne."]
        ],
        adv: [
          ["0 à 6", "Boucle A/Z, [[trade]] long."],
          ["6 à 14", "R global sur les [[skirmish]]."],
          ["14 à 25", "[[Sustain]] en siège, E en défense."],
          ["25+", "R au bon moment en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Étoile sur leur tireur quand il prend un sbire."],
        ["Contre un support d'engage", "Reste derrière tes sbires, E prête."],
        ["En siège", "Soigne ton équipe pour qu'elle reste."]
      ],
      spikes: {
        strong: "Niveau 6 et en combat long.",
        weak: "Contre les engages et l'anti-soin.",
        list: [["Niveau 6", "Soin global"], ["Premier objet", "Soins répétés", 6617], ["Deux objets", "Soins renforcés", 6616], ["Trois objets", "Soin de zone", 3107]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin te tue. Reste derrière les sbires et garde E."],
          ["Pyke", "Il t'attire et t'exécute. E sur lui quand il plonge."],
          ["Nautilus", "Il t'atteint toujours. E sur lui à son arrivée."],
          ["Leona", "Elle plonge sur toi. E sous elle pour la bloquer."],
          ["Zyra", "Ses plantes te harcèlent. Recule hors de sa zone et soigne."]
        ],
        easy: [
          ["Yuumi", "Elle soigne moins : boucle A/Z et gagne les échanges longs."],
          ["Sona", "Elle est fragile : étoile sur elle."],
          ["Milio", "Il ne t'engage pas : soigne et harcèle."],
          ["Taric", "Il doit se coller : E sous lui."],
          ["Zilean", "Il a peu de dégâts : soigne et harcèle."]
        ]
      },
      synergy: [
        ["Aphelios", "Il n'a pas de fuite : tes soins le gardent en vie."],
        ["KogMaw", "Il tire longtemps : ta boucle de soin le soutient."],
        ["Jinx", "Elle reste derrière : tu la soignes de loin."],
        ["Vayne", "Elle gagne les combats longs : soigne-la."]
      ],
      builds: [
        ["Contre du poke", [6617], "Régénérateur de pierre de lune : soins répétés."],
        ["Pour les soins", [6616], "Bâton des flots : soins renforcés."],
        ["Contre une équipe de dive", [3107], "Rédemption : soin de zone à distance."],
        ["Contre du CC", [3222, 6620], "Mikael et Échos d'Helia : libère et soigne."]
      ],
      teamfight: "Reste derrière ton équipe. Touche avec l'étoile pour te soigner, puis soigne le carry. E sur ceux qui plongent. R quand plusieurs alliés sont bas.",
      mistakes: {
        deb: [
          ["Soigner en étant basse", "Le soin coûte ta vie : touche d'abord avec l'étoile."],
          ["Avancer devant les sbires", "Tu es la première cible : reste derrière."],
          ["Ultime trop tard", "Un mort ne se soigne pas : lance-le avant."]
        ],
        adv: [
          ["E sans menace", "C'est ta seule défense : garde-la contre l'[[engage]]."],
          ["Z sans A", "Tu te vides : boucle A/Z pour durer."],
          ["Ignorer l'[[anti-heal]] ennemi", "Tes soins valent moins : joue la position et E."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'attraper.", "Reste derrière les sbires, E prête."],
          ["Ils vont réduire tes soins.", "Joue la zone et le ralentissement."]
        ],
        adv: [
          ["Ils ont de l'[[anti-heal]].", "Mikael et E en défense."],
          ["Ils ont du [[dive]].", "Rédemption et E sous eux."]
        ]
      },
      compact: {
        deb: {
          early: ["Étoile sur leur tireur", "Soigne après l'échange", "Derrière les sbires"],
          mid: ["Soin global", "E sur ceux qui foncent"],
          late: ["Reste derrière l'équipe", "Soigne le carry"],
          keys: ["A : étoile qui te soigne", "Z : soigne un allié", "R : soin global"]
        },
        adv: {
          early: ["Boucle A/Z", "Trade long", "E en défense"],
          mid: ["R global", "Pierre de lune"],
          late: ["Sustain en siège", "R au bon moment"],
          keys: ["A touche puis Z", "E coupe les sorts", "R avant la mort"]
        }
      }
    }
  }
};
