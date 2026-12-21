export default {
  id: 'Nunu',
  roles: {
    jungle: {
      identity: {
        deb: "Nunu et Willump forment un <b>tank</b> de jungle simple et solide. Willump <b>mord</b> les monstres pour les tuer vite et se soigner <kbd>A</kbd>, roule une <b>boule de neige géante</b> pour foncer sur une ligne <kbd>Z</kbd> et projette l'ennemi en l'air. Son ultime <kbd>R</kbd> crée un blizzard qui fait d'énormes dégâts s'il va jusqu'au bout.",
        adv: "Jungler tank de [[gank]] et de contrôle d'[[objectif]] : «Voracité» est un [[smite]] bis (énormes dégâts aux monstres) avec soin, «Boule de neige géante !» un [[engage]] de loin qui [[knock-up]], «Rafale de boules de neige» [[root]] après les impacts. «Zéro absolu» canalise un énorme [[slow]] puis des dégâts. Sa [[win condition]] : sécuriser [[drake]] et Héraut, et [[gank]] souvent."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:mid', 'wolf', 'blue', 'gromp', 'scut', 'drag'],
        deb: "Fais trois camps, puis roule ta boule de neige vers la ligne du milieu. Ensuite, finis tes camps et prends le crabe et le dragon.",
        adv: "[[Clear]] avec A sur le gros monstre, [[gank]] au niveau 3 avec Z depuis la rivière. Garde A pour sécuriser [[drake]] et [[crabe]] contre un [[steal]]."
      },
      spells: {
        P: {
          deb: ["Willump et un allié proche attaquent et courent plus vite. Ses attaques touchent aussi les ennemis autour.", "Oublier de rester près d'un allié en combat : reste à côté de ton carry."],
          adv: ["«Appel de Freljord» : AS et [[MS]] pour toi et un allié, dégâts de zone sur tes autos. Bonus pour ton [[carry]].", "Ignorer le bonus allié en [[teamfight]] : reste près de ton [[ADC]]."],
          kw: ["Vitesse pour un allié", "Attaques de zone"]
        },
        A: {
          deb: ["Willump mord un monstre, un sbire ou un champion. Sur les monstres, c'est énorme ; tu te soignes aussi.", "La garder pour un champion : elle sert surtout sur les monstres, utilise-la en jungle."],
          adv: ["«Voracité» : énormes dégâts aux monstres et sbires, soin. Avec Châtiment, tu sécurises tous les [[objectif]].", "A sur un champion à pleine vie : peu de dégâts, garde-la pour le soin."],
          kw: ["A : grosse morsure", "Énorme sur les monstres"]
        },
        Z: {
          deb: ["Willump roule une boule de neige qui grossit et accélère. Si elle touche un ennemi, il est projeté en l'air. Lance-la de loin vers une ligne pour la surprendre.", "La rouler en ligne droite visible depuis loin : l'ennemi s'écarte, passe par la rivière."],
          adv: ["«Boule de neige géante !» : [[engage]] de longue portée, [[knock-up]] et dégâts selon la taille. [[Gank]] depuis la rivière ou par-dessus un mur.", "Z lancée trop près : petite boule, peu de dégâts, lance-la de loin."],
          kw: ["Z : boule qui grossit", "Projette en l'air"]
        },
        E: {
          deb: ["Nunu lance des boules de neige ; après un moment, les champions touchés sont <b>immobilisés</b>. Lance-les juste après la grosse boule.", "La lancer et s'éloigner : l'immobilisation ne se fait pas, reste à portée."],
          adv: ["«Rafale de boules de neige» : trois lancers, puis [[root]] des champions touchés. Après Z, pour garder la cible.", "E sans toucher : pas de [[root]], vise après le [[knock-up]]."],
          kw: ["E : boules de neige", "Puis immobilise les touchés"]
        },
        R: {
          deb: ["Tu crées un blizzard qui ralentit fortement ; à la fin, il fait d'énormes dégâts. Reste immobile jusqu'au bout. Lance-le quand les ennemis ne peuvent pas sortir.", "Le lancer au milieu de l'équipe ennemie sans bouclier : tu meurs avant, attends leur immobilisation."],
          adv: ["«Zéro absolu» : canalisation, [[slow]] croissant, gros dégâts finaux, [[shield]] pendant. Avec un [[CC]] allié ou dans un passage étroit.", "R interrompue trop tôt : peu de dégâts, reste immobile."],
          kw: ["R : blizzard qui ralentit", "Énormes dégâts à la fin"]
        }
      },
      links: {
        deb: "Pour aider une ligne : <kbd>Z</kbd> roule de loin, l'ennemi est projeté, puis <kbd>E</kbd> pour l'immobiliser. Sur le dragon : <kbd>A</kbd> puis Châtiment pour le finir.",
        adv: "Z → E → A. [[Objectif]] : A + [[smite]]. [[Teamfight]] : R après un [[CC]] allié ou dans un passage."
      },
      combos: [
        { n: 'Gank', k: 'Z E', deb: "Boule de neige, puis boules qui immobilisent.", adv: "Z → E → A." },
        { n: 'Objectif', k: 'A', deb: "Morsure puis Châtiment.", adv: "A + [[smite]]." },
        { n: 'Combat', k: 'E R', deb: "Immobilise, puis blizzard.", adv: "E → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Trois camps, puis boule de neige vers le milieu."],
          ["Niveaux 4 à 6", "Prends le crabe et le dragon avec la morsure."],
          ["Niveau 6", "Blizzard dans les combats groupés."],
          ["Après 14:00", "Balises et contrôle des objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Gank]] niveau 3, [[crabe]]."],
          ["6 à 14", "[[Drake]] et Héraut sécurisés."],
          ["14 à 25", "[[Vision]] et [[engage]] Z."],
          ["25+", "R dans les passages étroits."]
        ]
      },
      pathing: [
        ["Si une ligne a avancé", "Roule ta boule depuis la rivière."],
        ["Avant un dragon", "Garde la morsure et Châtiment."],
        ["Si tu es en retard", "Protège ton carry et sécurise les objectifs."]
      ],
      spikes: {
        strong: "Niveau 3, puis niveau 6.",
        weak: "Contre les junglers de duel tôt.",
        list: [["Niveau 3", "Premier gank"], ["Niveau 6", "Blizzard"], ["Premier objet", "Brûlure magique", 6653], ["Deux objets", "Sorts qui ralentissent", 3116]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il gagne les duels tôt et vole tes camps. Joue près de tes lignes et ne le défie pas seul."],
          ["Kindred", "Elle te gagne en duel et vole tes camps. Suis tes lignes et sécurise les objectifs."],
          ["Graves", "Ses dégâts au contact sont trop forts tôt. Évite-le et va aider les lignes."],
          ["Elise", "Elle gank plus tôt et plus fort. Couvre ta ligne la plus faible."],
          ["Nidalee", "Elle vole tes camps et te harcèle. Balises dans ta jungle."]
        ],
        easy: [
          ["MasterYi", "Il a besoin de temps : ta boule et ton blizzard l'arrêtent."],
          ["Karthus", "Il est fragile et lent : boule de neige sur lui."],
          ["Shyvana", "Elle ne gank pas tôt : tu prends l'avance sur les objectifs."],
          ["Amumu", "Tu prends tes objectifs plus vite avec la morsure."],
          ["Evelynn", "Elle attend son niveau 6 : prends le dragon avant."]
        ]
      },
      synergy: [
        ["Kaisa", "Ta passive lui donne de la vitesse : elle colle la cible."],
        ["Jinx", "Ta passive et ta protection la gardent en vie."],
        ["Amumu", "Son ultime fige les ennemis : ton blizzard fait tous ses dégâts."],
        ["Orianna", "Son ultime regroupe les ennemis dans ton blizzard."]
      ],
      builds: [
        ["Pour plus de dégâts", [6653], "Tourment de Liandry : brûlure sur ceux que tu ralentis."],
        ["Pour ralentir", [3116], "Sceptre de Rylai : tes sorts ralentissent."],
        ["Contre des dégâts physiques", [3068], "Égide solaire : armure et dégâts de zone."],
        ["Contre des plongeurs", [3157], "Sablier de Zhonya : pendant ton blizzard, tu deviens intouchable."],
        ["Contre des mages", [4401], "Force de la nature."]
      ],
      teamfight: "Roule ta boule de neige sur leur carry pour engager, puis boules de neige pour l'immobiliser. Lance le blizzard quand ils sont immobilisés ou dans un passage étroit. Garde la morsure pour le dragon ou le baron.",
      mistakes: {
        deb: [
          ["Blizzard au milieu sans protection", "Lance-le quand ils sont immobilisés."],
          ["Boule lancée de trop près", "Elle grossit en roulant : lance-la de loin."],
          ["Morsure gâchée avant le dragon", "Garde-la pour le finir avec Châtiment."]
        ],
        adv: [
          ["Défier un jungler de duel", "Tu gagnes en [[gank]], pas en duel."],
          ["R interrompue", "Reste immobile jusqu'au bout."],
          ["Oublier la [[vision]]", "Tu contrôles les [[objectif]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont voler tes camps.", "Balises et aide les lignes."],
          ["Ils vont sortir de ton blizzard.", "Lance-le après une immobilisation."]
        ],
        adv: [
          ["Ils ont un jungler de duel.", "[[Gank]] plutôt que duel."],
          ["Ils ont des mages.", "Force de la nature."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps puis boule", "Crabe et dragon", "Morsure sur les monstres"],
          mid: ["Blizzard en combat", "Balises aux objectifs"],
          late: ["Boule sur leur carry", "Blizzard après immobilisation"],
          keys: ["Z : boule qui grossit", "A : grosse morsure", "R : blizzard à la fin"]
        },
        adv: {
          early: ["Gank niveau 3", "Clear avec A", "Crabe sécurisé"],
          mid: ["Drake et Héraut", "Liandry en premier"],
          late: ["R dans les passages", "Zhonya pendant R"],
          keys: ["A plus Smite", "E après Z", "Passive pour ton carry"]
        }
      }
    }
  }
};
