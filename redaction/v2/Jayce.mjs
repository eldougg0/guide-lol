export default {
  id: 'Jayce',
  roles: {
    top: {
      identity: {
        deb: "Jayce a <b>deux armes</b> et change de l'une à l'autre avec <kbd>R</kbd> : un <b>marteau</b> pour frapper de près, un <b>canon</b> pour tirer de loin. Chaque arme a ses propres <kbd>A</kbd>, <kbd>Z</kbd> et <kbd>E</kbd>. Au top, il <b>harcèle</b> l'ennemi au canon et l'empêche de bien jouer sa ligne.",
        adv: "[[Lane bully]] à distance au top : contre les combattants de mêlée, le canon (orbe accélérée par le portail) gagne la ligne avant leur [[power spike]]. Le marteau sert à finir et à repousser (E marteau) un plongeur. Sa [[win condition]] : prendre de l'avance tôt, [[zoner]] l'adversaire de la vague, prendre les [[plaques]], puis [[poke]] avant les combats."
      },
      spells: {
        P: {
          deb: ["Chaque fois que tu changes d'arme avec <kbd>R</kbd>, tu cours plus vite un court moment. Change d'arme pour fuir ou pour arriver.", "Rester toujours sur la même arme : tu perds la moitié de tes sorts."],
          adv: ["«Capaciteur Hextech» : [[MS]] à chaque transformation. Le cycle des deux formes est ton vrai [[combo]] ; la vitesse sert à sortir après un [[trade]] au marteau.", "Rester au marteau après l'échange : tu restes à portée de sa riposte."],
          kw: ["R : change d'arme", "Change : plus vite"]
        },
        A: {
          deb: ["<b>Canon</b> : tu tires une orbe qui explose sur le premier ennemi. Si elle passe par ton portail <kbd>E</kbd>, elle va plus loin, plus vite et fait plus mal. <b>Marteau</b> : tu sautes sur un ennemi et tu le ralentis.", "Tirer l'orbe à travers les sbires : elle explose sur le premier sbire."],
          adv: ["Canon : orbe en ligne, accélérée par le portail (E canon) pour le [[poke]] longue portée. Marteau : saut ciblé avec [[slow]] de zone pour l'[[all-in]].", "Sauter au marteau sur un combattant à pleine vie : il gagne au contact."],
          kw: ["Canon : orbe de loin", "Marteau : saute"]
        },
        Z: {
          deb: ["<b>Canon</b> : tes prochaines attaques vont très vite. <b>Marteau</b> : tu fais des dégâts autour de toi pendant quelques secondes, et chaque attaque au marteau te rend du mana.", "Gâcher le Z canon pour rien : garde-le pour pousser une tour ou finir un échange."],
          adv: ["Canon : rafale d'AS pour 3 autos (forte avec la première auto canon qui réduit les résistances). Marteau : zone de dégâts, mana sur les autos.", "Z canon sans cible à portée : la rafale se perd."],
          kw: ["Canon : tirs rapides", "Marteau : zone"]
        },
        E: {
          deb: ["<b>Canon</b> : tu poses un portail ; tes alliés qui passent dedans courent plus vite, et ton orbe aussi. <b>Marteau</b> : tu frappes un ennemi et tu le <b>repousses</b>.", "Repousser l'ennemi loin de ta tour : repousse-le vers ton équipe ou loin de toi s'il te poursuit."],
          adv: ["Canon : portail qui accélère les alliés et l'orbe (combo E + A). Marteau : dégâts magiques selon les PV max et repoussement ; repousse un plongeur ou renvoie une cible sous ta tour.", "E marteau en ouverture : tu repousses la cible hors de ton combo."],
          kw: ["Canon : portail", "Marteau : repousse"]
        },
        R: {
          deb: ["Tu changes d'arme. Ta première attaque au canon juste après le changement réduit les défenses de l'ennemi.", "Changer sans utiliser les sorts de l'arme d'avant : lance-les d'abord."],
          adv: ["Transformation à recharge courte. La première auto canon réduit armure et RM ; le marteau donne des résistances. [[Combo]] long : sorts canon → R → sorts marteau → R.", "Tout lancer puis rester sans sort : garde un sort de chaque forme si possible."],
          kw: ["R : change d'arme", "1re attaque canon : forte"]
        }
      },
      links: {
        deb: "Au canon, pose ton portail <kbd>E</kbd> et tire ton orbe <kbd>A</kbd> à travers : gros dégâts de loin. Si l'ennemi est bas, <kbd>R</kbd> marteau, saute avec <kbd>A</kbd>, repousse avec <kbd>E</kbd>.",
        adv: "[[Poke]] : E canon + A canon. [[All-in]] : E + A canon → R → A marteau → Z → E marteau → R → AA canon + Z canon."
      },
      combos: [
        { n: 'Orbe accélérée', k: 'E A', deb: "Au canon : portail puis orbe à travers.", adv: "E canon + A canon : [[poke]] longue portée." },
        { n: 'All-in', k: 'E A R A E', deb: "Orbe accélérée, change d'arme, saute, repousse.", adv: "E + A canon → R → A marteau → E marteau." },
        { n: 'Repousser un plongeur', k: 'R E', deb: "Marteau, puis repousse celui qui fonce sur toi.", adv: "R → E marteau, puis R canon pour fuir avec la vitesse." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Au canon, tire tes orbes accélérées sur l'ennemi quand il s'approche d'un sbire."],
          ["Niveaux 4 à 6", "Si l'ennemi est bas, change d'arme et saute sur lui."],
          ["Après 10:00", "Prends les plaques de la tour adverse."],
          ["Après 14:00", "Harcèle de loin avant chaque combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et [[zoner]] l'adversaire de mêlée."],
          ["6 à 14", "[[Plaques]], [[roam]] avec la [[MS]] du portail."],
          ["14 à 25", "[[Poke]] avant les [[objectif]]."],
          ["25+", "[[Pick]] avec l'orbe, puis [[disengage]]."]
        ]
      },
      waves: [
        ["Contre un combattant de mêlée", "Pousse la vague : il doit venir au contact pour [[farm]] et prend tes orbes."],
        ["Si tu es en avance", "Pousse vers sa tour et prends les [[plaques]] au Z canon."],
        ["Contre un [[gank]]", "Garde E marteau pour repousser le jungler."]
      ],
      spikes: {
        strong: "Niveaux 1 à 9, puis après Éclipse.",
        weak: "Fin de partie contre des tanks qui encaissent ton harcèlement.",
        list: [["Niveau 2", "Portail + orbe"], ["Premier objet", "Vitesse et dégâts", 3142], ["Deux objets", "Bouclier et dégâts", 6692], ["Trois objets", "Contre l'armure", 6694]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son armure réduit tes orbes et son ultime te tombe dessus. Pousse vite, garde E marteau pour le repousser après son ultime."],
          ["Poppy", "Son E t'écrase contre le mur et elle encaisse ton harcèlement. Reste loin des murs et garde E marteau pour son saut."],
          ["Rumble", "Ses flammes de près te gênent au marteau. Reste au canon et harcèle de loin."],
          ["Kennen", "Il a aussi de la portée et ses sorts te paralysent. Esquive son shuriken derrière les sbires."],
          ["Kled", "Il saute et revient sur son lézard. Garde E marteau pour son crochet."]
        ],
        easy: [
          ["Darius", "Il doit s'approcher : orbes accélérées et repousse-le quand il arrive."],
          ["Garen", "Il fonce tout droit : E marteau dès qu'il s'approche."],
          ["Nasus", "Il a besoin de [[farm]] : [[poke]] à chaque [[last hit]]."],
          ["Sett", "Il doit venir au contact : canon et repoussement."],
          ["Yorick", "Lent sur la vague : harcèle et pousse."]
        ]
      },
      synergy: [
        ["Nidalee", "Elle harcèle aussi de loin : l'équipe ennemie arrive basse aux [[objectif]] et vous prenez le combat."],
        ["JarvanIV", "Il plonge sur l'ennemi de ligne : ton saut au marteau finit la cible qu'il a projetée."],
        ["Lulu", "Son bouclier et son ultime te gardent en vie quand on plonge sur toi au canon."],
        ["Orianna", "Sa boule ralentit et ses dégâts de zone s'ajoutent à tes orbes avant le combat."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tu encaisses leurs coups pendant ton changement d'arme."],
        ["Contre des tanks", [3071], "Couperet noir : réduit leur armure."],
        ["Contre des assassins", [3814], "Manteau de la nuit : bouclier contre leur [[burst]]."],
        ["Contre une équipe AP", [3158], "Bottes de lucidité : plus de sorts lancés."]
      ],
      teamfight: "Reste derrière. Harcèle à l'orbe accélérée avant le combat. Quand ils plongent, repousse avec E marteau et repars au canon.",
      mistakes: {
        deb: [
          ["Orbe à travers les sbires", "Elle explose sur le premier : vise par-dessus la vague."],
          ["Rester au marteau", "Change d'arme après l'échange pour fuir avec la vitesse."],
          ["Repousser l'ennemi dans le mauvais sens", "Pousse-le loin de toi ou vers ton équipe."]
        ],
        adv: [
          ["Gâcher la première auto canon", "Elle réduit les résistances : enchaîne-la juste après R."],
          ["All-in à pleine vie adverse", "Harcèle d'abord : ton [[all-in]] finit une cible basse."],
          ["Perdre la ligne tôt", "Tu es un [[lane bully]] : sans avance, ta fin de partie est faible."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur toi.", "Repousse-les avec E marteau."],
          ["Ils vont se cacher derrière les sbires.", "Tire l'orbe par-dessus ou attends un trou."]
        ],
        adv: [
          ["Ils ont des tanks qui encaissent ton harcèlement.", "Couperet noir, et vise leurs carrys derrière avec l'orbe accélérée."],
          ["Ils ont du [[dive]] sur toi.", "E marteau sur le premier plongeur, puis R canon pour fuir avec la vitesse."]
        ]
      },
      compact: {
        deb: {
          early: ["Canon : orbe accélérée", "Harcèle de loin", "Prends les plaques"],
          mid: ["Marteau sur ennemi bas", "Repousse ceux qui foncent"],
          late: ["Harcèle avant le combat", "Reste derrière"],
          keys: ["R : change d'arme", "E puis A : orbe", "E marteau : repousse"]
        },
        adv: {
          early: ["Lane bully au top", "Zoner le mêlée", "Plaques au Z canon"],
          mid: ["Youmuu en premier", "Roam avec le portail"],
          late: ["Pick avec l'orbe", "Disengage au marteau"],
          keys: ["1re auto canon", "Combo canon puis marteau", "Couperet contre tanks"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au mid, Jayce joue surtout au <b>canon</b>. Il tire des orbes de très loin à travers son portail pour faire baisser la vie des ennemis avant un combat, et il pousse vite sa vague pour aller aider ailleurs.",
        adv: "Mage-tireur de [[poke]] au mid : l'orbe accélérée (E + A canon) a une portée énorme, idéale pour [[siege]] et pour affaiblir avant un [[objectif]]. Le marteau sert surtout au [[disengage]] (E marteau). Sa [[win condition]] : [[waveclear]] rapide, [[poke]] et [[siege]] de tours en groupe."
      },
      spells: {
        P: {
          deb: ["Changer d'arme te fait courir plus vite. Utilise-le pour revenir en sécurité après un tir.", "Changer d'arme sans raison au mid : au marteau, tu perds ta portée."],
          adv: ["«Capaciteur Hextech» : la [[MS]] du cycle sert au repositionnement en [[poke]].", "Changer d'arme pour rien : garde le changement pour fuir un assassin avec la vitesse."],
          kw: ["Change : vitesse", "Pour te replacer"]
        },
        A: {
          deb: ["Au canon, tire l'orbe à travers ton portail : elle part très loin et touche fort. C'est ton sort principal au mid.", "La tirer dans les sbires : elle explose sur le premier."],
          adv: ["Orbe accélérée : [[poke]] longue portée, utile sur les ennemis groupés autour d'un [[objectif]] et pour [[waveclear]].", "Avancer à portée du mage pour tirer : ton orbe accélérée porte plus loin que ses sorts."],
          kw: ["Orbe : très loin", "Sort principal"]
        },
        Z: {
          deb: ["Canon : tirs rapides pour tuer une vague ou taper une tour. Marteau : dégâts autour de toi.", "L'utiliser sans cible : garde-le pour la vague ou la tour."],
          adv: ["Z canon : [[siege]] rapide de tour ; Z marteau : [[waveclear]] de mêlée.", "Z canon lancé avant que la vague arrive : la rafale se perd."],
          kw: ["Canon : tirs rapides", "Pour la tour"]
        },
        E: {
          deb: ["Canon : portail qui accélère toi, tes alliés et ton orbe. Marteau : repousse l'assassin qui fonce sur toi.", "Oublier le repoussement contre un assassin : change d'arme et utilise-le dès qu'il arrive."],
          adv: ["Portail : [[poke]] et vitesse de [[roam]]. E marteau : [[disengage]] contre {c:Zed}, {c:Fizz}.", "E marteau gâché en attaque : tu n'as plus de [[disengage]]."],
          kw: ["Portail : accélère", "Marteau : repousse"]
        },
        R: {
          deb: ["Change d'arme. Au mid, reste presque toujours au canon.", "Rester au marteau devant le mage ennemi : il te touche avec tout son combo."],
          adv: ["Cycle court : canon pour [[poke]], marteau seulement pour finir ou repousser.", "Combat au marteau contre un mage : tu prends son combo."],
          kw: ["Reste au canon", "Marteau : finir"]
        }
      },
      links: {
        deb: "Portail <kbd>E</kbd> puis orbe <kbd>A</kbd> à travers. Si un assassin fonce, <kbd>R</kbd> puis repousse avec <kbd>E</kbd>.",
        adv: "E + A canon en [[poke]] → Z canon sur la vague. [[Disengage]] : R → E marteau → R."
      },
      combos: [
        { n: 'Poke', k: 'E A', deb: "Portail, orbe à travers.", adv: "E + A canon." },
        { n: 'Défense', k: 'R E R', deb: "Marteau, repousse, canon pour fuir.", adv: "R → E marteau → R + [[MS]]." },
        { n: 'Finir', k: 'R A Z', deb: "Marteau, saute, zone.", adv: "R → A marteau → Z marteau." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires de loin au canon."],
          ["Niveaux 4 à 6", "Orbe accélérée sur le mage quand il vient prendre un sbire."],
          ["Après 10:00", "Pousse la vague et va aider une autre ligne."],
          ["Après 14:00", "Harcèle de loin avant les objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et [[waveclear]]."],
          ["6 à 14", "[[Roam]] avec le portail."],
          ["14 à 25", "[[Siege]] avec ton équipe."],
          ["25+", "[[Poke]] avant le combat."]
        ]
      },
      waves: [
        ["Pour [[roam]]", "Pousse avec Z canon puis passe par le portail."],
        ["Contre un assassin", "Reste loin, tue la vague de loin."],
        ["Avant un [[objectif]]", "Pousse la vague, puis [[poke]] l'équipe ennemie."]
      ],
      spikes: {
        strong: "Après Lame spectre de Youmuu et Éclipse.",
        weak: "Contre les assassins qui t'atteignent.",
        list: [["Niveau 2", "Portail + orbe"], ["Premier objet", "Vitesse", 3142], ["Deux objets", "Dégâts", 6692], ["Trois objets", "Contre l'armure", 6694]]
      },
      matchups: {
        hard: [
          ["Fizz", "Il saute sur toi et esquive ton repoussement avec sa perche. Garde E marteau pour la fin de sa perche, pas pour son arrivée."],
          ["Kassadin", "Il te rattrape de partout après son niveau 16 et encaisse tes sorts. Tue-le tôt au [[poke]], puis reste groupé avec ton équipe."],
          ["Zed", "Il fond sur toi avec ses ombres et ton orbe touche l'ombre. Achète Manteau de la nuit et garde E marteau pour son ultime."],
          ["Akali", "Son nuage te cache sa position et ton orbe ne la voit pas. Recule hors du nuage et frappe-la à la sortie."],
          ["Yone", "Il revient à sa place après son E, ton [[poke]] ne le tue pas. Repousse-le au marteau pendant son ultime."]
        ],
        easy: [
          ["Azir", "Il bouge peu en ligne : orbes accélérées dès qu'il pose un soldat."],
          ["Viktor", "Il a peu de fuite tôt : [[poke]] à chaque [[last hit]]."],
          ["Malzahar", "Ton orbe casse son bouclier de loin : il arrive toujours bas en combat."],
          ["Veigar", "Lent tôt : harcèle et prends l'avance avant qu'il monte."],
          ["Ryze", "Il doit s'approcher : orbe accélérée quand il tue un sbire."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène garde les ennemis groupés sous tes orbes accélérées."],
        ["Lulu", "Son bouclier te sauve des assassins, sa vitesse accélère tes [[roam]]."],
        ["Ezreal", "Il harcèle aussi de loin : l'équipe ennemie arrive basse au combat."],
        ["Galio", "Il protège ta position : les assassins ne t'atteignent pas."]
      ],
      builds: [
        ["Contre des assassins", [3814], "Manteau de la nuit : son bouclier absorbe le [[burst]] et te laisse repousser au marteau."],
        ["Contre des tanks", [3071], "Couperet noir : tes orbes réduisent leur armure."],
        ["Contre une équipe AP", [3158], "Bottes de lucidité : plus d'orbes lancées par combat."],
        ["Contre une équipe AD", [3047], "Coques en acier : tu survis au marteau quand ils plongent."]
      ],
      teamfight: "Reste très loin derrière ton équipe. Tire tes orbes accélérées sur ceux qui sont groupés avant le combat. Quand un assassin arrive, R puis E marteau pour le repousser, et R pour repartir au canon.",
      mistakes: {
        deb: [
          ["Rester au marteau devant le mage", "Il te touche avec tout son combo : reste au canon, loin."],
          ["Orbe dans les sbires", "Elle s'arrête sur eux : vise quand il n'y a pas de sbire devant."],
          ["Oublier de repousser l'assassin", "Change d'arme et repousse-le avec E marteau dès qu'il arrive."]
        ],
        adv: [
          ["Gâcher E marteau en attaque", "C'est ton seul [[disengage]] : garde-le contre l'assassin."],
          ["Rester en ligne au lieu de [[roam]]", "Ton portail donne de la vitesse : pousse et va aider."],
          ["Combattre au contact en fin de partie", "Tu perds face aux plongeurs : [[poke]] puis recule."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Repousse le premier qui arrive avec E marteau."],
          ["Ils vont se cacher derrière les sbires.", "Tue la vague au Z canon, puis tire l'orbe."]
        ],
        adv: [
          ["Ils ont plusieurs assassins.", "Manteau de la nuit et place-toi derrière ta [[frontline]]."],
          ["Ils ont de l'[[engage]] dur.", "[[Poke]] puis recule : ne laisse pas la distance se réduire."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires de loin", "Orbe à travers le portail", "Reste au canon"],
          mid: ["Pousse puis aide", "Repousse les assassins"],
          late: ["Harcèle avant objectif", "Reste derrière"],
          keys: ["E puis A : orbe", "R : change d'arme", "E marteau : repousse"]
        },
        adv: {
          early: ["Poke et waveclear", "Évite l'assassin", "Portail pour roam"],
          mid: ["Siege en groupe", "Youmuu en premier"],
          late: ["Poke avant le combat", "Disengage au marteau"],
          keys: ["Orbe accélérée", "Z canon sur tour", "Manteau contre assassins"]
        }
      }
    }
  }
};
