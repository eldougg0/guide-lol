export default {
  id: 'Kalista',
  roles: {
    adc: {
      identity: {
        deb: "Kalista est une tireuse qui <b>saute un peu après chaque attaque</b> : tu cliques une direction pendant l'attaque et elle bondit. Ses attaques plantent des <b>lances</b> dans l'ennemi ; avec <kbd>E</kbd>, elle les arrache d'un coup pour de gros dégâts. Elle est liée à son <b>support</b>, qu'elle peut ramener vers elle avec son ultime.",
        adv: "Tireuse de [[kite]] et de [[trade]] précoces : «Maintien martial» donne un petit bond après chaque attaque, et «Extirpation» transforme les lances accumulées en [[execute]] (la recharge revient si E tue). Très forte tôt avec son support, plus faible en fin de partie. Sa [[win condition]] : gagner la ligne à deux, prendre les [[objectif]] (E sécurise dragon et Baron) et [[snowball]] avant le late."
      },
      spells: {
        P: {
          deb: ["Pendant ton attaque, clique dans une direction : Kalista fait un petit bond de ce côté après le tir. Tu tires et tu bouges en même temps. Tu ne peux pas annuler une attaque en cours.", "Rester immobile en tirant : sans tes bonds, tu prends tous les coups."],
          adv: ["«Maintien martial» : bond après chaque auto ou A selon l'ordre de déplacement. [[Kite]] parfait en arrière comme en avant ; les attaques ne s'annulent pas, donc chaque clic compte.", "Bondir vers l'ennemi par réflexe : choisis la direction à chaque tir."],
          kw: ["Attaque puis bond", "Clique une direction"]
        },
        A: {
          deb: ["Tu lances une lance en ligne. Si elle tue un sbire, elle continue et transfère les lances plantées sur la cible suivante.", "La lancer sans viser : elle s'arrête sur le premier ennemi qu'elle ne tue pas."],
          adv: ["«Perforation» : [[skillshot]] qui traverse les unités qu'il tue et transfère les lances. Tue un sbire bas devant le champion pour le toucher.", "A en plein [[kite]] : elle bloque ton bond tant qu'elle n'est pas partie."],
          kw: ["A : lance en ligne", "Kill : traverse"]
        },
        Z: {
          deb: ["Quand toi et ton support tapez la même cible, elle prend plus de dégâts. Active-le pour envoyer une âme qui patrouille et montre ce qu'il y a devant (dragon, Baron).", "L'oublier : envoie une âme vers le dragon pour surveiller."],
          adv: ["«Sentinelle» : dégâts bonus sur les cibles frappées par vous deux ; actif = vision gratuite en patrouille vers le dragon ou le Baron.", "Taper une autre cible que ton support : tu perds le bonus."],
          kw: ["Même cible : bonus", "Actif : âme qui voit"]
        },
        E: {
          deb: ["Chaque attaque plante une lance. Avec <kbd>E</kbd>, tu les arraches toutes : dégâts et ralentissement. Si ça tue la cible, le sort revient tout de suite. Utilise-le pour finir les sbires, les monstres et l'ennemi qui fuit.", "L'utiliser avec trop peu de lances : attends d'en avoir assez."],
          adv: ["«Extirpation» : dégâts selon le nombre de lances, [[slow]], recharge rendue si E tue. Sert à [[last hit]] deux sbires d'un coup, à sécuriser un [[objectif]] et à [[execute]].", "E trop tôt sur un champion : peu de lances, aucun kill, pas de recharge rendue."],
          kw: ["E : arrache les lances", "Tue : revient"]
        },
        R: {
          deb: ["Tu ramènes ton support à côté de toi, à l'abri. Il peut ensuite choisir de foncer vers un endroit et <b>projeter en l'air</b> les ennemis.", "Le lancer sans prévenir : préviens ton support, c'est lui qui décide où aller."],
          adv: ["«Appel du destin» : rapatrie le pactisant (support) intouchable, puis charge et [[knock-up]]. Sauve ton support ou crée un [[engage]] à longue portée avec un support à [[CC]].", "R sur un support sans [[engage]] : la charge fait peu."],
          kw: ["R : ramène ton support", "Il fonce et projette"]
        }
      },
      links: {
        deb: "Attaque et clique en arrière pour sauter loin de l'ennemi. Quand il a beaucoup de lances, <kbd>E</kbd> pour les arracher. <kbd>A</kbd> à travers un sbire presque mort. Ultime <kbd>R</kbd> pour sauver ton support.",
        adv: "AA + bond (lances) → A (transfert par sbire) → E à l'[[execute]]. Z bonus avec ton support sur la même cible. R pour sauver ou pour l'[[engage]] de ton support."
      },
      combos: [
        { n: 'Échange', k: 'AA AA E', deb: "Attaque, attaque, arrache les lances.", adv: "AA + bonds, puis E quand la cible a assez de lances." },
        { n: 'Transfert', k: 'A E', deb: "Lance à travers un sbire presque mort, puis arrache.", adv: "A tue le sbire, transfère les lances, E." },
        { n: 'Sauvetage', k: 'R', deb: "Ramène ton support près de toi.", adv: "R puis charge du support selon l'ouverture." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Finis les sbires avec <kbd>E</kbd> quand plusieurs sont bas. Échange avec ton support sur la même cible."],
          ["Niveaux 4 à 6", "Saute en arrière en attaquant quand l'ennemi te poursuit."],
          ["Niveau 6", "Ultime : sauve ton support ou laisse-le foncer."],
          ["Après 14:00", "Arrache les lances sur le dragon et le Baron pour les prendre."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] à deux, [[last hit]] au E."],
          ["6 à 14", "[[Objectif]] et [[plaques]] : E pour sécuriser."],
          ["14 à 25", "[[Kite]] avec ton support, [[snowball]]."],
          ["25+", "[[Peel]] par ton support, E sur les fuyards."]
        ]
      },
      waves: [
        ["Pour [[farm]] vite", "Attends que deux ou trois sbires soient bas, puis E : tu les finis tous."],
        ["Après un avantage", "Pousse et prends les [[plaques]] avec ton support."],
        ["Avant le dragon", "Pousse la vague, envoie une âme avec Z vers le dragon."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6 avec ton support, puis après Lame du roi déchu.",
        weak: "Fin de partie contre les tireurs à longue portée.",
        list: [["Niveau 2", "À deux sur la ligne"], ["Premier objet", "Vol de vie, dégâts", 3153], ["Deux objets", "Lances plus rapides", 3124], ["Trois objets", "Plusieurs cibles", 3085]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Elle te tire de plus loin et ses pièges t'arrêtent pendant tes bonds. Reste près des sbires et échange seulement quand son piège est posé ailleurs."],
          ["Draven", "Il tape plus fort que toi au même niveau. Échange seulement avec ton support sur la même cible pour le bonus de Z."],
          ["Ezreal", "Il te harcèle de loin et fuit tes lances. Ne le poursuis pas : [[farm]] au E et attends les [[gank]]."],
          ["Samira", "Elle bloque tes lances avec son vent. Attaque quand son vent est utilisé."],
          ["Jhin", "Sa Z immobilise de loin et coupe ton bond. Reste hors de ses pièges."]
        ],
        easy: [
          ["Jinx", "Elle n'a pas de fuite et tape peu tôt : échangez à deux à chaque sbire qu'elle vient prendre, puis poussez."],
          ["Aphelios", "Il n'a aucun sort de fuite : plante tes lances avec ton support, E dès qu'elles le tuent."],
          ["KogMaw", "Il est faible avant ses objets : pousse-le sous sa tour et prends les [[plaques]]."],
          ["Sivir", "Son bouclier bloque ta lance, pas tes attaques : attaque à deux, garde A pour après son bouclier."],
          ["Twitch", "Il est fragile tôt et doit se montrer pour tirer : échange dès qu'il sort de l'invisibilité."]
        ]
      },
      synergy: [
        ["Thresh", "Son crochet attrape, ton ultime le ramène s'il est en danger."],
        ["Alistar", "Ton ultime le lance au milieu d'eux : il projette tout le monde à l'arrivée."],
        ["Nautilus", "Ton ultime l'envoie sur leur carry : il l'immobilise et tu arraches tes lances."],
        ["Braum", "Son passif et ses [[CC]] tiennent la cible pendant tes attaques."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes lances traversent leur armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Contre une équipe groupée", [3085], "Ouragan de Runaan : tes lances sur plusieurs cibles."],
        ["Pour les combats longs", [3153], "Lame du roi déchu : vol de vie et dégâts sur les cibles pleines."]
      ],
      teamfight: "Reste derrière ton support. Attaque et saute en arrière quand ils avancent. Arrache tes lances sur la cible basse. Ultime pour sauver ton support ou lui permettre de foncer sur leur carry.",
      mistakes: {
        deb: [
          ["Rester immobile en tirant", "Clique une direction pendant chaque attaque : sinon tu ne sautes pas."],
          ["E avec trop peu de lances", "Attends d'en avoir assez pour tuer : la recharge revient seulement si tu tues."],
          ["Ultime sans prévenir ton support", "C'est lui qui choisit où foncer : préviens-le."]
        ],
        adv: [
          ["Attaquer une autre cible que ton support", "Z donne des dégâts bonus sur la cible commune."],
          ["Oublier les âmes de Z", "Envoie-en une vers le dragon ou le Baron : vision gratuite."],
          ["Jouer pour le late", "Tu es faible tard : prends les [[objectif]] tôt."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Reste derrière les sbires et finis-les avec E."],
          ["Ils vont plonger sur toi.", "Saute en arrière en attaquant."]
        ],
        adv: [
          ["Ils ont des [[CC]] durs.", "Tes bonds ne cassent pas un crochet : place-toi derrière tes sbires et garde R pour ton support."],
          ["Ils ont des tireurs à [[scaling]].", "Prends dragons et [[plaques]] tôt : E sécurise chaque [[objectif]] avant qu'ils deviennent forts."]
        ]
      },
      compact: {
        deb: {
          early: ["Finis les sbires au E", "Même cible que ton support", "Saute en attaquant"],
          mid: ["Ultime : sauve ton support", "Arrache sur le dragon"],
          late: ["Reste derrière ton support", "E sur ceux qui fuient"],
          keys: ["Attaque puis bond", "E : arrache les lances", "R : ramène ton support"]
        },
        adv: {
          early: ["Trade à deux", "Last hit au E", "Prends les plaques"],
          mid: ["Roi déchu en premier", "Z : vision du dragon"],
          late: ["Kite avec ton support", "Gagne avant le late"],
          keys: ["A transfère les lances", "E sécurise les objectifs", "R pour l'engage"]
        }
      }
    }
  }
};
