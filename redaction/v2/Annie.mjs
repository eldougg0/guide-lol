export default {
  id: 'Annie',
  roles: {
    mid: {
      identity: {
        deb: "Annie est une petite fille qui joue avec le feu et son ours Tibbers. Tous les <b>4 sorts</b>, son sort suivant <b>étourdit</b>. Le grand moment : quand ton étourdissement est prêt, tu invoques Tibbers <kbd>R</kbd> sur un groupe d'ennemis, ils sont tous étourdis.",
        adv: "Mage de [[burst]] à [[CC]] garanti : «Pyromanie» rend le 5e sort étourdissant, et «Invocation : Tibbers» est un [[stun]] de zone instantané quand le passif est chargé. Sa [[win condition]] : Flash-R chargé sur 3+ cibles en [[teamfight]]. Elle est simple mais punie par la portée courte."
      },
      spells: {
        P: {
          deb: ["Un compteur sous ta barre de vie compte tes sorts. Au 4e sort, il s'allume : ton prochain sort offensif étourdit. Tu commences la partie et tu reviens à la vie avec le compteur plein.", "Lancer ton étourdissement sur un sbire par erreur : regarde le compteur avant de lancer <kbd>A</kbd>."],
          adv: ["«Pyromanie» : [[stun]] tous les 4 sorts. Charge-le avec E (bouclier) et Z sur la vague sans gaspiller : arrive à 3 charges, puis E pour passer à 4 juste avant le combat.", "Montrer le [[stun]] prêt en ligne : l'adversaire recule. Garde-le à 3 charges et finis avec E au dernier moment."],
          kw: ["Compteur plein : étourdit", "Charge avec E au dernier moment"]
        },
        A: {
          deb: ["Tu lances une boule de feu sur une cible. Si elle tue un sbire, la mana t'est rendue : utilise-la pour finir les sbires.", "Lancer <kbd>A</kbd> sur l'ennemi sans étourdissement prêt : il riposte."],
          adv: ["«Désintégration» : ciblé, mana remboursée sur [[last hit]]. Ton outil de [[farm]] gratuit et le sort qui délivre le [[stun]] ciblé sans [[skillshot]].", "A pour [[poke]] au niveau 1 : tu manques des [[last hit]] et la mana."],
          kw: ["A pour finir les sbires", "Stun ciblé avec A"]
        },
        Z: {
          deb: ["Tu lances un cône de flammes devant toi. Il touche tous les ennemis devant toi.", "Le lancer de trop loin : le cône est court."],
          adv: ["«Incinération» : cône de zone. Avec le passif chargé, il étourdit plusieurs cibles : idéal sur un groupe serré.", "Le gaspiller sur la vague quand le passif est à 3 : le [[stun]] part sur des sbires."],
          kw: ["Cône devant toi", "Stun de zone avec Z"]
        },
        E: {
          deb: ["Tu poses un bouclier sur toi ou un allié : il court plus vite et les ennemis qui le frappent prennent des dégâts. Il compte aussi pour ton compteur.", "L'oublier : il recharge ton étourdissement sans te mettre en danger."],
          adv: ["«Bouclier en fusion» : bouclier, [[MS]] et dégâts de riposte. Il charge le passif sans révéler ton intention. Lance-le sur ton jungler pendant un [[gank]].", "Le garder pour la défense uniquement : c'est aussi ton outil de charge du [[stun]]."],
          kw: ["E : bouclier + compteur", "E sur un allié qui engage"]
        },
        R: {
          deb: ["Tu invoques Tibbers, un gros ours, sur une zone. Avec l'étourdissement prêt, <b>tous les ennemis touchés sont étourdis</b>. Ensuite, Tibbers les attaque.", "L'invoquer sans étourdissement : les ennemis s'échappent."],
          adv: ["«Invocation : Tibbers» : zone de dégâts, [[stun]] de zone si chargé, puis un familier qui frappe et brûle. Flash-R depuis le [[brouillard de guerre]] sur la [[backline]].", "R sur un tank seul : tu dépenses ton engage pour une cible sans valeur."],
          kw: ["Tibbers avec compteur plein", "Flash-R sur le groupe"]
        }
      },
      links: {
        deb: "Tout dépend du compteur : 4 sorts = le 5e étourdit. Charge-le avec ton bouclier <kbd>E</kbd> et ta boule <kbd>A</kbd> sur les sbires. Ensuite, <kbd>R</kbd> pour étourdir un groupe, puis <kbd>Z</kbd> et <kbd>A</kbd> pour les dégâts.",
        adv: "La rotation : A sur les sbires (mana remboursée) + E pour arriver à 3 ou 4 charges. R ouvre le combat avec un [[stun]] de zone, Z + A suivent pendant le [[stun]]. Tibbers continue de brûler la [[frontline]]."
      },
      combos: [
        { n: 'Tibbers surprise', k: 'FL R Z A', deb: "Saut éclair près des ennemis, Tibbers <kbd>R</kbd> avec le compteur plein, flammes <kbd>Z</kbd>, boule <kbd>A</kbd>.", adv: "Flash-R chargé sur le groupe, Z + A pendant le [[stun]]." },
        { n: 'Échange en ligne', k: 'A Z', deb: "Avec le compteur plein : boule <kbd>A</kbd> pour étourdir, puis flammes <kbd>Z</kbd>.", adv: "A ([[stun]] ciblé), Z : le [[trade]] standard." },
        { n: 'Charge discrète', k: 'E A', deb: "Bouclier <kbd>E</kbd> pour passer à 4 sorts, puis boule <kbd>A</kbd> qui étourdit.", adv: "E pour charger au dernier moment, A immédiatement." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Finis les sbires avec <kbd>A</kbd> (la mana revient). Garde le compteur à 3."],
          ["Niveau 6", "Tibbers avec le compteur plein : l'ennemi en ligne meurt souvent."],
          ["Après 14:00", "Cache-toi avec Tibbers prêt autour des objectifs."],
          ["Fin de partie", "Saut éclair et Tibbers sur le groupe ennemi."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] avec A, charge le passif à 3."],
          ["6 à 14", "[[All-in]] avec R chargé, puis [[roam]] bot."],
          ["14 à 25", "Flash-R depuis le [[brouillard de guerre]] sur les objectifs."],
          ["25+", "Flash-R sur la [[backline]] groupée."]
        ]
      },
      waves: [
        ["Contre un mage à portée", "[[Farm]] avec A et garde ta vie."],
        ["Après un kill", "[[Crash]] avec Z et [[roam]]."],
        ["Avant un objectif", "Pousse avec Z, garde le passif à 3."]
      ],
      spikes: {
        strong: "Niveau 6 : R chargé tue un adversaire. Premier objet : burst énorme.",
        weak: "Portée courte : elle subit les [[poke]] longue portée.",
        list: [["Niveau 6", "R chargé : kill"], ["Premier objet", "Burst plus fort", 6655], ["Deux objets", "One-shot", 4645], ["Trois objets", "R gagne les TF", 3089]]
      },
      matchups: {
        hard: [
          ["Xerath", "Sa portée te tue avant que tu arrives. [[Farm]] avec A, attends le Flash-R."],
          ["Syndra", "Elle te [[poke]] et te [[burst]] plus loin. Reste derrière les sbires."],
          ["Kassadin", "Il résiste à la magie. Joue la [[prio]] avant son 6."],
          ["Malzahar", "Son passif bloque ton premier [[stun]]. Casse-le avec A d'abord."],
          ["Viktor", "Sa portée est plus grande. Attends son rayon."]
        ],
        easy: [
          ["Yasuo", "Ton A est ciblé : son mur ne le bloque pas. [[Stun]] quand il dash."],
          ["Zed", "Garde le [[stun]] pour son retour d'ombre."],
          ["Katarina", "Ton [[stun]] coupe son ultime."],
          ["Akali", "Tibbers l'étourdit dans sa fumée."],
          ["Fizz", "Garde le [[stun]] pour après son saut."]
        ]
      },
      synergy: [
        ["Malphite", "Son R projette le groupe : ton Flash-R chargé tombe pendant qu'ils sont en l'air, personne ne s'échappe."],
        ["Orianna", "Son R aspire les ennemis au même point : Tibbers les étourdit tous juste après."],
        ["JarvanIV", "Son ultime enferme le groupe dans une arène : ton Tibbers dedans n'a aucune cible qui fuit."],
        ["Amumu", "Son R immobilise, ton Tibbers étourdit juste après : deux contrôles de zone à la suite."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : après ton Flash-R au milieu d'eux, tu deviens intouchable pendant que Tibbers brûle le groupe."],
        ["Contre de la RM", [3135], "Bâton du vide : tout ton kit est magique, sans pénétration ton [[stun]] ne tue plus personne."],
        ["Contre des carrys fragiles", [4645], "Flamme-ombre : ton combo A-Z part en une seconde, la pénétration le rend mortel sur la [[backline]]."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : un R chargé suivi de Z + A tue deux cibles d'un coup."]
      ],
      teamfight: "Garde le passif chargé, cache-toi dans le [[brouillard de guerre]], Flash-R sur la [[backline]] groupée, puis Z + A.",
      mistakes: {
        deb: [
          ["Étourdissement gâché sur un sbire", "Regarde le compteur avant."],
          ["Tibbers sans étourdissement", "Attends le compteur plein."],
          ["Trop proche sans raison", "Ta portée est courte : reste derrière les sbires."]
        ],
        adv: [
          ["[[Stun]] montré trop tôt", "Garde 3 charges et finis avec E."],
          ["R sur un tank seul", "R sur le groupe."],
          ["A en [[poke]] niveau 1", "Garde A pour le [[farm]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont reculer quand ton compteur est plein.", "Garde-le à 3 et charge au dernier moment."],
          ["Ils vont te taper de loin.", "Reste derrière tes sbires."]
        ],
        adv: [
          ["Ils jouent dispersés.", "Cherche le [[pick]] avec A."],
          ["Ils [[poke]].", "Anneau de Doran et patience."]
        ]
      },
      compact: {
        deb: {
          early: ["A pour les sbires", "Compteur à 3", "Derrière tes sbires"],
          mid: ["Tibbers compteur plein", "Cache-toi avant l'objectif"],
          late: ["Saut éclair puis Tibbers", "Z et A ensuite"],
          keys: ["5e sort étourdit", "Tibbers sur le groupe", "E charge le compteur"]
        },
        adv: {
          early: ["Passif à 3", "A remboursé", "Pas de poke niveau 1"],
          mid: ["All-in R chargé", "Roam bot"],
          late: ["Flash-R backline", "Zhonya après R"],
          keys: ["E au dernier moment", "R depuis le brouillard", "Malzahar : casse le bouclier"]
        }
      }
    }
  }
};
