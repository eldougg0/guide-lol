export default {
  id: 'Ivern',
  roles: {
    jungle: {
      identity: {
        deb: "Ivern est un jungler <b>pacifique</b> : il ne frappe pas les monstres. Il fait pousser un <b>bosquet</b> sur un camp, attend quelques secondes, puis <b>libère</b> le camp pour gagner l'or et l'expérience. En combat, il <b>protège</b> ses alliés et <b>immobilise</b> les ennemis avec sa racine <kbd>A</kbd>.",
        adv: "[[Enchanteur]] de jungle : «Ami de la forêt» remplace le [[clear]] par des bosquets qui mûrissent, ce qui libère du temps pour [[gank]], poser des [[ward]] et suivre les lignes. Sa force est le [[peel]] et l'[[engage]] à distance : «Enracinement» [[root]] et permet aux alliés de foncer sur la cible. Sa [[win condition]] : rendre ses carrys plus forts (bouclier, herbes hautes, Marguerite) et contrôler la vision, pas gagner des combats seul."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut'],
        deb: "Plante un bosquet sur chaque camp en passant, puis reviens les libérer quand ils sont prêts. Tu fais toute ta jungle presque sans prendre de dégâts, puis tu aides une ligne.",
        adv: "[[Full clear]] avec bosquets plantés en avance : pose le suivant pendant que le précédent mûrit. Aucun PV perdu, donc [[gank]] ou [[invade]] léger dès la fin du clear, sans [[back]]."
      },
      spells: {
        P: {
          deb: ["Tu ne peux pas taper les monstres et ils ne te tapent pas. Clique sur un camp pour planter un bosquet ; quand il a fini de pousser, clique à nouveau pour gagner le camp.", "Attendre devant chaque bosquet : plante le suivant pendant que le premier pousse."],
          adv: ["«Ami de la forêt» : bosquets à mûrissement, sans dégâts reçus. Ton [[tempo]] vient du temps libre entre deux bosquets : vision, [[gank]] ou aide à un [[objectif]].", "Laisser les bosquets mûrs sans les libérer : l'ennemi peut les voler en tuant le camp."],
          kw: ["Plante puis libère", "Aucun dégât subi"]
        },
        A: {
          deb: ["Tu lances une racine en ligne : l'ennemi touché est <b>immobilisé</b>. Tes alliés (et toi) peuvent ensuite foncer sur lui en cliquant dessus.", "La lancer à travers des sbires : elle s'arrête sur le premier."],
          adv: ["«Enracinement» : [[skillshot]] [[root]], puis dash allié ou personnel vers la cible. Idéal pour lancer un [[gank]] de loin ou faire revenir ton [[ADC]] sur une cible.", "Foncer toi-même sur la cible au milieu de leur équipe : tu es fragile."],
          kw: ["A : racine", "Alliés foncent dessus"]
        },
        Z: {
          deb: ["Tu crées des <b>herbes hautes</b>. Dans les herbes, tes attaques et celles de tes alliés proches font plus de dégâts. Pratique aussi pour te cacher.", "L'oublier : pose-la sous ton ADC pendant un combat."],
          adv: ["«Main verte» : buisson temporaire, dégâts magiques bonus sur les attaques alliées dedans. Crée de la vision refusée pour un [[gank]] et protège ta [[backline]].", "Poser le buisson côté ennemi : il cache leurs déplacements."],
          kw: ["Z : herbes hautes", "Alliés tapent plus fort"]
        },
        E: {
          deb: ["Tu donnes un <b>bouclier</b> à un allié. Après un instant, il explose : il ralentit et blesse les ennemis autour. Mets-le sur l'allié qui est au contact.", "Le mettre sur un allié loin des ennemis : l'explosion ne touche personne."],
          adv: ["«Graine à retardement» : [[shield]] puis explosion qui [[slow]] ; la recharge se réinitialise si rien n'est touché. Sur ton plongeur, il aide l'[[engage]] ; sur ton [[ADC]], il repousse les assassins.", "Le garder sans l'utiliser : sa recharge est courte."],
          kw: ["E : bouclier allié", "Explose et ralentit"]
        },
        R: {
          deb: ["Tu invoques <b>Marguerite</b>, une grande amie qui se bat avec toi. Relance pour lui dire où aller. Au troisième coup sur la même cible, elle projette les ennemis en l'air.", "La laisser attaquer n'importe qui : envoie-la sur l'ennemi le plus proche de ton équipe."],
          adv: ["«Marguerite !» : invocation qui encaisse et [[knock-up]] au 3e coup consécutif. Elle sert de [[frontline]], de prise de tour en [[siege]] ou de [[peel]] devant ton [[ADC]].", "L'envoyer seule dans leur équipe : elle meurt sans rien faire."],
          kw: ["R : Marguerite", "3e coup : projette"]
        }
      },
      links: {
        deb: "Racine <kbd>A</kbd> sur l'ennemi, tes alliés foncent dessus. Bouclier <kbd>E</kbd> sur l'allié au contact. Herbes <kbd>Z</kbd> sous ton équipe. Ultime <kbd>R</kbd> : Marguerite pour se battre.",
        adv: "A ([[root]]) → dash allié → E sur le plongeur → Z pour les dégâts bonus. En [[teamfight]], R devant la [[backline]] alliée, E sur l'[[ADC]]."
      },
      combos: [
        { n: 'Gank', k: 'A E Z', deb: "Racine sur l'ennemi, bouclier sur ton allié, herbes autour.", adv: "A depuis le brouillard, E sur l'allié de la ligne, Z pour les dégâts." },
        { n: 'Protection', k: 'E Z R', deb: "Bouclier sur ton tireur, herbes, Marguerite devant lui.", adv: "E sur l'[[ADC]], Z dessous, R en [[peel]]." },
        { n: 'Engage', k: 'R A E', deb: "Marguerite, racine, bouclier sur celui qui fonce.", adv: "R en avant, A, E sur le plongeur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Plante et libère tes camps. Tu ne perds aucun PV : enchaîne avec un gank."],
          ["Niveaux 4 à 6", "Gank avec la racine. Pose des balises dans la jungle ennemie."],
          ["Niveau 6", "Marguerite : prends le dragon avec ta botlane."],
          ["Après 14:00", "Reste près de ton tireur : bouclier, herbes, racine sur ceux qui plongent."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]] sans perte, [[gank]] et vision."],
          ["6 à 14", "[[Objectif]] avec Marguerite, [[track]] du jungler."],
          ["14 à 25", "[[Peel]] et vision autour des [[objectif]]."],
          ["25+", "Protège l'[[hypercarry]], [[engage]] à la racine."]
        ]
      },
      pathing: [
        ["Contre un jungler qui envahit", "Tu ne gagnes pas en duel : ping tes lignes et reste près d'elles avant ton clear."],
        ["Ligne avec du [[CC]]", "Gank là : ta racine + leur [[CC]] fait un kill."],
        ["Après le clear", "Pose une [[ward]] dans leur jungle : ton temps libre sert à la vision."]
      ],
      spikes: {
        strong: "Niveau 6 et après Régénérateur de pierre de lune.",
        weak: "Duels en jungle et [[invade]] précoces.",
        list: [["Niveau 6", "Marguerite"], ["Premier objet", "Soins et boucliers", 6617], ["Deux objets", "Soin de zone", 3107], ["Trois objets", "Vitesse d'attaque alliée", 3504]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il envahit tôt et tu ne peux pas te battre seul. Pose une balise à ton entrée de jungle et appelle ta ligne pour l'aide, sinon cède le camp."],
          ["Kindred", "Ses marques l'incitent à venir dans ta jungle. Libère tes camps à côté de tes lignes et garde la racine pour sa fuite."],
          ["Shaco", "Ses boîtes et son invisibilité te piègent pendant que tu attends un bosquet. Pose une balise de contrôle dans les camps où tu attends."],
          ["Graves", "Il te tue en quelques tirs en duel. Ne te montre pas seul : reste groupé avec une ligne."],
          ["Nidalee", "Elle vole tes camps et te harcèle de loin. Plante tes bosquets côté rivière en dernier, et suis tes lignes pour la punir à deux."]
        ],
        easy: [
          ["Amumu", "Lent à nettoyer et ne vient pas t'envahir : libère tes camps tranquillement et gank avant lui."],
          ["Sejuani", "Elle a besoin de ses camps : tu finis avant elle et gank la ligne qu'elle ne couvre pas."],
          ["Maokai", "Il est lent tôt : profite de ton clear sans perte pour aller sur les lignes en premier."],
          ["Zac", "Son saut se voit de loin : racine pendant qu'il atterrit, et bouclier sur son allié ciblé."],
          ["Rammus", "Il roule vers toi en ligne droite : racine dès qu'il arrive."]
        ]
      },
      synergy: [
        ["Jinx", "Elle a besoin de protection et de temps : bouclier, herbes et Marguerite devant elle."],
        ["Yasuo", "Ta racine fixe la cible ; il fonce dessus et ton bouclier le couvre."],
        ["Leona", "Elle engage ; ta racine et Marguerite gardent les ennemis sur place."],
        ["KogMaw", "Il ne bouge presque pas en combat : ta protection le garde en vie."]
      ],
      builds: [
        ["Contre du [[poke]] constant", [3107], "Rédemption : tu soignes toute ton équipe à distance avant le combat."],
        ["Avec un tireur qui tape vite", [3504], "Encensoir ardent : ton bouclier donne de la vitesse d'attaque à ton tireur."],
        ["Contre beaucoup de [[CC]]", [3222], "Bénédiction de Mikael : tu libères ton carry d'un [[stun]]."],
        ["Avec beaucoup de dégâts à suivre", [4005], "Mandat impérial : ta racine marque la cible pour les dégâts de ton équipe."]
      ],
      teamfight: "Reste derrière, avec ton tireur. Marguerite <kbd>R</kbd> devant lui, bouclier <kbd>E</kbd> sur l'allié attaqué, herbes <kbd>Z</kbd> dessous, et racine <kbd>A</kbd> sur l'assassin qui arrive.",
      mistakes: {
        deb: [
          ["Attendre devant un bosquet", "Plante le suivant pendant qu'il pousse : tu gagnes du temps."],
          ["Te battre seul", "Tu n'as presque pas de dégâts : reste avec tes alliés."],
          ["Racine à travers des sbires", "Elle s'arrête sur le premier sbire : contourne la vague."]
        ],
        adv: [
          ["Oublier la vision", "Ton temps libre doit servir à poser des [[ward]] chez eux."],
          ["Marguerite envoyée seule", "Elle meurt sans [[knock-up]] : garde-la près de ton équipe."],
          ["Bouclier sur un allié isolé", "L'explosion ne touche personne : vise celui qui est au contact."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont venir dans ta jungle.", "Pose une balise et reste près de tes lignes."],
          ["Ils vont plonger sur ton tireur.", "Racine et bouclier sur lui, pas sur toi."]
        ],
        adv: [
          ["Ils ont un jungler d'[[invade]].", "[[Track]] et libère tes camps côté lignes."],
          ["Ils ont des assassins.", "Garde A et Marguerite pour le [[peel]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Plante puis libère", "Aucun PV perdu", "Gank après le clear"],
          mid: ["Racine puis alliés foncent", "Marguerite au dragon"],
          late: ["Reste près du tireur", "Bouclier sur l'allié attaqué"],
          keys: ["A : racine", "E : bouclier allié", "R : Marguerite"]
        },
        adv: {
          early: ["Bosquets plantés en avance", "Gank sans back", "Vision chez eux"],
          mid: ["Marguerite sur objectifs", "Track leur jungler"],
          late: ["Peel l'hypercarry", "Engage à la racine"],
          keys: ["Z pour les dégâts", "E sur le plongeur", "Mikael contre CC"]
        }
      }
    }
  }
};
