export default {
  id: 'Gnar',
  roles: {
    top: {
      identity: {
        deb: "Gnar est un petit yordle préhistorique qui se transforme en <b>géant</b> quand il se met en colère. Une jauge de <b>rage</b> se remplit quand il combat. <b>Petit</b>, il tape de loin et saute partout. <b>Grand (Méga Gnar)</b>, il est solide et immobilise les ennemis. Son ultime <kbd>R</kbd>, seulement en grand, <b>projette</b> les ennemis contre un mur.",
        adv: "Top à deux formes rythmées par «Rage génique» : Mini Gnar [[kite]] à distance (boomerang, cumul d'«Agitation/Beigne» en dégâts % PV), Méga Gnar est un tank-[[Bruiser|bruiser]] avec [[CC]] de zone. La transformation est automatique à rage pleine (sur le sort suivant). «GNAR !» repousse dans une direction et [[stun]] contre un mur. Sa [[win condition]] : gérer la rage pour être Méga au moment des [[teamfight]], et R le groupe contre un mur."
      },
      spells: {
        P: {
          deb: ["Ta jauge de rage monte quand tu tapes et que tu prends des dégâts. Pleine, tu deviens <b>Méga Gnar</b> au prochain sort (ou tout seul après quelques secondes). Méga, tu es plus solide mais plus lent.", "Te transformer au mauvais moment : si la rage est presque pleine, ne lance pas de combat juste avant qu'elle déborde."],
          adv: ["«Rage génique» : rage par combat, transformation forcée au prochain sort à rage pleine (ou au bout de quelques secondes), retour automatique ensuite. Anticipe le Méga pour qu'il tombe pendant l'[[engage]].", "Entrer en Méga sans combat : tu perds ta fenêtre de [[CC]] et tu redeviens petit pendant le combat."],
          kw: ["Rage pleine : Méga Gnar", "Prévois le Méga"]
        },
        A: {
          deb: ["<b>Petit</b> : tu lances un boomerang qui ralentit et revient vers toi ; rattrape-le pour qu'il se recharge vite. <b>Méga</b> : tu lances un rocher qui ralentit ; ramasse-le pour le relancer.", "Ne pas rattraper le boomerang : marche vers lui quand il revient."],
          adv: ["«Jet de boomerang/Jet de rocher» : [[slow]] en [[skillshot]] ; le rattrapage réduit fortement la recharge. Petit, c'est ton [[poke]] et ton [[waveclear]] ; Méga, c'est ton ouverture.", "A dans la vague petit : le boomerang s'arrête sur le premier sbire à l'aller."],
          kw: ["A : boomerang qui revient", "Rattrape-le au retour"]
        },
        Z: {
          deb: ["<b>Petit</b> : toutes les 3 frappes sur le même ennemi, gros dégâts bonus et tu cours plus vite. <b>Méga</b> : tu frappes le sol devant toi et tu <b>étourdis</b>.", "Petit, changer de cible : les 3 frappes doivent toucher le même ennemi."],
          adv: ["«Agitation/Beigne» : Mini = 3 cumuls (autos/sorts) → dégâts % PV max + [[MS]] ; Méga = [[stun]] en zone devant toi. Le [[stun]] Méga enchaîne après R.", "Méga Z sans être face à la cible : la zone est devant toi."],
          kw: ["Petit : 3 frappes", "Méga : étourdit"]
        },
        E: {
          deb: ["<b>Petit</b> : tu sautes, et si tu atterris sur quelqu'un (allié, ennemi, sbire) tu <b>rebondis</b> plus loin. <b>Méga</b> : tu sautes et tu écrases le sol en ralentissant.", "Sauter sur un ennemi pour fuir : tu rebondis vers l'avant, pas toujours là où tu veux."],
          adv: ["«Rebond/Aplatissement» : Mini = saut + rebond sur toute unité (fuite ou [[kite]]) ; Méga = saut avec dégâts et [[slow]] à l'atterrissage. Petit, rebondir sur un sbire te sort d'un [[gank]].", "E Méga pour fuir : tu es lent et l'atterrissage reste à portée."],
          kw: ["Petit : saute et rebondit", "Méga : écrase le sol"]
        },
        R: {
          deb: ["<b>Seulement en Méga Gnar</b> : tu <b>projettes</b> les ennemis autour de toi dans une direction. S'ils tapent un <b>mur</b>, ils sont étourdis plus longtemps.", "Le lancer loin d'un mur : vise vers un mur pour l'étourdissement."],
          adv: ["«GNAR !» : repoussement en zone dans la direction choisie, [[stun]] long contre un mur, [[slow]] sinon. Entre en Méga avec E, puis R vers le mur le plus proche.", "R sans mur : simple [[slow]], l'ennemi récupère vite."],
          kw: ["R : projette vers un mur", "Seulement en Méga"]
        }
      },
      links: {
        deb: "<b>Petit</b> : boomerang <kbd>A</kbd>, attaques, et tu restes loin. Quand la rage est pleine, tu deviens <b>grand</b> : saut <kbd>E</kbd> sur eux, ultime <kbd>R</kbd> vers un mur, étourdissement <kbd>Z</kbd>.",
        adv: "Mini : A → autos (Agitation) en [[kite]], rage qui monte. Méga : E (saut) → R vers un mur → Z ([[stun]]) → A (rocher). La gestion de rage décide de l'issue du combat."
      },
      combos: [
        { n: 'Petit : échange', k: 'A AA AA', deb: "Boomerang <kbd>A</kbd>, deux attaques : la 3e frappe fait gros.", adv: "A, deux autos : 3 cumuls d'Agitation." },
        { n: 'Méga : engage', k: 'E R Z', deb: "Méga : saut <kbd>E</kbd>, ultime <kbd>R</kbd> vers un mur, puis <kbd>Z</kbd>.", adv: "E Méga sur le groupe, R vers le mur, Z [[stun]]." },
        { n: 'Fuite', k: 'E E', deb: "Petit : saute sur un sbire pour rebondir plus loin.", adv: "E Mini sur une unité pour le rebond hors de portée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Petit : tape l'ennemi de loin, boomerang, et recule."],
          ["Niveaux 4 à 6", "Ne te transforme pas sans raison : garde la rage pour un combat."],
          ["Niveau 6", "En Méga, ultime vers un mur : énorme combat."],
          ["Après 14:00", "Arrive en Méga au début des combats d'équipe."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et [[kite]] Mini, rage gérée."],
          ["6 à 14", "Méga + R sur les [[ganks|gank]] alliés."],
          ["14 à 25", "Arrive aux objectifs avec rage presque pleine."],
          ["25+", "R sur le groupe vers un mur."]
        ]
      },
      waves: [
        ["Pour farmer", "Boomerang sur la vague, rattrape-le."],
        ["Pour échanger", "Petit, tape quand il vient tuer un sbire."],
        ["Avant un combat", "Monte ta rage sur la vague."]
      ],
      spikes: {
        strong: "En Méga avec R, et en [[teamfight]] près des murs.",
        weak: "Juste après la transformation (Mini sans rage) et contre les plongeurs.",
        list: [["Niveau 6", "R : contre les murs"], ["Premier objet", "Dégâts et vitesse", 3078], ["Deux objets", "Bouclier, tient", 3053], ["Trois objets", "Perce l'armure", 3071]]
      },
      matchups: {
        hard: [
          ["Irelia", "Elle colle au Mini avec ses dashes sur les sbires. Garde E Mini pour rebondir loin et deviens Méga avant son engage."],
          ["Renekton", "Il plonge sur toi petit et gagne les échanges courts. Recule après chaque boomerang et engage en Méga."],
          ["Riven", "Ses dashes passent ton boomerang. Garde E pour fuir et réponds en Méga."],
          ["Jax", "Il saute sur toi petit et esquive tes attaques. Méga pour le combat, et ne prends pas l'échange Mini."],
          ["Camille", "Son grappin t'attrape quand tu es petit. Joue loin des murs, et R vers un mur quand tu es Méga."]
        ],
        easy: [
          ["Garen", "Il doit venir au contact : [[kite]] Mini avec le boomerang, il ne t'attrape pas."],
          ["Nasus", "Il est lent : [[poke]] Mini pour l'empêcher de [[farm]] sa A."],
          ["Malphite", "Il est lent tôt : [[poke]] Mini à chaque sbire."],
          ["Darius", "Il doit t'attraper : boomerang et E Mini pour rester hors de son E."],
          ["Sion", "Lent et prévisible : [[poke]] et esquive sa charge en rebondissant."]
        ]
      },
      synergy: [
        ["Orianna", "Son ultime regroupe : ton R pousse tout le groupe contre un mur."],
        ["Yasuo", "Ton R projette : il lance son ultime sur les ennemis repoussés."],
        ["Amumu", "Son étourdissement de zone puis ton R : enchaînement de [[CC]]."],
        ["Sejuani", "Son ultime fige : tu arrives en Méga pour le R."]
      ],
      builds: [
        ["Contre une équipe AD", [3143], "Présage de Randuin : tes PV en Méga, et les critiques réduits."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] avant ton R annule l'engage."],
        ["Contre des tanks", [3071], "Couperet noir : réduit leur armure."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : ton Gage de Sterak et tes soins tiennent mieux."]
      ],
      teamfight: "Arrive au combat avec la rage presque pleine. Deviens Méga au début : E sur leur groupe, R vers un mur, Z pour le [[stun]].",
      mistakes: {
        deb: [
          ["Te transformer avant le combat", "Tu redeviens petit pendant le combat : garde la rage."],
          ["Ultime loin d'un mur", "Vise vers un mur pour l'étourdissement."],
          ["Ne pas rattraper le boomerang", "Il se recharge beaucoup plus vite si tu le rattrapes."]
        ],
        adv: [
          ["Combat en Mini contre un plongeur", "Tu n'as ni [[CC]] ni PV : recule et attends le Méga."],
          ["E Méga pour fuir", "Tu es lent : garde E Mini pour la fuite."],
          ["Z Méga dos à la cible", "La zone est devant toi : tourne-toi d'abord."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont attendre que tu redeviennes petit.", "Ne te transforme pas sans combat."],
          ["Ils vont rester loin des murs.", "Pousse-les vers un mur avec ton ultime."]
        ],
        adv: [
          ["Ils plongent sur le Mini.", "E Mini sur une unité pour rebondir hors de portée."],
          ["Ils ont beaucoup de [[CC]].", "Mercure, et R depuis leur côté."]
        ]
      },
      compact: {
        deb: {
          early: ["Petit : tape de loin", "Rattrape le boomerang", "Recule après"],
          mid: ["Méga : ultime vers un mur", "Garde la rage"],
          late: ["Méga au début du combat", "Ultime sur leur groupe"],
          keys: ["Rage pleine : Méga", "R vers un mur", "Petit : 3 frappes"]
        },
        adv: {
          early: ["Kite Mini", "Gère la rage", "Poke au boomerang"],
          mid: ["Méga sur ganks", "Trinité en premier"],
          late: ["Rage avant objectif", "R vers un mur"],
          keys: ["E Méga puis R", "E Mini pour fuir", "Randuin contre AD"]
        }
      }
    }
  }
};
