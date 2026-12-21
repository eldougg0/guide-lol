export default {
  id: 'Maokai',
  roles: {
    jungle: {
      identity: {
        deb: "Maokai est un <b>arbre géant</b> très solide. Il <b>fonce</b> sur un ennemi avec <kbd>Z</kbd> et l'<b>immobilise</b>, le repousse avec <kbd>A</kbd>, et lance des petits arbrisseaux <kbd>E</kbd> qui explosent. Son ultime <kbd>R</kbd> envoie un grand <b>mur de ronces</b> qui immobilise tout ce qu'il touche.",
        adv: "Jungler tank de [[gank]] et d'[[engage]] : «Croissance torturée» est un dash intouchable avec [[root]], «Coup de ronces» repousse, «Sève magique» le soigne souvent en combat. «Emprise de la nature» est un [[engage]] de zone à très longue portée. Sa [[win condition]] : [[gank]] solides avec Z, vision avec E, puis R qui immobilise plusieurs ennemis en [[teamfight]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Fais tous tes camps : tes arbrisseaux et ton <kbd>A</kbd> les tuent bien. Ensuite, va aider une ligne avec <kbd>Z</kbd>.",
        adv: "[[Full clear]] avec E lancés dans les camps (plus forts dans les herbes), puis [[gank]] : Z depuis le brouillard, A pour repousser la cible vers ta ligne."
      },
      spells: {
        P: {
          deb: ["De temps en temps, ton attaque te soigne et fait plus de dégâts. Chaque sort que tu lances ou que tu reçois accélère ce soin.", "L'oublier : en combat, attaque entre tes sorts pour te soigner."],
          adv: ["«Sève magique» : auto qui soigne, recharge réduite par tes sorts et par les sorts ennemis reçus. Ton [[sustain]] en jungle et en combat long.", "Ne jamais attaquer en combat : tu perds tes soins."],
          kw: ["Attaque qui soigne", "Sorts : plus souvent"]
        },
        A: {
          deb: ["Tu frappes le sol devant toi : les ennemis sont <b>repoussés</b> et ralentis. Après ton saut, repousse l'ennemi vers ton équipe.", "Le repousser loin de ton équipe : il s'enfuit."],
          adv: ["«Coup de ronces» : repoussement court + [[slow]]. Après Z, place-toi derrière la cible pour la renvoyer vers ta ligne.", "A de face : tu repousses la cible vers sa tour."],
          kw: ["A : repousse", "Vers ton équipe"]
        },
        Z: {
          deb: ["Tu deviens des racines, personne ne peut te toucher, et tu fonces sur un ennemi : à l'arrivée, il est <b>immobilisé</b>.", "Le lancer de trop loin : il ne part pas, vérifie la portée."],
          adv: ["«Croissance torturée» : dash ciblé intouchable + [[root]]. Ton [[gank]] et ton [[engage]], esquive au passage.", "Z sur une cible que ton équipe ne peut pas suivre : tu restes seul."],
          kw: ["Z : fonce sur l'ennemi", "Puis immobilise"]
        },
        E: {
          deb: ["Tu lances un petit arbrisseau qui surveille une zone et explose sur les ennemis qui approchent. Dans les herbes hautes, il est plus fort. Sers-t'en aussi pour voir.", "Les lancer au hasard : mets-les dans les buissons et sur les chemins."],
          adv: ["«Jet d'arbrisseau» : sentinelle qui explose (dégâts selon PV max, plus forte dans les herbes) et donne de la vision. [[Clear]], vision et zone de contrôle avant un [[objectif]].", "E hors des herbes : moins de dégâts."],
          kw: ["E : arbrisseau", "Fort dans les herbes"]
        },
        R: {
          deb: ["Tu envoies un grand mur de ronces qui avance lentement. Les ennemis touchés sont <b>immobilisés</b>, plus longtemps s'il a voyagé loin.", "Le lancer tout près : l'immobilisation est courte."],
          adv: ["«Emprise de la nature» : mur lent à très longue portée, [[root]] qui s'allonge avec la distance parcourue. Lance-le de loin sur un groupe, ou pour couper une fuite.", "R de près sur une seule cible : faible durée."],
          kw: ["R : mur de ronces", "Plus loin : plus long"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> pour foncer sur l'ennemi, puis <kbd>A</kbd> pour le repousser vers ton équipe. Arbrisseaux <kbd>E</kbd> dans les buissons. Ultime <kbd>R</kbd> de loin sur un groupe.",
        adv: "[[Gank]] : Z → A (de derrière) → autos (soin). [[Teamfight]] : R de loin → Z sur un immobilisé → A."
      },
      combos: [
        { n: 'Gank', k: 'Z A', deb: "Fonce, repousse vers ton équipe.", adv: "Z → A vers ta ligne." },
        { n: 'Engage', k: 'R Z A', deb: "Mur de ronces, fonce, repousse.", adv: "R de loin → Z → A." },
        { n: 'Vision', k: 'E', deb: "Arbrisseau dans un buisson.", adv: "E dans les herbes avant un [[objectif]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tous tes camps avec tes arbrisseaux."],
          ["Niveaux 4 à 6", "Aide une ligne : fonce et repousse."],
          ["Niveau 6", "Mur de ronces : aide au dragon."],
          ["Après 14:00", "Mur de ronces de loin sur leur groupe."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[gank]] Z."],
          ["6 à 14", "[[Objectif]], vision E."],
          ["14 à 25", "R de groupe."],
          ["25+", "[[Engage]] ou [[peel]]."]
        ]
      },
      pathing: [
        ["Ligne poussée vers ton côté", "[[Gank]] : Z, puis A vers ta tour."],
        ["Avant un [[objectif]]", "E dans les herbes autour : vision et dégâts."],
        ["Contre un jungler d'[[invade]]", "Ta solidité te laisse tenir ; appelle ta ligne."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Cœuracier.",
        weak: "Niveaux 1 à 3 en duel contre les junglers forts tôt.",
        list: [["Niveau 6", "Mur de ronces"], ["Premier objet", "Plus de vie", 3084], ["Deux objets", "Très solide", 6665], ["Trois objets", "Renvoie dégâts", 3075]]
      },
      matchups: {
        hard: [
          ["Trundle", "Son ultime vole tes résistances et sa vie : tu fonds contre lui. Ne le duel pas, garde Z et ton mur pour ses alliés."],
          ["Belveth", "Elle te frappe vite en combat long. Ne la duel pas : immobilise-la pour ton équipe."],
          ["MasterYi", "Il esquive ton Z avec son A et ignore tes ralentissements en ultime. Garde ton mur pour après son A."],
          ["Kindred", "Elle reste loin et prend ses marques. Suis ta ligne et gank pour la punir."],
          ["Nidalee", "Elle vole tes camps et te harcèle. Garde E dans tes camps pour la voir."]
        ],
        easy: [
          ["Evelynn", "Ton E la révèle et ton Z l'immobilise : elle ne te tue pas."],
          ["Khazix", "Il veut des cibles seules : tu es solide, et ton Z le bloque."],
          ["Rengar", "Ses sauts finissent dans ton Z."],
          ["Shaco", "Ton E révèle ses boîtes et lui."],
          ["Karthus", "Fragile tôt : gank avant lui."]
        ]
      },
      synergy: [
        ["Orianna", "Ton mur immobilise un groupe : sa boule et son ultime les touchent tous."],
        ["Yasuo", "Ton repoussement compte comme une projection : il enchaîne son ultime."],
        ["MissFortune", "Ton mur garde les ennemis immobiles sous sa pluie de balles."],
        ["Ahri", "Ton Z immobilise la cible : son charme et ses dégâts suivent sans rater."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tu encaisses leurs attaques en plongeant."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : on t'arrête moins avant ton Z."],
        ["Pour tes soins", [3065], "Visage spirituel : ta sève te soigne beaucoup plus."],
        ["Contre une équipe AP", [4401], "Force de la nature : beaucoup de RM contre leurs mages."]
      ],
      teamfight: "Lance le mur de ronces de loin sur leur groupe. Ensuite, Z sur leur carry et A pour le repousser vers ton équipe. Attaque entre tes sorts pour te soigner et rester devant.",
      mistakes: {
        deb: [
          ["Repousser l'ennemi loin de ton équipe", "Place-toi derrière la cible avant A : il part vers tes alliés."],
          ["Mur de ronces tout près", "Il immobilise plus longtemps s'il a parcouru de la distance : lance-le de loin."],
          ["Arbrisseaux au hasard", "Mets-les dans les herbes et sur les chemins : ils voient et font plus mal."]
        ],
        adv: [
          ["Oublier les autos en combat", "Ta sève te soigne : attaque entre chaque sort."],
          ["Z sans suivi", "Tu es seul au milieu : regarde si ton équipe peut suivre."],
          ["Ignorer la vision", "E donne une vision gratuite avant chaque [[objectif]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont surveiller ta jungle.", "Change l'ordre de tes camps et passe par un autre chemin."],
          ["Ils vont s'écarter de ton mur.", "Lance-le pendant qu'ils se battent, ils bougent moins."]
        ],
        adv: [
          ["Ils ont des immunités au [[CC]].", "Attends qu'elles se terminent avant Z et R."],
          ["Ils ont du [[kite]] à distance.", "R de loin pour les fixer, puis Z sur le plus proche."]
        ]
      },
      compact: {
        deb: {
          early: ["Fais tous tes camps", "Arbrisseaux dans les camps", "Gank avec Z"],
          mid: ["Mur au dragon", "Repousse vers ton équipe"],
          late: ["Mur de loin", "Attaque pour te soigner"],
          keys: ["Z : fonce et immobilise", "A : repousse", "R : mur de ronces"]
        },
        adv: {
          early: ["Full clear E", "Gank Z puis A", "Vision des herbes"],
          mid: ["Cœuracier en premier", "Objectifs avec E"],
          late: ["R de groupe", "Peel si besoin"],
          keys: ["R loin : plus long", "Mercure contre CC", "A depuis derrière"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Maokai <b>protège</b> son tireur et <b>attrape</b> les ennemis. Il fonce sur un ennemi avec <kbd>Z</kbd>, le repousse avec <kbd>A</kbd>, et pose des arbrisseaux <kbd>E</kbd> dans les buissons pour voir et piéger. Il se soigne souvent en attaquant.",
        adv: "Support tank de vision et d'[[engage]] : les arbrisseaux de «Jet d'arbrisseau» contrôlent les buissons de la ligne, «Croissance torturée» lance un [[all-in]] dès le niveau 2, «Sève magique» le soigne en ligne. «Emprise de la nature» couvre un [[objectif]] entier. Sa [[win condition]] : gagner les buissons, [[engage]] avec son [[ADC]], puis R de loin en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Ton attaque te soigne de temps en temps, plus souvent quand tu lances des sorts ou en reçois. En ligne, encaisse leur harcèlement puis attaque pour te soigner.", "Ne jamais attaquer : tu perds tes soins."],
          adv: ["«Sève magique» : soin sur auto, recharge réduite par les sorts reçus. Tu encaisses le [[poke]] adverse sans [[back]].", "Rester loin sans auto : tu n'as pas de soin."],
          kw: ["Attaque qui soigne", "Encaisse puis soigne"]
        },
        A: {
          deb: ["Tu repousses les ennemis devant toi. Après ton saut, repousse leur tireur vers le tien.", "Repousser leur tireur loin de toi : il s'échappe."],
          adv: ["«Coup de ronces» : repoussement + [[slow]], aussi pour [[peel]] un plongeur loin de ton [[ADC]].", "A de face : la cible repart vers sa tour."],
          kw: ["A : repousse", "Ou protège ton tireur"]
        },
        Z: {
          deb: ["Tu fonces sur un ennemi sans pouvoir être touché, et tu l'immobilises. Engage quand ton tireur peut attaquer.", "Le lancer quand ton tireur est loin : il ne peut pas suivre."],
          adv: ["«Croissance torturée» : [[engage]] ciblé et [[root]] ; esquive un sort au passage.", "Z sur leur support solide : vise leur tireur."],
          kw: ["Z : fonce et immobilise", "Sur leur tireur"]
        },
        E: {
          deb: ["Tes arbrisseaux dans les buissons de la ligne surveillent et explosent sur les ennemis qui approchent. Ils t'aident à garder les buissons.", "Les oublier : ils donnent de la vision gratuite."],
          adv: ["«Jet d'arbrisseau» : contrôle des buissons de la ligne et [[zoner]] leur tireur du [[farm]].", "E sur la vague : ils explosent sur les sbires."],
          kw: ["E : arbrisseaux", "Dans les buissons"]
        },
        R: {
          deb: ["Ton mur de ronces part loin et immobilise tout ce qu'il touche. Lance-le de loin sur un groupe.", "Le lancer de près : l'immobilisation est courte."],
          adv: ["«Emprise de la nature» : [[engage]] long ou [[disengage]] (coupe la poursuite).", "R de près : la durée d'immobilisation est courte."],
          kw: ["R : mur de ronces", "Lance de loin"]
        }
      },
      links: {
        deb: "Arbrisseaux <kbd>E</kbd> dans les buissons. Quand ton tireur est prêt, <kbd>Z</kbd> sur leur tireur, puis <kbd>A</kbd> pour le repousser vers le tien.",
        adv: "Ligne : E dans les buissons → Z → A. Combat : R de loin → Z → A. [[Peel]] : A sur le plongeur."
      },
      combos: [
        { n: 'Engage', k: 'Z A', deb: "Fonce, repousse vers ton tireur.", adv: "Z → A." },
        { n: 'Buissons', k: 'E', deb: "Arbrisseau dans le buisson.", adv: "E pour [[zoner]]." },
        { n: 'Groupe', k: 'R Z', deb: "Mur de ronces, fonce.", adv: "R → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 2", "Arbrisseaux dans les buissons. Engage au niveau 2."],
          ["Niveaux 3 à 6", "Encaisse leur harcèlement et soigne-toi en attaquant."],
          ["Niveau 6", "Mur de ronces : engage sur deux."],
          ["Après 14:00", "Pose des balises et lance le mur sur leur groupe."]
        ],
        adv: [
          ["0 à 6", "Contrôle des buissons, [[all-in]] niveau 2."],
          ["6 à 14", "[[Roam]] et vision."],
          ["14 à 25", "R sur les [[objectif]]."],
          ["25+", "[[Engage]] ou [[peel]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires : laisse l'or à ton tireur."],
        ["Pour [[zoner]]", "Arbrisseaux sur le chemin de leur tireur."],
        ["Avant un [[roam]]", "Pousse avec ton tireur, puis va au mid."]
      ],
      spikes: {
        strong: "Niveau 2, niveau 6, puis après Médaillon de l'Iron Solari.",
        weak: "Contre les supports qui repoussent.",
        list: [["Niveau 2", "Fonce et repousse"], ["Niveau 6", "Mur de ronces"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Très solide", 6665]]
      },
      matchups: {
        hard: [
          ["Janna", "Sa tornade et son ultime repoussent après ton saut. Engage quand sa tornade est utilisée."],
          ["Morgana", "Son bouclier noir protège de ton Z et de ton mur. Attends qu'il soit utilisé."],
          ["Zyra", "Ses plantes te harcèlent et tes arbrisseaux meurent. Encaisse et engage au niveau 6."],
          ["Xerath", "Il te harcèle de très loin. Reste derrière les sbires et engage au 2 ou au 6."],
          ["Velkoz", "Il te harcèle de loin. Encaisse et soigne-toi, puis engage quand il a lancé."]
        ],
        easy: [
          ["Soraka", "Elle n'a pas de fuite et doit s'approcher pour soigner : Z sur elle."],
          ["Sona", "Fragile et lente : engage au niveau 2 avec Z puis A."],
          ["Yuumi", "Son tireur est seul face à vous : Z sur lui, elle ne l'empêche pas."],
          ["Senna", "Elle n'a pas de fuite : Z sur elle et repousse-la vers ton tireur."],
          ["Lulu", "Elle doit s'approcher pour protéger : arbrisseaux dans ses buissons, puis Z."]
        ]
      },
      synergy: [
        ["Samira", "Ton Z et ton mur remplissent sa jauge et lui ouvrent le combat."],
        ["Jhin", "Ton Z immobilise la cible : sa Z l'immobilise à nouveau juste après."],
        ["MissFortune", "Ton mur de ronces garde les ennemis immobiles sous sa pluie de balles."],
        ["Kaisa", "Tes immobilisations posent ses marques : elle fonce sur la cible avec son ultime."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tu encaisses leurs attaques."],
        ["Pour protéger ton tireur", [3109], "Vœu du chevalier : tu prends une partie de ses dégâts."],
        ["Contre du [[CC]]", [3111], "Sandales de Mercure : on t'arrête moins."],
        ["Pour tes soins", [3065], "Visage spirituel : ta sève te soigne plus."]
      ],
      teamfight: "Pose des arbrisseaux autour de l'objectif. Lance le mur de loin sur leur groupe, fonce sur leur carry avec Z, et repousse-le vers ton équipe. Si on plonge sur ton tireur, A pour repousser.",
      mistakes: {
        deb: [
          ["Tuer les sbires de ton tireur", "C'est son or : ne lance pas E sur la vague."],
          ["Engager quand ton tireur est loin", "Il ne peut pas suivre : attends-le."],
          ["Repousser leur tireur loin de toi", "Place-toi derrière lui avant A."]
        ],
        adv: [
          ["Z sur leur support solide", "Vise leur tireur, plus fragile."],
          ["Mur de près", "Lance-le de loin pour un long [[root]]."],
          ["Oublier les buissons", "Les arbrisseaux te donnent leur contrôle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont vous harceler de loin.", "Encaisse et soigne-toi en attaquant."],
          ["Ils vont plonger sur ton tireur.", "Repousse-les avec A."]
        ],
        adv: [
          ["Ils ont du [[disengage]].", "Engage après leur sort de repoussement, sinon ton Z est gâché."],
          ["Ils ont un bouclier anti-[[CC]].", "Engage sur la cible qui ne l'a pas reçu."]
        ]
      },
      compact: {
        deb: {
          early: ["Arbrisseaux aux buissons", "Engage au niveau 2", "Attaque pour te soigner"],
          mid: ["Mur sur deux", "Balises au dragon"],
          late: ["Mur de loin", "Fonce sur leur carry"],
          keys: ["Z : fonce", "A : repousse", "E : arbrisseaux"]
        },
        adv: {
          early: ["Contrôle des buissons", "All-in niveau 2", "Sustain par Sève"],
          mid: ["Solari en premier", "Roam au mid"],
          late: ["R sur objectifs", "Peel avec A"],
          keys: ["R de loin", "Z esquive un sort", "Mercure contre CC"]
        }
      }
    }
  }
};
