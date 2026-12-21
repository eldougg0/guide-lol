export default {
  id: 'Olaf',
  roles: {
    top: {
      identity: {
        deb: "Olaf est un <b>combattant</b> qui devient plus fort <b>quand il a peu de PV</b> : il attaque plus vite et se soigne plus. Il lance sa hache <kbd>A</kbd> pour ralentir et la ramasse pour la relancer. Son ultime <kbd>R</kbd> le rend <b>impossible à immobiliser</b> tant qu'il attaque.",
        adv: "[[Bruiser]] d'[[all-in]] : «Rage du berzerker» donne AS et [[vol de vie]] selon les PV manquants, «Déchireuse» [[slow]] et réduction d'armure (recharge réduite si ramassée), «Frappe sauvage» dégâts bruts. «Ragnarok» : immunité aux [[CC]] tant qu'il attaque. Sa [[win condition]] : gagner la ligne en [[trade]] longs, puis plonger sur le carry avec R."
      },
      spells: {
        P: {
          deb: ["Plus tu as perdu de PV, plus tu attaques vite et plus tu te soignes. Bas en vie, tu es dangereux.", "Fuir dès que tu es blessé : c'est là que tu es le plus fort, continue si lui aussi est bas."],
          adv: ["«Rage du berzerker» : AS et [[vol de vie]] selon les PV manquants. Tes [[all-in]] gagnent en fin de combat.", "Reculer à mi-vie contre un adversaire plus faible : reste et finis-le."],
          kw: ["Bas en vie : plus fort", "Attaque et soin"]
        },
        A: {
          deb: ["Tu lances ta hache : elle fait des dégâts et ralentit. Si tu la ramasses, tu peux la relancer plus vite.", "La lancer sans aller la ramasser : vise là où tu vas marcher."],
          adv: ["«Déchireuse» : [[slow]] + réduction d'armure ; ramassage = recharge réduite. Vise derrière la cible pour la ramasser en avançant.", "Hache lancée devant la cible : vise derrière pour la ramasser en avançant."],
          kw: ["A : hache qui ralentit", "Ramasse-la pour relancer"]
        },
        Z: {
          deb: ["Tu attaques plus vite et gagnes un bouclier. Lance-la au début d'un échange.", "La lancer loin de l'ennemi : lance-la au début de l'échange."],
          adv: ["«Force décuplée» : AS + [[shield]] (plus fort quand tu es bas). Au début du [[trade]].", "Z quand tu es plein : le bouclier est faible, attends d'être blessé."],
          kw: ["Z : attaque plus vite", "Et bouclier plus fort"]
        },
        E: {
          deb: ["Une frappe très forte qui te coûte des PV. Si elle tue, tu récupères les PV. Utilise-la souvent en combat.", "L'utiliser sur un sbire qui ne meurt pas : vise un sbire bas pour rembourser."],
          adv: ["«Frappe sauvage» : dégâts bruts, coût en PV remboursé au kill ; recharge réduite par les autos. Utilise-la à chaque recharge en combat.", "E gardée en réserve : dégâts perdus, utilise-la à chaque recharge."],
          kw: ["E : frappe brute", "Coûte des PV"]
        },
        R: {
          deb: ["Tu ne peux plus être immobilisé tant que tu attaques. Lance-le quand l'ennemi va t'immobiliser, puis fonce sur leur carry.", "Le lancer et ne plus attaquer : il s'arrête, colle ta cible."],
          adv: ["«Ragnarok» : immunité aux [[CC]] liée aux autos sur champion, armure et RM passives. Lance-le avant d'entrer sur la [[backline]].", "R sans cible proche : il expire, approche d'abord."],
          kw: ["R : impossible à immobiliser", "Tant que tu attaques"]
        }
      },
      links: {
        deb: "Hache <kbd>A</kbd> pour ralentir, <kbd>Z</kbd> pour le bouclier, puis attaques et <kbd>E</kbd>. Si l'ennemi va t'immobiliser, <kbd>R</kbd>.",
        adv: "A → Z → autos → E → A ramassée. [[Teamfight]] : R → A → E sur le carry."
      },
      combos: [
        { n: 'Échange', k: 'A Z AA E', deb: "Hache, bouclier, attaque, frappe.", adv: "A → Z → auto → E." },
        { n: 'Poursuite', k: 'A A', deb: "Hache, ramasse, hache.", adv: "A → ramassage → A." },
        { n: 'Plongée', k: 'R A E', deb: "Ultime, hache, frappe.", adv: "R → A → E → autos." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Hache sur l'ennemi et ramasse-la."],
          ["Niveaux 4 à 6", "Échanges longs quand il a peu de PV."],
          ["Niveau 6", "Ultime pour ignorer ses immobilisations."],
          ["Après 14:00", "Fonce sur leur carry avec l'ultime."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] longs, [[lane bully]]."],
          ["6 à 14", "[[Roam]] et [[drake]]."],
          ["14 à 25", "R sur la [[backline]]."],
          ["25+", "[[Split push]] ou [[dive]] sur le carry."]
        ]
      },
      waves: [
        ["Pour échanger", "Hache quand il prend un sbire."],
        ["Après un kill", "Pousse et prends des plaques."],
        ["Contre un adversaire à distance", "Hache pour le ralentir."]
      ],
      spikes: {
        strong: "Niveaux 1 à 6, puis premier objet.",
        weak: "Contre les ennemis qui le tiennent à distance.",
        list: [["Niveau 3", "Échanges forts"], ["Niveau 6", "Impossible à immobiliser"], ["Premier objet", "Réduit l'armure", 3071], ["Deux objets", "Résistance", 3053]]
      },
      matchups: {
        hard: [
          ["Teemo", "Il te harcèle de loin et t'aveugle. Hache quand il s'approche de ses sbires."],
          ["Vayne", "Elle te tient à distance. Ultime pour ignorer sa poussée."],
          ["Quinn", "Elle te harcèle et s'enfuit. Hache pour la ralentir."],
          ["Kennen", "Ses dégâts de loin te harcèlent. Ultime contre son étourdissement."],
          ["Malphite", "Son armure réduit tes coups. Couperet noir et frappe brute."]
        ],
        easy: [
          ["Garen", "Tu gagnes les échanges longs : hache, bouclier, puis attaque jusqu'au bout."],
          ["Darius", "Bas en vie, tu le bats au contact : continue l'échange."],
          ["Sett", "Tes frappes brutes ignorent son bouclier : frappe à chaque recharge."],
          ["Nasus", "Il est faible tôt : hache pour l'empêcher de farmer."],
          ["Sion", "Il est lent : hache et attaque, puis recule de sa charge."]
        ]
      },
      synergy: [
        ["Lulu", "Ses boucliers et son ultime te gardent dans le combat."],
        ["Yuumi", "Elle te soigne pendant tes plongées."],
        ["Orianna", "Sa boule sur toi te donne vitesse et bouclier."],
        ["Janna", "Ses boucliers te gardent dans le combat."]
      ],
      builds: [
        ["Pour réduire l'armure", [3071], "Couperet noir : tes attaques réduisent l'armure."],
        ["Contre de gros dégâts", [3053, 6333], "Sterak et Danse de la mort."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."],
        ["Contre l'armure", [6694], "Rancune de Serylda : perce l'armure."]
      ],
      teamfight: "Attends que leurs immobilisations soient prêtes à tomber, puis ultime et fonce sur leur carry. Hache pour le ralentir, frappe brute, et continue à attaquer : ton ultime ne tient que si tu attaques.",
      mistakes: {
        deb: [
          ["Fuir quand tu es bas", "Tu es plus fort bas en vie : continue si l'ennemi est aussi bas."],
          ["Ne pas ramasser la hache", "La ramasser la recharge plus vite."],
          ["Ultime sans attaquer", "Il s'arrête si tu n'attaques pas."]
        ],
        adv: [
          ["Hache devant la cible", "Vise derrière pour la ramasser en avançant."],
          ["Z quand tu es plein", "Le bouclier est plus fort bas en vie."],
          ["R trop tôt", "Lance-le juste avant leur [[CC]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te tenir à distance.", "Ultime pour ignorer leurs immobilisations."],
          ["Ils vont réduire tes soins.", "Achète Sterak pour tenir."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Hache et ramassage."],
          ["Ils ont des tanks.", "Couperet noir."]
        ]
      },
      compact: {
        deb: {
          early: ["Hache puis ramasse", "Échanges longs", "Bas en vie : plus fort"],
          mid: ["Ultime contre immobilisations", "Fonce sur leur carry"],
          late: ["Ultime puis hache", "Continue d'attaquer"],
          keys: ["A : hache qui ralentit", "E : frappe brute", "R : impossible à immobiliser"]
        },
        adv: {
          early: ["Lane bully", "Trade long", "Couperet en premier"],
          mid: ["Roam et drake", "R sur la backline"],
          late: ["Dive sur le carry", "Split push"],
          keys: ["Hache derrière la cible", "Z bas en vie", "Sterak contre burst"]
        }
      }
    }
  }
};
