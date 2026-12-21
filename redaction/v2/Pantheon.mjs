export default {
  id: 'Pantheon',
  roles: {
    top: {
      identity: {
        deb: "Pantheon est un <b>guerrier</b> très fort en début de partie. Il saute sur un ennemi pour <b>l'étourdir</b> <kbd>Z</kbd>, le frappe avec sa lance <kbd>A</kbd> et lève son bouclier <kbd>E</kbd> pour <b>bloquer les coups de face</b>. Son ultime <kbd>R</kbd> le fait atterrir sur une autre ligne, très loin.",
        adv: "[[Bruiser]] de [[lane bully]] : «Ardeur mortelle» renforce un sort après 5 cumuls (A renforcée : dégâts bonus et [[slow]], Z : trois frappes). «Assaut martial» est un [[stun]] ciblé, «Égide impénétrable» bloque tous les dégâts de face. «Météore» : saut à très longue portée. Sa [[win condition]] : gagner la ligne tôt, puis R pour aider les autres lignes."
      },
      spells: {
        P: {
          deb: ["Après plusieurs attaques ou sorts, ton prochain sort est renforcé. Garde-le pour la lance quand l'ennemi est bas.", "Gâcher le sort renforcé sur un sbire : garde-le pour l'ennemi."],
          adv: ["«Ardeur mortelle» : 5 cumuls → sort renforcé. A renforcée en [[poke]] ou pour finir ; Z renforcé pour un [[trade]] long.", "Entrer en [[trade]] sans cumuls pleins : attends le renfort."],
          kw: ["Cinq cumuls : sort renforcé", "Garde-le pour l'ennemi"]
        },
        A: {
          deb: ["Appuie brièvement pour un coup de lance devant toi, maintiens pour la lancer loin. Elle fait plus mal sur un ennemi bas.", "La lancer de près : appuie juste pour le coup direct."],
          adv: ["«Lance astrale» : coup court ou lancer chargé, bonus sur cible basse. Ton [[poke]] en ligne via le lancer.", "Lancer chargé raté : longue recharge, vise un ennemi immobile."],
          kw: ["A : coup ou lancer", "Plus fort sur ennemi bas"]
        },
        Z: {
          deb: ["Tu sautes sur un ennemi et <b>l'étourdis</b>. C'est ton début d'échange.", "Sauter sous la tour ennemie : elle te tape, attends qu'il sorte."],
          adv: ["«Assaut martial» : ruée ciblée + [[stun]]. Avec la passive pleine, trois frappes. Ton [[all-in]].", "Z sans A prête : l'échange est faible, attends sa recharge."],
          kw: ["Z : saute et étourdit", "Début d'échange"]
        },
        E: {
          deb: ["Tu lèves ton bouclier : les coups qui viennent de face ne te touchent pas. Tourne-toi vers l'ennemi.", "Laisser l'ennemi passer derrière toi : tourne-toi vers lui."],
          adv: ["«Égide impénétrable» : immunité aux dégâts de face (pas de la tour), puis frappes. Bloque un combo ou couvre un [[dive]].", "E face au mauvais ennemi : vise celui qui fait le plus de dégâts."],
          kw: ["E : bloque de face", "Tourne-toi vers eux"]
        },
        R: {
          deb: ["Tu sautes très haut et atterris loin, sur une autre ligne. La zone d'arrivée est visible : vise derrière l'ennemi.", "Le lancer sur un combat déjà perdu : vise un combat égal."],
          adv: ["«Météore» : saut à très longue portée, zone visible. Pour aider bas et mid après avoir poussé.", "R sans pousser ta vague : tu perds des sbires, pousse d'abord."],
          kw: ["R : saute très loin", "Aide une autre ligne"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> pour sauter et étourdir, puis <kbd>A</kbd> en coup direct, puis attaques. Si l'ennemi riposte de face, <kbd>E</kbd>.",
        adv: "Passive pleine → Z (trois frappes) → A → autos → E pour encaisser la riposte."
      },
      combos: [
        { n: 'Échange', k: 'Z A AA', deb: "Saut, lance, attaque.", adv: "Z → A courte → auto." },
        { n: 'Harcèlement', k: 'A', deb: "Lance lancée de loin.", adv: "A chargée." },
        { n: 'Blocage', k: 'E', deb: "Bouclier vers l'ennemi.", adv: "E sur la riposte." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Saute sur l'ennemi quand il prend un sbire."],
          ["Niveaux 4 à 6", "Lance de loin pour le harceler."],
          ["Niveau 6", "Pousse, puis ultime vers une autre ligne."],
          ["Après 14:00", "Ultime pour aider les combats."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]], [[trade]] Z → A."],
          ["6 à 14", "R bas ou mid après [[push]]."],
          ["14 à 25", "[[Pick]] et [[objectif]]."],
          ["25+", "Tu baisses : joue groupé."]
        ]
      },
      waves: [
        ["Pour harceler", "Lance quand il prend un sbire."],
        ["Avant ton ultime", "Pousse la vague d'abord."],
        ["Après un kill", "Prends les plaques de tour."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6, puis premier objet.",
        weak: "En fin de partie.",
        list: [["Niveau 2", "Saut et lance"], ["Niveau 6", "Saut très loin"], ["Premier objet", "Vitesse et létalité", 3142], ["Deux objets", "Gros dégâts", 6692]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son armure réduit tes coups et il devient plus fort que toi. Harcèle-le à la lance et pars aider les autres lignes avec l'ultime."],
          ["Teemo", "Son aveuglement annule tes attaques. Saute sur lui quand l'aveuglement est en recharge."],
          ["Kayle", "Elle devient bien plus forte que toi plus tard. Écrase-la avant son niveau 6."],
          ["Poppy", "Sa présence arrête ton saut. Saute seulement quand elle l'a utilisée."],
          ["Quinn", "Elle te harcèle et s'enfuit. Lance de loin et attends ton jungler."]
        ],
        easy: [
          ["Nasus", "Il est faible tôt : saute sur lui dès qu'il vient frapper un sbire."],
          ["Gangplank", "Il est fragile tôt : saut et lance avant ses barils."],
          ["Kled", "Ton bouclier bloque sa charge de face : retourne-toi vers lui."],
          ["Gnar", "Ton bouclier bloque ses boomerangs : écrase-le avant sa forme géante."],
          ["Vladimir", "Il est faible tôt : saute sur lui avant son mare de sang."]
        ]
      },
      synergy: [
        ["Elise", "Son cocon et ton saut font deux immobilisations : vos ganks sont sûrs."],
        ["Nidalee", "Ses javelots blessent la cible : ta lance l'achève."],
        ["Lucian", "Ton ultime tombe sur le bas pendant ses échanges rapides."],
        ["Draven", "Ton ultime sur le bas lui donne des kills tôt."]
      ],
      builds: [
        ["Pour bouger vite", [3142], "Lame spectre de Youmuu : vitesse pour l'ultime et les côtés."],
        ["Pour tuer en un combo", [6692], "Éclipse : plus de dégâts et un bouclier."],
        ["Contre les tanks", [3071], "Couperet noir : réduit leur armure."],
        ["Contre de gros dégâts", [3053], "Gage de Sterak : un bouclier quand tu es bas."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Tu es moins fort en fin de partie : attends sur le côté. Saute sur leur carry quand leurs immobilisations sont utilisées, lance, et lève le bouclier vers ceux qui ripostent.",
      mistakes: {
        deb: [
          ["Ultime sans pousser ta vague", "Tu perds des sbires : pousse d'abord."],
          ["Bouclier dos à l'ennemi", "Il bloque seulement de face : tourne-toi vers lui."],
          ["Jouer seul en fin de partie", "Tu baisses : reste avec ton équipe."]
        ],
        adv: [
          ["Z sans passive pleine", "Le renfort double ton échange : attends les cinq cumuls."],
          ["A chargée ratée", "Longue recharge : vise un ennemi immobile."],
          ["Oublier de [[roam]]", "Ton R gagne les autres lignes."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont devenir plus forts que toi.", "Gagne tôt et aide les autres lignes."],
          ["Ils vont te harceler de loin.", "Bouclier face à eux, puis saut."]
        ],
        adv: [
          ["Ils ont des tanks.", "Couperet noir et [[pick]] sur les carrys."],
          ["Ils ont des immobilisations.", "Mercure et attends qu'ils les utilisent."]
        ]
      },
      compact: {
        deb: {
          early: ["Saute quand il farm", "Lance de loin", "Bouclier vers lui"],
          mid: ["Pousse puis ultime", "Aide une autre ligne"],
          late: ["Joue avec ton équipe", "Saute sur leur carry"],
          keys: ["Z : saute et étourdit", "E : bloque de face", "R : saute très loin"]
        },
        adv: {
          early: ["Lane bully niveau 2", "Passive pleine avant Z", "Youmuu en premier"],
          mid: ["R après push", "Pick sur les côtés"],
          late: ["Tu baisses : groupe", "E contre le dive"],
          keys: ["A chargée en poke", "Z trois frappes", "Couperet contre tanks"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Pantheon <b>aide les lignes très tôt</b> : il saute sur l'ennemi pour l'étourdir, et ses alliés finissent. Son ultime le fait tomber du ciel sur une ligne éloignée.",
        adv: "Jungler de [[gank]] précoce : «Assaut martial» ([[stun]] ciblé) rend chaque [[gank]] sûr, «Météore» permet des [[gank]] surprises à longue portée. [[Clear]] moyen. Sa [[win condition]] : [[snowball]] les lignes avant 15 minutes."
      },
      route: {
        path: ['red', 'krug', 'gank:top', 'rap', 'wolf', 'blue', 'gank:mid', 'scut', 'drag'],
        deb: "Fais deux camps, puis va aider la ligne du haut. Ensuite, deux ou trois camps, et aide le milieu.",
        adv: "[[Gank]] niveau 2 ou 3 sur une ligne poussée. Ton [[clear]] est moyen : chaque [[gank]] doit rapporter."
      },
      spells: {
        P: {
          deb: ["Après plusieurs coups, ton sort suivant est renforcé. Arrive sur une ligne avec le renfort prêt.", "Arriver sans renfort : attaque un monstre en route."],
          adv: ["«Ardeur mortelle» : arrive en [[gank]] avec 5 cumuls (attaque les monstres en route).", "[[Gank]] sans cumuls : attaque les monstres en route."],
          kw: ["Renfort avant le gank", "Cumuls sur les monstres"]
        },
        A: {
          deb: ["La lance tue les petits monstres et finit les ennemis bas qui s'enfuient.", "Lancer la lance de près : appuie juste pour le coup direct."],
          adv: ["«Lance astrale» : [[execute]] sur cible basse ; finis un fuyard.", "A chargée trop tôt : garde-la pour le fuyard."],
          kw: ["A : finit les fuyards", "Plus fort sur ennemi bas"]
        },
        Z: {
          deb: ["Tu sautes sur un ennemi et l'étourdis : c'est ce qui rend tes aides de ligne sûres.", "Sauter avant que l'ennemi soit loin de sa tour : attends qu'il avance."],
          adv: ["«Assaut martial» : [[stun]] ciblé, [[gank]] garanti.", "Z depuis trop loin : approche par le côté."],
          kw: ["Z : étourdit la cible", "Gank sûr"]
        },
        E: {
          deb: ["Bouclier : bloque les coups de face. Utile contre la tour ou une riposte.", "Le lancer dos à l'ennemi : tourne-toi vers lui."],
          adv: ["«Égide impénétrable» : bloque les monstres aussi ; utile au dragon et en [[dive]].", "E contre la tour : elle n'est pas bloquée, sors de sa portée."],
          kw: ["E : bloque de face", "Contre la riposte"]
        },
        R: {
          deb: ["Tu tombes du ciel sur une ligne loin de toi. Vise derrière l'ennemi pour lui couper la fuite.", "Tomber devant l'ennemi : il fuit, vise derrière."],
          adv: ["«Météore» : [[gank]] à longue portée, contre-[[gank]] ou [[objectif]].", "R sans ligne prête : préviens-la avant."],
          kw: ["R : tombe sur une ligne", "Vise derrière lui"]
        }
      },
      links: {
        deb: "Arrive par le côté, <kbd>Z</kbd> sur l'ennemi, <kbd>A</kbd> pour finir. <kbd>R</kbd> derrière une ligne éloignée.",
        adv: "Z → A → autos. R derrière la cible → Z."
      },
      combos: [
        { n: 'Gank', k: 'Z A', deb: "Saut, lance.", adv: "Z → A → autos." },
        { n: 'Chute', k: 'R Z A', deb: "Ultime, saut, lance.", adv: "R → Z → A." },
        { n: 'Finir', k: 'A', deb: "Lance sur le fuyard.", adv: "A chargée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Deux camps, puis aide le haut."],
          ["Niveaux 4 à 6", "Aide les lignes avancées."],
          ["Niveau 6", "Ultime sur les lignes loin de toi."],
          ["Après 14:00", "Sauts sur leur carry, dragon."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 2-3."],
          ["6 à 14", "R [[gank]], [[drake]]."],
          ["14 à 25", "[[Pick]] et [[objectif]]."],
          ["25+", "Groupe avec ton équipe."]
        ]
      },
      pathing: [
        ["Si une ligne est poussée", "Aide-la dès le niveau 2."],
        ["Si leur jungler est loin", "Prends le crabe."],
        ["Après le niveau 6", "Ultime sur la ligne la plus loin."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, avant que les tanks soient solides.",
        weak: "En fin de partie, contre les tanks.",
        list: [["Niveau 2", "Premier gank"], ["Niveau 6", "Chute du ciel"], ["Premier objet", "Vitesse pour ganker", 3142], ["Deux objets", "Gros dégâts", 6692]]
      },
      matchups: {
        hard: [
          ["Shyvana", "Elle fait ses camps plus vite et devient plus forte. Gank tôt et souvent pour la dépasser."],
          ["Karthus", "Son ultime finit tes cibles avant toi. Joue vite : tes kills doivent arriver tôt."],
          ["Kindred", "Elle gagne en duel et vole tes camps. Suis tes lignes."],
          ["Graves", "Il te tient au contact et gagne les duels. Évite-le, aide les lignes."],
          ["Volibear", "Il encaisse ton saut et riposte. Ne le défie pas seul."]
        ],
        easy: [
          ["MasterYi", "Il attend ses objets : aide les lignes et vole ses camps."],
          ["Amumu", "Il est lent tôt : ganks avant son niveau 6."],
          ["Sejuani", "Elle est lente tôt : envahis-la."],
          ["Evelynn", "Elle attend son niveau 6 : prends l'avance avant."],
          ["Lillia", "Elle est fragile au contact : saut et lance."]
        ]
      },
      synergy: [
        ["Draven", "Tes ganks tôt lui donnent ses premiers kills."],
        ["Lucian", "Il suit ton saut avec ses échanges rapides."],
        ["Renekton", "Son étourdissement et le tien enchaînent sur le haut."],
        ["Leona", "Son engagement et ton saut immobilisent longtemps."]
      ],
      builds: [
        ["Pour les ganks", [3142], "Lame spectre de Youmuu : vitesse pour arriver vite."],
        ["Pour tuer en un combo", [6692], "Éclipse : plus de dégâts et un bouclier."],
        ["Contre les tanks", [3071], "Couperet noir : réduit leur armure."],
        ["Contre des assassins", [3814], "Manteau de la nuit : bouclier de sort."]
      ],
      teamfight: "Tombe derrière leur groupe avec l'ultime pour couper leur fuite, ou attends sur le côté. Saute sur leur carry, lance, et bouclier vers ceux qui ripostent.",
      mistakes: {
        deb: [
          ["Faire tous tes camps sans aider", "Ton point fort est l'aide aux lignes : vas-y tôt."],
          ["Tomber devant l'ennemi", "Vise derrière lui pour couper sa fuite."],
          ["Sauter sous la tour sans aide", "La tour te tape : attends ton allié."]
        ],
        adv: [
          ["Jouer lentement", "Ton jeu s'arrête vers 20 minutes : [[snowball]] tôt."],
          ["[[Gank]] sans cumuls", "Attaque les monstres en route."],
          ["E contre la tour", "Elle n'est pas bloquée."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont devenir plus forts que toi.", "Aide les lignes tôt."],
          ["Ils vont voler tes camps.", "Balises et aide de l'autre côté."]
        ],
        adv: [
          ["Ils ont des tanks.", "Couperet noir."],
          ["Ils ont du [[scaling]].", "Prends les [[objectif]] tôt."]
        ]
      },
      compact: {
        deb: {
          early: ["Deux camps puis aide", "Saut puis lance", "Aide les lignes avancées"],
          mid: ["Ultime sur une ligne", "Vise derrière l'ennemi"],
          late: ["Saut sur leur carry", "Joue groupé"],
          keys: ["Z : étourdit la cible", "A : finit les fuyards", "R : tombe sur une ligne"]
        },
        adv: {
          early: ["Gank niveau 2", "Cumuls avant le gank", "Snowball les lignes"],
          mid: ["R gank", "Drake après gank"],
          late: ["Pick avant objectif", "Couperet contre tanks"],
          keys: ["E bloque les monstres", "A execute", "Clear moyen : gank"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au milieu, Pantheon <b>harcèle</b> le mage ennemi à la lance, puis <b>se déplace</b> vers les autres lignes. Son ultime lui fait traverser la carte pour aider le bas.",
        adv: "Mid de [[roam]] : [[poke]] A chargée, [[prio]] de vague, puis [[roam]] avec Z [[stun]] et R. Sa [[win condition]] : pousser et aider bas et haut avant 15 minutes."
      },
      spells: {
        P: {
          deb: ["Ton sort renforcé est idéal pour une lance très forte sur le mage.", "Le gâcher sur la vague : garde-le pour le mage."],
          adv: ["«Ardeur mortelle» : A renforcée en [[poke]] sur le mage, ou Z renforcé en [[roam]].", "Cumuls gâchés sur les sbires : garde-les pour le mage."],
          kw: ["Lance renforcée", "Sur le mage"]
        },
        A: {
          deb: ["Lance lancée sur le mage ennemi quand il prend un sbire.", "La lancer à travers les sbires : elle s'arrête, vise par un angle."],
          adv: ["«Lance astrale» : [[poke]] longue portée. Ton outil de [[prio]].", "A sur la vague quand le mage est à portée : vise-le."],
          kw: ["A : lance sur le mage", "Harcèle de loin"]
        },
        Z: {
          deb: ["Saute sur le mage quand il a utilisé ses sorts.", "Sauter quand il a tout : attends qu'il lance ses sorts."],
          adv: ["«Assaut martial» : [[all-in]] après ses sorts.", "Z dans son combo : attends qu'il l'ait lancé."],
          kw: ["Z : saute sur le mage", "Après ses sorts"]
        },
        E: {
          deb: ["Bouclier face à ses sorts : ils ne te touchent pas.", "Le lever trop tard : lève-le quand il lance."],
          adv: ["«Égide impénétrable» : bloque son [[burst]] de face.", "E dos au mage : tourne-toi vers lui."],
          kw: ["E : bloque ses sorts", "Face à lui"]
        },
        R: {
          deb: ["Traverse la carte pour aider la ligne du bas.", "Partir sans pousser : pousse d'abord."],
          adv: ["«Météore» : [[roam]] bas, contre-[[gank]].", "R vers un combat perdu : vise un combat égal."],
          kw: ["R : aide le bas", "Pousse avant"]
        }
      },
      links: {
        deb: "Lance <kbd>A</kbd> sur le mage. Quand il a lancé ses sorts, <kbd>Z</kbd>. Pousse et <kbd>R</kbd> vers le bas.",
        adv: "A [[poke]]. [[All-in]] : Z → A → E. [[Roam]] : R."
      },
      combos: [
        { n: 'Harcèlement', k: 'A', deb: "Lance sur le mage.", adv: "A chargée." },
        { n: 'All-in', k: 'Z A E', deb: "Saut, lance, bouclier.", adv: "Z → A → E." },
        { n: 'Aide', k: 'R Z', deb: "Ultime, saut.", adv: "R → Z → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Lance sur le mage."],
          ["Niveaux 4 à 6", "Pousse et va aider."],
          ["Niveau 6", "Ultime vers le bas."],
          ["Après 14:00", "Saute sur ceux qui sont seuls sur les côtés."]
        ],
        adv: [
          ["0 à 6", "[[Poke]], [[prio]]."],
          ["6 à 14", "[[Roam]] avec R."],
          ["14 à 25", "[[Pick]] sur les côtés."],
          ["25+", "Joue groupé."]
        ]
      },
      waves: [
        ["Pour bouger", "Pousse avec la lance."],
        ["Contre un mage à portée", "Bouclier face à ses sorts."],
        ["Avant l'ultime", "Pousse la vague."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6, puis premier objet.",
        weak: "En fin de partie, contre les mages solides.",
        list: [["Niveau 3", "Échanges forts"], ["Niveau 6", "Aide le bas"], ["Premier objet", "Vitesse pour bouger", 3142], ["Deux objets", "Gros dégâts", 6692]]
      },
      matchups: {
        hard: [
          ["Malzahar", "Son ultime te retient et sa coque annule ta lance. Pousse et va aider ailleurs."],
          ["Galio", "Il encaisse tes coups physiques et te suit avec son ultime. Préviens tes alliés quand tu pars."],
          ["Vex", "Son passif punit ton saut. Saute quand son passif n'est pas prêt."],
          ["Anivia", "Son mur coupe ton saut. Harcèle et pars aider."],
          ["Kassadin", "Il te bat plus tard. Écrase-le tôt."]
        ],
        easy: [
          ["Xerath", "Il n'a pas de fuite : saute sur lui après ses sorts."],
          ["Velkoz", "Ton bouclier bloque ses sorts de face : saut et lance."],
          ["Ziggs", "Il est fragile : saute quand sa bombe est en recharge."],
          ["Lux", "Bouclier face à sa racine, puis saut."],
          ["Viktor", "Il est faible tôt."]
        ]
      },
      synergy: [
        ["Draven", "Ton ultime sur le bas lui donne des kills."],
        ["Nautilus", "Son ancre immobilise : tu arrives avec l'ultime."],
        ["Elise", "Vos deux immobilisations font des ganks sûrs."],
        ["Leona", "Elle engage : ton ultime finit."]
      ],
      builds: [
        ["Pour bouger", [3142], "Lame spectre de Youmuu : vitesse pour aider les lignes."],
        ["Pour tuer vite", [6692], "Éclipse : gros dégâts et bouclier."],
        ["Contre des mages", [3814], "Manteau de la nuit : bouclier de sort."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Saute sur leur mage ou leur tireur quand ils ont lancé leurs sorts. Bouclier vers ceux qui ripostent. En fin de partie, joue groupé.",
      mistakes: {
        deb: [
          ["Rester au milieu après le niveau 6", "Pousse et va aider le bas."],
          ["Sauter quand le mage a tous ses sorts", "Attends qu'il les ait lancés."],
          ["Lance à travers les sbires", "Elle s'arrête : vise par un angle."]
        ],
        adv: [
          ["[[Roam]] sans [[push]]", "Tu perds des sbires."],
          ["E dos au mage", "Bouclier face à son [[burst]]."],
          ["Jouer seul en fin de partie", "Groupe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils ont des mages à distance.", "Bouclier face à eux, puis saut."],
          ["Ils vont te suivre quand tu pars.", "Préviens ton équipe."]
        ],
        adv: [
          ["Ils ont du [[scaling]].", "[[Snowball]] tôt."],
          ["Ils ont du [[peel]].", "[[Pick]] sur les côtés."]
        ]
      },
      compact: {
        deb: {
          early: ["Lance sur le mage", "Saute après ses sorts", "Bouclier face à lui"],
          mid: ["Pousse puis ultime", "Aide la ligne du bas"],
          late: ["Joue groupé", "Saut sur leur carry"],
          keys: ["A : lance sur le mage", "E : bloque ses sorts", "R : aide le bas"]
        },
        adv: {
          early: ["Poke A chargée", "Prio de vague", "Z après son combo"],
          mid: ["Roam avec R", "Youmuu pour bouger"],
          late: ["Pick sur les côtés", "Groupe en fin"],
          keys: ["E contre son burst", "A renforcée en poke", "Contre-gank avec R"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Pantheon <b>engage</b> sur le tireur ennemi : il saute pour l'étourdir, et ton tireur attaque. Son bouclier protège ton tireur de face, et son ultime l'amène sur les autres lignes.",
        adv: "Support d'[[engage]] et de [[roam]] : Z [[stun]] ciblé, A [[poke]], E pour [[peel]]. Fort niveau 2-3. Sa [[win condition]] : gagner la ligne du bas tôt, puis [[roam]] avec R."
      },
      spells: {
        P: {
          deb: ["Ton sort renforcé rend ton saut plus fort : trois coups au lieu d'un.", "Sauter sans renfort : attends les cinq cumuls."],
          adv: ["«Ardeur mortelle» : Z renforcé en [[engage]].", "Cumuls sur les sbires de ton tireur : prends-les sur leur tireur."],
          kw: ["Saut renforcé", "Trois coups"]
        },
        A: {
          deb: ["Lance sur leur tireur pour le harceler.", "Tuer les sbires de ton tireur : il perd son or."],
          adv: ["«Lance astrale» : [[poke]] sur l'[[ADC]].", "A sur la vague : vise leur [[ADC]]."],
          kw: ["A : harcèle leur tireur", "Laisse les sbires"]
        },
        Z: {
          deb: ["Saut sur leur tireur pour l'étourdir ; ton tireur attaque.", "Sauter sans ton tireur : regarde s'il peut suivre."],
          adv: ["«Assaut martial» : [[engage]] niveau 2.", "Z sur le support tank : vise l'[[ADC]]."],
          kw: ["Z : étourdit leur tireur", "Avec ton tireur"]
        },
        E: {
          deb: ["Mets-toi devant ton tireur et lève le bouclier vers les ennemis.", "Le lever dos à eux : tourne-toi vers eux."],
          adv: ["«Égide impénétrable» : [[peel]] de face pour ton [[ADC]].", "E sans couvrir ton [[ADC]] : place-toi devant lui."],
          kw: ["E : protège ton tireur", "Devant lui"]
        },
        R: {
          deb: ["Va aider le milieu ou le haut, ou reviens sur un combat.", "Partir quand ton tireur est seul en danger : reste."],
          adv: ["«Météore» : [[roam]] mid ou top.", "R quand l'[[ADC]] est menacé : protège-le d'abord."],
          kw: ["R : aide les autres lignes", "Prévient ton tireur"]
        }
      },
      links: {
        deb: "Lance <kbd>A</kbd> sur leur tireur. Au niveau 2, <kbd>Z</kbd> sur lui. <kbd>E</kbd> devant ton tireur.",
        adv: "Z renforcé → A. [[Peel]] : E. [[Roam]] : R."
      },
      combos: [
        { n: 'Engagement', k: 'Z A', deb: "Saut, lance.", adv: "Z → A." },
        { n: 'Protection', k: 'E', deb: "Bouclier devant ton tireur.", adv: "E [[peel]]." },
        { n: 'Aide', k: 'R Z', deb: "Ultime, saut.", adv: "R → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Saut sur leur tireur au niveau 2."],
          ["Niveaux 4 à 6", "Harcèle à la lance."],
          ["Niveau 6", "Ultime vers le milieu."],
          ["Après 14:00", "Balises et sauts sur leur carry."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] niveau 2."],
          ["6 à 14", "[[Roam]] avec R."],
          ["14 à 25", "[[Pick]] et [[vision]]."],
          ["25+", "[[Peel]] ton [[ADC]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires."],
        ["Pour engager", "Niveau 2 avant eux."],
        ["Avant un [[objectif]]", "Balises."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, en engagement.",
        weak: "En fin de partie, contre le désengagement.",
        list: [["Niveau 2", "Engagement"], ["Niveau 6", "Aide une ligne"], ["Premier objet", "Vitesse pour bouger", 3142], ["Deux objets", "Bouclier de groupe", 3190]]
      },
      matchups: {
        hard: [
          ["Janna", "Son tourbillon repousse ton saut. Saute après son tourbillon."],
          ["Morgana", "Son bouclier noir annule ton étourdissement. Saute quand il est utilisé."],
          ["Braum", "Son bouclier bloque ta lance et il te punit. Saute sur le tireur, pas sur lui."],
          ["Alistar", "Il te renvoie. Saute après son combo."],
          ["Taric", "Il protège son tireur. Saute quand son étourdissement est utilisé."]
        ],
        easy: [
          ["Sona", "Elle est fragile : saute et lance."],
          ["Soraka", "Elle est fragile : saute quand elle avance pour soigner."],
          ["Yuumi", "Son tireur est seul : saute sur lui."],
          ["Seraphine", "Elle est fragile au contact."],
          ["Zyra", "Elle est fragile au contact."]
        ]
      },
      synergy: [
        ["Draven", "Ton saut niveau 2 lui donne des kills."],
        ["Samira", "Ton étourdissement remplit son style."],
        ["Lucian", "Ses échanges rapides suivent ton saut."],
        ["Kalista", "Son ultime t'envoie sur leur tireur."]
      ],
      builds: [
        ["Pour bouger", [3142], "Lame spectre de Youmuu : vitesse pour aider les lignes."],
        ["Pour protéger le groupe", [3190], "Médaillon de l'Iron Solari : bouclier pour tous."],
        ["Contre les tanks", [3071], "Couperet noir."],
        ["Pour tuer en un combo", [6692], "Éclipse : gros dégâts et bouclier."]
      ],
      teamfight: "Reste devant ton tireur, bouclier vers les ennemis qui plongent. Saute sur leur carry quand ton équipe engage, ou sur celui qui plonge sur ton tireur.",
      mistakes: {
        deb: [
          ["Sauter sans ton tireur", "Il doit pouvoir attaquer : regarde s'il suit."],
          ["Tuer les sbires de ton tireur", "Laisse-lui l'or."],
          ["Partir avec l'ultime quand ton tireur est en danger", "Reste pour le protéger."]
        ],
        adv: [
          ["Z sur le support tank", "Vise l'[[ADC]]."],
          ["Cumuls gâchés", "Arrive au niveau 2 avec Z renforcé."],
          ["[[Roam]] sans prévenir", "Ton [[ADC]] doit reculer."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont repousser ton saut.", "Saute après leurs sorts."],
          ["Ils vont plonger sur ton tireur.", "Bouclier devant lui."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "Attends qu'il soit utilisé."],
          ["Ils ont du [[poke]].", "Solari."]
        ]
      },
      compact: {
        deb: {
          early: ["Saut au niveau 2", "Lance sur leur tireur", "Laisse les sbires"],
          mid: ["Ultime vers le milieu", "Balises au dragon"],
          late: ["Bouclier devant ton tireur", "Saut sur leur carry"],
          keys: ["Z : étourdit leur tireur", "E : protège ton tireur", "R : aide les lignes"]
        },
        adv: {
          early: ["Engage niveau 2", "Z renforcé", "Poke A"],
          mid: ["Roam R", "Vision en rivière"],
          late: ["Peel ton ADC", "Solari si besoin"],
          keys: ["E de face", "Youmuu pour roam", "Pas d'engage seul"]
        }
      }
    }
  }
};
