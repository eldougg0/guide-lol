export default {
  id: 'Ryze',
  roles: {
    mid: {
      identity: {
        deb: "Ryze est un <b>magicien</b> qui enchaîne ses sorts très vite. Son sort <kbd>A</kbd> se recharge chaque fois qu'il lance un autre sort. Il <b>marque</b> les ennemis avec <kbd>E</kbd> puis les <b>immobilise</b> avec <kbd>Z</kbd>. Son ultime <kbd>R</kbd> ouvre un <b>portail</b> qui transporte toute son équipe ailleurs.",
        adv: "Mage de combat en continu : «Court-circuit» est remis à zéro par Z et E. «Flux envoûtant» marque (et se propage) : Z sur cible marquée = [[root]], A sur cible marquée = dégâts bonus. «Maîtrise des arcanes» : dégâts selon le mana bonus. «Portail transdimensionnel» : téléportation de groupe à moyenne portée. Sa [[win condition]] : devenir très fort avec le mana, puis portail pour [[flank]] ou prendre un [[objectif]]."
      },
      spells: {
        P: {
          deb: ["Tes sorts font plus de dégâts selon ton mana. Achète des objets de mana.", "Acheter des objets sans mana : prends le Bâton de l'archange."],
          adv: ["«Maîtrise des arcanes» : dégâts selon le mana bonus, mana max selon l'AP. Bâton de l'archange en premier.", "Ignorer le mana : achète l'archange en premier."],
          kw: ["Mana : plus de dégâts", "Achète du mana"]
        },
        A: {
          deb: ["Tu tires une décharge en ligne. Elle revient chaque fois que tu lances un autre sort : enchaîne A, E, A, Z, A.", "La lancer seule sans les autres sorts : enchaîne avec E et Z."],
          adv: ["«Court-circuit» : [[skillshot]], remis à zéro par Z et E, [[MS]] avec deux runes, dégâts bonus sur cible marquée.", "Combo sans A entre chaque sort : relance-la à chaque fois."],
          kw: ["A : décharge en ligne", "Revient après un sort"]
        },
        Z: {
          deb: ["Tu enfermes un ennemi : il est ralenti. S'il est marqué par ton E, il est <b>immobilisé</b>.", "Le lancer sans marque : simple ralentissement, marque d'abord."],
          adv: ["«Prison runique» : [[slow]], [[root]] si marquée. E → Z pour immobiliser.", "Z avant E : marque d'abord pour immobiliser."],
          kw: ["Z : enferme l'ennemi", "Marqué : immobilisé"]
        },
        E: {
          deb: ["Tu lances un orbe qui marque l'ennemi et ceux autour. Tes autres sorts font plus sur les marqués.", "Oublier de marquer avant le combo : commence par E."],
          adv: ["«Flux envoûtant» : marque qui se propage (sur les sbires aussi, puis vers le champion). [[Waveclear]] : E sur un sbire bas.", "E sur un sbire loin du champion : vise un sbire à côté de lui."],
          kw: ["E : marque les ennemis", "Se propage autour"]
        },
        R: {
          deb: ["Tu ouvres un portail : quelques secondes après, toi et tes alliés proches êtes transportés à l'endroit choisi. Pour surprendre un objectif ou fuir.", "Le lancer seul quand tu peux marcher : garde-le pour l'équipe."],
          adv: ["«Portail transdimensionnel» : téléportation de groupe à moyenne portée ; passif : dégâts bonus de A sur les marqués. [[Flank]], [[objectif]] ou fuite d'équipe.", "R sans prévenir ton équipe : préviens-la avant."],
          kw: ["R : portail d'équipe", "Transporte tes alliés"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> sur l'ennemi, <kbd>A</kbd>, <kbd>Z</kbd> pour l'immobiliser, <kbd>A</kbd>, <kbd>E</kbd>, <kbd>A</kbd>… Enchaîne avec <kbd>A</kbd> entre chaque sort.",
        adv: "E → A → Z → A → E → A. Vague : E sur un sbire → A."
      },
      combos: [
        { n: 'Combo', k: 'E A Z A', deb: "Marque, décharge, enferme, décharge.", adv: "E → A → Z → A → E → A." },
        { n: 'Vague', k: 'E A', deb: "Marque un sbire, décharge.", adv: "E → A propage." },
        { n: 'Portail', k: 'R', deb: "Portail avec ton équipe.", adv: "R [[flank]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Achève les sbires avec la décharge."],
          ["Niveaux 4 à 6", "Marque et décharge sur le mage."],
          ["Niveau 6", "Portail pour aider ou fuir."],
          ["Après 14:00", "Combos en combat, portail aux objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], Bâton de l'archange."],
          ["6 à 14", "[[Waveclear]] E → A."],
          ["14 à 25", "R [[flank]] et [[objectif]]."],
          ["25+", "Combo en continu."]
        ]
      },
      waves: [
        ["Pour pousser", "Marque un sbire bas, puis décharge."],
        ["Contre un assassin", "Laisse la vague près de ta tour."],
        ["Avant un objectif", "Pousse, puis portail."]
      ],
      spikes: {
        strong: "Après le Bâton de l'archange et deux objets.",
        weak: "Avant son premier objet.",
        list: [["Niveau 6", "Portail d'équipe"], ["Premier objet", "Beaucoup de mana", 3003], ["Deux objets", "Ralentit", 3116], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Syndra", "Sa portée te harcèle. Laisse la vague près de ta tour."],
          ["Xerath", "Il te harcèle de très loin. Avance quand ses sorts sont lancés."],
          ["Zed", "Il te tue tôt. Achète Zhonya."],
          ["Fizz", "Il esquive tes sorts. Immobilise-le après sa perche."],
          ["Cassiopeia", "Elle te bat au contact. Reste loin."]
        ],
        easy: [
          ["Galio", "Il n'a pas assez de dégâts pour te gêner : farme et achète l'archange."],
          ["Malzahar", "Tes sorts cassent sa coque : harcèle-le souvent."],
          ["Veigar", "Il est lent tôt : combo quand sa cage est utilisée."],
          ["Viktor", "Ton combo en continu le bat au contact."],
          ["Lissandra", "Tu la bats en combat long : reste sur elle."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène garde les ennemis : ton combo continue."],
        ["Orianna", "Vos deux combos tiennent les combats longs."],
        ["Leona", "Elle immobilise : tu enchaînes."],
        ["Amumu", "Son ultime fige : ton combo les touche tous."]
      ],
      builds: [
        ["Pour plus de mana", [3003], "Bâton de l'archange : ton mana devient tes dégâts."],
        ["Pour ralentir", [3116], "Sceptre de Rylai."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."],
        ["Contre de la RM", [3135], "Bâton du vide."]
      ],
      teamfight: "Reste derrière ta ligne de front et enchaîne ton combo sur celui qui est à portée. Marque plusieurs ennemis avec l'orbe. Avant le combat, ton portail peut amener toute ton équipe sur leur flanc.",
      mistakes: {
        deb: [
          ["Oublier la décharge entre deux sorts", "Elle se recharge après chaque sort : utilise-la à chaque fois."],
          ["Enfermer sans marque", "Marque d'abord pour immobiliser."],
          ["Acheter sans mana", "Tes dégâts viennent du mana."]
        ],
        adv: [
          ["R sans prévenir", "Préviens ton équipe."],
          ["[[Trade]] avant le premier objet", "Tu es faible : [[farm]]."],
          ["Z avant E", "Marque d'abord."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Laisse la vague près de ta tour."],
          ["Ils ont des assassins.", "Zhonya."]
        ],
        adv: [
          ["Ils jouent groupés.", "R [[flank]]."],
          ["Ils ont du [[poke]].", "[[Farm]] et attends."]
        ]
      },
      compact: {
        deb: {
          early: ["Achève avec la décharge", "Marque puis décharge", "Archange en premier"],
          mid: ["Portail pour aider", "Pousse avec l'orbe"],
          late: ["Combo en continu", "Portail aux objectifs"],
          keys: ["A : revient après un sort", "E : marque", "Z : immobilise le marqué"]
        },
        adv: {
          early: ["Farm, Archange", "E puis A en waveclear", "Pas de trade tôt"],
          mid: ["R flank", "Objectifs avec R"],
          late: ["E A Z A E A", "Zhonya contre dive"],
          keys: ["Mana : dégâts", "E se propage", "Rylai pour ralentir"]
        }
      }
    }
  }
};
