export default {
  id: 'Diana',
  roles: {
    mid: {
      identity: {
        deb: "Diana est une guerrière de la lune qui <b>bondit</b> sur ses ennemis. Son <kbd>A</kbd> pose une <b>marque de lune</b> ; ensuite son saut <kbd>E</kbd> sur l'ennemi marqué se recharge tout de suite. Son ultime <kbd>R</kbd> <b>attire</b> les ennemis proches puis explose.",
        adv: "Assassin-[[Bruiser|bruiser]] AP au contact : «Croissant lunaire» applique Clair de lune, ce qui réinitialise «Rush lunaire» sur la cible marquée. «Lame sélène» frappe en zone toutes les trois autos et donne de l'AS après chaque sort. «Attraction lunaire» attire et explose plus fort par champion touché. Sa [[win condition]] : [[burst]] A → E → R sur un carry, ou R sur 3+ ennemis en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tous les 3 coups, tu frappes autour de toi. Après chaque sort, tu tapes plus vite pendant quelques secondes.", "Lancer tes sorts sans attaquer entre eux : tu perds la vitesse d'attaque bonus."],
          adv: ["«Lame sélène» : 3e auto en zone, AS bonus après chaque sort. Place des autos entre tes sorts pour le [[waveclear]] et le [[trade]] (Dent de Nashor renforce chaque auto).", "Enchaîner tous les sorts sans auto : tu perds la moitié de tes dégâts."],
          kw: ["3e coup en zone", "Attaque entre les sorts"]
        },
        A: {
          deb: ["Tu lances une vague de lune en arc : elle touche et <b>marque</b> les ennemis. Lance-la un peu à côté pour suivre la courbe.", "La lancer en ligne droite sur l'ennemi : elle suit une courbe, vise juste à côté."],
          adv: ["«Croissant lunaire» : [[skillshot]] courbe, applique Clair de lune (révèle). Fais toucher l'arc de l'explosion à l'ennemi derrière ses sbires.", "A raté : sans marque, ton E n'a pas de recharge réinitialisée et tu restes au contact."],
          kw: ["A marque la cible", "Vise un peu à côté"]
        },
        Z: {
          deb: ["Trois boules tournent autour de toi et explosent sur les ennemis. Tu reçois aussi un <b>bouclier</b>.", "L'utiliser loin de l'ennemi : les boules ne touchent rien."],
          adv: ["«Corps célestes» : orbes + bouclier, renforcé si les trois orbes touchent. Lance-le juste avant le contact pour absorber la riposte.", "Z en [[waveclear]] quand l'assassin adverse attend : tu n'as plus de bouclier pour l'échange."],
          kw: ["Z : bouclier et boules", "Au contact seulement"]
        },
        E: {
          deb: ["Tu <b>bondis</b> sur un ennemi. S'il porte ta marque de lune, ton saut revient <b>immédiatement</b>.", "Sauter sur un ennemi sans marque : tu restes au milieu d'eux sans saut pour partir."],
          adv: ["«Rush lunaire» : dash ciblé, recharge réinitialisée sur une cible Clair de lune. Sur un sbire marqué, il te sert de sortie ou de rapprochement.", "E sans marque contre un mage : tu n'as plus de dash pour sortir de son contrôle."],
          kw: ["E : bondis", "Marque : E revient"]
        },
        R: {
          deb: ["Tu <b>attires</b> tous les ennemis proches vers toi et tu les ralentis. Après un court délai, la lune explose sur eux : plus il y en a, plus ça fait mal.", "Le lancer sur un seul ennemi au milieu de son équipe : tu meurs avant d'en profiter."],
          adv: ["«Attraction lunaire» : attraction + [[slow]], puis explosion qui augmente par champion. Entre avec E sur une cible marquée au centre, puis R sur le groupe.", "R sur un seul champion en [[teamfight]] : l'explosion est faible."],
          kw: ["R attire et explose", "Plus d'ennemis : plus fort"]
        }
      },
      links: {
        deb: "Lance <kbd>A</kbd> pour marquer l'ennemi, bondis avec <kbd>E</kbd>, active ton bouclier <kbd>Z</kbd>, puis ultime <kbd>R</kbd>. Le saut sur un ennemi marqué revient tout de suite : tu peux rebondir sur un autre.",
        adv: "A (Clair de lune) → E (dash réinitialisé) → Z (bouclier) → R (attraction) : [[burst]] complet. Un second E sur une autre cible marquée sert à finir ou à sortir."
      },
      combos: [
        { n: 'Burst', k: 'A E Z R AA', deb: "<kbd>A</kbd>, saut <kbd>E</kbd>, bouclier <kbd>Z</kbd>, ultime <kbd>R</kbd>, attaque.", adv: "A → E (reset) → Z → R → autos (3e coup en zone)." },
        { n: 'Deux sauts', k: 'A E E', deb: "<kbd>A</kbd> qui touche deux ennemis, saut sur l'un, puis sur l'autre.", adv: "A marque deux cibles, double E pour atteindre le carry." },
        { n: 'Flash ultime', k: 'A E R FL', deb: "<kbd>A</kbd>, saut, ultime, puis Flash pour attraper plus d'ennemis.", adv: "R puis Flash pendant l'attraction pour un groupe plus large." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. <kbd>A</kbd> sur l'ennemi quand il s'approche."],
          ["Niveaux 4 à 6", "Bondis sur l'ennemi marqué quand il a lancé ses sorts."],
          ["Niveau 6", "Ton ultime tue l'ennemi seul : A, E, Z, R."],
          ["Après 14:00", "Attends que plusieurs ennemis soient proches pour ton ultime."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] avec A + autos, [[trade]] quand l'ennemi gâche son sort."],
          ["6 à 14", "[[Roam]] après un [[crash]], [[burst]] sur les lignes voisines."],
          ["14 à 25", "[[Flank]] pour R sur plusieurs ennemis."],
          ["25+", "Zhonya après R : tu survis à la riposte."]
        ]
      },
      waves: [
        ["Pour farmer", "A et autos : le 3e coup touche plusieurs sbires."],
        ["Avant un [[roam]]", "[[Crash]] la vague avec A et Z."],
        ["Contre un mage à distance", "Laisse la vague près de ta tour pour bondir sur lui."]
      ],
      spikes: {
        strong: "Niveau 6 et après Dent de Nashor.",
        weak: "Niveaux 1 à 5 contre les mages à longue portée.",
        list: [["Niveau 6", "R : burst"], ["Premier objet", "Autos fortes", 3115], ["Deux objets", "Survit au focus", 3157], ["Trois objets", "Énormes dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Syndra", "Son E repousse et étourdit au moment où tu bondis. Avance seulement quand son E est en recharge, sinon reste derrière tes sbires."],
          ["Orianna", "Sa balle te [[poke]] et son ultime t'attire au mauvais endroit. Esquive sa balle et bondis quand elle l'a posée loin d'elle."],
          ["Malzahar", "Son bouclier absorbe ton [[burst]] et son ultime t'immobilise en plein saut. Casse son bouclier avec A avant d'engager."],
          ["Xerath", "Il te [[poke]] de très loin et tu n'as pas de dash sans marque. [[Farm]] sous ta tour et [[roam]] dès le niveau 6."],
          ["Kassadin", "Il réduit les dégâts magiques et te rattrape en fin de partie. Prends l'avance tôt avec tes autos et des [[trade]] courts."]
        ],
        easy: [
          ["Lux", "Elle est fragile et sans fuite : A puis E dès que son immobilisation part ailleurs, R, elle ne s'échappe pas."],
          ["Veigar", "Sa cage se ferme après un délai : bondis par-dessus avec E sur une cible marquée, ou attends qu'il la lance."],
          ["Ziggs", "Il est fragile au contact et son Z le repousse : attends son Z, puis A, E, R."],
          ["Velkoz", "Sans fuite et lent à lancer : esquive son immobilisation, puis A, E, Z, R."],
          ["Lissandra", "Son ultime sur elle-même la protège un moment : garde E pour bondir sur elle à la fin du gel."]
        ]
      },
      synergy: [
        ["Orianna", "Son ultime regroupe les ennemis : ton R les attire tous dans l'explosion."],
        ["Amumu", "Son étourdissement de zone fige le groupe : ta marque et ton saut touchent sans risque."],
        ["Malphite", "Son ultime projette le groupe : ton R arrive juste après sur des ennemis immobiles."],
        ["Yasuo", "Ton R ralentit et regroupe : son ultime a besoin d'une projection, mais ton attraction met tout le monde dans son tourbillon."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : lance-le juste après R, la riposte tombe dans le vide."],
        ["Contre des tanks", [3135], "Bâton du vide : ta pénétration magique perce leur résistance au cœur du R."],
        ["Pour plus de [[burst]]", [4645], "Flamme-ombre : tes dégâts sont plus forts sur des cibles basses après R."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ton saut coupe tout ton combo."]
      ],
      teamfight: "Attends sur le côté que plusieurs ennemis soient proches. A pour marquer, E pour entrer, Z et R au centre du groupe, puis Zhonya pour survivre à la riposte.",
      mistakes: {
        deb: [
          ["Saut sans marque de lune", "Ton saut ne revient pas : tu restes au milieu d'eux sans fuite."],
          ["Ultime sur un seul ennemi", "L'explosion grandit avec le nombre d'ennemis : attends qu'ils soient plusieurs."],
          ["Oublier les attaques entre les sorts", "Ton 3e coup et ta vitesse bonus font une grande partie de tes dégâts."]
        ],
        adv: [
          ["E sans A sur un mage", "Pas de [[reset]] : tu n'as plus de dash pour sortir de son contrôle."],
          ["R sans Zhonya prêt", "Toute leur équipe te frappe : garde Zhonya pour la seconde après."],
          ["Engager devant son équipe", "Ils te voient venir : [[flank]] par le côté pour attraper la [[backline]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance avec leurs sorts.", "Bondis seulement quand ils ont raté ou lancé leur sort principal."],
          ["Ils vont te ralentir quand tu arrives.", "Lance ton bouclier <kbd>Z</kbd> juste avant de bondir."]
        ],
        adv: [
          ["Ils jouent des mages longue portée.", "[[Roam]] sur les autres lignes au lieu de forcer ta [[lane]]."],
          ["Ils te [[focus]] dès que tu entres.", "Zhonya juste après R, et Sandales de Mercure contre leurs [[CC]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "A sur l'ennemi", "Saute s'il rate"],
          mid: ["A, E, Z, R", "Aide les autres lignes"],
          late: ["Attends plusieurs ennemis", "Zhonya après ultime"],
          keys: ["A marque", "E revient si marqué", "R attire"]
        },
        adv: {
          early: ["Farm A et autos", "Trade si sort raté", "Crash puis roam"],
          mid: ["Dent de Nashor", "Roam au 6"],
          late: ["Flank pour R", "Zhonya après R"],
          keys: ["A E reset", "R sur 3+", "Autos entre sorts"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Diana tue les camps très vite grâce à ses coups qui touchent autour d'elle. Elle va ensuite aider ses lignes : sa marque <kbd>A</kbd> et son saut <kbd>E</kbd> l'amènent sur l'ennemi, et son ultime <kbd>R</kbd> <b>attire</b> plusieurs ennemis pour un gros combat.",
        adv: "Jungler AP de [[clear]] rapide et d'[[engage]] de zone : «Lame sélène» nettoie les camps, «Rush lunaire» réinitialisé passe les murs sur un monstre marqué. Elle a peu de [[gank]] avant 6 (pas de [[CC]] hors R), mais «Attraction lunaire» transforme chaque [[skirmish]] en [[teamfight]] gagné. Sa [[win condition]] : [[full clear]] rapide, niveau 6, puis R sur 2+ cibles autour des objectifs."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut'],
        deb: "Diana commence par le Blue, puis fait toute sa jungle. Ses coups qui touchent autour d'elle tuent les camps groupés vite.",
        adv: "[[Full clear]] Blue → Red pour finir au crabe niveau 4 ; Diana n'a pas de [[CC]] avant 6, donc [[gank]] seulement les lanes poussées où l'allié a du [[CC]]."
      },
      spells: {
        P: {
          deb: ["Tous les 3 coups, tu frappes autour de toi : tu tues les camps de monstres groupés très vite.", "Taper un seul monstre à la fois : place-toi pour toucher tout le camp."],
          adv: ["«Lame sélène» : la zone du 3e coup fait le [[clear]] des camps groupés (Rapaces, Loups). L'AS après sort accélère encore le [[clear]].", "Taper les camps sans sorts entre les autos : ton [[clear]] ralentit."],
          kw: ["3e coup : tout le camp", "Sort puis attaques"]
        },
        A: {
          deb: ["Vague de lune qui marque. En jungle, tu marques un monstre derrière un mur pour sauter dessus.", "La lancer sans viser le camp : elle suit une courbe."],
          adv: ["«Croissant lunaire» : marque un monstre ou un champion pour le dash. Marque un camp derrière un mur pour passer en [[gank]] ou pour fuir.", "A sur un champion en plein [[gank]] sans plan : il garde sa fuite."],
          kw: ["A marque un monstre", "Passe les murs"]
        },
        Z: {
          deb: ["Bouclier et boules autour de toi : tu prends moins de dégâts dans les camps.", "Le garder trop : utilise-le sur chaque camp."],
          adv: ["«Corps célestes» : [[sustain]] en [[clear]] (bouclier) et dégâts. En [[gank]], lance-le juste avant de bondir.", "Z lancé loin du camp : il ne touche rien."],
          kw: ["Z sur chaque camp", "Bouclier en combat"]
        },
        E: {
          deb: ["Saut sur un ennemi ou un monstre marqué : il revient tout de suite.", "Sauter sans marque près d'une tour ennemie."],
          adv: ["«Rush lunaire» : mobilité de [[gank]] (monstre marqué de l'autre côté du mur) et d'[[engage]].", "E sur le champion sans marque en premier : pas de second dash pour suivre."],
          kw: ["E sur marque", "Saute par-dessus le mur"]
        },
        R: {
          deb: ["Tu attires tous les ennemis proches et tu les ralentis, puis explosion. Parfait autour d'un Dragon où ils sont groupés.", "Le lancer quand un seul ennemi est là, loin de ton équipe."],
          adv: ["«Attraction lunaire» : outil de [[gank]] (attraction + [[slow]]) et d'[[engage]] de [[teamfight]]. Autour des objectifs, entre par le côté sur 2-3 cibles.", "R en [[gank]] sur un ennemi avec Flash : il sort avant l'explosion."],
          kw: ["R : attire le groupe", "Autour des objectifs"]
        }
      },
      links: {
        deb: "Marque <kbd>A</kbd>, saut <kbd>E</kbd>, bouclier <kbd>Z</kbd>, puis ultime <kbd>R</kbd> pour attirer. En jungle, marque un monstre derrière un mur pour passer.",
        adv: "[[Clear]] : Z → A → autos (3e coup). [[Gank]] : A sur un monstre ou la cible, E, R pour le [[slow]]. [[Teamfight]] : A sur le groupe, E sur le plus proche, R au centre."
      },
      combos: [
        { n: 'Gank niveau 6', k: 'A E R Z AA', deb: "<kbd>A</kbd>, saut, ultime pour attirer, bouclier, attaques.", adv: "A → E → R (attraction) → Z → autos." },
        { n: 'Passer le mur', k: 'A E', deb: "<kbd>A</kbd> sur un monstre derrière le mur, puis saut <kbd>E</kbd>.", adv: "A sur un camp de l'autre côté, E par-dessus le mur." },
        { n: 'Objectif', k: 'A E R', deb: "Autour du Dragon : <kbd>A</kbd> sur le groupe, saut, ultime.", adv: "A sur 2+ ennemis, E, R au centre." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Commence par le Blue et fais tous tes camps."],
          ["Niveaux 3 à 5", "Aide seulement une ligne où ton allié peut immobiliser l'ennemi."],
          ["Niveau 6", "Ton ultime attire : va aider les lignes."],
          ["Après 14:00", "Combats autour du Dragon et du Baron."]
        ],
        adv: [
          ["0 à 4", "[[Full clear]], crabe."],
          ["4 à 6", "[[Farm]] et [[track]] le jungler adverse."],
          ["6 à 14", "[[Ganks|Gank]] avec R, Dragons et Larves."],
          ["14+", "R sur plusieurs ennemis autour des objectifs."]
        ]
      },
      pathing: [
        ["Avant le niveau 6", "[[Farm]] et [[gank]] seulement les lignes avec [[CC]] allié."],
        ["Après le niveau 6", "Va sur la ligne où deux ennemis sont proches : R les attire."],
        ["Contre un jungler qui [[invade]]", "Ton [[clear]] est rapide : reste sur ton côté et [[track]] le sien."]
      ],
      spikes: {
        strong: "Niveau 6 et autour des objectifs.",
        weak: "Niveaux 1 à 5 en [[gank]].",
        list: [["Niveau 6", "R : attire"], ["Premier objet", "Clear rapide", 3115], ["Deux objets", "Survit au focus", 3157], ["Trois objets", "Explosion énorme", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il [[invade]] tôt et gagne les duels quand tu n'as pas de [[CC]]. Reste près de tes lignes, [[track]]-le, et attends le niveau 6."],
          ["Elise", "Son cocon et ses dégâts tôt te dominent en duel. Évite son côté avant 6 et contre-[[gank]] avec ton R."],
          ["XinZhao", "Il te projette et gagne les duels tôt. Garde ton Z pour son engage et combats près de tes alliés."],
          ["Kindred", "Elle vole tes camps et tes marques. [[Track]]-la et protège ton côté avec ton mid."],
          ["Nidalee", "Elle [[invade]] et te [[poke]] avec ses lances. Reste sur ton côté et engage quand elle est en forme humaine."]
        ],
        easy: [
          ["Karthus", "Il est fragile au contact et lent : A, E, R pendant son [[clear]], il meurt avant son ultime."],
          ["Amumu", "Son [[clear]] est plus lent : tu prends le crabe et le niveau 6 avant lui."],
          ["Shyvana", "Elle [[farm]] sans [[gank]] tôt : avance tes lignes et prends les Dragons avec ton R."],
          ["MasterYi", "Il a besoin de [[farm]] et son ultime ne bloque pas ton attraction : R sur lui avec ton équipe."],
          ["Zac", "Son [[clear]] est lent tôt : tu as le niveau 6 avant lui, [[gank]] son côté."]
        ]
      },
      synergy: [
        ["Orianna", "Son ultime et ton attraction regroupent deux fois : toute leur équipe prend l'explosion."],
        ["Yasuo", "Ton R regroupe les ennemis dans son tourbillon ; il suit ton engage depuis le mid."],
        ["Malphite", "Son ultime projette le groupe : ton R arrive sur des ennemis immobiles."],
        ["Leona", "Elle immobilise en [[gank]] avant 6 : tu as enfin le [[CC]] qui te manque."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : juste après R, tu survis à la riposte."],
        ["Contre des tanks", [3135], "Bâton du vide : ta pénétration magique perce leur résistance."],
        ["Pour un [[clear]] plus rapide", [4645], "Flamme-ombre : plus de dégâts sur les camps bas et les cibles fragiles."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ton saut coupe tout ton engage."]
      ],
      teamfight: "Attends sur le côté que plusieurs ennemis soient proches, entre avec A et E sur le plus proche, puis R au centre et Zhonya.",
      mistakes: {
        deb: [
          ["Aider une ligne sans immobilisation avant 6", "Diana n'a pas de contrôle sans ultime : l'ennemi part en marchant."],
          ["Ultime sur un seul ennemi", "L'explosion grandit avec le nombre : attends qu'ils soient plusieurs."],
          ["Oublier les camps", "Ton ultime vient au niveau 6 : chaque camp t'en rapproche."]
        ],
        adv: [
          ["[[Gank]] sans [[CC]] allié", "Avant 6, tu n'as aucun moyen de garder la cible : attends un allié qui immobilise."],
          ["R sur une cible avec Flash", "Elle sort avant l'explosion : force son Flash d'abord avec A et E."],
          ["Duel contre un jungler fort tôt", "Tu perds avant 6 : laisse un camp plutôt que de le combattre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont venir dans ta jungle pour te voler des camps.", "Reste près de tes alliés et prends l'autre côté."],
          ["Ils vont se séparer pour éviter ton ultime.", "Garde ton ultime pour quand ils se regroupent autour d'un objectif."]
        ],
        adv: [
          ["Ils [[invade]] tôt.", "[[Track]] leur jungler et demande à tes lignes de bouger avec toi."],
          ["Ils te [[focus]] dès ton entrée.", "Zhonya juste après R, et engage par le côté."]
        ]
      },
      compact: {
        deb: {
          early: ["Blue d'abord", "Tous les camps", "Pas d'aide sans contrôle"],
          mid: ["Ultime au niveau 6", "Aide les lignes"],
          late: ["Combats aux objectifs", "Ultime sur un groupe"],
          keys: ["A marque", "E revient si marqué", "R attire"]
        },
        adv: {
          early: ["Full clear rapide", "Crabe niveau 4", "Gank si CC allié"],
          mid: ["Ganks avec R", "Dragons et Larves"],
          late: ["R sur 2+", "Zhonya après R"],
          keys: ["A sur monstre", "E par-dessus mur", "Dent de Nashor"]
        }
      }
    }
  }
};
