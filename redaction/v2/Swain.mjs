export default {
  id: 'Swain',
  roles: {
    mid: {
      identity: {
        deb: "Swain est un <b>mage solide</b> qui aime les combats longs. Il tire des projectiles qui traversent <kbd>A</kbd>, ouvre un œil qui révèle et ralentit de très loin <kbd>Z</kbd>, et lance une vague qui revient <b>immobiliser</b> puis <b>attirer</b> les ennemis <kbd>E</kbd>. En ultime <kbd>R</kbd>, il devient un <b>démon</b> qui vole la vie autour de lui.",
        adv: "Mage de [[sustain]] et de [[teamfight]] : «Nuée de corbeaux» donne des PV max permanents via les fragments d'âme. «Poigne mortifère» fait plus de dégâts quand plusieurs projectiles touchent la même cible. «Œil de l'empire» est un [[slow]] + révélation à très longue portée. «Capture» [[root]] au retour puis tire les cibles. «Incarnation démoniaque» draine en continu. Sa [[win condition]] : survivre aux [[burst]] et s'installer au milieu de leur groupe en démon."
      },
      spells: {
        P: {
          deb: ["Les ennemis touchés par ton œil lâchent des fragments d'âme. Ramasse-les : ils te soignent et augmentent ta vie max pour toujours.", "Laisser les fragments au sol : marche dessus après chaque combat."],
          adv: ["«Nuée de corbeaux» : fragments d'âme sur Z et kills, PV max permanents. Ton [[scaling]] en solidité.", "Oublier les fragments en ligne : Z sur le champion à chaque recharge."],
          kw: ["Fragments : vie en plus", "Ramasse-les après le combat"]
        },
        A: {
          deb: ["Tu tires plusieurs projectiles en éventail qui traversent les ennemis. De près, plus de projectiles touchent la même cible : plus de dégâts.", "La lancer de loin : rapproche-toi pour que tous les projectiles touchent."],
          adv: ["«Poigne mortifère» : dégâts croissants par projectile touché sur la même cible. Courte portée.", "A en [[poke]] de loin : elle sert de près, après E."],
          kw: ["A : éventail de projectiles", "De près, plus fort"]
        },
        Z: {
          deb: ["Tu ouvres un œil très loin qui, après un moment, blesse, ralentit et révèle les ennemis. Tu peux viser une autre ligne.", "Le lancer sur un ennemi qui bouge : vise là où il sera au moment de l'explosion."],
          adv: ["«Œil de l'empire» : [[slow]] + révélation à longue portée, délai d'explosion. Aide les autres lignes et donne des fragments.", "Z directement sur lui : anticipe son mouvement, ou combine-la avec E."],
          kw: ["Z : œil de très loin", "Anticipe le délai"]
        },
        E: {
          deb: ["Une vague part puis revient vers toi. Au retour, elle <b>immobilise</b> les ennemis. Tu peux ensuite les <b>attirer</b> vers toi.", "Attirer un ennemi vers son équipe : attire-le seulement s'il est seul ou sous ta tour."],
          adv: ["«Capture» : aller-retour, [[root]] au retour, réactivation pour tirer. Recharge réduite en démon.", "E à pleine portée : vise pour que le retour passe sur lui."],
          kw: ["E : vague qui immobilise", "Puis attire-les"]
        },
        R: {
          deb: ["Tu deviens un démon qui vole la vie de tous les ennemis proches. Tant que tu touches des champions, ça continue. À la fin, une explosion ralentit.", "Le lancer loin des ennemis : entre dans le combat avant de te transformer."],
          adv: ["«Incarnation démoniaque» : drain continu, Éruption démoniaque en fin. Combine avec Zhonya.", "R sans champion à drainer : il se termine vite, attends le contact."],
          kw: ["R : démon qui draine", "Reste au contact"]
        }
      },
      links: {
        deb: "Lance <kbd>E</kbd> pour qu'il revienne sur l'ennemi, attire-le, puis <kbd>A</kbd> de près. Pose <kbd>Z</kbd> là où il fuit.",
        adv: "E (root) → réactivation → A de près → Z sur la fuite. R au contact, E plus souvent en démon."
      },
      combos: [
        { n: 'Prise', k: 'E A Z', deb: "Vague, projectiles, œil.", adv: "E retour → tire → A → Z." },
        { n: 'Combat', k: 'R E A', deb: "Démon, vague, projectiles.", adv: "R → E → A → Éruption." },
        { n: 'Aide', k: 'Z', deb: "Œil sur une autre ligne.", adv: "Z global sur un [[gank]] allié." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle de près et ramasse les fragments."],
          ["Niveaux 4 à 6", "Œil sur les autres lignes pendant leurs combats."],
          ["Niveau 6", "Démon pour gagner un combat au contact."],
          ["Après 14:00", "Entre dans le groupe en démon avec ton équipe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et fragments au Z."],
          ["6 à 14", "[[Roam]] et Z sur les [[gank]] alliés."],
          ["14 à 25", "[[Teamfight]] en démon, Rylai."],
          ["25+", "[[Frontline]] de mage, drain sur le groupe."]
        ]
      },
      waves: [
        ["Contre un mage de portée", "Laisse la vague près de ta tour pour qu'il s'approche."],
        ["Pour échanger", "E quand il prend un sbire."],
        ["Avant un roam", "Pousse avec A, puis Z sur l'autre ligne."]
      ],
      spikes: {
        strong: "Niveau 6 et à deux objets.",
        weak: "Niveaux 1 à 5 contre les mages de portée.",
        list: [["Niveau 6", "Démon qui draine"], ["Premier objet", "Brûlure sur tanks", 6653], ["Deux objets", "Ralentit tout", 3116], ["Trois objets", "Invulnérable", 3157]]
      },
      matchups: {
        hard: [
          ["Syndra", "Elle te harcèle de loin. Laisse la vague à ta tour et attends le niveau 6."],
          ["Xerath", "Il te harcèle de très loin. Farm à ta tour et roam avec Z."],
          ["Velkoz", "Son poke te vide. Reste derrière tes sbires et engage avec E."],
          ["Anivia", "Son mur te bloque. Attends son œuf hors recharge avant le démon."],
          ["Ziggs", "Il pousse et harcèle. Farm, puis roam avec Z."]
        ],
        easy: [
          ["Zed", "Il doit venir au contact : E à son arrivée, puis démon."],
          ["Katarina", "Elle saute sur toi : E et démon pour drainer ses lames."],
          ["Akali", "Elle doit rester au contact : démon pendant sa brume."],
          ["Yone", "Il fonce sur toi : E au retour de son saut."],
          ["Yasuo", "Il doit se coller : démon et E quand il avance."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène les enferme : démon dedans."],
        ["Amumu", "Son ultime les tient : tu les draines tous."],
        ["Sejuani", "Elle gèle : tu entres en démon sur eux."],
        ["Vi", "Elle verrouille la cible : E et drain."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure en % PV pendant ton drain."],
        ["Pour ralentir", [3116], "Sceptre de Rylai : chaque sort ralentit."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : invulnérable au milieu d'eux."],
        ["Pour tenir", [3065, 3089], "Visage spirituel ou Rabadon selon le combat."]
      ],
      teamfight: "Entre au milieu de leur groupe en démon quand ton tank engage. Vague qui immobilise, projectiles de près, puis Zhonya si on te cible. Finis par l'explosion du démon.",
      mistakes: {
        deb: [
          ["Laisser les fragments", "Ramasse-les : ils te rendent plus solide."],
          ["Attirer vers leur équipe", "Attire seulement s'il est seul."],
          ["Démon loin des ennemis", "Entre au contact avant."]
        ],
        adv: [
          ["A de loin", "Elle sert de près."],
          ["Z sur sa position actuelle", "Anticipe le délai."],
          ["R sans Zhonya contre du burst", "Achète le Sablier."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Laisse la vague à ta tour."],
          ["Ils vont plonger sur toi.", "Vague et démon quand ils arrivent."]
        ],
        adv: [
          ["Ils ont de l'[[anti-heal]].", "Zhonya et Rylai, moins de drain."],
          ["Ils ont du [[poke]].", "[[Roam]] au Z au lieu de rester."]
        ]
      },
      compact: {
        deb: {
          early: ["Ramasse les fragments", "Projectiles de près", "Vague qui immobilise"],
          mid: ["Œil sur les lignes", "Démon au contact"],
          late: ["Démon dans le groupe", "Sablier si ciblé"],
          keys: ["E : vague qui immobilise", "Z : œil de très loin", "R : démon qui draine"]
        },
        adv: {
          early: ["Fragments au Z", "A de près", "Freeze contre poke"],
          mid: ["Roam au Z", "Liandry puis Rylai"],
          late: ["Teamfight en démon", "Frontline de mage"],
          keys: ["E plus court en démon", "Z anticipé", "Zhonya en démon"]
        }
      }
    },
    adc: {
      identity: {
        deb: "Swain en bas joue comme un <b>mage tank</b> à la place du tireur. Avec son support, il <b>immobilise</b> l'ennemi avec sa vague <kbd>E</kbd>, puis se transforme en <b>démon</b> <kbd>R</kbd> pour voler la vie des deux ennemis de la ligne.",
        adv: "Swain bot : ligne à deux contre deux, idéale pour le drain de «Incarnation démoniaque» qui touche deux champions. «Capture» avec un support d'[[engage]] crée des [[all-in]] niveau 3 très forts. Moins de [[waveclear]] qu'un tireur. Sa [[win condition]] : gagner la ligne en [[all-in]] avec le support, puis [[frontline]] de mage en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["En bas, ton œil touche souvent leur tireur et leur support : tu ramasses beaucoup de fragments et tu deviens vite solide.", "Rester loin des fragments par peur : ramasse-les quand leur support a utilisé son sort."],
          adv: ["«Nuée de corbeaux» : en bot, deux champions à toucher avec Z, fragments plus fréquents.", "Fragments laissés après l'échange : marche dessus avant de reculer."],
          kw: ["Deux cibles : plus de fragments", "Ramasse après l'échange"]
        },
        A: {
          deb: ["Tes projectiles nettoient les sbires de près et blessent les ennemis en ligne. Plus tu es proche, plus ils font mal.", "Gaspiller A sur la vague quand ils avancent : garde-la pour le combat."],
          adv: ["«Poigne mortifère» : [[waveclear]] court et dégâts de [[all-in]] après E.", "A de loin sur le tireur : elle ne touche qu'en partie."],
          kw: ["A : de près sur la vague", "Garde-la pour le combat"]
        },
        Z: {
          deb: ["Ton œil révèle et ralentit. Pose-le sur leur tireur ou dans un buisson pour voir s'ils sont là.", "Le lancer au hasard : vise l'endroit où leur tireur va prendre un sbire."],
          adv: ["«Œil de l'empire» : [[vision]] de buisson et [[slow]] pour lancer un E sûr.", "Z en ouverture sans suite : combine-le avec E de ton support."],
          kw: ["Z : révèle et ralentit", "Avant ton E"]
        },
        E: {
          deb: ["Ta vague immobilise au retour. Avec ton support, c'est le début d'un combat que tu gagnes.", "Engager sans ton support : attends qu'il soit à côté de toi."],
          adv: ["«Capture» : [[root]] + attraction, [[engage]] niveau 2-3 avec le support.", "E sans suivi du support : synchronise avec son [[CC]]."],
          kw: ["E : immobilise au retour", "Avec ton support"]
        },
        R: {
          deb: ["En démon, tu draines les deux ennemis de la ligne en même temps. Entre au contact pour rester en démon.", "Le lancer seul contre deux : attends que ton support soit avec toi."],
          adv: ["«Incarnation démoniaque» : drain de deux cibles en bot, très fort en [[all-in]].", "R avant le [[CC]] du support : attends que la cible soit tenue."],
          kw: ["R : drain sur les deux", "Après le CC allié"]
        }
      },
      links: {
        deb: "Ton support immobilise, puis <kbd>E</kbd> sur la même cible et <kbd>R</kbd>. Reste au contact en démon.",
        adv: "CC support → E → R → A de près → Z sur la fuite."
      },
      combos: [
        { n: 'All-in', k: 'E R A', deb: "Vague, démon, projectiles.", adv: "E → R → A, après le CC du support." },
        { n: 'Contrôle', k: 'Z E', deb: "Œil, puis vague.", adv: "Z (slow) → E garanti." },
        { n: 'Vague', k: 'A', deb: "Projectiles sur les sbires.", adv: "A de près pour le [[waveclear]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Combat au niveau 3 avec ton support."],
          ["Niveaux 4 à 6", "Ramasse les fragments après les échanges."],
          ["Niveau 6", "Démon sur les deux ennemis."],
          ["Après 14:00", "Joue devant comme un tank qui draine."]
        ],
        adv: [
          ["0 à 6", "[[All-in]] niveau 3 avec le support."],
          ["6 à 14", "R sur le duo, [[drake]]."],
          ["14 à 25", "[[Frontline]] de mage, Rylai."],
          ["25+", "Démon au milieu du groupe."]
        ]
      },
      waves: [
        ["Pour engager", "Attends le niveau 3 et le sort de ton support."],
        ["Contre un duo de poke", "Laisse la vague près de ta tour."],
        ["Après un kill", "Pousse avec A et prends le dragon."]
      ],
      spikes: {
        strong: "Niveau 3, niveau 6 et deux objets.",
        weak: "Contre les duos de poke à distance.",
        list: [["Niveau 3", "All-in avec support"], ["Niveau 6", "Drain sur deux"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Ralentit tout", 3116]]
      },
      matchups: {
        hard: [
          ["Caitlyn", "Sa portée te harcèle. Laisse la vague à ta tour et engage avec ton support."],
          ["Ziggs", "Il pousse et harcèle. Farm et attends le niveau 6."],
          ["Varus", "Son poke te vide. Reste derrière tes sbires."],
          ["Ezreal", "Il t'évite avec son saut. Vague après son saut."],
          ["Jhin", "Il immobilise de loin. Reste hors de ses pièges."]
        ],
        easy: [
          ["Samira", "Elle doit venir au contact : démon et vague."],
          ["Nilah", "Elle se colle : démon et drain."],
          ["Lucian", "Il a une courte portée : vague à son arrivée."],
          ["Kalista", "Elle reste près : démon pendant ses sauts."],
          ["Tristana", "Elle saute sur toi : vague au retour de son saut."]
        ]
      },
      synergy: [
        ["Leona", "Son étourdissement tient : vague et démon."],
        ["Nautilus", "Son crochet ramène : vague sur la cible."],
        ["Taric", "Son ultime te protège pendant le drain."],
        ["Amumu", "Il immobilise le duo : démon sur les deux."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure en % PV."],
        ["Pour ralentir", [3116], "Sceptre de Rylai : chaque sort ralentit."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : invulnérable en démon."],
        ["Pour tenir", [3065], "Visage spirituel : drain et soins renforcés."]
      ],
      teamfight: "Avance devant avec ton support. Vague sur le premier qui s'approche, démon au milieu d'eux, Sablier si leurs dégâts arrivent.",
      mistakes: {
        deb: [
          ["Engager sans ton support", "Seul, tu ne tiens pas : attends qu'il soit à côté."],
          ["Rester loin des fragments", "Ils te rendent solide : ramasse-les après l'échange."],
          ["Démon seul contre deux", "Tu meurs avant de drainer : attends ton support."]
        ],
        adv: [
          ["E avant le CC allié", "Ils l'esquivent : lance-la après son étourdissement."],
          ["Pousser contre du poke", "Tu perds trop de vie : laisse la vague à ta tour."],
          ["Oublier Zhonya", "Ils te visent en démon : achète le Sablier."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Reste derrière tes sbires et engage au niveau 3."],
          ["Ils vont s'approcher.", "Vague à leur arrivée, puis démon."]
        ],
        adv: [
          ["Ils ont un duo de [[poke]].", "Engage niveau 3 ou [[freeze]]."],
          ["Ils ont de l'[[anti-heal]].", "Rylai et Zhonya."]
        ]
      },
      compact: {
        deb: {
          early: ["Combat au niveau 3", "Avec ton support", "Ramasse les fragments"],
          mid: ["Démon sur les deux", "Pousse après un kill"],
          late: ["Joue devant", "Sablier en démon"],
          keys: ["E : immobilise au retour", "R : drain sur les deux", "Z : révèle et ralentit"]
        },
        adv: {
          early: ["All-in niveau 3", "Z puis E", "Freeze contre poke"],
          mid: ["R sur le duo", "Liandry puis Rylai"],
          late: ["Frontline de mage", "Démon au milieu"],
          keys: ["CC support d'abord", "A de près", "Zhonya obligatoire"]
        }
      }
    },
    support: {
      identity: {
        deb: "Swain support <b>attrape</b> les ennemis avec sa vague qui revient <kbd>E</kbd> et les <b>tire</b> vers son tireur. Son œil <kbd>Z</kbd> donne de la <b>vision</b> de très loin. En démon <kbd>R</kbd>, il devient un tank qui vole la vie.",
        adv: "Support de [[pick]] et de [[frontline]] : «Capture» attire les cibles vers ton [[ADC]]. «Œil de l'empire» sert de [[vision]] et de [[slow]] à longue portée. «Incarnation démoniaque» te rend tank en combat. Sa [[win condition]] : attraper un ennemi, le tirer dans ton équipe, puis tenir la ligne en démon."
      },
      spells: {
        P: {
          deb: ["Les ennemis touchés par ton œil lâchent des fragments : marche dessus pour devenir plus solide. Tu n'as pas besoin de prendre les sbires.", "Prendre les sbires de ton tireur : laisse-les-lui, l'œil te suffit."],
          adv: ["«Nuée de corbeaux» : fragments via Z, sans voler l'or des sbires.", "Fragments oubliés en roam : ramasse-les avant de partir."],
          kw: ["Fragments sans les sbires", "Laisse l'or au tireur"]
        },
        A: {
          deb: ["Tes projectiles font mal de près. Lance-les après avoir attiré un ennemi.", "La lancer sur la vague : laisse les sbires à ton tireur."],
          adv: ["«Poigne mortifère» : dégâts de près après la traction. Jamais sur la vague.", "A en [[poke]] : elle sert après la traction."],
          kw: ["A : après la traction", "Pas sur la vague"]
        },
        Z: {
          deb: ["Ton œil voit et ralentit de très loin. Pose-le dans un buisson ou à la rivière pour voir qui arrive.", "Le garder pour l'attaque : utilise-le aussi pour voir le jungler."],
          adv: ["«Œil de l'empire» : [[vision]] et [[slow]] longue portée. Contrôle des buissons et de la rivière.", "Z sans info : vise un buisson suspect."],
          kw: ["Z : vision de loin", "Vérifie les buissons"]
        },
        E: {
          deb: ["La vague revient et immobilise les ennemis. Ensuite, <b>attire</b>-les vers ton tireur.", "Attirer vers leur équipe : attire-les vers la tienne."],
          adv: ["«Capture» : [[root]] au retour + traction. Ton [[pick]] et ton [[engage]].", "E à travers leurs sbires : vise pour que le retour passe sur lui."],
          kw: ["E : attrape et attire", "Vers ton tireur"]
        },
        R: {
          deb: ["En démon, tu vols la vie et deviens très solide. Reste devant ton tireur pour attirer les coups.", "Le lancer sans ennemi proche : entre au contact d'abord."],
          adv: ["«Incarnation démoniaque» : [[frontline]] qui draine, Éruption en [[peel]].", "R loin du combat : il s'arrête vite."],
          kw: ["R : démon solide", "Devant ton tireur"]
        }
      },
      links: {
        deb: "Lance <kbd>E</kbd> pour qu'elle revienne sur l'ennemi, attire-le vers ton tireur. Puis <kbd>A</kbd> de près et <kbd>Z</kbd> s'il fuit.",
        adv: "Z (slow) → E garanti → traction → A. R pour la [[frontline]]."
      },
      combos: [
        { n: 'Prise', k: 'Z E A', deb: "Œil, vague, projectiles.", adv: "Z → E → tire → A." },
        { n: 'Combat', k: 'E R', deb: "Vague, démon.", adv: "E → R au contact." },
        { n: 'Vision', k: 'Z', deb: "Œil dans un buisson.", adv: "Z sur la rivière." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Attrape leur tireur avec ta vague."],
          ["Niveaux 4 à 6", "Œil dans les buissons pour la vision."],
          ["Niveau 6", "Démon devant ton tireur."],
          ["Après 14:00", "Attrape un ennemi isolé avant les objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Pick]] avec E, [[vision]] au Z."],
          ["6 à 14", "[[Roam]] mid, R en [[skirmish]]."],
          ["14 à 25", "[[Pick]] avant le [[drake]]."],
          ["25+", "[[Frontline]] en démon."]
        ]
      },
      waves: [
        ["Pour échanger", "Vague quand leur tireur prend un sbire."],
        ["Contre un support de poke", "Reste derrière tes sbires."],
        ["Avant un roam", "Pose un œil dans la rivière."]
      ],
      spikes: {
        strong: "Niveau 2 et niveau 6.",
        weak: "Contre les supports de poke.",
        list: [["Niveau 6", "Démon solide"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Ralentit tout", 3116], ["Trois objets", "Invulnérable", 3157]]
      },
      matchups: {
        hard: [
          ["Velkoz", "Il te harcèle de loin. Avance par les buissons et attrape-le."],
          ["Xerath", "Il te harcèle de très loin. Attrape-le après son étourdissement."],
          ["Morgana", "Son bouclier bloque ta vague. Attends qu'elle le pose."],
          ["Janna", "Elle repousse ton démon. Attends sa tornade."],
          ["Brand", "Ses flammes te font mal. Reste hors de ses zones."]
        ],
        easy: [
          ["Leona", "Elle doit venir au contact : vague et démon."],
          ["Alistar", "Il plonge : vague à son arrivée."],
          ["Rakan", "Il entre et sort : vague à son retour."],
          ["Nautilus", "Il plonge : démon et drain."],
          ["Taric", "Il doit se coller : vague et recul."]
        ]
      },
      synergy: [
        ["MissFortune", "Tu les attires : son ultime les touche."],
        ["Jhin", "Tu les immobilises : son immobilisation suit."],
        ["Ashe", "Sa flèche étourdit : vague et démon."],
        ["Seraphine", "Son charme les ramène : tu les attires encore."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure en % PV."],
        ["Pour ralentir", [3116], "Sceptre de Rylai : chaque sort ralentit."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : invulnérable en démon."],
        ["Pour tenir", [3065], "Visage spirituel : drain plus fort."]
      ],
      teamfight: "Attrape un ennemi avec ta vague et attire-le vers ton équipe. Démon devant ton tireur pour encaisser et drainer.",
      mistakes: {
        deb: [
          ["Attirer vers leur équipe", "Tu les sauves : attire-les vers ton tireur."],
          ["Prendre les sbires", "Ton tireur en a besoin : laisse-lui l'or."],
          ["Démon loin des ennemis", "Il s'arrête vite : entre au contact."]
        ],
        adv: [
          ["E à travers les sbires", "Elle s'y perd : vise pour que le retour passe sur lui."],
          ["Z sans info", "Tu perds ta vision : vise un buisson suspect."],
          ["Roam sans fragments", "Tu perds de la vie max : ramasse-les avant de partir."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler.", "Avance par les buissons pour lancer ta vague."],
          ["Ils vont plonger.", "Vague sur le plongeur, puis démon devant ton tireur."]
        ],
        adv: [
          ["Ils ont un bouclier anti-sorts.", "E après leur bouclier."],
          ["Ils ont du [[poke]].", "[[Roam]] et [[vision]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Attrape leur tireur", "Laisse les sbires", "Œil dans les buissons"],
          mid: ["Démon devant ton tireur", "Ramasse les fragments"],
          late: ["Attrape un isolé", "Encaisse en démon"],
          keys: ["E : attrape et attire", "Z : vision de loin", "R : démon solide"]
        },
        adv: {
          early: ["Pick avec E", "Vision au Z", "Pas d'or volé"],
          mid: ["Roam mid", "Liandry en premier"],
          late: ["Pick avant drake", "Frontline en démon"],
          keys: ["Z puis E garanti", "Traction vers l'ADC", "Zhonya en démon"]
        }
      }
    }
  }
};
