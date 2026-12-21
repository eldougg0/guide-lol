export default {
  id: 'Aphelios',
  roles: {
    adc: {
      identity: {
        deb: "Aphelios est un tireur qui utilise <b>5 armes</b>. Il en porte deux à la fois et passe de l'une à l'autre avec <kbd>Z</kbd>. Chaque arme a ses balles : quand une arme est vide, la suivante arrive. C'est un champion <b>difficile</b>, mais très fort quand tu connais tes armes.",
        adv: "[[Hypercarry]] à rotation d'armes : «Le Tueur et l'Oracle» impose un ordre (Calibrum, Severum, Gravitum, Infernum, Crescendum) et «Veille au clair de lune» applique l'effet de l'arme principale en zone. Sa [[win condition]] : arriver en [[teamfight]] avec la bonne paire (Infernum pour le [[waveclear]] et la zone, Crescendum pour le [[DPS|burst]] proche) et lancer R sur le groupe. Aucune mobilité : il dépend du [[peel]]."
      },
      spells: {
        P: {
          deb: ["Tu as 5 armes. Le chiffre sous chaque arme, ce sont les balles. Quand une arme est vide, elle part en bas de la liste et la suivante arrive. Au lieu de compétences classiques, tu améliores tes statistiques avec les niveaux.", "Ne pas regarder les balles : ton arme change en plein combat et tu perds la bonne. Jette un œil au compteur avant d'engager."],
          adv: ["«Le Tueur et l'Oracle» : deux armes actives, une file de trois. Planifie : vider volontairement une arme sur la vague pour avoir la bonne paire avant un objectif.", "Combattre avec une arme à 3 balles : elle tombe au milieu du [[all-in]]. Recharge sur les sbires avant."],
          kw: ["Regarde les balles", "Prépare la paire avant l'objectif"]
        },
        A: {
          deb: ["Le sort <kbd>A</kbd> change selon ton arme principale : tir lointain (fusil), course qui tire (pistolet-faux), immobilisation (canon), tirs en éventail (lance-flammes), ou tourelle (chakram).", "Utiliser le <kbd>A</kbd> du canon sans cible ralentie : il n'immobilise que les ennemis déjà touchés par le canon."],
          adv: ["«Compétences d'arme» : Calibrum pour [[poke]] longue portée, Severum pour [[kite]] et [[sustain]], Gravitum pour [[root]] les cibles ralenties, Infernum pour le [[waveclear]], Crescendum pour la tourelle de [[burst]].", "Lancer l'actif de Gravitum avant d'avoir ralenti la cible avec ses autos : aucun [[root]]."],
          kw: ["A dépend de l'arme", "Gravitum : ralentis avant"]
        },
        Z: {
          deb: ["<kbd>Z</kbd> échange ton arme principale et ta seconde. Change pour avoir le bon sort au bon moment.", "Changer sans raison : tu perds la bonne arme au mauvais moment."],
          adv: ["«Phase» : échange instantané. Tisse l'actif de l'arme secondaire en plein combat : Calibrum A, puis Z et autos Severum pour la course.", "Oublier que la seconde arme ne perd pas de munitions : garde l'arme pleine en seconde avant un combat."],
          kw: ["Z échange les armes", "Seconde arme garde les balles"]
        },
        E: {
          deb: ["<kbd>E</kbd> n'est pas un sort : il montre la <b>prochaine arme</b> qui arrivera quand une arme sera vide.", "L'ignorer : regarde-le pour savoir quelle arme arrive."],
          adv: ["«Système de file d'armes» : indique la prochaine arme. Lis-le avant de vider une arme : tu choisis quelle arme est remplacée.", "Vider l'arme principale quand la suivante ne fait pas la paire voulue : vide plutôt l'autre."],
          kw: ["E : arme suivante", "Choisis quelle arme vider"]
        },
        R: {
          deb: ["Tu lances un rayon de lune qui explose sur le premier champion touché. L'effet dépend de ton arme principale. Vise un groupe : tu touches plusieurs ennemis.", "Le lancer sur un ennemi seul : tu gâches l'effet de zone."],
          adv: ["«Veille au clair de lune» : explosion de zone qui marque toutes les cibles avec l'effet de l'arme principale. Infernum = dégâts de zone, Severum = soin, Gravitum = [[root]], Calibrum = marques à distance.", "R avec la mauvaise arme : choisis ton arme principale avant de lancer R."],
          kw: ["R sur le groupe", "Choisis l'arme avant R"]
        }
      },
      links: {
        deb: "Chaque arme change ton sort <kbd>A</kbd> et ton ultime <kbd>R</kbd>. Change d'arme avec <kbd>Z</kbd>, regarde <kbd>E</kbd> pour savoir laquelle arrive, et garde la meilleure paire pour les combats.",
        adv: "La valeur se joue sur la paire : Infernum + Crescendum pour le [[teamfight]], Calibrum + Gravitum pour le [[poke]] et le [[pick]]. R applique l'arme principale à toutes les cibles : prépare-la avec Z juste avant."
      },
      combos: [
        { n: 'Poke au fusil', k: 'A AA', deb: "Avec le fusil, <kbd>A</kbd> sur l'ennemi, puis une attaque de très loin.", adv: "Calibrum A puis auto à longue portée sur la marque." },
        { n: 'Immobilisation au canon', k: 'AA A', deb: "Avec le canon, attaque pour ralentir, puis <kbd>A</kbd> pour immobiliser.", adv: "Auto Gravitum ([[slow]]), puis A : [[root]]." },
        { n: 'Ultime de zone', k: 'Z R AA', deb: "<kbd>Z</kbd> pour la bonne arme, <kbd>R</kbd> sur le groupe, puis attaque.", adv: "Z pour Infernum principal, R sur le groupe, autos sur les marques." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte derrière ton support. Utilise le fusil pour taper de loin."],
          ["Niveau 6", "Ton ultime touche plusieurs ennemis : garde-le pour les combats."],
          ["Après 14:00", "Reste derrière ton équipe et prépare la bonne paire avant chaque Dragon."],
          ["Fin de partie", "Ultime sur le groupe, puis tape le plus proche."]
        ],
        adv: [
          ["0 à 6", "Calibrum + Severum : [[poke]] et [[sustain]]. [[Farm]] en priorité."],
          ["6 à 14", "Prépare Infernum avant les objectifs."],
          ["14 à 25", "Trois objets : [[teamfight]] autour des Dragons."],
          ["25+", "R sur le groupe avec Infernum ou Crescendum."]
        ]
      },
      waves: [
        ["Pour préparer une arme", "Vide l'arme non voulue sur la vague."],
        ["Avant un objectif", "Infernum pour [[waveclear]] puis rotation."],
        ["Contre une lane agressive", "[[Freeze]] près de ta tour avec Severum pour le [[sustain]]."]
      ],
      spikes: {
        strong: "Après deux objets et avec la bonne paire : il fait le plus de dégâts de la partie.",
        weak: "Niveaux 1 à 6 contre les lanes agressives, et sans [[peel]].",
        list: [["Premier objet", "Vitesse et critiques", 3032], ["Deux objets", "Spike de dégâts", 3031], ["Trois objets", "Zone avec Runaan", 3085], ["Niveau 6", "R de zone"]]
      },
      matchups: {
        hard: [
          ["Draven", "Il gagne tous les échanges tôt. [[Farm]] sous ta tour avec Severum."],
          ["Lucian", "Ses dashes l'éloignent de ton canon. Garde Gravitum pour son retour."],
          ["Samira", "Elle plonge sur toi. Garde Gravitum pour l'immobiliser."],
          ["Kalista", "Elle te harcèle tôt. Joue prudemment jusqu'à deux objets."],
          ["Caitlyn", "Sa portée te punit. [[Farm]] avec Calibrum."]
        ],
        easy: [
          ["Jinx", "Sans dash, elle ne sort pas de Gravitum : ralentis-la avec le canon, immobilise, et ton support finit."],
          ["KogMaw", "Immobile : la marque de Calibrum le touche à très longue portée avant qu'il n'active sa rafale."],
          ["Senna", "Fragile et lente : avec Crescendum, la tourelle de A la tue si elle s'approche pour récupérer ses âmes."],
          ["Sivir", "Son bouclier ne bloque qu'un sort : tes autos ne sont pas concernées. Fais-lui gâcher le bouclier sur un A de Calibrum, puis [[all-in]]."],
          ["Ashe", "Sans mobilité : Calibrum la [[poke]] hors de sa portée, et Gravitum répond à son R."]
        ]
      },
      synergy: [
        ["Thresh", "Sa lanterne te sauve : tu n'as aucune mobilité."],
        ["Lulu", "Son ultime te protège pendant tes rotations."],
        ["Braum", "Son bouclier bloque les tirs vers toi."],
        ["Leona", "Elle engage : ton R suit sur le groupe."]
      ],
      builds: [
        ["Contre des tanks", [3033], "Rappel mortel : pénétration d'armure et anti-soin, appliqués aussi par les tirs en éventail d'Infernum sur toute la [[frontline]]."],
        ["Contre des assassins", [3026], "Ange gardien : tu n'as ni dash ni bouclier, la seconde vie te laisse finir la rotation d'armes."],
        ["Pour le [[teamfight]]", [3085], "Ouragan de Runaan : les flèches secondaires portent l'effet de ton arme (marques de Calibrum, ralentissement de Gravitum) sur plusieurs cibles."],
        ["Pour les dégâts", [3031], "Lame d'infini : Crescendum et Infernum profitent le plus des critiques, c'est ton pic de [[teamfight]]."]
      ],
      teamfight: "Reste derrière ton équipe. Prépare Infernum ou Crescendum, R sur le groupe, puis tape le plus proche. Garde Gravitum pour immobiliser le plongeur.",
      mistakes: {
        deb: [
          ["Ne pas regarder les balles", "Regarde le compteur avant le combat."],
          ["Ultime sur un seul ennemi", "Vise le groupe."],
          ["Avancer sans protection", "Reste derrière ton support."]
        ],
        adv: [
          ["Gravitum sans [[slow]]", "Ralentis avec les autos avant."],
          ["Mauvaise paire avant objectif", "Prépare-la sur la vague."],
          ["R sans choisir l'arme", "Z avant R."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Garde le canon pour les immobiliser."],
          ["Ils vont attendre que tu changes d'arme.", "Prépare la paire avant le combat."]
        ],
        adv: [
          ["Ils [[dive]] tôt sous ta tour.", "Garde Severum en main pour le soin et [[freeze]] la vague près de ta tour."],
          ["Ils te [[focus]] en [[teamfight]] car tu n'as pas de fuite.", "Garde Gravitum en seconde arme pour immobiliser le premier plongeur, et joue derrière ton [[peel]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Fusil pour taper loin", "Regarde les balles", "Derrière ton support"],
          mid: ["Prépare la bonne arme", "Ultime sur le groupe"],
          late: ["Reste derrière l'équipe", "Canon contre plongeur"],
          keys: ["Z change d'arme", "E : arme suivante", "R sur plusieurs"]
        },
        adv: {
          early: ["Calibrum + Severum", "Farm en priorité", "Freeze si agressés"],
          mid: ["Infernum avant objectif", "Vide l'arme non voulue"],
          late: ["R Infernum sur groupe", "Gravitum pour peel"],
          keys: ["Paire avant combat", "Ralentis avant Gravitum", "Z avant R"]
        }
      }
    }
  }
};
