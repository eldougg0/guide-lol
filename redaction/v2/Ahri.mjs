export default {
  id: 'Ahri',
  roles: {
    mid: {
      identity: {
        deb: "Ahri est une mage très <b>mobile</b> : son ultime <kbd>R</kbd> lui donne trois petits sauts. Son sort clé est le <b>charme</b> <kbd>E</kbd> : l'ennemi touché marche vers toi sans pouvoir rien faire. Si le charme touche, tu enchaînes tous tes sorts et l'ennemi meurt souvent.",
        adv: "Mage-assassin de [[pick]] : «Charme» est un [[CC]] en [[skillshot]] qui interrompt les dashes, et «Assaut spirituel» offre trois repositionnements rechargés par les [[kill]]. Sa [[win condition]] : charmer une cible hors position, la tuer, puis utiliser les réactivations de R pour enchaîner ou s'échapper. Elle est forte en [[roam]] et en [[skirmish]], plus faible face au [[poke]] longue portée."
      },
      spells: {
        P: {
          deb: ["Après avoir tué 9 sbires ou monstres, tu récupères un peu de vie. Tuer un champion te soigne encore plus. Pense à finir les sbires pour rester en forme en ligne.", "Croire que ce soin te sauve en plein combat : il est petit, il aide surtout à rester longtemps en ligne."],
          adv: ["«Vol essentiel» : [[sustain]] sur les [[last hit]] et soin plus fort sur [[élimination|kill]]. Combiné au A qui touche toute la vague, il remplace les retours à la base en début de partie.", "Le soin sur champion compte pour les assistances : ne prends pas de risques pour voler un kill, l'assistance suffit à le déclencher."],
          kw: ["Finis les sbires : soin", "Sustain sur last hit"]
        },
        A: {
          deb: ["Tu lances un orbe en ligne droite, puis il <b>revient vers toi</b>. Au retour, il fait des dégâts qui ignorent la résistance. Place-toi pour qu'il touche l'ennemi à l'aller <b>et</b> au retour.", "Lancer l'orbe puis courir de côté : il revient vers toi et passe à côté de l'ennemi. Recule en ligne droite pour qu'il retouche."],
          adv: ["«Orbe d'illusion» : dégâts magiques à l'aller, bruts au retour. Recule dans l'axe pour doubler l'impact ; c'est aussi ton outil de [[waveclear]] sur la vague entière.", "Spammer A sur la vague tôt : la mana manque ensuite pour E + A sur l'adversaire. Deux A par vague au maximum avant le premier [[back]]."],
          kw: ["Orbe : aller et retour", "Recule dans l'axe du A"]
        },
        Z: {
          deb: ["Trois petites flammes partent toutes seules sur les ennemis proches, et tu cours plus vite un instant. Elles visent d'abord un ennemi que tu as charmé.", "Le lancer loin des ennemis : les flammes ne trouvent personne. Il faut être assez près."],
          adv: ["«Lucioles» : trois tirs automatiques qui priorisent la cible charmée, plus un bonus de [[MS]]. Lance-le après E pour garantir que les trois tirs touchent la même cible.", "Le lancer avant E : les lucioles se répartissent sur les sbires. Ordre correct : E, puis Z."],
          kw: ["Z après le charme", "Lucioles sur cible charmée"]
        },
        E: {
          deb: ["Tu envoies un baiser en ligne droite. Le premier ennemi touché est <b>charmé</b> : il marche vers toi et ne peut rien faire. C'est le moment de lancer tous tes sorts.", "Le lancer à travers tes sbires : le baiser s'arrête sur le premier sbire touché. Vise par un côté libre."],
          adv: ["«Charme» : [[CC]] en [[skillshot]] qui interrompt les dashes. Garde-le pour couper un engage ({c:Zed}, {c:Yasuo}) ou pour lancer le [[burst]] : c'est lui qui décide de chaque [[trade]].", "Le gâcher en [[poke]] : sans E, tu n'as plus aucun moyen de te défendre ni de garantir un kill. Lance-le seulement quand l'adversaire n'a plus de quoi l'esquiver."],
          kw: ["E touche : tout lancer", "Charme coupe les dashes"]
        },
        R: {
          deb: ["Tu fais un petit saut et tu tires sur les ennemis proches. Tu peux sauter <b>3 fois</b>, puis le sort recharge. Si tu participes à l'élimination d'un ennemi, tu gagnes un saut de plus.", "Utiliser les trois sauts pour attaquer : tu n'en as plus pour partir. Garde-en toujours un pour t'enfuir."],
          adv: ["«Assaut spirituel» : trois dashes avec tirs automatiques, réactivations gagnées sur [[élimination|kill]]. Utilise le premier pour placer E, le deuxième pour suivre, le troisième pour sortir ; en [[roam]], il garantit un charme sur une cible qui se croyait hors de portée.", "R avant E sur une cible qui a un dash : elle esquive, et tu as dépensé ton outil de mobilité sans rien gagner. R pour lancer E de près, pas pour les dégâts."],
          kw: ["Garde un saut pour fuir", "R pour placer le charme"]
        }
      },
      links: {
        deb: "Tout part du charme <kbd>E</kbd>. Quand il touche, l'ennemi vient vers toi : ton orbe <kbd>A</kbd> le touche à l'aller et au retour, et tes flammes <kbd>Z</kbd> le visent en premier. Le saut <kbd>R</kbd> te sert à te rapprocher pour charmer, ou à partir.",
        adv: "E conditionne tout : Z priorise la cible charmée, A traverse la cible qui avance vers toi et revient à travers elle. R réduit la distance pour lancer E sans [[skillshot]] lointain, puis recharge sur [[élimination|kill]] pour enchaîner le combat suivant."
      },
      combos: [
        { n: 'Pick au charme', k: 'E A Z', deb: "Charme <kbd>E</kbd>, puis orbe <kbd>A</kbd>, puis flammes <kbd>Z</kbd>.", adv: "E, A pendant qu'elle marche vers toi (aller + retour), Z : les trois lucioles finissent la cible." },
        { n: 'Saut puis charme', k: 'R E A Z R', deb: "Saut <kbd>R</kbd> pour te rapprocher, charme <kbd>E</kbd> de près, orbe <kbd>A</kbd>, flammes <kbd>Z</kbd>, puis un dernier saut <kbd>R</kbd> pour partir.", adv: "R1 pour réduire la distance, E à bout portant, A + Z, R2 pour suivre ou sortir : la cible n'a pas le temps de réagir au [[skillshot]]." },
        { n: 'All-in avec Flash', k: 'E FL A Z', deb: "Charme <kbd>E</kbd>, puis Saut éclair juste après pour te rapprocher, orbe et flammes.", adv: "E-Flash : le Flash pendant l'animation décale le départ du baiser, l'adversaire ne peut pas lire la trajectoire." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte avec l'orbe <kbd>A</kbd> qui touche toute la vague. Garde toujours assez de mana pour <kbd>E</kbd> et <kbd>A</kbd>."],
          ["Niveau 6", "Avec tes trois sauts, va aider le haut ou le bas : charme un ennemi qui ne te voit pas venir."],
          ["Après 14:00", "Cherche les ennemis seuls dans la jungle avec ton équipe. Un charme = un ennemi en moins pour le combat."],
          ["Fin de partie", "Reste derrière tes alliés. Garde le charme pour l'ennemi qui saute sur ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[Waveclear]] avec A, [[trade]] E-A seulement quand son sort de fuite est utilisé. Prends la [[prio]] pour accompagner le jungler au crabe."],
          ["6 à 14", "R = [[roam]] : [[push]] la vague puis descends bot ou monte top. Électrocution + E-A-Z tue un ADC à mi-vie."],
          ["14 à 25", "[[Pick]] avant les objectifs : un charme sur la balise ennemie avant Dragon ou Baron vaut un 5 contre 4."],
          ["25+", "Joue au bord du combat : charme le premier plongeur ou la cible exposée, et garde les réactivations de R pour survivre."]
        ]
      },
      waves: [
        ["Contre un assassin au corps à corps", "Garde la vague au milieu ou près de ta tour : ton E coupe son dash, et il doit venir dans ton A."],
        ["Avant un [[roam]]", "Un A sur la vague entière puis un second au retour : vague [[crash]], tu pars sans perdre de sbires."],
        ["Contre un mage longue portée", "[[Farm]] avec A, garde les PV, et cherche la fenêtre où il a lancé son sort principal pour E."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet : un charme tue une cible fragile, et les trois sauts rendent les [[roam]] faciles.",
        weak: "Avant 6 contre les mages qui [[poke]] de loin, et quand E est en recharge : elle n'a plus aucun contrôle.",
        list: [["Niveau 3", "E-A-Z : premier trade"], ["Niveau 6", "Trois sauts : roam"], ["Premier objet", "Burst qui tue à mi-vie", 3118], ["Deux objets", "Charme = kill sur les fragiles", 4646]]
      },
      matchups: {
        hard: [
          ["Kassadin", "Sa résistance magique et ses sauts courts réduisent ton [[burst]]. Prends l'avance avant son 6 et [[roam]] dès qu'il ne peut pas suivre."],
          ["Veigar", "Sa cage bloque tes sauts : n'entre jamais avec R quand elle est prête. Joue le [[poke]] avec A au bord de sa portée."],
          ["Galio", "Il résiste aux dégâts magiques et son ultime suit tes [[roam]]. Joue la [[prio]] de ligne plutôt que les kills."],
          ["Malzahar", "Son passif annule ton premier charme, et son ultime te bloque. Casse son bouclier avec A avant de lancer E."],
          ["Xerath", "Il [[poke]] de trop loin pour ton charme. Attends son [[skillshot]] lent, puis R et E de près."]
        ],
        easy: [
          ["Yasuo", "Ton charme arrête son dash et son mur ne bloque pas le charme lancé avant. E quand il dash sur un sbire."],
          ["Zed", "Charme-le au moment où il revient sur son ombre : il n'a plus d'échappatoire."],
          ["Katarina", "Ton charme interrompt son ultime et ses sauts sur les dagues. Garde E pour le moment où elle entre dans le combat."],
          ["Akali", "Sa fumée la cache, mais ton Z la trouve dès qu'elle t'attaque. Charme-la à sa sortie."],
          ["Lux", "Elle est lente et immobile : R pour fermer la distance, E, et elle meurt avant de lancer son ultime."]
        ]
      },
      synergy: [
        ["Nautilus", "Son crochet immobilise : ton charme touche sans [[skillshot]] lointain, kill garanti."],
        ["JarvanIV", "Son ultime enferme la cible : tes trois sauts te laissent tirer dans l'arène."],
        ["Leona", "Elle engage sur l'ADC ennemi : R pour la rejoindre et terminer avec E-A-Z."],
        ["Nocturne", "Il éteint la vision : tu charmes une cible qui ne te voit pas venir."]
      ],
      builds: [
        ["Contre un assassin qui te plonge", [3157], "Sablier de Zhonya après ton combo : tu deviens intouchable pendant que ton charme a fait le travail."],
        ["Contre des ennemis qui achètent de la RM", [3135], "Bâton du vide : ton orbe au retour fait déjà des dégâts bruts, le reste du combo retrouve sa valeur."],
        ["Ton équipe manque de vitesse pour engager", [4646], "Onde orageuse : la [[MS]] après ton combo te laisse enchaîner un deuxième charme."],
        ["Tu es en avance et ils sont fragiles", [3089], "Coiffe de Rabadon : chaque charme devient un kill direct sur la [[backline]]."]
      ],
      teamfight: "Reste au bord du combat, cachée par le [[brouillard de guerre]] ou un mur. Garde E pour le premier ennemi qui plonge sur ton carry, ou pour la cible isolée qui s'avance. Après le charme, A + Z puis R pour suivre la prochaine cible, et garde un saut pour sortir.",
      mistakes: {
        deb: [
          ["Lancer le charme à travers les sbires", "Le baiser s'arrête sur le premier sbire. Vise par un côté libre de la vague."],
          ["Utiliser les trois sauts pour attaquer", "Garde toujours un saut de côté pour partir après ton combo."],
          ["Vider la mana sur les sbires", "Sans mana pour <kbd>E</kbd>, tu ne peux plus te défendre. Ton orbe <kbd>A</kbd> suffit pour la vague."]
        ],
        adv: [
          ["Z avant E", "Les lucioles se perdent sur les sbires : lance Z après le charme pour concentrer les trois tirs."],
          ["E en [[poke]]", "Un E raté laisse 12 s sans contrôle : l'adversaire [[all-in]] en toute sécurité. Lance-le sur une cible sans dash."],
          ["R pour les dégâts", "R sert à placer E et à repartir. Dépenser les trois sauts en [[burst]] laisse Ahri sans sortie."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont se cacher derrière leurs sbires pour bloquer ton charme.", "Attends qu'ils sortent pour récolter un sbire, puis charme-les."],
          ["Ils vont attendre que tu utilises tes sauts pour te sauter dessus.", "Ne gaspille pas <kbd>R</kbd> : tant que tu as tes sauts, ils hésitent."]
        ],
        adv: [
          ["Ils [[poke]] de loin pour te priver de [[roam]] après 6.", "Achète Anneau de Doran et [[farm]] avec A ; [[roam]] après un [[back]] plutôt qu'avec la moitié des PV."],
          ["Ils jouent groupés avec du [[peel]] pour neutraliser le [[pick]].", "Charme le [[frontline]] qui s'avance et fais [[peel]] pour ton carry : ton E est aussi un outil défensif."]
        ]
      },
      compact: {
        deb: {
          early: ["Orbe sur toute la vague", "Garde mana pour E", "Charme par un côté libre"],
          mid: ["Saute aider les lignes", "Charme l'ennemi seul"],
          late: ["Charme celui qui plonge", "Un saut pour fuir"],
          keys: ["Charme puis tout lancer", "Recule dans l'axe du A", "Toujours un saut en réserve"]
        },
        adv: {
          early: ["Waveclear A, trade E-A", "E sans dash adverse", "Prio pour le crabe"],
          mid: ["Push puis roam avec R", "Pick avant Dragon"],
          late: ["Charme le plongeur", "R1 entrée, R3 sortie"],
          keys: ["E puis Z, jamais l'inverse", "R pour placer le charme", "Zhonya contre les assassins"]
        }
      }
    }
  }
};
