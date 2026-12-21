export default {
  id: 'Yone',
  roles: {
    mid: {
      identity: {
        deb: "Yone est un <b>épéiste à deux lames</b>. Il donne des coups d'estoc <kbd>A</kbd> : au troisième, il <b>fonce</b> et projette en l'air. Il frappe en cône avec un bouclier <kbd>Z</kbd>, sort de son corps en <b>esprit</b> <kbd>E</kbd> puis y revient en infligeant des dégâts en plus, et son ultime <kbd>R</kbd> <b>attire</b> les ennemis sur une ligne.",
        adv: "Combattant hybride : «Voie du chasseur» : une attaque sur deux en dégâts magiques, critique doublé. «Libération spirituelle» : forme d'esprit, retour forcé, rejoue une partie des dégâts. «Destin scellé» : ligne qui attire et téléporte derrière le dernier touché. Sa [[win condition]] : entrer en esprit, tout dépenser, revenir en sécurité."
      },
      spells: {
        P: {
          deb: ["Tes attaques font des dégâts mixtes, et tu fais deux fois plus de coups critiques.", "Acheter que de l'armure contre toi : les ennemis ne savent pas quoi prendre, profite-en."],
          adv: ["«Voie du chasseur» : alternance physique/magique, critique doublé.", "Objets mal adaptés : tes dégâts mixtes restent forts."],
          kw: ["Dégâts mixtes", "Critique doublé"]
        },
        A: {
          deb: ["Un coup d'estoc. Le troisième te fait foncer et projette en l'air.", "Gâcher la ruée sur les sbires : garde-la pour engager."],
          adv: ["«Acier mortel» : 2 cumuls = ruée + knock-up.", "Ruée sur la vague : garde-la."],
          kw: ["A : ruée au troisième", "Garde-la pour lui"]
        },
        Z: {
          deb: ["Un coup en cône devant toi. Tu gagnes un bouclier plus grand si tu touches des champions.", "Le lancer sans viser le champion : touche-le pour un gros bouclier."],
          adv: ["«Fendoir spirituel» : %PV, bouclier par champion touché.", "Z sur sbires seuls : vise le champion."],
          kw: ["Z : cône et bouclier", "Touche le champion"]
        },
        E: {
          deb: ["Tu sors de ton corps en esprit et tu cours plus vite. À la fin, tu reviens à ton corps et l'ennemi reprend une partie des dégâts.", "Oublier ton corps : tu reviens à l'endroit de départ, ne le laisse pas dans le danger."],
          adv: ["«Libération spirituelle» : retour forcé, dégâts rejoués.", "Corps sous leur tour : lance E d'un endroit sûr."],
          kw: ["E : sors en esprit", "Tu reviens au corps"]
        },
        R: {
          deb: ["Tu frappes sur une ligne : tu te téléportes derrière le dernier ennemi et tu attires ceux touchés.", "Le lancer sur un seul quand il y en a plusieurs : aligne-les."],
          adv: ["«Destin scellé» : ligne, knock-up, attire vers toi.", "R sur un seul en [[teamfight]] : aligne leur groupe."],
          kw: ["R : attire sur une ligne", "Aligne-les bien"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour sortir, <kbd>A</kbd> ruée, <kbd>Z</kbd>, <kbd>R</kbd>, frappe, puis tu reviens à ton corps en sécurité.",
        adv: "E → A (ruée) → Z → R → AA → retour E. Tout dépenser en esprit."
      },
      combos: [
        { n: 'Échange', k: 'A Z', deb: "Coup, cône.", adv: "A → Z → AA." },
        { n: 'Engage', k: 'E A R', deb: "Esprit, ruée, ultime.", adv: "E → A ruée → R → Z." },
        { n: 'Retour', k: 'E', deb: "Reviens à ton corps.", adv: "E relancée pour revenir." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme et échange au cône."],
          ["Niveaux 4 à 6", "Esprit, ruée, retour au corps."],
          ["Niveau 6", "Ultime sur l'ennemi."],
          ["Après 14:00", "Ultime sur plusieurs ennemis."]
        ],
        adv: [
          ["0 à 6", "Échanges A → Z."],
          ["6 à 14", "[[Roam]] en esprit."],
          ["14 à 25", "R multiple en [[teamfight]]."],
          ["25+", "[[Flank]] en esprit."]
        ]
      },
      waves: [
        ["Pour échanger", "Ruée sur l'ennemi, cône."],
        ["Contre un harceleur", "Vague près de ta tour."],
        ["Avant un roam", "Pousse et pars en esprit."]
      ],
      spikes: {
        strong: "Niveau 6 et deux objets.",
        weak: "Contre le contrôle de loin.",
        list: [["Niveau 6", "Ultime"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Recharges", 6675]]
      },
      matchups: {
        hard: [
          ["Vex", "Elle punit tes ruées. Entre après sa peur."],
          ["Lissandra", "Elle te gèle. Attends son ultime."],
          ["Annie", "Son étourdissement t'arrête. Attends qu'il parte."],
          ["Malzahar", "Son ultime te tient. Évite le duel quand il l'a."],
          ["Galio", "Il te provoque. Entre après son sort."]
        ],
        easy: [
          ["Xerath", "Il est fragile : esprit et fonce."],
          ["Lux", "Elle est fragile : fonce."],
          ["Ziggs", "Il est fragile : fonce."],
          ["Velkoz", "Il est fragile : fonce."],
          ["Syndra", "Elle est lente : fonce."]
        ]
      },
      synergy: [
        ["Malphite", "Son ultime : ton ultime."],
        ["Gragas", "Il projette."],
        ["JarvanIV", "Son arène."],
        ["Amumu", "Il groupe."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les recharges", [6675], "Tremblelame navori."],
        ["Contre du burst", [3053, 3026], "Gage de Sterak ou Ange gardien."]
      ],
      teamfight: "Pars en esprit par le côté, ultime sur leur groupe aligné, cône pour le bouclier, puis retour au corps.",
      mistakes: {
        deb: [
          ["Corps laissé en danger", "Tu reviens dedans : lance l'esprit depuis un endroit sûr."],
          ["Ruée sur les sbires", "Plus d'engage : garde-la."],
          ["Ultime sur un seul", "Peu d'effet : aligne-les."]
        ],
        adv: [
          ["Z sur sbires seuls", "Petit bouclier : vise le champion."],
          ["Entrer contre le CC", "Tu meurs : attends leurs sorts."],
          ["Esprit sans tout dépenser", "Dégâts perdus : vide ton kit."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'étourdir.", "Entre après leur contrôle, en esprit."],
          ["Ils vont te harceler de loin.", "Farme et attends le niveau 6."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Sandales et entrée tardive en esprit."],
          ["Ils ont du [[burst]].", "Ange gardien et retour au corps rapide."]
        ]
      },
      compact: {
        deb: {
          early: ["Échange au cône", "Garde la ruée", "Esprit en sécurité"],
          mid: ["Ultime sur l'ennemi", "Aide les autres lignes"],
          late: ["Esprit par le côté", "Ultime sur plusieurs"],
          keys: ["A : ruée au troisième", "E : sors en esprit", "R : attire sur une ligne"]
        },
        adv: {
          early: ["A puis Z", "Corps en sécurité", "Ruée gardée"],
          mid: ["Roam en esprit", "Yun Tal en premier"],
          late: ["R multiple", "Flank en esprit"],
          keys: ["Dégâts rejoués", "Bouclier par champion", "Dégâts mixtes"]
        }
      }
    },
    top: {
      identity: {
        deb: "Yone en haut affronte des <b>combattants</b>. Il gagne les échanges avec son cône <kbd>Z</kbd> qui donne un <b>bouclier</b>, et utilise son <b>esprit</b> <kbd>E</kbd> pour entrer puis revenir en sécurité.",
        adv: "Yone top : duels de mêlée, le bouclier de Z fait gagner les échanges courts. L'esprit permet d'éviter le contre-[[engage]]. Sa [[win condition]] : [[split push]] puis entrer de côté avec R sur leur groupe."
      },
      spells: {
        P: {
          deb: ["Tes dégâts mixtes passent l'armure des combattants qui ne prennent que ça.", "Peur des tanks : tes dégâts magiques les traversent."],
          adv: ["«Voie du chasseur» : magie contre l'armure des tops.", "Abandon contre un tank : tes dégâts mixtes suffisent."],
          kw: ["Magie contre l'armure", "Pas peur des tanks"]
        },
        A: {
          deb: ["Charge sur les sbires, puis ruée sur l'adversaire quand il avance pour farmer.", "Ruée sans suivi : lance le cône juste après."],
          adv: ["«Acier mortel» : ruée punitive en ligne.", "Ruée seule : enchaîne Z."],
          kw: ["A : ruée sur son farm", "Puis le cône"]
        },
        Z: {
          deb: ["Le cône te donne un bouclier contre son coup suivant. Lance-le quand il riposte.", "Le lancer avant son coup : garde-le pour sa riposte."],
          adv: ["«Fendoir spirituel» : bouclier en réponse à son engage.", "Z en ouverture : réponds à son burst."],
          kw: ["Z : bouclier en riposte", "Contre son coup"]
        },
        E: {
          deb: ["Sors en esprit pour faire un gros échange, puis reviens loin de lui.", "Ton corps trop avancé : lance l'esprit depuis derrière ta vague."],
          adv: ["«Libération spirituelle» : échange long sans risque.", "Corps exposé au jungler : lance-le en sécurité."],
          kw: ["E : échange puis retour", "Corps en sécurité"]
        },
        R: {
          deb: ["Ultime sur l'adversaire qui fuit, ou sur leur groupe en combat d'équipe.", "Le lancer dans un mur de tanks : vise une ligne vers leur carry."],
          adv: ["«Destin scellé» : [[flank]] et R sur le groupe.", "R dans la [[frontline]] : vise la ligne du carry."],
          kw: ["R : vers leur carry", "Par le côté"]
        }
      },
      links: {
        deb: "Ruée <kbd>A</kbd> quand il farme, <kbd>Z</kbd> quand il riposte. Pour un gros échange : <kbd>E</kbd>, tout lancer, retour.",
        adv: "A ruée → Z riposte ; E → A → Z → R → retour."
      },
      combos: [
        { n: 'Punition', k: 'A Z', deb: "Ruée, cône.", adv: "A ruée → Z." },
        { n: 'All-in', k: 'E A Z R', deb: "Esprit, ruée, cône, ultime.", adv: "E → A → Z → R." },
        { n: 'Flank', k: 'E R', deb: "Esprit, ultime.", adv: "E par le côté → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Ruée quand il farme."],
          ["Niveaux 4 à 6", "Esprit pour un gros échange."],
          ["Niveau 6", "Ultime pour le tuer."],
          ["Après 14:00", "Pousse sur le côté, entre par le flanc."]
        ],
        adv: [
          ["0 à 6", "Échanges Z en riposte."],
          ["6 à 14", "[[Split push]]."],
          ["14 à 25", "TP et [[flank]]."],
          ["25+", "R sur le carry."]
        ]
      },
      waves: [
        ["Contre un combattant", "Vague au milieu, ruée quand il farme."],
        ["Pour pousser", "Cône sur la vague."],
        ["Contre un jungler qui rôde", "Esprit depuis ta vague seulement."]
      ],
      spikes: {
        strong: "Deux objets.",
        weak: "Contre les combattants tôt.",
        list: [["Niveau 6", "Ultime"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Recharges", 6675]]
      },
      matchups: {
        hard: [
          ["Renekton", "Il te bat tôt. Farme et attends."],
          ["Pantheon", "Il te harcèle tôt. Évite les échanges."],
          ["Poppy", "Son mur bloque ta ruée. Entre ailleurs."],
          ["Malphite", "Son armure tient. Pousse la vague."],
          ["Jax", "Il esquive tes coups. Attends sa contre-attaque."]
        ],
        easy: [
          ["Teemo", "Il est fragile : ruée."],
          ["Kennen", "Il est fragile : esprit."],
          ["Gnar", "Petit, il est faible : ruée."],
          ["Vayne", "Elle est fragile : esprit."],
          ["Quinn", "Elle est fragile : ruée."]
        ]
      },
      synergy: [
        ["Gragas", "Il projette."],
        ["Diana", "Elle attire."],
        ["Amumu", "Il groupe."],
        ["Malphite", "Son ultime."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les recharges", [6675], "Tremblelame navori."],
        ["Contre des combattants", [3053], "Gage de Sterak."]
      ],
      teamfight: "Viens par le côté. Esprit, ultime vers leur carry, cône pour le bouclier, puis retour au corps.",
      mistakes: {
        deb: [
          ["Corps trop avancé", "Le jungler t'attend : lance l'esprit depuis ta vague."],
          ["Cône avant son coup", "Pas de bouclier quand il frappe : garde-le."],
          ["Ultime dans les tanks", "Tu ne touches pas le carry : vise sa ligne."]
        ],
        adv: [
          ["Ruée sans suivi", "Il riposte : enchaîne Z."],
          ["Rester sur la ligne", "Combats ratés : TP pour rejoindre."],
          ["Duel tôt contre un fort", "Tu perds : farme jusqu'à deux objets."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te frapper fort tôt.", "Farme et attends tes deux objets."],
          ["Ils vont te ganker.", "Ne lance l'esprit que depuis un endroit sûr."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "Sandales et entrée après leurs sorts."],
          ["Ils ont beaucoup d'armure.", "Une attaque sur deux est magique : continue le duel."]
        ]
      },
      compact: {
        deb: {
          early: ["Ruée sur son farm", "Cône en riposte", "Esprit depuis la vague"],
          mid: ["Ultime pour tuer", "Pousse sur le côté"],
          late: ["Viens par le côté", "Ultime vers le carry"],
          keys: ["Z : bouclier en riposte", "E : échange puis retour", "R : vers leur carry"]
        },
        adv: {
          early: ["Z en riposte", "Vague au milieu", "Ruée punitive"],
          mid: ["Split push", "Yun Tal en premier"],
          late: ["TP et flank", "R sur le carry"],
          keys: ["Magie contre armure", "Esprit sans risque", "Bouclier de riposte"]
        }
      }
    }
  }
};
