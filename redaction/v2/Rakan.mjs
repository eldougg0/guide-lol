export default {
  id: 'Rakan',
  roles: {
    support: {
      identity: {
        deb: "Rakan est un <b>support</b> très mobile. Il <b>fonce</b> sur les ennemis pour les projeter en l'air <kbd>Z</kbd>, <b>vole</b> vers un allié pour lui donner un bouclier <kbd>E</kbd> et <b>charme</b> tous les ennemis qu'il touche en courant avec son ultime <kbd>R</kbd>.",
        adv: "Support d'[[engage]] et de [[peel]] : «Entrée triomphale» [[knock-up]] de zone, «Valse guerrière» ruée vers un allié + [[shield]] (deux fois), «Danse ultime» [[MS]] et charme au contact. Combo classique : R → Z. Retour sûr : E vers son [[ADC]]. Sa [[win condition]] : engager plusieurs ennemis et revenir vers son équipe."
      },
      spells: {
        P: {
          deb: ["Tu gagnes un bouclier de temps en temps. Il revient plus vite quand tu attaques des champions.", "Échanger quand le bouclier n'est pas là : attends qu'il revienne."],
          adv: ["«Plumes enchantées» : [[shield]] périodique, recharge réduite par les autos sur champion.", "[[Trade]] sans bouclier : attends-le."],
          kw: ["Bouclier de temps en temps", "Attaque pour le recharger"]
        },
        A: {
          deb: ["Tu lances une plume : si elle touche un champion, tu soignes tes alliés proches. Harcèle leur tireur avec.", "La lancer sur les sbires : vise leur tireur pour le soin."],
          adv: ["«Rémige rayonnante» : [[poke]] puis soin de zone si elle touche.", "A sur la vague : [[push]] inutile, vise l'[[ADC]]."],
          kw: ["A : plume qui soigne", "Touche un champion"]
        },
        Z: {
          deb: ["Tu fonces vers une zone et projettes en l'air les ennemis autour de l'arrivée. Lance-le au milieu d'eux.", "Foncer sans pouvoir revenir : garde E."],
          adv: ["«Entrée triomphale» : [[knock-up]] de zone, combo avec R (charme puis soulève).", "Z sans E prête pour revenir : attends sa recharge."],
          kw: ["Z : fonce et soulève", "Au milieu d'eux"]
        },
        E: {
          deb: ["Tu voles vers un allié et lui donnes un bouclier. Tu peux le relancer une fois. C'est ta façon de revenir après avoir foncé.", "La gâcher avant d'engager : tu ne peux plus revenir."],
          adv: ["«Valse guerrière» : ruée vers un allié + [[shield]], relançable. Portée accrue avec {c:Xayah}.", "E sans allié derrière : tu restes au milieu, reste près de ton [[ADC]]."],
          kw: ["E : vole vers un allié", "Bouclier, deux fois"]
        },
        R: {
          deb: ["Tu cours très vite, et chaque ennemi que tu touches est <b>charmé</b> : il marche vers toi. Traverse leur groupe.", "Le lancer loin d'eux : approche avant."],
          adv: ["«Danse ultime» : [[MS]] + charme au contact de chaque champion. R → Z, ou R → Flash pour toucher plus.", "R sans Z prêt : attends sa recharge."],
          kw: ["R : charme au contact", "Traverse leur groupe"]
        }
      },
      links: {
        deb: "Pour engager : <kbd>R</kbd>, traverse les ennemis, puis <kbd>Z</kbd> au milieu. Pour revenir : <kbd>E</kbd> vers ton tireur.",
        adv: "R → Z → E vers l'[[ADC]]. Ou E (allié devant) → Z. [[Peel]] : E → Z sur le plongeur."
      },
      combos: [
        { n: 'Engagement', k: 'R Z E', deb: "Ultime, foncer, revenir.", adv: "R → Z → E." },
        { n: 'Petit engagement', k: 'Z E', deb: "Foncer, puis revenir.", adv: "Z → E." },
        { n: 'Protection', k: 'E Z', deb: "Vers ton tireur, puis soulève le plongeur.", adv: "E → Z [[peel]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fonce au niveau 2, puis reviens vers ton tireur."],
          ["Niveaux 4 à 6", "Harcèle à la plume."],
          ["Niveau 6", "Ultime puis foncer."],
          ["Après 14:00", "Balises et engagements au dragon."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] niveau 2 (Z + E)."],
          ["6 à 14", "[[Roam]] mid, R + Z."],
          ["14 à 25", "[[Engage]] aux [[objectif]]."],
          ["25+", "R sur le groupe ou [[peel]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires."],
        ["Pour engager", "Niveau 2 avant eux."],
        ["Avant un [[objectif]]", "Balises."]
      ],
      spikes: {
        strong: "Niveau 2, puis niveau 6.",
        weak: "Contre les supports qui coupent ses sauts.",
        list: [["Niveau 2", "Foncer et revenir"], ["Niveau 6", "Charme en courant"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Soins", 6617]]
      },
      matchups: {
        hard: [
          ["Nautilus", "Son ancre et son ultime t'arrêtent en plein saut. Engage quand son ancre est utilisée."],
          ["Morgana", "Son bouclier noir annule ta projection et son root t'arrête. Engage après son bouclier."],
          ["Janna", "Elle repousse ton saut. Engage après son tourbillon."],
          ["Thresh", "Sa lanterne sauve son tireur. Engage quand elle est utilisée."],
          ["Braum", "Son bouclier bloque ta plume et il t'étourdit. Engage sur son tireur depuis un angle."]
        ],
        easy: [
          ["Sona", "Elle est fragile et sans fuite : fonce sur elle et reviens."],
          ["Soraka", "Elle est fragile et avance pour soigner : fonce quand elle s'approche."],
          ["Yuumi", "Quand elle est sur son tireur, il est seul : fonce sur lui."],
          ["Seraphine", "Elle est fragile : fonce après son immobilisation."],
          ["Zyra", "Elle est fragile au contact : fonce par-dessus ses plantes."]
        ]
      },
      synergy: [
        ["Xayah", "Ta ruée vers elle va plus loin, et vous revenez ensemble."],
        ["Kaisa", "Elle saute sur les ennemis soulevés."],
        ["Samira", "Tes projections remplissent son style."],
        ["Yasuo", "Il enchaîne son ultime sur tes projections."]
      ],
      builds: [
        ["Pour protéger le groupe", [3190], "Médaillon de l'Iron Solari : bouclier pour tous."],
        ["Pour soigner", [6617], "Régénérateur de pierre de lune."],
        ["Pour protéger ton tireur", [3109], "Vœu du chevalier."],
        ["Contre de gros dégâts", [3107], "Rédemption."],
        ["Contre de grosses immobilisations", [3222], "Bénédiction de Mikael."]
      ],
      teamfight: "Ultime, traverse leur groupe pour en charmer plusieurs, puis fonce au milieu pour les soulever. Vole aussitôt vers ton tireur pour revenir. Si on plonge sur ton tireur, vole vers lui et fonce sur le plongeur.",
      mistakes: {
        deb: [
          ["Foncer sans pouvoir revenir", "Garde le vol vers ton tireur pour sortir."],
          ["Ultime loin des ennemis", "Traverse leur groupe."],
          ["Tuer les sbires de ton tireur", "Laisse-lui l'or."]
        ],
        adv: [
          ["E en premier sans raison", "Garde-la pour revenir."],
          ["R sans Z", "Combo R → Z."],
          ["[[Engage]] sans ton [[ADC]]", "Regarde s'il suit."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur ton tireur.", "Vole vers lui et fonce sur le plongeur."],
          ["Ils ont des immobilisations.", "Engage après qu'elles sont utilisées."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "R → Z quand il est utilisé."],
          ["Ils ont du [[poke]].", "[[Engage]] direct."]
        ]
      },
      compact: {
        deb: {
          early: ["Fonce au niveau 2", "Reviens vers ton tireur", "Plume sur leur tireur"],
          mid: ["Ultime puis foncer", "Balises au dragon"],
          late: ["Traverse leur groupe", "Vole pour revenir"],
          keys: ["Z : fonce et soulève", "E : vole vers un allié", "R : charme au contact"]
        },
        adv: {
          early: ["Engage niveau 2", "Z puis E", "Solari en premier"],
          mid: ["Roam mid", "R puis Z"],
          late: ["Peel ou engage", "R plus Flash"],
          keys: ["E plus loin avec Xayah", "Garde E pour revenir", "Mikael contre gros CC"]
        }
      }
    }
  }
};
