export default {
  id: 'Leona',
  roles: {
    support: {
      identity: {
        deb: "Leona est une support <b>tank</b> qui <b>lance les combats</b>. Elle fonce sur un ennemi avec son épée <kbd>E</kbd>, l'<b>étourdit</b> avec son bouclier <kbd>A</kbd>, et encaisse avec <kbd>Z</kbd>. Son ultime <kbd>R</kbd> étourdit tout un groupe. Ses sorts marquent les ennemis : quand ton tireur les frappe, il fait plus de dégâts.",
        adv: "Support d'[[engage]] : «Lame du zénith» → «Bouclier de l'aube» est une chaîne de [[CC]] fiable dès le niveau 2. «Rayon de soleil» récompense le suivi de ton [[ADC]]. «Éruption solaire» [[stun]] au centre et [[slow]] autour. Sa [[win condition]] : gagner le niveau 2, engager à chaque erreur adverse, et ouvrir les [[teamfight]] sur leur carry."
      },
      spells: {
        P: {
          deb: ["Tes sorts marquent l'ennemi. Si ton tireur le frappe juste après, il fait des dégâts en plus. Engage quand ton tireur peut suivre.", "Engager loin de ton tireur : la marque se perd."],
          adv: ["«Rayon de soleil» : marque des sorts consommée par les dégâts alliés pour des dégâts magiques bonus. Coordonne avec ton [[ADC]].", "[[Engage]] quand ton [[ADC]] est en train de [[last hit]] ailleurs."],
          kw: ["Sorts : marque", "Tireur : bonus"]
        },
        A: {
          deb: ["Ta prochaine attaque <b>étourdit</b> la cible. Lance-la juste après être arrivée sur l'ennemi.", "La lancer avant d'être au contact : le renforcement expire avant d'arriver."],
          adv: ["«Bouclier de l'aube» : auto renforcée avec [[stun]]. E → A est ta chaîne de [[CC]] : le [[stun]] suit l'immobilisation de E.", "A lancée trop tôt : le renforcement expire."],
          kw: ["A : attaque étourdit", "Après ton arrivée"]
        },
        Z: {
          deb: ["Tu lèves ton bouclier : tu prends beaucoup moins de dégâts. Après un instant, il explose et fait des dégâts autour.", "Le lancer loin du combat : garde-le pour quand tu entres."],
          adv: ["«Éclipse» : résistances et réduction des dégâts, explosion qui prolonge l'effet si un ennemi est proche. Lance-le juste avant ou pendant ton [[engage]].", "Z après le [[burst]] adverse : trop tard."],
          kw: ["Z : bouclier solide", "Puis explosion"]
        },
        E: {
          deb: ["Tu lances ton épée en ligne : le dernier ennemi touché est immobilisé et tu fonces sur lui.", "La lancer à travers les sbires : tu fonces sur un sbire."],
          adv: ["«Lame du zénith» : [[skillshot]], [[root]] et dash vers le dernier champion touché. Ton [[engage]] : vise derrière la vague ou par le côté.", "E sur une cible avec Flash prêt sans ton tireur à côté : elle s'enfuit."],
          kw: ["E : épée en ligne", "Tu fonces dessus"]
        },
        R: {
          deb: ["Tu fais tomber un rayon de soleil sur une zone : au centre, les ennemis sont <b>étourdis</b> ; autour, ils sont ralentis.", "Le lancer sur un seul ennemi : garde-le pour un groupe."],
          adv: ["«Éruption solaire» : zone de [[stun]] au centre, [[slow]] en bordure, longue portée. [[Engage]] de [[teamfight]] ou suivi d'un E.", "R mal centré : tout le monde est seulement ralenti."],
          kw: ["R : rayon de soleil", "Centre : étourdis"]
        }
      },
      links: {
        deb: "Lève ton bouclier <kbd>Z</kbd>, fonce avec l'épée <kbd>E</kbd>, puis étourdis avec <kbd>A</kbd>. Ton tireur frappe pendant ce temps. Pour un groupe, <kbd>R</kbd> au centre.",
        adv: "Z → E → A → AA. En [[teamfight]] : R au centre → E sur un étourdi → A. Niveau 2 : E + A dès qu'il est atteint."
      },
      combos: [
        { n: 'Engage', k: 'Z E A', deb: "Bouclier, épée, étourdis.", adv: "Z → E → A." },
        { n: 'Groupe', k: 'R E A', deb: "Rayon, épée, étourdis.", adv: "R → E → A." },
        { n: 'Peel', k: 'A', deb: "Étourdis celui qui fonce sur ton tireur.", adv: "A sur le plongeur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 2", "Au niveau 2, engage avec l'épée et l'étourdissement."],
          ["Niveaux 3 à 6", "Engage à chaque erreur de l'ennemi."],
          ["Niveau 6", "Rayon de soleil : engage sur deux."],
          ["Après 14:00", "Pose des balises, puis engage sur leur carry."]
        ],
        adv: [
          ["0 à 6", "Niveau 2 [[all-in]], [[engage]] à chaque erreur."],
          ["6 à 14", "[[Roam]] au mid, vision pour le [[pick]]."],
          ["14 à 25", "[[Engage]] R sur les groupes."],
          ["25+", "R sur leur carry, ou [[peel]] si besoin."]
        ]
      },
      waves: [
        ["Pour le niveau 2", "Aide ton tireur à tuer les premiers sbires vite : tu passes niveau 2 avant eux."],
        ["Après un kill", "Laisse ton tireur pousser pour les [[plaques]]."],
        ["Avant un [[roam]]", "Pousse avec ton tireur, puis va au mid."]
      ],
      spikes: {
        strong: "Niveau 2, niveau 6, puis après Médaillon de l'Iron Solari.",
        weak: "Contre les supports qui repoussent ({c:Janna}).",
        list: [["Niveau 2", "Épée + étourdit"], ["Niveau 6", "Rayon de soleil"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège ton tireur", 3109]]
      },
      matchups: {
        hard: [
          ["Janna", "Sa tornade et son ultime te repoussent à l'arrivée. Engage seulement quand sa tornade est utilisée."],
          ["Morgana", "Son bouclier noir annule ton épée et ton étourdissement. Attends qu'elle l'ait mis sur quelqu'un, puis engage sur l'autre."],
          ["Braum", "Son bouclier bloque ton épée. Passe par le côté de son bouclier, ou attends qu'il le baisse."],
          ["Alistar", "Il te repousse dès que tu arrives. Attends son repoussement, puis entre."],
          ["Taric", "Son ultime rend son tireur intouchable. Engage avant son ultime ou quand il est en recharge."]
        ],
        easy: [
          ["Soraka", "Elle n'a pas de fuite et doit s'approcher pour soigner : épée sur elle."],
          ["Sona", "Fragile et lente : engage dès le niveau 2."],
          ["Yuumi", "Son tireur est seul : engage sur lui, elle ne l'empêche pas."],
          ["Senna", "Elle n'a pas de fuite et reste loin : épée sur elle quand elle tire."],
          ["Zyra", "Fragile : engage après ses racines ratées."]
        ]
      },
      synergy: [
        ["MissFortune", "Ton rayon garde les ennemis étourdis sous sa pluie de balles."],
        ["Kaisa", "Tes étourdissements posent ses marques : elle fonce sur la cible avec son ultime."],
        ["Draven", "Il fait des dégâts énormes sur la cible immobilisée par ta chaîne."],
        ["Samira", "Tes [[CC]] remplissent sa jauge et lui permettent d'entrer."]
      ],
      builds: [
        ["Contre une équipe AD", [3047, 3143], "Coques en acier et Randuin : leurs attaques font moins mal pendant ton [[engage]]."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu restes debout pour finir ta chaîne."],
        ["Contre des soins", [3075], "Cotte épineuse : renvoie des dégâts et coupe leurs soins."],
        ["Pour tenir au milieu d'eux", [6665], "Jak'Sho : tes résistances montent pendant le combat."]
      ],
      teamfight: "Lève Z avant d'entrer. R au centre de leur groupe, puis épée sur un étourdi et A. Si leur équipe plonge sur ton tireur, étourdis le plongeur plutôt que d'engager.",
      mistakes: {
        deb: [
          ["Engager loin de ton tireur", "Il ne peut pas suivre : vérifie qu'il est à portée avant l'épée."],
          ["Épée à travers les sbires", "Tu fonces sur un sbire : vise par le côté de la vague."],
          ["Rayon sur un seul ennemi", "Garde-le pour étourdir un groupe."]
        ],
        adv: [
          ["Rater le niveau 2", "C'est ton premier gros moment : aide à tuer la vague vite."],
          ["Z lancé trop tard", "Il doit être levé avant ton arrivée, pas après leur [[burst]]."],
          ["Engager sur un tank", "Vise leur carry ou le groupe pour un [[teamfight]] gagnant."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont se cacher derrière leurs sbires.", "Passe par le côté ou attends qu'ils avancent."],
          ["Ils vont te repousser à l'arrivée.", "Attends que leur sort de repoussement soit utilisé."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "Engage après leur sort, ou avec R depuis plus loin."],
          ["Ils ont un bouclier anti-[[CC]].", "Engage sur la cible qui ne l'a pas reçu."]
        ]
      },
      compact: {
        deb: {
          early: ["Engage au niveau 2", "Épée puis étourdis", "Bouclier avant d'entrer"],
          mid: ["Rayon sur deux", "Balises pour le mid"],
          late: ["Engage sur leur carry", "Rayon au centre"],
          keys: ["E : fonce", "A : étourdit", "R : étourdit le groupe"]
        },
        adv: {
          early: ["Niveau 2 all-in", "Engage sur erreur", "Coordonne ton ADC"],
          mid: ["Solari en premier", "Roam au mid"],
          late: ["R au centre", "Peel si besoin"],
          keys: ["Z avant engage", "Mercure contre CC", "Marque pour ton ADC"]
        }
      }
    }
  }
};
