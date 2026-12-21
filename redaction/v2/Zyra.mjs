export default {
  id: 'Zyra',
  roles: {
    support: {
      identity: {
        deb: "Zyra est une <b>mage des plantes</b>. Des <b>graines</b> apparaissent autour d'elle <kbd>Z</kbd>. Quand elle lance ses épines <kbd>A</kbd> ou ses racines <kbd>E</kbd> sur une graine, elle devient une <b>plante qui attaque</b>. Ses racines <b>immobilisent</b>, et son ultime <kbd>R</kbd> fait pousser des ronces qui <b>projettent en l'air</b>.",
        adv: "Support mage de [[poke]] et de zone : «Jardin de ronces» : graines passives. Épines → plante à distance ; racines → plante de contact qui ralentit. «Ronces étrangleuses» : zone qui projette et renforce les plantes. Sa [[win condition]] : dominer la ligne au [[poke]], puis contrôler les combats avec racines et ultime."
      },
      spells: {
        P: {
          deb: ["Des graines apparaissent près de toi. Lance tes sorts dessus pour faire pousser des plantes.", "Laisser les graines : lance un sort dessus, ce sont des dégâts gratuits."],
          adv: ["«Jardin de ronces» : graines passives, plus fréquentes avec les niveaux.", "Graines ignorées : utilise-les."],
          kw: ["Graines autour de toi", "Sort sur la graine"]
        },
        A: {
          deb: ["Des épines explosent dans une zone. Sur une graine, elles font pousser une plante qui tire de loin.", "La lancer sans graine : vise une graine près de l'ennemi."],
          adv: ["«Épines funestes» : zone, plante à distance.", "A sans graine : peu d'effet."],
          kw: ["A : épines et plante", "Vise une graine"]
        },
        Z: {
          deb: ["Pose une graine où tu veux. Elle donne aussi de la vision.", "Les poser loin du combat : mets-les là où tu vas te battre."],
          adv: ["«Croissance incontrôlée» : graine posée, vision.", "Z loin : prépare la zone."],
          kw: ["Z : pose une graine", "Là où tu combats"]
        },
        E: {
          deb: ["Des racines qui immobilisent les ennemis touchés. Sur une graine, elle devient une plante qui ralentit.", "La lancer dans les sbires : vise un angle libre."],
          adv: ["«Racines fixatrices» : [[root]] en ligne, plante de contact.", "E dans la vague : angle libre."],
          kw: ["E : racines qui immobilisent", "Angle libre"]
        },
        R: {
          deb: ["Des ronces poussent puis projettent en l'air les ennemis dans la zone. Tes plantes deviennent plus fortes.", "La lancer sur un seul : vise leur groupe."],
          adv: ["«Ronces étrangleuses» : knock-up de zone, plantes renforcées.", "R sur un seul : vise le groupe."],
          kw: ["R : ronces qui projettent", "Sur le groupe"]
        }
      },
      links: {
        deb: "Pose des graines <kbd>Z</kbd> près de l'ennemi, <kbd>E</kbd> pour immobiliser, <kbd>A</kbd> sur lui et ses graines. En combat : <kbd>R</kbd> sur leur groupe.",
        adv: "Z → E → A (plantes) → R."
      },
      combos: [
        { n: 'Poke', k: 'Z A', deb: "Graine, épines.", adv: "Z → A plante." },
        { n: 'Contrôle', k: 'E A', deb: "Racines, épines.", adv: "E → Z → A." },
        { n: 'Combat', k: 'R E', deb: "Ronces, racines.", adv: "R → E → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Épines sur leur duo avec les graines."],
          ["Niveaux 4 à 6", "Racines puis épines."],
          ["Niveau 6", "Ronces sur leur duo."],
          ["Après 14:00", "Graines avant les combats."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] maximal."],
          ["6 à 14", "R et dragons."],
          ["14 à 25", "Zone de [[teamfight]]."],
          ["25+", "R sur le groupe."]
        ]
      },
      waves: [
        ["Pour harceler", "Épines sur leur duo."],
        ["Contre un support d'engage", "Racines à leur arrivée."],
        ["Avant un dragon", "Graines dans la rivière."]
      ],
      spikes: {
        strong: "Niveaux 1 à 3 et niveau 6.",
        weak: "Contre les crochets.",
        list: [["Niveau 6", "Ronces"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Ralentissements", 3116], ["Trois objets", "Survie", 3157]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin te tue. Derrière tes sbires."],
          ["Pyke", "Il t'attire. Derrière tes sbires."],
          ["Nautilus", "Son crochet te tue. Racines à son arrivée."],
          ["Xerath", "Il harcèle plus loin. Graines défensives."],
          ["Velkoz", "Il harcèle plus loin. Recule."]
        ],
        easy: [
          ["Soraka", "Elle doit avancer : épines."],
          ["Sona", "Elle est fragile : épines."],
          ["Yuumi", "Son tireur est seul : épines."],
          ["Janna", "Elle est passive : épines."],
          ["Taric", "Il doit se coller : racines."]
        ]
      },
      synergy: [
        ["MissFortune", "Tes racines : son ultime."],
        ["Jhin", "Tes racines : ses tirs."],
        ["Ashe", "Sa flèche : tes ronces."],
        ["Varus", "Sa racine : tes ronces."]
      ],
      builds: [
        ["Pour la brûlure", [6653], "Tourment de Liandry."],
        ["Pour ralentir", [3116], "Sceptre de Rylai."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."],
        ["Contre une équipe qui soigne", [3165], "Morellonomicon."]
      ],
      teamfight: "Pose des graines avant le combat. Racines sur leur plongeur, ronces sur leur groupe, épines pour les plantes.",
      mistakes: {
        deb: [
          ["Graines ignorées", "Dégâts perdus : lance tes sorts dessus."],
          ["Racines dans les sbires", "Elles s'arrêtent : vise un angle libre."],
          ["Avancer devant les sbires", "Crochet : reste derrière."]
        ],
        adv: [
          ["R sur un seul", "Gâché : vise le groupe."],
          ["Pas de graines avant combat", "Moins de plantes : prépare la zone."],
          ["Poke sans graines", "Faible : utilise-les."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont crocheter.", "Reste derrière tes sbires : le crochet s'y arrête."],
          ["Ils vont foncer sur ton tireur.", "Lance les racines à leur arrivée."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Ils plongent sur toi : Sablier et racines sur eux."],
          ["Ils ont des tanks.", "Ils encaissent : Tourment de Liandry et reste dans ta zone."]
        ]
      },
      compact: {
        deb: {
          early: ["Épines sur leur duo", "Derrière tes sbires", "Graines près d'eux"],
          mid: ["Ronces sur leur duo", "Graines au dragon"],
          late: ["Graines avant combat", "Ronces sur le groupe"],
          keys: ["A : épines et plante", "E : racines qui immobilisent", "R : ronces qui projettent"]
        },
        adv: {
          early: ["Poke maximal", "E à l'engage", "Graines utilisées"],
          mid: ["R et dragons", "Liandry en premier"],
          late: ["Zone de teamfight", "R sur le groupe"],
          keys: ["Plantes sur graines", "Root en ligne", "Knock-up de zone"]
        }
      }
    }
  }
};
