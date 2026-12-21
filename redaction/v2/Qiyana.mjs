export default {
  id: 'Qiyana',
  roles: {
    mid: {
      identity: {
        deb: "Qiyana est une <b>assassin</b> rapide et difficile. Elle se rue sur le décor <kbd>Z</kbd> pour enchanter son arme avec un élément : <b>herbe</b> (invisible dans les buissons), <b>roche</b> (dégâts sur les ennemis bas) ou <b>eau</b> (immobilise). Son ultime <kbd>R</kbd> fait exploser les murs et l'eau pour <b>étourdir</b> les ennemis proches.",
        adv: "[[Assassin]] AD à éléments : «Terraforce» prend un élément (buisson, mur, rivière) et modifie la frappe de l'arme : herbe = camouflage et [[MS]], roche = bonus sur cible basse, eau = [[root]]. «Audace» est une ruée ciblée, «Tour de force suprême» repousse et [[stun]] en touchant un mur ou de l'eau. Sa [[win condition]] : [[roam]] et R contre un mur dans un passage étroit."
      },
      spells: {
        P: {
          deb: ["Ton premier coup sur chaque ennemi fait plus de dégâts. Commence par l'ennemi que tu veux tuer.", "Taper plusieurs ennemis au hasard : le bonus s'éparpille."],
          adv: ["«Privilège royal» : dégâts bonus au premier coup par cible (délai par cible). Ouvre l'[[all-in]] sur ta cible principale.", "Oublier le bonus en [[trade]] court : vise toujours la même cible."],
          kw: ["Premier coup renforcé", "Un par ennemi"]
        },
        A: {
          deb: ["Coup d'arme devant toi. Son effet change selon l'élément : eau = immobilise, herbe = invisible, roche = plus de dégâts sur les ennemis bas.", "La lancer sans élément : effet faible, prends-en un avant."],
          adv: ["Lame d'Ixtal : dégâts en ligne + effet de l'élément. Choisis l'élément avant le combat.", "Mauvais élément : eau pour le [[pick]], roche pour finir, herbe pour approcher."],
          kw: ["A : frappe à élément", "Eau, herbe ou roche"]
        },
        Z: {
          deb: ["Tu te rues vers un mur, un buisson ou la rivière pour prendre son élément. Ça t'aide aussi à entrer ou fuir.", "Prendre un élément au hasard : choisis selon ce que tu veux faire."],
          adv: ["«Terraforce» : ruée + changement d'élément, dégâts bonus sur autos et sorts. Deuxième ruée pour te repositionner.", "Z vers l'ennemi sans élément utile : prends-en un avant."],
          kw: ["Z : prend un élément", "Ruée sur le décor"]
        },
        E: {
          deb: ["Tu te rues sur un ennemi et le frappes. C'est ton entrée.", "Te ruer sur un ennemi sous sa tour : attends qu'il sorte."],
          adv: ["«Audace» : ruée ciblée, peut viser sbires et monstres pour te déplacer.", "E sans sortie prévue : garde Z pour repartir."],
          kw: ["E : ruée sur un ennemi", "Ton entrée"]
        },
        R: {
          deb: ["Une onde repousse les ennemis ; si elle touche un mur ou l'eau, ça explose et les <b>étourdit</b>. Pousse les ennemis contre un mur.", "La lancer en terrain ouvert : pas d'explosion, vise vers un mur."],
          adv: ["«Tour de force suprême» : repousse, explose sur murs et rivière ([[stun]] de zone). Dans la jungle et la rivière, peut toucher toute une équipe.", "R sans terrain derrière eux : attends qu'ils passent près d'un mur."],
          kw: ["R : onde contre les murs", "Explose et étourdit"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> sur le décor pour prendre un élément, <kbd>E</kbd> sur l'ennemi, puis <kbd>A</kbd>. Dans un couloir, <kbd>R</kbd> vers le mur.",
        adv: "Z (élément) → E → A → autos. [[Teamfight]] : E → R vers le mur → A → Z pour sortir."
      },
      combos: [
        { n: 'Échange', k: 'E A', deb: "Ruée, puis frappe.", adv: "E → A → auto." },
        { n: 'Prise', k: 'Z E A', deb: "Eau, ruée, frappe qui immobilise.", adv: "Z rivière → E → A." },
        { n: 'Combat', k: 'E R A', deb: "Ruée, onde vers le mur, frappe.", adv: "E → R mur → A → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Frappe sur le mage quand il prend un sbire."],
          ["Niveaux 4 à 6", "Pousse et va aider avec l'élément herbe."],
          ["Niveau 6", "Onde contre un mur sur un ennemi."],
          ["Après 14:00", "Onde dans la jungle sur leur groupe."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] E → A, [[prio]]."],
          ["6 à 14", "[[Roam]] herbe, R dans la rivière."],
          ["14 à 25", "[[Pick]] dans la jungle."],
          ["25+", "R sur le groupe dans un passage."]
        ]
      },
      waves: [
        ["Pour bouger", "Pousse et pars avec l'élément herbe."],
        ["Contre un mage à distance", "Laisse la vague près de ta tour."],
        ["Avant le niveau 6", "Échanges courts."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "En fin de partie contre les équipes solides.",
        list: [["Niveau 6", "Étourdit contre un mur"], ["Premier objet", "Vitesse et létalité", 3142], ["Deux objets", "Gros dégâts", 6692], ["Trois objets", "Coups critiques", 3814]]
      },
      matchups: {
        hard: [
          ["Galio", "Il encaisse tes dégâts physiques et te provoque. Pousse et pars aider."],
          ["Malzahar", "Son ultime te retient et sa coque bloque ton premier coup. Casse sa coque avant."],
          ["Lissandra", "Elle t'immobilise à l'arrivée. Garde Z pour sortir."],
          ["Anivia", "Son mur coupe ta ruée. Attends qu'il soit utilisé."],
          ["Vex", "Son passif punit ta ruée. Entre quand il n'est pas prêt."]
        ],
        easy: [
          ["Xerath", "Il n'a pas de fuite : ruée sur lui et frappe à l'eau."],
          ["Velkoz", "Il est fragile : ruée quand il lance son rayon."],
          ["Ziggs", "Il est fragile au contact : ruée par-dessus sa bombe."],
          ["Lux", "Elle est fragile au contact : approche dans l'herbe."],
          ["Viktor", "Il est faible tôt : échanges courts avant son amélioration."]
        ]
      },
      synergy: [
        ["Nocturne", "Son ultime aveugle : tu arrives sans être vue."],
        ["JarvanIV", "Son arène fait un mur : ton onde explose dessus."],
        ["Elise", "Son cocon immobilise : tu entres sans risque."],
        ["Nautilus", "Son ancre immobilise : ta ruée finit."]
      ],
      builds: [
        ["Pour bouger vite", [3142], "Lame spectre de Youmuu : vitesse pour aider les lignes."],
        ["Pour tuer en un combo", [6692], "Éclipse : gros dégâts et bouclier."],
        ["Contre des mages", [3156], "Gueule de Malmortius : bouclier contre leurs gros dégâts."],
        ["Contre l'armure", [6694], "Rancune de Serylda."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Attends que les ennemis passent dans un couloir de jungle ou dans la rivière. Ruée sur l'un d'eux, onde vers le mur pour en étourdir plusieurs, puis frappe sur leur carry. Ruée sur le décor pour sortir.",
      mistakes: {
        deb: [
          ["Onde en terrain ouvert", "Elle doit toucher un mur ou l'eau pour étourdir."],
          ["Mauvais élément", "Eau pour immobiliser, herbe pour approcher, roche pour finir."],
          ["Entrer sans sortie", "Garde Z pour repartir."]
        ],
        adv: [
          ["R loin des passages", "Joue près des murs et de la rivière."],
          ["Rester en ligne", "[[Roam]] avec l'herbe."],
          ["[[All-in]] sans élément", "Prends-en un avant."]
        ]
      },
      enemy: {
        deb: [
          ["Ils jouent en terrain ouvert.", "Attends qu'ils passent près des murs."],
          ["Ils ont des immobilisations.", "Garde Z pour sortir."]
        ],
        adv: [
          ["Ils ont du [[peel]].", "[[Pick]] dans la jungle."],
          ["Ils ont des mages.", "Gueule de Malmortius."]
        ]
      },
      compact: {
        deb: {
          early: ["Frappe sur le mage", "Prends un élément", "Échanges courts"],
          mid: ["Onde contre un mur", "Aide avec l'herbe"],
          late: ["Onde dans un couloir", "Ruée pour sortir"],
          keys: ["Z : prend un élément", "E : ruée sur l'ennemi", "R : explose sur les murs"]
        },
        adv: {
          early: ["Trade E puis A", "Youmuu en premier", "Prio pour roam"],
          mid: ["R dans la rivière", "Roam avec herbe"],
          late: ["Pick dans la jungle", "R sur le groupe"],
          keys: ["Eau pour root", "Roche pour finir", "Malmortius contre mages"]
        }
      }
    }
  }
};
