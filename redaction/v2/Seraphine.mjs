export default {
  id: 'Seraphine',
  roles: {
    adc: {
      identity: {
        deb: "Séraphine en bas est une <b>mage de portée</b> qui joue à la place d'un tireur. Elle nettoie les vagues avec <kbd>A</kbd>, ralentit puis immobilise avec <kbd>E</kbd>, protège son équipe avec <kbd>Z</kbd> et <b>charme</b> toute une ligne d'ennemis avec son ultime <kbd>R</kbd>. Tous les trois sorts, le suivant est lancé <b>deux fois</b>.",
        adv: "Mage [[scaling]] en bot : «Présence sur scène» double un sort sur trois, et l'auto renforcée près des alliés fait du [[poke]] gratuit. «Note aiguë» fait du [[waveclear]] et plus de dégâts sur les cibles blessées. «Battement» [[slow]], puis [[root]] si la cible est déjà ralentie. «Bis» charme et s'allonge à chaque champion touché. Sa [[win condition]] : pousser, jouer de loin et doubler un R ou un E en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tous les trois sorts, le suivant part deux fois. Une note s'affiche sous ta barre de vie : quand elle brille, ton prochain sort est doublé.", "Doubler un sort au hasard : garde la note brillante pour E ou A sur un champion."],
          adv: ["«Présence sur scène» : écho tous les 3 sorts, notes près des alliés qui renforcent l'auto (portée + dégâts magiques).", "Gaspiller l'écho sur la vague : place-le sur un E double pour [[root]]."],
          kw: ["Un sort sur trois doublé", "Garde l'écho pour E"]
        },
        A: {
          deb: ["Tu lances une note qui explose dans une zone. Elle fait plus de dégâts aux ennemis blessés.", "La lancer sur un ennemi plein : vise-le quand il est déjà touché."],
          adv: ["«Note aiguë» : zone à délai, dégâts selon les PV manquants. Ton [[waveclear]] et ton finisseur.", "A sur sa vague seule pendant un combat : vise les champions."],
          kw: ["A : explosion en zone", "Plus fort sur les blessés"]
        },
        Z: {
          deb: ["Toi et tes alliés proches courez plus vite et recevez un bouclier. Si tu avais déjà un bouclier, tout le monde est aussi soigné.", "La lancer seule : attends d'avoir des alliés près de toi."],
          adv: ["«Son ambiophonique» : [[MS]] + [[shield]] de groupe, soin si déjà protégée (écho = soin garanti).", "Z en début de combat sans danger : garde-la contre leur [[burst]]."],
          kw: ["Z : bouclier et vitesse", "Doublée : soigne l'équipe"]
        },
        E: {
          deb: ["Une onde en ligne qui ralentit. Si l'ennemi était déjà ralenti, il est <b>immobilisé</b>.", "Le lancer de trop près : tire-le de loin, depuis derrière ta vague."],
          adv: ["«Battement» : [[slow]], [[root]] si déjà ralenti, [[stun]] si déjà immobilisé. Doublé = root assuré.", "E simple sur une cible libre : attends l'écho ou un ralentissement allié."],
          kw: ["E : ralentit puis immobilise", "Doublé : immobilisation sûre"]
        },
        R: {
          deb: ["Une longue onde qui <b>charme</b> les ennemis : ils marchent vers toi. Elle va plus loin à chaque champion touché, allié compris.", "La lancer sur un seul ennemi loin : tire-la à travers un allié pour l'allonger."],
          adv: ["«Bis» : [[CC]] de zone, portée prolongée par chaque champion traversé. Passe par ton [[engage]] pour toucher leur [[backline]].", "R en ligne droite sans traverser personne : aligne-le sur ton tank."],
          kw: ["R : charme en ligne", "Plus long via les alliés"]
        }
      },
      links: {
        deb: "Pousse avec <kbd>A</kbd>. Quand la note brille, <kbd>E</kbd> sur un ennemi : il est ralenti puis immobilisé. Puis <kbd>A</kbd> sur lui.",
        adv: "Charge l'écho → E double (root) → A → auto renforcée. En combat, R à travers ton tank → E → A."
      },
      combos: [
        { n: 'Harcèlement', k: 'A AA', deb: "Note, puis attaque.", adv: "A → auto renforcée près d'un allié." },
        { n: 'Immobiliser', k: 'E E A', deb: "Ralentis, immobilise, explose.", adv: "Écho sur E → A." },
        { n: 'Combat', k: 'R E A Z', deb: "Charme, onde, note, bouclier.", adv: "R → E (root sur charmés) → A → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Pousse avec la note, reste derrière ton support."],
          ["Niveaux 4 à 6", "Garde l'écho pour immobiliser leur tireur."],
          ["Niveau 6", "Charme quand ton support engage."],
          ["Après 14:00", "Reste avec l'équipe, charme dans les combats."]
        ],
        adv: [
          ["0 à 6", "[[Push]] et [[poke]] à l'auto renforcée."],
          ["6 à 14", "R doublés avec l'[[engage]] du support, [[drake]]."],
          ["14 à 25", "[[Teamfight]] de loin, Luden + Liandry."],
          ["25+", "R à travers la [[frontline]] alliée."]
        ]
      },
      waves: [
        ["Pour échanger", "Note sur la vague quand leur tireur prend un sbire : elle le touche aussi."],
        ["Contre un tireur agressif", "Pousse vite et garde E pour te défendre."],
        ["Après un retour", "Note pour reprendre la vague avant de jouer."]
      ],
      spikes: {
        strong: "Niveau 6 et à deux objets.",
        weak: "Niveaux 1 à 3 contre un tireur de duel.",
        list: [["Niveau 6", "Charme de zone"], ["Premier objet", "Explosion des notes", 6655], ["Deux objets", "Brûlure sur les tanks", 6653], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Draven", "Ses haches te punissent à chaque note. Reste derrière tes sbires et E quand il avance."],
          ["Lucian", "Il saute sur toi après ses sorts. Garde E doublé pour l'immobiliser à son arrivée."],
          ["Samira", "Elle bloque tes sorts avec son mur de lames. Lance E après son mur, pas avant."],
          ["Kalista", "Elle te rattrape en sautant. Pousse avec A et reste loin de ses lances."],
          ["Caitlyn", "Sa portée dépasse ta note. Laisse-la pousser et joue le combat au niveau 6."]
        ],
        easy: [
          ["KogMaw", "Il est lent et faible tôt : immobilise-le avec un E doublé."],
          ["Jinx", "Elle n'a pas de fuite : E doublé puis A dès qu'elle avance."],
          ["Aphelios", "Il n'a pas de fuite : harcèle-le à la note et immobilise-le."],
          ["Twitch", "Il est fragile : note sur lui dès qu'il se montre."],
          ["Smolder", "Il est faible tôt : pousse-le sous sa tour pour freiner ses cumuls."]
        ]
      },
      synergy: [
        ["Leona", "Son engage ralentit déjà : ton E immobilise directement, enchaîne vite."],
        ["Nautilus", "Son crochet aligne l'ennemi : charme à travers lui."],
        ["Amumu", "Son ultime regroupe : note et E dans le paquet immobilisé."],
        ["Sona", "Vos auras s'ajoutent : poussez ensemble et doublez vos boucliers."]
      ],
      builds: [
        ["Contre des cibles fragiles", [6655], "Écho de Luden : burst de tes notes, pour les tuer en un combo."],
        ["Contre des tanks", [6653, 3135], "Liandry et Bâton du vide : brûlure et pénétration magique."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : bloque leur plongée, puis réponds par E."],
        ["Pour finir le build", [3089], "Coiffe de Rabadon : tes notes deviennent énormes en fin de partie."]
      ],
      teamfight: "Reste derrière ta ligne de front. Charme à travers ton tank pour toucher le plus d'ennemis, puis E doublé pour les immobiliser et note sur le groupe. Garde Z pour leur engage : bouclier, vitesse et soin à ton équipe.",
      mistakes: {
        deb: [
          ["Doubler un sort au hasard", "Regarde la note : garde le double pour E ou R."],
          ["Avancer devant ton support", "Tu es fragile : reste derrière et joue de loin."],
          ["Charme sur un seul ennemi", "Attends qu'ils soient plusieurs en ligne."]
        ],
        adv: [
          ["Écho sur la vague en combat", "Planifie le compteur : l'écho va à E ou Z."],
          ["R sans traverser d'allié", "Aligne-le sur ton [[engage]] pour la portée."],
          ["Liandry contre une équipe fragile", "Luden puis Rabadon : plus de [[burst]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Garde E pour immobiliser celui qui saute."],
          ["Ils vont rester groupés.", "Charme à travers ton tank sur eux tous."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Sablier de Zhonya et Z en réponse."],
          ["Ils ont un mur de lames ou un bouclier anti-sorts.", "Lance E après, pas avant."]
        ]
      },
      compact: {
        deb: {
          early: ["Pousse avec la note", "Reste derrière ton support", "E pour te défendre"],
          mid: ["Charme avec le support", "Garde l'écho"],
          late: ["Charme à travers ton tank", "Bouclier à l'engage"],
          keys: ["A : explosion de note", "E : ralentit puis immobilise", "R : charme toute une ligne"]
        },
        adv: {
          early: ["Push et poke", "Auto renforcée près d'alliés", "Écho pour E"],
          mid: ["R avec l'engage", "Luden puis Liandry"],
          late: ["R via la frontline", "Z contre le burst"],
          keys: ["Écho = root assuré", "R s'allonge par champion", "A finit les blessés"]
        }
      }
    },
    support: {
      identity: {
        deb: "Séraphine support <b>protège</b> son tireur et <b>contrôle</b> les ennemis de loin. Elle donne vitesse et bouclier à ses alliés avec <kbd>Z</kbd>, ralentit puis immobilise avec <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>charme</b> plusieurs ennemis. Tous les trois sorts, un sort part deux fois.",
        adv: "[[Enchanteur]] mage : «Son ambiophonique» est un [[shield]] + soin de groupe très fort une fois doublé. «Battement» donne une chaîne de [[CC]] avec le [[slow]] d'un allié. «Bis» est un [[engage]] ou un [[disengage]] à longue portée. Sa [[win condition]] : garder l'écho pour Z ou E selon le combat et doubler son tireur en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tous les trois sorts, le suivant part deux fois. Près de ton tireur, tes attaques vont plus loin et font plus de dégâts.", "Lancer l'écho sur un A sans cible : garde-le pour un Z doublé qui soigne."],
          adv: ["«Présence sur scène» : écho tous les 3 sorts, notes d'alliés pour l'auto renforcée. L'écho décide ton combat.", "Arriver en combat sans écho prêt : charge-le avec A avant l'escarmouche."],
          kw: ["Écho : sort doublé", "Garde-le pour Z"]
        },
        A: {
          deb: ["Une note qui explose en zone et fait plus de dégâts aux blessés. Sert à harceler leur tireur.", "La lancer sur la vague : tu pousses à la place de ton tireur, vise le champion."],
          adv: ["«Note aiguë» : [[poke]] de zone et charge de l'écho. Touche le tireur derrière ses sbires.", "A sur les sbires en support : vole l'or, vise le champion."],
          kw: ["A : harcèle leur tireur", "Charge ton écho"]
        },
        Z: {
          deb: ["Toi et tes alliés proches gagnez vitesse et bouclier. Si tu avais déjà un bouclier, tout le monde est soigné. Doublé, elle soigne toujours.", "La lancer loin de ton tireur : reste à côté de lui."],
          adv: ["«Son ambiophonique» : [[shield]] + [[MS]] de groupe, soin si déjà protégée. Écho = soin garanti contre leur [[all-in]].", "Z au début de l'échange : garde-la pour la riposte ennemie."],
          kw: ["Z : bouclier et soin", "Reste près de l'équipe"]
        },
        E: {
          deb: ["Une onde qui ralentit. Si l'ennemi était déjà ralenti, il est immobilisé. Les ralentissements de ton tireur comptent aussi.", "Le lancer sur un ennemi libre : attends un ralentissement de ton allié."],
          adv: ["«Battement» : [[slow]] → [[root]] → [[stun]] selon les CC déjà posés. Enchaîne après le CC de ton [[ADC]] ou ton jungler.", "E dans les sbires : vise par un angle libre."],
          kw: ["E : ralentit puis immobilise", "Après le CC allié"]
        },
        R: {
          deb: ["Une longue onde qui charme les ennemis. Elle va plus loin à chaque champion touché. Pour te défendre, tire-la sur ceux qui foncent.", "La garder trop longtemps : charme dès que leur support engage."],
          adv: ["«Bis» : [[CC]] de zone prolongé par chaque champion. Défensif contre une plongée, offensif à travers ton [[frontline]].", "R pour engager seule en bot : attends ton jungler."],
          kw: ["R : charme de zone", "Coupe leur engage"]
        }
      },
      links: {
        deb: "Harcèle avec <kbd>A</kbd>. Quand ils foncent, <kbd>Z</kbd> pour protéger ton tireur et <kbd>E</kbd> pour les immobiliser.",
        adv: "A → A pour charger l'écho → Z double (soin) ou E double (root) selon la menace. R sur leur engage."
      },
      combos: [
        { n: 'Protection', k: 'Z Z', deb: "Bouclier, puis soin.", adv: "Écho sur Z : bouclier + soin garanti." },
        { n: 'Riposte', k: 'E A', deb: "Immobilise, puis note.", adv: "E après le CC allié → A." },
        { n: 'Désengagement', k: 'R E Z', deb: "Charme, onde, bouclier.", adv: "R sur les plongeurs → E → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur avec la note."],
          ["Niveaux 4 à 6", "Garde le bouclier pour leurs attaques."],
          ["Niveau 6", "Charme quand ils foncent sur vous."],
          ["Après 14:00", "Reste avec ton tireur et protège-le."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et charge d'écho, [[vision]] de la rivière."],
          ["6 à 14", "R en défense, [[roam]] mid avec ton jungler."],
          ["14 à 25", "[[Peel]] avec Z doublé, Rédemption."],
          ["25+", "R à travers la [[frontline]] pour l'[[engage]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Note sur leur tireur quand il prend un sbire."],
        ["Si ton tireur pousse", "Pose une balise dans la rivière."],
        ["Contre un support d'engage", "Reste derrière tes sbires, E prêt."]
      ],
      spikes: {
        strong: "Niveau 6 et objets de soin.",
        weak: "Niveaux 1 à 3 face à un engage fort.",
        list: [["Niveau 6", "Charme de zone"], ["Premier objet", "Soins plus forts", 6617], ["Deux objets", "Soins répétés", 6616], ["Trois objets", "Soin à distance", 3107]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin te sort de ton équipe. Reste derrière tes sbires et garde E pour le fixer."],
          ["Nautilus", "Son crochet et son ultime t'atteignent toujours. Garde Z doublé pour ton tireur."],
          ["Pyke", "Il te tire puis t'exécute. Reste derrière les sbires et charme quand il plonge."],
          ["Leona", "Elle engage sur toi. Garde R pour la repousser et Z pour ton tireur."],
          ["Rakan", "Il entre et sort très vite. E à sa réception, pas pendant son saut."]
        ],
        easy: [
          ["Yuumi", "Elle reste sur son tireur : note sur lui à chaque échange."],
          ["Sona", "Elle est fragile et lente : E doublé et note sur elle."],
          ["Soraka", "Elle doit venir te soigner : note sur elle quand elle avance."],
          ["Taric", "Il doit se coller : E et recul avant son étourdissement."],
          ["Milio", "Il a peu de dégâts : harcèle à la note et garde Z pour son tireur."]
        ]
      },
      synergy: [
        ["MissFortune", "Ton charme retient : elle lance son ultime sur le groupe."],
        ["Kaisa", "Elle plonge : ton Z doublé la garde en vie."],
        ["Jinx", "Son filet ralentit : ton E immobilise directement."],
        ["Orianna", "Son ultime groupe : charme qui traverse tout le monde."]
      ],
      builds: [
        ["Contre du poke", [6617], "Régénérateur de pierre de lune : soins répétés en combat long."],
        ["Contre une équipe de dive", [3107], "Rédemption : soin de zone à distance quand ils plongent."],
        ["Contre du CC", [3222], "Bénédiction de Mikael : libère ton tireur d'un étourdissement."],
        ["Pour plus de soins", [6616, 6620], "Bâton des flots et Échos d'Helia : soins et dégâts en continu."]
      ],
      teamfight: "Reste à côté de ton tireur. Garde l'écho pour un Z doublé qui soigne toute l'équipe, ou pour un E qui immobilise un plongeur. Charme sur ceux qui foncent ou à travers ton tank pour engager.",
      mistakes: {
        deb: [
          ["Pousser la vague avec la note", "Vise leur tireur, pas les sbires."],
          ["Bouclier loin de l'équipe", "Reste près de tes alliés pour les toucher."],
          ["Charme trop tard", "Lance-le dès que leur support plonge."]
        ],
        adv: [
          ["Écho gaspillé avant le combat", "Garde un compteur : l'écho va à Z ou E."],
          ["Z en ouverture d'échange", "Garde-la pour la riposte ennemie."],
          ["R d'engage sans suite", "Attends ton jungler ou ton tank."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont attraper ton tireur.", "Bouclier sur lui, puis E sur l'attrapeur."],
          ["Ils vont plonger à plusieurs.", "Charme sur le groupe qui arrive."]
        ],
        adv: [
          ["Ils ont du [[CC]] de zone.", "Mikael et Z doublée pour tenir."],
          ["Ils jouent [[poke]].", "Pierre de lune et soins répétés."]
        ]
      },
      compact: {
        deb: {
          early: ["Note sur leur tireur", "Reste derrière les sbires", "Bouclier pour ton tireur"],
          mid: ["Charme quand ils foncent", "Balise dans la rivière"],
          late: ["Colle ton tireur", "Bouclier qui soigne"],
          keys: ["Z : bouclier et soin", "E : ralentit puis immobilise", "R : charme plusieurs ennemis"]
        },
        adv: {
          early: ["Poke et écho chargé", "Vision de rivière", "E après CC allié"],
          mid: ["R en défense", "Roam avec le jungler"],
          late: ["Peel au Z doublé", "Rédemption sur le dive"],
          keys: ["Écho = soin assuré", "E chaîne les CC", "R coupe leur engage"]
        }
      }
    }
  }
};
