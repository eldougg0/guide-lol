export default {
  id: 'Yunara',
  roles: {
    adc: {
      identity: {
        deb: "Yunara est une <b>tireuse spirituelle</b>. Sa compétence <kbd>A</kbd> la fait <b>attaquer plus vite</b> et ses tirs <b>rebondissent</b> sur les ennemis proches. Elle lance un chapelet qui ralentit <kbd>Z</kbd>, devient rapide et fantomatique <kbd>E</kbd>, et son ultime <kbd>R</kbd> la met en <b>transe</b> : ses sorts deviennent plus puissants.",
        adv: "Tireuse à critique : «Serment aux Terres premières» : critiques avec dégâts magiques bonus. «Transe» transforme Z en rayon et E en vraie ruée. Pas de vraie fuite hors transe. Sa [[win condition]] : [[farm]] jusqu'au critique, puis transe en [[teamfight]] pour tirer sur plusieurs cibles."
      },
      spells: {
        P: {
          deb: ["Tes coups critiques font des dégâts magiques en plus. Plus tu as de critique, plus tu fais mal.", "Négliger les objets de critique : ce sont eux qui te rendent forte."],
          adv: ["«Serment aux Terres premières» : critique + magie bonus.", "Build sans critique : tu perds ton passif."],
          kw: ["Critiques plus forts", "Objets de critique"]
        },
        A: {
          deb: ["Tu attaques plus vite et tes tirs rebondissent sur les ennemis proches. Parfait pour vider une vague ou un groupe.", "L'activer sans cible : lance-la au début d'un combat ou d'une vague."],
          adv: ["«Déchaînement spirituel» : vitesse d'attaque, rebonds, à l'impact.", "A hors combat : garde-la."],
          kw: ["A : tirs qui rebondissent", "Au début du combat"]
        },
        Z: {
          deb: ["Un chapelet qui tourne, blesse et ralentit. En transe, c'est un long rayon.", "Le lancer sur un ennemi loin : rapproche-toi un peu."],
          adv: ["Arc du jugement : [[slow]] ; en transe, rayon long.", "Z hors portée : aligne-toi."],
          kw: ["Z : chapelet qui ralentit", "Rayon en transe"]
        },
        E: {
          deb: ["Tu cours plus vite et tu traverses les unités. En transe, tu fais une vraie ruée.", "Le lancer pour attaquer : garde-le pour fuir."],
          adv: ["Célérité des kanmei : vitesse fantôme ; en transe, ruée.", "E offensif : garde-le contre l'[[engage]]."],
          kw: ["E : vitesse pour fuir", "Ruée en transe"]
        },
        R: {
          deb: ["La transe rend tes sorts plus forts pendant un moment. Lance-la quand le grand combat commence.", "La lancer trop tôt : attends que tout le monde soit là."],
          adv: ["«Transe» : Z rayon, E ruée, pendant le [[teamfight]].", "R en ligne : garde-le pour le groupe."],
          kw: ["R : transe puissante", "Au grand combat"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> pour attaquer vite, <kbd>Z</kbd> pour ralentir. Si on te saute dessus : <kbd>E</kbd>. Grand combat : <kbd>R</kbd>, puis tes sorts renforcés.",
        adv: "A → AA → Z. Teamfight : R → Z rayon → A → E ruée."
      },
      combos: [
        { n: 'Échange', k: 'A Z', deb: "Attaque rapide, chapelet.", adv: "A → Z → AA." },
        { n: 'Transe', k: 'R Z A', deb: "Transe, rayon, attaque.", adv: "R → Z → A." },
        { n: 'Fuite', k: 'E', deb: "Cours plus vite.", adv: "E en transe : ruée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme, attaque vite sur la vague."],
          ["Niveaux 4 à 6", "Chapelet sur leur tireur."],
          ["Niveau 6", "Transe dans les combats."],
          ["Après 14:00", "Reste derrière, transe au grand combat."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et [[poke]] Z."],
          ["6 à 14", "Critique et [[skirmish]]."],
          ["14 à 25", "R en [[teamfight]]."],
          ["25+", "DPS de zone."]
        ]
      },
      waves: [
        ["Pour pousser", "Tirs qui rebondissent."],
        ["Contre un support d'engage", "Garde ta course."],
        ["Avant un dragon", "Pousse vite et rejoins."]
      ],
      spikes: {
        strong: "Après deux objets.",
        weak: "Niveaux 1 à 6 contre l'engage.",
        list: [["Niveau 6", "Transe"], ["Premier objet", "Vitesse d'attaque", 3032], ["Deux objets", "Critique", 3031], ["Trois objets", "Recharges", 6675]]
      },
      matchups: {
        hard: [
          ["Draven", "Il te punit tôt. Farme et attends."],
          ["Caitlyn", "Elle te harcèle de loin. Farme à ta tour."],
          ["Lucian", "Il te bat tôt. Garde ta course."],
          ["Samira", "Elle fonce sur toi. Course quand elle saute."],
          ["Kalista", "Elle te bat tôt. Évite le duel."]
        ],
        easy: [
          ["KogMaw", "Il est lent : pression."],
          ["Jinx", "Elle est lente sans buff : pression."],
          ["Aphelios", "Il n'a pas de fuite : chapelet."],
          ["Twitch", "Il est fragile : chapelet."],
          ["Sivir", "Elle est faible en duel : pression."]
        ]
      },
      synergy: [
        ["Lulu", "Elle te protège."],
        ["Milio", "Il te protège."],
        ["Leona", "Elle immobilise."],
        ["Nautilus", "Son crochet."]
      ],
      builds: [
        ["Pour les attaques", [3032], "Flèches des Yun Tal."],
        ["Pour le critique", [3031], "Lame d'infini."],
        ["Pour les recharges", [6675], "Tremblelame navori."],
        ["Contre des tanks", [3036], "Salutations de Dominik."]
      ],
      teamfight: "Reste derrière ta ligne. Transe quand le combat commence, rayon sur leur groupe, attaques qui rebondissent. Ruée pour te repositionner.",
      mistakes: {
        deb: [
          ["Course pour attaquer", "Plus de fuite : garde-la."],
          ["Transe trop tôt", "Combat perdu : attends le groupe."],
          ["Pas d'objets de critique", "Passif faible : achète du critique."]
        ],
        adv: [
          ["A hors combat", "Gâché : garde-la."],
          ["Position avancée", "Tu meurs : reste derrière."],
          ["Z hors portée", "Raté : aligne-toi."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde ta course et recule derrière ton équipe."],
          ["Ils vont te harceler tôt.", "Farme à ta tour et attends tes objets."]
        ],
        adv: [
          ["Ils ont des tanks.", "Salutations de Dominik et rebonds sur le groupe."],
          ["Ils ont du [[dive]].", "Ange gardien et E en transe."]
        ]
      },
      compact: {
        deb: {
          early: ["Farme vite la vague", "Chapelet sur leur tireur", "Garde ta course"],
          mid: ["Transe dans les combats", "Objets de critique"],
          late: ["Reste derrière", "Transe au grand combat"],
          keys: ["A : tirs qui rebondissent", "E : vitesse pour fuir", "R : transe puissante"]
        },
        adv: {
          early: ["Farm et poke Z", "E défensif", "A au combat"],
          mid: ["Skirmish au critique", "Yun Tal en premier"],
          late: ["R en teamfight", "DPS de zone"],
          keys: ["Critique magique", "Z rayon en transe", "E ruée en transe"]
        }
      }
    }
  }
};
