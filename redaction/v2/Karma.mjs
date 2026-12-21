export default {
  id: 'Karma',
  roles: {
    support: {
      identity: {
        deb: "Karma est une support qui <b>harcèle et protège</b>. Son ultime <kbd>R</kbd> n'est pas un gros sort : il <b>renforce le prochain sort</b> que tu lances. Avec lui, ton bouclier <kbd>E</kbd> protège toute ton équipe et la fait courir plus vite.",
        adv: "[[Enchanteur]] de [[poke]] et de vitesse : «Mantra» est disponible dès le niveau 1 et renforce A, Z ou E ; «Concentration ardente» réduit sa recharge quand tes sorts touchent des champions. En ligne, A renforcé gagne les [[trade]] ; en combat, E renforcé lance ou annule un combat pour toute l'équipe. Sa [[win condition]] : dominer la ligne tôt au [[poke]], puis jouer l'[[engage]] ou le [[disengage]] de groupe."
      },
      spells: {
        P: {
          deb: ["Quand tes sorts touchent un ennemi, ton ultime revient plus vite. Touche souvent l'ennemi avec <kbd>A</kbd> pour l'avoir souvent.", "Lancer tes sorts sur les sbires seulement : ils ne réduisent pas ta recharge."],
          adv: ["«Concentration ardente» : recharge de Mantra réduite par les sorts qui touchent un champion (davantage avec Mantra). Ton [[poke]] alimente ton Mantra.", "Rester passive en ligne : Mantra revient lentement."],
          kw: ["Toucher : ultime revient", "Harcèle souvent"]
        },
        A: {
          deb: ["Tu lances une boule qui explose sur le premier ennemi. Avec ton ultime avant, elle laisse aussi une zone qui explose une deuxième fois et ralentit.", "La lancer à travers les sbires : elle explose sur eux."],
          adv: ["«Flamme intérieure» : [[skillshot]] de [[poke]] ; avec Mantra, zone de [[slow]] et seconde explosion. R + A est ton [[trade]] de ligne principal.", "Gâcher Mantra sur A quand un [[engage]] adverse arrive : garde-le pour E."],
          kw: ["A : boule", "Avec ultime : zone"]
        },
        Z: {
          deb: ["Tu te lies à un ennemi : si le lien tient quelques secondes, il est <b>immobilisé</b>. Avec ton ultime avant, tu te soignes et il est immobilisé plus longtemps.", "Le lancer sur un ennemi qui peut sortir facilement du lien."],
          adv: ["«Volonté concentrée» : lien puis [[root]] s'il n'est pas brisé ; avec Mantra, soin et [[root]] plus long. Utile contre un plongeur qui reste au contact.", "Z de loin sur une cible mobile : le lien casse."],
          kw: ["Z : lien", "Puis immobilise"]
        },
        E: {
          deb: ["Tu donnes un <b>bouclier</b> et de la vitesse à un allié. Avec ton ultime avant, tous les alliés autour reçoivent aussi bouclier et vitesse.", "Le garder pour toi seule : ton tireur a aussi besoin de protection."],
          adv: ["«Exaltation» : [[shield]] + [[MS]] ; avec Mantra, bouclier de groupe et [[MS]] pour tous les alliés proches. Sert à l'[[engage]] d'équipe ou à la fuite.", "R + E en ligne pour rien : tu perds ton outil de combat."],
          kw: ["E : bouclier et vitesse", "Avec ultime : à tous"]
        },
        R: {
          deb: ["Ton ultime renforce ton prochain sort. Pour harceler, utilise-le avant <kbd>A</kbd>. En combat, avant <kbd>E</kbd> pour protéger tout le monde.", "L'oublier : il revient vite, utilise-le souvent."],
          adv: ["«Mantra» : renforcement du sort suivant, dès le niveau 1, recharge courte. Choix selon la situation : A pour [[poke]], E pour le groupe, Z pour [[peel]].", "Garder Mantra en réserve trop longtemps : sa recharge est courte."],
          kw: ["R : renforce le suivant", "A, Z ou E"]
        }
      },
      links: {
        deb: "En ligne : <kbd>R</kbd> puis <kbd>A</kbd> pour harceler. En combat : <kbd>R</kbd> puis <kbd>E</kbd> pour protéger et accélérer toute l'équipe. <kbd>Z</kbd> sur l'ennemi qui fonce sur ton tireur.",
        adv: "[[Poke]] : R → A. [[Engage]] ou fuite : R → E. [[Peel]] : Z sur le plongeur, puis E sur l'[[ADC]]."
      },
      combos: [
        { n: 'Harcèlement', k: 'R A', deb: "Ultime puis boule : zone qui explose.", adv: "R → A : [[poke]] et [[slow]]." },
        { n: 'Groupe', k: 'R E', deb: "Ultime puis bouclier : toute l'équipe est protégée.", adv: "R → E : [[engage]] ou fuite de groupe." },
        { n: 'Protection', k: 'Z E', deb: "Lien sur l'ennemi, bouclier sur ton tireur.", adv: "Z sur le plongeur, E sur l'[[ADC]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Ultime puis boule sur leur tireur quand il prend un sbire."],
          ["Niveaux 4 à 6", "Bouclier sur ton tireur quand il échange."],
          ["Après 10:00", "Accompagne ton jungler avec le bouclier de groupe."],
          ["Après 14:00", "Ultime puis bouclier pour lancer ou fuir un combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] R + A, [[lane bully]]."],
          ["6 à 14", "Vision, [[roam]] avec E pour la vitesse."],
          ["14 à 25", "[[Engage]] R + E avec ton équipe."],
          ["25+", "[[Disengage]] ou [[peel]] selon la composition."]
        ]
      },
      waves: [
        ["Pour harceler", "Pendant que leur tireur prend un sbire, R + A sur lui."],
        ["Après un bon échange", "Laisse ton tireur pousser pour les [[plaques]]."],
        ["Avant un [[roam]]", "Pousse avec ton tireur, puis va au mid avec la vitesse de E."]
      ],
      spikes: {
        strong: "Niveaux 1 à 3 en ligne, et après Régénérateur de pierre de lune.",
        weak: "Contre les supports qui plongent sans s'arrêter.",
        list: [["Niveau 1", "Mantra dispo"], ["Premier objet", "Boucliers renforcés", 6617], ["Deux objets", "Soins renforcés", 6616], ["Trois objets", "Soin de zone", 3107]]
      },
      matchups: {
        hard: [
          ["Leona", "Elle fonce sur vous et ton lien casse mal sur elle. Garde R + E pour fuir quand elle saute, et ne reste pas devant ton tireur."],
          ["Nautilus", "Son crochet attrape ton tireur. Reste derrière les sbires et garde Z pour le tenir après son crochet."],
          ["Pyke", "Il t'attire et te tue sans perdre de vie. Joue derrière les sbires et R + E dès qu'il te touche."],
          ["Blitzcrank", "Son grappin vous isole. Bouclier sur la cible attrapée, Z sur Blitzcrank pour l'immobiliser."],
          ["Rakan", "Il saute et revient vite. Garde Z pour quand il atterrit."]
        ],
        easy: [
          ["Soraka", "Elle n'a pas de fuite et doit s'approcher pour soigner : R + A à chaque soin."],
          ["Sona", "Fragile tôt : harcèle à R + A sur elle."],
          ["Yuumi", "Son tireur est seul : harcèle-le, elle ne protège pas assez."],
          ["Janna", "Elle n'a pas de gros dégâts : ton harcèlement gagne la ligne."],
          ["Nami", "Elle doit s'approcher pour son bond : boule dès qu'elle avance."]
        ]
      },
      synergy: [
        ["Ezreal", "Vous harcelez tous les deux de loin : leur ligne arrive basse à chaque combat."],
        ["Lucian", "Ton bouclier et ta vitesse le font entrer et sortir après ses dashes."],
        ["Caitlyn", "Ton harcèlement et ses pièges : leur tireur ne peut pas avancer."],
        ["Jinx", "Ta vitesse l'aide à se placer et ton bouclier la garde en vie."]
      ],
      builds: [
        ["Contre beaucoup de [[CC]]", [3222], "Bénédiction de Mikael : libère ton tireur d'un [[stun]]."],
        ["Contre du [[poke]] constant", [3107], "Rédemption : soin de zone avant le combat."],
        ["Avec un tireur qui tape vite", [6616], "Bâton des flots : tes boucliers donnent des dégâts."],
        ["Pour plus de harcèlement", [6620], "Échos d'Helia : tes boucliers font aussi des dégâts."]
      ],
      teamfight: "Reste derrière ton tireur. Ultime puis bouclier <kbd>E</kbd> pour accélérer toute l'équipe vers le combat, ou pour fuir. Lien <kbd>Z</kbd> sur l'ennemi qui plonge sur ton tireur.",
      mistakes: {
        deb: [
          ["Ultime gâché sur les sbires", "Garde-le pour harceler l'ennemi ou protéger ton équipe."],
          ["Boule à travers les sbires", "Elle explose sur eux : vise quand l'ennemi est dégagé."],
          ["Bouclier sur toi seule", "Ton tireur en a besoin quand il est attaqué."]
        ],
        adv: [
          ["Mantra sur A avant un [[engage]] adverse", "Garde-le pour E : il sauve tout le monde."],
          ["Z de loin sur une cible mobile", "Le lien casse : lance-le au contact."],
          ["Jouer passive en ligne", "Ton [[poke]] fait revenir Mantra : harcèle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur ton tireur.", "Garde ultime + bouclier pour fuir."],
          ["Ils vont se cacher derrière les sbires.", "Attends un trou pour ta boule."]
        ],
        adv: [
          ["Ils ont de l'[[engage]] dur.", "R + E en [[disengage]], Z sur le plongeur."],
          ["Ils ont du [[poke]].", "Rédemption et E pour soutenir."]
        ]
      },
      compact: {
        deb: {
          early: ["Ultime puis boule", "Harcèle leur tireur", "Bouclier en échange"],
          mid: ["Aide ton jungler", "Vision autour du dragon"],
          late: ["Ultime puis bouclier", "Lien sur le plongeur"],
          keys: ["R : renforce le suivant", "E : bouclier et vitesse", "Z : lien qui immobilise"]
        },
        adv: {
          early: ["Poke R plus A", "Lane bully niveau 1", "Plaques avec ton ADC"],
          mid: ["Roam avec la vitesse", "Vision en avance"],
          late: ["Engage R plus E", "Peel avec Z"],
          keys: ["Sorts qui touchent : Mantra", "Mikael contre CC", "Garde Mantra pour E"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au mid, Karma est une <b>magicienne qui harcèle</b>. Elle fait beaucoup de dégâts avec sa boule <kbd>A</kbd> renforcée par son ultime, et protège son équipe avec son bouclier quand un combat commence.",
        adv: "Mage de [[poke]] avec utilité : R + A fait de gros dégâts de zone tôt, et la [[MS]] de groupe de R + E aide les [[roam]] et les [[rotate]]. Moins de dégâts en fin de partie que les mages purs. Sa [[win condition]] : gagner la ligne au [[poke]], [[roam]] vite, puis [[siege]] et [[poke]] avant les combats."
      },
      spells: {
        P: {
          deb: ["Toucher le mage ennemi avec tes sorts fait revenir ton ultime plus vite. Harcèle-le souvent pour renforcer ta boule souvent.", "Viser seulement les sbires : ton ultime revient lentement."],
          adv: ["«Concentration ardente» : touche le champion pour réduire la recharge de Mantra ; plus de Mantra = plus de [[poke]] renforcé.", "[[Waveclear]] sans toucher l'adversaire : peu de Mantra."],
          kw: ["Touche le mage", "Ultime plus souvent"]
        },
        A: {
          deb: ["Ta boule est ton sort principal. Avec ton ultime avant, elle fait une deuxième explosion et ralentit : énorme au mid.", "La lancer sans ultime quand il est prêt : tu perds la zone et ses gros dégâts."],
          adv: ["«Flamme intérieure» : R + A = [[burst]] de zone et [[waveclear]] ; avec Écho de Luden, gros [[poke]] au niveau 6.", "A renforcée dans la vague sans le mage : tu perds ton [[trade]]."],
          kw: ["R puis A", "Gros dégâts de zone"]
        },
        Z: {
          deb: ["Le lien immobilise l'assassin qui reste sur toi. Avec ultime avant, tu te soignes aussi.", "Le lancer sur un mage loin de toi : il sort du lien."],
          adv: ["«Volonté concentrée» : [[root]] contre les assassins au contact ({c:Zed}, {c:Talon}) ; R + Z en [[sustain]] d'urgence.", "Z en ouverture sur un mage mobile : il sort du lien avant l'immobilisation."],
          kw: ["Z : contre l'assassin", "Avec ultime : soin"]
        },
        E: {
          deb: ["Bouclier et vitesse pour toi ou un allié. Pour aller aider une autre ligne, utilise-le pour courir plus vite.", "Le garder quand un assassin arrive : le bouclier ne sert qu'avant son combo."],
          adv: ["«Exaltation» : [[MS]] pour [[roam]] et [[shield]] contre le [[burst]] ; R + E en [[rotate]] de groupe.", "E gâché en ligne : tu n'as plus de vitesse pour [[roam]] ou fuir."],
          kw: ["E : vitesse", "Pour aider ailleurs"]
        },
        R: {
          deb: ["Au mid, garde surtout ton ultime pour la boule <kbd>A</kbd>.", "L'utiliser sur le bouclier sans danger : ta boule perd ses gros dégâts."],
          adv: ["«Mantra» : priorité R + A en ligne, R + E en combat de groupe.", "Mantra sur Z sans menace : tu perds un [[trade]] R + A."],
          kw: ["Ultime : boule", "Combat : bouclier"]
        }
      },
      links: {
        deb: "<kbd>R</kbd> puis <kbd>A</kbd> sur le mage ennemi. <kbd>Z</kbd> sur l'assassin qui fonce. <kbd>E</kbd> pour aller aider une autre ligne.",
        adv: "R + A (Luden) → A → Z si la cible reste. [[Roam]] : E. Combat : R + E."
      },
      combos: [
        { n: 'Poke', k: 'R A', deb: "Ultime, boule.", adv: "R + A sur le mage." },
        { n: 'Contre assassin', k: 'Z E', deb: "Lien, bouclier.", adv: "Z au contact → E." },
        { n: 'Roam', k: 'E', deb: "Bouclier pour courir.", adv: "E pour [[roam]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle à R + A quand il prend un sbire."],
          ["Niveaux 4 à 6", "Pousse la vague à R + A, va aider."],
          ["Après 10:00", "Harcèle avant les objectifs."],
          ["Après 14:00", "Ultime + bouclier pour le combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] R + A, [[prio]]."],
          ["6 à 14", "[[Roam]] E, [[rotate]]."],
          ["14 à 25", "[[Siege]] et [[poke]]."],
          ["25+", "R + E en groupe."]
        ]
      },
      waves: [
        ["Pour [[roam]]", "Tue la vague à R + A et pars avec E."],
        ["Contre un assassin", "Reste loin et nettoie la vague de loin."],
        ["Avant un [[objectif]]", "Pousse et [[poke]] leur groupe."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6, puis après Écho de Luden.",
        weak: "Fin de partie contre les mages qui font plus de dégâts.",
        list: [["Niveau 1", "Mantra dispo"], ["Premier objet", "Gros dégâts de zone", 6655], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Zed", "Il arrive sur toi par ses ombres et ton lien casse quand il repart. Achète Sablier de Zhonya et garde R + Z pour après son ultime."],
          ["Fizz", "Sa perche esquive ta boule et ton lien. Garde la boule pour après sa perche, et E pour fuir son ultime."],
          ["Kassadin", "Il encaisse tes sorts magiques et te rattrape plus tard. Harcèle-le fort avant le niveau 6, puis reste avec ton équipe."],
          ["Yasuo", "Son mur de vent bloque ta boule. Harcèle quand le mur est utilisé, et lien s'il reste sur toi."],
          ["Katarina", "Elle saute partout et ton lien casse. Boule renforcée sur ses dagues pour la ralentir, Zhonya contre son ultime."]
        ],
        easy: [
          ["Viktor", "Il a peu de fuite tôt : R + A à chaque [[last hit]]."],
          ["Azir", "Fragile tôt : harcèle-le avant ses objets."],
          ["Veigar", "Lent tôt : ton harcèlement l'empêche de [[farm]] ses cumuls."],
          ["Ryze", "Il doit s'approcher : boule renforcée quand il avance."],
          ["Malzahar", "Ta boule casse son bouclier : harcèle avant chaque échange."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène groupe les ennemis sous ta boule renforcée."],
        ["Nocturne", "Ta vitesse de groupe accélère vos [[roam]] et son ultime fait le reste."],
        ["Ezreal", "Il harcèle aussi de loin : l'équipe ennemie arrive basse aux [[objectif]]."],
        ["Amumu", "Son ultime immobilise tout le monde : ta boule renforcée touche tout."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu deviens intouchable pendant leur [[burst]]."],
        ["Contre de la RM", [3135], "Bâton du vide : tes boules traversent leur résistance magique."],
        ["Pour harceler plus fort", [6655], "Écho de Luden : gros dégâts de zone à la boule renforcée."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts sur les cibles basses."]
      ],
      teamfight: "Reste derrière ton équipe. Harcèle à R + A avant le combat. Quand ça commence, R + E pour accélérer et protéger tout le monde, et Z sur l'assassin qui t'atteint.",
      mistakes: {
        deb: [
          ["Lancer la boule sans ultime quand il est prêt", "Avec l'ultime, elle fait bien plus de dégâts : utilise-les ensemble."],
          ["Rester au mid au lieu d'aider", "Ton bouclier te fait courir vite : pousse et va aider une autre ligne."],
          ["Lien de loin sur un mage", "Il sort du lien : garde-le pour l'assassin au contact."]
        ],
        adv: [
          ["Mantra gâché sur E en ligne", "En ligne, R + A gagne le [[trade]] ; garde R + E pour le combat."],
          ["Jouer pour la fin de partie", "Tu fais moins de dégâts tard : prends ton avance avant."],
          ["[[Waveclear]] sans toucher le mage", "Le Mantra revient lentement : vise aussi le champion."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Lien sur celui qui reste au contact, puis bouclier pour fuir."],
          ["Ils vont se cacher derrière les sbires.", "Tue la vague, puis harcèle quand il n'a plus de protection."]
        ],
        adv: [
          ["Ils jouent des assassins.", "Sablier de Zhonya et reste derrière ta [[frontline]]."],
          ["Ils jouent du [[poke]] plus long.", "R + E pour [[engage]] avant qu'ils vous usent."]
        ]
      },
      compact: {
        deb: {
          early: ["Ultime puis boule", "Harcèle le mage", "Pousse la vague"],
          mid: ["Bouclier pour courir", "Aide une autre ligne"],
          late: ["Harcèle avant combat", "Ultime puis bouclier"],
          keys: ["R : renforce A", "Z : contre l'assassin", "E : vitesse"]
        },
        adv: {
          early: ["Poke au niveau 1", "Prio de la vague", "Luden en premier"],
          mid: ["Roam avec E", "Rotate avec l'équipe"],
          late: ["Siege et poke", "R plus E en groupe"],
          keys: ["Touche le champion", "Zhonya contre assassins", "Z au contact"]
        }
      }
    },
    top: {
      identity: {
        deb: "Au top, Karma est une <b>magicienne à distance</b> contre des combattants au corps à corps. Elle les <b>harcèle</b> de loin pour qu'ils ne puissent pas bien prendre leurs sbires, et les immobilise s'ils foncent sur elle.",
        adv: "Mage de [[lane bully]] au top : R + A punit chaque [[last hit]] des combattants de mêlée, Z les tient au contact, E et sa [[MS]] permettent de fuir. Sa [[win condition]] : gagner la ligne au [[poke]], prendre les [[plaques]], puis [[rotate]] vers les [[objectif]] avec la vitesse de groupe."
      },
      spells: {
        P: {
          deb: ["Toucher l'ennemi fait revenir ton ultime plus vite. Au top, harcèle chaque fois qu'il vient prendre un sbire.", "Laisser l'ennemi prendre ses sbires sans le toucher : il prend ses sbires tranquille et te rattrape."],
          adv: ["«Concentration ardente» : chaque A sur le combattant de mêlée rapproche le Mantra suivant.", "Rester loin sans toucher : ton Mantra revient lentement."],
          kw: ["Touche à chaque sbire", "Ultime revient"]
        },
        A: {
          deb: ["Ta boule harcèle de loin. Avec ton ultime, la zone ralentit : le combattant ne peut plus t'atteindre.", "La lancer quand il est caché derrière les sbires : elle explose sur eux."],
          adv: ["«Flamme intérieure» : R + A sur chaque [[last hit]] adverse ; le [[slow]] coupe son approche.", "A gâchée sur la vague quand il avance : tu n'as plus rien pour le ralentir."],
          kw: ["Boule à chaque sbire", "Zone : ralentit"]
        },
        Z: {
          deb: ["Le lien immobilise le combattant qui reste sur toi. Avec ultime, tu te soignes.", "Le lancer de trop loin : il sort du lien."],
          adv: ["«Volonté concentrée» : [[root]] quand il s'engage au contact, R + Z pour gagner un [[all-in]] court.", "Z sur un combattant qui a son dash : il casse le lien."],
          kw: ["Z : lien au contact", "Avec ultime : soin"]
        },
        E: {
          deb: ["Bouclier et vitesse pour fuir quand il fonce sur toi.", "L'utiliser trop tôt : il n'en reste plus quand il fonce."],
          adv: ["«Exaltation» : [[MS]] de fuite contre l'[[engage]] ; [[rotate]] vers le dragon.", "E gâché avant son saut : il te rattrape."],
          kw: ["E : fuite", "Bouclier et vitesse"]
        },
        R: {
          deb: ["Au top, utilise-le surtout avant la boule, ou avant le lien si l'ennemi est sur toi.", "Le garder trop longtemps : sa recharge est courte, sers-t'en à chaque sbire qu'il prend."],
          adv: ["«Mantra» : R + A pour [[poke]], R + Z pour le [[1v1]] au contact.", "R + E en ligne sans danger : tu perds ton harcèlement."],
          kw: ["Ultime : boule", "Ou lien au contact"]
        }
      },
      links: {
        deb: "Ultime puis boule quand il prend un sbire. S'il fonce, lien <kbd>Z</kbd> puis bouclier <kbd>E</kbd> pour fuir.",
        adv: "R + A au [[last hit]] adverse. [[All-in]] adverse : Z → E → R + A."
      },
      combos: [
        { n: 'Punir', k: 'R A', deb: "Ultime, boule quand il prend un sbire.", adv: "R + A au [[last hit]]." },
        { n: 'Il fonce', k: 'Z E', deb: "Lien, bouclier, recule.", adv: "Z → E → recul." },
        { n: 'Contre', k: 'R Z', deb: "Ultime, lien : soin et immobilisation.", adv: "R + Z au contact." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle chaque fois qu'il vient prendre un sbire."],
          ["Niveaux 4 à 6", "Lien s'il fonce, bouclier pour fuir."],
          ["Après 10:00", "Prends les plaques de sa tour."],
          ["Après 14:00", "Va aider au dragon avec la vitesse."]
        ],
        adv: [
          ["0 à 6", "[[Poke]], [[lane bully]]."],
          ["6 à 14", "[[Plaques]], [[rotate]]."],
          ["14 à 25", "[[Poke]] avant les [[objectif]]."],
          ["25+", "R + E en groupe."]
        ]
      },
      waves: [
        ["Contre un combattant", "Laisse la vague au milieu : il doit avancer à découvert pour [[farm]]."],
        ["Pour les [[plaques]]", "Pousse à R + A et tape la tour."],
        ["Contre un [[gank]]", "Garde E pour fuir."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6, puis après Écho de Luden.",
        weak: "Contre les tanks qui encaissent.",
        list: [["Niveau 1", "Mantra dispo"], ["Premier objet", "Dégâts de zone", 6655], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son armure et sa RM tiennent ton harcèlement, et son ultime t'atteint. Garde E pour fuir après son ultime, et prends les [[plaques]] tôt."],
          ["Kennen", "Il a aussi de la portée et ses étourdissements passent ton bouclier. Joue derrière les sbires et lien quand il saute."],
          ["Mordekaiser", "Son ultime t'isole et tu ne peux pas fuir. Garde R + Z pour le combat dans son monde."],
          ["Olaf", "Son ultime l'immunise contre ton lien. Recule avec E dès qu'il l'active."],
          ["Teemo", "Il a de la portée et des champignons. Boule renforcée quand il touche un sbire."]
        ],
        easy: [
          ["Darius", "Il doit s'approcher : boule renforcée à chaque [[last hit]], lien s'il fonce."],
          ["Garen", "Il fonce en ligne droite : lien puis E pour fuir."],
          ["Nasus", "Il a besoin de [[farm]] : harcèle à chaque sbire qu'il frappe."],
          ["Sett", "Au contact seulement : boule et recul."],
          ["Renekton", "Son saut ne te suit pas loin : lien quand il atterrit."]
        ]
      },
      synergy: [
        ["JarvanIV", "Il plonge sous ta ligne : ton lien et ta boule finissent la cible."],
        ["Nidalee", "Elle harcèle aussi : vous gagnez la ligne avant le combat."],
        ["Sejuani", "Son ultime immobilise : ta boule renforcée touche tout."],
        ["Orianna", "Vos deux harcèlements de zone affaiblissent l'équipe ennemie."]
      ],
      builds: [
        ["Contre un [[dive]]", [3157], "Sablier de Zhonya : intouchable quand ils te plongent."],
        ["Contre des tanks", [3135], "Bâton du vide : tes boules traversent leur RM."],
        ["Pour harceler plus fort", [6655], "Écho de Luden : grosse boule renforcée."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."]
      ],
      teamfight: "Reste derrière. Harcèle avant le combat. R + E pour lancer l'équipe vers eux, ou pour fuir. Lien sur le combattant qui plonge sur toi.",
      mistakes: {
        deb: [
          ["Laisser l'ennemi prendre ses sbires", "Chaque sbire qu'il prend est une occasion de le harceler."],
          ["Lien de trop loin", "Il sort du lien : lance-le quand il est au contact."],
          ["Bouclier gâché avant son saut", "Garde-le pour fuir quand il fonce."]
        ],
        adv: [
          ["Mantra sur E en ligne sans danger", "R + A est ton outil de ligne."],
          ["Rester au top après la ligne", "Tu rapportes plus en [[rotate]] vers les [[objectif]]."],
          ["Combattre un tank de face", "Il encaisse : harcèle ses carrys."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Lien puis bouclier pour fuir."],
          ["Leur jungler va venir.", "Garde E pour courir vers ta tour."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Zhonya, et pas de [[push]] sans vision."],
          ["Ils ont des tanks.", "Bâton du vide, [[poke]] la [[backline]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle à chaque sbire", "Ultime puis boule", "Lien s'il fonce"],
          mid: ["Prends les plaques", "Aide au dragon"],
          late: ["Harcèle avant combat", "Bouclier pour l'équipe"],
          keys: ["R : renforce A", "Z : lien", "E : fuis"]
        },
        adv: {
          early: ["Lane bully au top", "R plus A au last hit", "Slow coupe l'approche"],
          mid: ["Plaques puis rotate", "Luden en premier"],
          late: ["Poke avant objectif", "R plus E en groupe"],
          keys: ["R plus Z au contact", "E contre son saut", "Zhonya contre dive"]
        }
      }
    }
  }
};
