export default {
  id: 'Xayah',
  roles: {
    adc: {
      identity: {
        deb: "Xayah est une <b>tireuse à plumes</b>. Ses dagues <kbd>A</kbd> et ses attaques après un sort laissent des <b>plumes au sol</b>. Quand elle les <b>rappelle</b> <kbd>E</kbd>, elles blessent et <b>immobilisent</b> les ennemis sur leur chemin. Son ultime <kbd>R</kbd> la fait sauter en l'air : <b>personne ne peut la toucher</b>.",
        adv: "Tireuse autonome : «Plumes perçantes» après chaque sort, les 3 prochaines attaques traversent et posent des plumes. «Appel des lames» : racine si 3 plumes touchent. «Rafale de plumes» : intouchable, esquive les engages et pose 5 plumes. Sa [[win condition]] : placer les plumes, puis rappeler sur plusieurs cibles en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, tes prochaines attaques traversent les ennemis et posent des plumes au sol.", "Oublier tes plumes : regarde le sol, elles servent pour le rappel."],
          adv: ["«Plumes perçantes» : 3 AA traversantes avec plume après sort.", "Sorts sans AA : tisse tes attaques pour poser des plumes."],
          kw: ["Sort puis plumes", "Regarde le sol"]
        },
        A: {
          deb: ["Deux dagues qui blessent et laissent deux plumes au bout de leur course.", "Les lancer sans viser derrière l'ennemi : les plumes doivent revenir à travers lui."],
          adv: ["«Dagues jumelles» : 2 plumes, [[poke]] en ligne.", "A sans alignement : vise pour que le retour le traverse."],
          kw: ["A : deux dagues", "Plumes derrière lui"]
        },
        Z: {
          deb: ["Tu attaques plus vite pendant quelques secondes. Si tu touches un champion, tu cours aussi plus vite.", "L'utiliser sans cible : lance-la au début d'un vrai combat."],
          adv: ["«Plumage mortel» : vitesse d'attaque, vitesse de déplacement sur champion, plumes.", "Z hors combat : garde-la pour le duel."],
          kw: ["Z : attaque plus vite", "Au vrai combat"]
        },
        E: {
          deb: ["Toutes tes plumes reviennent vers toi. Un ennemi touché par trois plumes est immobilisé.", "Rappeler avec une seule plume : attends d'en avoir plusieurs derrière lui."],
          adv: ["«Appel des lames» : racine à 3 plumes, dégâts par plume.", "E prématuré : place-toi pour aligner les plumes."],
          kw: ["E : rappelle les plumes", "Trois plumes : racine"]
        },
        R: {
          deb: ["Tu sautes en l'air : rien ne peut te toucher un instant, et tu lances des plumes devant toi.", "Le garder pour attaquer : il sert à esquiver leur engage."],
          adv: ["«Rafale de plumes» : intouchable, 5 plumes, esquive de [[CC]].", "R offensif seul : garde-le pour l'engage adverse."],
          kw: ["R : intouchable un instant", "Esquive leur engage"]
        }
      },
      links: {
        deb: "Lance <kbd>A</kbd> derrière l'ennemi, frappe pour poser des plumes, puis <kbd>E</kbd>. Si on te saute dessus : <kbd>R</kbd>, puis <kbd>E</kbd>.",
        adv: "A → AA ×3 → Z → E (racine). Défense : R → E."
      },
      combos: [
        { n: 'Racine', k: 'A E', deb: "Dagues derrière, rappel.", adv: "A → AA → E." },
        { n: 'Esquive', k: 'R E', deb: "Saut, rappel.", adv: "R → E sur le plongeur." },
        { n: 'Duel', k: 'Z A E', deb: "Vitesse, dagues, rappel.", adv: "Z → A → AA → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme, dagues sur leur tireur."],
          ["Niveaux 4 à 6", "Plumes derrière lui, rappel."],
          ["Niveau 6", "Saut contre leur engage."],
          ["Après 14:00", "Rappel sur plusieurs ennemis."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[poke]] A."],
          ["6 à 14", "[[Skirmish]] avec R gardé."],
          ["14 à 25", "Plumes en [[teamfight]]."],
          ["25+", "E multi-racine."]
        ]
      },
      waves: [
        ["Pour pousser", "Attaques traversantes après un sort."],
        ["Contre un support d'engage", "Garde le saut."],
        ["Avant un dragon", "Pousse avec les plumes."]
      ],
      spikes: {
        strong: "Niveau 6 et deux objets.",
        weak: "Niveaux 1 à 5 contre le poke.",
        list: [["Niveau 6", "Saut intouchable"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Recharges", 6675]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Elle te harcèle de loin. Farme et attends ton saut."],
          ["Draven", "Ses haches te punissent. Reste derrière tes sbires."],
          ["Varus", "Son poke te vide. Dagues quand il charge."],
          ["Ziggs", "Il pousse et harcèle. Farme sous ta tour."],
          ["Ezreal", "Il te harcèle à distance. Pose tes plumes près de lui."]
        ],
        easy: [
          ["KogMaw", "Il est lent : racine et duel."],
          ["Jinx", "Elle est lente sans buff : plumes et duel."],
          ["Aphelios", "Il n'a pas de fuite : racine."],
          ["Twitch", "Il est fragile : racine."],
          ["Sivir", "Elle est faible en duel : pression."]
        ]
      },
      synergy: [
        ["Rakan", "Vous rappelez ensemble."],
        ["Nautilus", "Son crochet : rappel."],
        ["Thresh", "Sa lanterne et ton saut."],
        ["Leona", "Elle immobilise : plumes."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les sorts", [6675], "Tremblelame navori : recharges plus courtes."],
        ["Contre des tanks", [3036], "Salutations de Dominik."]
      ],
      teamfight: "Reste derrière. Pose tes plumes en attaquant. Saute quand ils engagent, puis rappelle toutes les plumes à travers leur groupe.",
      mistakes: {
        deb: [
          ["Rappel avec une plume", "Pas de racine : attends trois plumes derrière lui."],
          ["Saut en attaque", "Plus d'esquive : garde-le contre leur engage."],
          ["Dagues devant l'ennemi", "Pas de retour sur lui : vise derrière."]
        ],
        adv: [
          ["Sorts sans attaques", "Pas de plumes : tisse les AA."],
          ["E prématuré", "Peu de dégâts : aligne les plumes."],
          ["Z hors combat", "Duel perdu : garde-la."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde le saut et rappelle les plumes après."],
          ["Ils vont te harceler de loin.", "Farme derrière tes sbires et attends."]
        ],
        adv: [
          ["Ils ont des tanks.", "Salutations de Dominik et racine du carry."],
          ["Ils ont du [[dive]].", "R à leur arrivée puis E."]
        ]
      },
      compact: {
        deb: {
          early: ["Dagues derrière lui", "Farme avec les plumes", "Garde le saut"],
          mid: ["Rappel sur la racine", "Saut contre l'engage"],
          late: ["Plumes sur leur groupe", "Reste derrière"],
          keys: ["A : deux dagues", "E : rappelle les plumes", "R : intouchable un instant"]
        },
        adv: {
          early: ["Farm et poke", "AA entre les sorts", "R gardé"],
          mid: ["Skirmish au Z", "Yun Tal en premier"],
          late: ["E multi-racine", "R contre le dive"],
          keys: ["Trois plumes", "R anti-engage", "Plumes traversantes"]
        }
      }
    }
  }
};
