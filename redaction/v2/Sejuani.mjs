export default {
  id: 'Sejuani',
  roles: {
    jungle: {
      identity: {
        deb: "Sejuani est une <b>tank</b> sur un sanglier. Elle <b>charge</b> pour projeter les ennemis en l'air <kbd>A</kbd>, frappe pour les <b>geler</b> <kbd>Z</kbd>, et quand ses alliés au contact les frappent aussi, ils finissent <b>étourdis</b> <kbd>E</kbd>. Son ultime <kbd>R</kbd> lance des bolas qui <b>gèlent</b> un ennemi.",
        adv: "Jungler tank d'[[engage]] : «Fureur du nord» armure/RM et immunité aux [[slow]] hors combat, dégâts bonus sur les cibles [[stun]]. «Assaut arctique» [[knock-up]] en ligne, «Colère de l'hiver» [[slow]] et Givre. «Permafrost» [[stun]] à 4 cumuls de Givre (posés aussi par les alliés de mêlée). «Prison de glace» [[stun]] longue portée. Sa [[win condition]] : [[engage]] avec une équipe de mêlée."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'gank:top', 'scut', 'drag'],
        deb: "Fais tous tes camps, puis aide une ligne avec un allié de mêlée : il pose aussi du givre pour ton étourdissement.",
        adv: "Clear complet, puis [[gank]] sur une ligne de mêlée (Givre posé par l'allié). Prends le [[crabe]], prépare le [[drake]]."
      },
      spells: {
        P: {
          deb: ["Hors combat, tu as plus de résistance et tu n'es pas ralentie. Tes coups sur un ennemi étourdi font très mal.", "Ignorer le bonus sur les ennemis étourdis : frappe-les tout de suite."],
          adv: ["«Fureur du nord» : Armure de glace hors combat, fracas sur les cibles [[stun]].", "Oublier le fracas après E : auto sur la cible gelée."],
          kw: ["Solide hors combat", "Fracasse les étourdis"]
        },
        A: {
          deb: ["Tu charges droit devant et projettes en l'air les ennemis sur ton chemin. Tu t'arrêtes sur le premier champion.", "Charger à travers les sbires vers un champion loin : vise un chemin libre."],
          adv: ["«Assaut arctique» : [[knock-up]] en ligne, s'arrête au premier champion. Ton [[engage]] principal.", "A sans suite : garde Z et E prêts."],
          kw: ["A : charge et soulève", "S'arrête au champion"]
        },
        Z: {
          deb: ["Deux coups de masse qui ralentissent et posent du givre.", "La lancer loin des ennemis : approche d'abord."],
          adv: ["«Colère de l'hiver» : [[slow]] et Givre, ton [[clear]].", "Z hors portée : charge d'abord."],
          kw: ["Z : coups de masse", "Pose du givre"]
        },
        E: {
          deb: ["Quand un ennemi a assez de givre (toi et tes alliés au contact), tu le <b>gèles</b> et l'étourdis.", "La lancer sans givre plein : frappe encore avant."],
          adv: ["«Permafrost» : [[stun]] à 4 Givre, posé par tes autos, Z et les autos alliées de mêlée.", "E sans cumuls : pose le Givre avant."],
          kw: ["E : gèle l'ennemi", "Givre plein requis"]
        },
        R: {
          deb: ["Tu lances des bolas loin : le premier champion touché est <b>gelé</b> et ceux autour sont ralentis. Ton engagement de loin.", "Le lancer sur un tank : vise leur carry."],
          adv: ["«Prison de glace» : [[stun]] longue portée, [[slow]] de zone. Sur le carry, puis A pour entrer.", "R ratée sur les sbires : vise par un angle libre."],
          kw: ["R : bolas qui gèlent", "De loin"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> pour charger, <kbd>Z</kbd> pour poser du givre, puis <kbd>E</kbd> pour geler. Ton ultime <kbd>R</kbd> engage de loin.",
        adv: "R → A → Z → E. [[Gank]] : A → Z → E avec allié de mêlée."
      },
      combos: [
        { n: 'Gank', k: 'A Z E', deb: "Charge, coups, gel.", adv: "A → Z → E." },
        { n: 'Engagement', k: 'R A', deb: "Bolas, puis charge.", adv: "R → A → Z → E." },
        { n: 'Camp', k: 'Z E', deb: "Coups, gel.", adv: "Z → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps, puis aide une ligne de mêlée."],
          ["Niveaux 4 à 6", "Prends le crabe et le dragon."],
          ["Niveau 6", "Bolas sur leur carry."],
          ["Après 14:00", "Engage avec ton équipe."]
        ],
        adv: [
          ["0 à 6", "Clear complet, [[gank]] mêlée."],
          ["6 à 14", "R [[gank]], [[drake]]."],
          ["14 à 25", "[[Engage]] et [[vision]]."],
          ["25+", "R sur le carry."]
        ]
      },
      pathing: [
        ["Si une ligne a un allié de mêlée", "Aide-la en priorité."],
        ["Avant un dragon", "Garde l'ultime."],
        ["Si tu es en retard", "Protège ton carry avec les bolas."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Avant le niveau 6 contre les junglers de duel.",
        list: [["Niveau 6", "Bolas qui gèlent"], ["Premier objet", "PV en plus", 3084], ["Deux objets", "Très solide", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il gagne les duels tôt et vole tes camps. Joue près de tes lignes et attends ton niveau 6."],
          ["Graves", "Il te bat en duel tôt et fait ses camps vite. Aide les lignes au lieu de le défier."],
          ["Kindred", "Elle te harcèle de loin et vole tes camps. Gank plutôt que duel."],
          ["Nidalee", "Elle vole tes camps et te harcèle. Balises dans ta jungle."],
          ["Elise", "Elle gank plus tôt que toi. Couvre la ligne qu'elle vise."]
        ],
        easy: [
          ["MasterYi", "Ton gel et tes bolas arrêtent son assaut : garde E pour lui."],
          ["Karthus", "Il est fragile et seul : charge-le dans sa jungle."],
          ["Shyvana", "Elle est lente à aider tôt : prends l'avance sur les lignes."],
          ["Amumu", "Tu fais tes camps aussi vite et gank mieux avec un allié de mêlée."],
          ["Evelynn", "Elle attend son niveau 6 : prends le dragon avant."]
        ]
      },
      synergy: [
        ["Yasuo", "Ta charge soulève : il enchaîne son ultime."],
        ["Darius", "Ses coups posent du givre : ton gel arrive vite."],
        ["Leona", "Elle immobilise : tes coups fracassent les étourdis."],
        ["Kaisa", "Elle saute sur les ennemis gelés."]
      ],
      builds: [
        ["Pour les PV", [3084], "Cœuracier : plus de PV à chaque combat."],
        ["Pour tenir", [6665], "Jak'Sho : très solide dans les combats longs."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte épineuse et Coques en acier."],
        ["Contre des mages", [4401], "Force de la nature."]
      ],
      teamfight: "Lance tes bolas sur leur carry pour engager, puis charge au milieu. Coups de masse et gel sur ceux que tes alliés de mêlée frappent aussi. Reste devant ton équipe.",
      mistakes: {
        deb: [
          ["Charger à travers les sbires", "Tu t'arrêtes ailleurs : vise un chemin libre."],
          ["Gel sans givre plein", "Pose du givre avant avec tes coups."],
          ["Bolas sur un tank", "Vise leur carry."]
        ],
        adv: [
          ["[[Gank]] une ligne à distance", "Ton allié de mêlée pose le Givre."],
          ["Oublier le fracas", "Frappe la cible étourdie."],
          ["R ratée", "Vise depuis le brouillard."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Balises et aide les lignes."],
          ["Ils jouent groupés.", "Bolas et charge au milieu."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Hors combat, pas de [[slow]] : approche."],
          ["Ils ont des mages.", "Force de la nature."]
        ]
      },
      compact: {
        deb: {
          early: ["Camps puis aide", "Charge, coups, gel", "Avec un allié de mêlée"],
          mid: ["Bolas sur leur carry", "Crabe et dragon"],
          late: ["Engage avec ton équipe", "Gèle leur carry"],
          keys: ["A : charge et soulève", "E : gèle l'ennemi", "R : bolas qui gèlent"]
        },
        adv: {
          early: ["Gank ligne mêlée", "Cœuracier en premier", "Crabe après le gank"],
          mid: ["R pour ganker", "Drake après le gank"],
          late: ["R sur le carry", "Engage avec mêlée"],
          keys: ["Givre des alliés", "Fracas sur stun", "Jak'Sho pour tenir"]
        }
      }
    }
  }
};
