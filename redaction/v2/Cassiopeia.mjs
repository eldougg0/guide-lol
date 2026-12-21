export default {
  id: 'Cassiopeia',
  roles: {
    mid: {
      identity: {
        deb: "Cassiopeia est une mage-serpent qui <b>empoisonne</b> ses ennemis avec <kbd>A</kbd>, puis les mord en boucle avec <kbd>E</kbd>, un sort qui se relance presque sans pause. Elle n'a <b>pas de bottes</b> : elle devient plus rapide en gagnant des niveaux. Son ultime <kbd>R</kbd> <b>pétrifie</b> ceux qui la regardent.",
        adv: "Mage de dégâts continus à courte portée : «Morsure fatale» (0,75 s de recharge) inflige un bonus sur les cibles empoisonnées et soigne. Elle ne peut pas acheter de bottes («Grâce serpentine» : bonus de [[MS]] par niveau). «Miasmes» empêche les dashes, «Regard de la Méduse» étourdit ceux qui lui font face. Sa [[win condition]] : [[scaling]] jusqu'à Bâton séculaire + Liandry, puis gagner les combats longs au centre de son Z."
      },
      spells: {
        P: {
          deb: ["Tu ne peux pas acheter de bottes, mais tu gagnes de la vitesse à chaque niveau, et tes autres objets te coûtent donc moins.", "Croire que tu peux fuir comme les autres : tu es lente au début. Reste prudente."],
          adv: ["«Grâce serpentine» : pas de bottes, [[MS]] bonus par niveau ; le slot libre sert à un sixième objet de dégâts. Tu es lente avant le niveau 6 : joue près de ta tour sans Flash.", "Ignorer ta lenteur tôt : une attaque surprise te rattrape facilement."],
          kw: ["Pas de bottes", "Vitesse par niveau"]
        },
        A: {
          deb: ["Tu lances du poison dans une petite zone après un court délai. Si tu touches un champion, tu vas plus vite.", "Le lancer sur un ennemi qui bouge beaucoup : vise un peu devant lui."],
          adv: ["«Bombe nocive» : zone de poison avec délai, [[MS]] si un champion est touché. Elle prépare la Morsure : touche, puis spamme E.", "A sur la cible sans E en suivant : tu perds le bonus de dégâts."],
          kw: ["A empoisonne", "Vise devant lui"]
        },
        Z: {
          deb: ["Tu craches des nuages de poison qui ralentissent. Les ennemis dedans <b>ne peuvent pas utiliser de sauts</b> ni de dashes.", "Le lancer trop près de toi : il ne peut pas être lancé tout contre toi."],
          adv: ["«Miasmes» : zone de [[slow]] qui empêche les compétences de déplacement (pas le Flash). Pose-le sur l'assassin qui veut plonger ({c:Zed}, {c:Yasuo}) ou sur la sortie de l'ennemi.", "Z en [[poke]] : tu n'as plus de défense contre le plongeur."],
          kw: ["Z bloque les sauts", "Garde Z pour le plongeur"]
        },
        E: {
          deb: ["Tu mords une cible : si elle est <b>empoisonnée</b>, la morsure fait beaucoup plus de dégâts et te soigne. Le sort revient presque tout de suite : appuie en boucle.", "Mordre un ennemi pas empoisonné : peu de dégâts. Empoisonne d'abord avec <kbd>A</kbd> ou <kbd>Z</kbd>."],
          adv: ["«Morsure fatale» : 0,75 s de recharge, bonus et soin sur une cible empoisonnée, mana rendue si elle tue. [[Last hit]] avec E pour garder ta mana.", "Spammer E sur une cible non empoisonnée : dégâts faibles et mana perdue."],
          kw: ["E en boucle", "Empoisonné : gros dégâts"]
        },
        R: {
          deb: ["Tu ouvres les yeux en éventail devant toi : les ennemis qui te <b>regardent</b> sont pétrifiés, les autres ralentis.", "Le lancer sur un ennemi qui fuit : il te tourne le dos, il est seulement ralenti."],
          adv: ["«Regard de la Méduse» : [[stun]] en cône sur ceux qui font face, [[slow]] sinon. Parfait contre les plongeurs qui viennent vers toi.", "R pour poursuivre : la cible de dos n'est que ralentie."],
          kw: ["R sur ceux qui arrivent", "De dos : seulement ralenti"]
        }
      },
      links: {
        deb: "Empoisonne avec <kbd>A</kbd> (ou <kbd>Z</kbd>), puis mords en boucle avec <kbd>E</kbd>. Si un ennemi saute sur toi, nuage <kbd>Z</kbd> pour bloquer ses sauts, puis ultime <kbd>R</kbd> s'il te regarde.",
        adv: "A ou Z appliquent le poison qui active le bonus de «Morsure fatale». Le Z coupe les dashes, R [[stun]] l'ennemi qui arrive : un plongeur bloqué meurt sous les E."
      },
      combos: [
        { n: 'Échange de base', k: 'A E E E', deb: "<kbd>A</kbd> sur l'ennemi, puis <kbd>E</kbd> en boucle.", adv: "A, puis E à chaque recharge tant que le poison dure." },
        { n: 'Contre un plongeur', k: 'Z R E E', deb: "Il saute sur toi : nuage <kbd>Z</kbd>, ultime <kbd>R</kbd>, puis morsures.", adv: "Z sous lui, R face à lui, spam E." },
        { n: 'Engage', k: 'FL R A E', deb: "Flash vers eux, ultime face à eux, poison, morsures.", adv: "Flash-R sur un groupe tourné vers toi, A, E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec <kbd>E</kbd>. Empoisonne l'ennemi avec <kbd>A</kbd> quand il s'approche."],
          ["Niveaux 4 à 6", "Tu es lente : reste près de ta tour sans balise."],
          ["Niveau 6", "Garde ton ultime contre ceux qui sautent sur toi."],
          ["Après 14:00", "Reste au centre de ton équipe : poison sur l'ennemi le plus proche, morsures."]
        ],
        adv: [
          ["0 à 6", "[[Last hit]] au E, [[poke]] A. Prudence aux [[ganks|gank]]."],
          ["6 à 14", "Bâton séculaire : [[trade]] longs gagnés."],
          ["14 à 25", "[[Teamfight]] autour des objectifs, Z sur leurs [[engage]]."],
          ["25+", "Plus forte du jeu en combat long : R sur leur plongeur."]
        ]
      },
      waves: [
        ["Pour [[farm]]", "[[Last hit]] au E : chaque sbire tué rend de la mana."],
        ["Contre un assassin", "Garde la vague près de ta tour, Z prêt."],
        ["Pour aider", "A sur la vague pour [[push]], puis va à la rivière avec ta vitesse."]
      ],
      spikes: {
        strong: "Après Bâton séculaire, et en fin de partie en combat long.",
        weak: "Niveaux 1 à 5 : lente et à courte portée.",
        list: [["Niveau 6", "R contre plongeurs"], ["Premier objet", "Plus de mana", 6657], ["Deux objets", "Brûle les tanks", 6653], ["Trois objets", "Ralentit tout", 3116]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il te [[poke]] de très loin avant que tu puisses l'empoisonner. Achète des potions, joue près de ta tour, et attends son ultime pour le rejoindre avec ton jungler."],
          ["Syndra", "Elle a plus de portée et ses boules te repoussent hors de ta zone. Avance quand son E est en recharge, puis A et E en boucle."],
          ["Velkoz", "Son rayon te touche de loin. Esquive son A en te décalant, puis avance avec la vitesse de ton A."],
          ["Lux", "Son immobilisation te bloque et sa zone te [[poke]]. Garde ton Z pour la riposte et avance quand elle a raté son A."],
          ["Ziggs", "Ses bombes te touchent avant tes sorts et repoussent la vague. [[Farm]] avec E sous ta tour et attends le milieu de partie."]
        ],
        easy: [
          ["Yasuo", "Il doit dasher sur les sbires pour t'atteindre : ton Z bloque ses dashes, ton R le pétrifie quand il arrive face à toi."],
          ["Zed", "Son ombre te saute dessus : Z sur la zone d'arrivée bloque son ultime de retour, puis R quand il te fait face."],
          ["Katarina", "Ses dagues demandent des sauts : Z annule ses téléportations, R interrompt son ultime."],
          ["Akali", "Son E et son R sont des dashes : Z dans son brouillard, puis E en boucle."],
          ["Fizz", "Il saute sur toi : Z au moment où il revient au sol, puis R s'il te fait face."]
        ]
      },
      synergy: [
        ["Amumu", "Son ultime étourdit tout le groupe : ton poison et tes morsures font le reste."],
        ["JarvanIV", "Son arène garde les ennemis dans ton Z."],
        ["Sejuani", "Son engage les tourne vers toi : ton R les pétrifie."],
        ["Malphite", "Son ultime les groupe : ton A et ton R touchent tout le monde."]
      ],
      builds: [
        ["Contre des tanks", [3135], "Bâton du vide : ta pénétration magique perce leur résistance."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur [[burst]], puis R quand ils reviennent."],
        ["Contre des soigneurs", [3165], "Morellonomicon : l'anti-soin passe à chaque morsure."],
        ["Pour maximiser les dégâts", [3089], "Coiffe de Rabadon : ton spam de E profite de chaque point d'AP."]
      ],
      teamfight: "Reste au centre de ton équipe. Empoisonne le plus proche, mords en boucle. Garde ton Z pour bloquer les plongeurs, et ton R pour ceux qui t'arrivent de face.",
      mistakes: {
        deb: [
          ["Mordre sans empoisonner", "Ta morsure fait peu de dégâts : empoisonne avec <kbd>A</kbd> d'abord."],
          ["Avancer sans balise tôt", "Tu es lente et sans bottes : une attaque surprise te rattrape."],
          ["Ultime sur un ennemi qui fuit", "Il est seulement ralenti : garde-le pour ceux qui arrivent."]
        ],
        adv: [
          ["Z en [[poke]]", "Il te sert à bloquer les plongeurs : garde-le."],
          ["Combat long avant Bâton séculaire", "Ta mana s'épuise : attends l'objet."],
          ["R de dos", "Seulement un [[slow]] : vise ceux qui font face."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te toucher de loin au début.", "Reste derrière tes sbires et tue-les avec <kbd>E</kbd>."],
          ["Ils vont te tourner le dos pour éviter ton ultime.", "Garde ton ultime pour ceux qui t'arrivent dessus."]
        ],
        adv: [
          ["Ils jouent des mages de longue portée.", "Potions, Anneau de Doran, et engage avec le jungler."],
          ["Ils jouent des plongeurs.", "Z sur l'arrivée, R face à eux, Zhonya."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires avec E", "A puis E en boucle", "Reste près de ta tour"],
          mid: ["Ultime contre les sauts", "Morsures sans pause"],
          late: ["Au centre de l'équipe", "Nuage contre plongeurs"],
          keys: ["Empoisonne avant de mordre", "Z bloque les sauts", "R face à eux"]
        },
        adv: {
          early: ["Last hit au E", "Prudence aux ganks", "Poke au A"],
          mid: ["Bâton séculaire d'abord", "Trades longs gagnés"],
          late: ["Z sur leur engage", "R contre plongeurs"],
          keys: ["Pas de bottes", "Zhonya contre assassins", "R seulement de face"]
        }
      }
    }
  }
};
