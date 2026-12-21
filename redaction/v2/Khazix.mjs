export default {
  id: 'Khazix',
  roles: {
    jungle: {
      identity: {
        deb: "Kha'Zix est un chasseur du Néant. Il est terrible contre un ennemi <b>seul</b> : quand une cible n'a aucun allié autour d'elle, ses coups font beaucoup plus mal. Il gagne en tuant les ennemis qui se promènent seuls dans la jungle ou sur les côtés, puis en disparaissant avant que les autres arrivent.",
        adv: "Assassin de [[skirmish]] : «Menace invisible» marque les cibles isolées, et chaque sort fait plus contre elles. Sa [[win condition]] : des [[pick]] répétés sur les junglers et les [[backline]] qui se séparent, en [[snowball]] grâce aux évolutions de «Assaut du Néant» (niveaux 6, 11, 16). Il perd les combats frontaux à 5 contre une équipe qui reste groupée et [[peel]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Kha'Zix fait le tour complet de sa jungle en commençant par le Red : le buff rouge t'aide à tuer les camps vite. Ensuite, il cherche le crabe et les ennemis seuls.",
        adv: "[[Full clear|Clear]] départ Red pour finir niveau 4 côté Blue, avec le crabe le plus proche de la lane qui a la [[prio]]. Kha'Zix n'a pas de [[CC]] fiable avant ses évolutions : le niveau 3 [[gank]] n'a de sens que sur une lane qui a déjà un [[CC]]."
      },
      spells: {
        P: {
          deb: ["Quand personne de l'équipe ennemie ne te voit (buisson, brouillard), ta prochaine attaque sur un champion fait plus mal et le <b>ralentit</b>. Arrive toujours par un chemin caché.", "Arriver en courant au milieu de la rivière, visible de loin : l'ennemi te voit venir et tu perds ce bonus."],
          adv: ["«Menace invisible» se recharge à chaque fois que tu sors de la vision ennemie : un buisson entre deux échanges suffit. Le ralentissement sur l'auto d'ouverture rend ton [[gank]] sans Flash possible.", "La marque d'isolement disparaît dès qu'une autre unité de l'équipe ennemie est à côté de la cible (un sbire suffit). Ne lance pas ton [[burst]] avant que la marque soit visible."],
          kw: ["Caché : coup renforcé","Hors vision : auto + slow"]
        },
        A: {
          deb: ["Ton coup de griffe principal. Contre un ennemi seul (une marque apparaît sur lui), il fait <b>énormément</b> de dégâts. Garde-le pour le champion, pas pour les sbires.", "L'utiliser sur la mauvaise cible pendant un combat : s'il n'y a pas de marque, tu fais beaucoup moins de dégâts."],
          adv: ["«Goût de la peur» est ton [[burst]] principal. Évolution «Griffes de faucheur» : portée augmentée et recharge réduite sur cible isolée — souvent la première évolution pour les duels et les [[invade]].", "Le lancer avant l'auto d'ouverture : l'auto renforcée par le passif + A, c'est ton plus gros dégât, dans cet ordre."],
          kw: ["A sur l'ennemi seul","Burst sur cible isolée"]
        },
        Z: {
          deb: ["Tu lances des piques à distance. Si tu es dans l'explosion, elles te <b>soignent</b> : lance-les sur le monstre que tu tapes pour te soigner dans la jungle.", "Le lancer de trop loin sur un camp : tu n'es pas dans l'explosion, donc tu ne te soignes pas."],
          adv: ["«Pique du Néant» : soin si tu es dans l'explosion, [[poke]] à distance sinon. Évolution «Batterie de piques» : 3 piques en cône, ralentissement et révélation des champions touchés 2 s — le choix contre les ennemis qui se cachent dans les buissons, ou pour enchaîner sans Flash.", "C'est un [[skillshot]] qui s'arrête sur le premier ennemi : un sbire devant ta cible bloque le ralentissement."],
          kw: ["Z sur toi : soin","Soin, poke, skillshot bloqué"]
        },
        E: {
          deb: ["Tu sautes sur une zone et blesses les ennemis où tu retombes. C'est ton moyen d'arriver sur la cible… ou de t'enfuir.", "Sauter <b>pour arriver</b> quand tu n'as pas d'autre moyen de partir : tu restes coincé au milieu d'eux. Avant le niveau 6, garde parfois ton saut pour fuir."],
          adv: ["«Bond» : [[engage]] et [[disengage]] à la fois. Évolution «Ailes évolutives» : portée augmentée et recharge réinitialisée sur [[kill]] ou assistance — elle transforme un [[pick]] en plusieurs dans un [[skirmish]].", "Sans évolution, 20 s de recharge au niveau 1 : un E pour entrer = pas de sortie. Engage avec l'auto + A depuis l'invisibilité quand c'est possible, garde E pour la fin du combat."],
          kw: ["Garde E pour fuir","Engage ou sortie, reset ailes"]
        },
        R: {
          deb: ["Tu deviens <b>invisible</b> un court instant et tu cours plus vite. Ça recharge aussi ton attaque spéciale du passif. Et à chaque niveau de ce sort (6, 11, 16), tu choisis une <b>amélioration</b> pour un autre sort.", "L'utiliser uniquement pour fuir : c'est aussi ton meilleur moyen d'arriver sur un ennemi sans qu'il te voie."],
          adv: ["«Assaut du Néant» : invisibilité + vitesse, déclenche «Menace invisible». Utilise-le au milieu du combat pour [[reset]] le passif, faire rater les [[skillshot]] et repositionner sur un ennemi isolé. Évolution «Occultation adaptative» : invisibilité plus longue et une utilisation de plus.", "Lancer R avant le combat pour arriver : tu perds ta seule fenêtre d'invisibilité au moment où les sorts ennemis volent. Arrive caché par le [[brouillard de guerre]], garde R pour le milieu du combat."],
          kw: ["R : invisible, recommence","R mid-combat : reset passif"]
        }
      },
      links: {
        deb: "Tout tourne autour d'un ennemi <b>seul</b> : ton passif le ralentit, ton <kbd>A</kbd> le blesse fort, ton <kbd>Z</kbd> te soigne, et ton <kbd>R</kbd> te rend invisible pour recommencer. Chaque fois que tu gagnes un niveau de <kbd>R</kbd>, tu améliores un sort : choisis d'abord <kbd>A</kbd> ou <kbd>E</kbd>.",
        adv: "Boucle de combat : auto renforcée (passif) → A sur cible isolée → Z pour le soin et le ralentissement → R pour [[reset]] le passif → auto + A à nouveau. Ordre d'évolution courant : A ou E au 6 (A pour les duels, E pour les [[reset]] en [[skirmish]]), puis l'autre au 11, Z ou R au 16 selon la vision et les [[CC]] ennemis."
      },
      combos: [
        { n: 'Chasse à la cible isolée', k: 'AA A Z E', deb: "Arrive caché, tape une fois (coup renforcé), puis <kbd>A</kbd>, <kbd>Z</kbd>, et saute <kbd>E</kbd> pour finir ou pour partir.", adv: "Auto d'ouverture depuis le [[brouillard de guerre]] (passif : dégâts + ralentissement), A isolé, Z, E pour achever ou pour sortir." },
        { n: 'Disparaître au milieu du combat', k: 'R AA A', deb: "Au milieu du combat : <kbd>R</kbd> pour disparaître, puis retape avec ton coup renforcé et <kbd>A</kbd>.", adv: "R pendant l'échange : les [[skillshot]] ennemis ratent, le passif se recharge, puis auto + A sur la cible devenue isolée." },
        { n: 'Enchaîner les kills', k: 'E A E', deb: "Avec l'amélioration des ailes : quand un ennemi meurt, ton saut <kbd>E</kbd> est tout de suite prêt. Saute sur le suivant.", adv: "Avec «Ailes évolutives» : le [[kill]] réinitialise E → saute sur la cible suivante, A, et ressors avec E si un autre [[kill]] tombe." }
      ],
      plan: {
        deb: [
          ["0:55 à 3:00", "Fais tout ton tour de jungle en commençant par le Red, puis le crabe. Ne va pas aider une ligne avant d'avoir tes 3 sorts."],
          ["3:00 à 6:00", "Cherche les ennemis seuls : le jungler ennemi dans sa jungle, ou un ennemi trop avancé dans sa ligne. Évite les combats à 2 contre 1."],
          ["Niveau 6", "Choisis ton amélioration (<kbd>A</kbd> pour les duels, ou <kbd>E</kbd> pour enchaîner). Tu es maintenant un vrai chasseur : va chercher les ennemis isolés."],
          ["Après 14:00", "Reste autour des objectifs, caché sur le côté. Attaque l'ennemi qui s'écarte de son groupe, jamais le groupe entier."]
        ],
        adv: [
          ["0 à 3:30", "[[Full clear|Clear]] départ Red, [[track]] l'ouverture adverse (quel buff il a pris, où il apparaît à 3:00) pour prévoir son [[pathing]]."],
          ["3:30 à 6", "[[Invade]] le jungler adverse sur le côté où tes laners ont la [[prio]] : un 1v1 sur cible isolée dans son camp est ton meilleur [[tempo]]. Sinon [[gank]] les lanes qui ont un [[CC]]."],
          ["6 à 14", "Première évolution → [[snowball]] : [[counter-jungle]] et [[pick]] autour des Larves et du Dragon. Chaque [[kill]] doit se convertir en objectif ou en camp volé."],
          ["14+", "Joue sur le [[flank]] du [[teamfight]], invisible : attends la première dépense de [[CC]] ennemie et finis la [[backline]] isolée. Hors des objectifs, chasse les [[split pushers|split push]]."]
        ]
      },
      pathing: [
        ["Contre un jungler qui [[scale|scaling]]", "[[Invade]] dès 3:30 sur son côté ennemi faible : vole ses camps, ton passif rend chaque 1v1 favorable."],
        ["Lanes gankables", "Priorité aux lanes avec [[CC]] et aux ennemis sans Flash ou avec une [[vague|wave management]] trop avancée : ton [[burst]] a besoin d'un ralentissement pour finir."],
        ["Contre un jungler fort en duel", "[[Crossmap]] : fais tes camps à l'opposé de lui, aide les lanes de ton côté, et ne te bats que s'il est bas en vie."],
        ["Avant un objectif", "Sois dans la rivière 45 s avant, invisible dans un buisson : le jungler ennemi qui vient seul poser sa vision est ta cible."]
      ],
      spikes: {
        strong: "Niveau 3 en duel de jungle, puis de 6 à 25 minutes : chaque évolution et chaque [[kill]] augmentent son [[snowball]]. Énorme contre les équipes qui se dispersent.",
        weak: "Face à une équipe groupée qui [[peel]] (personne n'est jamais isolé), et contre les tanks. En fin de partie si tu es derrière : ton [[burst]] ne tue plus.",
        list: [["Niveau 3", "Duel fort sur cible isolée"], ["Niveau 6", "Première évolution : chasse"], ["Premier objet", "Vitesse pour chasser les isolés", 3142], ["Niveau 11", "Deuxième évolution"]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il est plus fort que toi en début de partie et peut se replier avec ses sauts. Ne l'affronte pas avant le niveau 6 ; [[crossmap]] et [[track]] ses [[gank]]."],
          ["XinZhao", "Il gagne les duels courts et te projette au corps à corps. Évite le 1v1 avant tes premiers objets, aide plutôt tes lanes."],
          ["Elise", "Elle te punit avant le niveau 6 et sa forme humaine peut t'immobiliser. Joue loin d'elle en début de partie et rattrape-toi par le [[farm]]."],
          ["Rengar", "Lui aussi joue sur les cibles isolées : il ne faut jamais être seul toi-même. Pose des balises dans ta jungle et reste près de tes alliés."],
          ["Graves", "Il nettoie vite ses camps et gagne les duels à courte portée avec son fusil. Ne l'[[invade]] pas seul ; joue plutôt les [[gank]]."]
        ],
        easy: [
          ["Karthus", "Très faible en duel au début : [[invade]] son côté de jungle dès le niveau 3 et vole ses camps."],
          ["Fiddlesticks", "Il ne peut pas te tenir tête en duel tôt. Repère sa jungle avec une balise et viens finir ses camps."],
          ["Shyvana", "Elle veut [[farm]] tranquillement : chaque [[invade]] la retarde et ton passif gagne les 1v1."],
          ["Amumu", "Il ne fait pas de dégâts sur un seul ennemi au début : prends l'initiative dans sa jungle et reste hors de portée de son ultime, qui t'immobiliserait au milieu du saut."],
          ["Ivern", "Il n'a pas de dégâts pour se défendre seul : chaque camp que tu lui voles le retarde beaucoup."]
        ]
      },
      synergy: [
        ["Syndra", "Son étourdissement à distance immobilise la cible pendant que tu arrives caché : ton passif + A finissent."],
        ["Lissandra", "Une [[prio]] mid forte et du [[CC]] : vous [[invade]] ensemble et elle t'offre des cibles immobiles."],
        ["Nautilus", "Un support qui [[roam]] avec un [[CC]] sûr : ses [[gank]] botlane et tes [[burst]] tuent avant que le Flash sorte."],
        ["Orianna", "Mid avec [[prio]] et ultime de zone : pendant qu'elle tient le groupe, tu nettoies ceux qui sortent du combat."]
      ],
      builds: [
        ["Beaucoup de [[CC]] ou de [[burst]] sur toi", [3814, 3111], "Manteau de la nuit bloque un sort pendant ton saut : tu arrives sur la cible sans être arrêté par le premier [[CC]]."],
        ["Beaucoup d'armure ou de tanks", [6694], "Rancune de Serylda : pénétration d'armure, et ses ralentissements t'aident à finir les cibles."],
        ["Gros dégâts magiques", [3156], "Gueule de Malmortius : protection contre les mages qui te tuent pendant ton saut."],
        ["Contre les soins", [3123, 6609], "Marque du bourreau tôt (800 PO), puis Épée dentelée chimico-punk : coupe les soins des cibles que tu chasses."]
      ],
      teamfight: "Ne commence jamais le combat. Reste sur un [[flank]], hors de vision, et attends que l'ennemi utilise ses [[CC]] sur ton [[frontline]]. Puis saute sur la [[backline]] qui s'est écartée, R pour disparaître pendant leur riposte, et ressors avec E si un [[kill]] tombe. Si personne n'est isolé, protège tes carrys plutôt que de forcer.",
      mistakes: {
        deb: [
          ["Sauter sur un groupe", "Tes dégâts sont énormes sur un ennemi <b>seul</b> et faibles sur un groupe. Si deux ennemis sont ensemble, n'y va pas."],
          ["Arriver visible", "Si l'ennemi te voit arriver, il recule et tu perds ton coup renforcé. Passe par les buissons et le brouillard."],
          ["Oublier de choisir l'amélioration", "Au niveau 6, 11 et 16, un bouton apparaît sur tes sorts : clique dessus (ou monte <kbd>R</kbd>) pour améliorer un sort. Sans ça, tu restes faible."],
          ["Sauter pour arriver, sans sortie", "Avant le niveau 6, ton saut met longtemps à revenir. S'il te faut ton saut pour arriver, tu n'en auras plus pour fuir."]
        ],
        adv: [
          ["Forcer le [[teamfight]] de face", "Kha'Zix ne gagne pas un 5v5 frontal. Sans cible isolée, joue la [[vision]] et le [[peel]] jusqu'à la première faute ennemie."],
          ["R en ouverture", "Le R d'entrée gaspille l'invisibilité ; le R au milieu du combat [[reset]] le passif et fait rater les [[skillshot]]."],
          ["Évolution au hasard", "Choisis selon la partie : A pour les 1v1 et le [[counter-jungle]], E pour les [[skirmish]] à plusieurs, Z contre les invisibles, R pour la survie contre beaucoup de [[CC]]."],
          ["Ignorer les [[CC]] ennemis", "Un seul [[CC]] pendant ton saut = mort. Attends que l'ennemi isolé ait utilisé son Flash ou son sort de défense."]
        ]
      },
      enemy: {
        deb: [
          ["Les ennemis vont rester groupés pour ne jamais être seuls.", "Ne les attaque pas en groupe : fais tes camps, et attends que l'un d'eux s'éloigne."],
          ["Ils vont poser des balises dans leur jungle pour te voir arriver.", "Prends le «Brouilleur oraculaire» (l'objet gratuit qui enlève les balises) et passe par un autre chemin."],
          ["Ils vont garder leur sort qui immobilise pour le moment où tu sautes.", "Attends qu'ils l'aient utilisé sur un allié avant de sauter."]
        ],
        adv: [
          ["Ils jouent groupés et posent de la [[vision]] défensive.", "Joue le [[tempo]] : [[counter-jungle]], objectifs, et [[pick]] sur ceux qui posent la vision."],
          ["Ils gardent un [[CC]] ou un bouclier pour ton saut.", "[[Bait]] le [[CC]] avec un ralentissement à distance (Z) ou attends son utilisation sur ton [[frontline]]."],
          ["Leur jungler t'[[invade]] tôt.", "[[Track]] son départ, ward ta jungle, et fais venir tes laners s'ils ont la [[prio]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Tour complet, départ Red", "Crabe puis cherche un isolé", "Jamais 2 contre 1"],
          mid: ["Améliore un sort au 6", "Chasse les ennemis seuls"],
          late: ["Cache-toi sur le côté", "Attends qu'un ennemi s'écarte"],
          keys: ["Seul ennemi = gros dégâts", "Arrive caché, jamais visible", "Garde E pour fuir"]
        },
        adv: {
          early: ["Track le départ adverse", "Invade côté prio", "Gank seulement les lanes CC"],
          mid: ["Évolution A ou E", "Pick autour des objectifs"],
          late: ["Flank, attends leurs CC", "R au milieu du combat"],
          keys: ["Cible isolée uniquement", "R pour reset le passif", "Pas de teamfight de face"]
        }
      }
    }
  }
};
