export default {
  id: 'Janna',
  roles: {
    support: {
      identity: {
        deb: "Janna est une support qui <b>protège</b>. Elle donne un <b>bouclier</b> <kbd>E</kbd> à son tireur, <b>repousse</b> les ennemis avec sa tornade <kbd>A</kbd> et son ultime <kbd>R</kbd>, qui <b>soigne</b> aussi ses alliés. Elle est faite pour garder son tireur en vie.",
        adv: "[[Enchanteur]] de [[disengage]] : «Vent hurlant» [[knock-up]] en ligne, «Mousson» repousse tout le monde puis soigne. «Œil du cyclone» [[shield]] + AD bonus pour gagner les [[trade]] de ton [[ADC]]. Sa [[win condition]] : annuler chaque [[engage]] adverse et rendre ton carry intouchable, pas lancer les combats."
      },
      spells: {
        P: {
          deb: ["Tes alliés courent plus vite quand ils viennent vers toi. Tes sorts font un peu plus de dégâts selon ta vitesse.", "Rester devant ton équipe : le bonus aide ceux qui reviennent vers toi."],
          adv: ["«Zéphyr» : [[MS]] alliée vers Janna, dégâts bonus selon ta [[MS]] bonus. Utile pour regrouper et pour les replis.", "L'oublier en repli : place-toi derrière ton équipe pour qu'elle te rejoigne."],
          kw: ["Alliés vers toi : vite", "Place-toi derrière"]
        },
        A: {
          deb: ["Tu crées une tornade qui grandit. Relance pour la lâcher : elle avance et <b>projette en l'air</b> les ennemis touchés. Plus tu attends, plus elle va loin.", "La lancer droit sur un ennemi qui la voit venir : lance-la quand il fonce sur vous."],
          adv: ["«Vent hurlant» : [[knock-up]] en ligne, portée selon la charge. Parfaite contre les dashes et les [[engage]] en ligne droite ({c:Leona}, {c:Nautilus}).", "La lâcher trop tôt contre un [[engage]] : garde-la pour la fin de son dash."],
          kw: ["A : tornade", "Projette en l'air"]
        },
        Z: {
          deb: ["Passif : tu cours plus vite et tu passes à travers les unités. Actif : dégâts et ralentissement sur un ennemi.", "La lancer pour rien : l'actif enlève ta vitesse un moment."],
          adv: ["«Alizé» : [[MS]] passive et traversée d'unités ; actif ciblé [[slow]] + dégâts, qui coupe ta [[MS]] passive le temps de la recharge. Sers-t'en pour [[poke]] ou ralentir un plongeur.", "Spam Z en ligne : tu perds ta vitesse de repositionnement."],
          kw: ["Z : ralentit", "Passif : vitesse"]
        },
        E: {
          deb: ["Tu donnes un <b>bouclier</b> à un allié (ou à une tour). Pendant qu'il dure, l'allié fait plus de dégâts. Mets-le sur ton tireur quand il attaque ou quand il est attaqué.", "Le mettre sans raison : garde-le pour un échange ou un danger."],
          adv: ["«Œil du cyclone» : [[shield]] + AD bonus. En ligne, sur l'[[ADC]] au moment du [[trade]] ; en [[siege]] ennemi, sur la tour pour la protéger.", "E en retard sur le [[burst]] : anticipe l'[[engage]] adverse."],
          kw: ["E : bouclier", "Plus de dégâts"]
        },
        R: {
          deb: ["Tu crées une tempête : elle <b>repousse</b> tous les ennemis proches, puis tu <b>soignes</b> tes alliés autour tant que tu ne bouges pas.", "Repousser les ennemis vers ton équipe par erreur : place-toi entre eux et ton tireur."],
          adv: ["«Mousson» : repoussement de zone puis soin canalisé. Annule un [[dive]] ou un [[engage]] complet ; peut aussi renvoyer une cible vers ton équipe en te plaçant derrière elle.", "Canaliser le soin sous la menace : bouge si un autre ennemi arrive."],
          kw: ["R : repousse", "Puis soigne"]
        }
      },
      links: {
        deb: "Bouclier <kbd>E</kbd> sur ton tireur quand il attaque. Tornade <kbd>A</kbd> quand un ennemi fonce sur vous. Ultime <kbd>R</kbd> pour repousser tout le monde et soigner.",
        adv: "E sur l'[[ADC]] au [[trade]] → Z pour [[slow]] → A contre l'[[engage]]. R en dernier recours contre un [[dive]] ou pour renvoyer une cible."
      },
      combos: [
        { n: 'Échange', k: 'E Z', deb: "Bouclier sur ton tireur pendant qu'il tape, puis ralentissement sur l'ennemi.", adv: "E sur l'[[ADC]] au [[trade]], Z sur la cible." },
        { n: 'Contre-engage', k: 'A E', deb: "Tornade sur celui qui fonce, bouclier sur ton tireur.", adv: "A à la fin de son dash, E sur l'[[ADC]]." },
        { n: 'Sauvetage', k: 'R', deb: "Ultime : repousse tout le monde et soigne.", adv: "R entre la menace et ton carry." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Bouclier sur ton tireur quand il attaque. Ralentis l'ennemi qui s'approche."],
          ["Niveaux 4 à 6", "Garde la tornade pour leur support qui fonce."],
          ["Niveau 6", "Ultime : vous pouvez jouer plus près d'eux."],
          ["Après 14:00", "Reste avec ton tireur et pose des balises."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] Z, E sur les [[trade]] de l'[[ADC]]."],
          ["6 à 14", "Vision autour du dragon, [[disengage]] des [[gank]]."],
          ["14 à 25", "[[Peel]] l'[[hypercarry]]."],
          ["25+", "R sur le [[dive]] adverse."]
        ]
      },
      waves: [
        ["Ligne qui pousse vers vous", "Laisse ton tireur [[farm]] près de la tour : tes sorts désengagent bien."],
        ["Pour échanger", "Pendant que leur tireur prend un sbire, E sur le tien et Z sur lui."],
        ["Avant un [[roam]]", "Reste : tu protèges ton tireur, il est seul sans toi."]
      ],
      spikes: {
        strong: "Niveau 6 et après Régénérateur de pierre de lune.",
        weak: "Contre les supports qui vous [[poke]] de loin.",
        list: [["Niveau 6", "Mousson"], ["Premier objet", "Boucliers renforcés", 6617], ["Deux objets", "Soins renforcés", 6616], ["Trois objets", "Soin de zone", 3107]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il vous [[poke]] de très loin et tu ne peux pas l'atteindre. Reste derrière les sbires et garde E pour soigner l'échange perdu."],
          ["Brand", "Ses dégâts de zone traversent ton bouclier. Esquive ses sorts sur le côté et ne reste pas groupée avec ton tireur."],
          ["Velkoz", "Il vous [[poke]] et casse ton bouclier. Joue sur le côté de sa ligne de sorts."],
          ["Zyra", "Ses plantes font des dégâts que tu ne peux pas repousser. Recule de la zone et attends que ses plantes disparaissent."],
          ["Swain", "Son ultime le soigne et ta tornade ne l'arrête pas. Ne te laisse pas attraper par son E."]
        ],
        easy: [
          ["Leona", "Elle fonce sur vous : tornade à la fin de son saut."],
          ["Nautilus", "Son crochet se voit : tornade quand il arrive."],
          ["Alistar", "Son combo de près : tornade et bouclier, il reste sans rien."],
          ["Rell", "Elle doit s'approcher : tornade pendant son saut."],
          ["Blitzcrank", "Son grappin vous rapproche : tornade sur lui, il tombe."]
        ]
      },
      synergy: [
        ["Jinx", "Elle n'a pas de fuite avant ses kills : tornade et ultime la gardent en vie le temps qu'elle s'emballe."],
        ["KogMaw", "Il ne bouge presque pas en combat : ta tornade et ton ultime repoussent ceux qui plongent sur lui."],
        ["Draven", "Ton bouclier lui donne des dégâts en plus : il gagne chaque échange en ligne."],
        ["Aphelios", "Il n'a aucun sort de fuite : ta tornade et ta Mousson remplacent sa fuite."]
      ],
      builds: [
        ["Contre beaucoup de [[CC]]", [3222], "Bénédiction de Mikael : tu libères ton tireur d'un [[stun]]."],
        ["Contre du [[poke]] constant", [3107], "Rédemption : soigne toute ton équipe à distance."],
        ["Avec un tireur qui tape vite", [6616], "Bâton des flots : tes soins et boucliers donnent des dégâts."],
        ["Contre des équipes qui tiennent", [6620], "Échos d'Helia : tes boucliers font aussi des dégâts."]
      ],
      teamfight: "Reste près de ton tireur. Tornade <kbd>A</kbd> sur celui qui fonce, bouclier <kbd>E</kbd> sur l'allié attaqué. Ultime <kbd>R</kbd> si plusieurs ennemis plongent sur ton tireur.",
      mistakes: {
        deb: [
          ["Lancer la tornade trop tôt", "Elle se voit de loin : attends que l'ennemi fonce sur vous, il ne peut plus l'éviter."],
          ["Repousser les ennemis vers ton équipe", "Place-toi entre eux et ton tireur avant ton ultime."],
          ["Gâcher le bouclier", "Mets-le quand ton tireur attaque ou est attaqué, pas en marchant."]
        ],
        adv: [
          ["Spam Z en ligne", "L'actif coupe ta [[MS]] passive : garde-la pour ralentir un plongeur."],
          ["Canaliser R sous la menace", "Si un autre ennemi arrive, bouge : le soin s'arrête mais tu survis."],
          ["Jouer devant ton équipe", "«Zéphyr» accélère ceux qui viennent vers toi : reste derrière ton [[ADC]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur ton tireur.", "Garde la tornade pour la fin de leur saut."],
          ["Ils vont vous harceler de loin.", "Reste derrière les sbires et mets le bouclier après leur sort."]
        ],
        adv: [
          ["Ils ont des [[engage]] en ligne droite.", "A sur la fin du dash : le [[knock-up]] les arrête au contact."],
          ["Ils ont du [[poke]] de zone.", "Rédemption et position large : ton bouclier ne bloque pas tout."]
        ]
      },
      compact: {
        deb: {
          early: ["Bouclier sur ton tireur", "Ralentis qui s'approche", "Reste derrière les sbires"],
          mid: ["Tornade contre leur saut", "Balises autour du dragon"],
          late: ["Reste avec ton tireur", "Ultime contre la plongée"],
          keys: ["E : bouclier", "A : tornade", "R : repousse et soigne"]
        },
        adv: {
          early: ["E au trade", "Poke avec Z", "Ligne près de la tour"],
          mid: ["Disengage des gank", "Vision au dragon"],
          late: ["Peel l'hypercarry", "R sur leur dive"],
          keys: ["A en fin de dash", "Mikael contre CC", "Place-toi derrière"]
        }
      }
    }
  }
};
