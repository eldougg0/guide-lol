export default {
  id: 'Vladimir',
  roles: {
    mid: {
      identity: {
        deb: "Vladimir est un <b>mage vampire</b> qui ne dépense pas de mana : il <b>vole la vie</b> de ses ennemis <kbd>A</kbd>. Il plonge dans une <b>flaque de sang</b> où personne ne peut le toucher <kbd>Z</kbd>, charge une explosion autour de lui <kbd>E</kbd>, et pose une <b>peste</b> qui augmente les dégâts subis <kbd>R</kbd>.",
        adv: "Mage de [[scaling]] et de [[sustain]] : «Transfusion» est son outil principal ; à jauge pleine, elle devient bien plus forte. «Bain de sang» rend intouchable 2 secondes : esquive de sorts clés. «Peste sanguine» amplifie les dégâts de zone. Sa [[win condition]] : survivre à la ligne, puis entrer au milieu de leur équipe en fin de partie."
      },
      spells: {
        P: {
          deb: ["Plus tu as de vie, plus tu fais mal, et l'inverse. Tes objets de puissance te donnent de la vie.", "Ignorer la vie : tes objets te protègent aussi."],
          adv: ["«Pacte de sang» : conversion PV ↔ puissance.", "Objets défensifs inutiles : la puissance te donne déjà des PV."],
          kw: ["Puissance et vie", "Les deux grandissent"]
        },
        A: {
          deb: ["Tu voles la vie d'un ennemi. Quand ta jauge rouge est pleine, le vol est bien plus fort : garde-le pour le champion.", "Le gaspiller sur un sbire à jauge pleine : vise le champion."],
          adv: ["«Transfusion» : vol de vie ciblé, renforcée à jauge pleine. Ton [[farm]] et tes échanges.", "A renforcée sur un sbire : garde-la pour l'échange."],
          kw: ["A : vole la vie", "Jauge pleine : champion"]
        },
        Z: {
          deb: ["Tu plonges dans une flaque : personne ne peut te toucher pendant 2 secondes, et tu ralentis ceux autour.", "L'utiliser pour rien : garde-la contre un gros sort ou un plongeur."],
          adv: ["«Bain de sang» : intouchable, coûte des PV, esquive les ultimes.", "Z pour farmer : garde-la contre le [[burst]]."],
          kw: ["Z : intouchable deux secondes", "Esquive leur ultime"]
        },
        E: {
          deb: ["Maintiens pour charger une explosion autour de toi, puis relâche. Elle coûte de la vie.", "La lancer derrière des sbires : ils bloquent l'onde."],
          adv: ["«Vagues de sang» : charge, zone, [[slow]] à pleine charge.", "E dans les sbires : ils bloquent."],
          kw: ["E : charge l'explosion", "Coûte de la vie"]
        },
        R: {
          deb: ["Une peste sur une zone : les ennemis prennent plus de dégâts, puis tu te soignes pour chacun touché.", "La lancer sur un seul : vise le groupe."],
          adv: ["«Peste sanguine» : amplification de dégâts, soin par champion touché.", "R sur une cible : vise plusieurs."],
          kw: ["R : peste de groupe", "Soin par champion"]
        }
      },
      links: {
        deb: "Échange court : <kbd>A</kbd> puis <kbd>E</kbd>. Pour tuer : <kbd>R</kbd>, <kbd>E</kbd>, <kbd>A</kbd> pleine, <kbd>Z</kbd> si on te vise.",
        adv: "R → E → A pleine → Z. [[Farm]] A."
      },
      combos: [
        { n: 'Échange', k: 'A E', deb: "Vol, explosion.", adv: "A → E." },
        { n: 'Kill', k: 'R E A Z', deb: "Peste, explosion, vol, flaque.", adv: "R → E → A → Z." },
        { n: 'Esquive', k: 'Z', deb: "Flaque contre leur ultime.", adv: "Z sur le [[burst]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme avec le vol de vie, sans te battre."],
          ["Niveaux 4 à 6", "Échanges courts à jauge pleine."],
          ["Niveau 6", "Peste et combo."],
          ["Après 14:00", "Entre au milieu de leur groupe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] A, échanges courts."],
          ["6 à 14", "[[Scaling]] jusqu'à Ceinture."],
          ["14 à 25", "[[Flank]] avec R."],
          ["25+", "R au milieu, Z sur le [[burst]]."]
        ]
      },
      waves: [
        ["Pour farmer", "Vol de vie sur les sbires bas."],
        ["Contre un harceleur", "Farme près de ta tour."],
        ["Pour pousser", "Explosion chargée sur la vague."]
      ],
      spikes: {
        strong: "Après 25 minutes.",
        weak: "Niveaux 1 à 5.",
        list: [["Niveau 6", "Peste"], ["Premier objet", "Ceinture", 3152], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Énorme puissance", 3089]]
      },
      matchups: {
        hard: [
          ["Cassiopeia", "Elle te ralentit et blesse. Farme loin et attends ton 6."],
          ["Syndra", "Elle te harcèle de loin. Farme au A."],
          ["Xerath", "Il harcèle de très loin. Ne cherche pas l'échange."],
          ["Zed", "Il te tue tôt. Flaque sur son ultime."],
          ["Malzahar", "Son ultime traverse ta flaque. Garde-la pour avant."]
        ],
        easy: [
          ["Lux", "Elle est fragile : échange à jauge pleine."],
          ["Veigar", "Il farme : échange au A."],
          ["Annie", "Courte portée : flaque sur son ours."],
          ["Lissandra", "Peu de dégâts : farme et grandis."],
          ["Ziggs", "Il harcèle peu à courte portée : farme."]
        ]
      },
      synergy: [
        ["Amumu", "Il groupe : peste au milieu."],
        ["JarvanIV", "Son arène : peste dedans."],
        ["Sejuani", "Elle gèle : entre."],
        ["Leona", "Elle immobilise : combo."]
      ],
      builds: [
        ["Pour entrer", [3152], "Ceinture-roquette Hextech : saut et dégâts."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour la puissance", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide."]
      ],
      teamfight: "Attends que leurs contrôles partent. Entre de côté avec la ceinture, peste sur le groupe, explosion, vol de vie. Flaque si on te concentre.",
      mistakes: {
        deb: [
          ["Échanges longs tôt", "Tu perds la vie : échange court puis recule."],
          ["Flaque pour rien", "Plus d'esquive : garde-la contre leur ultime."],
          ["Vol renforcé sur un sbire", "Échange perdu : garde-le pour le champion."]
        ],
        adv: [
          ["Entrer en premier", "Tu manges leurs contrôles : attends leur engage."],
          ["E dans les sbires", "L'onde est bloquée : avance ou contourne."],
          ["R sur un seul", "Peu de soin : vise le groupe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler tôt.", "Farme au vol de vie près de ta tour."],
          ["Ils vont lancer un gros ultime.", "Il peut te tuer d'un coup : garde la flaque pour l'esquiver."]
        ],
        adv: [
          ["Ils ont des soins réduits.", "Joue plus loin : ton [[sustain]] baisse."],
          ["Ils ont du [[burst]].", "Ils te tuent vite : Sablier puis flaque pour tenir deux fois."]
        ]
      },
      compact: {
        deb: {
          early: ["Farme au vol de vie", "Échanges courts", "Garde la flaque"],
          mid: ["Peste et combo", "Farme vers la ceinture"],
          late: ["Entre de côté", "Flaque contre leur ultime"],
          keys: ["A : vole la vie", "Z : intouchable deux secondes", "R : peste de groupe"]
        },
        adv: {
          early: ["Farm au A", "A pleine sur champion", "Pas d'échanges longs"],
          mid: ["Scaling jusqu'à Ceinture", "Flank avec R"],
          late: ["R au milieu", "Z sur le burst"],
          keys: ["Jauge pleine", "Z esquive", "PV et puissance"]
        }
      }
    },
    top: {
      identity: {
        deb: "Vladimir en haut est un <b>vampire solitaire</b>. Il passe la ligne à <b>voler la vie</b> de l'adversaire <kbd>A</kbd> pour rester en vie sans revenir à la base. Il devient très fort en fin de partie et entre dans les combats avec sa peste <kbd>R</kbd> et sa flaque <kbd>Z</kbd>.",
        adv: "Vladimir top : ligne longue et isolée, idéale pour son [[scaling]]. Le [[sustain]] de «Transfusion» compense les échanges. Gros danger : les [[gank]] et les combattants à soins réduits. Sa [[win condition]] : survivre jusqu'à deux objets, puis [[flank]] en [[teamfight]] depuis le côté."
      },
      spells: {
        P: {
          deb: ["Plus tu as de puissance, plus tu as de vie. Tu deviens solide sans objets défensifs.", "Acheter des objets de tank : la puissance te donne déjà la vie."],
          adv: ["«Pacte de sang» : PV bonus via puissance, utile contre les combattants.", "Objet tank trop tôt : prends tes objets mages."],
          kw: ["Puissance donne de la vie", "Objets de mage"]
        },
        A: {
          deb: ["Tu voles la vie de l'adversaire. À jauge pleine, tu reprends beaucoup de vie : garde-la pour lui.", "L'utiliser sur un sbire à jauge pleine : vise le champion."],
          adv: ["«Transfusion» : [[sustain]] en ligne, échange gagnant à jauge pleine.", "A pleine gâchée : garde-la pour le duel."],
          kw: ["A : vole sa vie", "Pleine sur lui"]
        },
        Z: {
          deb: ["La flaque te rend intouchable 2 secondes. Utilise-la pour fuir une attaque du jungler ou esquiver un étourdissement.", "La lancer sans danger : garde-la contre le gank."],
          adv: ["«Bain de sang» : esquive de [[CC]], fuite contre les [[gank]].", "Z en échange : garde-la pour le jungler."],
          kw: ["Z : fuis le gank", "Garde-la contre eux"]
        },
        E: {
          deb: ["Charge une onde autour de toi, puis relâche. Elle touche aussi les sbires.", "La charger derrière la vague : les sbires bloquent l'onde vers lui."],
          adv: ["«Vagues de sang» : [[waveclear]], [[slow]] à pleine charge.", "E dans les sbires vers lui : contourne la vague."],
          kw: ["E : onde chargée", "Contourne la vague"]
        },
        R: {
          deb: ["La peste augmente les dégâts sur tous les ennemis touchés. En haut, garde-la pour les combats d'équipe.", "La lancer sur l'adversaire seul en fin de partie : vise leur groupe."],
          adv: ["«Peste sanguine» : [[burst]] de zone et soin.", "R en duel tard : garde-la pour le [[teamfight]]."],
          kw: ["R : peste sur le groupe", "Pour les combats"]
        }
      },
      links: {
        deb: "En ligne : <kbd>A</kbd> pleine, <kbd>E</kbd>, recule. Si le jungler arrive : <kbd>Z</kbd> et cours vers ta tour.",
        adv: "A pleine → E → recul. Gank : Z → fuite. Combat : R → E → A → Z."
      },
      combos: [
        { n: 'Échange', k: 'A E', deb: "Vol plein, onde.", adv: "A pleine → E." },
        { n: 'Fuite', k: 'Z', deb: "Flaque puis cours.", adv: "Z contre le [[gank]]." },
        { n: 'Combat', k: 'R E A', deb: "Peste, onde, vol.", adv: "R → E → A pleine." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme sans perdre trop de vie."],
          ["Niveaux 4 à 6", "Vol plein, recule, garde la flaque."],
          ["Niveau 6", "Échange plus long avec la peste."],
          ["Après 14:00", "Rejoins les combats par le côté."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et [[sustain]]."],
          ["6 à 14", "Ceinture, ligne sûre."],
          ["14 à 25", "[[Flank]] en [[teamfight]]."],
          ["25+", "R sur groupe, Z sur le [[burst]]."]
        ]
      },
      waves: [
        ["Contre un combattant", "Laisse la vague près de ta tour."],
        ["Pour revenir à la base", "Vide la vague à l'onde."],
        ["Contre un jungler qui rôde", "Reste derrière ta vague, flaque prête."]
      ],
      spikes: {
        strong: "Après deux objets.",
        weak: "Niveaux 1 à 5 contre les combattants.",
        list: [["Niveau 6", "Peste"], ["Premier objet", "Ceinture", 3152], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Énorme puissance", 3089]]
      },
      matchups: {
        hard: [
          ["Darius", "Ses saignements et soins réduits te tuent. Farme loin de lui."],
          ["Irelia", "Elle te bondit dessus. Flaque après son étourdissement."],
          ["Fiora", "Elle te bat tôt. Farme à ta tour."],
          ["Renekton", "Il te punit tôt. Évite l'échange avant le 6."],
          ["Pantheon", "Il te harcèle tôt. Farme et attends."]
        ],
        easy: [
          ["Malphite", "Peu de pression : farme et grandis."],
          ["Ornn", "Il est lent : vol de vie gratuit."],
          ["Sion", "Il charge lentement : flaque sur son cri."],
          ["Gnar", "Il est faible au contact : vol de vie."],
          ["Teemo", "Tu reprends sa vie : échange au A."]
        ]
      },
      synergy: [
        ["Amumu", "Il groupe : peste."],
        ["Sejuani", "Elle gèle : entre."],
        ["Leona", "Elle immobilise : peste."],
        ["Orianna", "Son ultime : peste."]
      ],
      builds: [
        ["Pour entrer", [3152], "Ceinture-roquette Hextech."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour la puissance", [3089], "Coiffe de Rabadon."],
        ["Contre des combattants", [3157], "Sablier de Zhonya."]
      ],
      teamfight: "Viens par le côté. Peste au milieu de leur groupe, onde, vol de vie sur le plus blessé. Flaque si leur combo arrive.",
      mistakes: {
        deb: [
          ["Échange long contre un combattant", "Il gagne : vol plein puis recule."],
          ["Flaque gaspillée en ligne", "Le jungler te tue : garde-la."],
          ["Pousser sans vision", "Gank facile : laisse la vague près de ta tour."]
        ],
        adv: [
          ["Objet tank trop tôt", "Peu de dégâts : tes objets mages donnent la vie."],
          ["R en duel tard", "Combat perdu sans elle : garde-la pour le groupe."],
          ["Entrer de face", "Tu prends tous leurs contrôles : viens par le côté."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te faire saigner.", "Échanges très courts et retour à ta tour."],
          ["Ils vont te ganker.", "Flaque prête et vague près de ta tour."]
        ],
        adv: [
          ["Ils ont des soins réduits.", "Joue plus loin et farme : ton [[sustain]] baisse."],
          ["Ils ont du [[dive]].", "Ils plongent sur toi : Sablier, puis flaque à la fin."]
        ]
      },
      compact: {
        deb: {
          early: ["Farme sans perdre de vie", "Vol plein puis recule", "Flaque contre le gank"],
          mid: ["Rejoins les combats", "Ceinture en premier"],
          late: ["Viens par le côté", "Peste sur le groupe"],
          keys: ["A : vole sa vie", "Z : fuis le gank", "R : peste sur le groupe"]
        },
        adv: {
          early: ["Farm et sustain", "Vague près de ta tour", "A pleine en échange"],
          mid: ["Ceinture, ligne sûre", "Flank en teamfight"],
          late: ["R sur le groupe", "Z sur le burst"],
          keys: ["Z anti-gank", "R pour le groupe", "Objets mages"]
        }
      }
    }
  }
};
