export default {
  id: 'Draven',
  roles: {
    adc: {
      identity: {
        deb: "Draven est un tireur fanfaron qui lance des <b>haches</b>. Avec <kbd>A</kbd>, ta hache rebondit en l'air : si tu la <b>rattrapes</b> en marchant sur le cercle au sol, ta prochaine attaque est encore renforcée. Il fait d'énormes dégâts tôt, et gagne de l'or bonus quand il tue.",
        adv: "Tireur de [[snowball]] : «Hache tournoyante» (deux haches max) renforce les autos tant que tu les rattrapes, «Pulsion sanguinaire» se réinitialise à chaque rattrapage. «League of Draven» cumule l'Adoration (haches rattrapées, sbires) et la convertit en or bonus au kill. Sa [[win condition]] : gagner la [[lane]] tôt par des [[trade]] à deux haches, encaisser l'Adoration, et transformer l'avance en [[shutdown]] imposant."
      },
      spells: {
        P: {
          deb: ["Tu gagnes des points quand tu rattrapes tes haches et tues des sbires. Quand tu tues un champion, ces points deviennent de l'<b>or bonus</b>. Si tu meurs, tu en perds la moitié.", "Mourir avec beaucoup de points : tu perds une grosse partie de ton or bonus."],
          adv: ["«League of Draven» : Adoration cumulée, encaissée au kill ; la moitié perdue à la mort. Joue la [[lane]] pour accumuler, et sois prudent quand ta prime est grosse : tu vaux beaucoup en [[shutdown]].", "Jouer agressif avec une grosse prime sans vision : ta mort donne ton or à l'adversaire."],
          kw: ["Rattrape : points", "Tue : or bonus"]
        },
        A: {
          deb: ["Ta prochaine attaque lance une hache plus forte. Elle rebondit en l'air et un <b>cercle</b> apparaît au sol : marche dedans pour la rattraper. Tu peux en avoir deux.", "Courir après une hache sous la tour ennemie : laisse-la tomber si le cercle est dangereux."],
          adv: ["«Hache tournoyante» : auto renforcée qui rebondit, rattrapage dans le cercle ; deux haches en rotation pour des [[trade]] constants. Oriente le rebond en marchant : la hache retombe dans ta direction de déplacement.", "Avancer vers l'ennemi pour rattraper : il te [[focus]] pendant que tu cours."],
          kw: ["A : hache renforcée", "Marche dans le cercle"]
        },
        Z: {
          deb: ["Tu cours plus vite et tu tapes plus vite. Rattraper une hache <b>recharge</b> ce sort tout de suite.", "L'utiliser seulement pour fuir : rattrape une hache et relance-le pour taper encore plus."],
          adv: ["«Pulsion sanguinaire» : [[MS]] (décroissante) + AS, réinitialisé par chaque hache rattrapée. Il te permet de rattraper des haches mal tombées et de coller une cible.", "Oublier de le relancer après un rattrapage : tu perds la moitié de ton AS."],
          kw: ["Z : plus vite", "Rattrape : Z revient"]
        },
        E: {
          deb: ["Tu lances tes haches en ligne : les ennemis touchés sont <b>repoussés sur le côté</b> et ralentis. Utilise-le pour fuir ou empêcher un ennemi de partir.", "Le lancer quand l'ennemi est déjà loin : il le rate facilement."],
          adv: ["«Division» : [[skillshot]] qui repousse sur les côtés et ralentit. Il interrompt les dashes et les canalisations, et protège contre l'[[engage]] du support adverse.", "E en [[poke]] : tu n'as plus de défense quand leur support engage."],
          kw: ["E repousse et ralentit", "Garde-le contre engage"]
        },
        R: {
          deb: ["Tu lances deux énormes haches qui traversent toute la carte. Elles reviennent vers toi après avoir touché un ennemi. Sers-t'en pour finir un ennemi qui fuit.", "La lancer sur un ennemi plein de vie : les dégâts baissent à chaque ennemi touché."],
          adv: ["«Volée mortelle» : [[skillshot]] global, dégâts réduits par cible, retour vers toi (deuxième coup possible). Réactive pour la faire revenir plus tôt et toucher deux fois.", "R sans compter le retour : tu peux finir la cible au deuxième passage."],
          kw: ["R : haches sur toute la carte", "Finis qui fuit"]
        }
      },
      links: {
        deb: "Lance <kbd>A</kbd> et rattrape la hache : elle reste renforcée. Chaque rattrapage relance <kbd>Z</kbd>. Ton <kbd>E</kbd> repousse un ennemi qui vient sur toi. Ton ultime <kbd>R</kbd> finit les fuyards.",
        adv: "Deux haches en rotation (A) + Z réinitialisé à chaque rattrapage = AS et [[MS]] constants. E coupe l'[[engage]], R exécute à distance en deux passages."
      },
      combos: [
        { n: 'Deux haches', k: 'A AA A AA', deb: "<kbd>A</kbd>, attaque, rattrape, <kbd>A</kbd> encore : deux haches en l'air.", adv: "A deux fois pour avoir deux haches en rotation." },
        { n: 'Course', k: 'Z AA Z', deb: "<kbd>Z</kbd>, attaque, rattrape la hache, <kbd>Z</kbd> encore.", adv: "Z, rattrapage, Z : AS et vitesse en continu." },
        { n: 'Finir', k: 'E R R', deb: "Repousse avec <kbd>E</kbd>, puis ultime <kbd>R</kbd>.", adv: "E pour ralentir, R, réactivation pour le retour." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tape le tireur ennemi avec tes haches dès qu'il vient tuer un sbire. Rattrape-les."],
          ["Niveaux 4 à 6", "Ne meurs pas : tes points se transforment en or quand tu tues."],
          ["Niveau 6", "Ton ultime finit l'ennemi qui fuit, de loin."],
          ["Après 14:00", "Reste derrière ton équipe, haches sur le plus proche."]
        ],
        adv: [
          ["0 à 3", "[[Trade]] à deux haches sur chaque [[last hit]] adverse."],
          ["3 à 6", "[[Lane bully]] : prends les [[plaques]] et la prime."],
          ["6 à 14", "R pour finir, [[snowball]] sur les objectifs."],
          ["14+", "Haches sur la [[frontline]], prudence avec ta prime."]
        ]
      },
      waves: [
        ["Avec avantage", "Pousse et tape la tour : tu as la vague et les [[plaques]]."],
        ["Contre un engage", "Laisse la vague revenir et rattrape tes haches derrière tes sbires."],
        ["Avant un [[back]]", "Pousse avec deux haches et rentre."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6, et après Soif-de-sang.",
        weak: "Quand il perd ses haches ou se fait [[kite]].",
        list: [["Niveau 1", "Dégâts énormes"], ["Premier objet", "Soins et bouclier", 3072], ["Deux objets", "Gros critiques", 3031], ["Trois objets", "Perce les tanks", 3036]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Elle te tape de plus loin et pose ses pièges dans tes cercles de haches. Ne rattrape jamais une hache tombée près d'un piège, et force le combat avec ton support quand son E est en recharge."],
          ["Ashe", "Ses autos et son Z te ralentissent : tu rates tes cercles. Garde une seule hache en l'air tant que son Z est prêt, puis deux haches quand elle l'a lancé."],
          ["Varus", "Son A chargé te [[poke]] de loin avant tes [[trade]]. Avance seulement quand il vient de le lancer, et E sur son immobilisation."],
          ["Jhin", "Son immobilisation te bloque dans un cercle et ses pièges y sont posés. Oriente tes haches loin de ses pièges et engage quand il recharge."],
          ["Sivir", "Son bouclier de sort annule ton E et elle nettoie les vagues vite. Prends les [[plaques]] tôt avant qu'elle ne scale."]
        ],
        easy: [
          ["Jinx", "Sa mitrailleuse est faible au niveau 1 à 3 : deux haches et tu gagnes chaque [[trade]], prends les [[plaques]]."],
          ["Aphelios", "Il change d'arme et n'a pas de fuite : deux haches + E au moment où il engage, il meurt tôt."],
          ["KogMaw", "Fragile, lent et sans fuite avant son Z : force des [[trade]] à deux haches à chaque sbire."],
          ["Vayne", "Sa portée est courte : elle doit s'approcher et tes haches la punissent ; E sur sa roulade d'engage."],
          ["Twitch", "Il doit venir près de toi pour cumuler son poison : E quand il sort de son invisibilité."]
        ]
      },
      synergy: [
        ["Leona", "Son immobilisation dure assez pour que tes deux haches tombent sans que tu bouges."],
        ["Nautilus", "Son crochet ramène l'ennemi dans ta portée : [[trade]] à deux haches gratuit."],
        ["Thresh", "Son crochet engage, et sa lanterne te sauve quand ta prime est grosse."],
        ["Lulu", "Sa vitesse t'aide à rattraper tes haches, son bouclier te garde en vie pendant que tu tapes."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes haches percent l'armure de leurs gros PV."],
        ["Contre des assassins", [3026], "Ange gardien : ta prime est grosse, ils te visent en premier."],
        ["Contre des soins", [3033], "Rappel mortel : l'anti-soin passe dans chaque hache."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] te fait rater tes haches."]
      ],
      teamfight: "Reste derrière ton équipe, deux haches en rotation sur le plus proche. Oriente les rebonds vers l'arrière. E sur les plongeurs, R pour finir ceux qui fuient.",
      mistakes: {
        deb: [
          ["Courir après une hache sous leur tour", "La tour te tue pour une hache : laisse-la tomber et relance <kbd>A</kbd>."],
          ["Mourir avec beaucoup de points", "Tu perds la moitié de ton or bonus, et l'adversaire en profite."],
          ["Oublier de relancer Z", "Chaque hache rattrapée le recharge : relance-le pour garder la vitesse."]
        ],
        adv: [
          ["Avancer pour rattraper", "Oriente le rebond en marchant vers l'arrière : la hache retombe dans ta direction."],
          ["E en [[poke]]", "Leur support engage juste après : garde E pour l'interrompre."],
          ["R sans le retour", "Réactive R pour le faire revenir plus tôt : un second passage finit la cible."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont viser tes cercles de haches.", "Laisse tomber la hache si un sort arrive dessus."],
          ["Ils vont te poursuivre quand tu es fragile.", "<kbd>E</kbd> pour les repousser, puis recule."]
        ],
        adv: [
          ["Ils te [[kite]] avec des [[ralentissements|slow]].", "Relance Z à chaque rattrapage pour coller, et E pour les ralentir à ton tour."],
          ["Ils te [[focus]] pour ta prime.", "Ange gardien, et joue derrière ta [[frontline]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Tape à chaque sbire", "Rattrape tes haches", "Ne meurs pas"],
          mid: ["Ultime pour finir", "Pousse et tape la tour"],
          late: ["Derrière ton équipe", "E contre plongeurs"],
          keys: ["A : hache renforcée", "Marche dans le cercle", "Z revient au rattrapage"]
        },
        adv: {
          early: ["Trade à deux haches", "Lane bully", "Prends les plaques"],
          mid: ["R pour finir", "Snowball sur objectifs"],
          late: ["Prudence avec la prime", "E contre engage"],
          keys: ["Oriente le rebond", "R deux passages", "Soif-de-sang en premier"]
        }
      }
    }
  }
};
