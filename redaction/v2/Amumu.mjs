export default {
  id: 'Amumu',
  roles: {
    jungle: {
      identity: {
        deb: "Amumu est une momie triste mais redoutable. Il saute sur les ennemis avec sa bandelette <kbd>A</kbd>, qui les <b>étourdit</b>, et son ultime <kbd>R</kbd> immobilise <b>tous les ennemis autour de lui</b>. Il est simple à jouer et très fort dans les grands combats.",
        adv: "Tank de [[teamfight]] : «Malédiction d'Amumu» est un [[CC]] de zone instantané, «Jet de bandelette» offre deux charges d'engage. «Toucher maudit» convertit les dégâts magiques de son équipe en dégâts bruts. Sa [[win condition]] : un R sur 3+ cibles avant un objectif ; il [[gank]] bien après 6 et [[clear]] vite grâce à Z."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut'],
        deb: "Amumu commence par le Blue : son sort <kbd>Z</kbd> coûte de la mana en continu, et le buff bleu l'aide à tenir. Il finit par le crabe puis attend souvent le niveau 6 avant d'aller aider.",
        adv: "[[Full clear|Clear]] départ Blue pour le [[sustain]] de mana de Z, puis crabe. Avant 6, [[gank]] seulement les lanes qui ont un [[CC]] et une vague qui pousse vers toi ; après 6, chaque [[gank]] sur la botlane devient un 2v2 gagné."
      },
      spells: {
        P: {
          deb: ["Tes attaques normales <b>maudissent</b> les ennemis : chaque fois qu'ils prennent des dégâts magiques ensuite, ils en prennent un peu plus.", "Ne jamais taper : sans tes attaques, la malédiction ne se pose pas. Glisse une attaque entre tes sorts."],
          adv: ["«Toucher maudit» : la malédiction ajoute des dégâts bruts à chaque source magique. Avec Z et R qui l'appliquent aussi, tes mages alliés gagnent un bonus gratuit sur la cible.", "Oublier de la poser sur un tank avant le [[teamfight]] : tes alliés AP perdent ce bonus. Une auto suffit."],
          kw: ["Attaque : malédiction", "Bonus aux dégâts magiques"]
        },
        A: {
          deb: ["Tu jettes une bandelette : si elle touche, tu <b>te tires</b> vers l'ennemi et il est <b>étourdi</b>. Tu en as deux à lancer.", "La lancer à travers les sbires : elle s'arrête sur le premier sbire touché."],
          adv: ["«Jet de bandelette» : [[skillshot]] à deux charges, [[stun]] + dash. Première charge pour engager, seconde pour suivre la cible qui Flash ou pour rattraper une seconde cible.", "Les deux charges d'un coup à l'engage : si la cible Flash, tu n'as plus de suivi. Garde la seconde."],
          kw: ["Bandelette : tire et étourdit", "Garde la 2e charge"]
        },
        Z: {
          deb: ["Tu actives une aura de tristesse : les ennemis proches perdent de la vie chaque seconde. Coupe-la quand tu n'en as plus besoin, sinon ta mana fond.", "La laisser allumée en marchant dans la jungle : ta mana se vide."],
          adv: ["«Désespoir» : dégâts en % des PV max en continu, rafraîchit la malédiction. Ton outil de [[clear]] et ta source de dégâts sur les tanks.", "La laisser active entre deux camps : le coût en mana est constant. Allume-la au contact, éteins-la après."],
          kw: ["Z au contact seulement", "Aura en % des PV"]
        },
        E: {
          deb: ["Tu prends moins de dégâts des attaques physiques. Activé, tu frappes autour de toi. Plus on te tape, plus vite il revient.", "Le lancer loin des ennemis : la zone est petite, autour de toi."],
          adv: ["«Colère» : réduction des dégâts physiques passive, zone active dont la recharge baisse à chaque coup reçu. En [[teamfight]], au milieu des ennemis, il revient presque en continu.", "Le monter trop tôt contre une jungle AP : sa passive ne réduit que les dégâts physiques."],
          kw: ["E au contact", "Plus on te tape, plus vite"]
        },
        R: {
          deb: ["Tu immobilises <b>tous les ennemis autour de toi</b>. Lance-le au milieu d'un groupe : c'est le sort qui fait gagner les combats.", "Le lancer sur un seul ennemi : tu gâches ton plus gros sort. Attends au moins deux ennemis."],
          adv: ["«Malédiction d'Amumu» : [[stun]] de zone instantané. A → R : la bandelette te place au centre, R tombe avant que la cible ne réagisse. Flash → R pour un engage sans [[skillshot]].", "R sans ton équipe à portée : tu immobilises cinq ennemis, mais personne ne fait de dégâts. Le R vaut ce que vaut le suivi."],
          kw: ["R au milieu du groupe", "A puis R, ou Flash R"]
        }
      },
      links: {
        deb: "Ton combo : bandelette <kbd>A</kbd> pour arriver sur l'ennemi, puis ultime <kbd>R</kbd> au milieu du groupe. Ton aura <kbd>Z</kbd> et ta frappe <kbd>E</kbd> font les dégâts ensuite. Une attaque normale entre deux sorts pose ta malédiction.",
        adv: "A ouvre, R verrouille, Z + E font les dégâts pendant que la malédiction amplifie ton équipe AP. E revient plus vite au centre du combat : Amumu fait plus de dégâts quand il est le plus [[focus]]."
      },
      combos: [
        { n: 'Gank', k: 'A AA Z E A', deb: "Bandelette <kbd>A</kbd>, attaque, aura <kbd>Z</kbd>, frappe <kbd>E</kbd>, puis seconde bandelette s'il fuit.", adv: "A, auto (malédiction), Z + E, A2 sur le Flash." },
        { n: 'Engage de combat', k: 'A R E Z', deb: "Bandelette vers le groupe, ultime <kbd>R</kbd>, puis <kbd>E</kbd> et <kbd>Z</kbd>.", adv: "A sur la cible au centre, R à l'arrivée, E + Z : [[stun]] de zone et dégâts continus." },
        { n: 'Flash surprise', k: 'FL R', deb: "Saut éclair au milieu des ennemis, puis tout de suite <kbd>R</kbd>.", adv: "Flash-R sans [[skillshot]] : aucune fenêtre de réaction." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Fais tes camps en commençant par le Blue. Éteins <kbd>Z</kbd> entre deux camps."],
          ["Avant le niveau 6", "Aide seulement les lignes où l'ennemi est très avancé."],
          ["Niveau 6", "Avec <kbd>R</kbd>, va en bas : bandelette, puis ultime sur les deux ennemis."],
          ["Après 14:00", "Reste avec ton équipe pour chaque Dragon : ton <kbd>R</kbd> gagne le combat."]
        ],
        adv: [
          ["0 à 6", "[[Full clear|Clear]] Blue → crabe. [[Gank]] seulement les lanes sans Flash et sous [[push]]."],
          ["6 à 14", "[[Gank]] botlane : R sur deux cibles. Prends le Dragon après."],
          ["14 à 25", "Joue autour des objectifs avec la vision : un R depuis le [[brouillard de guerre]] gagne."],
          ["25+", "Flash-R sur la [[backline]] groupée, ou [[peel]] ton carry si la compo est en [[dive]]."]
        ]
      },
      pathing: [
        ["Contre un jungler fort tôt", "Évite son côté avant 6 : [[farm]] à l'opposé et protège tes camps avec ta vision."],
        ["Lanes gankables", "Priorité à la botlane après 6 : ton R y touche deux cibles d'un coup."],
        ["Avant un objectif", "Arrive 30 s avant, cache-toi dans un buisson : la bandelette part du [[brouillard de guerre]]."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet : chaque R gagne un combat de groupe.",
        weak: "Avant 6, et contre les junglers qui l'[[invade]].",
        list: [["Niveau 3", "Clear avec Z"], ["Niveau 6", "R : gank à deux"], ["Premier objet", "Brûlure sur les tanks", 6653], ["Deux objets", "Encaisse au centre", 3068]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il gagne tous les duels avant 6 et [[invade]] ton Blue. Pose une balise à ton entrée de jungle et [[farm]] du côté opposé."],
          ["Graves", "Ses tirs à bout portant te battent en duel. Ne te bats pas seul contre lui : attire-le vers une lane alliée."],
          ["Kindred", "Ses marques l'envoient dans ta jungle. Garde de la vision sur tes buffs et punis-la avec tes lanes quand elle entre."],
          ["Shaco", "Ses boîtes te ralentissent pendant tes camps. Commence du côté opposé à son départ et joue près de tes lanes."],
          ["RekSai", "Ses [[ganks|gank]] tôt sont violents. Joue le [[contre-gank|counter gank]] derrière tes lanes plutôt que le duel."]
        ],
        easy: [
          ["MasterYi", "Son R l'immunise aux ralentissements, pas aux [[étourdissements|stun]] : garde ton R pour le moment où il entre."],
          ["Karthus", "Il est faible en duel : [[invade]] son Red au niveau 3 et vole ses camps."],
          ["Kayn", "Il doit [[farm]] pour choisir sa forme : [[gank]] souvent pour gagner la partie avant."],
          ["Evelynn", "Invisible, mais elle doit se révéler pour attaquer : ton R l'immobilise dès qu'elle apparaît."],
          ["Viego", "Il entre pour voler un corps : ton R l'arrête au moment du [[reset]]."]
        ]
      },
      synergy: [
        ["MissFortune", "Son ultime fait le maximum sur des cibles immobiles."],
        ["Orianna", "Son ultime regroupe les ennemis pour ton R."],
        ["Diana", "Son ultime attire les ennemis autour d'elle : ton R les fige juste après, aucun ne s'échappe."],
        ["Brand", "Ses dégâts magiques profitent de ta malédiction."]
      ],
      builds: [
        ["Contre beaucoup d'AD", [3075], "Cotte épineuse : armure et anti-soin."],
        ["Contre beaucoup d'AP", [4401], "Force de la nature pour la RM."],
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure en % des PV."],
        ["Pour encaisser plus", [6665], "Jak'Sho : plus tu restes, plus tu tiens."]
      ],
      teamfight: "Arrive par le côté ou depuis un buisson. Bandelette sur la cible au centre, puis R. Si l'ennemi plonge ton carry, garde R pour lui.",
      mistakes: {
        deb: [
          ["<kbd>Z</kbd> allumé partout", "Éteins ton aura entre deux camps."],
          ["Bandelette à travers les sbires", "Vise par un côté libre."],
          ["Ultime sur un seul ennemi", "Attends au moins deux ennemis."]
        ],
        adv: [
          ["Deux charges de A à l'engage", "Garde la seconde pour le Flash."],
          ["R sans suivi", "Vérifie que ton équipe peut suivre."],
          ["[[Gank]] avant 6 sans [[CC]]", "Ta lane doit avoir un contrôle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester écartés pour éviter ton ultime.", "Attends qu'ils se regroupent sur un objectif."],
          ["Ils vont se cacher derrière leurs sbires.", "Vise par un côté libre."]
        ],
        adv: [
          ["Ils [[invade]] ton côté tôt.", "Balises et [[farm]] à l'opposé."],
          ["Ils jouent dispersés.", "Cherche un [[pick]] avec A."]
        ]
      },
      compact: {
        deb: {
          early: ["Commence au Blue", "Éteins Z entre camps", "Bandelette par le côté"],
          mid: ["R sur deux ennemis", "Dragon avec ton équipe"],
          late: ["R au milieu du groupe", "Protège ton tireur"],
          keys: ["A puis R", "Z au contact", "Attends le groupe"]
        },
        adv: {
          early: ["Clear Blue puis crabe", "Gank avec CC allié", "Garde la 2e bandelette"],
          mid: ["Gank bot avec R", "R depuis le brouillard"],
          late: ["Flash-R sur la backline", "Peel si dive"],
          keys: ["Malédiction avant TF", "Liandry contre tanks", "R avec suivi"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Amumu protège son tireur et lance les combats. Il saute sur un ennemi avec sa bandelette <kbd>A</kbd> pour l'<b>étourdir</b>, et son ultime <kbd>R</kbd> immobilise les deux ennemis du bas d'un coup.",
        adv: "Support [[engage]] à deux charges de [[CC]] : «Jet de bandelette» est un double [[skillshot]] d'engage, «Malédiction d'Amumu» un [[CC]] de zone qui verrouille la botlane au complet. Sa [[win condition]] : [[all-in]] au niveau 6 sur les deux bot, puis [[roam]] avec le jungler."
      },
      spells: {
        P: {
          deb: ["Tes attaques maudissent l'ennemi. Si ton tireur fait des dégâts magiques, ou toi avec tes sorts, l'ennemi prend un peu plus.", "Oublier de taper le support ennemi : glisse une attaque pour poser la malédiction."],
          adv: ["«Toucher maudit» : en lane, une auto sur l'ADC ennemi avant ton engage donne des dégâts bruts à ton Z et à ton E.", "Ne pas la poser avant l'[[all-in]] : tes dégâts baissent."],
          kw: ["Une attaque avant l'engage", "Malédiction sur l'ADC"]
        },
        A: {
          deb: ["En bas, ta bandelette touche souvent le support ennemi qui protège son tireur. Vise plutôt le tireur quand il est seul.", "La lancer sans ton tireur prêt à suivre : tu te retrouves seul contre deux."],
          adv: ["«Jet de bandelette» : contourne les sbires par le côté ou attends le [[last hit]] de l'ADC ennemi. Deux charges : engage sur l'ADC, puis suivi sur le support qui le protège.", "L'utiliser pour [[poke]] : chaque charge est un engage. Ne la dépense pas sans plan."],
          kw: ["Bandelette sur le tireur", "Deux charges : engage + suivi"]
        },
        Z: {
          deb: ["En bas, garde ton aura éteinte : elle tue tes propres sbires et vide ta mana.", "La laisser allumée en ligne : tu voles l'or de ton tireur."],
          adv: ["«Désespoir» : ne l'active qu'en combat. En lane, elle pousse la vague et coûte de la mana.", "L'allumer pendant le [[farm]] : vague poussée, [[gank]] facile pour l'ennemi."],
          kw: ["Z seulement en combat", "Ne pousse pas la vague"]
        },
        E: {
          deb: ["Ta frappe <kbd>E</kbd> fait des dégâts autour de toi quand tu es collé aux ennemis. Tu prends aussi moins de dégâts des attaques.", "La lancer sur les sbires : tu pousses la ligne."],
          adv: ["«Colère» : réduction des dégâts physiques contre un ADC. Monte-le en second contre une botlane AD.", "Le spam sur la vague : tu pousses et tu exposes ton ADC."],
          kw: ["E au contact", "Contre AD : en second"]
        },
        R: {
          deb: ["En bas, ton ultime touche souvent les <b>deux ennemis</b> à la fois. Lance-le quand ton tireur est prêt à taper.", "Le lancer quand ton tireur est loin : personne ne fait de dégâts."],
          adv: ["«Malédiction d'Amumu» : A sur l'ADC → R : le support est souvent à côté et pris aussi. Au niveau 6, c'est un [[all-in]] presque gratuit.", "R au mauvais moment (ton ADC est au [[back]]) : tu gâches 2 minutes."],
          kw: ["R sur les deux du bas", "Tireur prêt avant R"]
        }
      },
      links: {
        deb: "Ton combo en bas : bandelette <kbd>A</kbd> sur le tireur, ultime <kbd>R</kbd> pour attraper aussi le support, puis ton tireur tape. Une attaque normale avant pose ta malédiction.",
        adv: "Auto (malédiction) → A → R : les deux bot verrouillés. E réduit la riposte de l'ADC. La seconde charge de A rattrape la cible qui Flash."
      },
      combos: [
        { n: 'Engage niveau 2', k: 'A AA E', deb: "Bandelette <kbd>A</kbd>, attaque, puis <kbd>E</kbd>.", adv: "A sur l'ADC, auto, E : ton ADC suit et gagne l'échange." },
        { n: 'All-in niveau 6', k: 'A R E Z', deb: "Bandelette, ultime, frappe et aura.", adv: "A sur l'ADC, R pour prendre le support aussi, E + Z pour les dégâts." },
        { n: 'Protection', k: 'R E', deb: "Si les ennemis sautent sur ton tireur, ultime <kbd>R</kbd> à côté de lui.", adv: "R défensif sur les plongeurs autour de ton ADC." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 2", "Reste dans le buisson à côté de ton tireur. Au niveau 2, bandelette sur le tireur ennemi."],
          ["Niveaux 3 à 6", "Pose des balises et attends que ton tireur ait de la vie pour engager."],
          ["Niveau 6", "Bandelette puis ultime : tu attrapes les deux ennemis."],
          ["Après 14:00", "Accompagne ton jungler pour les balises et engage sur les objectifs."]
        ],
        adv: [
          ["0 à 2", "Niveau 2 en premier : A sur l'ADC."],
          ["2 à 6", "Contrôle des buissons, [[trade]] quand le support adverse a utilisé son sort."],
          ["6 à 14", "[[All-in]] avec R, puis [[roam]] mid."],
          ["14+", "Engage ou [[peel]] selon ta compo."]
        ]
      },
      waves: [
        ["Pour le niveau 2", "Tape les sbires avec ton ADC pour arriver au niveau 2 en premier."],
        ["Après un engage", "[[Crash]] la vague et rentrez acheter."],
        ["Avant un [[roam]]", "Laisse ton ADC sous sa tour."]
      ],
      spikes: {
        strong: "Niveau 2 et niveau 6 : ton engage verrouille la botlane.",
        weak: "Contre les supports qui protègent bien (bouclier, repousse).",
        list: [["Niveau 2", "Bandelette + E"], ["Niveau 6", "R sur les deux"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Encaisse au centre", 6665]]
      },
      matchups: {
        hard: [
          ["Morgana", "Son bouclier noir rend son allié insensible à ta bandelette et à ton R. Attends qu'elle l'ait posé, puis engage sur l'autre cible."],
          ["Janna", "Son ultime et sa tornade repoussent tes engages. Engage seulement quand son R est en recharge."],
          ["Braum", "Son bouclier arrête ta bandelette avant l'ADC. Contourne-le par le côté ou vise-le d'abord."],
          ["Zyra", "Ses plantes te [[poke]] avant l'engage. Tue les plantes, puis A quand son immobilisation est en recharge."],
          ["Lux", "Son immobilisation te bloque avant d'arriver. Esquive-la de côté, puis A dans la fenêtre de recharge."]
        ],
        easy: [
          ["Sona", "Fragile et sans fuite : A puis R, ton ADC la tue avant son ultime."],
          ["Soraka", "Pas de fuite : A sur elle quand elle avance pour soigner."],
          ["Yuumi", "Elle est accrochée à son ADC : ton R prend les deux d'un coup."],
          ["Nami", "Sa bulle est lente à arriver : esquive-la, puis A sur elle."],
          ["Senna", "Fragile et lente : A sur elle, ton ADC finit."]
        ]
      },
      synergy: [
        ["MissFortune", "Son ultime fait le maximum sur des cibles immobiles."],
        ["Jhin", "Ses tirs touchent à coup sûr pendant ton R."],
        ["Samira", "Tes contrôles chargent son style."],
        ["Ziggs", "Ses dégâts magiques profitent de ta malédiction."]
      ],
      builds: [
        ["Contre une botlane AD", [3075], "Cotte épineuse : armure et anti-soin."],
        ["Contre beaucoup d'AP", [3111], "Sandales de Mercure."],
        ["Pour protéger ton ADC", [3109], "Vœu du chevalier : tu encaisses à sa place."],
        ["Pour plus d'engage", [3050], "Convergence de Zeke."]
      ],
      teamfight: "Engage sur l'ADC ennemi avec A puis R, ou [[peel]] ton ADC si les ennemis plongent.",
      mistakes: {
        deb: [
          ["Aura allumée en ligne", "Tu voles l'or de ton tireur."],
          ["Engager sans ton tireur", "Vérifie qu'il peut suivre."],
          ["Bandelette à travers les sbires", "Vise par un côté libre."]
        ],
        adv: [
          ["A en [[poke]]", "Chaque charge est un engage."],
          ["R au mauvais moment", "Attends ton ADC."],
          ["E sur la vague", "Tu pousses la ligne."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont se cacher derrière leurs sbires.", "Vise par un côté libre."],
          ["Ils vont te taper de loin avec leurs sorts.", "Attends qu'ils aient lancé leur sort principal, puis engage."]
        ],
        adv: [
          ["Ils jouent [[disengage]].", "Attends que leur outil soit utilisé."],
          ["Ils [[poke]].", "Engage avec Flash."]
        ]
      },
      compact: {
        deb: {
          early: ["Niveau 2 : bandelette", "Aura éteinte en ligne", "Bandelette par le côté"],
          mid: ["R sur les deux", "Balises avec le jungler"],
          late: ["Engage ou protège", "R au milieu"],
          keys: ["A puis R", "Tireur prêt avant", "Pas d'aura en ligne"]
        },
        adv: {
          early: ["Niveau 2 : A sur l'ADC", "Auto avant engage", "Contrôle des buissons"],
          mid: ["All-in au 6", "Roam mid"],
          late: ["Engage ou peel", "R défensif si dive"],
          keys: ["Deux charges : engage + suivi", "Cotte contre AD", "R avec suivi"]
        }
      }
    }
  }
};
