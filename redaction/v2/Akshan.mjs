export default {
  id: 'Akshan',
  roles: {
    mid: {
      identity: {
        deb: "Akshan est un tireur qui joue au milieu. Il tire <b>deux fois</b> à chaque attaque, se balance au bout d'un grappin <kbd>E</kbd> autour des murs, et peut <b>ressusciter</b> un allié en tuant l'ennemi qui l'a tué. Il gagne en se battant souvent dans de petits combats.",
        adv: "Tireur-assassin de [[skirmish]] : «Envolée héroïque» exige un mur pour bouger, «Cavalier seul» le camoufle et marque les Crapules, et «Bien mérité !» est un [[execute]] longue portée. Sa [[win condition]] : [[roam]] avec Z, gagner des 2v2 et ressusciter ses alliés pour retourner un combat perdu. Il est puni par les [[CC]] ponctuels pendant le grappin."
      },
      spells: {
        P: {
          deb: ["Toutes les 3 touches (attaque ou sort), tu fais des dégâts en plus et, si c'est un champion, tu gagnes un <b>bouclier</b>. Ton attaque tire aussi une seconde balle plus faible.", "Bouger trop vite après une attaque : tu annules la deuxième balle. Laisse-la partir quand tu veux des dégâts."],
          adv: ["«Fourberie» : 3 coups = dégâts bonus + bouclier sur champion, et double tir à chaque auto. Annuler le second tir donne de la [[MS]] : utile pour [[kite]] mais coûte des dégâts.", "Annuler le second tir par réflexe en [[trade]] : tu perds une charge du passif et le bouclier arrive trop tard."],
          kw: ["3 coups : bouclier", "Annule le 2e tir pour courir"]
        },
        A: {
          deb: ["Tu lances un boomerang qui touche à l'aller et au retour. À chaque ennemi touché, il va plus loin : il peut traverser la vague et frapper l'ennemi derrière.", "Le lancer sur un seul ennemi hors de portée : il ne va pas assez loin. Passe-le d'abord à travers les sbires."],
          adv: ["«Vengerang» : portée prolongée à chaque cible touchée. Lancé à travers la vague, il atteint l'adversaire et compte deux fois pour le passif (aller + retour).", "Le lancer de trop près : il ne revient pas à travers la cible. Garde la distance moyenne pour les deux impacts."],
          kw: ["Boomerang à travers sbires", "Aller-retour = deux charges"]
        },
        Z: {
          deb: ["Tu deviens <b>invisible</b> et tu cours plus vite vers un ennemi marqué. Une marque apparaît sur l'ennemi qui tue un de tes alliés : si tu le tues, l'allié <b>revient à la vie</b>.", "Rester invisible au milieu de la ligne : l'ennemi devine où tu es. Sers-t'en pour te déplacer vers une autre ligne."],
          adv: ["«Cavalier seul» : camouflage et [[MS]] vers les Crapules (les ennemis qui ont tué un allié). Tuer une Crapule ressuscite l'allié : en [[skirmish]], vise-la en priorité pour un 2v1 instantané.", "Couper le camouflage en attaquant trop tôt : tu perds la [[MS]] avant d'arriver. Reste invisible jusqu'à la portée du A."],
          kw: ["Tue la marque : allié revient", "Camouflage pour roam"]
        },
        E: {
          deb: ["Tu lances un grappin sur un <b>mur</b> et tu tournes autour en tirant sur l'ennemi le plus proche. Appuie à nouveau pour sauter de la corde.", "Le lancer sans mur derrière : il ne s'accroche pas. Regarde toujours où est le mur avant."],
          adv: ["«Envolée héroïque» : grappin sur terrain, tirs automatiques pendant le balancement. En ligne, utilise les murs latéraux pour [[trade]] en mouvement ; en [[roam]], c'est ton engage par-dessus la rivière.", "Percuter un champion te fait tomber : se balancer droit dans un {c:Galio} t'arrête net. Reste sur l'arc extérieur et saute avant le contact."],
          kw: ["Grappin sur un mur", "Saute avant le contact"]
        },
        R: {
          deb: ["Tu te verrouilles sur un ennemi et tu charges des balles. Quand tu relâches, elles partent et font d'autant plus mal que l'ennemi a <b>peu de vie</b>.", "Tirer sur un ennemi plein de vie : il en perd peu. Garde-le pour finir un ennemi blessé."],
          adv: ["«Bien mérité !» : [[execute]] à longue portée sur PV manquants. Les balles touchent la première unité : place-toi hors de la vague pour que le tir atteigne la cible.", "Lancer R derrière un sbire ou un tank : la première unité touchée encaisse tout. Recadre ou attends l'ouverture."],
          kw: ["R sur ennemi blessé", "Ligne libre pour les balles"]
        }
      },
      links: {
        deb: "Ton boomerang <kbd>A</kbd> et tes doubles tirs remplissent vite ton passif (3 touches = bouclier). Le grappin <kbd>E</kbd> tire tout seul pendant le balancement : il remplit aussi le passif. Si un allié meurt, la marque <kbd>Z</kbd> te dit qui tuer pour le ressusciter, et ton ultime <kbd>R</kbd> peut le finir de loin.",
        adv: "Le passif se charge en un A aller-retour + une auto. E garde le [[DPS|burst]] en mouvement et recharge le bouclier, Z te place hors vision avant le grappin, et R [[execute]] la Crapule à distance pour ressusciter ton allié sans entrer."
      },
      combos: [
        { n: 'Échange en ligne', k: 'A AA', deb: "Boomerang <kbd>A</kbd> à travers les sbires, puis une attaque : ton passif se remplit et donne un bouclier.", adv: "A à travers la vague (aller + retour), auto à double tir : trois coups, bouclier et dégâts bonus." },
        { n: 'Entrée par grappin', k: 'Z E AA R', deb: "Invisible <kbd>Z</kbd>, grappin <kbd>E</kbd> sur un mur près de l'ennemi, tes tirs, puis ultime <kbd>R</kbd> s'il fuit.", adv: "Z pour approcher, E sur le mur au [[flank]], autos pendant l'arc, R en [[execute]] quand il sort de portée." },
        { n: 'Résurrection', k: 'Z A R', deb: "Si un allié est mort, cours invisible <kbd>Z</kbd> vers l'ennemi marqué, boomerang <kbd>A</kbd>, puis ultime <kbd>R</kbd>.", adv: "Z vers la Crapule, A pour réduire, R depuis la distance : l'allié revient avant la fin du combat." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte avec tes doubles tirs et fais des échanges avec le boomerang à travers les sbires."],
          ["Niveau 6", "Va aider une autre ligne invisible avec <kbd>Z</kbd>, et finis l'ennemi blessé avec <kbd>R</kbd>."],
          ["Après 14:00", "Accompagne ton jungler dans les petits combats : si un allié meurt, tu peux le ressusciter."],
          ["Fin de partie", "Reste à l'arrière, tire sur l'ennemi le plus proche, et finis les ennemis blessés avec <kbd>R</kbd>."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]] : A à travers la vague et autos à double tir. Prends la [[prio]] pour [[roam]] tôt."],
          ["6 à 14", "[[Roam]] par la rivière avec Z + E. Chaque [[skirmish]] est en ta faveur grâce à la résurrection."],
          ["14 à 25", "[[Split push]] côté sûr avec Poignard de Statikk : tu nettoies vite et le grappin te sort des [[ganks|gank]]."],
          ["25+", "Joue derrière ta [[frontline]], garde R pour la cible qui dépasse et la Crapule après chaque mort alliée."]
        ]
      },
      waves: [
        ["Contre un mage à portée", "Garde la vague au milieu : le A traverse et touche à la fois les sbires et le mage."],
        ["Avant un [[roam]]", "Poignard de Statikk et A : [[crash]] rapide, puis Z."],
        ["Contre un assassin", "[[Freeze]] devant ta tour, avec un mur proche pour le grappin."]
      ],
      spikes: {
        strong: "Niveaux 2 à 9 en [[lane bully]], et après Poignard de Statikk pour le [[waveclear]] et les [[roam]].",
        weak: "En fin de partie contre les tanks, et quand le grappin est en recharge : il n'a plus de fuite.",
        list: [["Niveau 2", "A + double tir"], ["Niveau 6", "R : execute à distance"], ["Premier objet", "Waveclear et roam", 3087], ["Deux objets", "Execute plus rapide", 6676]]
      },
      matchups: {
        hard: [
          ["Galio", "Il te percute en plein grappin et résiste aux dégâts magiques du passif. Ne lance pas E quand son E est prêt."],
          ["Lissandra", "Elle te gèle en l'air pendant le balancement. Garde E pour fuir."],
          ["Malzahar", "Son ultime ciblé t'arrête en plein combat. Brise son bouclier avant d'engager."],
          ["Annie", "Son étourdissement chargé t'arrête instantanément. Compte ses sorts."],
          ["Veigar", "Sa cage bloque ton grappin. Joue loin de lui quand elle est prête."]
        ],
        easy: [
          ["Yasuo", "Son mur bloque tes balles, mais pas tes doubles tirs au corps à corps. Joue le [[trade]] court."],
          ["Zed", "Il veut te [[burst]] : ton passif te donne un bouclier et le grappin t'éloigne."],
          ["Katarina", "Tu la [[poke]] à travers la vague et tu finis sa fuite avec R."],
          ["Viktor", "Il est lent : le grappin le contourne."],
          ["Xerath", "Il est immobile : Z puis E pour fondre sur lui."]
        ]
      },
      synergy: [
        ["Thresh", "Sa lanterne te sauve si tu te jettes trop loin."],
        ["Nautilus", "Son crochet immobilise : ton R touche à coup sûr."],
        ["Elise", "Son cocon fige la cible pour ton grappin."],
        ["Nocturne", "Il éteint la carte : ton Z devient encore plus efficace."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes doubles tirs percent l'armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Pour kiter", [3046], "Danseur fantôme : vitesse et bouclier pour tes [[kites|kite]]."],
        ["Pour finir les fuyards", [6676], "Percepteur : ton R exécute plus tôt."]
      ],
      teamfight: "Reste derrière ta [[frontline]] et tire sur la cible la plus proche. Garde E pour fuir un plongeur et R pour la cible qui fuit. Si un allié meurt, tue la Crapule en priorité pour le ressusciter.",
      mistakes: {
        deb: [
          ["Grappin sans mur", "Regarde toujours où est le mur avant de lancer <kbd>E</kbd>."],
          ["Ultime sur ennemi plein de vie", "Ton <kbd>R</kbd> fait plus mal sur un ennemi blessé."],
          ["Oublier la marque", "Quand un allié meurt, tue l'ennemi marqué pour le ressusciter."]
        ],
        adv: [
          ["Second tir annulé par réflexe", "Laisse le double tir partir en [[trade]] : c'est une charge de passif."],
          ["E dans un champion", "Percuter un champion te fait tomber : reste sur l'arc extérieur."],
          ["R derrière un sbire", "La première unité touchée encaisse tout. Recadre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser pendant ton grappin.", "Garde le grappin pour fuir quand ils ont leur contrôle."],
          ["Ils vont se cacher derrière leurs sbires pour bloquer ton ultime.", "Change d'angle avant de tirer."]
        ],
        adv: [
          ["Ils [[track]] tes [[roam]] et punissent ta ligne.", "Pousse avant de partir et garde des balises dans la rivière."],
          ["Ils plongent sur toi en [[teamfight]].", "Danseur fantôme ou Ange gardien, et grappin vers l'arrière."]
        ]
      },
      compact: {
        deb: {
          early: ["Boomerang à travers sbires", "3 touches : bouclier", "Grappin sur un mur"],
          mid: ["Invisible pour aider", "R sur ennemi blessé"],
          late: ["Reste derrière l'équipe", "Tue la marque : allié revient"],
          keys: ["Mur avant grappin", "R sur blessé", "Marque = résurrection"]
        },
        adv: {
          early: ["A aller-retour + auto", "Lane bully, prio", "Freeze contre assassin"],
          mid: ["Roam Z + E", "Statikk pour waveclear"],
          late: ["Peel ta frontline", "Crapule en priorité"],
          keys: ["Arc extérieur du grappin", "R ligne libre", "Ange gardien contre burst"]
        }
      }
    }
  }
};
