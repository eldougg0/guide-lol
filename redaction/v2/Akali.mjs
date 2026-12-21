const spellsMid = {
  P: {
    deb: ["Quand tu touches un ennemi avec un sort, un cercle apparaît autour de lui. Sors du cercle puis reviens : ta prochaine attaque normale porte plus loin et fait très mal.", "Rester dans le cercle sans en sortir : l'attaque renforcée ne s'active pas. Fais un pas dehors puis retape."],
    adv: ["«Marque d'assassin» : après un sort sur champion, sortir de l'anneau renforce la prochaine auto (portée + dégâts) et donne de la [[MS]] pour revenir. C'est la moitié du [[burst]] : A, sors de l'anneau, auto.", "Oublier le passif en [[trade]] : A seul ne gagne rien contre un mage. Chaque échange = sort + sortie d'anneau + auto."],
    kw: ["Sors du cercle, retape", "A, sortie d'anneau, auto"]
  },
  A: {
    deb: ["Tu lances un éventail de kunais devant toi qui <b>ralentit</b> les ennemis au bout. Ce sort ne coûte que de l'énergie, qui revient vite.", "Le lancer sans arrêt sur les sbires : ton énergie tombe à zéro et tu n'as plus rien quand l'ennemi arrive."],
    adv: ["«Vague de kunais» : [[poke]] en cône, [[slow]] à la pointe, ratio AP. Lancé à la limite de portée pour appliquer le [[slow]] puis le passif.", "Sous la tour adverse, A te laisse sans énergie pour Z : garde 60+ d'énergie avant chaque échange."],
    kw: ["A au bout : ralentit", "Pointe du cône, garde énergie"]
  },
  Z: {
    deb: ["Tu poses un nuage de fumée. À l'intérieur, tu es <b>invisible</b> : l'ennemi ne peut pas te cibler. Il te rend aussi de l'énergie.", "Attaquer depuis la fumée te rend visible un court instant. Ne pense pas être en sécurité si tu frappes."],
    adv: ["«Linceul nébuleux» : zone d'invisibilité et restauration d'énergie. Pose-la avant la riposte adverse : sa [[tour]] perd la cible, et les sorts ciblés ne passent plus.", "Le poser en premier à chaque échange : l'adversaire attend juste que tu en sortes. Garde-le pour annuler son [[burst]] ou sa tour."],
    kw: ["Fumée : invisible", "Z contre son burst"]
  },
  E: {
    deb: ["Tu fais un saut en arrière et tu lances un shuriken. Si le shuriken touche, tu peux réappuyer sur <kbd>E</kbd> pour <b>foncer sur l'ennemi</b> marqué.", "Faire le saut arrière contre un mur ou ta tour adverse : le saut ne t'éloigne pas, et la ruée te met en danger."],
    adv: ["«Lancer acrobatique» : recul + shuriken, réactivation pour te ruer sur la cible marquée (ou ta fumée). Le shuriken peut marquer ta propre fumée : E sur Z te rend un dash vers une position sûre.", "Lancer E1 en direction de l'ennemi depuis trop près : le recul te met hors de portée, et le shuriken rate. Lance-le de côté pour garder le contrôle de la distance."],
    kw: ["E touche : ruée", "Marque la fumée pour fuir"]
  },
  R: {
    deb: ["Ton ultime a deux parties : un premier saut à travers l'ennemi, puis, quelques secondes après, un second qui fait d'autant plus mal que l'ennemi a <b>peu de vie</b>.", "Faire les deux sauts tout de suite : le second fait peu de dégâts si l'ennemi a encore beaucoup de vie. Attends qu'il soit blessé."],
    adv: ["«Maîtrise absolue» : R1 dash ciblé, R2 dash d'[[execute]] selon les PV manquants. R1 pour entrer, A + passif + E, puis R2 en finisseur.", "R2 lancé trop tôt contre un tank : dégâts minimaux. Garde-le comme sortie si la cible ne descend pas sous la moitié."],
    kw: ["2e saut sur blessé", "R2 = execute, attends"]
  }
};

export default {
  id: 'Akali',
  roles: {
    mid: {
      identity: {
        deb: "Akali est une ninja <b>assassin</b> : elle saute sur une cible fragile, la tue en quelques secondes, puis disparaît dans sa fumée. Elle utilise l'<b>énergie</b> (barre jaune) au lieu de la mana : elle revient vite, mais se vide si tu lances trop de sorts.",
        adv: "Assassin AP à énergie : «Linceul nébuleux» annule le ciblage, «Lancer acrobatique» et «Maîtrise absolue» offrent quatre dashes. Sa [[win condition]] : [[roam]] après 6, [[snowball]] sur les [[skirmish]], puis [[flank]] la [[backline]] en [[teamfight]]. Elle est punie par les [[CC]] ciblés et les détections (balise de contrôle sur sa fumée)."
      },
      spells: spellsMid,
      links: {
        deb: "Chaque sort qui touche crée le cercle de ton passif : sors-en et ta prochaine attaque fait mal. La fumée <kbd>Z</kbd> te protège pendant que l'énergie revient. Et si ton shuriken <kbd>E</kbd> touche ta propre fumée, tu peux te ruer dedans pour t'enfuir.",
        adv: "Le kit tourne autour de l'anneau : A ou E1 le crée, la sortie renforce l'auto. Z rend de l'énergie, donc chaque [[trade]] long doit passer par la fumée. R1 → E → R2 permet de traverser la cible deux fois pour revenir à ta position de départ."
      },
      combos: [
        { n: 'Échange de base', k: 'A AA', deb: "Kunais <kbd>A</kbd> sur l'ennemi, fais un pas pour sortir du cercle, puis attaque normale.", adv: "A à portée max, sortie d'anneau, auto renforcée : le [[trade]] standard, sans dash engagé." },
        { n: 'All-in avec ultime', k: 'R E E A AA R', deb: "Premier saut <kbd>R</kbd>, shuriken <kbd>E</kbd> puis ruée <kbd>E</kbd>, kunais <kbd>A</kbd>, attaque, puis deuxième saut <kbd>R</kbd> pour finir.", adv: "R1 à travers la cible, E1-E2 pour revenir, A + auto renforcée, R2 en [[execute]] à mi-vie." },
        { n: 'Fumée puis fuite', k: 'Z E E', deb: "Pose ta fumée <kbd>Z</kbd>, lance le shuriken <kbd>E</kbd> dedans, puis ruée <kbd>E</kbd> : tu disparais dans la fumée.", adv: "Z, E1 sur le nuage, E2 : sortie invisible, la cible perd le ciblage et tu repars avec l'énergie rendue." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte avec <kbd>A</kbd> sans vider ton énergie. Fais un échange quand l'ennemi s'approche d'un sbire : kunais, sortir du cercle, attaque."],
          ["Niveau 6", "Avec <kbd>R</kbd>, tu peux tuer ton adversaire s'il a moins de la moitié de sa vie. Ensuite, va aider une autre ligne."],
          ["Après 14:00", "Cherche les ennemis seuls sur les côtés de la carte. Tu tues vite les cibles fragiles."],
          ["Fin de partie", "Attends que le combat commence, puis saute sur le tireur ou le mage ennemi par le côté."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] A + passif, garde Z contre sa [[poke]] principale. Lame de Doran pour [[sustain]] en ligne."],
          ["6 à 14", "[[Roam]] après chaque [[crash]] : R1 + E sur la botlane en [[2v2|skirmish]] crée un [[snowball]]."],
          ["14 à 25", "[[Pick]] dans la jungle ennemie avec la vision : Ceinture-roquette pour un dash d'entrée supplémentaire."],
          ["25+", "[[Flank]] après le premier [[engage]] : ton R2 [[execute]] la [[backline]] blessée. Zhonya pour survivre au [[focus]]."]
        ]
      },
      waves: [
        ["Contre un mage à distance", "Garde la vague au centre : tu as l'espace pour sortir de l'anneau et revenir."],
        ["Avant un [[roam]]", "Deux A dans la vague (attention à l'énergie) puis auto : [[crash]] avant de partir."],
        ["Contre un adversaire qui te gank sans arrêt", "[[Freeze]] près de ta tour et garde Z + E pour sortir."]
      ],
      spikes: {
        strong: "Niveau 6 puis premier objet : R2 [[execute]] les cibles à mi-vie, et la Ceinture-roquette ajoute un engage.",
        weak: "Niveaux 1 à 5 contre les mages à longue portée, et quand Z est en recharge : elle n'a plus de défense.",
        list: [["Niveau 6", "R1-R2 : kill à mi-vie"], ["Premier objet", "Dash d'entrée et burst", 3152], ["Deux objets", "One-shot des fragiles", 4645], ["Zhonya", "Survit au focus", 3157]]
      },
      matchups: {
        hard: [
          ["Galio", "Il résiste aux dégâts magiques et son provoque t'arrête au milieu de ton saut. [[Farm]] et [[roam]] quand son E est en recharge."],
          ["Malzahar", "Son ultime ciblé t'arrête même dans la fumée si tu es révélée. Ne frappe pas pendant Z quand son R est prêt."],
          ["Lissandra", "Elle t'immobilise sur place après ton entrée. Attends qu'elle lance son Z sur la vague."],
          ["Vex", "Son passif punit chaque dash : tes quatre sauts déclenchent sa peur. Engage quand la marque est utilisée."],
          ["Annie", "Son étourdissement chargé t'arrête instantanément. Compte ses sorts et entre seulement quand il n'est pas prêt."]
        ],
        easy: [
          ["Xerath", "Il est immobile et sans sortie : R1 à sa portée, E, et il meurt avant de recharger."],
          ["Lux", "Son seul contrôle se voit de loin : esquive-le, puis [[all-in]]."],
          ["Viktor", "Il est lent et doit poser ses zones : ta fumée annule son rayon."],
          ["Ziggs", "Il fuit avec son explosion, mais tes quatre dashes le rattrapent."],
          ["Velkoz", "Son ultime est un canal : Z puis R1 l'interrompt en sortant du rayon."]
        ]
      },
      synergy: [
        ["Nocturne", "Il plonge la carte dans le noir : ta fumée et tes dashes deviennent invisibles deux fois."],
        ["Leona", "Son ultime immobilise le groupe : ton R2 [[execute]] plusieurs cibles."],
        ["Amumu", "Il bloque la [[backline]] : tes kunais touchent tout le groupe."],
        ["Sejuani", "Son engage gèle les ennemis : R1-R2 sur des cibles qui ne peuvent pas fuir."]
      ],
      builds: [
        ["Contre beaucoup d'AD qui te tuent", [3157], "Sablier de Zhonya pour encaisser après ton entrée."],
        ["Contre des tanks avec RM", [3135], "Bâton du vide : tes kunais et R2 retrouvent leurs dégâts."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : chaque R2 tue une cible fragile."],
        ["L'ennemi a des contrôles ciblés", [3102], "Voile de la banshee : bloque le premier [[CC]] et sécurise ta fumée."]
      ],
      teamfight: "N'entre jamais en premier. Attends que leurs contrôles soient lancés, puis R1 sur la [[backline]] depuis le [[flank]]. Z pour annuler le [[focus]], A + auto renforcée, R2 en [[execute]]. Si la cible survit, ressors par E vers la fumée.",
      mistakes: {
        deb: [
          ["Rester sans énergie", "Lancer <kbd>A</kbd> sans arrêt vide ta barre jaune : garde-en pour la fumée et le saut."],
          ["Taper dans la fumée en croyant être cachée", "Frapper te rend visible un court instant : l'ennemi peut te toucher."],
          ["Faire le 2e saut du <kbd>R</kbd> trop vite", "Le second saut fait plus mal sur un ennemi blessé : attends qu'il ait perdu de la vie."]
        ],
        adv: [
          ["Oublier le passif en [[trade]]", "Sans sortie d'anneau, ton échange perd face à un mage. Toujours : sort, sortie, auto."],
          ["Z contre une balise de contrôle", "Une balise de contrôle te révèle dans la fumée. Détruis-la ou combats ailleurs."],
          ["Entrer avant le contrôle ennemi", "Une seule immobilisation pendant ton [[all-in]] et tu meurs. Compte les [[CC]] avant de sauter."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont acheter des balises de contrôle pour te voir dans ta fumée.", "Casse la balise ou combats loin d'elle."],
          ["Ils vont t'immobiliser dès que tu sautes sur eux.", "Attends qu'ils utilisent leur contrôle sur un allié, puis saute."]
        ],
        adv: [
          ["Ils restent groupés pour te priver de [[pick]].", "Joue sur les vagues latérales, [[split push]] en attendant un ennemi seul."],
          ["Ils te [[focus]] avec des [[CC]] ciblés quand tu entres.", "Voile de la banshee ou Zhonya, et attends leur premier contrôle."]
        ]
      },
      compact: {
        deb: {
          early: ["Kunais, sors du cercle", "Garde ton énergie", "Fumée contre leurs sorts"],
          mid: ["R sur ennemi blessé", "Va aider les lignes"],
          late: ["Entre après leurs contrôles", "Cible tireur ou mage"],
          keys: ["Sort, cercle, attaque", "2e saut sur blessé", "Fumée = invisible"]
        },
        adv: {
          early: ["Trade A + passif", "Z contre leur poke", "60 d'énergie minimum"],
          mid: ["Roam après crash", "Pick avec Ceinture-roquette"],
          late: ["Flank après engage", "R2 execute la backline"],
          keys: ["R1-E-R2 pour revenir", "Zhonya contre focus AD", "Compte leurs CC"]
        }
      }
    },
    top: {
      identity: {
        deb: "Au top, Akali est une <b>combattante rapide</b> qui joue contre des guerriers au corps à corps. Elle les fatigue avec ses kunais, se cache dans sa fumée quand ils approchent, puis les achève avec son ultime. Elle utilise l'<b>énergie</b> (barre jaune), qui revient vite.",
        adv: "Au top, Akali joue un [[matchup]] de [[kite]] contre des [[bruisers|bruiser]] : la fumée annule leurs dashes ciblés, et la [[poke]] du A use leur vie avant le R. Sa [[win condition]] : gagner la ligne grâce à Conquérant et aux échanges longs dans la fumée, puis [[split push]] avec la menace de quatre dashes."
      },
      spells: {
        P: {
          deb: ["Après un sort, un cercle apparaît autour de l'ennemi : sors-en et ta prochaine attaque normale porte plus loin. Au top, c'est ta façon de toucher un guerrier sans rester collée à lui.", "Revenir taper un guerrier collé à toi : tu restes dans son coup. Sors du cercle loin de lui, puis tape à distance."],
          adv: ["«Marque d'assassin» : l'auto renforcée a une grande portée. Contre un [[bruiser]], elle permet de frapper sans entrer dans sa zone de riposte ; la [[MS]] gagnée te ramène hors de sa portée.", "Utiliser la [[MS]] du passif pour revenir dans la mêlée : contre {c:Darius} ou {c:Sett}, c'est leur offrir le combat qu'ils veulent."],
          kw: ["Tape loin hors du cercle", "Auto longue portée contre bruiser"]
        },
        A: {
          deb: ["Tes kunais ralentissent au bout du cône. Au top, ils servent à toucher le guerrier qui veut s'approcher de toi.", "Lancer les kunais collée à l'ennemi : tu ne touches pas la pointe qui ralentit."],
          adv: ["«Vague de kunais» : la pointe ralentit, idéal pour [[kite]] un [[bruiser]] qui avance. Après chaque A, recule d'un pas pour forcer sa marche dans le cône suivant.", "Le spam sans retour de fumée : l'énergie part et ton prochain échange se joue sans Z."],
          kw: ["Kunais pour ralentir", "Kite avec la pointe"]
        },
        Z: {
          deb: ["Au top, ta fumée sert surtout à <b>éviter le gros coup</b> du guerrier ennemi : il ne peut pas te cibler à l'intérieur.", "La poser loin de toi : tu n'es pas dedans, elle ne te protège pas."],
          adv: ["«Linceul nébuleux» : coupe les sorts ciblés de {c:Renekton}, {c:Jax} ou {c:Irelia}. Pose-le quand ils lancent leur dash : ils tombent dans le vide.", "Le lancer avant leur engage : ils attendent la fin du nuage. Il doit répondre, pas annoncer."],
          kw: ["Fumée contre leur coup", "Z en réponse au dash"]
        },
        E: {
          deb: ["Le saut en arrière te met hors de portée du guerrier, et la ruée te ramène sur lui quand il est blessé.", "Ruer sur un guerrier plein de vie : tu te retrouves au contact, là où il est le plus fort."],
          adv: ["«Lancer acrobatique» : E1 crée la distance contre un engage, E2 termine un ennemi en fuite. Contre un [[bruiser]], garde E2 pour finir un [[trade]] long, pas pour l'ouvrir.", "E2 vers le jungler adverse caché : au top, une mauvaise ruée = un [[gank]] gratuit."],
          kw: ["Saut arrière pour fuir", "E2 pour finir"]
        },
        R: {
          deb: ["Ton ultime fait deux sauts. Au top, utilise-le pour finir un guerrier qui fuit vers sa tour.", "Lancer les deux sauts sur un guerrier plein de vie : il te rattrape et gagne le combat."],
          adv: ["«Maîtrise absolue» : R2 d'[[execute]]. Au top, garde R1 comme poursuite et R2 pour achever après un [[trade]] long gagné grâce à la fumée.", "R1 au contact d'un [[bruiser]] plein de PV : il te rattrape pendant le délai avant R2."],
          kw: ["R pour finir un fuyard", "R2 après le trade long"]
        }
      },
      links: {
        deb: "Au top, ta fumée <kbd>Z</kbd> et ton saut en arrière <kbd>E</kbd> te protègent du guerrier ennemi. Tes kunais <kbd>A</kbd> le ralentissent. Quand il est blessé, la ruée <kbd>E</kbd> et l'ultime <kbd>R</kbd> le finissent.",
        adv: "Le plan contre un [[bruiser]] : A pour [[poke]], Z en réponse à son engage, auto renforcée depuis le nuage, puis E2 et R2 quand ses PV tombent. Conquérant se charge pendant le combat long dans la fumée."
      },
      combos: [
        { n: 'Kite du guerrier', k: 'A AA E', deb: "Kunais <kbd>A</kbd>, attaque, puis saut arrière <kbd>E</kbd> quand il fonce sur toi.", adv: "A + auto renforcée, E1 au moment de son engage : la distance gagnée annule sa riposte." },
        { n: 'Fumée en réponse', k: 'Z A AA', deb: "Quand il saute sur toi, fumée <kbd>Z</kbd>, puis kunais et attaque depuis le nuage.", adv: "Z pendant son dash, A + auto renforcée sans être ciblée : le [[trade]] long est pour toi." },
        { n: 'Exécution', k: 'E R R', deb: "Ruée <kbd>E</kbd> sur l'ennemi blessé, puis les deux sauts de <kbd>R</kbd>.", adv: "E2, R1, R2 sur une cible sous la moitié : ses PV manquants font le reste." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fatigue le guerrier avec tes kunais quand il vient récolter. Garde la fumée pour son grand coup."],
          ["Niveaux 4 à 6", "Échange long dans ta fumée : il ne peut pas te cibler, toi tu tapes."],
          ["Niveau 6", "Avec <kbd>R</kbd>, tu peux finir un guerrier blessé qui rentre vers sa tour."],
          ["Après 15:00", "Pousse ta ligne seule en haut. Si plusieurs ennemis viennent, fuis avec tes sauts."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] à distance avec A + passif ; Z uniquement en réponse à l'engage adverse."],
          ["6 à 14", "[[All-in]] après un Z gagné. Si la ligne est stable, prends le Héraut avec ton jungler."],
          ["14 à 25", "[[Split push]] avec Ceinture-roquette : quatre dashes te permettent de fuir un 2v1."],
          ["25+", "[[Flank]] sur la [[backline]] si ta ligne est poussée, sinon [[split push]] et force deux joueurs à venir."]
        ]
      },
      waves: [
        ["Contre un [[bruiser]] plus fort tôt", "[[Freeze]] près de ta tour et [[farm]] avec A : son engage t'éloigne de sa tour."],
        ["Après un échange gagné", "[[Slow push]] pour [[crash]] et rentrer acheter."],
        ["Avant un objectif", "Pousse vite avec A pour arriver la première."]
      ],
      spikes: {
        strong: "Niveau 6 et première Ceinture-roquette : les [[bruisers|bruiser]] ne peuvent plus t'attraper.",
        weak: "Niveaux 1 à 3 contre les tanks et les [[bruisers|bruiser]] qui l'immobilisent ; sans Z, elle se fait coller.",
        list: [["Niveau 3", "Trade A-Z-auto"], ["Niveau 6", "R2 achève un fuyard"], ["Premier objet", "Dash de plus", 3152], ["Deux objets", "Gagne les duels courts", 4645]]
      },
      matchups: {
        hard: [
          ["Poppy", "Son mur annule tes dashes. Joue loin des murs et n'utilise pas E2 près d'elle."],
          ["Shen", "Son provocation passe à travers la fumée. Attends qu'il l'utilise sur un sbire ou en [[roam]]."],
          ["Malphite", "Ses dégâts magiques te font mal et son R t'attrape. [[Farm]] et [[split push]]."],
          ["Gragas", "Son E t'arrête et son R te repousse : joue en face de son [[cooldown]]."],
          ["Kennen", "Il te bloque à distance. Garde Z pour son étourdissement."]
        ],
        easy: [
          ["Renekton", "Son étourdissement est ciblé : Z au moment de son dash et il ne touche rien."],
          ["Jax", "Sa contre-attaque est inutile contre tes kunais : [[poke]] pendant qu'elle tourne."],
          ["Garen", "Il n'a qu'un sort de silence : esquive-le dans la fumée et [[kite]]."],
          ["Riven", "Ses dashes suivent ta fumée, mais elle ne voit rien dedans : attends son E."],
          ["Darius", "Il veut le combat long : [[kite]] avec A et ne reste jamais dans sa hache."]
        ]
      },
      synergy: [
        ["Elise", "Son cocon immobilise : ta combinaison touche à coup sûr."],
        ["Nocturne", "Il éteint la vision : tu entres dans le noir."],
        ["Gragas", "Son R repousse la cible vers toi : R1-R2 la finissent."],
        ["Vi", "Elle verrouille un ennemi : ton [[burst]] le finit."]
      ],
      builds: [
        ["Contre des [[bruisers|bruiser]] AD", [3157], "Sablier de Zhonya : tu survis à leur [[all-in]]."],
        ["Contre des tanks", [3135], "Bâton du vide pour percer leur RM."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : tu menaces la [[backline]]."],
        ["Contre trop de contrôles", [3102], "Voile de la banshee bloque le premier [[CC]]."]
      ],
      teamfight: "Au top, tu arrives souvent en retard : [[flank]] depuis le côté Baron, attends le premier [[engage]], puis R1 sur le carry. Fumée pour couper le [[focus]], R2 pour finir.",
      mistakes: {
        deb: [
          ["Rester collée au guerrier", "Il est plus fort au corps à corps : tape à distance avec l'attaque renforcée."],
          ["Fumée trop tôt", "Attends son grand coup, puis pose la fumée."],
          ["Ruer sur un guerrier plein de vie", "La ruée <kbd>E</kbd> sert à finir, pas à commencer."]
        ],
        adv: [
          ["Z avant son engage", "Il attend la fin du nuage. Réponds, n'annonce pas."],
          ["R1 au contact", "Il te rattrape pendant le délai avant R2."],
          ["Oublier le jungler", "Au top, E2 dans la rivière = [[gank]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont attendre la fin de ta fumée pour sauter sur toi.", "Recule quand la fumée disparaît."],
          ["Ils vont appeler leur jungler pour te tuer.", "Garde un saut <kbd>E</kbd> pour fuir."]
        ],
        adv: [
          ["Ils jouent le [[freeze]] pour te priver de [[poke]].", "[[Roam]] mid ou appelle ton jungler."],
          ["Ils achètent des Sandales de Mercure et de la RM.", "Achète Bâton du vide plus tôt."]
        ]
      },
      compact: {
        deb: {
          early: ["Kunais sur le guerrier", "Fumée pour son coup", "Tape hors du cercle"],
          mid: ["R sur un fuyard", "Pousse seule en haut"],
          late: ["Arrive par le côté", "Cible tireur ou mage"],
          keys: ["Fumée en réponse", "Kite avec les kunais", "Ruée pour finir"]
        },
        adv: {
          early: ["Trade A + passif", "Z sur son dash", "Freeze contre bruiser"],
          mid: ["All-in après Z", "Split avec Ceinture-roquette"],
          late: ["Flank côté Baron", "R2 sur la backline"],
          keys: ["Z répond, n'annonce pas", "R1 hors contact", "Zhonya contre bruiser AD"]
        }
      }
    }
  }
};
