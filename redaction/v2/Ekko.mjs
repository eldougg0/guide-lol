export default {
  id: 'Ekko',
  roles: {
    mid: {
      identity: {
        deb: "Ekko est un jeune inventeur qui joue avec le <b>temps</b>. Il fait de gros dégâts en touchant 3 fois le même ennemi. Son ultime <kbd>R</kbd> le <b>ramène là où il était</b> il y a quelques secondes (une ombre te montre l'endroit), en le soignant et en faisant exploser la zone d'arrivée.",
        adv: "Assassin AP mobile : «RéZonance» explose au 3e coup (attaque ou sort) sur une même cible et donne de la vitesse. «Convergence parallèle» pose une sphère à délai qui étourdit et donne un bouclier si Ekko est dedans. «Chronofracture» annule les 4 dernières secondes (soin des dégâts subis, dégâts à l'arrivée). Sa [[win condition]] : [[roam]] et [[burst]] les cibles isolées, avec R comme sortie garantie."
      },
      spells: {
        P: {
          deb: ["Toutes les 3 frappes sur le même ennemi (attaques ou sorts), tu fais une explosion bonus et tu cours plus vite.", "Changer de cible au milieu du combo : les 3 frappes doivent toucher le même ennemi."],
          adv: ["«RéZonance» : 3 cumuls sur une cible → dégâts magiques + [[MS]] (sur champion). Combo typique : A aller (1), E auto (2), A retour (3).", "Disperser tes sorts sur plusieurs cibles : aucune n'atteint 3 cumuls."],
          kw: ["3 frappes : explosion", "Même ennemi"]
        },
        A: {
          deb: ["Tu lances une grenade qui va puis <b>revient</b> vers toi. Si elle touche un ennemi, elle crée une zone qui ralentit.", "Oublier le retour : place-toi pour que la grenade touche aussi en revenant."],
          adv: ["«Rétrobang» : aller ([[slow]] de zone sur champion) puis retour vers Ekko, deux coups et deux cumuls de passif. Sert au [[waveclear]] et au [[poke]] (aller + retour).", "A lancé sans revenir dans l'axe : le retour rate la cible."],
          kw: ["A : aller et retour", "Ralentit la zone"]
        },
        Z: {
          deb: ["Tu lances une sphère qui apparaît <b>après un délai</b> de quelques secondes. Si un ennemi est dedans quand elle s'active, il est <b>étourdi</b>. Entre aussi dedans : tu reçois un bouclier.", "La lancer là où est l'ennemi maintenant : elle s'active plus tard, vise là où il sera."],
          adv: ["«Convergence parallèle» : sphère à délai ([[stun]] de zone + bouclier pour Ekko), passif de dégâts sur cible basse. Pose-la sur ton point d'arrivée de R, ou sur le chemin de fuite de l'ennemi.", "Z au contact sans prévoir : le délai laisse l'ennemi sortir."],
          kw: ["Z : sphère à retardement", "Étourdit et te protège"]
        },
        E: {
          deb: ["Tu fais un petit saut, puis ta prochaine attaque te <b>téléporte</b> sur la cible avec un gros coup.", "Sauter vers l'ennemi au début : garde-le pour arriver après ta grenade ou pour fuir."],
          adv: ["«Rush déphasé» : dash court + auto renforcée qui blink sur la cible (portée allongée). Utilise-le pour coller après A, ou comme sortie si tu n'attaques pas.", "E au début du combat : tu n'as plus de mobilité avant R."],
          kw: ["E : saute puis téléporte", "Après la grenade"]
        },
        R: {
          deb: ["Tu reviens là où tu étais il y a quelques secondes (ton <b>ombre</b> te montre l'endroit). Tu récupères de la vie et tu fais exploser la zone d'arrivée.", "Le lancer trop tard : si tu meurs avant, il ne sert à rien. Lance-le dès que ta vie chute."],
          adv: ["«Chronofracture» : retour à la position d'il y a 4 s, non ciblable, soin selon les dégâts subis, dégâts de zone à l'arrivée. Entre en combat en sachant où est ton ombre : elle devient ton point de sortie et ton [[burst]] final.", "Entrer sans regarder ton ombre : tu reviens au milieu des ennemis."],
          kw: ["R : retour en arrière", "Regarde ton ombre"]
        }
      },
      links: {
        deb: "Grenade <kbd>A</kbd>, saut <kbd>E</kbd> et attaque, puis la grenade revient : 3 frappes, explosion. Pose ta sphère <kbd>Z</kbd> à l'avance. Si ça tourne mal, ultime <kbd>R</kbd> : tu reviens en arrière, soigné.",
        adv: "A aller → E (blink, 2e cumul) → A retour (3e cumul) → passif. Z prévu sur le point de fuite, R pour sortir et finir avec les dégâts d'arrivée."
      },
      combos: [
        { n: 'Combo de base', k: 'A E AA', deb: "Grenade <kbd>A</kbd>, saut <kbd>E</kbd> puis attaque : la grenade revient pour la 3e frappe.", adv: "A, E + auto blink, retour de A : RéZonance." },
        { n: 'Burst complet', k: 'Z A E AA R', deb: "Sphère <kbd>Z</kbd> à l'avance, grenade, saut, puis ultime pour finir.", adv: "Z en avance sur sa fuite, A, E, R pour les dégâts d'arrivée." },
        { n: 'Sortie', k: 'R', deb: "Si ta vie chute : ultime <kbd>R</kbd> tout de suite.", adv: "R dès que tu es sous le [[focus]], l'ombre posée loin." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec ta grenade (aller et retour)."],
          ["Niveaux 4 à 6", "Grenade sur l'ennemi quand il s'approche, puis saut et attaque."],
          ["Niveau 6", "Ton ultime te sauve et finit l'ennemi : tu peux jouer plus agressif."],
          ["Après 14:00", "Va attaquer les ennemis seuls sur les côtés de la carte."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] avec A, [[poke]] aller-retour."],
          ["6 à 14", "[[Roam]] après un [[crash]], R comme sortie."],
          ["14 à 25", "[[Flank]] sur la [[backline]] avec Ceinture-roquette."],
          ["25+", "[[Pick]] dans le brouillard, Zhonya puis R."]
        ]
      },
      waves: [
        ["Pour farmer", "Grenade aller-retour sur la rangée de sbires."],
        ["Avant un [[roam]]", "[[Crash]] la vague avec A."],
        ["Contre un mage à distance", "Laisse la vague près de ta tour, entre quand il a lancé son sort."]
      ],
      spikes: {
        strong: "Niveau 6 et après Ceinture-roquette.",
        weak: "Niveaux 1 à 5 contre les mages longue portée.",
        list: [["Niveau 6", "R : sortie et burst"], ["Premier objet", "Dash de plus", 3152], ["Deux objets", "Gros burst", 4645], ["Trois objets", "Survit au focus", 3157]]
      },
      matchups: {
        hard: [
          ["Syndra", "Son étourdissement te coupe au moment où tu sautes. Garde E pour esquiver son E, et entre quand elle l'a lancé."],
          ["Orianna", "Sa balle te [[poke]] avant ta grenade, et son ultime t'attire. Esquive sa balle et entre quand elle est loin d'elle."],
          ["Malzahar", "Son bouclier bloque ton [[burst]] et son ultime te garde au sol. Casse son bouclier avec A avant d'entrer."],
          ["Kassadin", "Il résiste à la magie et te poursuit en fin de partie. Prends l'avance tôt avec des [[trade]] aller-retour."],
          ["Galio", "Ses résistances magiques et son cri te provoquent. [[Roam]] plutôt que de forcer la [[lane]]."]
        ],
        easy: [
          ["Lux", "Elle est fragile et sans fuite : esquive son immobilisation avec E, puis combo complet."],
          ["Xerath", "Il ne peut pas fuir : sphère Z sur sa position, E, combo."],
          ["Velkoz", "Lent à lancer : esquive avec E et passe au contact."],
          ["Ziggs", "Fragile au contact : attends son Z de fuite, puis combo."],
          ["Veigar", "Sa cage est lente : E par-dessus le bord, ou R si tu es pris dedans."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène garde l'ennemi dans ta sphère : le [[stun]] est garanti."],
        ["Amumu", "Son étourdissement de zone : tous tes sorts touchent la même cible."],
        ["Nautilus", "Son crochet t'amène la cible : combo avant qu'elle ne bouge."],
        ["Orianna", "Sa balle sur toi pendant ton saut : son ultime part de l'endroit où tu arrives."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur [[burst]], puis R."],
        ["Contre des tanks", [3135], "Bâton du vide : ta pénétration magique perce leur résistance."],
        ["Pour plus de [[burst]]", [3089], "Coiffe de Rabadon : chaque explosion de passif fait plus mal."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ton saut te coupe."]
      ],
      teamfight: "Reste sur le côté. Pose ta sphère sur leur [[backline]], entre avec E sur le carry, puis R pour revenir à ton ombre avec les dégâts d'arrivée.",
      mistakes: {
        deb: [
          ["Changer de cible au milieu", "Les 3 frappes doivent toucher le même ennemi pour l'explosion."],
          ["Ultime trop tard", "Si tu meurs avant, il ne sert à rien : lance-le dès que ta vie chute."],
          ["Sphère là où est l'ennemi", "Elle s'active plus tard : vise là où il sera."]
        ],
        adv: [
          ["Entrer sans regarder ton ombre", "R te ramène au milieu d'eux : entre depuis un endroit sûr."],
          ["E au début du combat", "Tu n'as plus de mobilité avant R : garde-le pour coller ou sortir."],
          ["Z au contact", "Le délai laisse sortir la cible : pose-la sur sa fuite."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te ralentir avant que tu arrives.", "Garde ton saut <kbd>E</kbd> pour esquiver leur sort."],
          ["Ils vont rester groupés.", "Attaque les ennemis qui se séparent du groupe."]
        ],
        adv: [
          ["Ils te [[focus]] après ton entrée.", "Zhonya, puis R vers ton ombre."],
          ["Ils jouent des mages longue portée.", "[[Roam]] et [[flank]] plutôt que de forcer la [[lane]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Grenade aller-retour", "Tue les sbires", "Saute s'il rate"],
          mid: ["Ultime pour revenir", "Attaque les ennemis seuls"],
          late: ["Sphère sur leur groupe", "Ultime vers ton ombre"],
          keys: ["3 frappes : explosion", "Z après un délai", "R : retour en arrière"]
        },
        adv: {
          early: ["Poke aller-retour", "Farm à la grenade", "Crash puis roam"],
          mid: ["Ceinture-roquette en premier", "R comme sortie"],
          late: ["Flank la backline", "Zhonya puis R"],
          keys: ["A E retour A", "Z sur la fuite", "Ombre loin du combat"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Ekko tue ses camps avec sa grenade qui va et revient, puis va surprendre les lignes. Sa sphère <kbd>Z</kbd> à retardement <b>étourdit</b>, et son ultime <kbd>R</kbd> le ramène en arrière s'il est en danger.",
        adv: "Jungler AP de [[gank]] et de [[skirmish]] : «Rétrobang» fait le [[clear]] en aller-retour, «Rush déphasé» passe certains murs et colle la cible, «Convergence parallèle» donne un [[stun]] de zone pour les [[ganks|gank]] à partir du niveau 3. Sa [[win condition]] : [[gank]] fort aux niveaux 3-6, puis [[pick]] les cibles isolées avec Ceinture-roquette."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Ekko commence au Red et fait tous ses camps. Sa grenade touche les camps groupés à l'aller et au retour.",
        adv: "[[Full clear]] Red → Blue, ou trois camps puis [[gank]] niveau 3 avec Z pour un [[stun]] posé sur la fuite."
      },
      spells: {
        P: {
          deb: ["Toutes les 3 frappes sur la même cible : explosion bonus. En jungle, ça accélère tes camps.", "Taper plusieurs monstres : vise le gros du camp."],
          adv: ["«RéZonance» : sur les grands monstres, chaque 3e coup accélère le [[clear]] ; sur champion, il donne la vitesse pour suivre.", "Disperser tes coups : le [[clear]] ralentit."],
          kw: ["3 frappes : explosion", "Vise le gros monstre"]
        },
        A: {
          deb: ["La grenade va et revient : en jungle, elle touche tout le camp deux fois.", "La lancer loin du camp : place-toi pour le retour."],
          adv: ["«Rétrobang» : outil de [[clear]] et de [[gank]] ([[slow]] de zone sur champion).", "A en [[gank]] depuis trop loin : l'ennemi voit venir la grenade."],
          kw: ["A : aller et retour", "Touche le camp deux fois"]
        },
        Z: {
          deb: ["Sphère à retardement qui étourdit. En jungle, pose-la sur le chemin de fuite de l'ennemi avant d'arriver.", "La lancer sur l'ennemi : il sort avant qu'elle s'active."],
          adv: ["«Convergence parallèle» : posée en avance derrière la cible pour couper sa fuite vers sa tour. Elle te donne un bouclier si tu entres dedans.", "Z dans le camp : il n'est plus prêt pour le [[gank]]."],
          kw: ["Z sur la fuite", "Pose-la avant d'arriver"]
        },
        E: {
          deb: ["Saut puis attaque qui téléporte : tu arrives sur l'ennemi. Certains murs fins peuvent être passés.", "Sauter vers lui trop tôt : il te voit."],
          adv: ["«Rush déphasé» : passe les murs fins, colle la cible après la grenade, ou sert de fuite.", "E d'entrée de [[gank]] : l'ennemi a encore Flash."],
          kw: ["E : saute puis téléporte", "Passe les murs fins"]
        },
        R: {
          deb: ["Tu reviens là où tu étais il y a quelques secondes, soigné. En jungle, sers-t'en pour sortir d'un combat sous la tour.", "Plonger sous la tour sans le garder : tu ne peux plus sortir."],
          adv: ["«Chronofracture» : sortie de [[dive]] et dégâts d'arrivée. Entre par la rivière pour que ton ombre y reste : R te ramène hors de la tour.", "R lancé trop tôt dans le [[gank]] : tu n'as plus de sortie."],
          kw: ["R : sortie de plongée", "Ombre hors de la tour"]
        }
      },
      links: {
        deb: "Sphère <kbd>Z</kbd> derrière l'ennemi, grenade <kbd>A</kbd>, saut <kbd>E</kbd> et attaque : il fuit dans ta sphère et il est étourdi. Ultime <kbd>R</kbd> pour sortir.",
        adv: "[[Gank]] : Z sur la fuite, A, E (blink), retour de A (passif). R pour sortir d'un [[dive]]."
      },
      combos: [
        { n: 'Gank', k: 'Z A E AA', deb: "Sphère sur sa fuite, grenade, saut et attaque.", adv: "Z derrière la cible, A, E, auto : [[stun]] à la fin du délai." },
        { n: 'Plongée', k: 'A E R', deb: "Sous la tour : grenade, saut, puis ultime pour revenir.", adv: "A, E, R : ombre hors de la portée de la tour." },
        { n: 'Camp', k: 'A AA AA', deb: "Grenade sur le camp, puis attaques.", adv: "A aller-retour, autos pour le passif." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Commence au Red et fais tous tes camps."],
          ["Niveaux 3 à 5", "Va aider une ligne où l'ennemi est avancé : sphère, grenade, saut."],
          ["Niveau 6", "Ton ultime te laisse plonger sous la tour."],
          ["Après 14:00", "Surprends les ennemis seuls dans la jungle."]
        ],
        adv: [
          ["0 à 4", "[[Clear]], [[gank]] niveau 3 possible."],
          ["4 à 8", "[[Skirmish]] au crabe et aux Larves."],
          ["8 à 20", "[[Pick]] avec Ceinture-roquette."],
          ["20+", "[[Flank]] la [[backline]]."]
        ]
      },
      pathing: [
        ["Lanes gankables", "Celles où l'ennemi est avancé sans Flash."],
        ["Contre un jungler fort tôt", "Évite son côté jusqu'à ton niveau 6."],
        ["Avant un objectif", "[[Track]] le jungler adverse et prépare la sphère dans l'entrée."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6, et après Ceinture-roquette.",
        weak: "Contre les tanks en fin de partie.",
        list: [["Niveau 3", "Gank avec Z"], ["Niveau 6", "R : plongée"], ["Premier objet", "Dash de plus", 3152], ["Deux objets", "Gros burst", 4645]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il gagne les duels tôt et [[invade]] ton côté avant que ta sphère ne soit utile. [[Track]]-le et [[gank]] la ligne opposée à sa position."],
          ["Elise", "Son cocon te coupe pendant le délai de ta sphère, et elle domine les niveaux 3 à 6. Évite son côté et contre-[[gank]] seulement avec R prêt."],
          ["XinZhao", "Il te projette en l'air et son ultime t'éjecte de ta sphère. Garde E pour sortir de son engage et combats près de tes alliés."],
          ["Rammus", "Il est trop résistant pour ton [[burst]] et sa provocation te colle à lui. Évite le duel et [[gank]] là où il n'est pas."],
          ["Kindred", "Elle [[invade]] et prend ses marques sur tes camps. Joue avec tes lignes et pose une balise à ton entrée de jungle."]
        ],
        easy: [
          ["Karthus", "Il est fragile au contact et lent : sphère sur lui pendant son [[clear]], combo, et il meurt avant son ultime."],
          ["Shyvana", "Elle [[farm]] sans [[gank]] avant 6 : avance tes lignes avec des [[ganks|gank]] niveau 3."],
          ["MasterYi", "Il a besoin de [[farm]] et sa A ne passe pas ton étourdissement : [[gank]] tôt et sphère sur lui quand il veut [[clear]]."],
          ["Fiddlesticks", "Il est fragile et lent sans son ultime : sphère sur lui, grenade, E, il meurt."],
          ["Nidalee", "Elle est fragile au contact : E sur elle quand elle reprend la forme humaine."]
        ]
      },
      synergy: [
        ["Leona", "Son immobilisation dure assez pour que ta sphère s'active sur la cible."],
        ["Nautilus", "Son crochet t'amène la cible au contact : grenade, E, passif avant qu'elle ne bouge."],
        ["Orianna", "Son ultime regroupe les ennemis dans ta sphère : [[stun]] de zone sur plusieurs."],
        ["Lulu", "Sa vitesse te fait arriver plus vite, et sa métamorphose garde l'ennemi dans ta sphère."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur [[burst]], puis R vers ton ombre."],
        ["Contre des tanks", [3135], "Bâton du vide : ta pénétration magique perce leur résistance."],
        ["Pour plus de [[burst]]", [3089], "Coiffe de Rabadon : chaque explosion de passif fait plus mal."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ton saut annule le [[gank]]."]
      ],
      teamfight: "Attends sur le côté, dans le brouillard. Sphère sur leur [[backline]], E sur le carry, puis R pour revenir à ton ombre avec les dégâts d'arrivée.",
      mistakes: {
        deb: [
          ["Sphère sur l'ennemi", "Elle s'active quelques secondes plus tard : pose-la là où il va fuir."],
          ["Plongée sans ultime", "Ton ultime te sort de sous la tour : sans lui, tu meurs avec la cible."],
          ["Oublier les camps entre les aides", "Tu as besoin d'or pour ta Ceinture-roquette : enchaîne camp, aide, camp."]
        ],
        adv: [
          ["E d'entrée de [[gank]]", "L'ennemi garde Flash et sort : entre avec A et Z, garde E pour coller après son Flash."],
          ["Ombre posée sous la tour", "R te ramène sous la tour : entre par la rivière pour que l'ombre reste hors de portée."],
          ["Duel contre un jungler fort tôt", "Tu perds avant 6 : abandonne le camp plutôt que de combattre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont mettre des balises pour te voir arriver.", "Entre par un autre côté, ou attends qu'elles disparaissent."],
          ["Ils vont te poursuivre après ton attaque.", "Ultime pour revenir en arrière et te soigner."]
        ],
        adv: [
          ["Ils [[invade]] ton côté tôt.", "[[Track]] leur jungler et demande à ton mid de bouger avec toi."],
          ["Ils te [[focus]] dès ton entrée.", "Zhonya, puis R vers ton ombre."]
        ]
      },
      compact: {
        deb: {
          early: ["Red d'abord", "Grenade sur le camp", "Aide au niveau 3"],
          mid: ["Plonge avec l'ultime", "Surprends les ennemis seuls"],
          late: ["Sphère sur leur groupe", "Ultime pour sortir"],
          keys: ["Z sur la fuite", "E téléporte", "R : retour en arrière"]
        },
        adv: {
          early: ["Gank niveau 3", "Skirmish au crabe", "Z avant d'arriver"],
          mid: ["Ceinture-roquette en premier", "Pick isolés"],
          late: ["Flank la backline", "Zhonya puis R"],
          keys: ["Ombre hors tour", "E passe les murs", "A aller-retour"]
        }
      }
    }
  }
};
