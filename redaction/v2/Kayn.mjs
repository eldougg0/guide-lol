export default {
  id: 'Kayn',
  roles: {
    jungle: {
      identity: {
        deb: "Kayn est un jungler qui <b>traverse les murs</b> avec <kbd>E</kbd>. En frappant des champions, il remplit une jauge : ensuite il choisit une forme. La forme <b>rouge</b> (Rhaast) le soigne et le rend solide ; la forme <b>bleue</b> (Assassin de l'ombre) fait de gros dégâts sur une cible. Son ultime <kbd>R</kbd> le <b>cache dans un ennemi</b>.",
        adv: "Jungler à deux formes : «Faux des Darkin» se charge en touchant des champions ; Rhaast ([[sustain]], dégâts selon les PV max) contre les équipes de mêlée, Assassin de l'ombre ([[burst]], vision des murs) contre les équipes à distance. «Passe-muraille» offre des [[gank]] imprévisibles par les murs. Sa [[win condition]] : [[farm]] et toucher des champions pour sa forme, puis [[skirmish]] avec R comme esquive."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Fais tous tes camps en commençant par le Red. Ensuite, aide une ligne en passant à travers un mur avec <kbd>E</kbd>.",
        adv: "[[Full clear]] Red → Blue, puis [[gank]] par les murs avec E. Chaque sort qui touche un champion charge la forme : les [[gank]] et [[skirmish]] tôt l'accélèrent."
      },
      spells: {
        P: {
          deb: ["Quand tu frappes des champions, une jauge se remplit. Une fois pleine, tu choisis : rouge pour être solide et te soigner, bleu pour faire de gros dégâts.", "Rester dans ta jungle sans toucher de champion : ta jauge ne monte pas."],
          adv: ["«Faux des Darkin» : orbes rouges (mêlée touchée) ou bleues (distance touchée). Rhaast : soin sur dégâts de sorts, dégâts selon PV max. Assassin de l'ombre : [[burst]] bonus en ouverture et passage plus long par les murs.", "Choisir la forme sans regarder leur équipe."],
          kw: ["Jauge : choisis forme", "Rouge solide, bleu fort"]
        },
        A: {
          deb: ["Tu fonces un peu puis tu frappes autour de toi. Utilise-le pour nettoyer les camps et pour finir un ennemi.", "L'utiliser pour entrer au milieu d'eux : il va peu loin."],
          adv: ["«Moisson cruelle» : dash court + zone. [[Clear]], suivi de cible, et en Rhaast, dégâts selon les PV max.", "A pour engager : tu gâches ton suivi."],
          kw: ["A : fonce et frappe", "Pour les camps"]
        },
        Z: {
          deb: ["Tu frappes en ligne devant toi : dégâts et ralentissement. En forme rouge, ça <b>projette en l'air</b>.", "Le lancer en bougeant : vise bien la ligne."],
          adv: ["«Entaille sombre» : ligne de [[slow]] ; Rhaast la rend [[knock-up]], Assassin de l'ombre la lance à distance sans bloquer ton mouvement.", "Z à côté de la cible : rate la ligne."],
          kw: ["Z : ralentit en ligne", "Rouge : projette"]
        },
        E: {
          deb: ["Tu peux <b>traverser les murs</b> pendant quelques secondes, plus vite. Pour aller aider une ligne par un chemin inattendu, ou pour fuir.", "Rester dans un mur trop longtemps : à la fin, tu es repoussé."],
          adv: ["«Passe-muraille» : traversée du terrain, [[MS]] bonus et soin en sortant de combat. Chemins de [[gank]] inédits et fuites par les murs.", "E sans plan de sortie : tu ressors au mauvais endroit."],
          kw: ["E : traverse les murs", "Pour gank ou fuir"]
        },
        R: {
          deb: ["Tu te caches à l'intérieur d'un ennemi que tu as touché récemment, puis tu ressors en faisant de gros dégâts. Pendant ce temps, on ne peut pas te toucher.", "Le garder trop longtemps : il sert aussi à esquiver un gros sort."],
          adv: ["«Intrusion obscure» : intouchable dans un champion touché récemment, sortie avec dégâts (Rhaast : soin ; Assassin de l'ombre : portée plus grande). Esquive de [[burst]] et finisseur.", "R trop tôt : tu perds ton esquive."],
          kw: ["R : cache-toi dedans", "Ressors avec dégâts"]
        }
      },
      links: {
        deb: "Passe par un mur avec <kbd>E</kbd>, ralentis avec <kbd>Z</kbd>, finis avec <kbd>A</kbd>. Si un gros sort arrive, <kbd>R</kbd> pour te cacher.",
        adv: "E par le mur → Z ([[slow]]) → A → autos → R en finisseur ou en esquive."
      },
      combos: [
        { n: 'Gank', k: 'E Z A', deb: "Mur, ralentissement, attaque.", adv: "E → Z → A." },
        { n: 'Esquive', k: 'R', deb: "Cache-toi dans l'ennemi.", adv: "R au moment du [[burst]]." },
        { n: 'Rhaast', k: 'Z A R', deb: "Projette, frappe, ultime soignant.", adv: "Z [[knock-up]] → A → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tous tes camps."],
          ["Niveaux 4 à 6", "Aide une ligne par un mur."],
          ["Forme choisie", "Rouge contre les combattants, bleu contre les tireurs."],
          ["Après 14:00", "Ultime pour esquiver et finir."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[gank]] par les murs."],
          ["6 à 14", "Charger la forme en [[skirmish]]."],
          ["14 à 25", "[[Pick]] et [[flank]]."],
          ["25+", "R en esquive dans les [[teamfight]]."]
        ]
      },
      pathing: [
        ["Ligne poussée avec un mur à côté", "[[Gank]] par le mur : ils ne te voient pas venir."],
        ["Avant ta forme", "Touche des champions en [[skirmish]] pour charger."],
        ["Contre un jungler d'[[invade]]", "Fuis par les murs plutôt que te battre."]
      ],
      spikes: {
        strong: "Ta forme choisie, puis après deux objets.",
        weak: "Avant ta forme, contre les junglers forts tôt.",
        list: [["Niveau 6", "Ultime"], ["Forme", "Rouge ou bleue"], ["Premier objet", "Vitesse et dégâts", 3142], ["Deux objets", "Bouclier et dégâts", 6692]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il te bat avant ta forme et envahit. Fuis par les murs et [[farm]] du côté opposé."],
          ["Elise", "Elle gank tôt et te gagne en duel. Contre-[[gank]] près de ses cibles."],
          ["Nidalee", "Elle vole tes camps et te harcèle. Ne la poursuis pas : [[farm]] et charge ta forme sur les lignes."],
          ["Graves", "Il te tue de près tôt. Combats seulement avec ta forme."],
          ["Kindred", "Elle te fuit et tue de loin. Passe par les murs pour la surprendre."]
        ],
        easy: [
          ["Amumu", "Lent tôt : [[farm]] et gank avant lui."],
          ["Sejuani", "Elle [[farm]] : [[gank]] par les murs pendant son clear."],
          ["Maokai", "Pas de dégâts tôt : passe ses lignes."],
          ["Karthus", "Fragile : ton Assassin de l'ombre le tue."],
          ["Zac", "Solide mais lent : Rhaast le bat en combat long."]
        ]
      },
      synergy: [
        ["Galio", "Son ultime le fait atterrir sur ta ligne : tu arrives par le mur pendant sa provocation, la cible ne fuit pas."],
        ["Orianna", "Sa boule sur toi quand tu sors du mur : son ultime part au milieu de leur équipe."],
        ["Amumu", "Son ultime fige leur groupe : ta forme bleue tue la cible avant qu'elle bouge."],
        ["Leona", "Son [[engage]] immobilise la cible : ton Z en ligne et ton A touchent à coup sûr."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : en forme rouge, tu tiens au contact pendant ton soin."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : on t'arrête moins quand tu sors du mur."],
        ["Contre de l'armure en forme bleue", [6694], "Rancune de Serylda : tes sorts traversent leur armure et ralentissent."],
        ["Contre des tanks en forme rouge", [3071], "Couperet noir : réduit leur armure pendant ton combat long."]
      ],
      teamfight: "Attends sur le côté ou dans un mur. Entre quand leurs sorts sont utilisés. En rouge, va au milieu et soigne-toi ; en bleu, vise leur carry isolé. Ultime pour esquiver le gros sort ou pour finir.",
      mistakes: {
        deb: [
          ["Choisir la mauvaise forme", "Regarde leur équipe : rouge s'ils sont surtout au corps à corps, bleu s'ils tirent de loin."],
          ["Rester trop longtemps dans un mur", "À la fin du sort, tu es repoussé : ressors avant."],
          ["Gâcher l'ultime au début du combat", "Il te rend intouchable : garde-le pour esquiver leur gros sort."]
        ],
        adv: [
          ["Ne pas charger la forme", "Sans [[gank]] ni [[skirmish]], tu restes sans forme : touche des champions tôt."],
          ["A pour engager", "Il va peu loin : garde-le pour suivre la cible ralentie."],
          ["[[Gank]] par le chemin normal", "Ton avantage est le mur : choisis la ligne qui en a un à côté."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont surveiller tes entrées de jungle.", "Passe par les murs pour éviter leurs balises."],
          ["Ils vont t'immobiliser à l'arrivée.", "Ultime dans un ennemi pour esquiver, puis ressors."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Mercure, et entre après leur [[engage]]."],
          ["Ils ont un jungler d'[[invade]].", "[[Track]] son départ et fuis par les murs plutôt que de te battre."]
        ]
      },
      compact: {
        deb: {
          early: ["Fais tous tes camps", "Gank par un mur", "Touche des champions"],
          mid: ["Choisis ta forme", "Rouge ou bleu"],
          late: ["Entre après leurs sorts", "Ultime pour esquiver"],
          keys: ["E : traverse les murs", "Z : ralentit", "R : cache-toi"]
        },
        adv: {
          early: ["Full clear Red", "Gank par les murs", "Charge la forme"],
          mid: ["Youmuu en premier", "Skirmish pour charger"],
          late: ["Pick et flank", "R en esquive"],
          keys: ["Rhaast contre mêlée", "Ombre contre distance", "Mercure contre CC"]
        }
      }
    }
  }
};
