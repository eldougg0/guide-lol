export default {
  id: 'Milio',
  roles: {
    support: {
      identity: {
        deb: "Milio est un petit support de <b>feu</b> qui <b>protège et soigne</b>. Il donne des <b>boucliers</b> <kbd>E</kbd> à son tireur, pose un <b>feu de camp</b> <kbd>Z</kbd> qui soigne et allonge la portée, et repousse les ennemis avec sa boule de feu <kbd>A</kbd>. Son ultime <kbd>R</kbd> soigne ses alliés et les <b>libère</b> des étourdissements.",
        adv: "[[Enchanteur]] de [[peel]] : «Chaud devant !» (2 charges) donne [[shield]] et [[MS]], «Feu de camp» suit un allié en lui donnant de la portée et du soin, «Ultra méga boule de feu» repousse un plongeur. «Flammes vitales» retire le [[CC]] de toute l'équipe : un contre direct aux [[engage]]. Sa [[win condition]] : rendre ton [[ADC]] intouchable et annuler l'[[engage]] adverse avec R."
      },
      spells: {
        P: {
          deb: ["Tes sorts sur un allié lui donnent du feu : sa prochaine attaque fait plus de dégâts et brûle. Mets tes boucliers sur ton tireur quand il attaque.", "Les mettre quand ton tireur ne tape pas : le bonus de feu se perd."],
          adv: ["«Tout feu tout flamme» : tes sorts alliés enchantent les prochains dégâts (brûlure). E juste avant le [[trade]] de ton [[ADC]].", "Boucliers donnés hors échange : enchantement perdu."],
          kw: ["Sorts alliés : feu", "Plus de dégâts"]
        },
        A: {
          deb: ["Tu tires une boule de feu qui <b>repousse</b> un ennemi, puis retombe en ralentissant autour. Pour éloigner celui qui fonce sur ton tireur.", "La lancer à travers les sbires : elle s'arrête sur eux."],
          adv: ["«Ultra méga boule de feu» : [[skillshot]] qui repousse, puis zone de [[slow]]. Ton [[peel]] principal contre les plongeurs.", "A en [[poke]] quand un [[engage]] adverse peut arriver : tu n'as plus de [[peel]]."],
          kw: ["A : boule qui repousse", "Puis ralentit"]
        },
        Z: {
          deb: ["Tu poses un feu de camp qui suit un allié : il le soigne et lui donne <b>plus de portée</b>. Parfait sur ton tireur en combat.", "Le poser loin des alliés : il suit le plus proche."],
          adv: ["«Feu de camp» : zone qui suit l'allié le plus proche, soin + portée d'attaque. Ton tireur [[trade]] hors de portée adverse.", "Z sur un allié au contact : la portée sert moins."],
          kw: ["Z : feu de camp", "Plus de portée"]
        },
        E: {
          deb: ["Tu lances un bouclier sur un allié, qui court aussi plus vite. Tu as deux charges : deux boucliers d'affilée.", "Utiliser les deux charges pour rien : garde-en une pour le danger."],
          adv: ["«Chaud devant !» : [[shield]] + [[MS]], 2 charges, recharge courte. Les deux sur la même cible = gros bouclier.", "Charges vides au moment du [[burst]] : garde-en une."],
          kw: ["E : bouclier", "Deux charges"]
        },
        R: {
          deb: ["Tu soignes tous tes alliés autour et tu les <b>libères</b> des étourdissements et immobilisations. Lance-le quand ton tireur est attrapé.", "Le lancer trop tôt : attends l'immobilisation."],
          adv: ["«Flammes vitales» : soin de zone + retrait du [[CC]]. Contre l'[[engage]] adverse : R juste après leur [[stun]] ou [[knock-up]].", "R avant le [[CC]] : il n'y a rien à retirer, attends."],
          kw: ["R : soigne et libère", "Contre leur contrôle"]
        }
      },
      links: {
        deb: "Bouclier <kbd>E</kbd> sur ton tireur quand il attaque. Feu de camp <kbd>Z</kbd> en combat. Boule <kbd>A</kbd> sur celui qui fonce. Ultime <kbd>R</kbd> quand ton tireur est immobilisé.",
        adv: "E → [[trade]] de l'[[ADC]] → Z en combat. A en [[peel]]. R après leur [[CC]]."
      },
      combos: [
        { n: 'Échange', k: 'E Z', deb: "Bouclier et feu de camp sur ton tireur.", adv: "E + Z sur l'[[ADC]]." },
        { n: 'Protection', k: 'A E', deb: "Repousse le plongeur, bouclier.", adv: "A → E E." },
        { n: 'Libération', k: 'R', deb: "Libère et soigne.", adv: "R après leur [[CC]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Bouclier sur ton tireur quand il échange."],
          ["Niveaux 4 à 6", "Garde la boule pour celui qui fonce."],
          ["Niveau 6", "Ultime : vous résistez aux immobilisations."],
          ["Après 14:00", "Reste avec ton tireur, feu de camp sur lui."]
        ],
        adv: [
          ["0 à 6", "E sur les [[trade]], [[sustain]]."],
          ["6 à 14", "Vision et [[peel]]."],
          ["14 à 25", "Z portée sur l'[[ADC]], R contre l'[[engage]]."],
          ["25+", "[[Peel]] l'[[hypercarry]]."]
        ]
      },
      waves: [
        ["En ligne", "Laisse les sbires à ton tireur."],
        ["Pour échanger", "Bouclier sur ton tireur quand leur tireur prend un sbire."],
        ["Avant un [[objectif]]", "Pose des balises, reste avec ton tireur."]
      ],
      spikes: {
        strong: "Niveau 6 et après Régénérateur de pierre de lune.",
        weak: "Contre les supports qui harcèlent beaucoup.",
        list: [["Niveau 6", "Libération"], ["Premier objet", "Boucliers renforcés", 6617], ["Deux objets", "Soins renforcés", 6616], ["Trois objets", "Soin de zone", 3107]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il vous harcèle de très loin et tes boucliers ne compensent pas tout. Reste derrière les sbires et achète Rédemption pour soigner l'équipe."],
          ["Brand", "Ses dégâts de zone traversent tes boucliers et brûlent tout le monde. Écarte-toi de ton tireur pour ne pas être pris ensemble."],
          ["Zyra", "Ses plantes harcèlent et ta boule ne les arrête pas. Recule de sa zone et attends que les plantes disparaissent."],
          ["Velkoz", "Il vous harcèle de loin et casse tes boucliers. Joue sur le côté de ses lignes de sorts."],
          ["Swain", "Il se soigne dans son ultime et vous attrape. Garde R pour retirer son immobilisation."]
        ],
        easy: [
          ["Leona", "Son [[engage]] repose sur l'étourdissement : R juste après, ton tireur est libéré et soigné."],
          ["Nautilus", "Son ultime et son crochet immobilisent : R après, il a tout gâché."],
          ["Blitzcrank", "Après son grappin, boule pour le repousser loin de la cible attrapée."],
          ["Alistar", "Son combo projette et repousse : R retire le contrôle, puis boule."],
          ["Rell", "Son immobilisation de groupe est annulée par ton R."]
        ]
      },
      synergy: [
        ["Jinx", "Ton feu de camp lui donne encore plus de portée : elle tire sans être touchée."],
        ["Lucian", "Tes boucliers renforcent ses deux attaques suivantes et ton feu les enflamme."],
        ["KogMaw", "Il ne bouge pas en combat : tes boucliers, ta portée et ta boule le gardent en vie."],
        ["Aphelios", "Il n'a aucune fuite : ton ultime le libère quand on l'immobilise."]
      ],
      builds: [
        ["Contre beaucoup de [[CC]]", [3222], "Bénédiction de Mikael : un deuxième nettoyage en plus de ton ultime."],
        ["Contre du [[poke]] constant", [3107], "Rédemption : soin de zone avant le combat."],
        ["Avec un tireur qui tape vite", [6616], "Bâton des flots : tes soins et boucliers lui donnent des dégâts."],
        ["Pour plus de dégâts", [6620], "Échos d'Helia : tes boucliers font aussi des dégâts."]
      ],
      teamfight: "Reste derrière ton tireur, feu de camp sur lui pour la portée, boucliers quand il est attaqué. Boule sur le plongeur. Ultime juste après leur immobilisation, pas avant.",
      mistakes: {
        deb: [
          ["Ultime trop tôt", "Il retire les immobilisations déjà là : attends qu'ils aient lancé la leur."],
          ["Boule à travers les sbires", "Elle s'arrête sur eux : vise quand le plongeur est dégagé."],
          ["Utiliser tes deux boucliers pour rien", "Garde une charge pour le moment où on attaque ton tireur."]
        ],
        adv: [
          ["Z sur un allié au contact", "La portée sert surtout à ton tireur : pose-le près de lui."],
          ["E hors d'un [[trade]]", "L'enchantement se perd : donne-le juste avant que ton [[ADC]] tape."],
          ["Jouer devant ton tireur", "Tu es fragile et ton [[peel]] marche de derrière : reste derrière lui."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont immobiliser ton tireur.", "Ultime juste après : il est libéré et soigné."],
          ["Ils vont vous harceler de loin.", "Reste derrière les sbires et donne des boucliers après leurs sorts."]
        ],
        adv: [
          ["Ils ont un [[engage]] dur.", "Garde R pour juste après leur [[CC]], et A pour repousser."],
          ["Ils ont du [[poke]].", "Rédemption et position large derrière les sbires."]
        ]
      },
      compact: {
        deb: {
          early: ["Bouclier en échange", "Laisse les sbires", "Garde la boule"],
          mid: ["Ultime au niveau 6", "Balises au dragon"],
          late: ["Feu de camp sur tireur", "Ultime après contrôle"],
          keys: ["E : bouclier", "A : repousse", "R : libère"]
        },
        adv: {
          early: ["E avant le trade", "Sustain en ligne", "A en peel"],
          mid: ["Régénérateur en premier", "Vision et peel"],
          late: ["Z portée sur ADC", "R contre l'engage"],
          keys: ["R après le CC", "Mikael en plus", "Deux charges de E"]
        }
      }
    }
  }
};
