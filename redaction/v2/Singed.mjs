export default {
  id: 'Singed',
  roles: {
    top: {
      identity: {
        deb: "Singed est un <b>tank qui court</b> en laissant une traînée de <b>poison</b> derrière lui <kbd>A</kbd>. Il pose une flaque collante qui ralentit <kbd>Z</kbd> et <b>projette</b> un ennemi derrière lui <kbd>E</kbd>. On le joue en faisant courir les ennemis après lui dans son poison.",
        adv: "Tank de [[split push]] et de proxy : «Piste empoisonnée» se laisse activée pour des dégâts constants. «Attrape-mouche» [[slow]] et empêche les bonds, et «Projection» devient un [[root]] dans la flaque. «Potion de démence» donne d'énormes stats. Sa [[win condition]] : faire perdre du temps à l'équipe adverse en pushant et en se faisant chasser."
      },
      spells: {
        P: {
          deb: ["Quand tu passes près d'un champion, tu cours un peu plus vite. Tu échappes ainsi à ceux qui te suivent.", "Courir loin des ennemis : passe près d'eux pour gagner la vitesse."],
          adv: ["«Sillage toxique» : [[MS]] en dépassant des champions. Ta fuite et ton [[kite]] inversé.", "Fuir en ligne droite : frôle un ennemi pour gagner la vitesse."],
          kw: ["Vitesse en les dépassant", "Frôle les ennemis"]
        },
        A: {
          deb: ["Tu laisses une traînée de poison derrière toi tant qu'elle est activée. Les ennemis qui marchent dedans perdent de la vie.", "La laisser activée sans ennemi : coupe-la pour garder ton mana au début."],
          adv: ["«Piste empoisonnée» : poison au sol tant qu'activée. Fais courir l'ennemi dedans.", "Courir devant sans qu'il te suive : provoque-le d'abord avec E."],
          kw: ["A : traînée de poison", "Fais-les te suivre"]
        },
        Z: {
          deb: ["Tu jettes une flaque collante qui ralentit les ennemis et les empêche de bondir.", "La lancer loin de l'ennemi : vise là où il va passer."],
          adv: ["«Attrape-mouche» : [[slow]] de zone + empêche les déplacements rapides. Combine avec E pour un [[root]].", "Z sans E : vise sur toi puis projette-le dedans."],
          kw: ["Z : flaque collante", "Bloque les bonds"]
        },
        E: {
          deb: ["Tu attrapes un ennemi et le <b>projettes</b> derrière toi. S'il tombe dans ta flaque, il est immobilisé.", "Le projeter sans flaque derrière : pose Z derrière toi avant."],
          adv: ["«Projection» : flip + [[root]] si la cible atterrit dans Z. Ramène un ennemi sous ta tour ou dans ton équipe.", "E vers son équipe : place-toi pour le jeter vers la tienne."],
          kw: ["E : projette derrière toi", "Dans la flaque : immobilise"]
        }
        ,
        R: {
          deb: ["Tu bois une potion qui te rend beaucoup plus rapide, solide et fort. Ton poison blesse plus fort aussi.", "Le lancer en fuyant seul : utilise-le pour un combat ou un engage."],
          adv: ["«Potion de démence» : grosses stats et poison qui réduit les soins. [[Engage]] ou fuite en [[split push]].", "R sans suite : lance-le quand ton équipe peut combattre."],
          kw: ["R : potion de puissance", "Pour un vrai combat"]
        }
      },
      links: {
        deb: "Pose <kbd>Z</kbd> derrière toi, puis <kbd>E</kbd> pour projeter l'ennemi dedans. Cours avec <kbd>A</kbd> activée pour qu'il te suive dans le poison.",
        adv: "Z → E (root) → A en tournant autour. R pour [[engage]] ou fuite."
      },
      combos: [
        { n: 'Piège', k: 'Z E', deb: "Flaque, projection.", adv: "Z derrière toi → E → root." },
        { n: 'Course', k: 'A', deb: "Poison, cours devant.", adv: "A activée et [[kite]] inversé." },
        { n: 'Combat', k: 'R Z E A', deb: "Potion, flaque, projection, poison.", adv: "R → Z → E vers ton équipe." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Pousse la vague avec le poison."],
          ["Niveaux 4 à 6", "Projette-le dans ta flaque près de ta tour."],
          ["Niveau 6", "Potion pour gagner un combat."],
          ["Après 14:00", "Pousse sur le côté et fais-les courir après toi."]
        ],
        adv: [
          ["0 à 6", "[[Push]] au poison, proxy de vague si possible."],
          ["6 à 14", "[[Split push]], fais venir deux ennemis."],
          ["14 à 25", "R et flip dans ton équipe."],
          ["25+", "[[Split push]], R d'[[engage]]."]
        ]
      },
      waves: [
        ["Pour pousser", "Cours dans la vague avec le poison."],
        ["Contre un adversaire plus fort", "Laisse la vague à ta tour, projette-le sous elle."],
        ["Pour le proxy", "Va entre leurs tours et ramasse leurs sbires."]
      ],
      spikes: {
        strong: "Niveau 6 et à deux objets.",
        weak: "Niveaux 1 à 3 contre les combattants de ligne.",
        list: [["Niveau 6", "Potion de puissance"], ["Premier objet", "Brûlure du poison", 6653], ["Deux objets", "Ralentit tout", 3116], ["Trois objets", "Énormes PV", 3083]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance. Cours vers elle avec la flaque pour l'empêcher de sauter."],
          ["Quinn", "Elle te harcèle de loin. Pousse vite et prends ses sbires de l'autre côté."],
          ["Teemo", "Il te harcèle et pose des champignons. Pousse et évite ses buissons."],
          ["Kennen", "Il te harcèle de loin. Pousse sous sa tour quand il recule."],
          ["Mordekaiser", "Son ultime te coupe de ton équipe. Fuis avec la vitesse avant son retour."]
        ],
        easy: [
          ["Nasus", "Il est lent tôt : fais-le courir dans ton poison."],
          ["Malphite", "Il a peu de dégâts tôt : pousse et cours dans la vague."],
          ["Sion", "Il est lent : projette-le dans ta flaque pendant sa charge."],
          ["Yorick", "Ses goules meurent dans ton poison : cours dans sa vague."],
          ["Ornn", "Il est lent tôt : pousse et fais-le courir derrière toi."]
        ]
      },
      synergy: [
        ["Orianna", "Sa boule sur toi : ton approche porte son ultime."],
        ["Leona", "Elle étourdit : projette la cible dans ta flaque."],
        ["Lulu", "Sa vitesse te rend introuvable."],
        ["MissFortune", "Tu les ralentis dans la flaque : elle les canarde."]
      ],
      builds: [
        ["Contre des tanks", [6653], "Tourment de Liandry : brûlure en % PV avec le poison."],
        ["Pour ralentir", [3116], "Sceptre de Rylai : chaque poison ralentit."],
        ["Pour tenir", [3083, 3065], "Warmog et Visage spirituel : énormes PV et soins."],
        ["Contre des mages", [3111], "Sandales de Mercure : résistance et moins de contrôles."]
      ],
      teamfight: "Entre par le côté avec la potion, projette leur carry dans ton équipe, puis tourne autour d'eux avec ton poison. Ne cherche pas à tuer seul : fais-les courir.",
      mistakes: {
        deb: [
          ["Poursuivre l'ennemi", "Laisse-le te suivre dans le poison."],
          ["Projeter sans flaque", "Pose la flaque derrière toi avant."],
          ["Potion en fuyant seul", "Garde-la pour un vrai combat."]
        ],
        adv: [
          ["Proxy sans vision", "Vérifie où est leur jungler."],
          ["Flip vers leur équipe", "Tu le jettes dans les siens : place-toi entre lui et son équipe avant le E."],
          ["Combat de face contre du kite", "Utilise la flaque pour bloquer leurs bonds."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler.", "Pousse vite et cours dans la vague."],
          ["Ils vont te chasser.", "Passe près d'eux pour courir plus vite."]
        ],
        adv: [
          ["Ils ont des bonds.", "Flaque sur eux pour les bloquer."],
          ["Ils ont du [[split push]].", "Rylai et ralentis-les dans ta flaque."]
        ]
      },
      compact: {
        deb: {
          early: ["Pousse au poison", "Flaque derrière toi", "Projette sous ta tour"],
          mid: ["Potion pour combattre", "Fais-les courir"],
          late: ["Pousse sur le côté", "Projette leur carry"],
          keys: ["A : traînée de poison", "Z : flaque collante", "E : projette derrière toi"]
        },
        adv: {
          early: ["Push au poison", "Proxy de vague", "Root Z puis E"],
          mid: ["Split push", "Liandry puis Rylai"],
          late: ["Flip dans l'équipe", "R d'engage"],
          keys: ["Flaque bloque les bonds", "MS en les frôlant", "R réduit les soins"]
        }
      }
    }
  }
};
