export default {
  id: 'MasterYi',
  roles: {
    jungle: {
      identity: {
        deb: "Maître Yi est un épéiste qui <b>attaque très vite</b>. Il se <b>téléporte</b> de cible en cible avec <kbd>A</kbd> en devenant intouchable, se <b>soigne</b> en méditant avec <kbd>Z</kbd>, et son ultime <kbd>R</kbd> le fait courir et taper encore plus vite. Quand il participe à un kill, ses sorts reviennent presque tout de suite.",
        adv: "Jungler [[hypercarry]] : «Assaut éclair» le rend intouchable et esquive les sorts, «Style Wuju» ajoute des dégâts bruts, «Highlander» donne [[MS]], AS et immunité aux ralentissements ; kills et [[assist]] réduisent ses recharges ([[reset]]). Faible tôt contre les junglers d'[[invade]], il punit les équipes sans [[CC]]. Sa [[win condition]] : [[farm]] vite, puis entrer après les [[CC]] adverses et enchaîner les [[reset]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Fais tous tes camps, et recommence. Tu deviens fort avec tes objets : va aider une ligne seulement si l'ennemi est très bas ou poussé.",
        adv: "[[Full clear]] très rapide (A sur les camps, Z pour soigner), puis [[farm]] en priorité ; [[gank]] seulement les lignes poussées. Ton jeu commence à deux objets."
      },
      spells: {
        P: {
          deb: ["Toutes les quelques attaques, tu frappes deux fois d'un coup. Continue d'attaquer la même cible.", "Changer de cible sans arrêt : le double coup arrive plus tard."],
          adv: ["«Coup double» : une auto doublée toutes les quelques attaques ; Méditation en ajoute des cumuls. Fort sur les camps et en duel.", "Ignorer les cumuls de Z avant un combat."],
          kw: ["Attaques : double coup", "Même cible"]
        },
        A: {
          deb: ["Tu te téléportes et frappes plusieurs cibles. Pendant ce temps, personne ne peut te toucher : utilise-le pour esquiver un gros sort.", "Le lancer pour arriver au combat : garde-le pour esquiver."],
          adv: ["«Assaut éclair» : intouchable, frappe plusieurs unités, recharge réduite par tes autos. Esquive les [[CC]] et [[burst]] clés (ultimes, immobilisations).", "A en ouverture : tu n'as plus d'esquive contre leur [[CC]]."],
          kw: ["A : téléporte et frappe", "Intouchable : esquive"]
        },
        Z: {
          deb: ["Tu médites : tu te soignes et tu prends moins de dégâts, mais tu ne bouges pas. Utile entre deux camps ou quand l'ennemi te frappe un instant.", "Méditer au milieu d'eux : ils te tapent à plusieurs."],
          adv: ["«Méditation» : soin, réduction des dégâts, cumuls de Coup double, et pause des durées de E et R. Annule l'auto pour un [[burst]] de soin en duel.", "Z trop long en combat : tu ne fais plus de dégâts."],
          kw: ["Z : médite et soigne", "Prends moins de dégâts"]
        },
        E: {
          deb: ["Pendant quelques secondes, tes attaques font des dégâts en plus qui ignorent les défenses.", "L'oublier sur les camps : il accélère ton nettoyage."],
          adv: ["«Style Wuju» : dégâts bruts sur les autos pendant la durée. Lance-le au début d'un combat.", "E avant d'être à portée : durée perdue."],
          kw: ["E : dégâts en plus", "Ignore les défenses"]
        },
        R: {
          deb: ["Tu cours et tapes beaucoup plus vite, et rien ne peut te ralentir. Si tu participes à un kill, l'effet dure plus longtemps.", "Le lancer avant qu'ils aient utilisé leurs contrôles : ils t'arrêtent quand même."],
          adv: ["«Highlander» : [[MS]] + AS + immunité aux [[slow]] (pas aux [[stun]]), prolongé par les kills ; passif de [[reset]] des recharges. Entre en [[teamfight]] quand leur [[CC]] dur est utilisé.", "R face à un [[stun]] prêt : l'immunité ne le couvre pas."],
          kw: ["R : plus vite", "Ignore les ralentissements"]
        }
      },
      links: {
        deb: "Pour te battre : <kbd>R</kbd>, <kbd>E</kbd>, puis attaque. Garde <kbd>A</kbd> pour esquiver leur gros sort. Si tu as peu de vie, <kbd>Z</kbd> un instant.",
        adv: "E → R → autos → A sur le [[CC]] adverse → [[reset]] sur kill → A sur la cible suivante. Z pour annuler une auto et soigner."
      },
      combos: [
        { n: 'Duel', k: 'E AA Z AA', deb: "Dégâts en plus, attaque, médite, attaque.", adv: "E → autos → Z (cumuls) → autos." },
        { n: 'Combat', k: 'R E A', deb: "Vitesse, dégâts, téléporte.", adv: "R → E → A sur leur [[CC]]." },
        { n: 'Esquive', k: 'A', deb: "Téléporte-toi pendant leur gros sort.", adv: "A sur l'ultime ou l'immobilisation." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Fais tous tes camps. Ne te bats pas contre leur jungler."],
          ["Niveaux 6 à 10", "Aide les lignes poussées avec ton ultime."],
          ["Deux objets", "Tu deviens très fort : bats-toi."],
          ["Après 25:00", "Entre dans les combats après leurs contrôles."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] maximal, éviter les [[invade]]."],
          ["6 à 14", "[[Gank]] sur lignes poussées, [[farm]]."],
          ["14 à 25", "[[Skirmish]] et [[split push]]."],
          ["25+", "[[Reset]] en chaîne après leur [[CC]]."]
        ]
      },
      pathing: [
        ["Contre un jungler d'[[invade]]", "Fais le côté opposé à lui et laisse un camp s'il faut."],
        ["Ligne poussée vers ton côté", "Gank avec R pour la courser."],
        ["Après deux objets", "[[Split push]] : personne ne te bat seul."]
      ],
      spikes: {
        strong: "Après deux objets, puis en fin de partie.",
        weak: "Niveaux 1 à 6, et contre beaucoup d'immobilisations.",
        list: [["Niveau 6", "Vitesse"], ["Premier objet", "Vol de vie", 3153], ["Deux objets", "Vitesse d'attaque", 3124], ["Trois objets", "Dégâts magiques", 3091]]
      },
      matchups: {
        hard: [
          ["Rammus", "Sa provocation t'arrête et sa carapace renvoie tes attaques. Esquive sa provocation avec A et ne frappe pas pendant sa carapace."],
          ["Jax", "Son esquive annule toutes tes attaques et il t'étourdit. Recule pendant son esquive, puis attaque."],
          ["Poppy", "Son Z arrête ta téléportation et elle t'écrase au mur. Garde A pour après son Z."],
          ["LeeSin", "Il t'envahit tôt. Fais le côté opposé, ta force arrive plus tard."],
          ["Warwick", "Son ultime t'immobilise et il se soigne. Esquive son saut avec A."]
        ],
        easy: [
          ["Karthus", "Fragile : tu le bats en duel après le niveau 6."],
          ["Shyvana", "Elle n'immobilise pas : tu la bats en duel avec tes objets."],
          ["Ivern", "Il ne se bat pas : vole ses camps."],
          ["Lillia", "Elle tourne autour mais n'arrête pas ta course."],
          ["Nidalee", "Fragile au contact : A sur elle."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime et sa vitesse te gardent en vie quand tu plonges."],
        ["Taric", "Son ultime te rend invulnérable pendant tes [[reset]]."],
        ["Janna", "Son bouclier te donne des dégâts, sa tornade te protège."],
        ["Yuumi", "Elle reste sur toi et te soigne en combat."]
      ],
      builds: [
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Contre du [[kite]]", [3046], "Danseur fantôme : plus de vitesse pour rester sur ta cible."],
        ["Contre des tanks", [3091], "Au bout du rouleau : dégâts magiques bonus sur tes attaques."],
        ["Pour les combats longs", [3153], "Lame du roi déchu : vol de vie sur les cibles pleines."]
      ],
      teamfight: "Attends sur le côté que leurs immobilisations soient utilisées sur ton équipe. Puis R, E, et attaque leur carry le plus proche. Esquive leur sort clé avec A, et enchaîne sur la cible suivante après chaque kill.",
      mistakes: {
        deb: [
          ["Entrer en premier", "Leurs immobilisations t'arrêtent : attends qu'elles soient utilisées."],
          ["Te battre tôt contre leur jungler", "Tu es faible avant tes objets : fais tes camps ailleurs."],
          ["Utiliser A pour arriver", "Garde-le pour esquiver leur gros sort."]
        ],
        adv: [
          ["R face à un [[stun]] prêt", "L'immunité ne couvre que les [[slow]] : attends que le [[stun]] soit utilisé."],
          ["Méditer au milieu d'eux", "Ils te tapent à plusieurs : Z seulement en duel ou à l'abri."],
          ["Oublier le [[split push]]", "À deux objets, prends une ligne quand rien n'est à faire."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser.", "Attends qu'ils l'aient utilisé sur ton équipe."],
          ["Ils vont venir dans ta jungle tôt.", "Fais le côté opposé et pose une balise."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Entrée tardive, A pour esquiver le plus important."],
          ["Ils ont des tanks qui renvoient les dégâts.", "Vise leur carry, pas le tank."]
        ]
      },
      compact: {
        deb: {
          early: ["Fais tous tes camps", "Évite leur jungler", "Médite entre camps"],
          mid: ["Aide lignes poussées", "Attends deux objets"],
          late: ["Entre après leurs contrôles", "Kill : sorts reviennent"],
          keys: ["A : téléporte, esquive", "Z : médite", "R : plus vite"]
        },
        adv: {
          early: ["Full clear rapide", "Farm avant tout", "Gank si poussé"],
          mid: ["Roi déchu en premier", "Split push"],
          late: ["Reset en chaîne", "A sur leur CC"],
          keys: ["R n'empêche pas stun", "Ange contre burst", "Z annule l'auto"]
        }
      }
    }
  }
};
