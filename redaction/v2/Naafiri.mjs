export default {
  id: 'Naafiri',
  roles: {
    mid: {
      identity: {
        deb: "Naafiri est une <b>assassin</b> accompagnée d'une <b>meute de chiens</b> qui attaquent ce qu'elle frappe. Elle lance des dagues <kbd>A</kbd>, se rue <kbd>E</kbd> et, avec son ultime <kbd>R</kbd>, saute avec toute sa meute sur un ennemi isolé. Si elle le tue, elle peut recommencer.",
        adv: "[[Assassin]] AD simple : «La meute s'agrandit» ajoute des chiens qui suivent ses cibles, «Dagues des Darkin» pose un saignement puis le punit, «Éviscération» est une ruée qui soigne la meute. «Appel de la meute» la rend inciblable et renforce la meute, «Hallali» saute sur un champion avec [[reset]] au kill. Sa [[win condition]] : [[roam]] tôt et tuer les carrys isolés."
      },
      spells: {
        P: {
          deb: ["Des chiens t'accompagnent et attaquent ce que tu frappes. Ils meurent sous la tour ou sous les sorts de zone, puis reviennent.", "Laisser tes chiens mourir sous la tour ennemie : tes dégâts baissent."],
          adv: ["«La meute s'agrandit» : membres de meute qui frappent tes cibles. Ils prennent les coups de tour et des sorts de zone ; rappelle-les avec E.", "Ignorer leurs PV : une meute morte divise tes dégâts."],
          kw: ["Des chiens t'aident", "Ils suivent ta cible"]
        },
        A: {
          deb: ["Tu lances deux dagues. La première fait saigner ; la seconde fait beaucoup plus mal sur une cible qui saigne. Tes chiens sautent sur le champion touché.", "Lancer les deux dagues sur des cibles différentes : tu perds le gros coup."],
          adv: ["«Dagues des Darkin» : deux lancers, saignement puis dégâts bonus sur cible déjà saignante. Ton [[poke]] et l'appel de meute sur le champion touché.", "Seconde dague trop tôt : le saignement n'est pas posé."],
          kw: ["A : deux dagues", "Saignement puis gros coup"]
        },
        Z: {
          deb: ["Tu deviens impossible à cibler un instant et ta meute grandit ; tu cours plus vite et tapes plus fort. Lance-la avant d'aller sur un ennemi.", "La lancer au milieu du combat sans raison : tu perds la vitesse pour l'approcher."],
          adv: ["«Appel de la meute» : inciblable court, meute renforcée, [[MS]] et AD bonus. Utile pour esquiver un sort ciblé ou un tir de tour.", "Z gâché hors combat : garde-le pour esquiver un sort ciblé."],
          kw: ["Z : meute renforcée", "Impossible à cibler"]
        },
        E: {
          deb: ["Tu te rues dans une direction en frappant autour de toi ; tes chiens reviennent et se soignent. C'est ton saut pour entrer ou fuir.", "L'utiliser pour entrer sans moyen de sortir : entre avec R, sors avec E."],
          adv: ["«Éviscération» : ruée + dégâts de zone, rappel et soin complet de la meute. Utilise-la pour sortir après le kill.", "E d'entrée sans R : aucune sortie."],
          kw: ["E : ruée et frappe", "Soigne ta meute"]
        },
        R: {
          deb: ["Tu sautes avec ta meute sur un champion. Si tu le tues, tu peux sauter sur un autre. Vise un ennemi seul et bas.", "Sauter sur un ennemi entouré de ses alliés : tu meurs sans relance."],
          adv: ["«Hallali» : saut ciblé avec [[shield]], révèle les ennemis proches, relance au kill (sans bouclier). Idéal sur un carry isolé.", "R sur un tank : pas de [[reset]]."],
          kw: ["R : saute avec la meute", "Kill : relance"]
        }
      },
      links: {
        deb: "Dague <kbd>A</kbd>, puis deuxième dague sur le même ennemi. Pour tuer : <kbd>Z</kbd>, <kbd>R</kbd> sur lui, dagues, et <kbd>E</kbd> pour partir.",
        adv: "A → A (saignement puis bonus) → E pour sortir. Kill : Z → R → A → A → E."
      },
      combos: [
        { n: 'Harcèlement', k: 'A A', deb: "Deux dagues sur le même ennemi.", adv: "A → A." },
        { n: 'Tuer', k: 'Z R A A E', deb: "Meute, saut, dagues, ruée.", adv: "Z → R → A → A → E." },
        { n: 'Fuir', k: 'E Z', deb: "Ruée, puis meute pour courir.", adv: "E → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Dagues sur le mage ennemi quand il prend un sbire."],
          ["Niveaux 4 à 6", "Pousse ta vague, puis va aider une autre ligne."],
          ["Niveau 6", "Saut avec ta meute sur un ennemi bas et seul."],
          ["Après 14:00", "Cherche les ennemis seuls sur les côtés."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, [[prio]] de vague."],
          ["6 à 14", "[[Roam]] avec R sur les lignes poussées."],
          ["14 à 25", "[[Pick]] dans le [[brouillard de guerre]]."],
          ["25+", "R sur le carry isolé, jamais en premier."]
        ]
      },
      waves: [
        ["Pour bouger", "Pousse avec les dagues et va sur le côté."],
        ["Contre un mage à distance", "Laisse la vague près de ta tour."],
        ["Avant le niveau 6", "Garde les PV de ta meute."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "En fin de partie contre les équipes groupées et solides.",
        list: [["Niveau 6", "Saut avec la meute"], ["Premier objet", "Vitesse et létalité", 3142], ["Deux objets", "Gros dégâts", 6692], ["Trois objets", "Coups critiques", 3814]]
      },
      matchups: {
        hard: [
          ["Malzahar", "Son ultime t'arrête en plein saut et sa coque bloque tes dagues. Casse sa coque avec un sbire avant d'engager."],
          ["Lissandra", "Elle te gèle à l'arrivée et sa forme de glace annule ton saut. Garde E pour sortir après sa racine."],
          ["Anivia", "Son mur coupe ta meute et sa boule t'étourdit. Attends que sa boule soit lancée."],
          ["Galio", "Il encaisse tes dégâts physiques et te provoque. Pousse et va sur les autres lignes."],
          ["Vex", "Son passif punit tes sauts. Engage quand son passif n'est pas prêt."]
        ],
        easy: [
          ["Xerath", "Il n'a pas de fuite : ton saut le finit."],
          ["Velkoz", "Il est fragile et lent."],
          ["Lux", "Elle n'a pas de fuite après sa racine ratée."],
          ["Ziggs", "Il est fragile au contact."],
          ["Viktor", "Il est faible tôt et sans saut."]
        ]
      },
      synergy: [
        ["Nautilus", "Son crochet immobilise une cible : tu sautes dessus sans risque."],
        ["Elise", "Son cocon immobilise : vous tuez vite à deux."],
        ["Nocturne", "Son ultime aveugle les ennemis : tu cours sur une cible isolée."],
        ["Leona", "Elle immobilise longtemps : ton saut et tes dagues finissent."]
      ],
      builds: [
        ["Pour bouger vite", [3142], "Lame spectre de Youmuu : vitesse pour aller aider les autres lignes."],
        ["Pour tuer en un combo", [6692], "Éclipse : plus de dégâts et un bouclier."],
        ["Contre des mages", [3156], "Gueule de Malmortius : un bouclier contre leurs gros dégâts magiques."],
        ["Contre l'armure", [6694], "Rancune de Serylda : perce l'armure et ralentit."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Ne commence pas le combat. Attends sur le côté que leurs immobilisations soient utilisées, puis saute avec ta meute sur leur carry le plus exposé. Si tu le tues, relance sur un autre ; sinon, ruée pour sortir.",
      mistakes: {
        deb: [
          ["Sauter sur l'ennemi le plus proche", "Vise un ennemi bas et seul, comme leur tireur ou leur mage."],
          ["Lancer les dagues sur deux ennemis", "La seconde fait le gros coup sur la même cible."],
          ["Ruée pour entrer", "Garde-la pour partir après le kill."]
        ],
        adv: [
          ["Meute morte sous la tour", "Rappelle-la avec E avant de [[dive]]."],
          ["R sur un tank", "Pas de [[reset]] : vise le carry."],
          ["Rester en ligne", "[[Roam]] dès le niveau 6."]
        ]
      },
      enemy: {
        deb: [
          ["Ils restent groupés.", "Attends qu'un ennemi s'éloigne avant de sauter."],
          ["Ils ont des immobilisations de zone.", "Saute après qu'ils les ont lancées."]
        ],
        adv: [
          ["Ils achètent de l'armure.", "Rancune de Serylda."],
          ["Ils ont du [[peel]].", "[[Pick]] dans le [[brouillard de guerre]] plutôt qu'en [[teamfight]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Deux dagues, même ennemi", "Pousse puis bouge", "Garde ta meute en vie"],
          mid: ["Saut sur ennemi seul", "Ruée pour partir"],
          late: ["Attends leurs immobilisations", "Saut sur leur carry"],
          keys: ["A : saignement puis coup", "E : ruée de sortie", "R : saut avec la meute"]
        },
        adv: {
          early: ["Poke A puis A", "Youmuu en premier", "Prio pour roam"],
          mid: ["Roam niveau 6", "Pick dans le brouillard"],
          late: ["R après leurs CC", "Kill puis relance"],
          keys: ["Z esquive les ciblés", "Malmortius contre mages", "Meute rappelée par E"]
        }
      }
    }
  }
};
