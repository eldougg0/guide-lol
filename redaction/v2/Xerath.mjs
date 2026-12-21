export default {
  id: 'Xerath',
  roles: {
    mid: {
      identity: {
        deb: "Xerath est un <b>mage d'artillerie</b> qui tire de <b>très loin</b>. Il charge un long rayon <kbd>A</kbd>, fait tomber une explosion qui ralentit <kbd>Z</kbd>, lance un orbe qui <b>étourdit</b> <kbd>E</kbd>, et son ultime <kbd>R</kbd> le fige sur place pour tirer plusieurs boulets sur toute une zone de la carte.",
        adv: "Mage de [[poke]] à très longue portée : «Rayon arcanique» se charge (maintien), «Œil de la destruction» fait plus au centre, «Orbe d'électrocution» : [[stun]] plus long de loin. «Rite arcanique» : barrage immobile, achève à travers la carte. Sa [[win condition]] : vider la cible avant le combat, puis finir au R."
      },
      spells: {
        P: {
          deb: ["Tes attaques te rendent du mana de temps en temps. Frappe un sbire quand tu manques de mana.", "Oublier tes attaques : frappe pour récupérer du mana."],
          adv: ["«Afflux de mana» : AA rend du mana, recharge réduite par kill.", "Mana vide en ligne : AA sur les sbires."],
          kw: ["Attaque pour le mana", "Frappe les sbires"]
        },
        A: {
          deb: ["Maintiens pour charger : la portée grandit. Relâche pour tirer un long rayon.", "Charger trop longtemps : tu marches lentement, relâche vite."],
          adv: ["«Rayon arcanique» : charge (lent pendant), ligne longue.", "Charge trop longue : relâche à portée suffisante."],
          kw: ["A : maintiens puis relâche", "Rayon long"]
        },
        Z: {
          deb: ["Une explosion tombe sur une zone. Au centre, elle fait plus mal et ralentit plus.", "La viser sur l'ennemi qui bouge : vise devant lui."],
          adv: ["«Œil de la destruction» : centre plus fort, [[slow]]. Prépare A.", "Z sur une cible mobile : vise sa trajectoire."],
          kw: ["Z : explosion au centre", "Vise devant lui"]
        },
        E: {
          deb: ["Un orbe qui étourdit le premier ennemi touché. Plus il voyage, plus l'étourdissement dure.", "Le lancer dans les sbires : vise un angle libre."],
          adv: ["«Orbe d'électrocution» : [[stun]] plus long à distance, anti-assassin.", "E en attaque contre un assassin : garde-le pour sa ruée."],
          kw: ["E : orbe qui étourdit", "Garde-le contre eux"]
        },
        R: {
          deb: ["Tu restes sur place et tu tires plusieurs boulets très loin. Parfait pour finir un ennemi qui fuit.", "Le lancer près des ennemis : tu ne peux pas bouger, reste loin."],
          adv: ["«Rite arcanique» : barrage de 3+ tirs, très longue portée, immobile.", "R près du combat : place-toi loin."],
          kw: ["R : boulets de loin", "Reste loin"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour étourdir, <kbd>Z</kbd> sur lui, <kbd>A</kbd> chargé. S'il s'enfuit blessé : <kbd>R</kbd>.",
        adv: "E → Z → A ; [[poke]] Z → A. R pour finir."
      },
      combos: [
        { n: 'Poke', k: 'Z A', deb: "Explosion, rayon.", adv: "Z → A." },
        { n: 'Combo', k: 'E Z A', deb: "Orbe, explosion, rayon.", adv: "E → Z → A." },
        { n: 'Finir', k: 'R', deb: "Boulets sur le fuyard.", adv: "R à travers la carte." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle de loin avec le rayon."],
          ["Niveaux 4 à 6", "Garde l'orbe contre les sauts."],
          ["Niveau 6", "Boulets sur les ennemis blessés."],
          ["Après 14:00", "Harcèle avant chaque combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] Z → A."],
          ["6 à 14", "R en [[skirmish]] lointain."],
          ["14 à 25", "[[Poke]] avant les [[objectif]]s."],
          ["25+", "R pour finir les combats."]
        ]
      },
      waves: [
        ["Pour pousser", "Rayon le long de la vague."],
        ["Contre un assassin", "Reste près de ta tour, orbe prêt."],
        ["Avant un combat", "Vide la vague puis harcèle."]
      ],
      spikes: {
        strong: "Niveau 6 et deux objets.",
        weak: "Contre les assassins qui sautent.",
        list: [["Niveau 6", "Boulets"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Fizz", "Il esquive et saute. Orbe après son saut."],
          ["Katarina", "Elle te saute dessus. Orbe sur son arrivée."],
          ["Zed", "Il te tue tôt. Orbe à son retour."],
          ["Yasuo", "Son mur bloque tout. Attends sa recharge."],
          ["Kassadin", "Il te rattrape tard. Finis vite."]
        ],
        easy: [
          ["Malzahar", "Il est lent : harcèle."],
          ["Veigar", "Il farme : harcèle de loin."],
          ["Annie", "Courte portée : harcèle."],
          ["Lissandra", "Elle doit avancer : harcèle."],
          ["Viktor", "Il a moins de portée : harcèle."]
        ]
      },
      synergy: [
        ["Amumu", "Il immobilise : rayon et boulets."],
        ["Sejuani", "Elle gèle : combo."],
        ["JarvanIV", "Son arène : boulets."],
        ["Leona", "Elle immobilise : combo."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour les dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide."]
      ],
      teamfight: "Reste très loin. Harcèle avant, orbe sur le plongeur, puis boulets sur ceux qui fuient.",
      mistakes: {
        deb: [
          ["Rayon chargé trop longtemps", "Tu es lent : relâche plus tôt."],
          ["Boulets près des ennemis", "Tu ne bouges pas : place-toi loin."],
          ["Orbe dans les sbires", "Il s'arrête : vise un angle libre."]
        ],
        adv: [
          ["E en attaque", "Plus de défense : garde-le contre la ruée."],
          ["Z sur la cible", "Il bouge : vise devant."],
          ["Mana vide", "Plus de poke : attaque les sbires."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde l'orbe et reste loin d'eux."],
          ["Ils vont se cacher.", "Garde les boulets pour quand ils sortent."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Sablier et orbe sur leur arrivée."],
          ["Ils ont un mur de vent.", "Attends sa recharge avant ton combo."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle au rayon", "Garde l'orbe", "Attaque pour le mana"],
          mid: ["Boulets sur les blessés", "Harcèle avant combat"],
          late: ["Reste très loin", "Boulets sur les fuyards"],
          keys: ["A : maintiens puis relâche", "E : orbe qui étourdit", "R : boulets de loin"]
        },
        adv: {
          early: ["Poke Z puis A", "E défensif", "AA pour le mana"],
          mid: ["R en skirmish", "Luden en premier"],
          late: ["Poke d'objectif", "R pour finir"],
          keys: ["Z au centre", "Stun plus long de loin", "R immobile"]
        }
      }
    },
    support: {
      identity: {
        deb: "Xerath support <b>harcèle</b> le duo adverse de très loin avec son rayon <kbd>A</kbd> et son explosion <kbd>Z</kbd>. Son orbe <kbd>E</kbd> étourdit ceux qui foncent sur ton tireur. Il gagne la ligne avant même qu'elle commence.",
        adv: "Support de [[poke]] : gagne la ligne par l'usure, force les retours. Très vulnérable aux crochets et aux supports d'[[engage]]. Sa [[win condition]] : vider le duo adverse niveau 1 à 3, puis harceler chaque [[objectif]]."
      },
      spells: {
        P: {
          deb: ["Attaque les ennemis pour récupérer du mana. En support, frappe leur tireur.", "Frapper les sbires : tu voles l'or de ton tireur."],
          adv: ["«Afflux de mana» : AA sur champion pour le mana.", "AA sur les sbires : vise le champion."],
          kw: ["Mana sur les champions", "Laisse les sbires"]
        },
        A: {
          deb: ["Rayon chargé qui touche leur duo de loin.", "Le lancer dans la vague : tu pousses pour rien, vise le champion."],
          adv: ["«Rayon arcanique» : [[poke]] à très longue portée.", "A sur la vague : vise le duo."],
          kw: ["A : rayon sur leur duo", "Pas sur la vague"]
        },
        Z: {
          deb: ["Explosion sur leur duo : vise le centre sur celui qui farme.", "Viser un ennemi qui bouge : attends qu'il prenne un sbire."],
          adv: ["«Œil de la destruction» : [[poke]] et [[slow]] au centre.", "Z au hasard : vise quand il farme."],
          kw: ["Z : centre sur le farmeur", "Quand il farme"]
        },
        E: {
          deb: ["Orbe qui étourdit celui qui fonce sur ton tireur.", "Le gaspiller en harcèlement : garde-le contre leur engage."],
          adv: ["«Orbe d'électrocution» : [[peel]] contre l'[[engage]].", "E en [[poke]] : garde-le."],
          kw: ["E : étourdit le plongeur", "Garde-le pour eux"]
        },
        R: {
          deb: ["Boulets de loin pour finir ou aider une autre ligne.", "Le lancer quand on te vise : place-toi d'abord en sécurité."],
          adv: ["«Rite arcanique» : aide aux lignes, finit les fuyards.", "R exposé : derrière ta ligne."],
          kw: ["R : aide de loin", "En sécurité"]
        }
      },
      links: {
        deb: "Harcèle avec <kbd>Z</kbd> puis <kbd>A</kbd>. Quand ils foncent : <kbd>E</kbd>. Pour finir : <kbd>R</kbd>.",
        adv: "Z → A ; E anti-[[engage]] ; R de finition."
      },
      combos: [
        { n: 'Poke', k: 'Z A', deb: "Explosion, rayon.", adv: "Z → A." },
        { n: 'Riposte', k: 'E Z', deb: "Orbe, explosion.", adv: "E → Z → A." },
        { n: 'Aide', k: 'R', deb: "Boulets sur une autre ligne.", adv: "R mid ou top." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur sans arrêt."],
          ["Niveaux 4 à 6", "Garde l'orbe contre leur support."],
          ["Niveau 6", "Boulets pour aider les autres lignes."],
          ["Après 14:00", "Harcèle avant chaque dragon."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] maximal."],
          ["6 à 14", "R sur les autres lignes."],
          ["14 à 25", "[[Poke]] d'[[objectif]]."],
          ["25+", "R pour finir."]
        ]
      },
      waves: [
        ["Pour harceler", "Vise leur duo, pas la vague."],
        ["Contre un support d'engage", "Derrière tes sbires."],
        ["Avant un dragon", "Harcèle depuis la rivière."]
      ],
      spikes: {
        strong: "Niveaux 1 à 3 et niveau 6.",
        weak: "Contre les crochets.",
        list: [["Niveau 6", "Boulets"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin te tue. Derrière tes sbires."],
          ["Pyke", "Il t'attire. Derrière tes sbires."],
          ["Nautilus", "Son crochet te tue. Orbe à son arrivée."],
          ["Leona", "Elle t'engage. Orbe quand elle fonce."],
          ["Rakan", "Il entre vite. Orbe sur son saut."]
        ],
        easy: [
          ["Soraka", "Elle doit avancer : harcèle."],
          ["Sona", "Elle est fragile : harcèle."],
          ["Yuumi", "Son tireur est seul : harcèle."],
          ["Taric", "Il doit se coller : harcèle."],
          ["Milio", "Peu de portée : harcèle."]
        ]
      },
      synergy: [
        ["Ezreal", "Vos deux poke."],
        ["Varus", "Sa racine : combo."],
        ["Ashe", "Sa flèche : combo."],
        ["Caitlyn", "Vos deux portées."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Contre une équipe qui soigne", [3165], "Morellonomicon."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."]
      ],
      teamfight: "Reste très loin derrière ton tireur. Harcèle, orbe sur le plongeur, boulets sur ceux qui fuient.",
      mistakes: {
        deb: [
          ["Rayon sur la vague", "Ton tireur perd la ligne : vise le champion."],
          ["Avancer devant les sbires", "Crochet assuré : reste derrière eux."],
          ["Orbe gaspillé", "Plus de défense : garde-le contre l'engage."]
        ],
        adv: [
          ["AA sur les sbires", "Or volé : vise le champion."],
          ["R exposé", "Tu meurs figé : place-toi en sécurité."],
          ["Z au hasard", "Peu de dégâts : vise quand il farme."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te crocheter.", "Reste derrière tes sbires et garde l'orbe."],
          ["Ils vont foncer sur ton tireur.", "Lance l'orbe sur celui qui fonce : il s'arrête net."]
        ],
        adv: [
          ["Ils ont un crochet.", "Derrière tes sbires : il ne passe pas."],
          ["Ils ont du [[dive]].", "Sablier et orbe à leur arrivée."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle leur tireur", "Derrière tes sbires", "Garde l'orbe"],
          mid: ["Boulets pour aider", "Harcèle avant le dragon"],
          late: ["Reste très loin", "Orbe sur le plongeur"],
          keys: ["A : rayon sur leur duo", "E : étourdit le plongeur", "R : aide de loin"]
        },
        adv: {
          early: ["Poke maximal", "E de peel", "AA sur champion"],
          mid: ["R sur les lignes", "Luden en premier"],
          late: ["Poke d'objectif", "R pour finir"],
          keys: ["Derrière les sbires", "Poke niveau 1", "Stun anti-engage"]
        }
      }
    }
  }
};
