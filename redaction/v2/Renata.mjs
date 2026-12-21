export default {
  id: 'Renata',
  roles: {
    support: {
      identity: {
        deb: "Renata Glasc est une <b>support</b> chimiste. Elle <b>immobilise</b> un ennemi avec un projectile <kbd>A</kbd> et peut le <b>lancer</b> sur ses alliés. Son sort <kbd>Z</kbd> <b>retarde la mort</b> d'un allié, et peut même le sauver s'il participe à un kill. Son ultime <kbd>R</kbd> rend les ennemis <b>fous</b> : ils attaquent leurs propres alliés.",
        adv: "Enchanteresse de contrôle : «Poignée de main» [[root]] puis lancer (qui [[stun]] les ennemis percutés), «Patronage» AS + mort retardée (résurrection si kill), «Programme de fidélité» [[shield]] allié + [[slow]] ennemi. «Prise de contrôle hostile» : folie de zone, les ennemis frappent leurs alliés. Sa [[win condition]] : R sur une équipe groupée et Z sur le carry en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Tes attaques marquent un ennemi : si un allié le frappe ensuite, il fait plus de dégâts. Attaque leur tireur pour aider le tien.", "Ne jamais attaquer en ligne : attaque leur tireur pour aider le tien."],
          adv: ["«Pression» : marque sur auto, consommée par les alliés (dégâts bonus). Auto avant que ton [[ADC]] échange.", "Oublier les autos en [[trade]] : auto avant ton [[ADC]]."],
          kw: ["Tes attaques marquent", "Tes alliés en profitent"]
        },
        A: {
          deb: ["Un projectile <b>immobilise</b> le premier ennemi touché. Relance pour le lancer dans une direction : vers ton équipe, ou sur un autre ennemi pour les étourdir.", "Le lancer loin de ton équipe : relance vers ton tireur."],
          adv: ["«Poignée de main» : [[root]], relance = lancer (dégâts, [[stun]] si collision). Lance la cible vers ton [[ADC]] ou sur un autre ennemi.", "Lancer la cible hors de portée de ton équipe : vise vers ton [[ADC]]."],
          kw: ["A : immobilise", "Relance : lance l'ennemi"]
        },
        Z: {
          deb: ["Un allié attaque plus vite. S'il devait mourir, il ne meurt pas tout de suite : s'il participe à un kill pendant ce temps, il survit. Lance-le sur ton tireur au début d'un combat.", "Le lancer quand ton allié est déjà presque mort et seul : lance-le plus tôt."],
          adv: ["«Patronage» : AS, mort retardée (PV qui fondent), résurrection au kill. Sur l'[[ADC]] ou le plongeur au début du [[teamfight]].", "Z trop tard : l'allié meurt quand même, lance-le au début."],
          kw: ["Z : retarde la mort", "Kill : il survit"]
        },
        E: {
          deb: ["Deux projectiles : les alliés touchés reçoivent un bouclier, les ennemis sont blessés et ralentis.", "Le lancer quand personne n'est touché : vise entre un allié et un ennemi."],
          adv: ["«Programme de fidélité» : [[shield]] allié + [[slow]] ennemi. [[Peel]] ou [[poke]].", "E gâchée en [[poke]] quand l'[[engage]] arrive : garde-la."],
          kw: ["E : bouclier et ralentit", "Alliés et ennemis"]
        },
        R: {
          deb: ["Un nuage rend les ennemis touchés <b>fous</b> : ils attaquent leurs propres alliés. Lance-le sur un groupe d'ennemis.", "Le lancer sur un seul ennemi isolé : il n'a personne à frapper, vise un groupe."],
          adv: ["«Prise de contrôle hostile» : folie de zone, les cibles attaquent leurs alliés proches (ou s'arrêtent). Sur leur [[frontline]] + [[backline]] groupées.", "R sur une cible seule : attends qu'ils soient groupés."],
          kw: ["R : rend les ennemis fous", "Sur leur groupe"]
        }
      },
      links: {
        deb: "<kbd>A</kbd> sur un ennemi, puis relance vers ton tireur. Au début d'un combat, <kbd>Z</kbd> sur ton tireur. Sur leur groupe, <kbd>R</kbd>.",
        adv: "R sur leur groupe → Z sur l'[[ADC]] → A → E [[peel]]."
      },
      combos: [
        { n: 'Prise', k: 'A A', deb: "Immobilise, puis lance vers ton équipe.", adv: "A → relance." },
        { n: 'Combat', k: 'R Z', deb: "Folie, puis renfort sur ton tireur.", adv: "R → Z sur l'[[ADC]]." },
        { n: 'Protection', k: 'E A', deb: "Bouclier, immobilise le plongeur.", adv: "E → A." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Attaque leur tireur pour marquer."],
          ["Niveaux 4 à 6", "Immobilise et lance vers ton tireur."],
          ["Niveau 6", "Folie sur les deux ennemis."],
          ["Après 14:00", "Balises, folie sur leur groupe."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] et A sur l'[[ADC]]."],
          ["6 à 14", "R au [[drake]]."],
          ["14 à 25", "R + Z en [[teamfight]]."],
          ["25+", "[[Peel]] et R."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires."],
        ["Pour échanger", "Attaque leur tireur avant le tien."],
        ["Avant un [[objectif]]", "Balises."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Contre les supports qui fondent sur elle tôt.",
        list: [["Niveau 6", "Folie de zone"], ["Premier objet", "Soins", 6617], ["Deux objets", "Soin de zone", 3107], ["Trois objets", "Bouclier de groupe", 3190]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin t'attrape et tu es fragile. Reste derrière les sbires et garde A pour le lancer après son grappin."],
          ["Nautilus", "Son ancre t'attrape et son ultime te suit. Garde A pour l'immobiliser à son arrivée."],
          ["Leona", "Elle fonce sur toi et t'étourdit. A quand elle arrive, puis bouclier sur toi."],
          ["Pyke", "Il arrive invisible et esquive ton projectile. Garde A pour sa sortie de ruée."],
          ["Morgana", "Son bouclier noir annule ton immobilisation et ta folie. Fais-lui lancer son bouclier avant ton ultime."]
        ],
        easy: [
          ["Soraka", "Elle est fragile et avance pour soigner : immobilise-la et lance-la vers ton tireur."],
          ["Sona", "Elle est fragile et sans fuite : immobilise-la au niveau 2."],
          ["Yuumi", "Son tireur est seul : immobilise-le et lance-le vers vous."],
          ["Janna", "Elle a peu de dégâts : harcèle librement avec tes attaques."],
          ["Seraphine", "Elle est fragile : immobilise-la quand son immobilisation est utilisée."]
        ]
      },
      synergy: [
        ["Kaisa", "Ton renfort la garde en vie pendant qu'elle plonge."],
        ["Jinx", "Ton renfort lui laisse le temps d'avoir un kill et de repartir."],
        ["Samira", "Ton renfort la sauve si elle finit un ennemi."],
        ["MissFortune", "Ta folie retient les ennemis dans son cône."]
      ],
      builds: [
        ["Pour soigner", [6617], "Régénérateur de pierre de lune : soins pendant le combat."],
        ["Contre de gros dégâts", [3107], "Rédemption : soin de zone."],
        ["Pour protéger le groupe", [3190], "Médaillon de l'Iron Solari."],
        ["Contre de grosses immobilisations", [3222], "Bénédiction de Mikael : libère un allié."]
      ],
      teamfight: "Reste derrière ton tireur. Lance la folie sur leur groupe quand ils sont serrés, puis le renfort sur ton tireur. Immobilise celui qui plonge et lance-le vers ton équipe, et donne des boucliers avec E.",
      mistakes: {
        deb: [
          ["Lancer l'ennemi loin de ton équipe", "Lance-le vers ton tireur pour qu'il soit tué."],
          ["Folie sur un ennemi seul", "Il n'a personne à frapper : vise un groupe."],
          ["Renfort trop tard", "Lance-le au début du combat."]
        ],
        adv: [
          ["E gâchée en [[poke]]", "Garde-la pour [[peel]]."],
          ["Oublier les autos", "Ta passive aide ton [[ADC]]."],
          ["A spammée", "Garde-la contre l'[[engage]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur ton tireur.", "Immobilise celui qui arrive."],
          ["Ils jouent groupés.", "Folie au milieu d'eux."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Z sur l'[[ADC]] et A sur le plongeur."],
          ["Ils ont des boucliers de sort.", "R après leur utilisation."]
        ]
      },
      compact: {
        deb: {
          early: ["Attaque leur tireur", "Immobilise puis lance", "Laisse les sbires"],
          mid: ["Folie sur les deux", "Balises au dragon"],
          late: ["Folie sur leur groupe", "Renfort sur ton tireur"],
          keys: ["A : immobilise et lance", "Z : retarde la mort", "R : ennemis fous"]
        },
        adv: {
          early: ["Poke et marques", "A sur l'ADC", "Pierre de lune en premier"],
          mid: ["R au drake", "Vision en rivière"],
          late: ["R puis Z", "Peel l'ADC"],
          keys: ["Lance sur un ennemi", "Z au début du combat", "E bouclier et ralentit"]
        }
      }
    }
  }
};
