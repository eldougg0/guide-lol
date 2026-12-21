export default {
  id: 'Nocturne',
  roles: {
    jungle: {
      identity: {
        deb: "Nocturne est un <b>chasseur</b> qui fond sur ses ennemis. Son ultime <kbd>R</kbd> <b>plonge la carte dans le noir</b> pour l'équipe ennemie, puis le fait voler jusqu'à un ennemi, même de très loin. Son bouclier <kbd>Z</kbd> bloque un sort, et son cauchemar <kbd>E</kbd> <b>terrifie</b> l'ennemi qui reste près de lui.",
        adv: "Jungler [[assassin]] et [[dive]] : «Crépuscule» laisse une traînée ([[MS]], AD, traverse les unités), «Linceul des ténèbres» bloque un sort et double l'AS, «Horreur indicible» terrifie après une laisse. «Paranoïa» réduit la vision ennemie et lance un saut à très longue portée. Sa [[win condition]] : R sur un carry isolé ou une ligne poussée, dès le niveau 6."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut', 'drag'],
        deb: "Fais tous tes camps rapidement jusqu'au niveau 6, puis utilise ton ultime pour aider une ligne où un ennemi est bas.",
        adv: "Tous les camps rapide (A et passif), puis [[crabe]]. Au niveau 6, regarde la carte : R sur la cible isolée ou la ligne la plus poussée."
      },
      spells: {
        P: {
          deb: ["Toutes les quelques secondes, ta prochaine attaque frappe tous les ennemis autour et te soigne. Tes attaques réduisent l'attente.", "Oublier ce soin dans les camps : attaque sans arrêt pour le relancer."],
          adv: ["«Lames d'ombre» : auto de zone + soin à intervalle, réduit par les autos. Ton [[clear]] et ton [[sustain]].", "Changer de camp avant le coup de zone : finis avec lui."],
          kw: ["Attaque de zone", "Te soigne un peu"]
        },
        A: {
          deb: ["Tu lances une lame qui laisse une traînée noire : dedans, tu cours plus vite et frappes plus fort. Lance-la vers l'ennemi pour le rattraper.", "La lancer dans le vide : vise l'ennemi pour la traînée."],
          adv: ["«Crépuscule» : [[skillshot]], traînée de [[MS]] et AD, traversée des unités. Pour rattraper et poursuivre.", "A ratée : pas de poursuite, vise devant la cible."],
          kw: ["A : lame et traînée", "Cours plus vite dedans"]
        },
        Z: {
          deb: ["Tu crées un bouclier qui <b>bloque un sort</b> ennemi. S'il en bloque un, tu attaques encore plus vite. Lance-le juste avant leur immobilisation.", "Le lancer trop tôt : il disparaît, attends leur sort."],
          adv: ["«Linceul des ténèbres» : bouclier de sort court, AS doublée au blocage. Bloque le [[CC]] clé (crochet, étourdissement).", "Z en avance : la cible attend la fin, lance-le au dernier moment."],
          kw: ["Z : bloque un sort", "Puis attaque plus vite"]
        },
        E: {
          deb: ["Tu poses un cauchemar sur un ennemi : s'il reste près de toi quelques secondes, il est <b>terrifié</b> et ne peut plus rien faire.", "Le lancer sur un ennemi qui va s'éloigner : lance la lame pour le suivre."],
          adv: ["«Horreur indicible» : laisse qui terrifie si la cible reste à portée. Avec A pour la [[MS]], la cible ne sort pas.", "E sans A : la cible sort de la laisse, suis-la."],
          kw: ["E : laisse de cauchemar", "Reste près : terrifié"]
        },
        R: {
          deb: ["Toute l'équipe ennemie voit moins loin, et ne voit plus ses alliés. Puis tu peux voler jusqu'à un ennemi, même de très loin. Utilise-le sur un ennemi seul ou bas.", "Voler sur un ennemi entouré de ses alliés : vise un ennemi seul."],
          adv: ["«Paranoïa» : réduction de vision ennemie, puis saut à très longue portée. Sur une cible isolée, ou pour [[dive]] avec une ligne.", "R sans suivi allié : tu meurs, préviens ton équipe."],
          kw: ["R : noir puis saut", "Vise un ennemi seul"]
        }
      },
      links: {
        deb: "Ultime <kbd>R</kbd> sur un ennemi seul. À l'arrivée : <kbd>E</kbd> sur lui, <kbd>A</kbd> pour le suivre, et <kbd>Z</kbd> si il lance un sort pour t'immobiliser.",
        adv: "R → E → A → autos ; Z en réponse à leur [[CC]]. [[Gank]] sans R : A → E → Z."
      },
      combos: [
        { n: 'Prise', k: 'R E A', deb: "Ultime, cauchemar, lame.", adv: "R → E → A → Z." },
        { n: 'Gank', k: 'A E', deb: "Lame, cauchemar.", adv: "A → E → autos." },
        { n: 'Blocage', k: 'Z', deb: "Bouclier contre leur sort.", adv: "Z sur le [[CC]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps vite."],
          ["Niveaux 4 à 6", "Prends le crabe, continue les camps."],
          ["Niveau 6", "Ultime sur un ennemi seul."],
          ["Après 14:00", "Ultime au début des combats sur leur carry."]
        ],
        adv: [
          ["0 à 6", "Tous les camps, [[crabe]]."],
          ["6 à 14", "R sur les lignes, [[drake]]."],
          ["14 à 25", "R pour [[pick]] avant les [[objectif]]."],
          ["25+", "R sur le carry isolé."]
        ]
      },
      pathing: [
        ["Au niveau 6", "Regarde la carte et vole sur la cible la plus basse."],
        ["Si une ligne a une cible isolée", "R dessus."],
        ["Si tu es en retard", "Fais tes camps et R pour aider les combats."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Avant le niveau 6.",
        list: [["Niveau 6", "Saut de très loin"], ["Premier objet", "Vitesse et létalité", 3142], ["Deux objets", "Gros dégâts", 6692], ["Trois objets", "Contre les tanks", 3071]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il est plus fort que toi avant ton niveau 6 et envahit tes camps. Évite-le et fais tes camps de l'autre côté."],
          ["Elise", "Elle gank avant toi et son cocon passe si ton bouclier est utilisé. Couvre tes lignes et garde le bouclier pour le cocon."],
          ["XinZhao", "Il gagne les duels tôt. Ne le défie pas avant le niveau 6."],
          ["Kindred", "Elle te gagne en duel et sa zone empêche ton kill. Vole sur une autre cible quand sa zone est prête."],
          ["Rammus", "Son armure te bloque et sa provocation te punit. Vole sur les autres ennemis, pas sur lui."]
        ],
        easy: [
          ["Karthus", "Il est fragile et seul dans sa jungle : vole sur lui au niveau 6."],
          ["MasterYi", "Ton bouclier bloque son assaut, et ta terreur l'arrête : gagne le duel."],
          ["Shyvana", "Elle est faible tôt : vole ses camps."],
          ["Lillia", "Elle est fragile au contact : cauchemar et lame pour la suivre."],
          ["Amumu", "Ton bouclier bloque son bandage : il ne peut pas te toucher."]
        ]
      },
      synergy: [
        ["TwistedFate", "Son ultime et le tien arrivent ensemble sur une ligne isolée."],
        ["Shen", "Il vole avec son ultime sur la cible que tu attaques."],
        ["Galio", "Il te suit avec son ultime quand tu voles sur une cible."],
        ["Leona", "Elle immobilise la cible : ton ultime arrive sans risque."]
      ],
      builds: [
        ["Pour plonger vite", [3142], "Lame spectre de Youmuu : vitesse pour suivre ton ultime."],
        ["Pour tuer en un combo", [6692], "Éclipse : plus de dégâts et un bouclier."],
        ["Contre les tanks", [3071], "Couperet noir : réduit leur armure."],
        ["Pour tenir au milieu", [3053], "Gage de Sterak : bouclier quand tu es bas."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."]
      ],
      teamfight: "Lance ton ultime au début du combat : l'équipe ennemie voit mal. Vole sur leur carry, cauchemar dessus et lame pour le suivre. Garde ton bouclier pour l'immobilisation qu'ils lanceront sur toi.",
      mistakes: {
        deb: [
          ["Voler sur un ennemi entouré", "Vise un ennemi seul ou ton équipe doit suivre."],
          ["Bouclier lancé trop tôt", "Il dure peu : lance-le quand leur sort part."],
          ["Aider les lignes avant le niveau 6", "Fais tes camps : ton ultime est ton vrai gank."]
        ],
        adv: [
          ["E sans A", "Suis la cible avec la traînée pour la terreur."],
          ["R sans regarder la carte", "Vise la cible isolée ou la ligne poussée."],
          ["Oublier le [[crabe]]", "Ton [[tempo]] avant le niveau 6."]
        ]
      },
      enemy: {
        deb: [
          ["Ils restent groupés.", "Ultime au début du combat, quand ils voient mal."],
          ["Ils vont t'immobiliser à l'arrivée.", "Bouclier au moment de leur sort."]
        ],
        adv: [
          ["Ils ont des tanks.", "Couperet noir, et vise leurs carrys."],
          ["Ils ont de la vision.", "R quand leurs balises sont loin."]
        ]
      },
      compact: {
        deb: {
          early: ["Camps vite", "Crabe après", "Attends le niveau 6"],
          mid: ["Ultime sur ennemi seul", "Cauchemar puis lame"],
          late: ["Ultime sur leur carry", "Bloque leur sort"],
          keys: ["R : noir puis saut", "E : laisse de cauchemar", "Z : bloque un sort"]
        },
        adv: {
          early: ["Tous les camps vite", "Crabe après les camps", "Youmuu en premier"],
          mid: ["R sur les lignes", "Drake avec R"],
          late: ["Pick avant objectif", "R sur carry isolé"],
          keys: ["Z sur le CC clé", "A pour la poursuite", "Couperet contre tanks"]
        }
      }
    }
  }
};
