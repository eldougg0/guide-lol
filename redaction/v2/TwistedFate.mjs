export default {
  id: 'TwistedFate',
  roles: {
    mid: {
      identity: {
        deb: "Twisted Fate est un <b>joueur de cartes</b> qui voyage. Il lance trois cartes en éventail <kbd>A</kbd>, choisit une carte <kbd>Z</kbd> : <b>dorée</b> pour étourdir, bleue pour le mana, rouge pour ralentir en zone. Son ultime <kbd>R</kbd> <b>révèle</b> les ennemis et le <b>téléporte</b> n'importe où sur la carte.",
        adv: "Mage de [[roam]] global : «Bonne pioche» donne un [[stun]] ciblé (or), du mana (bleu) ou un [[slow]] de zone (rouge). «Destinée» + Portail permet des [[gank]] partout. «Dé pipé» donne de l'or bonus. Faible en duel contre les assassins. Sa [[win condition]] : pousser vite, puis R sur les lignes pour transformer chaque combat en 2v1."
      },
      spells: {
        P: {
          deb: ["Chaque unité tuée te donne un peu d'or en plus. Tu achètes tes objets plus vite.", "Rater des sbires : chaque dernier coup te rapporte plus qu'aux autres."],
          adv: ["«Dé pipé» : or bonus par kill. Récompense le farm propre.", "Négliger le farm en roam : pousse avant de partir."],
          kw: ["Or bonus par kill", "Ne rate pas de sbire"]
        },
        A: {
          deb: ["Trois cartes en éventail qui traversent. Utile pour pousser la vague ou toucher un ennemi étourdi.", "La lancer sur un ennemi libre de loin : lance-la après la carte dorée."],
          adv: ["«Atouts» : [[waveclear]] et suivi du [[stun]]. Aligne-la sur la vague et le champion.", "A en [[poke]] de loin : vise une cible immobile."],
          kw: ["A : éventail de cartes", "Après l'étourdissement"]
        },
        Z: {
          deb: ["Les cartes défilent : arrête sur la <b>dorée</b> pour étourdir, la <b>bleue</b> pour récupérer du mana, la <b>rouge</b> pour ralentir et pousser.", "Prendre une carte au hasard : attends la couleur voulue."],
          adv: ["«Bonne pioche» : or = [[stun]] ciblé, bleu = mana, rouge = [[slow]] de zone. Lock rapide sur l'or.", "Rouge en [[gank]] : l'or est ton outil de prise."],
          kw: ["Z : choisis ta carte", "Dorée pour étourdir"]
        },
        E: {
          deb: ["Toutes les quatre attaques, la suivante fait plus de dégâts. Tu attaques aussi plus vite.", "Oublier le compteur : place la quatrième attaque sur le champion."],
          adv: ["«Paquet» : 4e auto renforcée + [[AS]].", "Quatrième auto sur un sbire en échange : compte et garde-la."],
          kw: ["E : quatrième coup fort", "Compte tes coups"]
        }
        ,
        R: {
          deb: ["Tu vois tous les ennemis de la carte, puis tu peux te téléporter. Va aider une ligne avec une carte dorée prête.", "Te téléporter sans carte dorée : prépare-la pendant la téléportation."],
          adv: ["«Destinée» : révélation globale + Portail. [[Roam]] sur toutes les lignes.", "Portail sans prévenir : préviens ton équipe avant."],
          kw: ["R : vision et téléport", "Carte dorée prête"]
        }
      },
      links: {
        deb: "Pousse avec <kbd>A</kbd> ou la carte rouge. Ensuite, <kbd>R</kbd> sur une autre ligne, carte dorée <kbd>Z</kbd> sur l'ennemi, puis <kbd>A</kbd>.",
        adv: "A [[waveclear]] → R → Portail → Z or → A → autos."
      },
      combos: [
        { n: 'Prise', k: 'Z A', deb: "Carte dorée, cartes.", adv: "Z or → A sur la cible." },
        { n: 'Roam', k: 'R Z A', deb: "Téléport, dorée, cartes.", adv: "R → Z or pendant le Portail → A." },
        { n: 'Vague', k: 'Z A', deb: "Carte rouge, cartes.", adv: "Z rouge → A sur la vague." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Pousse et farm, carte bleue si peu de mana."],
          ["Niveaux 4 à 6", "Va aider le bas ou le haut à pied."],
          ["Niveau 6", "Téléporte-toi sur les lignes avec la dorée."],
          ["Après 14:00", "Cherche les ennemis isolés avec la vision."]
        ],
        adv: [
          ["0 à 6", "[[Push]] et farm, [[roam]] à pied."],
          ["6 à 14", "R sur les lignes, 2v1."],
          ["14 à 25", "[[Pick]] et [[split push]] menaçant."],
          ["25+", "Or sur le carry, R pour les [[flank]]."]
        ]
      },
      waves: [
        ["Pour pousser", "Carte rouge et éventail sur la vague."],
        ["Contre un assassin", "Garde la dorée pour l'étourdir."],
        ["Avant l'ultime", "Pousse ta vague."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les assassins en ligne.",
        list: [["Niveau 6", "Téléport global"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Fizz", "Il esquive ta carte. Garde la dorée pour après son saut."],
          ["Zed", "Il te tue au niveau 6. Dorée sur lui à son retour."],
          ["Kassadin", "Il résiste à la magie. Roam avant son niveau 16."],
          ["Yasuo", "Son mur bloque tes cartes. Dorée au contact."],
          ["Katarina", "Elle saute sur toi. Dorée quand elle arrive."]
        ],
        easy: [
          ["Anivia", "Elle est lente : roam pendant qu'elle farm."],
          ["Malzahar", "Il farme : roam partout."],
          ["Veigar", "Il est lent : roam et pousse."],
          ["Lux", "Elle est immobile : dorée et éventail."],
          ["Xerath", "Il est immobile : dorée."]
        ]
      },
      synergy: [
        ["Nocturne", "Vos deux ultimes : arrivée sur toute la carte."],
        ["Pantheon", "Il saute aussi : double arrivée."],
        ["Shen", "Vos téléports : 2v1 partout."],
        ["Sejuani", "Elle gèle : dorée et cartes."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden : dégâts des cartes."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre : dégâts magiques."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survie."],
        ["Contre des tanks", [3135, 3089], "Bâton du vide et Rabadon."]
      ],
      teamfight: "Reste derrière. Dorée sur le premier plongeur ou sur leur carry, puis éventail. Utilise R pour contourner et arriver sur leur flanc.",
      mistakes: {
        deb: [
          ["Carte au hasard", "La mauvaise carte gâche le combat : attends la couleur voulue."],
          ["Téléport sans carte dorée", "Tu arrives sans prise : prépare-la pendant le téléport."],
          ["Roam sans pousser", "Tu perds ta vague : pousse d'abord."]
        ],
        adv: [
          ["Rouge en gank", "L'or est ta prise : choisis-le."],
          ["Portail sans prévenir", "Personne ne suit : préviens ton équipe."],
          ["Rester mid toute la partie", "Ta force est le [[roam]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde la dorée et lance-la quand ils arrivent."],
          ["Ils vont te suivre.", "Pousse ta vague, puis téléporte-toi ailleurs."]
        ],
        adv: [
          ["Ils ont des assassins.", "Achète le Sablier et garde la dorée prête."],
          ["Ils ont des [[split push]].", "Utilise R pour revenir défendre la tour."]
        ]
      },
      compact: {
        deb: {
          early: ["Pousse et farm", "Carte bleue pour le mana", "Dorée contre l'assassin"],
          mid: ["Téléport sur les lignes", "Dorée prête"],
          late: ["Cherche les isolés", "Contourne avec le téléport"],
          keys: ["Z : choisis ta carte", "A : éventail de cartes", "R : vision et téléport"]
        },
        adv: {
          early: ["Push et farm", "Roam à pied", "Or sur l'assassin"],
          mid: ["R sur les lignes", "Luden en premier"],
          late: ["Pick et split", "Flank au R"],
          keys: ["Lock rapide sur l'or", "Portail prévenu", "Pousse avant R"]
        }
      }
    },
    top: {
      identity: {
        deb: "Twisted Fate en haut joue de <b>loin</b> et va aider les autres lignes. Il pousse avec ses cartes <kbd>A</kbd>, étourdit le combattant qui fonce avec la carte dorée <kbd>Z</kbd>, et se téléporte sur la carte avec son ultime <kbd>R</kbd>.",
        adv: "Twisted Fate top : choix à risque contre les combattants. Il pousse et [[farm]] de loin, garde l'or pour l'[[all-in]] adverse, et utilise «Destinée» pour aider le bas et les [[drake]]. Sa [[win condition]] : survivre en ligne, puis transformer son R en avantage sur la carte."
      },
      spells: {
        P: {
          deb: ["Chaque sbire tué te donne de l'or en plus. En haut, farme de loin pour profiter de cet or.", "Prendre des risques pour farmer : prends les sbires de loin avec l'éventail."],
          adv: ["«Dé pipé» : or bonus, compense une ligne difficile.", "Échanger PV contre farm : utilise A de loin."],
          kw: ["Or bonus de loin", "Farm prudent"]
        },
        A: {
          deb: ["L'éventail prend les sbires de loin sans t'approcher du combattant.", "Le lancer sur le combattant : garde-le pour la vague."],
          adv: ["«Atouts» : farm à distance contre un combattant. Garde du mana pour Z.", "A en [[poke]] sans mana pour Z : garde-en."],
          kw: ["A : farm de loin", "Garde du mana"]
        },
        Z: {
          deb: ["Garde la carte dorée pour quand le combattant fonce : il est étourdi et tu recules.", "Lancer la dorée pour harceler : garde-la pour te défendre."],
          adv: ["«Bonne pioche» : or défensif contre l'[[engage]], bleu pour le mana.", "Or en [[poke]] : garde-le pour l'[[all-in]]."],
          kw: ["Z : dorée pour te défendre", "Quand il fonce"]
        },
        E: {
          deb: ["Toutes les quatre attaques, un coup plus fort. Sur la vague, aide à pousser.", "Attaquer le combattant au contact : reste loin."],
          adv: ["«Paquet» : renforce le farm et la poussée.", "Échanger au contact : tu perds."],
          kw: ["E : coup fort régulier", "Reste loin"]
        },
        R: {
          deb: ["Depuis le haut, téléporte-toi sur les combats du bas ou du dragon.", "Le garder pour ta ligne : aide le reste de la carte."],
          adv: ["«Destinée» : [[roam]] vers bot et [[drake]], vision globale.", "R sans pousser : vide ta vague d'abord."],
          kw: ["R : aide le bas", "Pousse avant"]
        }
      },
      links: {
        deb: "Farm avec <kbd>A</kbd>. Si le combattant fonce, carte dorée <kbd>Z</kbd> et recule. Pousse, puis <kbd>R</kbd> vers le bas.",
        adv: "A farm → Z or défensif → R [[roam]] bot."
      },
      combos: [
        { n: 'Défense', k: 'Z', deb: "Dorée sur le combattant.", adv: "Z or → recul." },
        { n: 'Push', k: 'Z A', deb: "Rouge, éventail.", adv: "Z rouge → A." },
        { n: 'Aide', k: 'R Z', deb: "Téléport, dorée.", adv: "R → Z or." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farm de loin, garde la dorée."],
          ["Niveaux 4 à 6", "Laisse la vague près de ta tour."],
          ["Niveau 6", "Téléport vers le bas ou le dragon."],
          ["Après 14:00", "Pousse sur le côté et aide les combats."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] à distance, [[freeze]] défensif."],
          ["6 à 14", "R vers bot et [[drake]]."],
          ["14 à 25", "[[Split push]] et R."],
          ["25+", "[[Pick]] et [[flank]]."]
        ]
      },
      waves: [
        ["Contre un combattant", "Laisse la vague près de ta tour."],
        ["Pour pousser", "Carte rouge et éventail."],
        ["Avant l'ultime", "Vide ta vague."]
      ],
      spikes: {
        strong: "Niveau 6.",
        weak: "Niveaux 1 à 6 contre les combattants.",
        list: [["Niveau 6", "Téléport global"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts magiques", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Darius", "Il te tue au contact. Dorée quand il avance."],
          ["Irelia", "Elle saute par les sbires. Laisse la vague à ta tour."],
          ["Renekton", "Il plonge sur toi. Dorée à son arrivée."],
          ["Pantheon", "Il t'étourdit. Farm de loin."],
          ["Riven", "Elle saute sur toi. Dorée après son premier saut."]
        ],
        easy: [
          ["Ornn", "Il est lent : farm et roam."],
          ["Sion", "Il est lent : dorée pendant sa charge."],
          ["Nasus", "Il farme : roam pendant ce temps."],
          ["Yorick", "Il pousse : roam ailleurs."],
          ["Singed", "Il court : dorée sur lui."]
        ]
      },
      synergy: [
        ["JarvanIV", "Il engage : tu arrives au téléport."],
        ["Vi", "Elle verrouille : dorée et cartes."],
        ["Rengar", "Il saute : tu suis."],
        ["Elise", "Son cocon : dorée en suivi."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden : dégâts des cartes."],
        ["Contre des combattants", [3157], "Sablier de Zhonya : survie à leur all-in."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Contre des tanks", [3135, 3089], "Bâton du vide et Rabadon."]
      ],
      teamfight: "Reste derrière. Dorée sur celui qui plonge. Utilise R pour arriver sur leur flanc.",
      mistakes: {
        deb: [
          ["Dorée en harcèlement", "Plus de défense : garde-la."],
          ["Pousser contre un combattant", "Il te tue : laisse la vague."],
          ["Garder R", "Aide le bas au dragon."]
        ],
        adv: [
          ["Mana vidé", "Tu ne peux plus rien lancer : prends la carte bleue."],
          ["R sans vider la vague", "Tu perds la ligne : pousse avant."],
          ["Échanger au contact", "Tu perds : reste loin."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Dorée sur celui qui fonce, puis recule."],
          ["Ils vont te ganker.", "Reste près de ta tour."]
        ],
        adv: [
          ["Ils ont un combattant d'[[all-in]].", "Achète Zhonya et garde la vague près de ta tour."],
          ["Ils ont du [[split push]].", "Utilise R pour revenir défendre."]
        ]
      },
      compact: {
        deb: {
          early: ["Farm de loin", "Garde la dorée", "Vague près de ta tour"],
          mid: ["Téléport au dragon", "Pousse avant de partir"],
          late: ["Reste derrière", "Dorée sur le plongeur"],
          keys: ["Z : dorée pour te défendre", "A : farm de loin", "R : aide le bas"]
        },
        adv: {
          early: ["Farm à distance", "Freeze défensif", "Or défensif"],
          mid: ["R vers bot", "Zhonya tôt"],
          late: ["Split et R", "Flank sur leur carry"],
          keys: ["Carte bleue pour le mana", "Vide la vague", "Reste loin"]
        }
      }
    },
    adc: {
      identity: {
        deb: "Twisted Fate en bas joue avec ses <b>attaques</b> : il tire vite <kbd>E</kbd> et ses cartes renforcent ses coups <kbd>Z</kbd>. Avec son support, il étourdit avec la carte dorée et finit à l'éventail <kbd>A</kbd>. Son ultime <kbd>R</kbd> lui permet d'aider d'autres combats.",
        adv: "Twisted Fate bot en build attaques (Nashor, Guinsoo) : «Paquet» et les cartes renforcent les autos ; «Bonne pioche» or donne un [[stun]] fiable en [[all-in]]. Moins mobile qu'un tireur classique. Sa [[win condition]] : [[all-in]] niveau 2-3 avec un support d'engage et [[scaling]] en attaques."
      },
      spells: {
        P: {
          deb: ["L'or bonus par kill t'aide à finir tes objets d'attaque plus vite.", "Laisser des sbires à ton support : prends-les tous."],
          adv: ["«Dé pipé» : or bonus, accélère Nashor et Guinsoo.", "Farm négligé : chaque kill rapporte plus."],
          kw: ["Or bonus en bas", "Prends tous les sbires"]
        },
        A: {
          deb: ["L'éventail suit l'étourdissement et prend la vague.", "Le lancer avant la dorée : étourdis d'abord."],
          adv: ["«Atouts» : suivi du [[stun]] et [[waveclear]].", "A sans [[CC]] : vise une cible tenue."],
          kw: ["A : suit l'étourdissement", "Prend la vague"]
        },
        Z: {
          deb: ["La carte dorée étourdit leur tireur. Avec ton support, c'est le début du combat.", "Dorée sans ton support : attends qu'il soit prêt."],
          adv: ["«Bonne pioche» : or en [[all-in]], rouge pour pousser, bleu pour le mana.", "Or dépensé en échange court : garde-le pour l'[[all-in]]."],
          kw: ["Z : dorée en all-in", "Avec ton support"]
        },
        E: {
          deb: ["Tu attaques plus vite, et la quatrième attaque fait plus mal. C'est ton arme en bas.", "Arrêter d'attaquer : enchaîne les coups."],
          adv: ["«Paquet» : [[AS]] et 4e auto renforcée, base du build attaques.", "Coups espacés : enchaîne pour la 4e."],
          kw: ["E : attaques rapides", "Enchaîne les coups"]
        },
        R: {
          deb: ["Tu vois tous les ennemis. Téléporte-toi sur un combat proche, souvent le milieu.", "Laisser ton support seul : prévois avec lui."],
          adv: ["«Destinée» : [[roam]] mid ou top avec le support, vision globale.", "R qui laisse le support contre deux : préviens-le."],
          kw: ["R : vision et roam", "Préviens ton support"]
        }
      },
      links: {
        deb: "Ton support engage, carte dorée <kbd>Z</kbd> sur leur tireur, puis attaques et <kbd>A</kbd>.",
        adv: "CC support → Z or → autos (E) → A. R pour les [[roam]]."
      },
      combos: [
        { n: 'All-in', k: 'Z AA A', deb: "Dorée, coups, éventail.", adv: "Z or → autos → A." },
        { n: 'Vague', k: 'Z A', deb: "Rouge, éventail.", adv: "Z rouge → A." },
        { n: 'Roam', k: 'R Z', deb: "Téléport, dorée.", adv: "R → Z or." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Combat au niveau 2 avec ton support."],
          ["Niveaux 4 à 6", "Farm pour tes objets d'attaque."],
          ["Niveau 6", "Téléport sur le milieu avec ton support."],
          ["Après 14:00", "Reste derrière et attaque."]
        ],
        adv: [
          ["0 à 6", "[[All-in]] niveau 2 avec l'or."],
          ["6 à 14", "R [[roam]], Nashor."],
          ["14 à 25", "Guinsoo, [[teamfight]]."],
          ["25+", "Autos et or sur le plongeur."]
        ]
      },
      waves: [
        ["Pour engager", "Attends le sort de ton support."],
        ["Pour pousser", "Carte rouge et éventail."],
        ["Contre un duo agressif", "Laisse la vague à ta tour."]
      ],
      spikes: {
        strong: "Niveau 2 et deux objets.",
        weak: "Contre les tireurs de longue portée.",
        list: [["Premier objet", "Attaques magiques", 3115], ["Deux objets", "Coups doublés", 3124], ["Trois objets", "Plus de portée", 3091], ["Niveau 6", "Roam global"]]
      },
      matchups: {
        hard: [
          ["Draven", "Il gagne les échanges. Dorée seulement avec ton support."],
          ["Caitlyn", "Sa portée te harcèle. Laisse la vague."],
          ["Lucian", "Il saute sur toi. Dorée à son arrivée."],
          ["Samira", "Elle bloque ta carte. Lance après son mur."],
          ["Kalista", "Elle te rattrape. Dorée au contact."]
        ],
        easy: [
          ["KogMaw", "Il est lent : dorée et coups."],
          ["Jinx", "Elle n'a pas de fuite : dorée."],
          ["Aphelios", "Il n'a pas de fuite : all-in."],
          ["Smolder", "Il est faible tôt : all-in niveau 2."],
          ["Twitch", "Il est fragile : dorée quand il apparaît."]
        ]
      },
      synergy: [
        ["Leona", "Elle engage : dorée en suivi."],
        ["Nautilus", "Son crochet : dorée et coups."],
        ["Lulu", "Elle te protège pendant que tu attaques."],
        ["Braum", "Ses coups étourdissent : dorée enchaînée."]
      ],
      builds: [
        ["Pour les attaques", [3115], "Dent de Nashor : attaques magiques."],
        ["Pour les coups doublés", [3124], "Guinsoo : effets d'attaque doublés."],
        ["Pour la portée", [3091], "Au bout du rouleau : portée et dégâts."],
        ["Contre des assassins", [3026, 3089], "Ange gardien ou Rabadon selon le danger."]
      ],
      teamfight: "Reste derrière ton équipe. Dorée sur le plongeur, puis attaques sur le plus proche.",
      mistakes: {
        deb: [
          ["Dorée sans support", "Pas de suite : attends-le."],
          ["Arrêter d'attaquer", "Tes coups sont ton arme : enchaîne."],
          ["R qui laisse le support seul", "Il est seul contre deux : préviens-le."]
        ],
        adv: [
          ["Or en échange court", "Il ouvre le combat : garde-le pour l'all-in."],
          ["Build mage en bas", "Tu tapes avec tes attaques : Nashor et Guinsoo."],
          ["Avancer sans fuite", "Tu n'as pas de saut : reste derrière."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Garde la dorée pour le plongeur."],
          ["Ils vont te harceler.", "Laisse la vague à ta tour."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Ange gardien et or défensif."],
          ["Ils ont de la longue portée.", "Ils te harcèlent : [[all-in]] avec ton support."]
        ]
      },
      compact: {
        deb: {
          early: ["Combat au niveau 2", "Dorée avec le support", "Enchaîne les coups"],
          mid: ["Téléport au milieu", "Farm tes objets"],
          late: ["Reste derrière", "Dorée sur le plongeur"],
          keys: ["Z : dorée en all-in", "E : attaques rapides", "R : vision et roam"]
        },
        adv: {
          early: ["All-in niveau 2", "Or réservé", "Rouge pour pousser"],
          mid: ["Nashor puis Guinsoo", "R en roam"],
          late: ["Teamfight aux autos", "Or sur le plongeur"],
          keys: ["Quatrième auto", "Build attaques", "Prévenir le support"]
        }
      }
    }
  }
};
