export default {
  id: 'Sona',
  roles: {
    support: {
      identity: {
        deb: "Sona est une <b>musicienne</b> fragile mais très utile. Chaque sort donne une <b>aura</b> aux alliés proches : dégâts <kbd>A</kbd>, soin et bouclier <kbd>Z</kbd>, ou vitesse <kbd>E</kbd>. Tous les trois sorts, sa prochaine attaque est <b>renforcée</b>. Son ultime <kbd>R</kbd> <b>étourdit</b> en les faisant danser.",
        adv: "[[Enchanteur]] de [[scaling]] : «Accord de puissance» donne de la hâte à chaque sort bien placé et un accord renforcé tous les trois sorts. «Hymne à la bravoure» fait du [[poke]] automatique, «Aria de persévérance» soigne et protège, «Mélodie de vélocité» donne du [[MS]]. «Crescendo» est un [[stun]] de zone en ligne. Sa [[win condition]] : survivre à la ligne, puis enchaîner les auras en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tous les trois sorts, ta prochaine attaque est renforcée selon le dernier sort : plus de dégâts, moins de dégâts ennemis, ou un ralentissement.", "Oublier l'attaque renforcée : après trois sorts, attaque tout de suite leur tireur."],
          adv: ["«Accord de puissance» : accord tous les 3 sorts, effet du dernier sort lancé. Hâte cumulée sur sorts bien placés.", "Accord lancé sur un sbire : garde-le pour le champion."],
          kw: ["Trois sorts : attaque forte", "Vise leur tireur"]
        },
        A: {
          deb: ["Deux ondes frappent les deux ennemis les plus proches, champions en priorité. Les alliés que ton aura touche font plus de dégâts.", "La lancer hors de portée : approche-toi un peu de leur tireur."],
          adv: ["«Hymne à la bravoure» : [[poke]] ciblé automatique + aura de dégâts. Ton échange principal.", "A quand leur engage est prêt : avance seulement quand ils l'ont lancé."],
          kw: ["A : harcèlement facile", "Aura de dégâts"]
        },
        Z: {
          deb: ["Tu te soignes, ainsi que l'allié blessé le plus proche. Ton aura donne aussi un bouclier.", "La lancer tôt sur un allié plein : garde-la quand il a perdu de la vie."],
          adv: ["«Aria de persévérance» : soin + [[shield]] d'aura. Gagne les échanges longs.", "Z avant leur riposte : garde-la pour la réponse."],
          kw: ["Z : soin et bouclier", "Allié blessé"]
        },
        E: {
          deb: ["Toi et tes alliés proches courez plus vite. Sert à fuir ou à rattraper.", "La lancer sans raison : garde-la pour fuir ou poursuivre."],
          adv: ["«Mélodie de vélocité» : [[MS]] de groupe. [[Disengage]] ou rotation rapide.", "E en ligne sans menace : garde-la contre leur [[engage]]."],
          kw: ["E : vitesse d'équipe", "Fuir ou rattraper"]
        },
        R: {
          deb: ["Une onde en ligne qui <b>étourdit</b> les ennemis touchés : ils dansent. Vise plusieurs ennemis.", "La lancer sur un seul ennemi loin : attends qu'ils soient plusieurs."],
          adv: ["«Crescendo» : [[stun]] de zone en ligne. [[Engage]] ou réponse à leur plongée.", "R en premier sans ton équipe : attends que ton tank suive."],
          kw: ["R : étourdit en ligne", "Plusieurs ennemis"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur leur tireur, puis attaque. Quand ton tireur est blessé, <kbd>Z</kbd>. Pour fuir, <kbd>E</kbd>.",
        adv: "A → auto → Z → accord renforcé. R sur le groupe, E pour la suite."
      },
      combos: [
        { n: 'Harcèlement', k: 'A AA', deb: "Ondes, puis attaque.", adv: "A → auto à l'aura." },
        { n: 'Échange long', k: 'A Z AA', deb: "Ondes, soin, attaque.", adv: "A → Z → accord." },
        { n: 'Combat', k: 'R A Z E', deb: "Danse, ondes, soin, vitesse.", adv: "R → A → Z → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle avec A, reste derrière les sbires."],
          ["Niveaux 4 à 6", "Soigne ton tireur après les échanges."],
          ["Niveau 6", "Étourdis plusieurs ennemis avec l'ultime."],
          ["Après 14:00", "Reste au milieu de ton équipe pour les auras."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, survie contre l'[[engage]]."],
          ["6 à 14", "R sur les [[skirmish]] de [[drake]]."],
          ["14 à 25", "Auras de groupe, pierre de lune."],
          ["25+", "R d'[[engage]] sur le groupe."]
        ]
      },
      waves: [
        ["Pour échanger", "A quand leur tireur prend un sbire."],
        ["Contre un support d'engage", "Reste derrière tes sbires."],
        ["Si ton tireur pousse", "Pose une balise dans la rivière."]
      ],
      spikes: {
        strong: "Niveau 6 et à deux objets.",
        weak: "Niveaux 1 à 5 contre les engages.",
        list: [["Niveau 6", "Danse de zone"], ["Premier objet", "Soins répétés", 6617], ["Deux objets", "Soins renforcés", 6616], ["Trois objets", "Soin à distance", 3107]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin te tue. Reste derrière les sbires et ne lance A que de loin."],
          ["Pyke", "Il t'attire et t'exécute. Reste derrière les sbires et E pour fuir."],
          ["Nautilus", "Il t'atteint toujours. Garde E et Z pour survivre."],
          ["Leona", "Elle plonge sur toi. Reste loin et R quand elle arrive."],
          ["Thresh", "Sa chaîne te tue. Derrière les sbires, toujours."]
        ],
        easy: [
          ["Yuumi", "Elle ne t'engage pas : harcèle son tireur."],
          ["Soraka", "Elle doit avancer : A sur elle."],
          ["Milio", "Il a peu de dégâts : harcèle à chaque recharge."],
          ["Taric", "Il doit se coller : E pour l'éviter."],
          ["Zilean", "Il est fragile : harcèle à A."]
        ]
      },
      synergy: [
        ["MissFortune", "Ta danse les retient : son ultime les touche tous."],
        ["Jhin", "Ta danse dure : son ultime tire sur eux."],
        ["Ezreal", "Ton aura de dégâts renforce son harcèlement."],
        ["Seraphine", "Vos auras s'ajoutent : poussez ensemble."]
      ],
      builds: [
        ["Contre du poke", [6617], "Régénérateur de pierre de lune : soins répétés."],
        ["Pour les soins", [6616], "Bâton des flots : soins et vitesse d'attaque."],
        ["Contre une équipe de dive", [3107], "Rédemption : soin de zone à distance."],
        ["Contre du CC", [3222, 6620], "Mikael et Échos d'Helia : libère ton tireur et soigne."]
      ],
      teamfight: "Reste derrière ton équipe, à portée de tes alliés pour les auras. Étourdis plusieurs ennemis avec R, puis enchaîne soin, ondes et vitesse.",
      mistakes: {
        deb: [
          ["Avancer devant les sbires", "Tu es fragile : reste derrière."],
          ["Oublier l'attaque renforcée", "Elle fait beaucoup de dégâts : attaque après trois sorts."],
          ["Danse sur un seul ennemi", "Ton ultime est long à revenir : attends qu'ils soient plusieurs."]
        ],
        adv: [
          ["Z avant la riposte", "Le soin arrive trop tôt : garde-la pour la réponse."],
          ["Accord sur un sbire", "Tu perds ton effet : garde-le pour le champion."],
          ["Mélodie sans raison", "Tu n'as pas d'autre fuite : garde-la pour fuir."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'attraper.", "Reste derrière les sbires, E prêt."],
          ["Ils vont plonger.", "Danse sur ceux qui arrivent."]
        ],
        adv: [
          ["Ils ont un [[engage]] fort.", "Tu meurs au premier contrôle : Mikael et reste loin."],
          ["Ils jouent [[poke]].", "Pierre de lune et soins."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle avec A", "Derrière les sbires", "Soigne ton tireur"],
          mid: ["Danse sur plusieurs", "Balise la rivière"],
          late: ["Reste avec l'équipe", "Auras en combat"],
          keys: ["A : ondes de harcèlement", "Z : soin et bouclier", "R : étourdit en ligne"]
        },
        adv: {
          early: ["Poke A", "Survie à l'engage", "Accord sur champion"],
          mid: ["R au drake", "Pierre de lune"],
          late: ["Auras de groupe", "R d'engage"],
          keys: ["Accord tous les 3", "Z après la riposte", "E pour fuir"]
        }
      }
    }
  }
};
