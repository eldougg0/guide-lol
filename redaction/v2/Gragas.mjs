export default {
  id: 'Gragas',
  roles: {
    top: {
      identity: {
        deb: "Gragas est un gros brasseur qui se bat avec ses tonneaux. Au top, il joue <b>tank</b> : il est solide, il <b>fonce</b> avec son ventre <kbd>E</kbd> pour étourdir, et il se <b>soigne</b> un peu à chaque sort. Son ultime <kbd>R</kbd> lance un tonneau qui <b>repousse</b> les ennemis.",
        adv: "Tank AP de [[trade]] court : «Rage d'ivrogne» réduit les dégâts subis et renforce l'auto suivante, «Tournée» soigne à chaque sort, «Coup de bidon» [[stun]] le premier ennemi touché. Build tank (Liandry, Jak'Sho) : «Fût explosif» devient un outil de [[pick]] et de [[peel]]. Sa [[win condition]] : tenir la [[lane]] par les échanges Z → E → A, puis isoler un carry en [[teamfight]] avec R vers ta [[frontline]]."
      },
      spells: {
        P: {
          deb: ["Chaque fois que tu lances un sort, tu récupères un peu de vie (pas plus d'une fois toutes les quelques secondes).", "Croire que tu peux tout encaisser : ce soin est petit et a un temps de recharge."],
          adv: ["«Tournée» : soin en % PV max à chaque sort (avec recharge). Il récompense les échanges courts à un sort sur la vague puis repli.", "Enchaîner trois sorts en un instant : un seul soin, le reste est perdu."],
          kw: ["Un sort : petit soin", "Avec recharge"]
        },
        A: {
          deb: ["Tu fais rouler un tonneau vers une zone : il explose tout seul après quelques secondes, ou quand tu le relances. Plus tu attends, plus il fait mal et ralentit.", "Le faire exploser tout de suite : attends un peu pour plus de dégâts."],
          adv: ["«Fût roulant» : zone de dégâts et de [[slow]] qui grossit en 2 s, explosion manuelle possible. Ton [[farm]] sous la tour et ton [[poke]] sur un ennemi immobilisé.", "A sur un ennemi libre : il sort avant que le fût ne grossisse."],
          kw: ["A : tonneau qui explose", "Attends pour plus fort"]
        },
        Z: {
          deb: ["Tu bois un coup : tu prends <b>moins de dégâts</b> un moment, et ta prochaine attaque blesse les ennemis autour de toi.", "L'utiliser au début du combat sans attaquer ensuite : enchaîne avec une attaque."],
          adv: ["«Rage d'ivrogne» : réduction de dégâts pendant 2,5 s, puis auto renforcée de zone ; elle réinitialise l'auto. Bois juste avant le [[trade]] pour encaisser l'échange.", "Z en fuite : la réduction est courte, garde-le pour l'échange."],
          kw: ["Z : moins de dégâts", "Puis attaque de zone"]
        },
        E: {
          deb: ["Tu <b>fonces</b> avec ton ventre : le premier ennemi touché est <b>étourdi</b>, avec ceux autour de lui.", "Foncer à travers les sbires : tu t'arrêtes sur le premier sbire."],
          adv: ["«Coup de bidon» : charge qui [[stun]] le premier ennemi et ceux autour, recharge réduite si elle touche. Ouvre l'échange avec E, ou sers-t'en pour passer un mur fin.", "E dans la vague en [[lane]] : tu t'arrêtes sur un sbire et tu n'as plus de fuite."],
          kw: ["E : fonce et étourdit", "Ligne libre de sbires"]
        },
        R: {
          deb: ["Tu lances un énorme tonneau qui explose et <b>repousse</b> les ennemis loin du centre. Vise derrière un ennemi pour le pousser vers toi et ton équipe.", "Le lancer au milieu des ennemis : ils sont dispersés. Vise derrière celui que tu veux attraper."],
          adv: ["«Fût explosif» : repoussement depuis le centre de l'explosion. Vise derrière le carry pour le renvoyer vers ta [[frontline]], ou devant un plongeur pour [[peel]].", "R au centre du groupe : tu les éloignes de ton équipe."],
          kw: ["R : repousse les ennemis", "Vise derrière la cible"]
        }
      },
      links: {
        deb: "Bois <kbd>Z</kbd>, fonce <kbd>E</kbd> sur l'ennemi : il est étourdi. Attaque, puis tonneau <kbd>A</kbd>. Ton ultime <kbd>R</kbd> envoie un ennemi vers ton équipe.",
        adv: "Z (réduction) → E ([[stun]]) → auto renforcée → A. R derrière le carry pour l'isoler vers ta [[frontline]]. Tournée soigne sur chaque sort."
      },
      combos: [
        { n: 'Échange court', k: 'Z E AA A', deb: "Bois <kbd>Z</kbd>, fonce <kbd>E</kbd>, attaque, puis tonneau <kbd>A</kbd>.", adv: "Z, E ([[stun]]), auto de zone, A sur la cible étourdie." },
        { n: 'Isoler', k: 'R E', deb: "Ultime <kbd>R</kbd> derrière l'ennemi, puis fonce <kbd>E</kbd>.", adv: "R derrière le carry, E pour le [[stun]] à l'arrivée." },
        { n: 'Flash charge', k: 'E FL', deb: "Pendant ta charge, Flash pour arriver plus loin.", adv: "E-Flash : la charge part du point de Flash." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Échange court avec Z et E, puis recule."],
          ["Niveaux 4 à 6", "Garde ton E pour te défendre si l'ennemi plonge."],
          ["Niveau 6", "Ton ultime envoie un ennemi vers ton jungler."],
          ["Après 14:00", "Sois devant ton équipe. Ultime derrière leur tireur."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] courts Z → E, [[farm]] au A."],
          ["6 à 14", "R pour les [[ganks|gank]] du jungler, Liandry."],
          ["14 à 25", "[[Frontline]], R pour isoler un carry."],
          ["25+", "[[Peel]] ou [[pick]] au R."]
        ]
      },
      waves: [
        ["Pour farmer", "Tonneau A sur la rangée de casters."],
        ["Contre un bruiser fort tôt", "Laisse la vague près de ta tour, E prêt."],
        ["Pour aider le jungler", "Garde la vague au centre, R prêt."]
      ],
      spikes: {
        strong: "Niveau 6 et en [[teamfight]] avec R.",
        weak: "Contre les dégâts bruts tôt.",
        list: [["Niveau 6", "R : isole"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Très solide", 6665], ["Trois objets", "Renvoie les dégâts", 3075]]
      },
      matchups: {
        hard: [
          ["Fiora", "Sa parade renvoie l'étourdissement de ta charge. Fais-lui lancer Z sur ton tonneau, puis E."],
          ["Vayne", "Elle te tape de loin avec des dégâts bruts. [[Farm]] au A sous ta tour et demande un [[gank]]."],
          ["Gwen", "Son brouillard bloque ton E et ses dégâts percent ta vie. Attends qu'elle sorte de son brouillard pour charger."],
          ["Darius", "Il gagne les combats longs avec ses saignements. Échanges courts uniquement, E pour partir."],
          ["Olaf", "Son ultime le rend insensible à ton étourdissement. Garde E pour après son ultime."]
        ],
        easy: [
          ["Malphite", "Il n'a pas de [[sustain]] : ta Tournée et tes échanges courts le font fondre."],
          ["Sion", "Ton E coupe son A chargé : il perd son engage."],
          ["Nasus", "Il doit venir [[farm]] au contact : E et Z à chaque fois."],
          ["Yorick", "Ton tonneau tue ses goules en zone."],
          ["Chogath", "Lent et prévisible : E pour l'arrêter avant ses pics."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton ultime projette : il lance le sien."],
        ["Orianna", "Ton R renvoie le groupe dans son ultime."],
        ["Vi", "Elle [[gank]] : ton R lui renvoie la cible."],
        ["Sejuani", "Son ultime fige un carry : ton R renvoie les autres loin de lui pour l'isoler."]
      ],
      builds: [
        ["Contre une équipe AD", [3075], "Cotte épineuse : leurs autos te blessent moins et réduisent leurs soins."],
        ["Contre une équipe AP", [4401], "Force de la nature : la RM qui monte en combat long."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu restes devant même pris dans leurs [[CC]]."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis après ton R en plein milieu."]
      ],
      teamfight: "Sois devant ton équipe. R derrière leur carry pour le renvoyer vers vous, puis E pour l'étourdir. Z avant d'encaisser.",
      mistakes: {
        deb: [
          ["Ultime au milieu des ennemis", "Ils sont dispersés : vise derrière celui que tu veux attraper."],
          ["Foncer à travers les sbires", "Tu t'arrêtes sur le premier : attends une ligne libre."],
          ["Tonneau qui explose trop tôt", "Attends un peu : il grossit et fait plus mal."]
        ],
        adv: [
          ["Trois sorts en un instant", "Tournée ne soigne qu'une fois : espace tes sorts."],
          ["E dans la vague", "Tu n'as plus de fuite si l'ennemi riposte."],
          ["R sans suivi", "Ton équipe doit être là quand la cible arrive."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester derrière leurs sbires.", "Ta charge s'arrête sur le premier : attends."],
          ["Ils vont se séparer de ton ultime.", "Lance-le quand ils sont occupés à combattre."]
        ],
        adv: [
          ["Ils jouent des dégâts bruts.", "Échanges courts, et Jak'Sho."],
          ["Ils ont de la [[peel]].", "R derrière le carry pour l'arracher à sa protection."]
        ]
      },
      compact: {
        deb: {
          early: ["Échange court puis recule", "Tonneau sur les sbires", "E pour te défendre"],
          mid: ["Ultime derrière l'ennemi", "Aide ton jungler"],
          late: ["Devant ton équipe", "Repousse leur tireur"],
          keys: ["Z : moins de dégâts", "E : fonce", "R : vise derrière"]
        },
        adv: {
          early: ["Trades Z puis E", "Farm au A", "Espace tes sorts"],
          mid: ["R pour les ganks", "Liandry en premier"],
          late: ["Frontline solide", "R isole le carry"],
          keys: ["Flash pendant la charge", "R derrière la cible", "Cotte contre AD"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Gragas tue ses camps avec ses tonneaux et va surprendre les lignes. Sa charge <kbd>E</kbd> <b>étourdit</b> et son ultime <kbd>R</kbd> <b>renvoie</b> un ennemi vers tes alliés. Il passe aussi par-dessus les murs fins en fonçant.",
        adv: "Jungler AP de [[gank]] et de [[pick]] : «Coup de bidon» passe les murs fins pour des angles de [[gank]] inattendus, «Fût explosif» renvoie la cible vers la [[lane]] alliée. Build AP (Liandry, Zhonya, Rabadon) : son [[burst]] combo E → A → R tue les carries. Sa [[win condition]] : [[gank]] par les murs, R pour isoler, et objectifs grâce au [[waveclear]] de son A."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Gragas commence au Red et fait toute sa jungle. Son tonneau tue les camps groupés vite.",
        adv: "[[Full clear]] Red → Blue, ou trois camps et [[gank]] niveau 3 à travers un mur fin avec E."
      },
      spells: {
        P: {
          deb: ["Chaque sort te soigne un peu : tu tiens bien dans la jungle.", "Rentrer à la base trop souvent : tes sorts te soignent dans les camps."],
          adv: ["«Tournée» : [[sustain]] de [[clear]] qui permet d'enchaîner les camps sans rentrer.", "Enchaîner les sorts trop vite dans un camp : un seul soin."],
          kw: ["Sort : petit soin", "Tiens dans la jungle"]
        },
        A: {
          deb: ["Tonneau qui roule et explose : il tue les camps groupés. En combat, lance-le sur un ennemi étourdi.", "Le faire exploser tout de suite sur un ennemi libre."],
          adv: ["«Fût roulant» : [[clear]] et dégâts AP principaux du combo E → A. Avec un build AP, un fût chargé fait un gros [[burst]].", "Fût sur un ennemi non immobilisé : il sort de la zone."],
          kw: ["A : tonneau sur camp", "Sur ennemi étourdi"]
        },
        Z: {
          deb: ["Tu bois : moins de dégâts, puis ta prochaine attaque blesse les monstres autour.", "L'oublier dans les camps : il accélère ta jungle."],
          adv: ["«Rage d'ivrogne» : réinitialise l'auto et réduit les dégâts des monstres ; dans les [[skirmish]], il absorbe la riposte.", "Z hors du camp : l'auto renforcée expire."],
          kw: ["Z : bois et frappe", "Moins de dégâts"]
        },
        E: {
          deb: ["Charge qui étourdit. En jungle, tu peux foncer à travers certains murs fins pour surprendre l'ennemi.", "Foncer vers l'ennemi de face : il te voit venir et utilise Flash."],
          adv: ["«Coup de bidon» : [[gank]] par les murs fins (angle inattendu), [[stun]] de zone.", "E de face sur une cible avec Flash : elle l'esquive."],
          kw: ["E : à travers les murs", "Surprends l'ennemi"]
        },
        R: {
          deb: ["Tonneau géant qui repousse : vise derrière l'ennemi pour l'envoyer vers ton allié de ligne.", "Le lancer devant lui : tu le pousses vers sa tour."],
          adv: ["«Fût explosif» : [[gank]] en renvoyant la cible vers ta [[lane]] alliée ; en [[teamfight]], isole le carry vers ta [[frontline]].", "R devant la cible : elle est poussée hors de portée de ton allié."],
          kw: ["R : renvoie vers ton allié", "Vise derrière"]
        }
      },
      links: {
        deb: "Fonce <kbd>E</kbd> à travers un mur, l'ennemi est étourdi, tonneau <kbd>A</kbd> sur lui. S'il fuit, ultime <kbd>R</kbd> derrière lui pour le renvoyer vers ton allié.",
        adv: "[[Gank]] : E par le mur → A → R derrière la cible → Z + auto. [[Clear]] : A, Z, autos."
      },
      combos: [
        { n: 'Gank', k: 'E A R', deb: "Charge, tonneau, puis ultime derrière lui.", adv: "E ([[stun]]), A chargé, R pour le renvoi." },
        { n: 'Insec', k: 'R E', deb: "Ultime derrière l'ennemi, puis charge sur lui.", adv: "R derrière la cible, E à l'arrivée : [[stun]] et [[burst]]." },
        { n: 'Camp', k: 'A Z AA', deb: "Tonneau, boisson, attaques.", adv: "A, Z, auto de zone." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Commence au Red, fais tous tes camps."],
          ["Niveaux 3 à 5", "Va aider une ligne en fonçant à travers un mur."],
          ["Niveau 6", "Ultime pour renvoyer l'ennemi vers ton allié."],
          ["Après 14:00", "Combats aux objectifs, ultime sur leur tireur."]
        ],
        adv: [
          ["0 à 4", "[[Clear]], [[gank]] niveau 3 par un mur."],
          ["4 à 8", "[[Skirmish]] aux crabes."],
          ["8 à 20", "R pour les [[picks|pick]], objectifs."],
          ["20+", "Isole le carry avec R, Zhonya."]
        ]
      },
      pathing: [
        ["Lanes gankables", "Celles avec un mur fin proche : ta charge passe à travers."],
        ["Contre un jungler fort tôt", "Évite son côté jusqu'au niveau 6."],
        ["Avant un objectif", "R pour isoler leur jungler du Dragon."]
      ],
      spikes: {
        strong: "Niveau 6 et après Liandry.",
        weak: "Contre les junglers de duel tôt.",
        list: [["Niveau 6", "R : renvoie"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Survit au focus", 3157], ["Trois objets", "Gros burst", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il gagne les duels tôt et [[invade]] ton côté avant ton niveau 6. [[Track]]-le et [[gank]] la ligne opposée à sa position."],
          ["XinZhao", "Son ultime repousse ceux qui sont loin et il te colle au contact. Garde E pour l'interrompre pendant sa charge."],
          ["Kindred", "Elle vole tes camps et son ultime empêche ton combo de tuer. Joue avec tes lignes et garde R pour la sortir de sa zone."],
          ["Nidalee", "Elle [[invade]] et te [[poke]] avec ses lances. Reste près de tes alliés et charge E quand elle passe en forme humaine."],
          ["Graves", "Ses balles gagnent les duels tôt et son E lui donne de l'armure. Évite son côté avant 6, et E pour l'étourdir quand il fonce."]
        ],
        easy: [
          ["Karthus", "Il est fragile et lent : charge E sur lui pendant son [[clear]], tonneau, il meurt avant son ultime."],
          ["MasterYi", "Ton étourdissement coupe sa A, et il a besoin de [[farm]] : [[invade]] son côté avec ton mid."],
          ["Shyvana", "Elle ne [[gank]] pas avant 6 : enchaîne les [[ganks|gank]] par les murs pour avancer tes lignes."],
          ["Amumu", "Son [[clear]] est lent : tu as le niveau 6 et le premier objectif avant lui."],
          ["Evelynn", "Elle est faible avant 6 : [[invade]] son côté, ton tonneau révèle les buissons où elle se cache."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton ultime projette en l'air avant de repousser : il lance son ultime sur toute la zone."],
        ["Orianna", "Ton R renvoie le groupe vers sa balle : son ultime les attrape tous."],
        ["Leona", "Son immobilisation te laisse charger le tonneau jusqu'au bout."],
        ["Renekton", "Ton R renvoie la cible dans son combo d'étourdissement : [[gank]] garanti niveau 6."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis après ton R."],
        ["Contre des tanks", [3135], "Bâton du vide : ton tonneau perce leur résistance."],
        ["Pour plus de [[burst]]", [4645], "Flamme-ombre : ton combo finit les cibles basses."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu gardes ta charge disponible."]
      ],
      teamfight: "Reste sur le côté. R derrière le carry pour l'envoyer vers ton équipe, puis E et A. Zhonya si tu es [[focus]].",
      mistakes: {
        deb: [
          ["Ultime devant l'ennemi", "Il est poussé vers sa tour : vise derrière lui pour l'envoyer vers ton allié."],
          ["Charge de face", "Il te voit venir et utilise Flash : passe par un mur fin pour le surprendre."],
          ["Oublier les camps", "Ton tonneau tue vite les camps : enchaîne camp, aide, camp."]
        ],
        adv: [
          ["Fût sur un ennemi libre", "Il sort avant l'explosion : lance-le après le [[stun]] de E."],
          ["Duel contre un jungler fort tôt", "Tu perds avant ton 6 : laisse le camp plutôt que de combattre."],
          ["R sans allié proche", "Personne ne profite du renvoi : attends que ton allié de ligne soit à portée."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont mettre des balises près des murs que tu traverses.", "Passe par un autre mur, ou attends qu'elles disparaissent."],
          ["Ils vont se séparer pour éviter ton ultime.", "Lance-le quand ils sont occupés à combattre ton équipe."]
        ],
        adv: [
          ["Ils [[invade]] tôt pour te voler des camps.", "[[Track]] leur jungler et demande à ton mid de bouger avec toi."],
          ["Ils te [[focus]] après ton R.", "Zhonya juste après le combo."]
        ]
      },
      compact: {
        deb: {
          early: ["Red d'abord", "Tonneau sur les camps", "Charge à travers un mur"],
          mid: ["Ultime derrière l'ennemi", "Aide les lignes"],
          late: ["Combats aux objectifs", "Repousse leur tireur"],
          keys: ["E : passe les murs", "R : vise derrière", "A sur étourdi"]
        },
        adv: {
          early: ["Gank niveau 3", "Skirmish aux crabes", "E par les murs fins"],
          mid: ["Liandry en premier", "Pick au R"],
          late: ["Isole le carry", "Zhonya après R"],
          keys: ["R puis E", "A chargé après stun", "Bâton contre tanks"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au mid, Gragas est un <b>mage</b> qui fait de gros dégâts avec ses tonneaux. Il tue vite les sbires avec <kbd>A</kbd>, puis fonce <kbd>E</kbd> sur un ennemi pour l'étourdir. Son ultime <kbd>R</kbd> renvoie l'ennemi vers toi pour le finir.",
        adv: "Mage AP de [[burst]] et de [[roam]] : build Ceinture-roquette, Zhonya, Rabadon. «Fût roulant» chargé fait le [[waveclear]] et le [[poke]], «Coup de bidon» + Ceinture-roquette donnent deux engages. Sa [[win condition]] : [[push]] avec A, [[roam]] dans les lignes voisines, et combo E → A → R pour [[burst]] un carry."
      },
      spells: {
        P: {
          deb: ["Chaque sort te soigne un peu : tu tiens mieux ta ligne.", "Compter dessus contre un assassin : le soin est faible."],
          adv: ["«Tournée» : [[sustain]] de [[lane]] contre le [[poke]] des mages.", "Combo de trois sorts : un seul soin."],
          kw: ["Sort : petit soin", "Tiens ta ligne"]
        },
        A: {
          deb: ["Tonneau qui grossit puis explose : il tue la vague et blesse l'ennemi. Lance-le, attends, fais-le exploser.", "Le lancer loin de la vague : tu perds le contrôle de ta ligne."],
          adv: ["«Fût roulant» : [[waveclear]] et [[poke]] à charge. Pousse avec un seul fût, puis [[roam]].", "Fût en [[poke]] sur un ennemi mobile : il sort de la zone."],
          kw: ["A : vide la vague", "Fais-le grossir"]
        },
        Z: {
          deb: ["Tu bois : moins de dégâts, et ta prochaine attaque blesse autour. Utile contre un assassin.", "L'oublier quand l'ennemi te saute dessus."],
          adv: ["«Rage d'ivrogne» : réduction de dégâts contre le [[burst]] des assassins, auto renforcée pour finir la vague.", "Z en avance : il expire avant leur combo."],
          kw: ["Z : moins de dégâts", "Contre l'assassin"]
        },
        E: {
          deb: ["Charge qui étourdit. Au mid, sers-t'en pour arriver sur l'ennemi ou pour fuir.", "Charger quand il a son sort de fuite prêt."],
          adv: ["«Coup de bidon» : engage ou fuite ; avec Ceinture-roquette, deux dashes pour atteindre la [[backline]].", "E vers un mage avec Flash : il l'esquive."],
          kw: ["E : charge", "Engage ou fuite"]
        },
        R: {
          deb: ["Tonneau géant qui repousse : au mid, vise derrière l'ennemi pour le ramener vers toi et le finir.", "Le lancer sur un groupe au hasard."],
          adv: ["«Fût explosif» : [[burst]] et renvoi ; finis le combo en renvoyant la cible vers toi ou vers ton jungler.", "R pour les dégâts seuls : tu perds sa valeur de renvoi."],
          kw: ["R : ramène l'ennemi", "Finis-le ensuite"]
        }
      },
      links: {
        deb: "Tonneau <kbd>A</kbd> sur la vague. Quand l'ennemi s'approche, charge <kbd>E</kbd> (étourdi), tonneau, et ultime <kbd>R</kbd> derrière lui pour le finir.",
        adv: "Ceinture-roquette → E ([[stun]]) → A chargé → R derrière → Z + auto. A seul en [[waveclear]] pour [[roam]]."
      },
      combos: [
        { n: 'Burst', k: 'E A R', deb: "Charge, tonneau, ultime.", adv: "E, A, R : [[burst]] complet." },
        { n: 'Ceinture', k: 'E A R', deb: "Avec la Ceinture-roquette : fonce, charge, tonneau, ultime.", adv: "Ceinture, E, A, R." },
        { n: 'Vague', k: 'A Z AA', deb: "Tonneau sur la vague, boisson, attaque.", adv: "A, Z, auto : vague nettoyée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec ton tonneau."],
          ["Niveaux 4 à 6", "Pousse la vague et va aider une autre ligne."],
          ["Niveau 6", "Charge, tonneau, ultime : l'ennemi meurt."],
          ["Après 14:00", "Ultime derrière leur tireur pour le ramener vers ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[Waveclear]] A, [[sustain]] Tournée."],
          ["6 à 14", "[[Roam]] après un [[push]], combo E → A → R."],
          ["14 à 25", "Ceinture-roquette, [[pick]] des carries."],
          ["25+", "Zhonya après le combo."]
        ]
      },
      waves: [
        ["Pour bouger", "Un tonneau chargé vide la vague."],
        ["Contre un assassin", "Laisse la vague près de ta tour, Z prêt."],
        ["Avant un [[roam]]", "[[Push]] avec A, puis rivière."]
      ],
      spikes: {
        strong: "Niveau 6 et après Ceinture-roquette.",
        weak: "Contre les mages longue portée tôt.",
        list: [["Niveau 6", "R : burst"], ["Premier objet", "Deux engages", 3152], ["Deux objets", "Survit au focus", 3157], ["Trois objets", "Gros burst", 3089]]
      },
      matchups: {
        hard: [
          ["Syndra", "Elle a plus de portée et son E repousse et étourdit ta charge. Avance seulement quand son E est en recharge, sinon [[push]] et [[roam]]."],
          ["Xerath", "Il te [[poke]] de très loin et tu n'as pas de portée équivalente. [[Push]] avec A et [[roam]] plutôt que de forcer la [[lane]]."],
          ["Cassiopeia", "Son Z empêche ta charge de partir et elle gagne les combats longs. Échanges courts uniquement, et engage quand son Z est lancé."],
          ["Malzahar", "Son bouclier absorbe ton combo et son ultime te bloque après ta charge. Casse son bouclier avec A avant d'engager."],
          ["Viktor", "Son champ te ralentit et son laser te [[poke]]. Garde E pour fuir son étourdissement, et engage avec ton jungler."]
        ],
        easy: [
          ["Zed", "Ton Z réduit son [[burst]] et ton E l'étourdit quand il arrive avec son ultime : il repart sans te tuer."],
          ["Naafiri", "Ton E l'étourdit quand elle bondit, et ton tonneau tue ses chiens en zone avant qu'ils ne t'atteignent."],
          ["Katarina", "Ton E interrompt son ultime, et ton R l'éloigne de ses dagues."],
          ["Akali", "Ton tonneau touche dans son brouillard et ton E l'étourdit quand elle en sort."],
          ["Yasuo", "Ton E l'étourdit quand il dash sur un sbire, et ton R l'éloigne de toi."]
        ]
      },
      synergy: [
        ["Nocturne", "Il plonge sur un carry : ton R renvoie les autres pour l'isoler."],
        ["JarvanIV", "Son arène garde l'ennemi dans la zone de ton tonneau chargé."],
        ["Yasuo", "Ton R projette en l'air avant de repousser : il lance son ultime sur la zone."],
        ["Vi", "Son ultime ciblé et ta charge : deux engages sur la même cible."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur [[burst]]."],
        ["Contre des tanks", [3135], "Bâton du vide : perce leur résistance."],
        ["Pour plus de [[burst]]", [4645], "Flamme-ombre : finit les cibles basses."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Reste sur le côté. Ceinture et E sur le carry, A, puis R derrière lui pour le renvoyer vers ton équipe. Zhonya pour survivre.",
      mistakes: {
        deb: [
          ["Tonneau loin de la vague", "Tu perds ta ligne et ton or : tue les sbires d'abord."],
          ["Charge quand il a sa fuite", "Il l'esquive : attends qu'il utilise son saut ou son Flash."],
          ["Ultime sur un groupe au hasard", "Les ennemis sont dispersés : vise derrière celui que tu veux ramener."]
        ],
        adv: [
          ["Combo sans Zhonya prêt", "Toute leur équipe riposte : garde Zhonya pour la seconde après R."],
          ["[[Roam]] sans [[push]]", "Ta vague prend la tour : pousse avec un fût chargé d'abord."],
          ["R devant la cible", "Elle est poussée hors de ta portée : vise derrière elle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te taper de loin.", "Vide la vague avec ton tonneau et va aider une autre ligne."],
          ["Ils vont te sauter dessus.", "Bois <kbd>Z</kbd> pour prendre moins de dégâts, puis charge <kbd>E</kbd>."]
        ],
        adv: [
          ["Ils jouent des mages longue portée.", "[[Roam]] plutôt que [[trade]], et engage avec ton jungler."],
          ["Ils jouent des assassins.", "Z et E pour les arrêter à leur arrivée, Zhonya."]
        ]
      },
      compact: {
        deb: {
          early: ["Tonneau sur la vague", "Pousse et va aider", "Bois contre l'assassin"],
          mid: ["Charge, tonneau, ultime", "Aide les autres lignes"],
          late: ["Ultime derrière leur tireur", "Zhonya après"],
          keys: ["A vide la vague", "E étourdit", "R : vise derrière"]
        },
        adv: {
          early: ["Waveclear A", "Sustain Tournée", "Push puis roam"],
          mid: ["Ceinture-roquette en premier", "Combo E A R"],
          late: ["Pick des carries", "Zhonya après"],
          keys: ["Ceinture puis E", "R renvoie vers toi", "Z contre assassins"]
        }
      }
    }
  }
};
