export default {
  id: 'Poppy',
  roles: {
    top: {
      identity: {
        deb: "Poppy est une <b>gardienne</b> solide qui <b>coupe les sauts</b> ennemis. Elle charge un ennemi <kbd>E</kbd> : s'il heurte un mur, il est <b>étourdi</b>. Son sort <kbd>Z</kbd> arrête net tous les ennemis qui foncent autour d'elle. Son ultime <kbd>R</kbd> envoie un ennemi très loin.",
        adv: "Tank anti-mobilité : «Présence immuable» arrête les ruées autour d'elle (et donne des résistances), «Charge héroïque» [[stun]] contre un mur, «Ambassadrice de fer» donne un [[shield]] quand elle ramasse son écu. «Verdict de la gardienne» : coup court qui [[knock-up]], ou chargé qui renvoie très loin. Sa [[win condition]] : couper les [[engage]] et sauts adverses, renvoyer leur [[frontline]] loin du combat."
      },
      spells: {
        P: {
          deb: ["Ta prochaine attaque lance ton écu, qui rebondit sur l'ennemi. Ramasse-le pour gagner un bouclier.", "Laisser l'écu par terre : tu perds le bouclier, ramasse-le."],
          adv: ["«Ambassadrice de fer» : auto à distance, écu à ramasser pour un [[shield]]. Lance-la au début du [[trade]] et ramasse-le.", "Écu tombé du côté ennemi : impossible à ramasser sans risque."],
          kw: ["Écu qui rebondit", "Ramasse : bouclier"]
        },
        A: {
          deb: ["Coup de marteau devant toi : la zone ralentit puis explose. Lance-la avant d'attaquer.", "La lancer loin de l'ennemi : vise sous lui."],
          adv: ["«Commotion» : dégâts + zone de [[slow]] qui explose. Ton [[poke]] et ton [[waveclear]].", "A sans rester dans la zone : l'explosion rate, garde-le dedans."],
          kw: ["A : marteau et zone", "Ralentit puis explose"]
        },
        Z: {
          deb: ["Tu cours plus vite et tu <b>arrêtes tous les ennemis qui sautent ou foncent</b> près de toi. Lance-la quand l'ennemi va sauter.", "La lancer trop tôt : elle se termine avant son saut."],
          adv: ["«Présence immuable» : coupe les ruées autour, [[MS]], résistances passives. Contre {c:Irelia}, {c:Riven}, {c:Fiora}, {c:Jax}.", "Z gâchée pour courir : l'[[engage]] adverse passe."],
          kw: ["Z : arrête les sauts", "Cours plus vite"]
        },
        E: {
          deb: ["Tu charges un ennemi et le pousses : s'il touche un mur, il est <b>étourdi</b>. Cherche les murs près de lui.", "Charger sans mur derrière l'ennemi : place-toi pour le pousser vers un mur."],
          adv: ["«Charge héroïque» : ruée ciblée + poussée, [[stun]] contre un mur. Garde l'ennemi dans ta zone A.", "E loin des murs : simple poussée, attends un mur."],
          kw: ["E : charge contre un mur", "Mur : étourdi"]
        },
        R: {
          deb: ["Appuie brièvement : les ennemis devant sont projetés un peu. Maintiens : tu les envoies <b>très loin</b>, hors du combat.", "Envoyer loin un ennemi bas qui allait mourir : finis-le plutôt."],
          adv: ["«Verdict de la gardienne» : coup court ([[knock-up]]) ou chargé (renvoi lointain). Renvoie leur [[frontline]] ou leur [[assassin]] loin du combat.", "R chargé sur une cible basse : elle survit, vise leur ligne de front."],
          kw: ["R : renvoie très loin", "Maintiens pour charger"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> pour la zone, puis <kbd>E</kbd> contre un mur. Si l'ennemi saute sur toi, <kbd>Z</kbd>. Pour éloigner un danger : <kbd>R</kbd> maintenu.",
        adv: "Auto écu → A → E (mur) → autos. Z contre les ruées. R court pour [[knock-up]], long pour renvoyer."
      },
      combos: [
        { n: 'Échange', k: 'AA A E', deb: "Écu, marteau, charge contre un mur.", adv: "Auto → A → E mur." },
        { n: 'Anti-saut', k: 'Z', deb: "Arrête son saut.", adv: "Z sur la ruée." },
        { n: 'Renvoi', k: 'R', deb: "Ultime maintenu.", adv: "R chargé." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Écu et marteau sur l'ennemi, ramasse l'écu."],
          ["Niveaux 4 à 6", "Charge-le contre un mur quand il s'approche."],
          ["Niveau 6", "Ultime pour renvoyer un ennemi qui plonge."],
          ["Après 14:00", "Arrête les sauts ennemis en combat."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] court, Z contre les ruées."],
          ["6 à 14", "Couvre le [[drake]], R pour renvoyer."],
          ["14 à 25", "[[Peel]] et [[frontline]]."],
          ["25+", "R sur leur [[frontline]]."]
        ]
      },
      waves: [
        ["Contre un adversaire plus fort", "Laisse la vague près de ta tour."],
        ["Pour échanger", "Marteau quand il prend un sbire."],
        ["Avant un dragon", "Pousse et rejoins."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Contre les adversaires à distance.",
        list: [["Niveau 6", "Renvoi lointain"], ["Premier objet", "Dégâts et vitesse", 3078], ["Deux objets", "Réduit l'armure", 3071], ["Trois objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance et ses dégâts fixes ignorent ta solidité. Laisse la vague près de ta tour."],
          ["Teemo", "Il te harcèle et t'aveugle. Marteau quand il approche, et attends ton jungler."],
          ["Kennen", "Il te harcèle de loin. Charge-le contre un mur quand il entre."],
          ["Quinn", "Elle te harcèle et s'enfuit. Z coupe sa ruée."],
          ["Gwen", "Sa brume bloque ta charge de loin. Entre dans la brume."]
        ],
        easy: [
          ["Irelia", "Ta présence coupe ses ruées : elle ne peut plus enchaîner."],
          ["Riven", "Ta présence coupe ses sauts : ses échanges échouent."],
          ["Fiora", "Ta présence arrête sa fente."],
          ["Jax", "Ta présence arrête son saut."],
          ["Yone", "Ta présence coupe ses ruées."]
        ]
      },
      synergy: [
        ["Orianna", "Sa sphère sur toi : bouclier et vitesse pour entrer."],
        ["Lulu", "Son ultime te rend encore plus solide."],
        ["Yasuo", "Ton ultime court soulève : il enchaîne."],
        ["Kaisa", "Elle saute sur les cibles que tu étourdis."]
      ],
      builds: [
        ["Pour les échanges", [3078], "Force de la trinité : ton écu et ton marteau frappent plus fort."],
        ["Contre l'armure", [3071], "Couperet noir : réduit leur armure."],
        ["Contre de gros dégâts", [3053], "Gage de Sterak : bouclier quand tu es bas."],
        ["Contre des attaques rapides", [3143], "Présage de Randuin."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."]
      ],
      teamfight: "Reste devant ton équipe avec ta présence prête contre leurs sauts. Charge leur plongeur contre un mur, ou renvoie leur ligne de front loin avec l'ultime chargé.",
      mistakes: {
        deb: [
          ["Charger sans mur", "L'étourdissement n'a lieu que contre un mur."],
          ["Présence lancée trop tôt", "Lance-la quand l'ennemi va sauter."],
          ["Renvoyer un ennemi bas", "Il survit loin : finis-le."]
        ],
        adv: [
          ["Écu tombé côté ennemi", "Lance l'auto quand tu peux le ramasser."],
          ["R chargé dans le mauvais sens", "Renvoie vers leur base, pas vers ton équipe."],
          ["Z pour courir", "Garde-la contre les ruées."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur ton équipe.", "Présence prête."],
          ["Ils vont harceler de loin.", "Laisse la vague près de ta tour."]
        ],
        adv: [
          ["Ils ont des plongeurs à ruées.", "Z les coupe."],
          ["Ils ont du [[poke]].", "Charge contre un mur pour [[engage]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Écu puis ramasse", "Marteau avant d'attaquer", "Charge contre un mur"],
          mid: ["Présence contre les sauts", "Renvoie avec l'ultime"],
          late: ["Devant ton équipe", "Renvoie leur ligne de front"],
          keys: ["Z : arrête les sauts", "E : mur, étourdi", "R : renvoie très loin"]
        },
        adv: {
          early: ["Trade court", "Z contre les ruées", "Trinité en premier"],
          mid: ["Couvre le drake", "R court pour soulever"],
          late: ["R chargé sur frontline", "Peel ton carry"],
          keys: ["Écu : bouclier", "A puis E mur", "Randuin contre AS"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "En jungle, Poppy <b>aide les lignes</b> en chargeant l'ennemi contre un mur pour l'<b>étourdir</b>. Elle protège son équipe des sauts ennemis et renvoie le jungler adverse loin des objectifs avec son ultime.",
        adv: "Jungler tank de [[gank]] et d'anti-[[engage]] : E contre les murs de la jungle et de la rivière rend chaque [[gank]] fort, Z arrête les plongeurs et les [[steal]] à ruée. R chargé renvoie le jungler adverse loin d'un [[objectif]]. Sa [[win condition]] : [[gank]] près des murs et contrôler les [[objectif]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:top', 'wolf', 'blue', 'gromp', 'scut', 'drag'],
        deb: "Fais trois camps, puis va aider le haut : charge l'ennemi contre le mur de sa ligne. Ensuite, finis tes camps et prends le crabe.",
        adv: "[[Gank]] niveau 3 près des murs (top et bot ont des murs près des lignes). Prends le [[crabe]] et prépare le [[drake]] ; garde R pour renvoyer leur jungler au [[smite]]."
      },
      spells: {
        P: {
          deb: ["Ton écu rebondit sur les monstres aussi. Ramasse-le pour un bouclier qui te garde en vie dans la jungle.", "Oublier l'écu dans les camps : ramasse-le pour tenir."],
          adv: ["«Ambassadrice de fer» : [[shield]] sur les camps, utile en [[clear]].", "Écu pas ramassé : moins de PV, ramasse-le entre deux coups."],
          kw: ["Écu sur les monstres", "Ramasse pour tenir"]
        },
        A: {
          deb: ["Ton marteau fait des dégâts à plusieurs monstres. Reste dans la zone pour l'explosion.", "Lancer le marteau loin des monstres : vise au milieu du camp."],
          adv: ["«Commotion» : ton [[clear]] de zone.", "A sans explosion : reste dans la zone."],
          kw: ["A : marteau sur le camp", "Explose sur la zone"]
        },
        Z: {
          deb: ["Tu cours plus vite pour arriver sur une ligne, et tu arrêtes les sauts ennemis autour de toi.", "La gâcher pour courir avant un combat : garde-la contre leurs sauts."],
          adv: ["«Présence immuable» : [[MS]] pour [[gank]], coupe les ruées (aussi celles des junglers qui volent un [[objectif]]).", "Z gâchée avant le [[smite]] : garde-la contre la ruée du voleur."],
          kw: ["Z : course et anti-saut", "Contre les vols d'objectif"]
        },
        E: {
          deb: ["Charge l'ennemi contre le mur de sa ligne : il est étourdi et ton allié l'attaque.", "Charger sans mur : attaque près d'un mur."],
          adv: ["«Charge héroïque» : [[stun]] contre les murs de rivière ou de jungle.", "E au milieu de la ligne : pas de mur, attends qu'il s'en approche."],
          kw: ["E : charge contre un mur", "Gank près des murs"]
        },
        R: {
          deb: ["Renvoie le jungler ennemi loin du dragon pour qu'il ne le vole pas.", "Renvoyer vers ton équipe : vise vers leur base."],
          adv: ["«Verdict de la gardienne» : renvoie le jungler adverse avant son [[smite]].", "R au mauvais angle : place-toi entre lui et l'objectif."],
          kw: ["R : renvoie le jungler", "Loin de l'objectif"]
        }
      },
      links: {
        deb: "Arrive avec <kbd>Z</kbd>, charge <kbd>E</kbd> contre le mur, puis <kbd>A</kbd>. Au dragon : <kbd>R</kbd> pour renvoyer leur jungler.",
        adv: "Z → E (mur) → A → autos. [[Objectif]] : R chargé sur le jungler adverse, Z contre sa ruée."
      },
      combos: [
        { n: 'Gank', k: 'Z E A', deb: "Course, charge, marteau.", adv: "Z → E mur → A." },
        { n: 'Objectif', k: 'R', deb: "Renvoie leur jungler.", adv: "R chargé." },
        { n: 'Anti-vol', k: 'Z', deb: "Arrête son saut.", adv: "Z sur la ruée du voleur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Trois camps, puis aide le haut."],
          ["Niveaux 4 à 6", "Aide près des murs, prends le crabe."],
          ["Niveau 6", "Renvoie leur jungler loin du dragon."],
          ["Après 14:00", "Protège ton équipe des sauts."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] près des murs."],
          ["6 à 14", "[[Drake]] avec R."],
          ["14 à 25", "[[Vision]] et [[peel]]."],
          ["25+", "R sur leur [[frontline]]."]
        ]
      },
      pathing: [
        ["Si une ligne joue près d'un mur", "Aide-la."],
        ["Avant un dragon", "Garde Z et R."],
        ["Si tu es en retard", "Protège ton carry des plongeurs."]
      ],
      spikes: {
        strong: "Niveau 3, puis niveau 6.",
        weak: "Contre les junglers de duel tôt.",
        list: [["Niveau 3", "Premier gank"], ["Niveau 6", "Renvoie le jungler"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Très solide", 6665]]
      },
      matchups: {
        hard: [
          ["Graves", "Il te tient à distance et gagne les duels. Aide les lignes au lieu de le défier."],
          ["Kindred", "Elle te harcèle de loin. Joue avec tes lignes."],
          ["Lillia", "Elle te ralentit et s'enfuit. Charge-la contre un mur."],
          ["Nidalee", "Elle vole tes camps. Balises dans ta jungle."],
          ["Karthus", "Il fait ses camps plus vite. Gank pour prendre l'avance."]
        ],
        easy: [
          ["LeeSin", "Ta présence coupe ses sauts : il ne peut pas te voler le dragon."],
          ["Kayn", "Ta présence arrête ses ruées."],
          ["XinZhao", "Ta présence arrête sa charge."],
          ["Hecarim", "Ta présence et ta charge contre un mur l'arrêtent."],
          ["Vi", "Ta présence arrête son ultime et sa charge."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton ultime court soulève : il enchaîne."],
        ["Orianna", "Sa sphère sur toi te protège en gank."],
        ["Kaisa", "Elle saute sur les cibles étourdies."],
        ["Jinx", "Tu la protèges des plongeurs."]
      ],
      builds: [
        ["Pour les ganks", [3071], "Couperet noir : réduit l'armure."],
        ["Pour tenir", [6665], "Jak'Sho : très solide dans les combats longs."],
        ["Contre des dégâts physiques", [3075], "Cotte épineuse."],
        ["Contre des attaques rapides", [3143], "Présage de Randuin."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Reste devant ton carry avec ta présence prête contre leurs sauts. Charge les plongeurs contre un mur, renvoie leur jungler loin des objectifs avec l'ultime chargé.",
      mistakes: {
        deb: [
          ["Aider une ligne sans mur près de l'ennemi", "Ta charge étourdit seulement contre un mur."],
          ["Renvoyer vers ton équipe", "Vise vers leur base."],
          ["Présence gâchée pour courir avant le dragon", "Garde-la contre leur saut."]
        ],
        adv: [
          ["Défier un jungler de duel", "[[Gank]] à la place."],
          ["Oublier la [[vision]]", "Ton R contrôle les [[objectif]]."],
          ["R court au lieu de chargé", "Chargé pour renvoyer loin."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont voler le dragon.", "Présence et ultime prêts."],
          ["Ils vont plonger.", "Présence contre leurs sauts."]
        ],
        adv: [
          ["Ils ont un jungler à ruées.", "Z contre le [[steal]]."],
          ["Ils ont du [[poke]].", "E contre un mur pour [[engage]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps puis aide", "Charge contre un mur", "Crabe après"],
          mid: ["Renvoie leur jungler", "Garde la présence"],
          late: ["Devant ton carry", "Arrête leurs sauts"],
          keys: ["E : charge contre un mur", "Z : arrête les sauts", "R : renvoie le jungler"]
        },
        adv: {
          early: ["Gank près des murs", "Couperet en premier", "Crabe sécurisé"],
          mid: ["Drake avec R", "Z contre le steal"],
          late: ["R sur la frontline", "Peel le carry"],
          keys: ["Murs de rivière", "Jak'Sho pour tenir", "Écu en clear"]
        }
      }
    }
  }
};
