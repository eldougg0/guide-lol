export default {
  id: 'Taric',
  roles: {
    mid: {
      identity: {
        deb: "Taric au milieu est un <b>tank protecteur</b> qui va aider les autres. Il <b>étourdit</b> en ligne après un court délai <kbd>E</kbd>, se lie à un allié avec <kbd>Z</kbd> pour que cet allié <b>lance aussi</b> l'étourdissement, et rend <b>toute son équipe invulnérable</b> avec son ultime <kbd>R</kbd>. Il soigne avec <kbd>A</kbd>.",
        adv: "Taric mid joue le [[roam]] et le [[skirmish]] avec son jungler : «Bastion» lie Taric à un allié, qui relance «Éblouissement» et «Lumière cosmique» depuis sa position. «Plastronneur» : chaque sort renforce deux autos qui réduisent ses recharges. Faible [[waveclear]] : il cède du farm. Sa [[win condition]] : gagner les combats à deux avec son jungler et ne jamais être seul contre un mage de portée."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, tes deux prochaines attaques sont plus fortes et réduisent tes recharges. Attaque entre chaque sort.", "Lancer tes sorts sans attaquer : place deux attaques après chacun."],
          adv: ["«Plastronneur» : 2 autos renforcées, réduction de recharges. Ton seul vrai [[waveclear]].", "Pousser sans sorts : lance A pour renforcer tes autos sur la vague."],
          kw: ["Sort puis deux attaques", "Réduit tes recharges"]
        },
        A: {
          deb: ["Tu soignes les alliés proches. Plus tu as de charges, plus le soin est fort. Tes attaques renforcées donnent des charges.", "Le lancer à une charge : attends d'en avoir plusieurs."],
          adv: ["«Bénédiction stellaire» : soin de zone selon les charges. [[Sustain]] en ligne contre le [[poke]].", "A sans charges : attaque d'abord."],
          kw: ["A : soin par charges", "Attends plusieurs charges"]
        },
        Z: {
          deb: ["Tu donnes un bouclier et de l'armure à un allié et vous restez liés. Ton étourdissement et ton ultime partent aussi depuis lui.", "Te lier à un allié loin du combat : lie-toi à ton jungler qui vient aider."],
          adv: ["«Bastion» : lien, armure, [[shield]]. Relais pour E et R. Lie-toi au jungler pour les [[gank]].", "Changer de lien en plein combat : garde le lien sur celui qui engage."],
          kw: ["Z : lien avec un allié", "Ton jungler"]
        },
        E: {
          deb: ["Après un court délai, un rayon devant toi <b>étourdit</b>. Si tu es lié, l'allié lance aussi un rayon.", "Le lancer quand l'ennemi peut sortir : attends qu'il soit au contact ou ralenti."],
          adv: ["«Éblouissement» : [[stun]] retardé en ligne, double avec Bastion. Croise les rayons.", "E de loin sans [[CC]] avant : rapproche-toi."],
          kw: ["E : rayon qui étourdit", "Croise avec l'allié"]
        }
        ,
        R: {
          deb: ["Après un délai, toi et tes alliés proches devenez <b>invulnérables</b> quelques secondes. Lance-le avant que leurs dégâts n'arrivent.", "Le lancer quand tout le monde est déjà mort : anticipe le délai."],
          adv: ["«Lumière cosmique» : invulnérabilité de zone retardée, relayée par Bastion. Gagne les [[skirmish]].", "R pendant le délai trop tard : lance-le dès que leur [[engage]] commence."],
          kw: ["R : invulnérables", "Anticipe le délai"]
        }
      },
      links: {
        deb: "Lie-toi à ton jungler avec <kbd>Z</kbd>. Quand il arrive, <kbd>E</kbd> : vous étourdissez tous les deux. En combat, <kbd>R</kbd> avant leurs dégâts.",
        adv: "Z jungler → E double → autos → A. R anticipé sur leur [[engage]]."
      },
      combos: [
        { n: 'Gank', k: 'Z E AA', deb: "Lien, rayon, coups.", adv: "Z jungler → E croisé → autos." },
        { n: 'Combat', k: 'R E A', deb: "Invulnérable, rayon, soin.", adv: "R → E → A." },
        { n: 'Pousser', k: 'A AA AA', deb: "Soin, deux coups.", adv: "Sort → 2 autos sur la vague." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farm près de ta tour, soigne-toi."],
          ["Niveaux 4 à 6", "Lie-toi à ton jungler pour ses gank."],
          ["Niveau 6", "Aide les combats avec ton ultime."],
          ["Après 14:00", "Reste avec ton équipe et protège-la."]
        ],
        adv: [
          ["0 à 6", "[[Freeze]] défensif, [[sustain]] A."],
          ["6 à 14", "[[Roam]] avec le jungler, R en [[skirmish]]."],
          ["14 à 25", "Lien sur le carry, [[peel]]."],
          ["25+", "R anticipé dans le [[teamfight]]."]
        ]
      },
      waves: [
        ["Contre un mage de portée", "Laisse la vague à ta tour et soigne-toi."],
        ["Pour pousser", "Sort puis deux attaques sur la vague."],
        ["Avant un roam", "Pousse, puis rejoins ton jungler."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les mages de portée.",
        list: [["Niveau 6", "Invulnérabilité"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Syndra", "Elle te harcèle de loin. Farm à ta tour et roam."],
          ["Xerath", "Il te harcèle de très loin. Roam pendant qu'il pousse."],
          ["Velkoz", "Son poke te vide. Soigne-toi et roam."],
          ["Anivia", "Elle pousse et te harcèle. Roam avec ton jungler."],
          ["Cassiopeia", "Elle te punit au contact. Reste loin et roam."]
        ],
        easy: [
          ["Zed", "Il doit venir au contact : rayon à son arrivée."],
          ["Katarina", "Elle saute sur toi : rayon et coups."],
          ["Akali", "Elle doit se coller : rayon au bord de sa brume."],
          ["Yasuo", "Il fonce : rayon à son arrivée."],
          ["Yone", "Il fonce : rayon au retour de son saut."]
        ]
      },
      synergy: [
        ["JarvanIV", "Lié à lui : son arène et tes rayons."],
        ["Vi", "Lié à elle : son ultime et ton étourdissement."],
        ["XinZhao", "Lié à lui : rayon croisé sur sa charge."],
        ["Nocturne", "Lié à lui : rayon dès son arrivée."]
      ],
      builds: [
        ["Contre une équipe qui plonge", [3190], "Médaillon de l'Iron Solari : bouclier de groupe."],
        ["Pour protéger un carry", [3109], "Vœu du chevalier : tu prends ses dégâts."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques : contre les autos."],
        ["Contre des mages", [4401, 3111], "Force de la nature et Sandales."]
      ],
      teamfight: "Lie-toi à celui qui engage. Rayon croisé sur le groupe, puis ultime avant leurs dégâts. Soigne avec A après tes attaques.",
      mistakes: {
        deb: [
          ["Rester en ligne contre un mage", "Il te harcèle : va aider les autres."],
          ["Ultime trop tard", "Le délai les tue : lance-le avant."],
          ["Soin à une charge", "Il est faible : attaque d'abord."]
        ],
        adv: [
          ["Lien loin du combat", "Tes sorts ne servent pas : lie-toi au jungler."],
          ["E sans contrôle avant", "Ils sortent : attends le [[CC]] allié."],
          ["Pas d'auto entre les sorts", "Tes recharges ralentissent : attaque."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Laisse la vague et va aider."],
          ["Ils vont plonger.", "Rayon sur le plongeur, ultime avant ses dégâts."]
        ],
        adv: [
          ["Ils ont du [[burst]].", "Lance R dès leur engage et achète le Médaillon."],
          ["Ils ont du [[poke]].", "Ne reste pas à subir : [[roam]] et soigne avec A."]
        ]
      },
      compact: {
        deb: {
          early: ["Farm près de ta tour", "Sort puis deux coups", "Soin par charges"],
          mid: ["Lien avec le jungler", "Ultime en combat"],
          late: ["Reste avec l'équipe", "Ultime avant leurs dégâts"],
          keys: ["Z : lien avec un allié", "E : rayon qui étourdit", "R : invulnérables"]
        },
        adv: {
          early: ["Freeze défensif", "Sustain A", "Autos renforcées"],
          mid: ["Roam avec le jungler", "Médaillon en premier"],
          late: ["Lien sur le carry", "R anticipé"],
          keys: ["E double via Z", "R relayé par Z", "Autos réduisent recharges"]
        }
      }
    },
    support: {
      identity: {
        deb: "Taric support <b>protège</b> son tireur. Il se lie à lui <kbd>Z</kbd> pour lui donner de l'armure, <b>étourdit</b> les ennemis devant eux deux <kbd>E</kbd>, les <b>soigne</b> <kbd>A</kbd> et rend toute l'équipe <b>invulnérable</b> quelques secondes <kbd>R</kbd>.",
        adv: "Support tank d'[[engage]] court et de [[peel]] : «Bastion» sur l'[[ADC]] donne armure et relais d'«Éblouissement» (deux rayons croisés). «Plastronneur» réduit ses recharges en autos. «Lumière cosmique» gagne les [[all-in]] et les [[dive]]. Sa [[win condition]] : gagner les échanges longs en duo et retourner les combats avec R."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, attaque deux fois : tes coups sont plus forts et tes sorts reviennent plus vite.", "Rester derrière sans attaquer : après un sort, avance pour deux coups."],
          adv: ["«Plastronneur» : 2 autos renforcées, recharges réduites. Ta boucle d'échange en duo.", "Ne pas attaquer après un sort : tu perds du soin et des recharges."],
          kw: ["Deux coups après un sort", "Recharges plus courtes"]
        },
        A: {
          deb: ["Tu soignes les alliés proches, plus fort avec plusieurs charges. Gagne-les en attaquant.", "Le lancer sans charge : attaque d'abord pour en gagner."],
          adv: ["«Bénédiction stellaire» : soin de zone par charges, gagne les longs [[trade]].", "A au début de l'échange : garde-la après les coups."],
          kw: ["A : soin du duo", "Après les coups"]
        },
        Z: {
          deb: ["Lie-toi à ton tireur : il a plus d'armure, un bouclier, et ton rayon part aussi de lui.", "Te lier à un autre allié en ligne : garde le lien sur ton tireur."],
          adv: ["«Bastion» : lien sur l'[[ADC]], armure + [[shield]], relais E et R.", "Lien rompu en ligne : reste à portée de ton tireur."],
          kw: ["Z : lien avec le tireur", "Reste à portée"]
        },
        E: {
          deb: ["Un rayon qui étourdit après un délai. Lié à ton tireur, un second rayon part de lui : croisez-les sur l'ennemi.", "Le lancer de trop loin : avance au contact, il est lent."],
          adv: ["«Éblouissement» : [[stun]] retardé, doublé via Bastion. Prise en angle croisé.", "E sans angle : place ton tireur pour croiser."],
          kw: ["E : rayon croisé", "Au contact"]
        },
        R: {
          deb: ["Après un délai, ton équipe proche devient invulnérable. Lance-le au début de leur attaque, pas à la fin.", "Le lancer trop tard : il arrive après le délai, anticipe."],
          adv: ["«Lumière cosmique» : invulnérabilité retardée, relais par Bastion. Gagne le [[dive]] et l'[[all-in]].", "R pour un seul allié loin : sers-t'en sur le groupe."],
          kw: ["R : équipe invulnérable", "Au début de l'attaque"]
        }
      },
      links: {
        deb: "Lie-toi à ton tireur <kbd>Z</kbd>. Avance et <kbd>E</kbd> : deux rayons étourdissent l'ennemi. Attaque, puis <kbd>A</kbd> pour soigner.",
        adv: "Z ADC → E croisé → 2 autos → A. R anticipé sur l'[[all-in]]."
      },
      combos: [
        { n: 'Engagement', k: 'E AA A', deb: "Rayon, coups, soin.", adv: "E croisé → autos → A." },
        { n: 'Protection', k: 'Z R', deb: "Lien, invulnérables.", adv: "Z → R sur le [[dive]]." },
        { n: 'Échange long', k: 'E AA AA A', deb: "Rayon, coups, soin.", adv: "Boucle sort + 2 autos." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Lie-toi à ton tireur et étourdis au niveau 2."],
          ["Niveaux 4 à 6", "Échanges longs avec soins."],
          ["Niveau 6", "Invulnérabilité pour gagner un combat."],
          ["Après 14:00", "Colle ton tireur et protège-le."]
        ],
        adv: [
          ["0 à 6", "[[Engage]] E croisé, [[trade]] long."],
          ["6 à 14", "R sur les [[dive]], [[drake]]."],
          ["14 à 25", "[[Peel]] et Vœu sur l'[[ADC]]."],
          ["25+", "R anticipé sur leur [[engage]]."]
        ]
      },
      waves: [
        ["Pour engager", "Avance au contact avec ton tireur lié."],
        ["Contre un support de poke", "Reste derrière les sbires et soigne."],
        ["Avant un dive", "Vérifie que ton ultime est prêt."]
      ],
      spikes: {
        strong: "Niveau 2 et niveau 6.",
        weak: "Contre les supports de poke.",
        list: [["Niveau 6", "Invulnérabilité"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Zyra", "Ses plantes te harcèlent. Reste derrière les sbires et soigne."],
          ["Brand", "Il te brûle de loin. Engage quand son étourdissement est parti."],
          ["Velkoz", "Il te harcèle. Avance par les buissons."],
          ["Xerath", "Il te harcèle de très loin. Engage après son étourdissement."],
          ["Janna", "Elle repousse ton engage. Attends sa tornade."]
        ],
        easy: [
          ["Leona", "Elle doit se coller : rayon croisé et ultime."],
          ["Alistar", "Il plonge : rayon à son arrivée."],
          ["Nautilus", "Il plonge : invulnérabilité et rayon."],
          ["Rakan", "Il entre au contact : rayon au retour."],
          ["Thresh", "Sa chaîne t'attire : rayon au contact."]
        ]
      },
      synergy: [
        ["Ezreal", "Lié à lui : il saute et le rayon part de lui."],
        ["Kalista", "Elle te lance : rayon à l'atterrissage."],
        ["Draven", "Il gagne vite : ton ultime le garde en vie."],
        ["Vayne", "Elle étourdit au mur : rayon croisé dessus."]
      ],
      builds: [
        ["Contre une équipe qui plonge", [3190], "Médaillon de l'Iron Solari : bouclier de groupe."],
        ["Pour protéger le tireur", [3109], "Vœu du chevalier : tu prends ses dégâts."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte et Coques : contre les autos."],
        ["Pour le tireur", [3050], "Convergence de Zeke : renforce ton tireur lié."]
      ],
      teamfight: "Lie-toi à ton tireur ou à celui qui engage. Rayon croisé sur le groupe, ultime au début de leur attaque, soins après tes coups.",
      mistakes: {
        deb: [
          ["Lien rompu", "Tes sorts ne partent plus de lui : reste à portée."],
          ["Rayon de loin", "Il est lent : avance au contact."],
          ["Ultime trop tard", "Le délai les tue : anticipe."]
        ],
        adv: [
          ["Pas d'autos entre les sorts", "Recharges plus longues : attaque."],
          ["E sans angle croisé", "Un seul rayon : place ton tireur."],
          ["Engage contre du poke", "Tu arrives vide : avance par les buissons."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont harceler.", "Reste derrière les sbires et soigne."],
          ["Ils vont plonger sur ton tireur.", "Rayon croisé sur lui, puis ultime sur ton tireur."]
        ],
        adv: [
          ["Ils ont du [[burst]].", "Lance R dès leur engage et achète le Médaillon."],
          ["Ils ont du [[poke]].", "Engage par les buissons ou [[sustain]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Lien avec ton tireur", "Rayon au niveau 2", "Deux coups, puis soin"],
          mid: ["Invulnérabilité au combat", "Échanges longs"],
          late: ["Colle ton tireur", "Ultime avant les dégâts"],
          keys: ["Z : lien avec le tireur", "E : rayon croisé", "R : équipe invulnérable"]
        },
        adv: {
          early: ["Engage E croisé", "Trade long", "Lien à portée"],
          mid: ["R sur les dive", "Médaillon en premier"],
          late: ["Peel et Vœu", "R anticipé"],
          keys: ["Deux rayons via Z", "Autos réduisent recharges", "Zeke sur l'ADC"]
        }
      }
    }
  }
};
