export default {
  id: 'Malphite',
  roles: {
    top: {
      identity: {
        deb: "Malphite est un tank fait de roche : plus il a d'<b>armure</b>, plus il est solide <b>et</b> plus il tape fort. Il gagne la partie avec un seul bouton : son ultime <kbd>R</kbd>, une charge qui <b>projette en l'air</b> tous les ennemis groupés. Ton travail : survivre en ligne, puis réussir une bonne charge dans les grands combats.",
        adv: "Tank à engage instantané : «Force indomptable» est un [[CC]] de zone imparable une fois lancé, et «Choc au sol» scale sur l'armure. Sa [[win condition]] : un R sur 3+ cibles en [[teamfight]] ou un [[pick]] sur un carry isolé, suivi par une équipe à dégâts de zone. Il [[counter]] les champions AD à auto-attaques, mais subit les dégâts magiques et les dégâts bruts."
      },
      spells: {
        P: {
          deb: ["Ton bouclier gris absorbe les premiers coups. Il revient tout seul si personne ne te touche pendant quelques secondes : recule un peu avant d'échanger pour l'avoir plein.", "Échanger sans bouclier : tu prends tous les dégâts d'un coup. Regarde ta barre de vie : s'il n'y a plus de gris, attends."],
          adv: ["«Bouclier de granit» (10 % des PV max) gagne des [[trade]] contre la [[poke]] : force l'ennemi à le casser avec un sbire ou un sort, puis réengage quand il est en recharge à lui et rechargé chez toi.", "Le bouclier ne revient que si tu n'es pas touché : en ligne contre un champion à distance, chaque auto le casse. Joue derrière la vague pour le garder."],
          kw: ["Bouclier gris : recule pour recharger","Bouclier 10 % : trade quand plein"]
        },
        A: {
          deb: ["Tu lances un éclat à distance qui <b>vole la vitesse</b> de l'ennemi : lui va plus lentement, toi plus vite. Parfait pour finir un sbire loin de toi ou pour rattraper quelqu'un qui fuit.", "Le lancer en boucle dès le début : il coûte beaucoup de mana et tu te retrouves sans rien quand l'ennemi attaque."],
          adv: ["«Éclat sismique» : [[poke]] ciblée sans [[skillshot]] et vol de vitesse 3 s. Sert à [[last hit]] sous tour, à coller une cible avant R, ou à [[disengage]] en volant la vitesse d'un poursuivant.", "Coût 70-90 de mana au niveau 1-5 : 3 A et ta mana est vide. Avant le premier [[back]], garde-en toujours assez pour A + E."],
          kw: ["A : finis les sbires lointains","Poke + vol de vitesse"]
        },
        Z: {
          deb: ["Pendant quelques secondes, tes coups font des ondes de choc devant toi : ils touchent aussi les ennemis derrière ta cible. Active-le juste avant de taper.", "L'activer quand tu ne peux pas taper : il ne fait rien tout seul, il faut attaquer pendant qu'il est actif."],
          adv: ["«Coup de tonnerre» : les auto-attaques produisent des ondes en cône pendant la durée. Place-toi pour que l'onde traverse la cible et la [[backline]] derrière elle ; aussi le meilleur outil de [[waveclear]] avec E.", "Ne le lance pas avant R : la charge prend du temps et l'effet tourne dans le vide. Ordre correct : R, puis Z au sol."],
          kw: ["Z puis tape : ondes","Cône d'auto-attaques, waveclear"]
        },
        E: {
          deb: ["Tu frappes le sol autour de toi : ça fait des dégâts (plus forts avec ton armure) et les ennemis <b>tapent plus lentement</b> pendant un moment. Utilise-le quand l'ennemi te frappe au corps à corps.", "Le lancer trop loin de l'ennemi : la zone est autour de toi, il faut être collé à lui."],
          adv: ["«Choc au sol» : dégâts magiques selon ton armure + réduction de vitesse d'attaque. C'est ton outil de [[peel]] contre l'ADC qui tape ton carry, et ta raison de gagner les duels contre les auto-attaqueurs.", "Le garder pour le farm alors que l'ennemi engage : sans E, un {c:Tryndamere} ou un {c:Jax} redevient gagnant. En [[matchup]] AD, E est ton bouton défensif d'abord."],
          kw: ["E quand ils te tapent","Coupe la vitesse d'attaque"]
        },
        R: {
          deb: ["Tu fonces vers un endroit et tu <b>projettes en l'air</b> tous les ennemis à l'arrivée. Personne ne peut t'arrêter pendant la charge. C'est le sort qui fait gagner les combats.", "Le gâcher pour tuer un seul ennemi en ligne juste avant un Dragon : ton équipe va se battre sans lui. Si un objectif arrive dans moins d'une minute, garde-le."],
          adv: ["«Force indomptable» : vise le point qui touche le plus de cibles, idéalement la [[backline]] groupée ou le passage étroit d'un mur. Lance-le du [[brouillard de guerre]] ou d'un buisson : l'ennemi ne peut pas s'écarter avant la projection.", "Charger le [[frontline]] seul alors que ton équipe est loin : tu meurs projeté au milieu de 5 sans suivi. Le R vaut ce que vaut le [[follow-up|engage]] de ton équipe."],
          kw: ["Charge sur plusieurs ennemis","Engage AoE depuis le brouillard"]
        }
      },
      links: {
        deb: "Ton armure rend ton <kbd>E</kbd> plus fort : chaque objet d'armure te rend plus solide <b>et</b> plus dangereux. Après ta charge <kbd>R</kbd>, enchaîne tout de suite <kbd>E</kbd> : les ennemis encore au sol tapent moins vite pendant que tes alliés arrivent.",
        adv: "R → E est l'enchaînement clé : la réduction de vitesse d'attaque tombe pendant que la cible est encore projetée, puis Z transforme chaque auto en dégâts de zone. A avant R colle une cible mobile (vol de vitesse) pour que la charge ne rate pas ; en ligne, A puis E au contact force des [[trade]] courts où le passif absorbe la riposte."
      },
      combos: [
        { n: 'Engage de combat', k: 'R E Z AA A', deb: "Charge <kbd>R</kbd> au milieu des ennemis, puis tout de suite <kbd>E</kbd>, ensuite <kbd>Z</kbd> et tape. Garde <kbd>A</kbd> pour celui qui s'enfuit.", adv: "R au centre du groupe, E à l'atterrissage (réduction de vitesse d'attaque sur toute la zone), Z + auto pour le cône, A pour coller le carry qui [[flanke|flank]] hors de la zone." },
        { n: 'Engage avec Flash', k: 'FL R E', deb: "Flash pour te placer sur le côté des ennemis, puis <kbd>R</kbd> tout de suite et <kbd>E</kbd> à l'arrivée.", adv: "Flash pour changer l'angle (contourner le [[frontline]] ou un mur), R immédiat : la charge part d'une position que l'ennemi ne surveillait pas. E à l'atterrissage." },
        { n: 'Échange en ligne', k: 'A AA E', deb: "<kbd>A</kbd> pour ralentir l'ennemi, avance, tape une fois, puis <kbd>E</kbd> et recule.", adv: "A vole la vitesse, auto + E dans la fenêtre de vol : [[trade]] court gagné grâce au passif, puis recul avant la riposte des sbires." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Ton but : <b>ne pas mourir</b> et récolter. Finis les sbires lointains avec <kbd>A</kbd>, reste derrière tes sbires pour garder ton bouclier gris, et rentre dès que tu n'as plus de mana."],
          ["Niveau 6", "Tu as ta charge <kbd>R</kbd>. Si ton adversaire a moins de la moitié de sa vie et que ton jungler est proche, charge-le. Sinon, garde-la pour le prochain Dragon ou les Larves."],
          ["Après 14:00", "Va aux combats autour des Dragons et du Baron. Tu n'as pas besoin de tuer : il faut juste réussir une charge sur plusieurs ennemis."],
          ["Fin de partie", "Reste avec ton équipe, cache-toi dans un buisson ou derrière un mur, et attends que les ennemis se regroupent pour charger."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] défensif : A pour les [[last hit]] hors de portée, E sur la vague seulement si la mana le permet. Contre un [[lane bully]] à distance, [[freeze]] devant ta tour et laisse-le venir dans la portée de ton jungler."],
          ["6 à 14", "R = menace permanente : [[slow push]] puis [[roam]] mid avec Téléportation ou à pied par la rivière avant les Larves et le premier Dragon. Un R sur deux cibles dans la rivière vaut plus qu'un kill en ligne."],
          ["14 à 25", "Rejoins le groupe avant chaque objectif : ton R ne vaut rien seul au top. [[Split push]] seulement si ton R est en recharge et que la vision couvre tes flancs."],
          ["25+", "Joue au [[flank]] avec vision : une bonne charge depuis le [[brouillard de guerre]] sur la [[backline]] gagne la partie. Contre une équipe qui reste dispersée, garde R pour [[peel]] la plongée sur ton carry."]
        ]
      },
      waves: [
        ["Contre un champion à distance", "[[Freeze]] devant ta tour : il doit s'avancer pour farmer, ton jungler a un angle de [[gank]], et ton passif n'est pas cassé par sa [[poke]]."],
        ["Contre un AD au corps à corps", "Tu gagnes les [[trade]] avec E : laisse la vague venir légèrement chez toi et punis chaque auto-attaque sur les sbires."],
        ["Avant un objectif (Larves, Dragon)", "[[Slow push]] deux vagues puis [[crash]] : ton adversaire perd des sbires s'il te suit, tu arrives le premier avec R prêt."],
        ["Après le niveau 6", "Pousse vite avec Z + E (le combo de [[waveclear]]), puis [[roam]] : ta menace de R mid est ta meilleure source de [[tempo]]."]
      ],
      spikes: {
        strong: "Dès le niveau 6 et à chaque objectif : R vaut un [[engage]] gratuit. Énorme contre les équipes à auto-attaques et en fin de partie quand l'ennemi se regroupe.",
        weak: "Niveaux 1-5 contre les mages et les dégâts bruts, et sans mana. Faible si l'ennemi joue dispersé ou si ton équipe n'a pas de dégâts de zone pour suivre.",
        list: [["Niveau 6", "R : premier [[gank]] ou [[roam]] mid"], ["Premier objet", "E fait mal, trades gagnés", 3068], ["Niveau 11", "R revient plus vite"], ["2 objets d'armure", "Intuable par les ADC", 3110]]
      },
      matchups: {
        hard: [
          ["Mordekaiser", "Ses dégâts sont magiques : ton armure ne compte pas, et son ultime t'isole de ton équipe. Joue sous ta tour, prends Sandales de Mercure, garde R pour le [[teamfight]]."],
          ["Sylas", "Il peut voler ton R et l'utiliser contre ton équipe. Ne gaspille pas R en ligne quand son ultime est prêt ; [[trade]] seulement quand ses chaînes sont en recharge."],
          ["Kennen", "À distance et en dégâts magiques : il casse ton bouclier sans approcher. [[Freeze]] près de ta tour, achète de la résistance magique tôt et appelle ton jungler."],
          ["Gwen", "Ses dégâts magiques et bruts traversent ton armure. Sandales de Mercure, résistance magique, et ne l'engage jamais quand elle est pleine vie : [[farm]] et deviens utile ailleurs."],
          ["Vladimir", "Il se soigne et ses dégâts sont magiques : tu ne le tues pas en ligne. Laisse-le [[farm]], prends l'avantage en [[roam]] grâce à ton R."]
        ],
        easy: [
          ["Tryndamere", "Il ne vit que d'auto-attaques : E coupe sa vitesse d'attaque, l'armure réduit ses coups critiques. Coques en acier et il ne gagne plus un seul échange."],
          ["Jax", "Sa contre-attaque esquive tes auto-attaques : pendant qu'elle tourne, recule ou utilise A, puis E et tape quand elle est finie."],
          ["Yasuo", "Son mur de vent bloque ton A, mais pas ton E ni ton R. Ses dégâts sont physiques et critiques : Coques en acier, armure, et E dès qu'il dash sur toi."],
          ["Riven", "Ses dégâts sont physiques et elle doit rester collée : E au moment où elle enchaîne ses sorts, puis recule pendant sa recharge."],
          ["Olaf", "Il doit te taper longtemps : E et ton armure le rendent inoffensif. Méfie-toi seulement de son ultime, qui ignore ton R : ne l'engage pas pendant celui-ci."]
        ]
      },
      synergy: [
        ["Yasuo", "Son ultime a besoin d'ennemis en l'air : ton R lui en donne plusieurs d'un coup."],
        ["Orianna", "Elle pose sa balle sur toi avant ta charge : son ultime part de l'endroit où tu atterris."],
        ["MissFortune", "Son ultime de zone fait le maximum sur des ennemis immobilisés : ta projection les garde dedans."],
        ["Amumu", "Deux [[CC]] de zone à la suite : son ultime enchaîne juste après ta projection, l'ennemi ne peut plus rien faire."]
      ],
      builds: [
        ["Beaucoup d'AD et d'auto-attaques", [3110, 3143, 3047], "Cœur gelé et Présage de Randuin réduisent la vitesse d'attaque ou les critiques : tu deviens le pire cauchemar des ADC, et ton E scale avec."],
        ["Beaucoup de dégâts magiques", [3111, 4401, 2504], "Ton armure ne sert à rien contre eux : Sandales de Mercure, puis résistance magique. Ton E fera un peu moins de dégâts, c'est le prix à payer pour survivre."],
        ["Contre les soins", [3075], "Cotte épineuse applique l'anti-soin quand on te frappe, et c'est de l'armure : parfait pour toi."],
        ["Ton équipe manque de dégâts, ennemis fragiles", [6655, 3157, 3089], "Malphite AP : ton R devient un one-shot sur la [[backline]]. Seulement si l'ennemi a peu de tanks et que ton équipe a déjà une [[frontline]]."]
      ],
      teamfight: "Place-toi sur un [[flank]] couvert par la vision. Attends que l'ennemi utilise ses sorts de [[disengage]] ou se regroupe sur un objectif, puis R sur le centre de la [[backline]]. Après l'atterrissage : E pour couper l'ADC, Z sur la cible la plus proche, puis [[peel]] ton carry. Contre une équipe qui plonge, garde R pour projeter les plongeurs autour de ton ADC.",
      mistakes: {
        deb: [
          ["Charger seul", "Tu charges avec <kbd>R</kbd> alors que tes alliés sont loin : tu projettes tout le monde… et tu meurs seul. Vérifie que ton équipe est à côté avant de charger."],
          ["Vider ta mana au début", "<kbd>A</kbd> coûte cher. Au début, garde toujours assez de mana pour <kbd>A</kbd> et <kbd>E</kbd>, sinon tu ne peux plus te défendre."],
          ["Acheter de l'armure contre des mages", "L'armure ne protège que des attaques physiques. Si l'ennemi qui te tue est un mage, achète Sandales de Mercure et un objet de résistance magique."],
          ["Utiliser R pour un seul ennemi avant un objectif", "Si le Dragon ou le Baron arrive dans moins d'une minute, garde ta charge pour le combat qui va avoir lieu."]
        ],
        adv: [
          ["R sur le [[frontline]] par réflexe", "Projeter le tank ne gagne rien si la [[backline]] reste libre. Vise la position qui touche le carry, quitte à contourner."],
          ["R visible", "Charger depuis une zone éclairée donne une demi-seconde à l'ennemi pour se disperser. Engage depuis le [[brouillard de guerre]], un buisson ou après un Flash."],
          ["Full armure contre une compo mixte", "Si deux des trois carrys ennemis sont AP, ton E ne compense pas : passe sur Force de la nature ou Rookern kaénique, sinon tu exploses avant d'atteindre la [[backline]]."],
          ["Oublier le [[peel]]", "R en premier n'est pas obligatoire : contre une compo de [[dive]], le meilleur R est celui qui protège ton ADC."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester écartés les uns des autres pour que ta charge ne touche qu'un seul ennemi.", "Attends qu'ils se regroupent : autour d'un Dragon, dans un passage étroit, ou quand ils attaquent un allié."],
          ["Leurs mages vont te taper de loin en ligne pour te garder affaibli.", "Reste derrière tes sbires et achète de la résistance magique tôt."],
          ["Ils vont attendre que ta charge soit utilisée pour attaquer.", "Si ton <kbd>R</kbd> est en recharge, recule : ils savent que tu n'as plus rien."]
        ],
        adv: [
          ["Ils jouent dispersés et en [[poke]] pour neutraliser R.", "Force le regroupement avec la vision et les objectifs, ou cherche un [[pick]] sur une cible isolée."],
          ["Ils [[track]] ton R et engagent juste après.", "Annonce ton R à ton équipe ; quand il est en recharge, joue [[peel]] avec E et laisse ton équipe [[disengage]]."],
          ["Leur top te [[zoner|zone]] avec des dégâts magiques.", "Résistance magique tôt, [[freeze]] près de ta tour, et deviens utile par le [[roam]] plutôt qu'en ligne."]
        ]
      },
      compact: {
        deb: {
          early: ["A sur les sbires lointains", "Garde mana pour A + E", "Recule sans bouclier gris"],
          mid: ["R prêt avant chaque Dragon", "Charge plusieurs ennemis, pas un"],
          late: ["Cache-toi, attends le groupe", "R puis E tout de suite"],
          keys: ["R sur plusieurs ennemis", "E contre ceux qui tapent", "Armure contre l'AD seulement"]
        },
        adv: {
          early: ["Freeze contre lane à distance", "Trade A puis E court", "Pas de R avant objectif"],
          mid: ["Slow push puis roam mid", "R du brouillard de guerre"],
          late: ["Flank, R sur la backline", "Peel si compo de dive"],
          keys: ["R vise la backline groupée", "E coupe les auto-attaqueurs", "RM si deux carrys AP"]
        }
      }
    }
  }
};
