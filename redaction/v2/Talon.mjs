export default {
  id: 'Talon',
  roles: {
    jungle: {
      identity: {
        deb: "Talon est un <b>assassin qui saute par-dessus les murs</b> <kbd>E</kbd>. Il arrive par des chemins inattendus, lance ses lames qui reviennent <kbd>Z</kbd>, saute sur sa cible pour la poignarder <kbd>A</kbd>, puis devient <b>invisible</b> avec son ultime <kbd>R</kbd>. Trois sorts sur un ennemi, puis une attaque : il <b>saigne</b> fort.",
        adv: "[[Assassin]] de [[tempo]] : «Voie de l'assassin» franchit tout mur (chaque mur a son propre délai). «Saignée fatale» : 3 marques de sorts puis auto = saignement. «Diplomatie noxienne» saute et reset sur kill. «Ratissage» [[slow]] au retour. «Assaut ténébreux» donne invisibilité + lames aller-retour. Sa [[win condition]] : [[gank]] par des angles imprévus et [[snowball]] sur le milieu et le bas."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:mid', 'wolf', 'blue', 'gromp', 'scut', 'gank:bot'],
        deb: "Fais trois camps, puis saute par-dessus un mur pour surprendre le milieu. Termine tes camps et va aider le bas.",
        adv: "3 camps → [[gank]] mid par le mur → reste du [[clear]] → [[crabe]] → [[gank]] bot. Évite les duels longs."
      },
      spells: {
        P: {
          deb: ["Tes sorts posent des marques sur un ennemi. À trois marques, ton attaque suivante le fait saigner très fort.", "Attaquer avant la troisième marque : place tes trois sorts, puis l'attaque."],
          adv: ["«Saignée fatale» : 3 cumuls de sorts + auto = saignement massif. Ton [[burst]] principal.", "Auto au mauvais moment : attends les 3 cumuls."],
          kw: ["Trois sorts, puis attaque", "Saignement massif"]
        },
        A: {
          deb: ["Tu sautes sur la cible et tu la poignardes. Au contact, c'est un coup critique. Si tu tues, la recharge revient en partie et tu te soignes.", "Sauter sur un ennemi au milieu des siens : attends qu'il soit isolé."],
          adv: ["«Diplomatie noxienne» : saut ciblé, crit au contact, reset partiel sur kill. Engage court.", "A d'ouverture loin : rapproche-toi pour le crit."],
          kw: ["A : saut et poignard", "Sur une cible isolée"]
        },
        Z: {
          deb: ["Tu lances des lames en éventail qui reviennent. Au retour, elles ralentissent. Vise pour qu'elles touchent à l'aller et au retour.", "Lancer et partir avant le retour : reste derrière la cible pour le retour."],
          adv: ["«Ratissage» : aller-retour, [[slow]] au retour. [[Clear]] et ouverture du combo.", "Z à bout portant : de plus loin, le retour touche mieux."],
          kw: ["Z : lames aller-retour", "Le retour ralentit"]
        },
        E: {
          deb: ["Tu sautes par-dessus n'importe quel mur. Chaque mur a son propre temps de recharge, donc tu peux sauter plusieurs murs d'affilée.", "Gank en ligne droite par la rivière : saute par-dessus un mur pour arriver de côté."],
          adv: ["«Voie de l'assassin» : franchit tout terrain, délai par mur. Ton [[gank]] et ta fuite.", "Fuir par le même mur deux fois : il a un délai, prends-en un autre."],
          kw: ["E : saute les murs", "Arrive de côté"]
        }
        ,
        R: {
          deb: ["Tu lances des lames autour de toi et deviens invisible en courant plus vite. Les lames reviennent quand tu réapparais.", "Le lancer en début de combat : garde-le pour finir ou fuir."],
          adv: ["«Assaut ténébreux» : invisibilité + [[MS]], lames aller-retour. Finit le combo ou repositionne.", "R sans plan de sortie : prévois un mur pour E ensuite."],
          kw: ["R : invisibilité et lames", "Finir ou fuir"]
        }
      },
      links: {
        deb: "Saute par-dessus un mur <kbd>E</kbd>. <kbd>Z</kbd> sur l'ennemi, puis <kbd>A</kbd> pour le poignarder. <kbd>R</kbd> puis attaque pour le saignement.",
        adv: "Z → A → R → auto (3 cumuls) → saignement. E pour l'entrée et la sortie."
      },
      combos: [
        { n: 'Gank', k: 'E Z A', deb: "Mur, lames, poignard.", adv: "E → Z → A → auto." },
        { n: 'Assassinat', k: 'Z A R AA', deb: "Lames, poignard, invisible, coup.", adv: "Z → A → R → auto = saignement." },
        { n: 'Fuite', k: 'R E', deb: "Invisible, mur.", adv: "R → E par un mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Trois camps, puis le milieu par un mur."],
          ["Niveaux 4 à 6", "Aide le bas après le crabe."],
          ["Niveau 6", "Invisibilité pour finir les ennemis."],
          ["Après 14:00", "Attends un ennemi isolé sur le côté."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 3 par les murs."],
          ["6 à 14", "[[Snowball]] mid et bot, [[drake]]."],
          ["14 à 25", "[[Pick]] et [[flank]] invisible."],
          ["25+", "[[Pick]] avant les objectifs."]
        ]
      },
      pathing: [
        ["Si le milieu est poussé", "Saute le mur et surprends-le."],
        ["Avant un dragon", "Attends dans le brouillard, sors par un mur."],
        ["Si tu es en retard", "Farm et attends les erreurs."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6 et premier objet.",
        weak: "Après 25 minutes contre des équipes groupées.",
        list: [["Niveau 6", "Invisibilité"], ["Premier objet", "Vitesse pour ganker", 3142], ["Deux objets", "Burst", 6692], ["Trois objets", "Survie en plongée", 3814]]
      },
      matchups: {
        hard: [
          ["Rammus", "Son armure renvoie tes coups. Évite le duel, ganke les lignes."],
          ["Sejuani", "Elle encaisse ton burst. Vise ses alliés, pas elle."],
          ["XinZhao", "Il te bat en duel. Joue avec tes lignes."],
          ["Warwick", "Il te sent quand tu es blessé. Rentre à la base."],
          ["Udyr", "Il te bat en duel. Évite son côté de la jungle."]
        ],
        easy: [
          ["Karthus", "Il est fragile : saut et poignard dans sa jungle."],
          ["Kindred", "Elle est fragile : saute sur elle par un mur."],
          ["Shyvana", "Elle clear lentement tôt : vole un camp et ganke."],
          ["Fiddlesticks", "Il est fragile : burst quand il clear."],
          ["Ivern", "Il ne se bat pas : envahis-le."]
        ]
      },
      synergy: [
        ["Ahri", "Son charme tient la cible : ton combo complet."],
        ["Galio", "Il te suit dans le gank."],
        ["Leona", "Son étourdissement : saignement garanti."],
        ["Pantheon", "Il étourdit : lames et poignard."]
      ],
      builds: [
        ["Pour les gank", [3142], "Lame spectre de Youmuu : vitesse invisible."],
        ["Pour le burst", [6692], "Éclipse : dégâts et bouclier sur le combo."],
        ["Contre des tanks", [6694], "Rancune de Serylda : pénétration et ralentissement."],
        ["Contre du burst magique", [3156, 3111], "Gueule de Malmortius et Sandales."]
      ],
      teamfight: "N'ouvre pas le combat. Contourne par un mur, attends que leurs contrôles partent, puis saute sur leur carry avec tout ton combo. Invisibilité pour sortir.",
      mistakes: {
        deb: [
          ["Gank par la rivière", "Ils te voient venir : saute un mur."],
          ["Attaque avant trois marques", "Pas de saignement : place tes trois sorts."],
          ["Combo au milieu de leur équipe", "Tu meurs : attends un isolé."]
        ],
        adv: [
          ["Même mur deux fois", "Il est en recharge : prends-en un autre."],
          ["R en ouverture", "Plus de sortie : garde-le."],
          ["Duel contre un tank", "Tu perds : vise ses alliés."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester groupés.", "Attends un ennemi isolé sur le côté avant de sauter."],
          ["Ils vont poser des balises.", "Ils voient tes chemins : passe par d'autres murs."]
        ],
        adv: [
          ["Ils ont du [[CC]] ponctuel.", "Sandales et attente de leurs sorts."],
          ["Ils ont des tanks.", "Serylda et [[pick]] sur leurs carrys."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps puis mid", "Saute par un mur", "Trois sorts puis coup"],
          mid: ["Aide le bas", "Invisibilité pour finir"],
          late: ["Attends un isolé", "N'ouvre pas le combat"],
          keys: ["E : saute les murs", "A : saut et poignard", "R : invisibilité et lames"]
        },
        adv: {
          early: ["Gank niveau 3", "Angles par les murs", "Évite les duels"],
          mid: ["Snowball mid et bot", "Youmuu en premier"],
          late: ["Flank invisible", "Pick avant objectif"],
          keys: ["Délai par mur", "Saignement à 3", "R garde la sortie"]
        }
      }
    }
  }
};
