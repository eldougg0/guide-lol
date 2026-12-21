const P_DEB = "Chaque sort qui touche <b>enflamme</b> l'ennemi. Au bout de 3 sorts sur la même cible, les flammes <b>explosent</b> et blessent tout autour.";

export default {
  id: 'Brand',
  roles: {
    mid: {
      identity: {
        deb: "Brand est un mage de feu. Tous ses sorts enflamment les ennemis, et si tu touches <b>3 fois</b> la même cible, elle explose et blesse ceux qui l'entourent. Sa boule <kbd>A</kbd> <b>étourdit</b> un ennemi déjà en feu. Il fait énormément de dégâts quand les ennemis sont groupés.",
        adv: "Mage de zone à dégâts en % : «Flammes» cumule trois fois puis explose en zone, «Brûlure» étourdit une cible déjà en flammes, et «Pyrolyse» rebondit entre les ennemis. Sa [[win condition]] : [[teamfight]] dans des espaces serrés où E et R se propagent, en [[poke]] avec Z avant. Il est fragile et sans mobilité."
      },
      spells: {
        P: {
          deb: [P_DEB + " Vise d'abord l'ennemi au milieu de son groupe.", "Toucher trois ennemis différents une fois chacun : aucune explosion. Concentre trois sorts sur une cible."],
          adv: ["«Flammes» : brûlure cumulable, explosion à 3 cumuls sur champion ou grand monstre. En mid, l'explosion sur l'adversaire touche aussi la vague : [[waveclear]] et [[poke]] en même temps.", "Lancer R sur une cible déjà à 3 cumuls : les rebonds priorisent les cibles pas encore pleines, la cible principale reçoit moins."],
          kw: ["3 sorts : explosion", "Concentre une cible"]
        },
        A: {
          deb: ["Ta boule de feu étourdit un ennemi <b>déjà en flammes</b>. Lance d'abord un autre sort, puis <kbd>A</kbd>.", "La lancer en premier : l'ennemi n'est pas en feu, pas d'étourdissement."],
          adv: ["«Brûlure» : [[stun]] seulement sur une cible en flammes. Ouvre avec E (ciblé, sûr) puis A : [[stun]] garanti tant que la cible ne sort pas de la ligne.", "A à travers la vague : bloqué par les sbires. Passe par un angle libre."],
          kw: ["A après un autre sort", "E puis A : stun"]
        },
        Z: {
          deb: ["Une colonne de flammes tombe sur une zone après un petit délai. Elle fait plus mal aux ennemis déjà en feu.", "La lancer sur un ennemi qui marche : il sort avant l'impact. Vise devant lui."],
          adv: ["«Colonne de flammes» : zone retardée, +25 % sur cible en flammes. En [[poke]], vise la position de [[last hit]] adverse ; en combat, lance-la en dernier pour le bonus.", "Z en premier sur une cible mobile : le délai la rate, et sans flammes le A ne étourdit pas."],
          kw: ["Z devant l'ennemi", "Z en dernier : bonus"]
        },
        E: {
          deb: ["Explosion ciblée sur un ennemi qui se propage aux ennemis proches. Ton sort le plus sûr : il touche toujours.", "La garder pour la fin : elle est idéale pour ouvrir le combat et enflammer la cible."],
          adv: ["«Conflagration» : ciblée, propagation doublée sur cible en flammes. E sur un sbire en feu à côté de l'adversaire propage sur lui sans t'exposer.", "E puis A sur une cible derrière ses sbires : le A est bloqué. E d'abord, A seulement avec une ligne libre."],
          kw: ["E : sûr, ouvre", "E sur sbire en feu"]
        },
        R: {
          deb: ["Une boule de feu rebondit jusqu'à 5 fois entre les ennemis (et toi). Énorme quand les ennemis sont groupés.", "La lancer sur un ennemi seul : elle rebondit sur toi et ne touche que lui deux fois."],
          adv: ["«Pyrolyse» : 5 rebonds, priorité aux champions en flammes pas encore à 3 cumuls, [[slow]] sur cible en flammes. Dans un groupe de 3+, chaque rebond déclenche des explosions en chaîne.", "R en 1v1 contre une cible pleine vie : la moitié des rebonds reviennent sur toi."],
          kw: ["R sur un groupe", "Rebonds en chaîne"]
        }
      },
      links: {
        deb: "Ouvre avec l'explosion <kbd>E</kbd> (toujours sûre), puis ta boule <kbd>A</kbd> étourdit l'ennemi en feu. La colonne <kbd>Z</kbd> tombe pendant l'étourdissement. Au 3e sort, il explose. Sur un groupe, ton ultime <kbd>R</kbd> rebondit partout.",
        adv: "E → A → Z : [[stun]] garanti et 3 cumuls, explosion. Sur un groupe, E → R : chaque rebond enflamme, le passif explose sur plusieurs cibles. Liandry et Rylai ajoutent brûlure et [[slow]] à chaque tick."
      },
      combos: [
        { n: 'Combo sûr', k: 'E A Z', deb: "Explosion <kbd>E</kbd>, boule <kbd>A</kbd> (étourdit), colonne <kbd>Z</kbd>.", adv: "E (flammes), A ([[stun]]), Z pendant le [[stun]] : 3 cumuls, explosion." },
        { n: 'Poke', k: 'Z E', deb: "Colonne <kbd>Z</kbd> sur l'ennemi qui récolte, puis explosion <kbd>E</kbd>.", adv: "Z sur le [[last hit]] adverse, E pour propager." },
        { n: 'Teamfight', k: 'E R Z A', deb: "Explosion <kbd>E</kbd> au milieu, ultime <kbd>R</kbd>, colonne <kbd>Z</kbd>, boule <kbd>A</kbd>.", adv: "E sur la cible centrale, R pour les rebonds, Z sur le groupe, A sur le plongeur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Colonne <kbd>Z</kbd> sur l'ennemi qui vient récolter. Garde <kbd>E</kbd> et <kbd>A</kbd> s'il saute sur toi."],
          ["Niveau 6", "Ton ultime tue vite quand l'ennemi est avec son jungler."],
          ["Après 14:00", "Va aux combats autour des objectifs : plus ils sont groupés, plus tu fais mal."],
          ["Fin de partie", "Reste derrière ton équipe, explosion puis ultime sur le groupe."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] avec Z, [[waveclear]] avec E sur un sbire en feu."],
          ["6 à 14", "[[Prio]] puis [[roam]] : R dans un [[skirmish]] de rivière."],
          ["14 à 25", "Liandry + Rylai : [[siege]] et objectifs."],
          ["25+", "Espaces serrés : E-R au centre."]
        ]
      },
      waves: [
        ["Pour la [[prio]]", "E sur un sbire en feu : la vague entière brûle."],
        ["Contre un assassin", "[[Freeze]] près de ta tour : garde E + A pour son entrée."],
        ["Avant un objectif", "Z + E sur la vague, puis rotation."]
      ],
      spikes: {
        strong: "Niveau 6 et Liandry : ses rebonds et brûlures font fondre les groupes.",
        weak: "Contre les assassins et quand A est en recharge.",
        list: [["Niveau 3", "E-A-Z : stun et explosion"], ["Niveau 6", "R sur groupe"], ["Premier objet", "Brûlure en % PV", 6653], ["Deux objets", "Slow continu", 3116]]
      },
      matchups: {
        hard: [
          ["Fizz", "Il saute par-dessus ton combo et te tue avant ton A. Garde A pour sa retombée et prends Zhonya tôt."],
          ["Zed", "Son ombre esquive ta colonne et il te [[burst]]. Garde E + A pour son retour d'ombre."],
          ["Kassadin", "Il saute sur toi et résiste aux dégâts magiques. Prends l'avance avant son 6."],
          ["Leblanc", "Elle te touche et repart avant ton combo. Garde E-A pour sa chaîne."],
          ["Yasuo", "Son mur bloque ta boule A. E (ciblé) d'abord, puis A quand le mur est tombé."]
        ],
        easy: [
          ["Viktor", "Il est lent et reste en zone : tes colonnes le touchent facilement."],
          ["Xerath", "Immobile : E puis A, il ne peut pas fuir sans dash."],
          ["Lux", "Elle est lente : Z sur sa position de [[last hit]]."],
          ["Malzahar", "Ton E casse son bouclier sans risque, puis A."],
          ["Ziggs", "Il [[poke]] mais tu le punis à l'approche avec E-A."]
        ]
      },
      synergy: [
        ["Amumu", "Son R immobilise le groupe : ton R rebondit sur tous."],
        ["Orianna", "Son R aspire : ton E et ton R se propagent au maximum."],
        ["JarvanIV", "Son arène garde le groupe serré pour tes rebonds."],
        ["Leona", "Elle immobilise : ta colonne touche à coup sûr."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : ta brûlure en % s'ajoute à ton passif."],
        ["Contre des plongeurs", [3116], "Sceptre de Rylai : chaque sort ralentit, ils n'arrivent pas jusqu'à toi."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : survis à leur [[burst]], tes brûlures continuent."],
        ["Contre de la RM", [3135], "Bâton du vide : tes brûlures sont magiques et longues."]
      ],
      teamfight: "Reste derrière ta [[frontline]]. E sur la cible au milieu du groupe, R pour les rebonds, Z sur le groupe, et garde A pour étourdir le premier plongeur.",
      mistakes: {
        deb: [
          ["Boule <kbd>A</kbd> en premier", "Elle n'étourdit que les ennemis en feu : lance d'abord <kbd>E</kbd>."],
          ["Ultime sur un ennemi seul", "Garde-le pour un groupe."],
          ["Colonne sur l'ennemi qui marche", "Vise devant lui."]
        ],
        adv: [
          ["A à travers la vague", "Passe par un angle libre."],
          ["R en 1v1", "Les rebonds reviennent sur toi."],
          ["Z en premier sur cible mobile", "Ouvre avec E."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te sauter dessus car tu es fragile.", "Garde <kbd>E</kbd> + <kbd>A</kbd> pour les étourdir."],
          ["Ils vont rester séparés.", "Cherche l'ennemi isolé avec ton combo."]
        ],
        adv: [
          ["Ils jouent dispersés pour réduire tes rebonds.", "Force les combats autour des objectifs serrés."],
          ["Ils [[dive]] sur toi.", "Rylai et Zhonya, E-A sur le premier."]
        ]
      },
      compact: {
        deb: {
          early: ["Colonne sur leur last hit", "E puis A : étourdit", "Garde E + A"],
          mid: ["Ultime sur un groupe", "Aide aux objectifs"],
          late: ["Derrière ton équipe", "E puis R au milieu"],
          keys: ["3 sorts : explosion", "A après un autre sort", "R sur plusieurs"]
        },
        adv: {
          early: ["Poke Z, waveclear E", "E sur sbire en feu", "Freeze contre assassin"],
          mid: ["Liandry + Rylai", "R en skirmish"],
          late: ["E-R au centre", "A sur le plongeur"],
          keys: ["E-A-Z : stun garanti", "Pas de R en 1v1", "Zhonya contre burst"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Brand tue les monstres très vite grâce à ses flammes : 3 sorts sur un grand monstre le font exploser sur tout le camp. Il ne se bat pas bien en duel au début, mais ses attaques de lignes font très mal avec son étourdissement.",
        adv: "Jungler AP de [[clear]] : l'explosion de «Flammes» sur les grands monstres nettoie les camps en un cycle. Sa [[win condition]] : [[farm]] rapide, [[gank]] avec E-A pour un [[stun]] fiable, puis [[teamfight]] de zone. Il n'a ni Châtiment renforcé utile en duel ni mobilité : il évite les [[invade]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Brand fait tout le tour de sa jungle : ses flammes explosent sur les monstres groupés. Il commence par le Red pour la brûlure.",
        adv: "[[Full clear|Clear]] Red → Krugs → Raptors (explosions de groupe) → Loups → Blue → Gromp, puis crabe. Brand atteint son niveau 4 très vite : premier [[gank]] après le crabe sur une lane poussée."
      },
      spells: {
        P: {
          deb: ["En jungle, 3 sorts sur le grand monstre d'un camp le font exploser : les petits monstres autour prennent aussi.", "Taper les petits monstres d'abord : l'explosion vient du grand."],
          adv: ["«Flammes» : sur les camps, 3 cumuls sur le grand monstre → explosion de zone qui [[clear]] le reste. Ton [[clear]] est l'un des plus rapides si tu tisses bien tes sorts.", "Gaspiller des sorts sur les petits monstres : plus de mana pour le camp suivant."],
          kw: ["3 sorts sur le grand", "Explosion nettoie le camp"]
        },
        A: {
          deb: ["En gank, ta boule <kbd>A</kbd> étourdit l'ennemi enflammé. Lance d'abord <kbd>E</kbd> sur lui.", "La lancer de loin dans la ligne : les sbires la bloquent."],
          adv: ["«Brûlure» : en [[gank]], ton seul [[CC]]. E puis A depuis un angle de rivière, sans sbires entre vous.", "A en premier : pas de [[stun]], la cible Flash."],
          kw: ["E puis A en gank", "Angle sans sbires"]
        },
        Z: {
          deb: ["Ta colonne tombe sur tout le camp : utilise-la pour tuer les monstres groupés.", "La lancer à côté du camp : vise le centre."],
          adv: ["«Colonne de flammes» : ton outil de [[clear]] et ton [[slow|poke]] d'approche. En [[gank]], lance-la pendant le [[stun]].", "La lancer avant le [[stun]] en [[gank]] : la cible sort de la zone."],
          kw: ["Z au centre du camp", "Z pendant le stun"]
        },
        E: {
          deb: ["Ton explosion ciblée se propage aux monstres et aux ennemis autour. En gank, c'est ton premier sort.", "La garder pour la fin du gank : ouvre avec elle."],
          adv: ["«Conflagration» : ouverture sûre de [[gank]] et propagation sur les camps. Sur un champion en flammes, elle touche aussi son voisin.", "E sur un monstre loin des autres : pas de propagation."],
          kw: ["E ouvre le gank", "Propagation au camp"]
        },
        R: {
          deb: ["En jungle, ton ultime fait gagner les combats à deux en bas : il rebondit entre les deux ennemis.", "Le garder pour un monstre : c'est pour les champions."],
          adv: ["«Pyrolyse» : en [[gank]] de botlane, les rebonds alternent entre les deux cibles. Ton meilleur outil de 2v2.", "R sur un seul ennemi isolé : il rebondit sur toi."],
          kw: ["R en gank bas", "Rebonds sur deux cibles"]
        }
      },
      links: {
        deb: "Dans la jungle, explosion <kbd>E</kbd>, colonne <kbd>Z</kbd> et boule <kbd>A</kbd> sur le grand monstre : il explose. En gank, <kbd>E</kbd> puis <kbd>A</kbd> étourdit, et l'ultime rebondit entre les deux ennemis du bas.",
        adv: "[[Clear]] : E-Z-A sur le grand monstre pour l'explosion. [[Gank]] : E (sûr) → A ([[stun]]) → Z → R en botlane. Liandry rend chaque camp et chaque combat plus long rentable."
      },
      combos: [
        { n: 'Gank', k: 'E A Z', deb: "Explosion <kbd>E</kbd>, boule <kbd>A</kbd>, colonne <kbd>Z</kbd>.", adv: "E depuis la rivière, A ([[stun]]), Z pendant le [[stun]]." },
        { n: 'Gank du bas', k: 'E A R', deb: "Explosion, boule, puis ultime entre les deux ennemis.", adv: "E, A, R : les rebonds alternent entre les deux bot." },
        { n: 'Camp', k: 'E Z A', deb: "Explosion, colonne et boule sur le grand monstre.", adv: "Trois cumuls sur le grand monstre : le camp explose." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Fais tout le tour de ta jungle en commençant par le Red."],
          ["Après le crabe", "Va aider une ligne où l'ennemi est avancé : explosion puis boule."],
          ["Niveau 6", "Aide le bas : ton ultime rebondit entre les deux ennemis."],
          ["Après 14:00", "Reste avec ton équipe pour les Dragons."]
        ],
        adv: [
          ["0 à 4", "[[Full clear|Clear]] rapide, évite le contact avec le jungler adverse."],
          ["4 à 6", "[[Gank]] les lanes poussées avec E-A."],
          ["6 à 14", "Botlane : R sur les deux, puis Dragon."],
          ["14+", "[[Teamfight]] de zone, Liandry + Rylai."]
        ]
      },
      pathing: [
        ["Contre un jungler fort en duel", "Évite son côté : tu perds tous les duels tôt. [[Farm]] à l'opposé."],
        ["Lanes gankables", "Celles qui poussent vers toi, sans Flash, avec un allié qui a du [[CC]]."],
        ["Avant un objectif", "[[Clear]] tes camps proches, puis rivière avec ton équipe."]
      ],
      spikes: {
        strong: "Niveau 4 (clear rapide) puis niveau 6 en botlane.",
        weak: "En duel contre les junglers physiques et contre les [[invade]].",
        list: [["Niveau 4", "Clear rapide"], ["Niveau 6", "R en gank bot"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Slow", 3116]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il [[invade]] ton Red au niveau 3 et gagne le duel. Balise à ton entrée de jungle, commence du côté opposé et appelle ta lane s'il entre."],
          ["XinZhao", "Sa charge te colle et tu n'as aucune fuite. Garde E-A pour le moment où il arrive : le [[stun]] coupe son enchaînement."],
          ["Graves", "Ses tirs à bout portant gagnent le duel et il [[clear]] aussi vite que toi. [[Crossmap]] : prends l'autre côté de la carte."],
          ["Kayn", "En forme bleue, il traverse les murs pour te [[burst]]. Gagne la partie avant sa transformation avec des [[ganks|gank]] tôt."],
          ["Nidalee", "Elle vole tes camps et te [[poke]] à la lance. Vision sur tes buffs et [[gank]] les lanes de son côté pour la forcer à revenir."]
        ],
        easy: [
          ["Karthus", "Il [[clear]] aussi vite mais n'a aucun [[CC]] : tes [[ganks|gank]] avec [[stun]] gagnent les lanes avant son 6."],
          ["Amumu", "Il attend le niveau 6 pour [[gank]] : profite de ta vitesse de [[clear]] pour [[gank]] deux fois avant lui."],
          ["Ivern", "Il ne se bat pas et ses camps libérés le rendent fort plus tard : [[gank]] tôt pour finir la partie avant."],
          ["Fiddlesticks", "Il est lent et fragile avant 6 : tes [[ganks|gank]] E-A punissent les lanes qu'il ne peut pas protéger."],
          ["Zac", "Son saut se voit venir : garde E-A pour sa retombée, et brûle ses morceaux avec Z pour l'empêcher de les ramasser."]
        ]
      },
      synergy: [
        ["Leona", "Elle immobilise l'ADC ennemi au moment où tu arrives : E-A-R sans risque d'esquive."],
        ["Amumu", "Son R immobilise le groupe : tes rebonds de R touchent tous les champions, les explosions s'enchaînent."],
        ["Orianna", "Son R aspire les ennemis au même point : ton E se propage sur tous."],
        ["Lissandra", "Son gel garde la cible immobile : la colonne Z touche malgré son délai."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure en % des PV qui accélère aussi ton [[clear]] sur les grands monstres."],
        ["Contre des plongeurs", [3116], "Sceptre de Rylai : chaque sort ralentit, tes [[ganks|gank]] ne ratent plus."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : sans dash, c'est ta seule défense contre un [[burst]] en jungle."],
        ["Contre de la RM", [3135], "Bâton du vide : tes brûlures durent longtemps, la pénétration s'applique à chaque tick."]
      ],
      teamfight: "Reste derrière ta [[frontline]], E sur le groupe, R, puis A sur le plongeur. Châtiment sur l'objectif en fin de combat.",
      mistakes: {
        deb: [
          ["Taper les petits monstres", "L'explosion vient du grand monstre : mets-lui tes 3 sorts, les petits meurent avec."],
          ["Arriver par derrière les sbires", "Ta boule s'arrête sur les sbires : arrive par la rivière, sur le côté de l'ennemi."],
          ["Te battre seul contre le jungler ennemi", "Tu n'as pas de fuite et tu perds les duels au début : évite-le et aide tes lignes."]
        ],
        adv: [
          ["A en premier en [[gank]]", "Sans flammes, pas de [[stun]] : la cible Flash. Ouvre avec E."],
          ["R sur une cible seule", "La moitié des rebonds reviennent sur toi : garde-le pour un 2v2."],
          ["Mana gâchée sur les petits monstres", "Ton [[clear]] dépend de la mana : 3 sorts sur le grand, puis autos."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont entrer dans ta jungle.", "Balise à l'entrée et fais tes camps de l'autre côté."],
          ["Ils vont te sauter dessus.", "Garde explosion et boule."]
        ],
        adv: [
          ["Le jungler adverse [[invade]] parce que tu perds les duels.", "Vision à tes entrées et [[farm]] du côté opposé ; appelle tes lanes avec la [[prio]]."],
          ["Ils jouent dispersés pour éviter tes rebonds.", "Cherche le [[pick]] isolé avec E-A depuis le [[brouillard de guerre]]."]
        ]
      },
      compact: {
        deb: {
          early: ["3 sorts sur le grand monstre", "Tout le tour, Red d'abord", "Évite les duels"],
          mid: ["Gank : E puis A", "Ultime en bas"],
          late: ["Derrière ton équipe", "E puis R au milieu"],
          keys: ["E puis A : étourdit", "Explosion sur camp", "R sur deux ennemis"]
        },
        adv: {
          early: ["Full clear rapide", "Gank lane poussée", "Évite l'invade"],
          mid: ["R en botlane", "Liandry contre les tanks"],
          late: ["E-R au centre", "Rylai contre dive"],
          keys: ["E ouvre le gank", "Pas de R en 1v1", "Vision à l'entrée"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Brand fait des dégâts énormes depuis l'arrière. Ta colonne <kbd>Z</kbd> touche le tireur et le support ennemis quand ils sont proches, et ta boule <kbd>A</kbd> étourdit. Tu ne protèges pas : tu tues.",
        adv: "Support à dégâts : «Colonne de flammes» [[poke]] la botlane adverse sur chaque [[last hit]], et «Pyrolyse» rebondit entre les deux bot. Sa [[win condition]] : user la lane au [[poke]] puis [[all-in]] au niveau 6 avec E-A-R. Liandry et Rylai sont achetés comme en mid."
      },
      spells: {
        P: {
          deb: [P_DEB + " En bas, les deux ennemis sont souvent proches : l'explosion touche les deux.", "Disperser tes sorts sur les sbires : tu pousses la ligne et voles l'or de ton tireur."],
          adv: ["«Flammes» : en botlane, les cumuls sur l'ADC explosent sur son support. Évite de toucher la vague : tu [[push]] et tu exposes ton ADC.", "Explosion sur la vague par erreur : vague [[push]], [[gank]] facile pour l'ennemi."],
          kw: ["Explosion touche les deux", "Évite la vague"]
        },
        A: {
          deb: ["En bas, garde ta boule pour étourdir l'ennemi qui saute sur ton tireur.", "La gaspiller : sans elle, tu ne peux pas te défendre."],
          adv: ["«Brûlure» : en défense, E puis A sur l'[[engage]] adverse ({c:Leona}, {c:Nautilus}).", "A en [[poke]] : tu n'as plus de [[CC]] pour l'engage."],
          kw: ["A contre leur engage", "Pas de A en poke"]
        },
        Z: {
          deb: ["Ton sort principal en bas : colonne sur le tireur ennemi quand il vient finir un sbire.", "La lancer sur la vague : tu voles l'or de ton tireur."],
          adv: ["«Colonne de flammes» : max en premier, [[poke]] sur chaque [[last hit]] adverse, en évitant de tuer les sbires.", "La spammer sans mana pour l'[[all-in]]."],
          kw: ["Z sur leur last hit", "Max Z en premier"]
        },
        E: {
          deb: ["Explosion ciblée : sur l'ennemi qui s'approche, ou sur un sbire à côté d'un ennemi pour le toucher.", "L'utiliser sur la vague seule : tu pousses."],
          adv: ["«Conflagration» : ouvre l'[[all-in]] (sûr), ou propage depuis un sbire en flammes près de l'ADC.", "La propager sur la vague entière : [[push]] involontaire."],
          kw: ["E ouvre l'all-in", "Pas sur la vague seule"]
        },
        R: {
          deb: ["En bas, ton ultime rebondit entre le tireur et le support ennemis.", "La lancer quand ton tireur est loin : les ennemis survivent."],
          adv: ["«Pyrolyse» : 2v2 parfait, les rebonds alternent. Au niveau 6 avec ton ADC, c'est souvent un double kill.", "R sur une cible seule : rebonds sur toi."],
          kw: ["R sur les deux du bas", "Niveau 6 : all-in"]
        }
      },
      links: {
        deb: "En bas : colonne <kbd>Z</kbd> pour fatiguer, puis explosion <kbd>E</kbd>, boule <kbd>A</kbd> (étourdit) et ultime <kbd>R</kbd> qui rebondit entre les deux ennemis.",
        adv: "Z [[poke]], E-A ouvre l'[[all-in]], R finit le 2v2. Garde A en défense contre les supports d'engage. Mandat impérial n'est pas nécessaire : tes dégâts suffisent."
      },
      combos: [
        { n: 'Poke', k: 'Z', deb: "Colonne <kbd>Z</kbd> sur le tireur ennemi qui finit un sbire.", adv: "Z sur le [[last hit]] adverse, sans toucher la vague." },
        { n: 'All-in', k: 'E A Z R', deb: "Explosion, boule, colonne, ultime.", adv: "E, A ([[stun]]), Z, R : double kill au 6." },
        { n: 'Défense', k: 'E A', deb: "Explosion puis boule sur l'ennemi qui saute sur ton tireur.", adv: "E-A sur l'engage adverse." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Colonne sur le tireur ennemi quand il récolte. Ne touche pas les sbires."],
          ["Niveaux 4 à 6", "Garde la boule pour te défendre."],
          ["Niveau 6", "Explosion, boule, colonne, ultime : souvent les deux ennemis meurent."],
          ["Après 14:00", "Reste derrière ton équipe et brûle les groupes."]
        ],
        adv: [
          ["0 à 6", "Max Z, [[poke]] sans [[push]]."],
          ["6 à 14", "[[All-in]] avec R, Liandry."],
          ["14 à 25", "[[Teamfight]] autour des Dragons."],
          ["25+", "E-R au centre, A sur le plongeur."]
        ]
      },
      waves: [
        ["Pour ne pas pousser", "Ne touche pas la vague : vise les champions."],
        ["Avant un [[all-in]]", "Laisse la vague près de ta tour."],
        ["Après un kill", "Pousse avec ton ADC et rentrez."]
      ],
      spikes: {
        strong: "Niveau 6 : R en 2v2. Premier objet : dégâts énormes.",
        weak: "Contre les supports d'engage : il est fragile.",
        list: [["Niveau 2", "Z + E : poke"], ["Niveau 6", "R : double kill"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Slow", 3116]]
      },
      matchups: {
        hard: [
          ["Leona", "Son engage te colle et tu meurs sans fuite. Garde E-A pour l'instant où elle arrive : ton [[stun]] coupe son enchaînement."],
          ["Nautilus", "Son crochet t'attire au contact. Reste derrière tes sbires et lance Z depuis l'abri de la vague."],
          ["Blitzcrank", "Un seul grappin et tu meurs : ne sors jamais de derrière la vague, et [[poke]] seulement quand son A est en recharge."],
          ["Pyke", "Il disparaît et te harponne depuis un buisson. Garde E-A pour son arrivée et pose une balise dans le buisson."],
          ["Rakan", "Il entre et ressort avec ses sauts. Garde E-A pour le second saut, quand il revient vers son ADC."]
        ],
        easy: [
          ["Soraka", "Ses soins ne suivent pas ta brûlure : Z sur l'ADC, Liandry, et ses soins lui coûtent sa vie."],
          ["Sona", "Fragile et lente : Z sur elle à chaque fois qu'elle s'avance, puis all-in au 6."],
          ["Yuumi", "Elle reste accrochée : ton Z use l'ADC, et R rebondit entre lui et Yuumi."],
          ["Nami", "Ton Z porte plus loin que ses sorts : [[poke]], et esquive sa bulle de côté."],
          ["Janna", "Elle ne fait pas de dégâts et son bouclier ne bloque pas ta brûlure : [[poke]] sans arrêt."]
        ]
      },
      synergy: [
        ["MissFortune", "Ton [[stun]] garde les ennemis dans son ultime, ton R rebondit sur les mêmes cibles."],
        ["Jhin", "Son immobilisation à distance garde la cible dans ta colonne."],
        ["Varus", "Sa chaîne immobilise les deux bot : ta colonne et ton R touchent les deux."],
        ["Ashe", "Son R étourdit de loin : ta colonne tombe sur une cible immobile."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure en % des PV sur chaque Z en ligne."],
        ["Contre des plongeurs", [3116], "Sceptre de Rylai : chaque sort ralentit le plongeur qui vise ton ADC."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu es leur cible prioritaire, il te sauve du premier [[burst]]."],
        ["Contre de la RM", [3135], "Bâton du vide : tes dégâts sont ta seule contribution, ne les laisse pas tomber."]
      ],
      teamfight: "Reste derrière. E sur le groupe, R, Z, et A pour le plongeur.",
      mistakes: {
        deb: [
          ["Toucher les sbires", "Tes sorts tuent la vague : tu voles l'or de ton tireur et tu pousses la ligne."],
          ["Gaspiller ta boule", "Sans boule, tu ne peux pas étourdir l'ennemi qui saute sur toi : garde-la."],
          ["Avancer devant ton tireur", "Tu es fragile : un crochet ou un saut te tue. Reste derrière la vague."]
        ],
        adv: [
          ["[[Push]] involontaire", "Une explosion sur la vague la fait [[crash]] : ton ADC perd sa position de [[freeze]]."],
          ["A en [[poke]]", "Sans A, tu n'as plus de [[CC]] contre leur engage."],
          ["R sur une seule cible", "Les rebonds reviennent sur toi : attends que les deux bot soient proches."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te sauter dessus.", "Garde explosion et boule."],
          ["Ils vont se cacher derrière leurs sbires.", "Colonne sur leur position."]
        ],
        adv: [
          ["Leur support [[engage]] sur toi, la cible la plus fragile.", "E-A sur son arrivée, puis recule derrière ton ADC."],
          ["Ils plongent sur ton ADC sous sa tour.", "Rylai, et A sur le premier plongeur : ta tour finit le travail."]
        ]
      },
      compact: {
        deb: {
          early: ["Colonne sur le tireur", "Pas de sbires", "Garde la boule"],
          mid: ["Ultime sur les deux", "E-A-Z-R au 6"],
          late: ["Derrière ton équipe", "Brûle les groupes"],
          keys: ["Z sur leur last hit", "A contre engage", "R sur les deux"]
        },
        adv: {
          early: ["Max Z", "Poke sans push", "A en défense"],
          mid: ["All-in au 6", "Liandry contre les tanks"],
          late: ["E-R au centre", "Rylai contre dive"],
          keys: ["Évite la vague", "E ouvre", "Zhonya contre burst"]
        }
      }
    }
  }
};
