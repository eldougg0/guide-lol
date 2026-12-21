export default {
  id: 'Syndra',
  roles: {
    mid: {
      identity: {
        deb: "Syndra est une mage qui pose des <b>sphères noires</b> au sol, puis les envoie sur les ennemis. Ses sorts se combinent : une sphère poussée par son <kbd>E</kbd> <b>étourdit</b> l'ennemi qu'elle touche. Elle gagne en tuant un ennemi d'un seul coup avec son ultime, qui lance toutes ses sphères à la fois.",
        adv: "Mage de contrôle à [[burst]] ciblé : «Déchaînement de puissance» envoie toutes les sphères présentes sur une cible, et «Transcendance» améliore chaque sort au fil des niveaux et des dégâts infligés. Sa [[win condition]] : [[prio]] mid grâce à la [[poke]] et au [[waveclear]], puis [[pick]] des carrys avec l'étourdissement à distance (A → E) et le R."
      },
      spells: {
        P: {
          deb: ["Rien à faire : en gagnant des niveaux et en blessant des ennemis, tu améliores tes sorts tout seul. Plus tu touches l'ennemi, plus vite tes sorts deviennent forts.", "Rester loin sans jamais toucher l'ennemi : tu améliores tes sorts beaucoup moins vite."],
          adv: ["«Transcendance» : les éclats viennent des niveaux et des dégâts sur les ennemis. A gagne une charge, Z des dégâts bruts, E une zone plus large qui ralentit tout, et R finit par tuer d'office une cible sous un seuil de PV.", "Jouer passive en ligne retarde tes améliorations : la [[poke]] sur le champion n'est pas qu'un [[trade]], c'est ta progression."],
          kw: ["Touche l'ennemi : sorts améliorés","Dégâts = éclats = upgrades"]
        },
        A: {
          deb: ["Tu poses une sphère à distance qui blesse l'ennemi. La sphère reste au sol quelques secondes : elle sert ensuite à tes autres sorts. C'est ton sort principal pour tuer les sbires et taper l'ennemi.", "Lancer <kbd>A</kbd> pile sur l'ennemi qui bouge : la sphère apparaît avec un petit délai. Vise un peu <b>devant</b> lui, là où il va."],
          adv: ["«Sphère noire» : délai à l'apparition, donc vise la trajectoire, pas la position. Chaque sphère au sol ajoute une sphère au R : prépare 2-3 sphères avant un [[all-in]].", "Spam A sur la vague contre un [[roam]] ennemi : tu [[push]] mais ta mana part. Garde toujours la mana d'un A + E pour te défendre."],
          kw: ["Vise devant lui","Délai : vise la trajectoire"]
        },
        Z: {
          deb: ["Tu attrapes une sphère (ou un sbire ennemi) et tu la lances : ça blesse et <b>ralentit</b>. Astuce : lance <kbd>A</kbd>, puis attrape cette même sphère avec <kbd>Z</kbd> pour la relancer.", "Appuyer une seule fois et oublier : il faut appuyer <b>deux fois</b>, une fois pour attraper, une fois pour lancer."],
          adv: ["«Force de la volonté» : prends la sphère d'un A récent ou un sbire ennemi et relance-la (dégâts + ralentissement). Le ralentissement prépare le A → E ; en [[waveclear]], attraper un sbire et le lancer dans la vague tue les sbires bas.", "Lancer la sphère du Z loin de toi juste avant le R : une sphère qui disparaît, c'est une sphère de moins dans l'ultime."],
          kw: ["Attrape puis relance","Relance la sphère du A"]
        },
        E: {
          deb: ["Tu repousses les ennemis et tes sphères devant toi. Un ennemi touché par une sphère poussée est <b>étourdi</b> (il ne peut plus bouger). C'est ton sort pour te défendre quand on saute sur toi.", "Lancer <kbd>E</kbd> sans sphère devant toi : tu repousses, mais tu n'étourdis personne. Pose d'abord une sphère avec <kbd>A</kbd>."],
          adv: ["«Dispersion des faibles» : le combo A → E (E lancé juste après A, pendant l'apparition de la sphère) projette la sphère sur toute la longueur et étourdit. C'est ton [[disengage]] contre le [[dive]] et ton outil de [[pick]] à distance.", "Utiliser E pour la [[poke]] en ligne contre un assassin : sans lui, le prochain [[all-in]] te tue. Contre un plongeur, E est réservé à la défense."],
          kw: ["Sphère devant, puis E","A puis E : stun"]
        },
        R: {
          deb: ["Tu envoies toutes tes sphères sur un seul ennemi. Plus il y a de sphères, plus ça fait mal : pose-en avec <kbd>A</kbd> juste avant.", "Lancer l'ultime sur un ennemi encore en pleine vie et sans sphère au sol : il survit, et ton sort met longtemps à revenir."],
          adv: ["«Déchaînement de puissance» : dégâts proportionnels au nombre de sphères. Séquence : A, A (deuxième charge avec «Transcendance»), Z, puis R. Une fois amélioré par le passif, il tue d'office sous un seuil de PV : garde-le pour finir.", "R sur un tank ou sur la [[frontline]] : tu dépenses ton [[burst]] sur la mauvaise cible. R = carry ou cible isolée."],
          kw: ["2 sphères avant R","Sphères au sol = dégâts"]
        }
      },
      links: {
        deb: "Tous tes sorts tournent autour des sphères : <kbd>A</kbd> en pose une, <kbd>Z</kbd> la relance, <kbd>E</kbd> la pousse pour <b>étourdir</b>, et <kbd>R</kbd> les envoie toutes. Avant un gros sort, pose toujours une ou deux sphères.",
        adv: "La ressource de Syndra, c'est le nombre de sphères au sol. A → E (étourdissement), A → Z (relance la même sphère), A + A + Z → R ([[burst]] maximal). En [[trade]], le Z sur un sbire garde tes sphères pour le combo défensif ; en [[all-in]], toutes les sphères vont dans le R."
      },
      combos: [
        { n: 'Étourdir à distance', k: 'A E', deb: "Pose une sphère avec <kbd>A</kbd> et appuie tout de suite sur <kbd>E</kbd> : la sphère part loin et étourdit l'ennemi touché.", adv: "A → E immédiat ([[animation cancel]] : E lancé pendant l'apparition de la sphère), portée maximale : ton [[pick]] et ton [[disengage]]." },
        { n: 'Tuer en un seul coup', k: 'A E Z A R', deb: "<kbd>A</kbd> puis <kbd>E</kbd> pour étourdir, <kbd>Z</kbd> pour ralentir, encore <kbd>A</kbd>, puis <kbd>R</kbd> : toutes les sphères partent sur lui.", adv: "A → E (stun), Z pendant le stun, A pour ajouter une sphère, R : [[burst]] maximal sur un carry. Avec Flash devant si la cible est hors de portée du A → E." },
        { n: 'Petit échange en ligne', k: 'A Z', deb: "<kbd>A</kbd> sur l'ennemi, puis attrape la même sphère avec <kbd>Z</kbd> et relance-la sur lui.", adv: "A puis Z sur la même sphère : deux touches de [[poke]] pour une sphère, sans dépenser E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Tue les sbires avec <kbd>A</kbd> et tape l'ennemi quand il s'approche des sbires. Garde toujours <kbd>E</kbd> si l'ennemi peut sauter sur toi."],
          ["Niveau 6", "Avec ton ultime, tu peux tuer l'ennemi d'un coup s'il a moins de la moitié de sa vie : <kbd>A</kbd>, <kbd>E</kbd>, <kbd>A</kbd>, <kbd>R</kbd>."],
          ["6:00 à 14:00", "Tue vite ta vague de sbires, puis va aider en bas (Dragon) ou en haut. Reviens tout de suite après."],
          ["Après 14:00", "Reste derrière ton équipe. Cherche l'ennemi qui s'approche trop et étourdis-le avec <kbd>A</kbd> + <kbd>E</kbd>."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] à chaque [[last hit]] ennemi, [[push]] avec A + Z et garde la mana d'un A → E. Contre un assassin, garde la vague au milieu pour couper ses [[roam]]."],
          ["6 à 14", "[[Hard push]] puis rotation rivière : ta [[prio]] permet à ton jungler de jouer en premier. Un R + A → E sur la [[botlane]] après un [[crash]] mid vaut un Dragon."],
          ["14 à 25", "[[Siege]] avec la [[poke]] de zone et le contrôle des sorties de [[brouillard de guerre]] : A → E dans les buissons avant d'y entrer."],
          ["25+", "Ton R achève : reste en [[backline]], laisse ton [[frontline]] engager, garde A → E pour le plongeur et R pour le carry qui entre dans ta portée."]
        ]
      },
      waves: [
        ["Contre un assassin (Zed, Fizz…)", "Garde la vague au milieu ou chez toi : [[push]] seulement quand il n'est plus là, sinon il te [[dive]] après ton [[waveclear]]."],
        ["Contre un mage qui [[scale|scaling]]", "[[Hard push]] à chaque vague et [[poke]] : chaque sbire perdu sous sa tour le retarde."],
        ["Avant un Dragon ou les Larves", "[[Crash]] la vague 40 s avant, puis rotation : tu arrives avant ton adversaire."],
        ["Avant de rentrer", "[[Hard push]] avec A + Z + E sur la vague, [[back]] au moment du [[crash]] : tu ne perds aucun sbire."]
      ],
      spikes: {
        strong: "Dès le niveau 3 (premier A → E) et surtout de 6 à 20 minutes : son R + étourdissement tue un carry seul. Très forte en [[siege]] grâce à la [[poke]].",
        weak: "Contre les plongeurs quand E est en recharge, et avant d'avoir sa mana en ligne. En fin de partie, son R ne tue plus les tanks.",
        list: [["Niveau 3", "Premier A + E : stun"], ["Niveau 6", "R : tue à mi-vie"], ["Premier objet", "Burst qui tue les fragiles", 6655], ["2 objets", "One-shot des carrys", 4645]]
      },
      matchups: {
        hard: [
          ["Fizz", "Son saut le rend intouchable un instant : il esquive ton R et ton étourdissement. Garde E pour la fin de son saut, puis frappe."],
          ["Kassadin", "Il résiste à tes dégâts magiques et devient plus fort que toi plus tard. [[Poke]] fort avant le niveau 6 et prends l'avantage avant qu'il ne te dépasse."],
          ["Yasuo", "Son mur de vent bloque les sphères de ton ultime. Attends qu'il l'ait utilisé avant de lancer R."],
          ["Zed", "Il évite ton combo avec son ombre et son ultime. Garde A + E pour l'instant où il revient vers toi, et achète Sablier de Zhonya tôt."],
          ["Galio", "Il bloque une partie des dégâts magiques et peut rejoindre une autre ligne avec son ultime. Pousse ta vague pour le garder au mid, et préviens tes alliés quand il disparaît."]
        ],
        easy: [
          ["Annie", "Sa portée est courte : tape-la avec A dès qu'elle approche des sbires. Reste hors de portée de son Flash + ultime quand son étourdissement est chargé."],
          ["Veigar", "Il est faible au début et ses sorts sont lents : pousse et tape-le pour qu'il ne puisse pas récolter."],
          ["TwistedFate", "Faible en ligne : pousse ta vague pour l'empêcher de se déplacer vers les autres lignes, et préviens dès qu'il lance son ultime."],
          ["AurelionSol", "Il a besoin de temps pour devenir fort : [[poke]] et [[push]] sans arrêt pour le retarder."],
          ["Ryze", "Il a moins de portée que toi et a besoin de temps pour devenir fort : [[poke]] à chaque fois qu'il s'approche d'un sbire, et [[push]] pour le garder sous sa tour."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son ultime enferme les ennemis : tes sphères ne ratent plus et l'étourdissement touche à coup sûr."],
        ["Vi", "Son ultime ne peut pas être évité : tu enchaînes A → E pendant qu'elle bloque la cible."],
        ["Sejuani", "Son ultime gèle une cible à distance : ton R arrive pendant qu'elle ne peut rien faire."],
        ["Amumu", "Ses [[CC]] de zone regroupent les ennemis immobiles : A → E touche plusieurs cibles d'un coup."]
      ],
      builds: [
        ["Contre les assassins AD", [3157], "Sablier de Zhonya en deuxième objet : tu survis au [[dive]] le temps que ton E revienne."],
        ["Contre beaucoup de [[CC]] ou de [[pick]]", [3102, 3111], "Voile de la banshee bloque le sort qui ouvre le combat sur toi."],
        ["Contre la résistance magique", [3135], "Bâton du vide dès qu'un ennemi achète de la résistance magique : tes dégâts restent utiles."],
        ["Contre les soins", [3165], "Morellonomicon coupe les soins des cibles que tu touches avec tes sphères."]
      ],
      teamfight: "Place-toi derrière ton [[frontline]], à la limite de portée de ton A. Ton premier objectif n'est pas de tuer mais de [[zoner|zone]] : A → E sur le premier qui s'avance (ou qui plonge sur toi). Garde R pour le carry qui se retrouve à portée ou pour achever une cible basse. Ne t'avance jamais pour lancer R : laisse la cible venir à toi.",
      mistakes: {
        deb: [
          ["E sans sphère devant", "Pose toujours une sphère avec <kbd>A</kbd> avant <kbd>E</kbd> : sans sphère, ton <kbd>E</kbd> repousse mais n'étourdit pas."],
          ["L'ultime sans préparation", "Pose 2 sphères avant <kbd>R</kbd> : avec plus de sphères, ton ultime fait beaucoup plus mal."],
          ["Oublier de défendre", "Si l'ennemi peut sauter sur toi, garde <kbd>E</kbd> pour le repousser. Ne t'en sers pas juste pour taper."],
          ["Rester au mid toute la partie", "Après avoir tué ta vague, va aider aux Dragons : Syndra est très utile avec son étourdissement."]
        ],
        adv: [
          ["Rotation sans [[crash]]", "Bouger sans avoir poussé : tu perds la vague et ton adversaire arrive avec la [[prio]]. [[Push]] d'abord, puis rotation."],
          ["A → E trop court", "Le E doit partir pendant l'apparition de la sphère : trop tard, la sphère part de sa position et la portée chute."],
          ["R sur le tank", "Ton R est un [[burst]] mono-cible : il doit tuer un carry, pas faire des dégâts sur un tank."],
          ["Mana gaspillée avant le niveau 6", "Spam A sur la vague sans [[poke]] le champion : pas de progression de «Transcendance» et pas de mana pour le [[all-in]]."]
        ]
      },
      enemy: {
        deb: [
          ["Les ennemis vont sauter sur toi pour te tuer de près.", "Garde <kbd>E</kbd> pour eux, et reste derrière tes alliés."],
          ["Ils vont se cacher derrière leurs sbires pour bloquer ton étourdissement.", "Lance ton <kbd>A</kbd> + <kbd>E</kbd> sur les côtés, là où il n'y a pas de sbires."],
          ["Leurs assassins vont attendre que tu utilises <kbd>E</kbd>.", "Après avoir utilisé <kbd>E</kbd>, recule jusqu'à ce qu'il revienne."]
        ],
        adv: [
          ["[[Dive]] sur toi dès que E est en recharge.", "Ne lance jamais E en [[poke]] contre un plongeur ; Zhonya tôt et place-toi derrière ton [[frontline]]."],
          ["[[Roam]] pendant que tu [[push]].", "Préviens dès qu'il disparaît, garde une balise sur le côté de son [[roam]] et suis-le si ta vague est poussée."],
          ["Ils sortent de la portée de ta [[poke]] et attendent le late.", "Convertis ta [[prio]] en objectifs (Larves, Dragon) avant qu'ils ne [[scale|scaling]]."]
        ]
      },
      compact: {
        deb: {
          early: ["A sur sbires et ennemi", "Garde E si ennemi saute"],
          mid: ["Pousse puis aide au Dragon", "A + E pour étourdir"],
          late: ["Reste derrière ton équipe", "R sur l'ennemi fragile"],
          keys: ["Sphère d'abord, puis E", "2 sphères avant R", "E pour te défendre"]
        },
        adv: {
          early: ["Poke sur chaque last hit", "Mana pour A + E toujours"],
          mid: ["Crash puis rotation", "Prio mid, joue le Dragon"],
          late: ["A + E sur le plongeur", "R achève le carry"],
          keys: ["A + E = stun", "Sphères au sol = dégâts R", "Pas de E en poke"]
        }
      }
    }
  }
};
