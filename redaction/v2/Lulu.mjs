export default {
  id: 'Lulu',
  roles: {
    support: {
      identity: {
        deb: "Lulu est une petite fée qui rend son allié <b>plus fort</b> et ses ennemis <b>inoffensifs</b>. Elle peut transformer un ennemi en petit animal qui ne peut plus rien faire, protéger un allié avec Pix (sa fée), et le faire grandir d'un coup pour lui sauver la vie. Elle gagne en gardant en vie le meilleur tireur de son équipe.",
        adv: "Enchanteresse de [[peel]] : «Fantaisie» est à la fois un buff de vitesse d'attaque/déplacement et une polymorphie qui coupe un [[engage]] ennemi, et «Croissance prodigieuse» annule un [[burst]] en projetant les plongeurs. Sa [[win condition]] : rendre son [[hypercarry]] intouchable en [[teamfight]], tout en gagnant la ligne grâce à la [[poke]] de Pix."
      },
      spells: {
        P: {
          deb: ["Pix, ta fée, suit le champion sur qui tu l'envoies. Quand ce champion attaque, Pix tire aussi : tes alliés font plus de dégâts quand Pix est avec eux.", "Laisser Pix sur toi toute la partie : il aide plus sur ton tireur, qui attaque tout le temps."],
          adv: ["«Pix, le Compagnon féérique» ajoute des tirs guidés aux attaques du champion qu'il suit. Sur ton ADC, c'est un bonus de DPS constant en [[trade]] et sur les tours.", "Les tirs de Pix peuvent être interceptés par d'autres unités : en ligne, ils touchent souvent les sbires devant la cible."],
          kw: ["Pix sur ton tireur", "Pix sur l'ADC : DPS"]
        },
        A: {
          deb: ["Toi et Pix lancez chacun un projectile qui blesse et <b>ralentit beaucoup</b> les ennemis. Parfait pour taper l'ennemi en ligne ou ralentir quelqu'un qui poursuit ton allié.", "Le lancer de loin sur un ennemi derrière ses sbires : les projectiles touchent les sbires d'abord. Vise quand le chemin est libre."],
          adv: ["«Duo éclatant» part de Lulu et de Pix : envoie d'abord Pix sur l'ennemi avec E, puis A — le projectile de Pix part de la cible et touche à coup sûr, à une portée bien plus grande. Le ralentissement est ton [[peel]] à distance.", "L'utiliser en [[poke]] contre un [[engage]] support : sans ralentissement, tu ne peux plus [[peel]] ton ADC quand l'engage arrive."],
          kw: ["Ralentis celui qui poursuit", "E sur l'ennemi puis A"]
        },
        Z: {
          deb: ["Sur un <b>allié</b>, il court et tape plus vite. Sur un <b>ennemi</b>, il devient un petit animal qui ne peut ni attaquer ni lancer de sorts. Garde-le surtout pour l'ennemi qui saute sur ton tireur.", "L'utiliser sur ton allié au mauvais moment : si un ennemi dangereux arrive juste après, tu n'as plus rien pour l'arrêter."],
          adv: ["«Fantaisie» : sur l'ennemi, polymorphie qui coupe [[CC]], sorts et attaques — la réponse au [[dive]] d'un assassin. Sur l'allié, vitesse d'attaque + vitesse : ton [[hypercarry]] [[kite]] ou rattrape.", "Polymorphie en [[poke]] sur le support d'en face : pendant 18 s de recharge, leur plongeur entre sans réponse. Priorité défensive tant que la menace de [[dive]] est en vie."],
          kw: ["Animal sur l'ennemi qui saute", "Polymorphe le plongeur"]
        },
        E: {
          deb: ["Sur un <b>allié</b>, Pix le protège avec un bouclier puis le suit. Sur un <b>ennemi</b>, Pix le blesse, le suit et te permet de le voir.", "Mettre le bouclier trop tôt, avant que l'ennemi tape : il disparaît sans servir. Mets-le quand ton allié se fait attaquer."],
          adv: ["«Pix à la rescousse !» : bouclier + Pix sur l'allié, ou dégâts + vision + Pix sur l'ennemi pour préparer le A à longue portée. Sur ennemi, c'est aussi un outil de [[track]] contre l'invisibilité.", "Bouclier préventif en [[trade]] : 8 à 10 s de recharge, et l'[[all-in]] ennemi arrive justement à ce moment. Bouclier en réaction au [[burst]]."],
          kw: ["Bouclier quand allié frappé", "Bouclier en réaction au burst"]
        },
        R: {
          deb: ["Ton allié devient géant : il gagne beaucoup de vie et projette en l'air les ennemis autour de lui. Utilise-le quand ton allié va <b>mourir</b>, ou quand des ennemis l'entourent.", "L'utiliser trop tard, quand ton allié est déjà mort, ou sur un allié qui n'était pas en danger."],
          adv: ["«Croissance prodigieuse» : PV bonus + projection autour de l'allié + halo de ralentissement. Meilleur usage : sur l'allié que les plongeurs viennent d'atteindre (projection de tous les plongeurs) ou sur ton [[frontline]] pour un [[engage]] de zone.", "Le garder pour le moment parfait jusqu'à la mort de ton carry : dans le doute, le R tôt sur un carry ciblé sauve plus de combats que le R parfait jamais lancé."],
          kw: ["R sur l'allié en danger", "R : projette les plongeurs"]
        }
      },
      links: {
        deb: "Envoie Pix sur l'ennemi avec <kbd>E</kbd>, puis lance <kbd>A</kbd> : Pix tire depuis l'ennemi et ne peut pas le rater. Dans un combat, garde <kbd>Z</kbd> et <kbd>R</kbd> pour sauver ton tireur.",
        adv: "E ennemi → A : la [[poke]] longue portée qui gagne la ligne. En défense, l'ordre suit la menace : Z sur le plongeur (coupe ses sorts), R sur la cible attaquée (projection + PV), E bouclier, A pour ralentir la poursuite. En attaque : Z vitesse + E sur ton ADC pour un [[all-in]]."
      },
      combos: [
        { n: 'Sauver ton tireur', k: 'Z R E', deb: "Un ennemi saute sur ton tireur : <kbd>Z</kbd> sur l'ennemi (il devient un animal), <kbd>R</kbd> sur ton tireur, puis <kbd>E</kbd> pour le bouclier.", adv: "Polymorphie sur le plongeur, R sur l'ADC (projette les autres plongeurs), bouclier E. Ordre selon la menace : d'abord ce qui empêche les dégâts." },
        { n: 'Taper de loin en ligne', k: 'E A', deb: "<kbd>E</kbd> sur l'ennemi (Pix va sur lui), puis tout de suite <kbd>A</kbd> : Pix tire depuis l'ennemi.", adv: "E ennemi → A : le projectile de Pix part de la cible, portée étendue et touche garantie. [[Trade]] gagnant à chaque recharge." },
        { n: 'Lancer ton tireur', k: 'Z E', deb: "Pour attaquer ensemble : <kbd>Z</kbd> sur ton tireur (plus rapide), et <kbd>E</kbd> pour le protéger pendant qu'il tape.", adv: "Z vitesse d'attaque + E bouclier/Pix sur l'ADC : son [[all-in]] gagne en DPS et en survie. Seulement si la menace de [[dive]] adverse est déjà neutralisée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Reste à côté de ton tireur et tape l'ennemi avec <kbd>E</kbd> puis <kbd>A</kbd> quand il vient récolter. Pose une balise dans le buisson de la rivière."],
          ["Niveau 6", "Avec ton ultime, tu peux sauver ton tireur presque à chaque fois. Joue plus en avant avec lui."],
          ["Après 14:00", "Va avec ton tireur partout. Pose des balises autour du Dragon et du Baron avant les combats."],
          ["Fin de partie", "Ne quitte plus ton tireur : il gagne les combats s'il reste en vie, et c'est toi qui le gardes en vie."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] E → A à chaque [[last hit]] ennemi, niveau 2 [[trade]] avec Pix sur l'ADC. Contre un [[engage]] support, garde Z pour lui."],
          ["6 à 14", "Vision rivière et Dragon, accompagne ton ADC sur le [[push]] avant objectif. [[Roam]] mid seulement si ton ADC est en sécurité sous tour."],
          ["14 à 25", "[[Peel]] avant tout : place-toi entre ton carry et la menace de [[dive]]. Vision profonde avec ton [[jungler]] avant chaque objectif."],
          ["25+", "Reste au contact de ton [[hypercarry]]. Ton R et ton Z valent plus que n'importe quel dégât : ne les dépense jamais en [[poke]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne touche pas les sbires : laisse l'ADC gérer la [[vague|wave management]], et [[poke]] le champion quand il fait ses [[last hit]]."],
        ["Avant un Dragon", "Aide ton ADC à [[push]] (attaques sur les sbires) pour arriver avec la [[prio]], puis place la vision."],
        ["Quand ton ADC rentre", "Profite-en pour poser la vision ou [[roam]] mid avec ton [[jungler]], jamais pour rester seule en ligne."],
        ["Contre un [[lane bully]]", "Aide à [[freeze]] près de ta tour : ton A ralentit les [[engage]], ton [[jungler]] a le temps d'arriver."]
      ],
      spikes: {
        strong: "Niveau 2 (E + A), niveau 6 (R qui sauve tout), et en fin de partie avec un [[hypercarry]] qui a ses objets : elle multiplie son DPS et sa survie.",
        weak: "Face aux supports à longue portée qui la [[poke]], et si son ADC est très en retard : elle n'a pas de dégâts pour porter seule.",
        list: [["Niveau 2", "E puis A : trade"], ["Niveau 6", "R : sauve ton tireur"], ["Premier objet", "Boucliers renforcés", 6617], ["Fin de partie", "Hypercarry protégé"]]
      },
      matchups: {
        hard: [
          ["Brand", "Ses dégâts de zone et sa portée te forcent à reculer. Reste derrière tes sbires et garde E pour le bouclier quand il touche son étourdissement."],
          ["Zyra", "Ses plantes et sa portée contrôlent la ligne. Pose ta vision dans les buissons, et utilise E sur l'ennemi pour toucher de loin."],
          ["Xerath", "Il te tape de très loin : tu ne peux pas répondre. Joue derrière les sbires et punis-le avec ton jungler."],
          ["Velkoz", "Sa portée est plus longue que la tienne : esquive ses sorts sur les côtés et ne reste pas derrière tes sbires groupés."],
          ["Senna", "Elle te tape de loin et récupère de la portée avec le temps. Profite du niveau 2 pour l'échange E → A."]
        ],
        easy: [
          ["Leona", "Ta transformation coupe son [[engage]] : garde Z pour le moment où elle saute sur ton ADC."],
          ["Rell", "Elle doit arriver au contact : Z sur elle quand elle charge, et ralentis-la avec A."],
          ["Alistar", "Garde Z pour son saut : transformé, il ne peut plus projeter ton ADC."],
          ["Sona", "Faible au début et sans moyen de fuir : [[poke]] avec E → A à chaque recharge."],
          ["Yuumi", "Elle ne peut pas se défendre en ligne : [[trade]] sur l'ADC d'en face quand elle est sur lui."]
        ]
      },
      synergy: [
        ["Jinx", "Ton Z (vitesse) et ton R la gardent en vie le temps que son passif se déclenche."],
        ["KogMaw", "Il ne bouge pas : il a besoin de toi pour [[peel]], et Pix ajoute des tirs à ses attaques rapides."],
        ["Twitch", "Ton Z (vitesse d'attaque) et ton bouclier rendent son ultime encore plus dangereux."],
        ["Zeri", "Elle attaque en courant : ta vitesse et ton bouclier lui permettent de rester au bon endroit."]
      ],
      builds: [
        ["Contre beaucoup de [[CC]]", [3222], "Bénédiction de Mikael : enlève le [[CC]] sur ton ADC, la seule chose que ton R ne règle pas."],
        ["Avec un ADC à auto-attaques", [3504], "Encensoir ardent : tes boucliers donnent vitesse d'attaque et dégâts à ton ADC."],
        ["Contre une équipe qui engage de loin", [2065], "Chant de guerre de Shurelya : la vitesse de groupe pour sortir de l'[[engage]] ennemi."],
        ["Contre beaucoup de [[poke]] ou de zone", [3107], "Rédemption plus tôt : soigne toute l'équipe après la [[poke]], avant l'objectif."]
      ],
      teamfight: "Reste collée à ton [[hypercarry]], un pas derrière lui. Ne lance rien au début du combat : attends la première menace. Quand un plongeur saute : Z sur lui, R sur ton carry, E bouclier, A pour ralentir les autres. Si personne ne plonge, Z vitesse et E sur ton carry pour qu'il tape plus vite. Tu ne cherches jamais les kills.",
      mistakes: {
        deb: [
          ["Transformer le mauvais ennemi", "Garde <kbd>Z</kbd> pour l'ennemi qui saute sur ton tireur, pas pour celui qui reste loin."],
          ["L'ultime trop tard", "Lance <kbd>R</kbd> dès que ton allié tombe à moitié de vie avec des ennemis autour : après, c'est trop tard."],
          ["Pix sur toi", "Envoie Pix sur ton tireur : il tire avec lui et le protège."],
          ["Quitter ton tireur", "Lulu ne fait pas de dégâts seule. Reste toujours près de celui que tu protèges."]
        ],
        adv: [
          ["Z en [[poke]]", "Polymorphie gaspillée = [[engage]] ennemi sans réponse pendant 18 s."],
          ["R sur la mauvaise cible", "Le R va sur l'allié que les plongeurs ciblent, pas forcément ton ADC : regarde qui est [[focus]]."],
          ["Bouclier préventif", "E avant le [[burst]] = bouclier perdu au moment où il compte."],
          ["[[Roam]] en laissant l'ADC seul face à une [[lane bully]]", "Ta valeur, c'est sa survie : [[roam]] seulement après un [[crash]] et un [[back]] de l'ADC."]
        ]
      },
      enemy: {
        deb: [
          ["Les ennemis vont sauter sur ton tireur pour le tuer en premier.", "Garde <kbd>Z</kbd> et <kbd>R</kbd> pour ce moment-là."],
          ["Leur support va te taper de loin en ligne.", "Reste derrière tes sbires, et réponds avec <kbd>E</kbd> sur lui puis <kbd>A</kbd>."],
          ["Ils vont essayer de te tuer toi d'abord, parce que tu protèges les autres.", "Reste derrière ton tireur, jamais devant."]
        ],
        adv: [
          ["[[Dive]] sur ton [[hypercarry]].", "Z sur le premier plongeur, R sur la cible, et Bénédiction de Mikael si leur [[engage]] repose sur un [[CC]] ciblé."],
          ["[[Poke]] à longue portée pour t'user avant l'objectif.", "Rédemption, vision pour [[flank]] et pousser l'[[engage]] de ton équipe."],
          ["Ils te [[focus]] pour couper la protection.", "Place-toi derrière ton ADC, et garde un E pour toi si tu es la cible."]
        ]
      },
      compact: {
        deb: {
          early: ["E sur l'ennemi, puis A", "Balise buisson de rivière"],
          mid: ["Reste avec ton tireur", "Balises autour du Dragon"],
          late: ["Colle ton tireur", "Garde Z et R"],
          keys: ["Z sur l'ennemi qui saute", "R sur l'allié en danger", "Pix sur ton tireur"]
        },
        adv: {
          early: ["Poke E puis A", "Z réservé à l'engage"],
          mid: ["Vision avant objectif", "Roam seulement après crash"],
          late: ["Peel, jamais de poke", "Z vitesse si personne ne plonge"],
          keys: ["Z le plongeur, R la cible", "Bouclier en réaction", "Mikael contre le CC ciblé"]
        }
      }
    }
  }
};
