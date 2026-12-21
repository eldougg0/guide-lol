export default {
  id: 'Bard',
  roles: {
    support: {
      identity: {
        deb: "Bard est un support <b>voyageur</b> : il quitte souvent sa ligne pour ramasser des <b>carillons</b> (petites cloches dorées sur la carte) qui le rendent plus fort. Il peut ouvrir un <b>portail à travers les murs</b> <kbd>E</kbd> et figer tout le monde dans le temps avec son ultime <kbd>R</kbd>.",
        adv: "Support de [[roam]] : «Instinct du voyageur» le récompense pour chaque carillon ramassé, «Route magique» crée des raccourcis à travers les murs, et «Destin tempéré» met en stase tout ce qui est dans la zone (alliés, ennemis, tours). Sa [[win condition]] : [[roam]] tôt avec le jungler, créer des [[pick]] avec «Lien cosmique» contre les murs, et retourner les combats avec R."
      },
      spells: {
        P: {
          deb: ["Des carillons apparaissent sur la carte. Marche dessus pour les ramasser : ils te rendent plus fort et tes petits esprits (les Meeps) frappent plus fort avec tes attaques.", "Rester toute la partie en bas : tu n'as pas de carillons, et Bard reste faible."],
          adv: ["«Instinct du voyageur» : carillons pour la puissance et les Meeps, qui ajoutent des dégâts, puis une zone et un [[slow]] à tes autos. Ramasse les carillons sur le chemin d'un [[roam]] ou d'une rotation de vision.", "Partir ramasser trop tôt en laissant ton ADC seul contre deux : il perd la vague et parfois sa vie. Pars quand la vague est sous sa tour."],
          kw: ["Ramasse les carillons", "Carillons sur le chemin"]
        },
        A: {
          deb: ["Tu tires une boule qui ralentit le premier ennemi touché. Si elle continue et touche un <b>mur</b> ou un <b>second ennemi</b>, ils sont <b>étourdis</b>.", "Tirer sans mur ni second ennemi derrière : tu ralentis seulement."],
          adv: ["«Lien cosmique» : [[slow]] sur la première cible, [[stun]] si le projectile touche ensuite un mur ou un deuxième ennemi. Vise l'ADC ennemi aligné avec son support, ou quand il recule près d'un mur.", "Le lancer au milieu de la ligne ouverte : pas de mur, pas de [[stun]]."],
          kw: ["A contre un mur", "Deux ennemis alignés"]
        },
        Z: {
          deb: ["Tu poses un petit sanctuaire qui <b>soigne</b> et accélère le premier allié qui le touche. Il est plus fort après quelques secondes.", "Le poser sous les pieds d'un allié tout de suite : le soin est faible. Pose-le un peu avant."],
          adv: ["«Don du gardien» : soin et [[MS]] qui montent en puissance. Pose-les sur le chemin de [[back]] de ton ADC ou dans la rivière avant un objectif.", "Les poser au hasard : un ennemi ne peut pas les prendre, mais tes alliés les ignorent s'ils ne les voient pas."],
          kw: ["Sanctuaire : soin et vitesse", "Pose-le à l'avance"]
        },
        E: {
          deb: ["Tu ouvres un portail dans un mur. Toi et tes alliés (et même les ennemis) pouvez passer à travers pour aller vite de l'autre côté.", "L'ouvrir en fuyant devant un ennemi rapide : il peut le prendre aussi et te suivre."],
          adv: ["«Route magique» : couloir à sens unique à travers le terrain, emprunté par tous. Ouvre-le pour un [[roam]] rapide ou pour amener ton jungler derrière une lane.", "Fuir par un portail contre un champion mobile : il le prend aussi. Utilise-le quand l'ennemi est lent."],
          kw: ["Portail à travers mur", "Raccourci pour roam"]
        },
        R: {
          deb: ["Tu lances une zone qui <b>fige tout</b> pendant un court instant : ennemis, alliés et même les tours. Personne ne peut bouger ni être touché.", "Figer tes propres alliés au mauvais moment : ils ne peuvent plus attaquer ni fuir."],
          adv: ["«Destin tempéré» : stase de zone sur toutes les unités. Usages : figer un engage ennemi pour que ton équipe arrive, sauver un allié en danger, bloquer un objectif ou une tour pendant un [[dive]].", "R sur un combat déjà gagné : tu sauves les ennemis qui allaient mourir."],
          kw: ["R fige tout le monde", "Vise juste les ennemis"]
        }
      },
      links: {
        deb: "Ta boule <kbd>A</kbd> étourdit si un mur est derrière l'ennemi. Ton ultime <kbd>R</kbd> fige les ennemis : ta boule et tes alliés les attendent. Ton portail <kbd>E</kbd> te fait aller vite d'une ligne à l'autre pour ramasser les carillons.",
        adv: "E pour [[roam]], A contre les murs de la rivière pour [[pick]], R pour bloquer le groupe ennemi le temps du suivi. Les carillons ramassés en chemin rendent chaque [[roam]] rentable même sans kill."
      },
      combos: [
        { n: 'Étourdissement contre un mur', k: 'A AA', deb: "Boule <kbd>A</kbd> sur l'ennemi collé à un mur, puis attaque.", adv: "A contre le mur, auto avec les Meeps : [[stun]] et [[slow]] de zone." },
        { n: 'Stase puis étourdissement', k: 'R A', deb: "Ultime <kbd>R</kbd> sur les ennemis, puis boule <kbd>A</kbd> juste avant qu'ils ne se libèrent.", adv: "R sur le groupe, A lancé pour arriver à la fin de la stase : [[stun]] enchaîné." },
        { n: 'Roam par portail', k: 'E A', deb: "Portail <kbd>E</kbd> vers le milieu, puis boule <kbd>A</kbd> sur l'ennemi.", adv: "E pour couper par le mur, A sur le mid adverse contre le mur de sa ligne." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Reste avec ton tireur. Boule <kbd>A</kbd> sur l'ennemi près d'un mur."],
          ["Niveaux 3 à 6", "Quand la vague est sous ta tour, ramasse les carillons proches et va aider le milieu."],
          ["Niveau 6", "Ton ultime fige un combat : garde-le pour sauver un allié ou bloquer les ennemis."],
          ["Après 14:00", "Accompagne ton jungler, pose des balises et ramasse les carillons sur le chemin."]
        ],
        adv: [
          ["0 à 3", "[[Trade]] avec A contre les murs et autos Meeps."],
          ["3 à 6", "[[Roam]] mid avec E quand ton ADC a une vague sûre ; carillons sur la route."],
          ["6 à 14", "R pour les [[dive]] et les objectifs, Z dans la rivière."],
          ["14+", "[[Pick]] avec A, R pour les [[teamfight]]."]
        ]
      },
      waves: [
        ["Avant un [[roam]]", "Attends que la vague pousse vers ton ADC : il peut [[farm]] seul sous sa tour."],
        ["En [[trade]]", "Tes autos avec Meeps touchent l'ADC : ne tape pas les sbires."],
        ["Après un kill", "Pousse avec ton ADC, puis pars ramasser les carillons."]
      ],
      spikes: {
        strong: "Niveau 6 et après une dizaine de carillons : ses Meeps ralentissent en zone.",
        weak: "Niveaux 1 à 3 en 2v2 contre les botlanes agressives.",
        list: [["Niveau 2", "A + auto Meeps"], ["Niveau 6", "R : stase"], ["Premier objet", "Vitesse pour l'équipe", 2065], ["Deux objets", "Dégâts alliés", 4005]]
      },
      matchups: {
        hard: [
          ["Leona", "Son engage te colle et tu n'as pas de dash. Garde R pour figer son entrée, puis A contre un mur."],
          ["Nautilus", "Son crochet t'attrape même en [[roam]]. Reste derrière tes sbires et passe par ton portail."],
          ["Blitzcrank", "Son grappin te punit quand tu ramasses un carillon. Regarde où il est avant de partir."],
          ["Pyke", "Il disparaît et te harponne. Z dans un buisson pour le voir, et R quand il plonge."],
          ["Alistar", "Son combo t'arrête net. Garde E pour fuir et R pour figer son engage."]
        ],
        easy: [
          ["Soraka", "Elle doit avancer pour soigner : A contre un mur ou avec son ADC derrière elle."],
          ["Sona", "Fragile et lente : A sur elle et son ADC alignés."],
          ["Yuumi", "Elle reste sur son ADC : A sur l'ADC contre un mur, il est seul."],
          ["Senna", "Lente : A puis R, ton jungler arrive."],
          ["Zilean", "Sa résurrection se voit : R sur sa cible pour gaspiller son ultime."]
        ]
      },
      synergy: [
        ["Ashe", "Son R de loin arrive au moment où ta stase se termine."],
        ["Jhin", "Ses pièges et son tir touchent une cible étourdie contre un mur."],
        ["Kindred", "Deux champions qui voyagent : tes portails l'aident à atteindre ses marques."],
        ["Twitch", "Il arrive invisible : ton portail le place derrière la ligne ennemie."]
      ],
      builds: [
        ["Compo de [[pick]]", [2065], "Chant de guerre de Shurelya : la vitesse pour l'équipe transforme ton A en kill."],
        ["Compo à dégâts lourds", [4005], "Mandat impérial : ton A et tes Meeps marquent la cible."],
        ["Contre des plongeurs", [3190], "Médaillon de l'Iron Solari : bouclier de groupe pendant ta stase."],
        ["Pour protéger un carry", [3109], "Vœu du chevalier : tu prends des dégâts à sa place."]
      ],
      teamfight: "Reste derrière ta [[frontline]]. R pour figer l'engage ennemi ou la [[backline]] adverse, A juste avant la fin de la stase, Z sur le chemin de tes alliés.",
      mistakes: {
        deb: [
          ["Laisser ton tireur seul trop tôt", "Pars seulement quand la vague est sous sa tour."],
          ["Figer tes alliés", "Ton ultime fige aussi tes alliés : vise seulement les ennemis."],
          ["Boule sans mur derrière", "Elle ne fait que ralentir : cherche un mur ou deux ennemis."]
        ],
        adv: [
          ["R sur un combat gagné", "Tu sauves les ennemis : garde-le pour retourner un combat."],
          ["Fuite par portail contre un mobile", "Il le prend aussi."],
          ["Ne pas ramasser de carillons", "Sans eux, Bard ne [[scale|scaling]] pas."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont attaquer ton tireur quand tu pars.", "Pars quand la vague est sous sa tour."],
          ["Ils vont t'attendre près des carillons.", "Regarde la mini-carte avant de les ramasser."]
        ],
        adv: [
          ["Ils [[track]] tes [[roam]].", "Varie tes chemins et passe par E."],
          ["Ils engagent sur toi.", "R sur leur engage, ton équipe arrive."]
        ]
      },
      compact: {
        deb: {
          early: ["Boule contre un mur", "Reste avec ton tireur", "Ramasse les carillons"],
          mid: ["Portail pour aider", "Ultime pour sauver"],
          late: ["Fige leur engage", "Boule après la stase"],
          keys: ["A contre un mur", "R fige tout", "Carillons = puissance"]
        },
        adv: {
          early: ["A + auto Meeps", "Roam mid au 3", "Carillons sur la route"],
          mid: ["R pour les dive", "Z dans la rivière"],
          late: ["Pick avec A", "R puis A"],
          keys: ["R pas sur alliés", "Portail pour roam", "Shurelya pour pick"]
        }
      }
    }
  }
};
