export default {
  id: 'Sivir',
  roles: {
    adc: {
      identity: {
        deb: "Sivir est une <b>tireuse qui nettoie les vagues</b> très vite. Sa lame boomerang touche à l'aller et au retour <kbd>A</kbd>, ses attaques rebondissent sur plusieurs ennemis <kbd>Z</kbd>, et elle bloque un sort ennemi avec un <b>bouclier</b> <kbd>E</kbd>. Son ultime <kbd>R</kbd> fait <b>courir</b> toute son équipe plus vite.",
        adv: "Tireuse de [[waveclear]] et de [[teamfight]] : «Lame boomerang» touche deux fois en ligne. «Ricochet» fait rebondir les autos. «Bouclier magique» bloque un sort et rend PV et [[MS]]. «En chasse» donne de la vitesse à l'équipe pour [[engage]] ou [[disengage]]. Sa [[win condition]] : farmer vite, éviter les [[pick]] grâce au bouclier, puis vider les groupes en combat."
      },
      spells: {
        P: {
          deb: ["Quand tu attaques un champion, tu cours un peu plus vite. Tu peux tirer puis reculer.", "Rester immobile entre deux attaques : bouge après chaque tir."],
          adv: ["«Mille-pattes» : [[MS]] en touchant un champion, base de ton [[kite]].", "Oublier de bouger entre les autos : utilise la vitesse pour te replacer."],
          kw: ["Vitesse après un tir", "Bouge entre les tirs"]
        },
        A: {
          deb: ["Tu lances ta lame comme un boomerang : elle touche à l'aller et au retour. Vise pour qu'elle passe deux fois sur un ennemi.", "La lancer sans viser le retour : recule pendant qu'elle revient pour toucher encore."],
          adv: ["«Lame boomerang» : dégâts aller-retour, réduits par cible. [[Poke]] et [[waveclear]].", "A sur la vague pendant un échange : vise leur tireur derrière."],
          kw: ["A : lame aller-retour", "Touche deux fois"]
        },
        Z: {
          deb: ["Tes prochaines attaques sont plus rapides et rebondissent sur les ennemis proches. Idéal pour vider une vague.", "L'utiliser sur une cible seule : garde-la pour la vague ou un groupe."],
          adv: ["«Ricochet» : [[AS]] + rebonds, reset d'auto. [[Waveclear]] et dégâts de zone.", "Z au milieu d'un échange un contre un : elle sert sur les groupes."],
          kw: ["Z : attaques qui rebondissent", "Vide la vague"]
        },
        E: {
          deb: ["Tu bloques le prochain sort ennemi. Si tu bloques quelque chose, tu récupères de la vie et cours plus vite.", "Le lancer trop tôt : attends que le sort arrive sur toi."],
          adv: ["«Bouclier magique» : spell shield, soin et [[MS]] si bloqué. Contre les [[CC]] et les [[engage]].", "E gaspillé sur un sort faible : garde-le pour leur crochet ou leur étourdissement."],
          kw: ["E : bloque un sort", "Attends le bon sort"]
        },
        R: {
          deb: ["Toute ton équipe proche court plus vite. Tes attaques réduisent le temps de recharge de tes sorts.", "Le lancer seule : utilise-le avec ton équipe pour foncer ou fuir."],
          adv: ["«En chasse» : [[MS]] de groupe, réduction de recharge sur autos. [[Engage]] ou [[disengage]] d'équipe.", "R sans plan : décide avec l'équipe d'engager ou de fuir."],
          kw: ["R : vitesse d'équipe", "Avec ton équipe"]
        }
      },
      links: {
        deb: "Lance <kbd>A</kbd> sur leur tireur, puis recule pour qu'elle revienne sur lui. Garde <kbd>E</kbd> pour bloquer un sort dangereux.",
        adv: "Auto → Z (reset) → A aller-retour. E contre le [[CC]], R pour l'équipe."
      },
      combos: [
        { n: 'Harcèlement', k: 'A AA', deb: "Lame, puis tir.", adv: "A aller-retour → auto." },
        { n: 'Vague', k: 'Z AA A', deb: "Rebonds, tirs, lame.", adv: "Z → autos → A sur la vague." },
        { n: 'Combat', k: 'R Z A E', deb: "Vitesse, rebonds, lame, bouclier.", adv: "R → Z → A, E sur leur [[CC]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Prends les sbires et harcèle avec la lame."],
          ["Niveaux 4 à 6", "Bloque le sort de leur support avec E."],
          ["Niveau 6", "Fais courir ton équipe sur les combats."],
          ["Après 14:00", "Reste avec ton équipe et vide les groupes."]
        ],
        adv: [
          ["0 à 6", "[[Farm]], [[poke]] A, E sur l'[[engage]]."],
          ["6 à 14", "[[Push]] rapide, [[drake]] et [[roam]] mid."],
          ["14 à 25", "[[Teamfight]] avec R, Lame d'infini."],
          ["25+", "R d'[[engage]] et Ouragan sur le groupe."]
        ]
      },
      waves: [
        ["Pour pousser", "Z et lame sur la vague, puis tour."],
        ["Contre un support d'engage", "Garde E et reste derrière les sbires."],
        ["Après un retour", "Vide la vague vite pour reprendre le contrôle."]
      ],
      spikes: {
        strong: "Deux et trois objets.",
        weak: "Niveaux 1 à 3 contre les tireurs agressifs.",
        list: [["Premier objet", "Farm rapide", 3508], ["Deux objets", "Critiques forts", 3031], ["Trois objets", "Tirs multiples", 3085], ["Niveau 6", "Vitesse d'équipe"]]
      },
      matchups: {
        hard: [
          ["Draven", "Il gagne les premiers échanges. Farm à la lame et évite ses haches."],
          ["Caitlyn", "Sa portée te harcèle. Pousse vite et garde E contre son piège."],
          ["Lucian", "Il saute sur toi. Garde E pour son ultime et recule."],
          ["Kalista", "Elle te rattrape. Lame à travers ses sbires et recule."],
          ["Samira", "Elle bloque ta lame avec son mur. Attaque après son mur."]
        ],
        easy: [
          ["Ezreal", "Tes boucliers bloquent ses sorts : E contre son tir mystique."],
          ["Varus", "Son immobilisation est bloquée par E : pousse ensuite."],
          ["Ashe", "Sa flèche est bloquée par E : réponds par la lame."],
          ["Ziggs", "Il est lent : bloque sa bombe et pousse la vague."],
          ["Jhin", "Son immobilisation est bloquée : E au bon moment."]
        ]
      },
      synergy: [
        ["Leona", "Elle engage : ton R fait suivre toute l'équipe."],
        ["Karma", "Vos deux vitesses : l'équipe fonce ou fuit."],
        ["Lulu", "Elle te protège : tu vides les groupes."],
        ["Nautilus", "Il tient l'ennemi : lame qui passe deux fois."]
      ],
      builds: [
        ["Pour farmer", [3508], "Faux spectrale : farm rapide et lame plus forte."],
        ["Pour les critiques", [3031], "Lame d'infini : gros dégâts critiques."],
        ["Contre des groupes", [3085], "Ouragan de Runaan : tirs sur plusieurs cibles."],
        ["Contre des tanks", [3036, 3026], "Dominik puis Ange gardien : pénétration et survie."]
      ],
      teamfight: "Reste derrière ton tank. Lance la lame à travers leur groupe, active les rebonds et tire sur le plus proche. Bloque leur gros sort avec E. R pour faire courir ton équipe vers eux ou loin d'eux.",
      mistakes: {
        deb: [
          ["Bouclier trop tôt", "Attends que le sort arrive."],
          ["Lame sans retour", "Tu perds la moitié des dégâts : recule pour qu'elle repasse."],
          ["R seule", "La vitesse sert à tous : utilise-le avec ton équipe."]
        ],
        adv: [
          ["Z sur une cible seule", "Les rebonds ont besoin de cibles : garde-la pour les groupes."],
          ["E sur un sort faible", "Tu n'as plus de protection : garde-le pour le [[CC]]."],
          ["Avancer sans vision", "Tu n'as qu'une protection : pousse puis recule."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'attraper.", "Garde E pour leur crochet."],
          ["Ils vont te harceler.", "Pousse vite avec la lame."]
        ],
        adv: [
          ["Ils ont un [[engage]] fort.", "E sur le premier [[CC]], R pour fuir."],
          ["Ils ont des tanks.", "Leur armure réduit tes tirs : Dominik après Lame d'infini."]
        ]
      },
      compact: {
        deb: {
          early: ["Lame sur leur tireur", "Bloque leur sort", "Pousse la vague"],
          mid: ["Vitesse d'équipe", "Lame à travers eux"],
          late: ["Reste derrière ton tank", "Rebonds sur le groupe"],
          keys: ["A : lame aller-retour", "E : bloque un sort", "R : vitesse d'équipe"]
        },
        adv: {
          early: ["Farm et poke", "E sur l'engage", "Push rapide"],
          mid: ["Roam mid", "Faux puis Infini"],
          late: ["R d'engage", "Runaan sur groupes"],
          keys: ["Z reset l'auto", "E soigne si bloqué", "Lame : deux passages"]
        }
      }
    }
  }
};
