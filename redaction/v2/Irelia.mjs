export default {
  id: 'Irelia',
  roles: {
    top: {
      identity: {
        deb: "Irelia est une danseuse qui se bat avec des <b>lames flottantes</b>. Son <kbd>A</kbd> la fait <b>foncer</b> sur un ennemi ; si l'ennemi meurt ou porte sa <b>marque</b>, elle peut refoncer aussitôt. Elle saute ainsi de sbire en sbire pour atteindre l'ennemi. Son <kbd>E</kbd> <b>étourdit</b> et marque.",
        adv: "[[Bruiser]] de [[skirmish]] : «Rush fatal» se réinitialise sur un kill ou une cible marquée (par E ou R), ce qui permet d'enchaîner les dashes sur les sbires bas. «Ferveur ionienne» cumule de l'AS à chaque sort qui touche (4 cumuls = dégâts bonus). «Duo parfait» [[stun]] et marque entre deux lames. Sa [[win condition]] : jouer avec l'état de la vague (sbires bas = mobilité), gagner les [[trade]] à 4 cumuls, puis [[split push]] et [[skirmish]]."
      },
      spells: {
        P: {
          deb: ["Chaque sort qui touche un ennemi te fait taper plus vite. À 4 marques, tes coups font plus de dégâts : regarde les petites lames autour de toi.", "Échanger sans marques : touche des sbires avec <kbd>A</kbd> avant d'aller sur l'ennemi."],
          adv: ["«Ferveur ionienne» : cumuls d'AS par sort qui touche (sbires inclus), 4 cumuls = dégâts magiques bonus. Monte à 4 cumuls en dashant sur la vague avant le [[trade]].", "Engager à 0 cumul : tu perds l'échange contre un bruiser."],
          kw: ["Sorts : plus vite", "4 marques : plus fort"]
        },
        A: {
          deb: ["Tu fonces sur une cible et tu la frappes en te soignant. Si la cible <b>meurt</b> ou porte ta <b>marque</b>, tu peux refoncer tout de suite. Fonce sur les sbires presque morts pour avancer.", "Foncer sur l'ennemi sans marque : tu ne peux plus repartir."],
          adv: ["«Rush fatal» : dash ciblé, soin, réinitialisé sur kill ou cible marquée. Chaîne sur les sbires bas pour arriver sur la cible, puis A sur la cible marquée par E.", "Dash sur la cible sans marque : plus de mobilité pour sortir."],
          kw: ["A : fonce et soigne", "Mort ou marqué : refonce"]
        },
        Z: {
          deb: ["Tu te protèges en chargeant : tu prends moins de dégâts physiques. Relâche pour frapper devant toi : plus tu as chargé, plus ça fait mal.", "La charger trop longtemps sans raison : sers-t'en contre le gros coup de l'ennemi."],
          adv: ["«Danse de défi» : réduction des dégâts physiques pendant la charge, puis frappe en ligne. Bloque le [[burst]] adverse (ou la tour pendant un [[dive]]).", "Z contre des dégâts magiques : la réduction ne les bloque pas."],
          kw: ["Z : moins de dégâts", "Relâche : frappe"]
        },
        E: {
          deb: ["Tu poses une lame, puis une deuxième : elles se rejoignent. L'ennemi pris entre les deux est <b>étourdi</b> et <b>marqué</b>.", "Poser les deux lames sur la même ligne que l'ennemi : il doit être entre les deux."],
          adv: ["«Duo parfait» : deux lames posées, [[stun]] + marque sur tout ennemi traversé par la ligne. Pose la première derrière la cible, la seconde devant : il ne peut pas l'éviter facilement.", "E à travers la vague : il marque des sbires, pas le champion."],
          kw: ["E : deux lames", "Entre les lames : étourdi"]
        },
        R: {
          deb: ["Tu lances une vague de lames qui marque les ennemis touchés, puis forme un <b>mur</b> qui ralentit ceux qui le traversent.", "Le lancer sans foncer ensuite : il marque, alors fonce avec <kbd>A</kbd>."],
          adv: ["«Pointe de l'avant-garde» : projectile qui s'étale au contact, marque, puis mur de lames ([[slow]] et dégâts à la traversée). R → A → E → A : deux réinitialisations garanties.", "R lancé de trop loin : le mur se forme hors de portée."],
          kw: ["R : marque et mur", "Fonce ensuite"]
        }
      },
      links: {
        deb: "Fonce de sbire en sbire avec <kbd>A</kbd> pour avoir 4 marques. Pose tes lames <kbd>E</kbd> : l'ennemi est étourdi et marqué. Fonce sur lui avec <kbd>A</kbd>, et refonce. <kbd>Z</kbd> contre son gros coup.",
        adv: "A sur sbires (cumuls) → E ([[stun]] + marque) → A sur la cible marquée → autos → A de sortie sur un sbire bas. R marque tout le monde pour un double A."
      },
      combos: [
        { n: 'Échange', k: 'A E A AA', deb: "Fonce sur un sbire, lames <kbd>E</kbd>, fonce sur l'ennemi marqué, attaque.", adv: "A sur sbire (cumul), E, A sur la cible marquée, autos." },
        { n: 'All-in', k: 'R A E A', deb: "Ultime, fonce, lames, refonce.", adv: "R (marque), A, E, A : deux réinitialisations." },
        { n: 'Sortie', k: 'A A', deb: "Fonce sur un sbire presque mort pour t'éloigner.", adv: "A sur un sbire bas pour sortir après le [[trade]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Fonce sur l'ennemi seulement avec des sbires bas autour pour repartir."],
          ["Niveaux 4 à 6", "Lames <kbd>E</kbd> sur l'ennemi, puis fonce sur lui."],
          ["Niveau 6", "Ultime pour marquer et foncer deux fois."],
          ["Après 14:00", "Pousse une ligne seule, ou plonge sur l'ennemi isolé."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] avec cumuls, vague comme mobilité."],
          ["6 à 14", "R + double A, [[split push]] avec Roi déchu."],
          ["14 à 25", "[[Skirmish]] et [[split push]]."],
          ["25+", "R sur la [[frontline]], A sur les marqués."]
        ]
      },
      waves: [
        ["Pour échanger", "Laisse la vague ennemie basse : chaque sbire presque mort est un dash."],
        ["Contre un ennemi fort tôt", "[[Freeze]] près de ta tour et [[farm]] avec A."],
        ["Pour [[split push]]", "Pousse, et garde des sbires bas pour fuir."]
      ],
      spikes: {
        strong: "Niveau 6 et après Lame du roi déchu.",
        weak: "Niveaux 1 et 2 sans sbires bas, et contre beaucoup de [[CC]].",
        list: [["Niveau 6", "R : double dash"], ["Premier objet", "Vol de vie et dégâts", 3153], ["Deux objets", "Gros dégâts", 3078], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Jax", "Sa contre-attaque esquive tes coups et l'étourdit. Attends qu'il l'ait lancée, recule pendant la durée, puis E et A."],
          ["Sett", "Son Z absorbe tes dégâts et le soigne. Échanges courts uniquement, et garde Z contre son Z."],
          ["Volibear", "Il est solide et son E le protège. Évite le combat long avant ton deuxième objet."],
          ["Poppy", "Son Z arrête ton A sur elle. Fonce quand son Z est en recharge."],
          ["Mordekaiser", "Son ultime t'isole et ses dégâts magiques passent ta protection. Garde A pour sortir de son E."]
        ],
        easy: [
          ["Gangplank", "Ses barils sont loin : fonce de sbire en sbire jusqu'à lui."],
          ["Kayle", "Elle est faible tôt : fonce sur elle à chaque sbire bas."],
          ["Nasus", "Il est lent tôt : [[trade]] avec cumuls à chaque [[last hit]]."],
          ["Vladimir", "Fragile au contact : E puis A, son bassin ne te sauve pas des marques."],
          ["Teemo", "Il est fragile : fonce de sbire en sbire jusqu'à lui."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime et son bouclier te gardent en vie quand tu plonges sous la tour."],
        ["Orianna", "Son ultime regroupe : ton R les marque tous, tu fonces de l'un à l'autre."],
        ["JarvanIV", "Son arène fige les ennemis : tes deux lames les traversent sans qu'ils bougent."],
        ["Nautilus", "Son crochet t'amène la cible : E puis A avant qu'elle se relève."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tes [[trade]] au contact durent plus."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] coupe ta chaîne de dashes."],
        ["Contre des tanks", [3071], "Couperet noir : réduit leur armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu survis à leur [[burst]] en plongeant."]
      ],
      teamfight: "Reste sur le côté. R sur leur groupe pour marquer, fonce de cible marquée en cible marquée, et garde un sbire bas pour sortir. Z contre leur [[burst]] physique.",
      mistakes: {
        deb: [
          ["Foncer sur l'ennemi sans marque", "Tu ne peux plus repartir : marque-le avec <kbd>E</kbd> d'abord."],
          ["Échanger sans marques", "Fonce sur des sbires avant pour monter à 4 marques."],
          ["Lames mal posées", "L'ennemi doit être entre les deux lames."]
        ],
        adv: [
          ["Pousser la vague sans réfléchir", "Les sbires bas sont ta mobilité : garde-les."],
          ["Z contre des dégâts magiques", "La réduction ne les bloque pas."],
          ["R de trop loin", "Le mur se forme hors de portée."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont tuer les sbires pour t'empêcher de foncer.", "Prends des échanges courts quand il reste des sbires bas."],
          ["Ils vont t'étourdir.", "Garde <kbd>E</kbd> pour répondre."]
        ],
        adv: [
          ["Ils jouent beaucoup de [[CC]].", "Mercure, et entre après leur [[engage]]."],
          ["Ils ont des dégâts magiques.", "Z ne bloque pas : évite les [[trade]] longs."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "Fonce sur sbires bas", "Monte à 4 marques"],
          mid: ["Lames puis fonce", "Ultime : double dash"],
          late: ["Pousse une ligne seule", "Garde un sbire pour fuir"],
          keys: ["A : fonce", "E : étourdit et marque", "Marqué : refonce"]
        },
        adv: {
          early: ["Vague = mobilité", "4 cumuls avant trade", "Freeze si faible"],
          mid: ["Roi déchu en premier", "R puis double A"],
          late: ["Split push", "R sur la frontline"],
          keys: ["E derrière puis devant", "Z contre physique", "Mercure contre CC"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au mid, Irelia joue comme un <b>assassin</b> contre les mages. Elle <b>fonce</b> avec <kbd>A</kbd> de sbire en sbire jusqu'au mage ennemi, l'<b>étourdit</b> avec ses lames <kbd>E</kbd>, et le tue au contact.",
        adv: "[[Bruiser]] de mêlée au mid : elle punit les mages en utilisant la vague comme chemin de dashes. «Danse de défi» réduit les dégâts physiques mais pas les sorts : contre un mage, c'est la mobilité et le [[stun]] qui protègent. Sa [[win condition]] : [[trade]] dès que le mage gâche son sort, [[roam]] avec la vague basse, et plonger la [[backline]] en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tes sorts qui touchent te font taper plus vite. Au mid, fonce sur des sbires pour monter tes marques avant d'aller sur le mage.", "Aller sur le mage sans marques."],
          adv: ["«Ferveur ionienne» : monte les cumuls sur la vague avant d'atteindre le mage.", "Combat à 0 cumul contre un mage tank."],
          kw: ["Marques sur les sbires", "Puis sur le mage"]
        },
        A: {
          deb: ["Fonce sur une cible ; si elle meurt ou est marquée, refonce. Au mid, utilise les sbires presque morts pour atteindre le mage.", "Foncer quand le mage a son contrôle prêt."],
          adv: ["«Rush fatal» : chemin de sbires bas jusqu'au mage ; sortie par un sbire bas après le [[trade]].", "Rester au contact sans sortie : le mage te [[kite]] avec son [[CC]]."],
          kw: ["A : sbire en sbire", "Jusqu'au mage"]
        },
        Z: {
          deb: ["Tu prends moins de dégâts physiques en chargeant. Contre les mages, elle protège peu : sers-t'en surtout contre les assassins physiques.", "Compter dessus contre un mage."],
          adv: ["«Danse de défi» : contre les assassins AD du mid ({c:Zed}, {c:Talon}) ; la frappe sert aussi de [[poke]] de fin d'échange.", "Z contre un sort magique : aucune réduction."],
          kw: ["Z contre les physiques", "Peu contre les mages"]
        },
        E: {
          deb: ["Deux lames : le mage entre les deux est étourdi et marqué. Il ne peut plus lancer de sorts pendant que tu frappes.", "Lancer les lames quand le mage a son bouclier ou sa fuite."],
          adv: ["«Duo parfait» : [[stun]] qui empêche le mage de lancer son combo ; marque pour le second A.", "E sur un mage avec Flash prêt : il sort de la ligne."],
          kw: ["E : étourdit le mage", "Puis fonce"]
        },
        R: {
          deb: ["Vague de lames qui marque et ralentit. Au mid, elle t'aide à plonger sur leur tireur ou leur mage.", "La lancer sans suivre."],
          adv: ["«Pointe de l'avant-garde» : marque plusieurs ennemis pour enchaîner les A dans la [[backline]].", "R sans sbire ni cible à côté : pas de suite."],
          kw: ["R marque tout", "Plonge sur la backline"]
        }
      },
      links: {
        deb: "Fonce de sbire en sbire avec <kbd>A</kbd>. Lames <kbd>E</kbd> sur le mage, fonce sur lui. Après l'échange, fonce sur un sbire presque mort pour repartir.",
        adv: "A (sbires) → E ([[stun]] + marque) → A (cible marquée) → autos → A de sortie. R pour la [[backline]]."
      },
      combos: [
        { n: 'Sur le mage', k: 'A E A AA', deb: "Sbire, lames, fonce sur le mage, attaque.", adv: "A sbire, E, A, autos." },
        { n: 'Plongée', k: 'R A E A', deb: "Ultime, fonce, lames, refonce.", adv: "R, A, E, A dans la [[backline]]." },
        { n: 'Sortie', k: 'A', deb: "Fonce sur un sbire presque mort pour partir.", adv: "A sur un sbire bas après le [[trade]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Attends que le mage rate son sort, puis fonce."],
          ["Niveaux 4 à 6", "Lames puis fonce sur lui. Repars par un sbire."],
          ["Niveau 6", "Ultime : tu peux plonger sur lui."],
          ["Après 14:00", "Plonge sur leur tireur ou leur mage en combat."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] quand le mage gâche son sort."],
          ["6 à 14", "[[Roam]] et [[skirmish]]."],
          ["14 à 25", "[[Flank]] la [[backline]]."],
          ["25+", "R + chaîne de dashes."]
        ]
      },
      waves: [
        ["Pour atteindre le mage", "Laisse la vague ennemie basse : chaque sbire bas est un dash."],
        ["Contre un mage fort", "Laisse la vague près de ta tour."],
        ["Avant un [[roam]]", "[[Push]] avec A et E sur la vague."]
      ],
      spikes: {
        strong: "Niveau 6 et après Lame du roi déchu.",
        weak: "Contre les mages à [[CC]] fort.",
        list: [["Niveau 6", "R : plongée"], ["Premier objet", "Vol de vie et dégâts", 3153], ["Deux objets", "Gros dégâts", 3078], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Anivia", "Son mur coupe ton chemin de sbires et son étourdissement t'arrête. Attends son A, puis fonce par le côté du mur."],
          ["Malzahar", "Son ultime te bloque et son bouclier absorbe ton combo. Casse son bouclier avec A sur lui, et garde E pour l'étourdir avant son ultime."],
          ["Lissandra", "Son immobilisation et son ultime t'arrêtent à l'arrivée. Fonce après son A."],
          ["Galio", "Sa provocation et ses résistances te coupent. [[Roam]] plutôt que de forcer."],
          ["Vex", "Son passif te fait peur quand tu fonces. Attends que sa peur soit utilisée."]
        ],
        easy: [
          ["Lux", "Fragile et sans fuite : fonce après son immobilisation ratée."],
          ["Xerath", "Il ne peut pas fuir : sbire, lames, fonce."],
          ["Velkoz", "Lent à lancer : fonce de sbire en sbire."],
          ["Ziggs", "Fragile : attends son Z de fuite, puis E et A."],
          ["Zoe", "Fragile au contact : fonce après sa bulle ratée."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène fige la [[backline]] : tes lames et tes A enchaînés touchent tout le monde."],
        ["Nocturne", "Son ultime coupe leur vision : tu arrives sur leur mage sans qu'il te voie venir."],
        ["Amumu", "Son étourdissement de zone fixe la [[backline]] pendant ta chaîne de dashes."],
        ["Lulu", "Son ultime te garde en vie au milieu de leur équipe."]
      ],
      builds: [
        ["Contre une équipe AP", [3111], "Sandales de Mercure : moins de [[CC]] et de dégâts magiques, ta Z ne les bloque pas."],
        ["Contre des tanks", [3071], "Couperet noir : tes nombreux coups réduisent leur armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu survis à leur [[burst]] en plongeant."],
        ["Contre une équipe AD", [3047], "Coques en acier : avec ta Z, les assassins physiques ne te tuent plus."]
      ],
      teamfight: "Attends sur le côté. R sur leur groupe, puis fonce de cible marquée en cible marquée jusqu'à leur [[backline]]. Garde un sbire ou une cible marquée pour sortir.",
      mistakes: {
        deb: [
          ["Foncer quand le mage a son contrôle", "Il t'arrête à l'arrivée : attends qu'il l'ait lancé."],
          ["Pas de sbire pour repartir", "Tu restes bloquée au contact : garde un sbire presque mort derrière toi."],
          ["Lames mal posées", "Le mage doit être entre les deux lames pour être étourdi."]
        ],
        adv: [
          ["Z contre un mage", "Elle ne réduit que les dégâts physiques : esquive plutôt ses sorts."],
          ["Pousser toute la vague", "Sans sbires bas, tu n'as plus de chemin vers le mage."],
          ["R sans suite", "Il marque : fonce tout de suite avec A, sinon les marques expirent."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te ralentir ou t'immobiliser à l'arrivée.", "Attends qu'ils aient lancé leur sort pour foncer."],
          ["Ils vont tuer leurs sbires vite pour te bloquer.", "Prends l'échange seulement quand il reste des sbires bas."]
        ],
        adv: [
          ["Ils jouent des mages à [[CC]].", "Sandales de Mercure, et E avant leur combo."],
          ["Ils jouent des assassins AD.", "Z au bon moment et Coques en acier."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "Attends son sort raté", "Repars par un sbire"],
          mid: ["Lames puis fonce", "Ultime : plongée"],
          late: ["Plonge sur leur mage", "Garde un sbire bas"],
          keys: ["A : fonce", "E : étourdit", "Marqué : refonce"]
        },
        adv: {
          early: ["Trade après son sort", "Cumuls sur la vague", "Sortie par sbire"],
          mid: ["Roam et skirmish", "Roi déchu en premier"],
          late: ["Flank la backline", "R puis dashes"],
          keys: ["E avant son combo", "Mercure contre AP", "Z contre AD"]
        }
      }
    }
  }
};
