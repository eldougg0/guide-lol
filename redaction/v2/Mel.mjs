export default {
  id: 'Mel',
  roles: {
    mid: {
      identity: {
        deb: "Mel est une <b>magicienne</b> qui accumule des <b>marques</b> sur les ennemis avec tous ses coups. Quand un ennemi en a assez, il peut être <b>achevé</b> d'un coup. Son bouclier <kbd>Z</kbd> <b>détruit les projectiles</b> qui arrivent sur elle et les renvoie. Son ultime <kbd>R</kbd> frappe tous les ennemis marqués, <b>où qu'ils soient</b>.",
        adv: "Mage de [[poke]] et d'[[execute]] : «Luminescence incandescente» ajoute des projectiles à l'auto après chaque sort et applique Accablement (marques infinies, exécution au seuil). «Réfutation» détruit les projectiles adverses et renvoie des dégâts, «Piège solaire» [[root]] au centre. «Éclipse dorée» frappe tous les marqués sans limite de distance. Sa [[win condition]] : [[poke]] pour empiler les marques, puis R pour finir plusieurs cibles."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, ta prochaine attaque tire des projectiles en plus. Tous tes coups posent des marques ; à assez de marques, l'ennemi meurt d'un coup.", "Oublier l'attaque après un sort : tu perds des projectiles et des marques."],
          adv: ["«Luminescence incandescente» : projectiles bonus sur l'auto après sort, Accablement cumulable et exécution au seuil. Sort → auto pour empiler.", "Spam de sorts sans auto : moins de projectiles et de marques."],
          kw: ["Sort puis attaque", "Assez de marques : mort"]
        },
        A: {
          deb: ["Tu lances une salve de projectiles dans une zone. Si tu touches un champion, le sort revient plus vite.", "La lancer sur la vague seule quand le mage est à portée : la recharge reste longue."],
          adv: ["«Barrage lumineux» : salve de zone, recharge réduite en touchant un champion. Ton [[poke]] principal pour empiler Accablement.", "A sur les sbires : pas de recharge réduite."],
          kw: ["A : salve", "Champion touché : revient"]
        },
        Z: {
          deb: ["Une onde autour de toi <b>détruit les projectiles</b> ennemis qu'elle touche et les renvoie. Elle te donne aussi un bouclier et de la vitesse, à toi et à tes alliés proches.", "La lancer avant que le sort ennemi parte : vise le moment où il arrive."],
          adv: ["«Réfutation» : détruit et renvoie les projectiles, [[shield]] + [[MS]] de groupe. Contre les [[skillshot]] d'[[engage]] (crochets, flèches) et les ultimes à projectile.", "Z gâché sur un [[poke]] mineur : plus de défense contre l'[[engage]]."],
          kw: ["Z : renvoie les projectiles", "Bouclier et vitesse"]
        },
        E: {
          deb: ["Tu lances un orbe : au centre, l'ennemi est <b>immobilisé</b> ; autour, il est ralenti et prend des dégâts sur la durée.", "Viser le bord : seul le centre immobilise, le bord ralentit."],
          adv: ["«Piège solaire» : [[root]] au centre, [[slow]] et dégâts sur la durée autour. Ton outil de [[pick]] et de défense.", "E en [[waveclear]] : plus de [[root]] quand l'assassin arrive."],
          kw: ["E : orbe", "Centre : immobilise"]
        },
        R: {
          deb: ["Tu frappes <b>tous les ennemis marqués</b>, même loin. Plus ils ont de marques, plus ça fait mal.", "Le lancer quand les ennemis ont peu de marques : peu de dégâts."],
          adv: ["«Éclipse dorée» : frappe globale de tous les champions marqués, dégâts selon les cumuls. Après un combat ou un [[poke]] répété, elle finit plusieurs cibles.", "R trop tôt : peu de cumuls, peu de dégâts."],
          kw: ["R : frappe les marqués", "Même très loin"]
        }
      },
      links: {
        deb: "Salve <kbd>A</kbd>, puis attaque. Orbe <kbd>E</kbd> pour immobiliser. Si un projectile arrive sur toi, <kbd>Z</kbd>. Quand les ennemis ont beaucoup de marques, <kbd>R</kbd>.",
        adv: "A → auto → E → auto (cumuls) → R pour finir. Z en réponse aux [[skillshot]] adverses."
      },
      combos: [
        { n: 'Poke', k: 'A AA', deb: "Salve, puis attaque.", adv: "A → auto chargée." },
        { n: 'Pick', k: 'E A AA R', deb: "Orbe, salve, attaque, ultime.", adv: "E → A → auto → R." },
        { n: 'Défense', k: 'Z E', deb: "Renvoie, immobilise.", adv: "Z sur le projectile → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Salve sur le mage, puis attaque."],
          ["Niveaux 4 à 6", "Garde Z pour son gros projectile."],
          ["Niveau 6", "Ultime : finis les ennemis marqués."],
          ["Après 14:00", "Harcèle avant le combat, ultime après."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A + auto, [[prio]]."],
          ["6 à 14", "R après les [[skirmish]] de l'équipe."],
          ["14 à 25", "[[Poke]] avant les [[objectif]]."],
          ["25+", "R qui finit plusieurs cibles."]
        ]
      },
      waves: [
        ["Pour harceler", "Salve sur le mage quand il prend un sbire."],
        ["Pour [[roam]]", "Pousse avec la salve et pars."],
        ["Contre un assassin", "Laisse la vague près de ta tour, garde E."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Écho de Luden.",
        weak: "Contre les assassins sans projectiles.",
        list: [["Niveau 6", "Frappe globale"], ["Premier objet", "Gros dégâts", 6655], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Zed", "Ses ombres te tombent dessus et ton onde ne bloque pas ses coups au contact. Achète Sablier de Zhonya et garde E pour son retour d'ombre."],
          ["Fizz", "Il saute sur toi sans projectile à renvoyer et esquive ton orbe. Garde E pour après sa perche."],
          ["Kassadin", "Il encaisse les dégâts magiques et te rattrape plus tard. Harcèle-le fort avant le niveau 6."],
          ["Katarina", "Elle arrive par ses dagues, sans projectile à renvoyer. Orbe sur la dague où elle va sauter."],
          ["Akali", "Sa brume te cache sa position. Recule et lance l'orbe à sa sortie."]
        ],
        easy: [
          ["Xerath", "Son harcèlement est fait de projectiles : ton onde détruit son orbe et son ultime."],
          ["Veigar", "Sa boule d'énergie est un projectile : ton onde la renvoie, et son ultime aussi."],
          ["Lux", "Sa sphère est un projectile : renvoie-la, puis punis-la à l'orbe."],
          ["Velkoz", "Ses sorts lents sont faciles à renvoyer avec l'onde."],
          ["Ziggs", "Ses bombes sont des projectiles : onde au moment de l'impact."]
        ]
      },
      synergy: [
        ["Orianna", "Ses dégâts de zone posent des marques sur tout le monde avant ton ultime."],
        ["JarvanIV", "Son arène garde les ennemis groupés sous ta salve et ton orbe."],
        ["Amumu", "Son ultime immobilise : ton orbe touche au centre à coup sûr."],
        ["Ezreal", "Vous harcelez tous les deux : les ennemis arrivent marqués au combat."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable contre ceux qui ne lancent pas de projectile."],
        ["Contre de la RM", [3135], "Bâton du vide : tes marques font plus de dégâts."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ton ultime finit plus de cibles."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."]
      ],
      teamfight: "Reste derrière ton équipe et harcèle avant le combat pour poser des marques. Onde sur leur gros projectile, orbe sur celui qui plonge. Ultime quand plusieurs ennemis sont bien marqués.",
      mistakes: {
        deb: [
          ["Oublier l'attaque après un sort", "Elle tire des projectiles en plus et pose des marques : attaque à chaque fois."],
          ["Onde lancée trop tôt", "Elle doit toucher le projectile : lance-la quand il arrive."],
          ["Ultime sur des ennemis peu marqués", "Il fait peu de dégâts : harcèle avant."]
        ],
        adv: [
          ["Z sur un petit [[poke]]", "Garde-le pour l'[[engage]] ou l'ultime adverse."],
          ["E en [[waveclear]]", "Ton [[root]] protège contre l'assassin : garde-le."],
          ["Viser les sbires avec A", "Touche un champion pour réduire la recharge."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont lancer de gros sorts sur toi.", "Onde au bon moment : ils les reçoivent en retour."],
          ["Ils vont sauter sur toi au contact.", "Orbe et Zhonya : ton onde ne bloque pas les coups au contact."]
        ],
        adv: [
          ["Ils ont des assassins sans projectiles.", "Zhonya et position derrière ta [[frontline]]."],
          ["Ils ont du [[poke]] à projectiles.", "Garde l'onde pour leurs tirs les plus forts."]
        ]
      },
      compact: {
        deb: {
          early: ["Salve puis attaque", "Garde Z pour leur sort", "Empile les marques"],
          mid: ["Ultime sur les marqués", "Même très loin"],
          late: ["Harcèle avant combat", "Ultime après le combat"],
          keys: ["Z : renvoie projectiles", "E : immobilise", "R : frappe les marqués"]
        },
        adv: {
          early: ["Poke A puis auto", "Prio de la vague", "Luden en premier"],
          mid: ["R après les skirmish", "Poke les objectifs"],
          late: ["R finit plusieurs", "E en pick"],
          keys: ["Z sur les crochets", "Zhonya contre assassins", "Auto après chaque sort"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Mel <b>harcèle</b> la ligne du bas avec sa salve et <b>protège</b> son équipe en détruisant les projectiles ennemis avec <kbd>Z</kbd> : les crochets et grappins rebondissent sur elle. Son orbe <kbd>E</kbd> immobilise et son ultime finit les ennemis marqués.",
        adv: "Support mage anti-[[engage]] à projectile : «Réfutation» détruit les crochets ({c:Blitzcrank}, {c:Thresh}, {c:Nautilus}) et donne [[shield]] + [[MS]] à l'équipe. Elle [[poke]] fort en ligne et finit avec «Éclipse dorée». Sa [[win condition]] : gagner la ligne au [[poke]], annuler les [[engage]] à projectile, puis R après chaque combat."
      },
      spells: {
        P: {
          deb: ["Une attaque après chaque sort pose plus de marques. En ligne, salve puis attaque sur le tireur ennemi.", "Ne jamais attaquer : tes marques montent lentement."],
          adv: ["«Luminescence incandescente» : empile Accablement sur le tireur adverse en ligne.", "Oublier l'auto en ligne : les marques montent lentement."],
          kw: ["Sort puis attaque", "Marques sur leur tireur"]
        },
        A: {
          deb: ["Ta salve harcèle leur tireur. Ne vise pas les sbires : c'est l'or de ton tireur.", "Tuer les sbires de ton tireur : il perd son or."],
          adv: ["«Barrage lumineux» : [[poke]] sur leur [[ADC]] quand il [[last hit]].", "A sur la vague : tu pousses et voles l'or."],
          kw: ["A : salve sur leur tireur", "Laisse les sbires"]
        },
        Z: {
          deb: ["L'onde détruit les crochets, grappins et flèches ennemis. Lance-la quand le projectile arrive sur toi ou ton tireur.", "La lancer avant le projectile : il passe après l'onde."],
          adv: ["«Réfutation» : contre direct des supports à crochet. Bouclier et vitesse de groupe en bonus.", "Z sur un petit [[poke]] : plus rien contre le crochet."],
          kw: ["Z : détruit les crochets", "Au bon moment"]
        },
        E: {
          deb: ["Ton orbe immobilise au centre. Vise leur tireur ou celui qui fonce.", "Viser le bord : il ne fait que ralentir."],
          adv: ["«Piège solaire» : [[pick]] et [[peel]].", "E gâchée en [[poke]] : plus de [[peel]] pour ton tireur."],
          kw: ["E : immobilise", "Au centre"]
        },
        R: {
          deb: ["Frappe tous les ennemis marqués, même loin : aide les autres lignes.", "Le lancer trop tôt : les marques sont faibles."],
          adv: ["«Éclipse dorée» : finit les cibles basses partout.", "R sans marques : presque aucun dégât."],
          kw: ["R : frappe les marqués", "Aide partout"]
        }
      },
      links: {
        deb: "Salve <kbd>A</kbd> sur leur tireur. <kbd>Z</kbd> quand un crochet arrive. <kbd>E</kbd> pour immobiliser. <kbd>R</kbd> pour finir.",
        adv: "[[Poke]] A + auto. Z sur l'[[engage]]. E en [[pick]]. R après le combat."
      },
      combos: [
        { n: 'Poke', k: 'A AA', deb: "Salve, attaque.", adv: "A → auto." },
        { n: 'Contre crochet', k: 'Z E', deb: "Renvoie, immobilise.", adv: "Z → E." },
        { n: 'Finir', k: 'R', deb: "Ultime sur les marqués.", adv: "R après le combat." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur."],
          ["Niveaux 4 à 6", "Garde Z pour leur crochet."],
          ["Niveau 6", "Ultime : finis partout."],
          ["Après 14:00", "Balises, harcèlement avant combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]], [[lane bully]]."],
          ["6 à 14", "Vision, R global."],
          ["14 à 25", "Z contre l'[[engage]]."],
          ["25+", "R après le combat."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires."],
        ["Pour harceler", "Salve sur leur tireur quand il prend un sbire."],
        ["Avant un [[objectif]]", "Balises et harcèlement."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Écho de Luden.",
        weak: "Contre les supports qui fondent sur toi sans projectile.",
        list: [["Niveau 6", "Frappe globale"], ["Premier objet", "Gros dégâts", 6655], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Coupe les soins", 3165]]
      },
      matchups: {
        hard: [
          ["Leona", "Son épée fonce sur toi et son étourdissement n'est pas un projectile renvoyable. Reste derrière les sbires et orbe quand elle arrive."],
          ["Alistar", "Son saut et son coup de tête ne se renvoient pas. Garde E pour l'immobiliser après son combo."],
          ["Rell", "Elle saute sur vous sans projectile. Recule et orbe à l'arrivée."],
          ["Rakan", "Son saut n'est pas un projectile. Orbe à son atterrissage."],
          ["Taric", "Il étourdit au contact et protège son tireur. Harcèle-le de loin."]
        ],
        easy: [
          ["Blitzcrank", "Son grappin est un projectile : ton onde le détruit."],
          ["Thresh", "Son crochet est un projectile : onde au bon moment."],
          ["Nautilus", "Son crochet est renvoyable."],
          ["Morgana", "Sa racine est un projectile : onde dessus."],
          ["Pyke", "Son harpon est un projectile : onde dessus."]
        ]
      },
      synergy: [
        ["Ezreal", "Vous harcelez tous les deux de loin : leur ligne arrive marquée et basse."],
        ["Caitlyn", "Ta salve et ses tirs harcèlent : leur tireur ne peut pas prendre ses sbires."],
        ["Jhin", "Tes marques s'ajoutent à ses tirs : ton orbe prépare sa Z."],
        ["Varus", "Vos deux harcèlements de loin font gagner la ligne avant le combat."]
      ],
      builds: [
        ["Contre des soins", [3165], "Morellonomicon : tes sorts réduisent leurs soins."],
        ["Contre des plongeurs", [3157], "Sablier de Zhonya : intouchable quand ils sautent sur toi."],
        ["Pour plus de harcèlement", [6655], "Écho de Luden : ta salve fait plus de dégâts."],
        ["Pour finir", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."]
      ],
      teamfight: "Reste derrière ton tireur. Onde quand leur crochet ou leur grand projectile arrive, orbe sur celui qui plonge. Harcèle avant le combat et ultime pour finir les marqués.",
      mistakes: {
        deb: [
          ["Tuer les sbires de ton tireur", "C'est son or : vise leur tireur avec la salve."],
          ["Onde avant le crochet", "Elle doit le toucher : lance-la quand il arrive."],
          ["Viser le bord avec l'orbe", "Seul le centre immobilise."]
        ],
        adv: [
          ["Z sur un petit [[poke]]", "Garde-le contre leur [[engage]]."],
          ["R sans marques", "Harcèle avant pour qu'il finisse."],
          ["Jouer devant", "Tu es fragile : reste derrière les sbires."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont lancer un crochet sur ton tireur.", "Onde quand il passe à côté de toi."],
          ["Ils vont sauter sur vous sans crochet.", "Orbe à leur arrivée."]
        ],
        adv: [
          ["Ils ont des supports à crochet.", "Z en réponse : tu gagnes la ligne."],
          ["Ils ont des soins.", "Morellonomicon."]
        ]
      },
      compact: {
        deb: {
          early: ["Salve sur leur tireur", "Laisse les sbires", "Garde Z pour le crochet"],
          mid: ["Ultime partout", "Balises au dragon"],
          late: ["Harcèle avant combat", "Ultime après"],
          keys: ["Z : détruit les crochets", "E : immobilise", "R : frappe les marqués"]
        },
        adv: {
          early: ["Poke sur l'ADC", "Lane bully", "Z contre le crochet"],
          mid: ["R global", "Vision en avance"],
          late: ["Z contre l'engage", "R après le combat"],
          keys: ["Morello contre soins", "Zhonya contre dive", "Auto après sort"]
        }
      }
    }
  }
};
