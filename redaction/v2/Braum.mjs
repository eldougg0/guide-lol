export default {
  id: 'Braum',
  roles: {
    support: {
      identity: {
        deb: "Braum est un gros moustachu au cœur tendre qui porte une porte en guise de bouclier. Il protège son tireur : il <b>saute sur un allié</b> <kbd>Z</kbd> pour le rejoindre, et lève son bouclier <kbd>E</kbd> qui <b>bloque les tirs</b>. Quand toi et tes alliés tapez 4 fois le même ennemi, il est <b>étourdi</b>.",
        adv: "Support de [[peel]] : «Incassable» intercepte tous les projectiles d'une direction, «Bouclier humain» le place devant un allié, et «Coups étourdissants» transforme les autos alliées en [[stun]] à 4 cumuls. Sa [[win condition]] : rendre l'ADC adverse inutile en [[trade]] (A + autos de ton ADC = [[stun]]) et bloquer le [[burst]] ennemi en [[teamfight]]. «Fissure glaciale» ajoute un [[knock-up]] en ligne."
      },
      spells: {
        P: {
          deb: ["Tes attaques posent des marques sur l'ennemi. Ensuite, les attaques de ton tireur en ajoutent aussi. À <b>4 marques</b>, l'ennemi est étourdi.", "Laisser ton tireur taper seul sans poser la première marque : seules tes attaques ou ton <kbd>A</kbd> démarrent les marques."],
          adv: ["«Coups étourdissants» : tu poses le premier cumul (auto ou A), puis ton ADC complète. Un ADC à AS rapide ({c:Jinx}, {c:Twitch}) atteint le [[stun]] en une demi-seconde.", "Démarrer le passif quand ton ADC est en recharge ou au [[back]] : le [[stun]] ne vient pas et tu prends le [[trade]] seul."],
          kw: ["4 marques : étourdi", "Tu poses la 1re marque"]
        },
        A: {
          deb: ["Tu lances des éclats de glace qui ralentissent le premier ennemi touché et posent une marque.", "Le lancer à travers les sbires : il s'arrête sur un sbire."],
          adv: ["«Morsure de l'hiver» : [[slow]] et un cumul de passif à distance. A sur l'ADC qui [[last hit]], ton ADC tape : deux à trois autos et c'est le [[stun]].", "A sans ADC à portée : cumul perdu et mana gâchée."],
          kw: ["A : ralentit et marque", "Ton ADC finit les marques"]
        },
        Z: {
          deb: ["Tu sautes sur un allié (ou un sbire allié) : vous gagnez tous les deux de la protection. Utilise-le pour rejoindre un allié attaqué.", "Sauter vers un allié qui fuit vers l'avant : tu te retrouves au milieu des ennemis."],
          adv: ["«Bouclier humain» : dash vers un allié + armure et RM. Saute sur un sbire allié pour te rapprocher de l'ADC ennemi, ou sur ton carry pour te placer entre lui et le danger.", "L'utiliser pour [[engage]] sans suivi : tu n'as plus de moyen de revenir protéger ton ADC."],
          kw: ["Z sur un allié", "Saute devant ton tireur"]
        },
        E: {
          deb: ["Tu lèves ton bouclier dans une direction : il <b>arrête tous les tirs</b> qui arrivent de ce côté. Place-toi entre ton tireur et l'ennemi.", "Le lever trop tôt : il dure quelques secondes. Lève-le quand les sorts arrivent."],
          adv: ["«Incassable» : intercepte tous les projectiles de la direction, bloque la première auto et réduit les suivantes. Bloque les ultimes à projectile ({c:Jinx}, {c:Caitlyn}, {c:Ezreal}) et les grappins.", "Le lever sans être entre la menace et ton carry : il protège le vide."],
          kw: ["E entre l'ennemi et lui", "Bloque les projectiles"]
        },
        R: {
          deb: ["Tu frappes le sol : une fissure part devant toi et <b>projette en l'air</b> les ennemis sur la ligne, puis les ralentit.", "La lancer sur un seul ennemi loin de ton équipe : personne ne profite de la projection."],
          adv: ["«Fissure glaciale» : [[knock-up]] en ligne (plus long sur la première cible) puis zone de [[slow]]. Lance-la dans l'axe où l'ennemi plonge pour arrêter le [[dive]], ou sur un groupe aligné.", "R pour engager seul : sa vraie valeur est la [[peel]] et le contre-engage."],
          kw: ["R en ligne sur le groupe", "R contre leur plongeon"]
        }
      },
      links: {
        deb: "Tu poses la première marque avec <kbd>A</kbd> ou une attaque, ton tireur fait le reste : l'ennemi est étourdi. Ton saut <kbd>Z</kbd> te place devant ton tireur, et ton bouclier <kbd>E</kbd> arrête les tirs. Ton ultime <kbd>R</kbd> arrête ceux qui plongent.",
        adv: "A ouvre le passif, l'ADC le complète : [[stun]] sans [[skillshot]] lourd. Z repositionne devant la menace, E bloque les projectiles, R coupe le [[dive]]. Braum transforme les dégâts de son ADC en [[CC]]."
      },
      combos: [
        { n: 'Échange avec ton tireur', k: 'A AA', deb: "<kbd>A</kbd> sur le tireur ennemi, une attaque, et ton tireur tape aussi : étourdi.", adv: "A + auto (2 cumuls), deux autos de ton ADC : [[stun]]." },
        { n: 'Saut et blocage', k: 'Z E', deb: "Saute sur ton tireur <kbd>Z</kbd>, puis lève ton bouclier <kbd>E</kbd> vers l'ennemi.", adv: "Z sur l'ADC menacé, E face au [[burst]] : il ne prend rien." },
        { n: 'Contre-plongée', k: 'R A', deb: "Ultime <kbd>R</kbd> sur ceux qui sautent sur ton tireur, puis <kbd>A</kbd>.", adv: "R dans l'axe du [[dive]], A sur le plongeur projeté." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Reste à côté de ton tireur. <kbd>A</kbd> sur le tireur ennemi, et ton tireur fait le reste."],
          ["Niveaux 4 à 6", "Bouclier <kbd>E</kbd> contre leurs sorts. Pose des balises."],
          ["Niveau 6", "Ton ultime arrête ceux qui plongent sur ton tireur."],
          ["Après 14:00", "Reste avec ton tireur dans tous les combats."]
        ],
        adv: [
          ["0 à 3", "[[Trade]] A + autos avec ton ADC sur chaque [[last hit]] adverse."],
          ["3 à 6", "E contre leur [[poke]] ou grappin, vision des buissons."],
          ["6 à 14", "R en contre-engage, [[roam]] mid seulement si l'ADC est sûr."],
          ["14+", "[[Peel]] pour ton carry : Z, E, R contre le [[dive]]."]
        ]
      },
      waves: [
        ["Pour les échanges", "Garde la vague au centre : ton ADC peut taper l'adversaire sans s'exposer."],
        ["Contre un support à grappin", "Reste devant ton ADC avec E prêt."],
        ["Avant un [[back]]", "Rentrez ensemble après un [[crash]]."]
      ],
      spikes: {
        strong: "Niveaux 1 à 3 avec un ADC à AS rapide, et en [[teamfight]] contre les compos à projectiles.",
        weak: "Contre les mages à zone : son bouclier ne bloque que les projectiles.",
        list: [["Niveau 2", "A + autos : stun"], ["Niveau 6", "R : contre-engage"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109]]
      },
      matchups: {
        hard: [
          ["Zyra", "Ses plantes et ses zones ne sont pas des projectiles : ton E ne bloque rien. Tue les plantes avec ton ADC et engage quand son immobilisation est en recharge."],
          ["Brand", "Sa colonne tombe d'en haut, ton E ne la bloque pas. Reste hors de sa zone et engage avec Z sur un sbire allié."],
          ["Lux", "Elle te [[poke]] de loin. E bloque sa boule, mais pas sa zone : garde E pour son immobilisation."],
          ["Velkoz", "Ses sorts te touchent de très loin. E contre son rayon, et Z sur un sbire pour engager."],
          ["Xerath", "Il te [[poke]] avant que tu arrives. [[Farm]] patiemment et engage avec ton jungler."]
        ],
        easy: [
          ["Blitzcrank", "Ton E bloque son grappin : il n'a plus de menace."],
          ["Thresh", "Ton E bloque son crochet. Lève-le quand il lance."],
          ["Pyke", "Son harpon est un projectile : E le bloque, puis A sur lui."],
          ["Nautilus", "Son crochet est un projectile : E et il reste seul."],
          ["Senna", "Ses tirs sont des projectiles : ton E les absorbe et elle devient inutile."]
        ]
      },
      synergy: [
        ["Twitch", "Sa vitesse d'attaque complète ton passif en un instant."],
        ["Jinx", "Elle a besoin de protection et tape vite : passif et E."],
        ["Lucian", "Ses doubles tirs comptent deux fois pour ton passif."],
        ["Yasuo", "Ton R projette en ligne : il lance son ultime."]
      ],
      builds: [
        ["Contre des plongeurs", [3190], "Médaillon de l'Iron Solari : bouclier de groupe pendant ton R."],
        ["Pour protéger un carry", [3109], "Vœu du chevalier : tu encaisses à sa place quand tu sautes sur lui."],
        ["Contre beaucoup d'AP", [3111], "Sandales de Mercure : ton E ne réduit pas les zones magiques."],
        ["Contre beaucoup de soins", [3075], "Cotte épineuse : l'ADC ennemi qui te frappe reçoit l'anti-soin."]
      ],
      teamfight: "Reste devant ton ADC. E face au [[burst]] ennemi, Z sur l'allié menacé, R dans l'axe des plongeurs. A sur la cible de ton ADC pour lancer le passif.",
      mistakes: {
        deb: [
          ["Bouclier levé trop tôt", "Il dure peu : lève-le quand les tirs arrivent."],
          ["Laisser ton tireur loin", "Ton passif a besoin de ses attaques."],
          ["Ultime sur un seul ennemi", "Vise une ligne de plusieurs ennemis, ou ceux qui plongent."]
        ],
        adv: [
          ["E dans le mauvais axe", "Place-toi entre la menace et ton carry avant de lever."],
          ["Z pour [[engage]] seul", "Tu laisses ton ADC sans protection."],
          ["Passif lancé sans ADC", "Le [[stun]] n'arrive jamais."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont lancer des sorts qui ne sont pas des tirs (zones au sol).", "Ton bouclier ne les bloque pas : écarte-toi."],
          ["Ils vont plonger sur ton tireur.", "Ton ultime les arrête."]
        ],
        adv: [
          ["Ils jouent des mages de zone.", "Sandales de Mercure et engage avec Z sur un sbire."],
          ["Ils [[dive]] ton ADC.", "R dans leur axe, E face à eux."]
        ]
      },
      compact: {
        deb: {
          early: ["A puis ton tireur tape", "Reste à côté de lui", "Bouclier quand ça tire"],
          mid: ["Ultime contre plongeon", "Balises avec lui"],
          late: ["Devant ton tireur", "Saute sur l'allié en danger"],
          keys: ["4 marques : étourdi", "E bloque les tirs", "R contre plongeon"]
        },
        adv: {
          early: ["A + autos ADC", "E contre grappin", "Vision des buissons"],
          mid: ["R contre-engage", "Roam si ADC sûr"],
          late: ["Peel Z, E, R", "E contre ultimes projectiles"],
          keys: ["ADC à AS rapide", "Mercure contre zones AP", "E entre menace et carry"]
        }
      }
    }
  }
};
