export default {
  id: 'Hwei',
  roles: {
    mid: {
      identity: {
        deb: "Hwei est un peintre qui a <b>10 sorts</b>. Ses touches <kbd>A</kbd>, <kbd>Z</kbd> et <kbd>E</kbd> ouvrent chacune une <b>palette</b> de 3 sorts : appuie d'abord sur la palette, puis sur <kbd>A</kbd>, <kbd>Z</kbd> ou <kbd>E</kbd> pour choisir le sort. <kbd>A</kbd> = dégâts, <kbd>Z</kbd> = aide, <kbd>E</kbd> = contrôles.",
        adv: "Mage de [[poke]] et de contrôle à 10 sorts : «Sujet : Désastres» (dégâts : boule de feu, frappe à longue portée, fissure), «Sujet : Sérénités» (vitesse, bouclier, autos renforcées pour la mana), «Sujet : Tourments» (peur, immobilisation à délai, attraction). «Signature du Visionnaire» explose quand deux sorts différents touchent le même champion. Sa [[win condition]] : [[poke]] de très loin (A puis Z), [[pick]] avec les Tourments, et R sur un groupe."
      },
      spells: {
        P: {
          deb: ["Si deux sorts différents touchent le même ennemi, une <b>explosion</b> bonus se déclenche sur lui.", "Lancer deux fois le même sort : il faut deux sorts différents."],
          adv: ["«Signature du Visionnaire» : marque au premier sort, explosion au deuxième sort différent. Combo Tourment (immobilisation) → Désastre pour la déclencher.", "Spammer la même palette : la marque n'explose pas."],
          kw: ["2 sorts différents : explosion", "Même ennemi"]
        },
        A: {
          deb: ["Palette des <b>dégâts</b> : <kbd>A</kbd> puis <kbd>A</kbd> = boule de feu ; <kbd>A</kbd> puis <kbd>Z</kbd> = frappe très lointaine qui tombe du ciel ; <kbd>A</kbd> puis <kbd>E</kbd> = fissure en ligne qui ralentit.", "Oublier que les trois sorts partagent une recharge : choisis le bon selon la situation."],
          adv: ["«Sujet : Désastres» : AA = boule de feu (bonus sur cible basse), AZ = colonne à très longue portée (dégâts maximisés sur cible immobilisée), AE = fissure persistante ([[waveclear]] et [[slow]]). AZ est ton [[poke]] et ton [[execute]] de loin.", "AZ sur une cible mobile : elle a le temps de sortir."],
          kw: ["A : palette dégâts", "A puis Z : très loin"]
        },
        Z: {
          deb: ["Palette d'<b>aide</b> : <kbd>Z</kbd> puis <kbd>A</kbd> = rivière qui fait courir vite ; <kbd>Z</kbd> puis <kbd>Z</kbd> = bouclier ; <kbd>Z</kbd> puis <kbd>E</kbd> = attaques renforcées qui rendent de la mana.", "Ne jamais l'utiliser : Z puis E te rend de la mana en tuant les sbires."],
          adv: ["«Sujet : Sérénités» : ZA = zone de [[MS]], ZZ = bouclier de zone, ZE = autos renforcées (mana et dégâts). ZE pour ton [[sustain]] de mana en [[lane]].", "Garder Z sans l'utiliser : tu manques de mana."],
          kw: ["Z : palette aide", "Z puis E : mana"]
        },
        E: {
          deb: ["Palette des <b>contrôles</b> : <kbd>E</kbd> puis <kbd>A</kbd> = visage qui <b>fait peur</b> ; <kbd>E</kbd> puis <kbd>Z</kbd> = œil qui <b>immobilise</b> après un délai ; <kbd>E</kbd> puis <kbd>E</kbd> = mâchoire qui <b>attire</b> vers son centre.", "Lancer un contrôle au hasard : choisis-le selon la situation (fuite, attaque, défense)."],
          adv: ["«Sujet : Tourments» : EA = [[skillshot]] de peur, EZ = zone d'immobilisation à délai (contrôle de zone), EE = attraction. EA en [[peel]] contre un assassin, EZ pour zoner, EE pour [[pick]].", "EZ sur une cible libre : le délai lui laisse le temps de sortir."],
          kw: ["E : palette contrôle", "E puis A : peur"]
        },
        R: {
          deb: ["Tu lances une peinture sur un ennemi : elle grossit autour de lui, ralentit et blesse ceux qui sont proches, puis explose.", "La lancer sur un ennemi seul et isolé : vise un ennemi au milieu de son groupe."],
          adv: ["«Vision de désespoir» : [[skillshot]] qui s'accroche au premier champion, zone croissante de [[slow]] et dégâts, explosion finale. Sur un carry au centre de son équipe, elle force le groupe à se séparer.", "R sur une cible avec Flash au bord du groupe : elle sort et la zone suit sans toucher les autres."],
          kw: ["R : peinture qui grossit", "Au milieu de leur groupe"]
        }
      },
      links: {
        deb: "Immobilise avec <kbd>E</kbd> puis <kbd>Z</kbd>, puis frappe de loin avec <kbd>A</kbd> puis <kbd>Z</kbd> : tous les dégâts touchent. Si un ennemi saute sur toi, <kbd>E</kbd> puis <kbd>A</kbd> pour lui faire peur. <kbd>Z</kbd> puis <kbd>E</kbd> pour récupérer de la mana.",
        adv: "EZ (immobilisation) → AZ (colonne maximisée) → passif : [[pick]] de très loin. EA en [[peel]], AE en [[waveclear]], ZE pour la mana. R en ouverture de [[teamfight]]."
      },
      combos: [
        { n: 'Pick de loin', k: 'E Z A Z', deb: "<kbd>E</kbd>+<kbd>Z</kbd> (œil), puis <kbd>A</kbd>+<kbd>Z</kbd> (frappe du ciel).", adv: "EZ, puis AZ sur la cible immobilisée." },
        { n: 'Défense', k: 'E A A A', deb: "<kbd>E</kbd>+<kbd>A</kbd> (peur), puis <kbd>A</kbd>+<kbd>A</kbd> (boule de feu).", adv: "EA sur l'assassin, AA pour finir." },
        { n: 'Combat', k: 'R E E A Z', deb: "Ultime, puis attraction et frappe.", adv: "R au centre, EE, AZ." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec <kbd>A</kbd>+<kbd>E</kbd>. Récupère de la mana avec <kbd>Z</kbd>+<kbd>E</kbd>."],
          ["Niveaux 4 à 6", "Touche l'ennemi de loin avec <kbd>A</kbd>+<kbd>Z</kbd>."],
          ["Niveau 6", "Ultime sur un ennemi au milieu de son groupe."],
          ["Après 14:00", "Reste derrière ton équipe et frappe de loin."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] AE, [[poke]] AZ, mana ZE."],
          ["6 à 14", "[[Pick]] EZ → AZ, aide aux objectifs."],
          ["14 à 25", "[[Poke]] avant les combats, Flamme-ombre."],
          ["25+", "R sur le groupe, EA en [[peel]]."]
        ]
      },
      waves: [
        ["Pour farmer", "A+E : fissure sur la vague."],
        ["Contre un assassin", "Laisse la vague près de ta tour, E+A prêt."],
        ["Avant un [[roam]]", "Pousse avec A+E, puis bouge."]
      ],
      spikes: {
        strong: "Niveau 6 et après Écho de Luden, en [[poke]].",
        weak: "Contre les assassins qui arrivent sur lui.",
        list: [["Niveau 6", "R : zone"], ["Premier objet", "Gros poke", 6655], ["Deux objets", "Finit les cibles", 4645], ["Trois objets", "Énormes dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Zed", "Son ombre l'amène sur toi et son ultime évite tes contrôles. Garde E+A (peur) pour son retour d'ultime, et achète Zhonya."],
          ["Fizz", "Son E esquive ta peur et ton œil. Attends qu'il l'utilise, puis E+A."],
          ["Katarina", "Ses dagues l'amènent au contact. Garde E+E pour l'attirer hors de ses dagues."],
          ["Akali", "Son brouillard évite tes sorts ciblés. Lance A+E dans le brouillard."],
          ["Yasuo", "Son mur de vent bloque tes projectiles. Utilise A+Z, qui tombe du ciel."]
        ],
        easy: [
          ["Lux", "Elle est lente et sans fuite : œil E+Z, puis frappe A+Z."],
          ["Xerath", "Il ne bouge pas : E+Z puis A+Z."],
          ["Velkoz", "Il est lent : ton A+Z le touche à coup sûr."],
          ["Veigar", "Sa cage est lente : reste loin, A+Z."],
          ["Ziggs", "Il est fragile : E+E pour l'attirer, puis A+A."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène fige la cible : ton A+Z tombe en entier."],
        ["Amumu", "Son étourdissement : ta frappe du ciel touche le groupe."],
        ["Leona", "Elle immobilise : tous tes sorts touchent."],
        ["Orianna", "Son ultime regroupe : ton R touche tout le monde."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur [[burst]]."],
        ["Contre des tanks", [3135], "Bâton du vide : perce leur résistance."],
        ["Contre des soins", [3165], "Morellonomicon : anti-soin sur tes sorts de zone."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Reste derrière ton équipe. R au centre de leur groupe, E+Z pour zoner, A+Z sur les immobilisés. Garde E+A pour le plongeur.",
      mistakes: {
        deb: [
          ["Frappe du ciel sur un ennemi qui bouge", "Immobilise-le d'abord avec <kbd>E</kbd>."],
          ["Oublier la mana", "<kbd>Z</kbd>+<kbd>E</kbd> te rend de la mana en tuant des sbires."],
          ["Utiliser ta peur pour attaquer", "Garde-la pour te défendre."]
        ],
        adv: [
          ["Même palette deux fois", "Le passif n'explose pas."],
          ["EZ sur une cible libre", "Le délai la laisse sortir."],
          ["R sur une cible au bord", "La zone ne touche qu'elle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "<kbd>E</kbd>+<kbd>A</kbd> pour leur faire peur."],
          ["Ils vont rester loin de tes sorts.", "<kbd>A</kbd>+<kbd>Z</kbd> les touche de très loin."]
        ],
        adv: [
          ["Ils jouent des assassins.", "Zhonya, EA en réserve."],
          ["Ils ont un mur de vent.", "AZ tombe du ciel."]
        ]
      },
      compact: {
        deb: {
          early: ["A puis E sur la vague", "Z puis E pour la mana", "A puis Z de loin"],
          mid: ["Ultime sur leur groupe", "Œil puis frappe"],
          late: ["Derrière ton équipe", "Peur sur le plongeur"],
          keys: ["A : dégâts", "Z : aide", "E : contrôles"]
        },
        adv: {
          early: ["Farm AE", "Poke AZ", "Mana ZE"],
          mid: ["Pick EZ puis AZ", "Luden en premier"],
          late: ["R au centre", "EA en peel"],
          keys: ["2 palettes : passif", "AZ sur immobilisé", "Zhonya contre assassins"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Hwei utilise surtout ses <b>contrôles</b> <kbd>E</kbd> et son <b>bouclier</b> <kbd>Z</kbd> pour aider son tireur. Il frappe aussi de loin avec <kbd>A</kbd>. Chaque touche ouvre une palette de 3 sorts.",
        adv: "Support mage de [[poke]] et de [[pick]] : EZ (immobilisation de zone) et EE (attraction) pour engager avec ton ADC, ZZ (bouclier de zone) et ZA (vitesse) pour la protection, AZ pour le [[poke]]. Sa [[win condition]] : [[poke]] la [[Botlane|botlane]] adverse, [[pick]] avec EZ, puis R en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Deux sorts différents sur le même ennemi : explosion bonus.", "Toujours lancer la même palette."],
          adv: ["«Signature du Visionnaire» : en [[lane]], EZ → AZ déclenche la marque sur l'ADC adverse.", "Spam d'une seule palette : pas d'explosion."],
          kw: ["2 sorts : explosion", "Contrôle puis dégâts"]
        },
        A: {
          deb: ["Palette dégâts : en support, <kbd>A</kbd>+<kbd>Z</kbd> touche le tireur ennemi de très loin.", "Utiliser <kbd>A</kbd>+<kbd>E</kbd> sur la vague : tu voles les sbires de ton tireur."],
          adv: ["«Sujet : Désastres» : AZ pour le [[poke]] sur l'ADC, AA pour finir ; évite AE qui pousse la vague.", "AE sur la vague : [[push]] involontaire."],
          kw: ["A puis Z sur leur tireur", "Pas de fissure sur la vague"]
        },
        Z: {
          deb: ["Palette aide : <kbd>Z</kbd>+<kbd>Z</kbd> donne un <b>bouclier</b> à toi et ton tireur ; <kbd>Z</kbd>+<kbd>A</kbd> vous fait courir vite.", "L'oublier quand ton tireur est attaqué."],
          adv: ["«Sujet : Sérénités» : ZZ en [[peel]] (bouclier de zone), ZA pour engager ou fuir ensemble, ZE pour la mana.", "ZZ en avance : le bouclier expire avant le [[burst]]."],
          kw: ["Z puis Z : bouclier", "Z puis A : vitesse"]
        },
        E: {
          deb: ["Palette contrôle : <kbd>E</kbd>+<kbd>Z</kbd> immobilise après un délai, <kbd>E</kbd>+<kbd>E</kbd> attire, <kbd>E</kbd>+<kbd>A</kbd> fait peur. En support, c'est ta palette principale.", "Lancer l'œil sur un ennemi qui bouge : le délai le laisse partir."],
          adv: ["«Sujet : Tourments» : EZ sur l'ADC au [[last hit]], EE pour [[pick]], EA en [[peel]].", "EZ quand ton ADC est loin : personne ne suit."],
          kw: ["E puis Z : immobilise", "E puis A : peur"]
        },
        R: {
          deb: ["Peinture qui grossit autour d'un ennemi et blesse ceux qui sont proches. En support, vise leur tireur.", "La lancer sur un ennemi seul loin."],
          adv: ["«Vision de désespoir» : ouverture de [[teamfight]] sur l'ADC au centre de son groupe.", "R sur une cible au bord : la zone ne touche qu'elle."],
          kw: ["R sur leur tireur", "Au centre de leur groupe"]
        }
      },
      links: {
        deb: "Œil <kbd>E</kbd>+<kbd>Z</kbd> sur le tireur ennemi, puis frappe <kbd>A</kbd>+<kbd>Z</kbd>. Bouclier <kbd>Z</kbd>+<kbd>Z</kbd> si ton tireur est attaqué. Peur <kbd>E</kbd>+<kbd>A</kbd> contre celui qui plonge.",
        adv: "EZ → AZ : [[pick]] et passif. ZZ et EA en [[peel]]. R au centre de leur groupe."
      },
      combos: [
        { n: 'Pick', k: 'E Z A Z', deb: "Œil, puis frappe du ciel.", adv: "EZ, AZ sur l'immobilisé." },
        { n: 'Protection', k: 'Z Z E A', deb: "Bouclier, puis peur sur le plongeur.", adv: "ZZ, EA en [[peel]]." },
        { n: 'Engage', k: 'Z A E E', deb: "Vitesse, puis attraction.", adv: "ZA, EE sur la cible." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Ne tue pas les sbires. Frappe leur tireur de loin."],
          ["Niveaux 4 à 6", "Œil puis frappe quand ton tireur peut suivre."],
          ["Niveau 6", "Ultime sur leur tireur au centre de son groupe."],
          ["Après 14:00", "Reste avec ton tireur, bouclier et peur."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] AZ, mana ZE."],
          ["6 à 14", "[[Pick]] EZ, vision des Dragons."],
          ["14 à 25", "[[Poke]] avant les objectifs."],
          ["25+", "R, ZZ et EA en [[peel]]."]
        ]
      },
      waves: [
        ["Pour le tireur", "Ne pousse pas la vague."],
        ["Contre un engage", "Laisse la vague venir, EA prêt."],
        ["Avant un Dragon", "Vision avec ton tireur."]
      ],
      spikes: {
        strong: "Niveau 6 et en [[poke]] contre les supports au contact.",
        weak: "Contre les supports d'[[engage]] rapides.",
        list: [["Niveau 6", "R : zone"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Finit les cibles", 4645], ["Trois objets", "Énormes dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin t'attrape pendant que tu lances tes palettes. Reste derrière les sbires et garde E+A pour le repousser."],
          ["Nautilus", "Son crochet passe ta zone et son ultime te bloque. Garde E+A pour son arrivée."],
          ["Pyke", "Il disparaît et plonge sur toi. Garde Z+Z pour son retour."],
          ["Rakan", "Il engage très vite. Garde E+A pour son saut."],
          ["Leona", "Elle engage au contact. E+A dès qu'elle arrive."]
        ],
        easy: [
          ["Sona", "Fragile et sans fuite : œil E+Z sur elle quand elle s'avance pour son [[poke]], puis frappe A+Z."],
          ["Soraka", "Lente et fragile : ta frappe A+Z la touche de loin pendant qu'elle soigne."],
          ["Yuumi", "Elle se détache de son tireur pour éviter tes sorts : attraction E+E sur son tireur resté seul."],
          ["Senna", "Lente à tirer : œil E+Z quand elle charge son A, puis frappe A+Z."],
          ["Janna", "Elle n'a presque pas de dégâts : [[poke]] AZ à chaque vague, elle doit reculer."]
        ]
      },
      synergy: [
        ["Caitlyn", "Ton œil immobilise : elle pose un piège sous la cible et tire à double portée."],
        ["Varus", "Sa chaîne et ton œil s'enchaînent : la cible reste immobile pour vos deux frappes."],
        ["Jhin", "Son immobilisation fixe la cible : ta frappe du ciel fait ses dégâts maximum."],
        ["Ezreal", "Vous touchez tous les deux de très loin sans jamais entrer en combat."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis pendant que ton tireur riposte."],
        ["Contre des soins", [3165], "Morellonomicon : l'anti-soin passe par tes zones."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ta frappe du ciel fait des dégâts de mage du mid."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu gardes tes palettes disponibles sous [[CC]]."]
      ],
      teamfight: "Reste derrière ton tireur. R au centre de leur groupe, E+Z pour zoner leur [[engage]], Z+Z quand ton tireur est attaqué, E+A sur le plongeur.",
      mistakes: {
        deb: [
          ["Tuer les sbires", "L'or va à ton tireur : n'utilise pas <kbd>A</kbd>+<kbd>E</kbd> sur la vague."],
          ["Œil sur un ennemi qui bouge", "Il s'active après un délai : vise un ennemi qui tue un sbire."],
          ["Oublier le bouclier", "<kbd>Z</kbd>+<kbd>Z</kbd> au moment où ton tireur est attaqué."]
        ],
        adv: [
          ["AE sur la vague", "La fissure pousse la vague vers leur tour : ton ADC perd le contrôle."],
          ["EZ sans ADC à portée", "Personne ne profite de l'immobilisation : attends qu'il soit prêt."],
          ["ZZ en avance", "Le bouclier expire avant le [[burst]] : lance-le quand ils engagent."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont engager sur toi ou ton tireur.", "<kbd>E</kbd>+<kbd>A</kbd> pour leur faire peur, puis recule."],
          ["Ils vont rester loin de tes sorts.", "<kbd>A</kbd>+<kbd>Z</kbd> les touche de très loin."]
        ],
        adv: [
          ["Ils jouent un support d'[[engage]].", "Garde EA en réserve et reste derrière tes sbires."],
          ["Ils te [[poke]] aussi.", "ZE pour la mana et ZZ pour absorber leur [[poke]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Ne tue pas les sbires", "A puis Z de loin", "Bouclier pour ton tireur"],
          mid: ["Œil puis frappe", "Ultime sur leur tireur"],
          late: ["Reste avec ton tireur", "Peur sur le plongeur"],
          keys: ["E : contrôles", "Z : bouclier", "A : dégâts"]
        },
        adv: {
          early: ["Poke AZ", "Pas de push", "Mana ZE"],
          mid: ["Pick EZ", "Liandry en premier"],
          late: ["R au centre", "ZZ et EA en peel"],
          keys: ["EZ puis AZ", "EA contre engage", "Zhonya si focus"]
        }
      }
    }
  }
};
