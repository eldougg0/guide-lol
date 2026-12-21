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
    },
    mid: {
      identity: {
        deb: "Au mid, Malphite joue en <b>magicien</b> : il achète des objets de dégâts magiques. Son éclat <kbd>A</kbd> harcèle de loin et vole la vitesse de l'ennemi. Son ultime <kbd>R</kbd> fonce sur un groupe et le <b>projette en l'air</b> en faisant énormément de dégâts d'un coup.",
        adv: "Malphite AP : «Éclat sismique» sert de [[poke]] ciblé contre les mages, et «Force indomptable» devient un [[burst]] de zone capable de tuer la [[backline]] à l'impact. Il reste solide grâce à «Bouclier de granit». Sa [[win condition]] : survivre à la ligne au A, [[roam]] au niveau 6, puis un R qui touche plusieurs carrys en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Un bouclier de pierre absorbe les premiers dégâts. Il revient si personne ne te touche pendant quelques secondes. Recule un peu pour le récupérer.", "Rester au contact du mage : ton bouclier ne revient pas."],
          adv: ["«Bouclier de granit» : [[shield]] selon tes PV max, rechargé hors dégâts. Il absorbe un [[poke]] adverse si tu recules entre deux échanges.", "Échanger sans bouclier : tu perds la ligne au mid."],
          kw: ["Bouclier de pierre", "Revient si épargné"]
        },
        A: {
          deb: ["Tu envoies un éclat sur un ennemi : il prend des dégâts et tu lui voles de la vitesse. Au mid, c'est ton harcèlement principal.", "Le gâcher sur un sbire quand le mage est à portée : tu perds ton harcèlement."],
          adv: ["«Éclat sismique» : ciblé, dégâts magiques, vol de [[MS]]. Avec tes objets AP, il fait vraiment mal : [[poke]] chaque fois que le mage vient [[last hit]].", "A spammé sans mana pour R ensuite : ta charge ne part pas."],
          kw: ["A : éclat ciblé", "Harcèle le mage"]
        },
        Z: {
          deb: ["Tes attaques font des dégâts en cône devant toi pendant quelques secondes. Utile pour tuer la vague.", "L'utiliser contre le mage : il ne reste pas au contact, garde-le pour la vague."],
          adv: ["«Coup de tonnerre» : ondes de choc en cône sur tes autos. Ton [[waveclear]] au mid avec E.", "Z avant que la vague arrive : les ondes sont perdues."],
          kw: ["Z : coups en cône", "Pour la vague"]
        },
        E: {
          deb: ["Tu frappes le sol autour de toi : dégâts, et les ennemis attaquent plus lentement. Après ton ultime, il ajoute des dégâts au groupe projeté.", "Le lancer loin des ennemis : personne n'est touché."],
          adv: ["«Choc au sol» : dégâts selon ton armure et ton AP, réduction d'AS. R → E pour le [[burst]] de zone.", "E avant R : les ennemis ne sont pas encore groupés, lance-le après."],
          kw: ["E : frappe le sol", "Après l'ultime"]
        },
        R: {
          deb: ["Tu fonces très vite sur une zone et tu projettes en l'air tous les ennemis. Au mid, avec tes objets magiques, ça peut tuer leur mage ou leur tireur.", "Le lancer sur un seul tank : vise plusieurs carrys."],
          adv: ["«Force indomptable» : charge imparable, [[knock-up]] de zone, gros dégâts magiques en build AP. R → E → A pour tuer la [[backline]].", "R visible de loin : l'ennemi s'écarte, arrive par le brouillard."],
          kw: ["R : charge et projette", "Gros dégâts AP"]
        }
      },
      links: {
        deb: "Harcèle avec <kbd>A</kbd>. Tue la vague avec <kbd>Z</kbd> et <kbd>E</kbd>. En combat, <kbd>R</kbd> sur plusieurs ennemis, puis <kbd>E</kbd> et <kbd>A</kbd>.",
        adv: "[[Poke]] A au [[last hit]] adverse. [[Teamfight]] : R → E → A → Zhonya."
      },
      combos: [
        { n: 'Harcèlement', k: 'A', deb: "Éclat sur le mage.", adv: "A au [[last hit]] adverse." },
        { n: 'Burst', k: 'R E A', deb: "Charge, frappe le sol, éclat.", adv: "R → E → A." },
        { n: 'Vague', k: 'Z E', deb: "Coups en cône et frappe.", adv: "Z + E sur la vague." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Harcèle à l'éclat et tue la vague."],
          ["Niveau 6", "Charge : va aider une autre ligne."],
          ["Après 10:00", "Pousse ta vague avant chaque objectif."],
          ["Après 14:00", "Attends que leur groupe se resserre, puis charge."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, [[farm]] avec Z + E."],
          ["6 à 14", "[[Roam]] avec R."],
          ["14 à 25", "R de groupe."],
          ["25+", "R sur la [[backline]], Zhonya."]
        ]
      },
      waves: [
        ["Pour [[roam]]", "Tue la vague avec Z et E, puis pars."],
        ["Contre un mage fort", "Laisse la vague près de ta tour, récupère ton bouclier."],
        ["Avant un [[objectif]]", "Pousse, puis cache-toi dans le brouillard."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Écho de Luden.",
        weak: "Avant le niveau 6 contre les mages qui harcèlent.",
        list: [["Niveau 6", "Charge"], ["Premier objet", "Gros dégâts", 6655], ["Deux objets", "Intouchable", 3157], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Cassiopeia", "Elle te harcèle et gagne le combat long. Récupère ton bouclier entre ses sorts et attends le niveau 6 pour [[roam]]."],
          ["Xerath", "Il te harcèle de très loin sans que tu l'atteignes. Reste derrière tes sbires, pousse avec Z et [[roam]] au niveau 6."],
          ["Velkoz", "Ses sorts te harcèlent de loin et cassent ton bouclier. Récupère-le avant chaque vague et charge quand il a lancé."],
          ["Anivia", "Son mur coupe ta charge et elle renaît. Charge quand son mur est utilisé, et ne force pas sur son œuf seul."],
          ["Ryze", "Il gagne les combats longs avec ses sorts répétés. Échange court à l'éclat, puis recule pour ton bouclier."]
        ],
        easy: [
          ["Zed", "Ses dégâts sont physiques et ton armure les réduit : éclat quand il arrive, E pour qu'il tape moins vite."],
          ["Yasuo", "Ses attaques ralentissent sous ton E : charge quand son mur est utilisé."],
          ["Yone", "Il tape au contact : E réduit sa vitesse d'attaque, charge pendant son retour."],
          ["Naafiri", "Physique : ton armure et ton bouclier encaissent sa meute."],
          ["Qiyana", "Physique : E réduit ses attaques, charge quand elle a utilisé son ultime."]
        ]
      },
      synergy: [
        ["Yasuo", "Ta charge projette tout le groupe : il enchaîne son ultime."],
        ["Orianna", "Sa boule sur toi pendant ta charge : son ultime suit."],
        ["MissFortune", "Ta charge immobilise sous sa pluie de balles."],
        ["Amumu", "Vos deux ultimes de zone enchaînés."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable après ta charge."],
        ["Contre de la RM", [3135], "Bâton du vide : ta charge traverse leur résistance."],
        ["Pour finir", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ta charge tue la [[backline]]."]
      ],
      teamfight: "Reste dans le brouillard sur le côté. Quand leurs carrys sont groupés, charge avec R sur eux, frappe le sol avec E, éclat sur le plus bas, puis Zhonya si on te tombe dessus.",
      mistakes: {
        deb: [
          ["Charger sur un seul tank", "Ta charge fait des dégâts de zone : vise plusieurs carrys."],
          ["Rester au contact du mage", "Ton bouclier ne revient pas : recule entre deux échanges."],
          ["Charger de loin en étant vu", "Ils s'écartent : arrive par le brouillard."]
        ],
        adv: [
          ["A sans mana pour R", "Garde assez de mana pour ta charge au niveau 6."],
          ["E avant R", "Les ennemis ne sont pas groupés : lance E après la charge."],
          ["Oublier Zhonya après R", "Tu es au milieu d'eux : active-le juste après ton combo."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin au début.", "Récupère ton bouclier et tue la vague avec Z et E."],
          ["Ils vont s'écarter pour éviter ta charge.", "Arrive par le brouillard ou pendant leur combat."]
        ],
        adv: [
          ["Ils ont beaucoup de RM.", "Bâton du vide : ta charge garde ses dégâts."],
          ["Ils ont des assassins physiques.", "Ton armure les gêne : E et charge sur eux."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle à l'éclat", "Tue la vague", "Récupère ton bouclier"],
          mid: ["Charge : aide ailleurs", "Pousse avant objectif"],
          late: ["Charge sur le groupe", "Puis frappe le sol"],
          keys: ["A : éclat", "E : frappe le sol", "R : charge et projette"]
        },
        adv: {
          early: ["Poke au last hit", "Z plus E sur vague", "Luden en premier"],
          mid: ["Roam au niveau 6", "R par le brouillard"],
          late: ["R sur la backline", "Zhonya après R"],
          keys: ["Bouclier entre trades", "Armure contre AD", "R puis E puis A"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Malphite est un <b>rocher</b> qui protège son tireur et <b>lance les combats</b>. Son bouclier de pierre absorbe les coups, son éclat <kbd>A</kbd> ralentit, et son ultime <kbd>R</kbd> fonce sur les ennemis pour les <b>projeter en l'air</b>.",
        adv: "Support tank d'[[engage]] : «Force indomptable» est un [[engage]] imparable et long, «Choc au sol» réduit l'AS des tireurs adverses, ce qui protège ton [[ADC]] contre les équipes AD. Moins d'outils en ligne que les supports à crochet. Sa [[win condition]] : survivre à la ligne, puis R sur le groupe adverse autour des [[objectif]]."
      },
      spells: {
        P: {
          deb: ["Ton bouclier de pierre absorbe les premiers coups. Il revient si personne ne te touche quelques secondes. Prends les coups à la place de ton tireur.", "Le perdre sur des sbires : il ne sert plus quand l'ennemi engage."],
          adv: ["«Bouclier de granit» : [[shield]] rechargé hors dégâts. Il te permet de te mettre devant ton [[ADC]] pour bloquer un [[poke]].", "Te laisser toucher par les sbires en ligne : le bouclier ne revient pas."],
          kw: ["Bouclier de pierre", "Prends les coups"]
        },
        A: {
          deb: ["Tu envoies un éclat qui ralentit le tireur ennemi et te fait courir plus vite. Utilise-le pour que ton tireur le rattrape.", "Le lancer sans que ton tireur puisse suivre : le ralentissement est perdu."],
          adv: ["«Éclat sismique» : vol de [[MS]] ciblé. [[Trade]] avec ton [[ADC]] ou ralentis un fuyard.", "A sans suite : en build tank, il fait peu de dégâts seul."],
          kw: ["A : éclat ralentit", "Ton tireur suit"]
        },
        Z: {
          deb: ["Tes attaques frappent en cône pendant quelques secondes. En support, sers-t'en peu : ne tue pas les sbires de ton tireur.", "Tuer la vague en ligne : c'est l'or de ton tireur."],
          adv: ["«Coup de tonnerre» : utile en combat ou pour pousser avant un [[roam]], pas en ligne.", "Z en ligne : tu voles le [[farm]]."],
          kw: ["Z : coups en cône", "Pas sur la vague"]
        },
        E: {
          deb: ["Tu frappes le sol : les ennemis autour <b>attaquent plus lentement</b>. Très fort contre les tireurs qui plongent sur vous.", "Le lancer loin des ennemis : la réduction ne touche personne."],
          adv: ["«Choc au sol» : réduction d'AS en zone, contre les tireurs et combattants AD qui plongent.", "E avant qu'ils soient au contact : ils arrivent quand l'effet est fini."],
          kw: ["E : frappe le sol", "Ils tapent moins vite"]
        },
        R: {
          deb: ["Tu fonces sur une zone et projettes en l'air tous les ennemis. Lance-le quand ton tireur peut attaquer derrière toi.", "Le lancer sur un seul ennemi : vise le groupe."],
          adv: ["«Force indomptable» : [[engage]] imparable à longue portée, [[knock-up]] de zone. Coordonne avec ton [[ADC]] et ton jungler.", "R sans que ton équipe suive : tu es seul au milieu."],
          kw: ["R : charge sur le groupe", "Projette en l'air"]
        }
      },
      links: {
        deb: "Éclat <kbd>A</kbd> sur le tireur ennemi, ton tireur attaque. Si on plonge sur vous, <kbd>E</kbd>. En combat, <kbd>R</kbd> sur le groupe, puis <kbd>E</kbd>.",
        adv: "Ligne : A → [[trade]] de l'[[ADC]]. [[Engage]] : R → E. [[Peel]] : E sur le plongeur."
      },
      combos: [
        { n: 'Échange', k: 'A', deb: "Éclat, ton tireur attaque.", adv: "A puis [[trade]] de l'[[ADC]]." },
        { n: 'Engage', k: 'R E', deb: "Charge, frappe le sol.", adv: "R → E." },
        { n: 'Protection', k: 'E', deb: "Frappe le sol contre ceux qui plongent.", adv: "E sur les plongeurs." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Protège ton tireur, ralentis le leur avec l'éclat."],
          ["Niveau 6", "Charge : vous pouvez tuer leur ligne."],
          ["Après 10:00", "Pose des balises autour du dragon."],
          ["Après 14:00", "Charge sur le groupe pour lancer le combat."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] A, survie au [[poke]]."],
          ["6 à 14", "[[Engage]] R, vision."],
          ["14 à 25", "R sur les groupes aux [[objectif]]."],
          ["25+", "[[Engage]] ou [[peel]] avec E."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires : laisse l'or à ton tireur."],
        ["Après un kill", "Laisse ton tireur pousser."],
        ["Avant un [[roam]]", "Pousse avec ton tireur, puis va au mid."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Médaillon de l'Iron Solari.",
        weak: "Niveaux 1 à 5 contre les supports qui harcèlent.",
        list: [["Niveau 6", "Charge"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Brûle autour", 3068], ["Trois objets", "Renvoie dégâts", 3075]]
      },
      matchups: {
        hard: [
          ["Zyra", "Ses plantes te harcèlent et tu ne peux pas la rattraper. Reste derrière les sbires, récupère ton bouclier, et charge au niveau 6."],
          ["Brand", "Ses dégâts magiques passent ton armure. Échange peu et attends le niveau 6."],
          ["Xerath", "Il te harcèle de très loin. Reste derrière les sbires et charge sur lui au 6."],
          ["Janna", "Sa tornade et son ultime repoussent après ta charge. Charge quand son ultime est utilisé."],
          ["Morgana", "Son bouclier noir protège de ta charge. Attends qu'il soit utilisé."]
        ],
        easy: [
          ["Pyke", "Ses dégâts sont physiques : ton armure et ton bouclier encaissent son combo, éclat quand il sort de l'invisibilité."],
          ["Blitzcrank", "Son grappin t'amène vers eux, mais tu es solide : E et éclat, ton tireur suit."],
          ["Rakan", "Il doit sauter au contact : E réduit les attaques de son tireur, ta charge le suit à l'atterrissage."],
          ["Soraka", "Elle n'a pas de fuite et doit s'approcher pour soigner : charge sur elle au niveau 6."],
          ["Yuumi", "Son tireur est seul face à toi : éclat et charge sur lui."]
        ]
      },
      synergy: [
        ["MissFortune", "Ta charge projette le groupe sous sa pluie de balles."],
        ["Yasuo", "Ta charge projette plusieurs ennemis : il enchaîne son ultime."],
        ["Samira", "Ta charge remplit sa jauge et lui ouvre le combat."],
        ["Jhin", "Ta charge immobilise : sa Z et son ultime touchent."]
      ],
      builds: [
        ["Contre une équipe AD", [3047, 3110], "Coques en acier et Cœur gelé : leurs attaques font encore moins mal."],
        ["Pour protéger ton tireur", [3109], "Vœu du chevalier : tu prends une partie de ses dégâts."],
        ["Contre des soins", [3075], "Cotte épineuse : renvoie des dégâts et coupe leurs soins."],
        ["Pour brûler au contact", [3068], "Égide solaire : dégâts autour de toi après ta charge."]
      ],
      teamfight: "Attends que leur équipe se resserre. Charge avec R sur le groupe, E pour les ralentir dans leurs attaques, puis reste entre eux et ton tireur.",
      mistakes: {
        deb: [
          ["Tuer les sbires de ton tireur", "C'est son or : ne lance pas Z sur la vague."],
          ["Charger sans que ton équipe suive", "Préviens-les : tu es seul au milieu sinon."],
          ["Perdre ton bouclier sur des sbires", "Il ne sert plus quand l'ennemi engage : évite les coups inutiles."]
        ],
        adv: [
          ["Engager sur un seul ennemi", "Garde R pour plusieurs ennemis autour d'un [[objectif]]."],
          ["E avant leur arrivée", "Ils ne sont pas encore au contact : attends qu'ils plongent."],
          ["Oublier la vision", "Tes charges marchent mieux depuis le brouillard : pose des [[ward]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont vous harceler de loin.", "Récupère ton bouclier et reste derrière les sbires."],
          ["Ils vont plonger sur ton tireur.", "Frappe le sol avec E : ils tapent moins vite."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "Charge quand il est utilisé ou depuis le brouillard."],
          ["Ils ont des dégâts magiques.", "Ton armure ne les réduit pas : joue plus loin."]
        ]
      },
      compact: {
        deb: {
          early: ["Protège ton tireur", "Éclat sur leur tireur", "Laisse les sbires"],
          mid: ["Charge au niveau 6", "Balises au dragon"],
          late: ["Charge sur le groupe", "Frappe le sol ensuite"],
          keys: ["A : éclat ralentit", "E : moins vite", "R : charge"]
        },
        adv: {
          early: ["Trade avec A", "Bouclier contre poke", "Pas de Z en ligne"],
          mid: ["Solari en premier", "Engage R"],
          late: ["R sur objectifs", "E contre les AD"],
          keys: ["Coordonne ton ADC", "Coques contre AD", "E en peel"]
        }
      }
    }
  }
};
