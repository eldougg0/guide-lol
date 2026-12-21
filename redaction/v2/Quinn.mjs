export default {
  id: 'Quinn',
  roles: {
    top: {
      identity: {
        deb: "Quinn est une <b>tireuse</b> qui joue en haut avec son aigle Valor. Elle <b>harcèle de loin</b> les combattants au contact, les <b>repousse</b> avec son salto <kbd>E</kbd> et peut s'envoler très vite pour <b>aller aider</b> les autres lignes avec son ultime <kbd>R</kbd>.",
        adv: "[[ADC]] de top à [[kite]] : «Busard» marque des cibles (auto bonus), «Assaut aveuglant» aveugle, «Salto» interrompt et la renvoie à portée. «En territoire ennemi» : vol à grande [[MS]] presque sans recharge. Sa [[win condition]] : écraser un adversaire de mêlée, puis [[roam]] et [[split push]] avec R."
      },
      spells: {
        P: {
          deb: ["Ton aigle marque parfois un ennemi : ta prochaine attaque sur lui fait plus mal. Attaque-le dès que la marque apparaît.", "Ignorer la marque : tu perds tes dégâts, attaque-la vite."],
          adv: ["«Busard» : marque automatique, consommée par une auto (dégâts bonus). A et E appliquent aussi la marque.", "Laisser une marque sans la consommer : attaque-la tout de suite."],
          kw: ["Marque de l'aigle", "Attaque pour la consommer"]
        },
        A: {
          deb: ["Valor fonce sur un ennemi : il est blessé et <b>aveuglé</b>, ses attaques ratent. Lance-le quand il veut t'attaquer.", "Le lancer sur un mage : il n'est pas gêné, vise les combattants."],
          adv: ["«Assaut aveuglant» : dégâts de zone, aveuglement (les autos ratent), marque. Contre les combattants à autos.", "A sur un champion qui lance des sorts : garde-la pour les autos."],
          kw: ["A : aveugle l'ennemi", "Ses attaques ratent"]
        },
        Z: {
          deb: ["Après avoir attaqué un ennemi marqué, tu attaques et cours plus vite. Active-la pour voir une grande zone autour.", "Oublier d'activer pour voir un buisson : active-la avant d'entrer."],
          adv: ["«Œil d'aigle» : AS + [[MS]] après une auto sur marque, active = [[vision]] de zone.", "Entrer dans un buisson sans vision : active Z avant."],
          kw: ["Z : vitesse après marque", "Active : vision"]
        },
        E: {
          deb: ["Tu sautes sur un ennemi, le ralentis, puis rebondis loin de lui. Il est interrompu un court instant. Ton meilleur outil quand il fonce sur toi.", "L'utiliser pour entrer : tu n'as plus rien pour te protéger."],
          adv: ["«Salto» : ruée ciblée, [[slow]], interruption, rebond à portée max. Coupe les canalisations et les sauts.", "E en ouverture sans raison : garde-le pour leur saut."],
          kw: ["E : saute et rebondit", "Interrompt et ralentit"]
        },
        R: {
          deb: ["Après une courte préparation, tu t'envoles et cours très vite. Pour aller aider une autre ligne ou revenir en ligne vite. Le vol s'arrête si tu attaques ou prends des dégâts.", "Voler près des ennemis : le vol s'arrête."],
          adv: ["«En territoire ennemi» : [[MS]] énorme, se termine par des dégâts de zone et des marques. [[Roam]], retour en ligne, [[split push]].", "R annulée sous la tour : passe par la jungle."],
          kw: ["R : vol très rapide", "Aide les lignes"]
        }
      },
      links: {
        deb: "Attaque l'ennemi marqué. S'il fonce sur toi, <kbd>A</kbd> pour l'aveugler puis <kbd>E</kbd> pour le repousser. Pour aider une ligne, <kbd>R</kbd>.",
        adv: "Auto marque → A → auto marque → E pour sortir → autos. [[Roam]] : R."
      },
      combos: [
        { n: 'Échange', k: 'AA A AA', deb: "Attaque, aveugle, attaque.", adv: "Auto → A → auto marque." },
        { n: 'Défense', k: 'A E', deb: "Aveugle, salto.", adv: "A → E." },
        { n: 'Aide', k: 'R', deb: "Vol vers une ligne.", adv: "R → atterrissage." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Attaque l'ennemi de loin quand il prend un sbire."],
          ["Niveaux 4 à 6", "Aveugle-le et repousse-le s'il fonce."],
          ["Niveau 6", "Vole vers les autres lignes."],
          ["Après 14:00", "Pousse sur le côté et aide."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]], [[kite]]."],
          ["6 à 14", "[[Roam]] R, [[drake]]."],
          ["14 à 25", "[[Split push]]."],
          ["25+", "[[Pick]] et [[split push]]."]
        ]
      },
      waves: [
        ["Pour harceler", "Attaque-le quand il vient prendre un sbire."],
        ["Avant de voler", "Pousse ta vague."],
        ["Après un kill", "Prends des plaques."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, puis premier objet.",
        weak: "Contre les tanks et les immobilisations ciblées.",
        list: [["Niveau 2", "Harcèlement fort"], ["Niveau 6", "Vol très rapide"], ["Premier objet", "Gros dégâts tôt", 6676], ["Deux objets", "Vitesse", 3142]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son armure et son ultime te punissent. Pousse et aide les autres lignes."],
          ["Poppy", "Sa présence arrête ton salto. Ne saute pas près d'elle."],
          ["Kennen", "Il te harcèle et t'étourdit avec ses sorts, que l'aveuglement ne bloque pas. Reste loin et pousse."],
          ["Teemo", "Il t'aveugle aussi. Échanges quand son aveuglement est utilisé."],
          ["Vayne", "Elle te bat en duel. Joue la vague et pars aider."]
        ],
        easy: [
          ["Darius", "Il ne te rattrape pas : aveugle-le et salto quand il s'approche."],
          ["Garen", "Aveugle-le quand il fonce, puis recule."],
          ["Nasus", "Il est faible tôt : harcèle-le quand il frappe un sbire."],
          ["Sion", "Il est lent : salto pour couper sa charge."],
          ["Tryndamere", "Aveugle-le : ses attaques ratent pendant son ultime."]
        ]
      },
      synergy: [
        ["Elise", "Elle gank avec toi : son cocon et ton aveuglement."],
        ["Nocturne", "Vos deux ultimes vont vite sur les autres lignes."],
        ["TwistedFate", "Vous aidez ensemble les lignes loin de vous."],
        ["Shen", "Il te protège quand tu pousses sur le côté."]
      ],
      builds: [
        ["Contre des équipes fragiles", [6676, 3142], "Percepteur et Youmuu : tuer vite et bouger vite."],
        ["Pour les coups critiques", [3031], "Lame d'infini."],
        ["Contre les tanks", [3036], "Salutations de Dominik."],
        ["Contre les assassins", [3026], "Ange gardien : deuxième vie."]
      ],
      teamfight: "Reste derrière ou sur le côté. Attaque les ennemis marqués et repousse ceux qui plongent avec le salto. Utilise le vol pour revenir vite ou pour finir un ennemi qui fuit.",
      mistakes: {
        deb: [
          ["Salto pour entrer", "Garde-le pour repousser ceux qui foncent."],
          ["Aveugler un mage", "Ses sorts touchent quand même : garde l'aveuglement pour les combattants."],
          ["Voler près des ennemis", "Le vol s'arrête : passe par la jungle."]
        ],
        adv: [
          ["Marque non consommée", "Auto dès qu'elle apparaît."],
          ["Rester en ligne", "[[Roam]] avec R."],
          ["[[Teamfight]] devant", "Tu es fragile : sur le côté."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Aveugle, puis salto."],
          ["Ils jouent des tanks.", "Salutations de Dominik."]
        ],
        adv: [
          ["Ils ont des [[CC]] ciblés.", "Reste loin."],
          ["Ils ont des assassins.", "Ange gardien."]
        ]
      },
      compact: {
        deb: {
          early: ["Attaque de loin", "Aveugle s'il fonce", "Salto pour repousser"],
          mid: ["Vole vers les lignes", "Pousse avant de partir"],
          late: ["Pousse sur le côté", "Repousse les plongeurs"],
          keys: ["A : aveugle l'ennemi", "E : saute et rebondit", "R : vol très rapide"]
        },
        adv: {
          early: ["Lane bully", "Kite au contact", "Percepteur en premier"],
          mid: ["Roam avec R", "Split push"],
          late: ["Pick sur les côtés", "Ange contre assassins"],
          keys: ["Marque : auto bonus", "E coupe les sauts", "Z pour la vision"]
        }
      }
    }
  }
};
