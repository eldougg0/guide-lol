export default {
  id: 'Corki',
  roles: {
    mid: {
      identity: {
        deb: "Corki est un pilote yordle dans un petit avion. C'est un <b>tireur</b> qui joue au milieu : il tape avec ses attaques, et une bonne partie de ses dégâts passe à travers l'armure. Son ultime <kbd>R</kbd> lance des <b>missiles</b> en boucle, et son <kbd>Z</kbd> le fait voler sur une courte distance.",
        adv: "Tireur hybride de [[poke]] : «Munitions Hextech» convertit une partie de ses autos en dégâts bruts, «Barrage de projectiles» stocke des charges (une grosse toutes les trois) pour un [[poke]] permanent. Le colis, récupéré à la base, renforce sa «Valkyrie» pour un [[engage]] avec [[knock-up|projection]]. Sa [[win condition]] : [[scaling]] sur Trinité puis Lame d'infini, et gagner les [[teamfights|teamfight]] à distance avec R et E."
      },
      spells: {
        P: {
          deb: ["Une partie de tes attaques ignore l'armure de l'ennemi : même les tanks prennent tes dégâts. De temps en temps, un <b>colis</b> t'attend à la base : prends-le pour un vol plus long.", "Oublier le colis en sortant de la base : il rend ton <kbd>Z</kbd> beaucoup plus fort pour aider une autre ligne."],
          adv: ["«Munitions Hextech» : dégâts bruts sur les autos, et colis périodique en fontaine qui transforme Valkyrie en longue course avec [[knock-up]]. Planifie un [[roam]] ou un [[engage]] à chaque colis.", "Ne pas rentrer pour le colis avant un objectif : tu perds ton seul [[engage]]."],
          kw: ["Dégâts qui percent l'armure", "Prends le colis"]
        },
        A: {
          deb: ["Tu lances une bombe dans une zone : elle fait des dégâts et <b>révèle</b> la zone un moment (même un buisson).", "La lancer sur un ennemi qui bouge : elle tombe avec un petit délai."],
          adv: ["«Bombe au phosphore» : zone de dégâts magiques qui révèle. Sert de [[poke]], de [[waveclear]], et à vérifier un buisson avant de passer.", "Gâcher A sur la vague quand l'ennemi s'avance : c'est ton meilleur [[trade]]."],
          kw: ["A : bombe qui révèle", "Vérifie les buissons"]
        },
        Z: {
          deb: ["Tu voles sur une courte distance en laissant une <b>traînée de feu</b>. C'est ta fuite. Avec le colis, le vol est bien plus long et projette les ennemis en l'air.", "L'utiliser pour attaquer sans colis : tu n'as plus de fuite."],
          adv: ["«Valkyrie» : dash avec traînée de feu. Avec le colis, long trajet qui projette et ralentit. Utilise la version normale pour esquiver un [[skillshot]], la version colis pour [[engage]] ou [[roam]].", "Valkyrie normale vers l'avant contre un assassin : il te suit et tu n'as plus d'échappatoire."],
          kw: ["Z : vole et fuis", "Colis : long vol"]
        },
        E: {
          deb: ["Ta mitrailleuse tire devant toi pendant quelques secondes, et l'ennemi perd de l'armure et de la résistance.", "La lancer sur la vague quand l'ennemi arrive : elle sert surtout contre lui."],
          adv: ["«Gatling» : cône de dégâts continus qui réduit armure et RM. Combine-le avec tes autos pour le [[trade]] et les objectifs.", "Rester immobile pendant la Gatling : tu prends son [[skillshot]] de riposte."],
          kw: ["E : mitrailleuse", "Réduit sa défense"]
        },
        R: {
          deb: ["Tu tires un <b>missile</b> qui explose au contact. Tu en as plusieurs en réserve : un toutes les quelques secondes. Le troisième est plus gros.", "Les tirer tous d'un coup sur la vague : garde-les pour toucher l'ennemi."],
          adv: ["«Barrage de projectiles» : charges stockées, un gros missile toutes les trois. Ton outil principal de [[poke]] et d'[[execute]] à distance ; il passe les sbires seulement s'il ne les touche pas.", "Tirer à travers les sbires : le missile explose sur le premier."],
          kw: ["R : missiles en réserve", "Le 3e est plus gros"]
        }
      },
      links: {
        deb: "Ton ultime <kbd>R</kbd> touche l'ennemi de loin. Quand il s'approche, bombe <kbd>A</kbd> et mitrailleuse <kbd>E</kbd>, avec tes attaques. Ton vol <kbd>Z</kbd> te fait fuir, ou s'il y a le colis, il te fait attaquer.",
        adv: "R en [[poke]] continu, A + E + autos en [[trade]] court (E réduit les résistances pour les autos et R). Le colis ouvre une fenêtre d'[[engage]] ou de [[roam]] toutes les quelques minutes."
      },
      combos: [
        { n: 'Échange court', k: 'A E AA R', deb: "Bombe <kbd>A</kbd>, mitrailleuse <kbd>E</kbd>, attaques, puis missile.", adv: "A, E (réduction de résistances), autos, R." },
        { n: 'Colis', k: 'Z E R AA', deb: "Avec le colis : vol <kbd>Z</kbd> sur eux, mitrailleuse, missile.", adv: "Valkyrie colis ([[knock-up]]), E, R, autos." },
        { n: 'Poke', k: 'R R R', deb: "Missiles de loin, sans t'approcher.", adv: "Trois R, dont le gros, sur la cible derrière la vague." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec tes attaques. Bombe sur l'ennemi quand il s'approche."],
          ["Niveaux 4 à 6", "Rentre et récupère le colis quand il est prêt."],
          ["Niveau 6", "Tes missiles touchent l'ennemi de loin."],
          ["Après 14:00", "Reste loin derrière ton équipe et tire tes missiles."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[poke]] A, prudence contre les assassins."],
          ["6 à 14", "R en [[poke]], [[roam]] avec le colis."],
          ["14 à 25", "Colis sur les objectifs, [[siege]] à distance."],
          ["25+", "Reste en [[backline]], E et autos sur le plus proche."]
        ]
      },
      waves: [
        ["Pour farmer", "A et R sur la vague quand l'ennemi recule."],
        ["Avant le colis", "Pousse, rentre à la base, reviens avec le colis."],
        ["Contre un assassin", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Après Trinité et en fin de partie avec R constant.",
        weak: "Niveaux 1 à 5 contre les assassins et les mages longue portée.",
        list: [["Niveau 6", "R : poke continu"], ["Premier objet", "Dégâts et vitesse", 3078], ["Deux objets", "Gros critiques", 3031], ["Trois objets", "Perce les tanks", 3036]]
      },
      matchups: {
        hard: [
          ["Syndra", "Elle a plus de portée et son étourdissement te coupe le vol. Reste derrière tes sbires, garde Z pour esquiver son E."],
          ["Xerath", "Il te [[poke]] de plus loin que ton R. [[Farm]] avec A et rentre prendre le colis pour un [[engage]] avec ton jungler."],
          ["Fizz", "Il esquive tes missiles et saute sur toi. Garde Z pour son ultime, et achète Ange gardien."],
          ["Leblanc", "Son [[burst]] te tue avant ta riposte. Reste près de ta tour et vise-la avec R quand elle revient à sa marque."],
          ["Kassadin", "Il traverse tes missiles et grandit en fin de partie. [[Poke]] avec R tôt pour l'empêcher de [[farm]]."]
        ],
        easy: [
          ["Galio", "Ses résistances magiques ne bloquent pas tes dégâts physiques et bruts : [[poke]] avec autos et R."],
          ["Veigar", "Sa cage est lente : Z hors de la zone avant qu'elle ne se ferme, puis R."],
          ["Lux", "Elle n'a pas de fuite : R quand elle avance, Z pour esquiver son immobilisation."],
          ["Annie", "Sa portée est courte : [[poke]] avec R hors de sa zone."],
          ["TwistedFate", "Sa ligne est faible : prends l'avance au [[farm]] et R sur lui quand il veut repartir."]
        ]
      },
      synergy: [
        ["Sejuani", "Son ultime fige l'ennemi assez longtemps pour que tes trois missiles et ta mitrailleuse le touchent."],
        ["Galio", "Son cri provoque les assassins qui plongent sur toi : tu as le temps de les finir avec E et autos."],
        ["JarvanIV", "Son arène enferme l'ennemi dans le cône de ta mitrailleuse, qui réduit ses résistances pour toute ton équipe."],
        ["Lulu", "Sa métamorphose arrête l'assassin qui saute sur toi, et son bouclier te laisse tirer en restant sur place."]
      ],
      builds: [
        ["Contre des assassins", [3026], "Ange gardien : tu survis à leur [[burst]], puis tu reprends le combat à distance."],
        ["Contre des tanks", [3036], "Salutations de Dominik : complète tes dégâts bruts du passif."],
        ["Contre une équipe AP", [3156], "Gueule de Malmortius : bouclier contre leur [[burst]] magique."],
        ["Pour plus de [[poke]]", [3089], "Coiffe de Rabadon : tes R sont magiques et font beaucoup plus mal."]
      ],
      teamfight: "Reste derrière ton équipe et tire tes missiles R. Quand un ennemi approche, E et autos. Avec le colis, vol Z sur leur [[backline]] seulement si ton équipe suit.",
      mistakes: {
        deb: [
          ["Oublier le colis", "Il apparaît à la base : rentre le prendre avant un Dragon, ton vol devient un vrai engage."],
          ["Vol Z vers l'avant sans colis", "Le vol normal est court : c'est ta seule fuite contre un assassin, garde-le."],
          ["Tous les missiles sur les sbires", "Ils se rechargent lentement : garde au moins deux missiles pour toucher l'ennemi."]
        ],
        adv: [
          ["R à travers la vague", "Le missile explose sur le premier sbire : décale-toi pour avoir une ligne libre vers la cible."],
          ["Colis sans suivi", "Le long vol t'envoie au milieu d'eux : ping et attends que ton équipe soit à portée."],
          ["E en restant immobile", "La Gatling tire pendant que tu marches : bouge pour esquiver leur [[skillshot]] de riposte."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi parce que tu es fragile.", "Garde ton vol Z pour fuir, et reste derrière tes alliés."],
          ["Ils vont se cacher dans les buissons pour te surprendre.", "Lance ta bombe A dans le buisson avant de passer : elle le révèle."]
        ],
        adv: [
          ["Ils jouent des assassins qui attendent ton vol.", "Ange gardien, et Z seulement après leur saut."],
          ["Ils jouent des mages longue portée.", "Garde le colis pour un engage avec ton jungler plutôt que de [[poke]] à perte."]
        ]
      },
      compact: {
        deb: {
          early: ["Tue les sbires", "Bombe sur l'ennemi", "Prends le colis"],
          mid: ["Missiles de loin", "Vol pour fuir"],
          late: ["Derrière ton équipe", "Mitrailleuse sur le proche"],
          keys: ["R : missiles", "Z : fuite", "Colis à la base"]
        },
        adv: {
          early: ["Farm et poke A", "Prudence aux assassins", "Colis puis roam"],
          mid: ["R poke constant", "Trinité en premier"],
          late: ["Reste en backline", "E et autos"],
          keys: ["R hors des sbires", "Colis avant objectif", "Ange contre assassins"]
        }
      }
    }
  }
};
