export default {
  id: 'Locke',
  roles: {
    mid: {
      identity: {
        deb: "Locke est un <b>assassin</b> qui chasse les ennemis blessés. Ses attaques font plus de dégâts quand l'ennemi a perdu de la vie. Il <b>marque</b> avec ses clous <kbd>A</kbd>, se <b>téléporte puis fonce</b> avec <kbd>E</kbd>, et son ultime <kbd>R</kbd> peut <b>achever</b> les ennemis touchés.",
        adv: "Assassin de fin de combat : «Pieu argenté» augmente ses dégâts selon les PV manquants, «Clous rituels» pose des marques consommées par ses attaques, «Brûlure d'âme» échange de la vie contre de l'AS et de la [[MS]] (rendue en partie à la fin). «Purgatoire» est un [[execute]] qui le renforce quand il scelle un champion. Sa [[win condition]] : laisser son équipe entamer la cible, puis entrer pour finir et enchaîner."
      },
      spells: {
        P: {
          deb: ["Tes attaques font des dégâts magiques en plus, et encore plus si l'ennemi a perdu de la vie. Attaque surtout les ennemis déjà blessés.", "Attaquer un ennemi plein de vie en premier : tes dégâts sont faibles sur lui."],
          adv: ["«Pieu argenté» : dégâts magiques à l'impact selon les PV manquants. Ta cible idéale est celle que ton équipe vient d'entamer.", "Ouvrir un combat sur une cible pleine vie : tu dépenses tout pour peu."],
          kw: ["Ennemi blessé : plus mal", "Vise les blessés"]
        },
        A: {
          deb: ["Tu lances des clous devant toi : ils blessent et marquent les ennemis. Tes attaques suivantes sur un ennemi marqué font plus de dégâts.", "Lancer les clous et ne pas attaquer ensuite : la marque ne sert à rien."],
          adv: ["«Clous rituels» : [[skillshot]] qui marque ; tes autos consomment les marques pour des dégâts bonus. Sert de [[poke]] et d'ouverture.", "A dans les sbires : les marques vont sur eux."],
          kw: ["A : clous qui marquent", "Puis attaque"]
        },
        Z: {
          deb: ["Tu attaques et cours plus vite, mais tu perds un peu de vie. À la fin, tu récupères une partie de cette vie.", "Le lancer à vie basse : tu peux mourir de ta propre brûlure."],
          adv: ["«Brûlure d'âme» : AS + [[MS]] contre des PV, soin partiel à la fin. Lance-la juste avant d'entrer pour arriver vite et frapper vite.", "Z sans cible à portée : tu perds de la vie pour rien."],
          kw: ["Z : plus rapide", "Coûte de la vie"]
        },
        E: {
          deb: ["Tu te téléportes à un endroit, puis tu fonces sur la cible suivante pour l'attaquer, en blessant ceux que tu traverses.", "Te téléporter au milieu d'eux sans regarder : tu n'as plus de fuite."],
          adv: ["«Traque cendrée» : blink puis ruée vers la cible suivante. Ton entrée sur la [[backline]] ; avec Ceinture-roquette, tu arrives de très loin.", "E en ligne pour [[poke]] : tu n'as plus d'entrée en combat."],
          kw: ["E : téléporte puis fonce", "Ton entrée"]
        },
        R: {
          deb: ["Tu lances un objet qui blesse et peut <b>achever</b> les ennemis presque morts. Chaque ennemi achevé te rend plus fort.", "Le lancer sur un ennemi plein de vie : il ne l'achève pas."],
          adv: ["«Purgatoire» : dégâts et [[execute]] des cibles touchées ; sceller des champions te donne de la puissance permanente. Garde-le pour finir.", "R en ouverture : tu gâches l'[[execute]]."],
          kw: ["R : achève les bas", "Te rend plus fort"]
        }
      },
      links: {
        deb: "Clous <kbd>A</kbd> pour marquer, puis attaque. Pour entrer : <kbd>Z</kbd>, téléporte-toi avec <kbd>E</kbd>, attaque. Finis l'ennemi presque mort avec <kbd>R</kbd>.",
        adv: "A (marque) → Z → E → autos (consomme les marques) → R pour l'[[execute]]."
      },
      combos: [
        { n: 'Échange', k: 'A AA', deb: "Clous, puis attaque.", adv: "A → auto qui consomme." },
        { n: 'Entrée', k: 'Z E AA R', deb: "Vitesse, téléporte, attaque, achève.", adv: "Z → E → autos → R." },
        { n: 'Achever', k: 'R', deb: "Achève l'ennemi presque mort.", adv: "R sur la cible basse." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Prends tes sbires. Clous sur le mage quand il s'approche, puis attaque."],
          ["Niveaux 4 à 6", "Entre seulement s'il a perdu beaucoup de vie."],
          ["Niveau 6", "Ultime : achève les ennemis presque morts."],
          ["Après 14:00", "Attends que ton équipe blesse les ennemis, puis entre."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A + auto, [[farm]]."],
          ["6 à 14", "[[Roam]] et [[skirmish]] avec R."],
          ["14 à 25", "[[Flank]], entrée tardive."],
          ["25+", "[[Execute]] en chaîne dans la [[backline]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Lance les clous quand il n'y a pas de sbire devant le mage."],
        ["Pour [[roam]]", "Pousse la vague, puis va sur une ligne qui se bat."],
        ["Contre un mage fort", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Ceinture-roquette Hextech.",
        weak: "Contre les équipes avec beaucoup d'immobilisations.",
        list: [["Niveau 6", "Achève"], ["Premier objet", "Saut en plus", 3152], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Intouchable", 3157]]
      },
      matchups: {
        hard: [
          ["Lissandra", "Son cercle et son ultime t'immobilisent quand tu arrives. Entre seulement après qu'elle les a lancés."],
          ["Malzahar", "Son bouclier absorbe ta première attaque et son ultime t'arrête. Casse le bouclier avec les clous avant d'entrer."],
          ["Galio", "Il encaisse tes dégâts magiques et te provoque. [[Roam]] plutôt que de forcer contre lui."],
          ["Annie", "Son étourdissement coupe ton entrée. Regarde son compteur et entre quand il est vide."],
          ["Vex", "Sa peur arrête ta ruée. Entre après sa peur."]
        ],
        easy: [
          ["Xerath", "Il ne peut pas fuir : entre après son immobilisation ratée."],
          ["Velkoz", "Lent à lancer : téléporte-toi sur lui après son sort."],
          ["Lux", "Fragile : clous, puis entrée après sa racine ratée."],
          ["Ziggs", "Fragile : entre après son saut."],
          ["Azir", "Fragile tôt : entre pendant qu'il place ses soldats."]
        ]
      },
      synergy: [
        ["Orianna", "Ses dégâts de zone blessent leur équipe : tu entres pour achever."],
        ["MissFortune", "Sa pluie de balles blesse tout le monde : ton ultime finit les bas."],
        ["Amumu", "Son ultime immobilise : tu entres sans risque."],
        ["Nocturne", "Son ultime coupe leur vision : tu arrives sur la cible sans être vu."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable après ton entrée."],
        ["Contre de la RM", [3135], "Bâton du vide : tes attaques magiques traversent."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : tes attaques et ton ultime font plus mal."],
        ["Pour entrer de plus loin", [3152], "Ceinture-roquette : un saut de plus avant ta téléportation."]
      ],
      teamfight: "Attends sur le côté. Quand ton équipe a blessé leurs carrys, Z, téléporte-toi avec E sur le plus bas, attaque, puis achève avec R. Si tu achèves, enchaîne sur le suivant ; sinon, Zhonya.",
      mistakes: {
        deb: [
          ["Entrer sur un ennemi plein de vie", "Tes dégâts montent quand il est blessé : attends que ton équipe le touche."],
          ["Lancer Z à vie basse", "Il te coûte de la vie : garde-le pour quand tu es en forme."],
          ["Ultime sur un ennemi plein de vie", "Il n'achève que les ennemis presque morts : garde-le pour la fin."]
        ],
        adv: [
          ["Gâcher E en ligne", "C'est ton entrée en combat : garde-le pour les [[skirmish]]."],
          ["Clous dans les sbires", "Les marques vont sur eux : vise quand le mage est dégagé."],
          ["Entrer avant leur [[CC]]", "Tu restes bloqué au milieu : entre après leurs sorts."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser à ton arrivée.", "Attends qu'ils aient lancé leur sort."],
          ["Ils vont rester groupés.", "Attends que ton équipe les blesse avant d'entrer."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Entrée tardive par le côté, Zhonya prêt."],
          ["Ils ont des tanks devant.", "Ignore-les et vise la [[backline]] blessée."]
        ]
      },
      compact: {
        deb: {
          early: ["Prends tes sbires", "Clous puis attaque", "Attends qu'il soit blessé"],
          mid: ["Ultime pour achever", "Aide une ligne qui se bat"],
          late: ["Entre après ton équipe", "Vise le plus blessé"],
          keys: ["A : clous qui marquent", "E : téléporte et fonce", "R : achève"]
        },
        adv: {
          early: ["Poke A et auto", "Farm sans risque", "Ceinture en premier"],
          mid: ["Roam et skirmish", "R pour te renforcer"],
          late: ["Flank après CC", "Execute en chaîne"],
          keys: ["Z avant E", "Zhonya après l'entrée", "Vise les PV manquants"]
        }
      }
    }
  }
};
