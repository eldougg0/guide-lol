export default {
  id: 'Nami',
  roles: {
    support: {
      identity: {
        deb: "Nami est une <b>support enchanteresse</b> qui <b>soigne</b> et <b>renforce</b> son tireur. Sa bulle <kbd>A</kbd> étourdit les ennemis qu'elle touche, et son raz-de-marée <kbd>R</kbd> projette toute une équipe en l'air. C'est une support agressive : elle harcèle beaucoup en ligne.",
        adv: "[[Enchanteur]] agressive : «Flux et reflux» rebondit entre alliés (soin) et ennemis (dégâts), «Bénédiction de l'Aquamancienne» renforce les autos de ton [[ADC]] avec dégâts et [[slow]]. «Prison aqueuse» est un [[stun]] à retard, «Raz-de-marée» un [[engage]] ou [[disengage]] de zone. Sa [[win condition]] : gagner la ligne au [[poke]] Z + E, puis R sur les combats."
      },
      spells: {
        P: {
          deb: ["Chaque fois que tes sorts touchent un allié, il court plus vite un instant.", "L'oublier quand ton tireur doit fuir."],
          adv: ["«Déferlantes» : [[MS]] sur les alliés touchés par tes sorts (doublée par R). Aide ton [[ADC]] à rattraper ou fuir.", "Ne pas utiliser E pour la vitesse en fuite."],
          kw: ["Tes sorts : vitesse alliée", "Aide à fuir"]
        },
        A: {
          deb: ["Tu lances une bulle sur une zone : après un court moment, les ennemis dessus sont <b>étourdis</b>. Vise là où l'ennemi va marcher, ou sur un ennemi immobilisé.", "La lancer sur un ennemi qui bouge en ligne droite : il sort avant."],
          adv: ["«Prison aqueuse» : [[stun]] à retard. Vise un ennemi immobile (qui [[last hit]], qui sort d'un saut, déjà [[CC]]).", "A gâchée en [[poke]] : plus de [[peel]]."],
          kw: ["A : bulle qui étourdit", "Vise où il va"]
        },
        Z: {
          deb: ["Un jet d'eau rebondit entre alliés et ennemis : il soigne tes alliés et blesse les ennemis. Lance-le sur ton tireur quand un ennemi est près de lui : il rebondira sur l'ennemi.", "Le lancer sur un ennemi seul : pas de soin."],
          adv: ["«Flux et reflux» : rebond soin/dégâts. Sur ton [[ADC]] avec un ennemi à portée, ou sur l'ennemi avec ton [[ADC]] à côté : [[trade]] gagnant.", "Z sur l'ennemi sans allié proche : pas de rebond."],
          kw: ["Z : soin et dégâts", "Rebondit entre eux"]
        },
        E: {
          deb: ["Tu renforces ton tireur : ses prochaines attaques font plus de dégâts et ralentissent. Lance-la juste avant qu'il attaque l'ennemi.", "La lancer quand il ne peut pas attaquer."],
          adv: ["«Bénédiction de l'Aquamancienne» : autos et sorts de l'allié renforcés ([[slow]] + dégâts magiques). Parfait sur des [[ADC]] qui attaquent vite.", "E sur toi au lieu de ton [[ADC]]."],
          kw: ["E : renforce ton tireur", "Ses coups ralentissent"]
        },
        R: {
          deb: ["Une grande vague traverse la carte : les ennemis touchés sont projetés en l'air et ralentis, tes alliés courent plus vite. Lance-la sur un groupe d'ennemis.", "La lancer sur un ennemi seul qui peut l'esquiver."],
          adv: ["«Raz-de-marée» : [[knock-up]] + [[slow]] en ligne longue. [[Engage]] sur un groupe ou [[disengage]] contre un [[dive]].", "R de trop près : la vague est lente au début."],
          kw: ["R : vague qui soulève", "Sur un groupe"]
        }
      },
      links: {
        deb: "Pendant que ton tireur attaque : <kbd>E</kbd> sur lui. Si un ennemi est près de lui, <kbd>Z</kbd> sur ton tireur. Bulle <kbd>A</kbd> sur un ennemi immobile. <kbd>R</kbd> sur un groupe.",
        adv: "E → Z (rebond) pour le [[trade]]. A après un [[CC]] allié. R en [[engage]] ou en [[disengage]]."
      },
      combos: [
        { n: 'Échange', k: 'E Z', deb: "Renforce, puis jet d'eau.", adv: "E → Z rebondi." },
        { n: 'Prise', k: 'A E', deb: "Bulle, puis renforce ton tireur.", adv: "A → E → autos." },
        { n: 'Combat', k: 'R A', deb: "Vague, puis bulle.", adv: "R → A sur les cibles en l'air." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Renforce ton tireur et rebondis le jet d'eau sur l'ennemi."],
          ["Niveaux 4 à 6", "Bulle sur l'ennemi qui prend un sbire."],
          ["Niveau 6", "Vague sur les deux ennemis."],
          ["Après 14:00", "Balises, vague sur leur groupe aux objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Lane bully]] E + Z."],
          ["6 à 14", "R au [[drake]], vision."],
          ["14 à 25", "[[Peel]] et R en [[teamfight]]."],
          ["25+", "R sur le groupe ou contre le [[dive]]."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires : laisse l'or à ton tireur."],
        ["Pour harceler", "Jet d'eau rebondi quand leur tireur prend un sbire."],
        ["Avant un [[objectif]]", "Balises et soins avant le combat."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6 en ligne, puis niveau 6.",
        weak: "Contre les supports qui fondent sur elle.",
        list: [["Niveau 2", "Échanges forts"], ["Niveau 6", "Vague de zone"], ["Premier objet", "Soin et bouclier", 6617], ["Deux objets", "Renforce les soins", 6616]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin t'attrape et tu es fragile. Reste derrière les sbires et garde la bulle pour après le grappin."],
          ["Pyke", "Il fonce sur toi et esquive ta bulle. Bulle quand il arrive de sa ruée."],
          ["Leona", "Elle t'engage et t'étourdit. Garde la bulle et le jet d'eau pour la punir à l'arrivée."],
          ["Nautilus", "Son crochet t'attrape. Joue derrière les sbires."],
          ["Xerath", "Il te harcèle de très loin. Avance seulement avec ton tireur."]
        ],
        easy: [
          ["Soraka", "Elle est fragile : harcèle-la avec le jet d'eau."],
          ["Yuumi", "Elle ne peut pas te gêner : harcèle leur tireur."],
          ["Sona", "Elle est fragile et lente."],
          ["Janna", "Elle a peu de dégâts : gagne la ligne."],
          ["Taric", "Il doit venir au contact : bulle quand il arrive."]
        ]
      },
      synergy: [
        ["Lucian", "Il attaque vite avec ses sorts : ton renfort fait des dégâts à chaque coup."],
        ["Draven", "Ses haches renforcées ralentissent : il colle sa cible."],
        ["Ezreal", "Tes sorts renforcent ses tirs : vous harcelez fort en ligne."],
        ["MissFortune", "Ta vague soulève les ennemis : son cône de balles les touche tous."]
      ],
      builds: [
        ["Pour soigner en combat", [6617], "Régénérateur de pierre de lune : tes soins touchent plus souvent."],
        ["Pour renforcer les soins", [6616], "Bâton des flots : tes alliés soignés frappent plus fort."],
        ["Contre de gros dégâts", [3107], "Rédemption : soin de zone pendant les combats."],
        ["Contre de grosses immobilisations", [3222], "Bénédiction de Mikael : libère un allié."]
      ],
      teamfight: "Reste derrière ton tireur. Renforce-le quand il attaque et rebondis ton jet d'eau entre lui et l'ennemi. Bulle sur celui qui plonge, vague sur leur groupe ou sur ceux qui foncent sur vous.",
      mistakes: {
        deb: [
          ["Bulle sur un ennemi qui court", "Elle arrive en retard : vise un ennemi qui s'arrête."],
          ["Jet d'eau sur un ennemi seul", "Lance-le sur ton tireur si un ennemi est à côté : il soigne et blesse."],
          ["Vague sur un seul ennemi", "Garde-la pour un groupe."]
        ],
        adv: [
          ["E sur toi", "Mets-le sur ton [[ADC]] qui attaque."],
          ["Avancer seule", "Tu es fragile : reste à côté de ton [[ADC]]."],
          ["Oublier le [[disengage]]", "R contre un [[dive]] sauve ton équipe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont foncer sur ton tireur.", "Bulle quand ils arrivent, puis jet d'eau sur lui."],
          ["Ils vont harceler de loin.", "Avance seulement avec ton tireur."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "R contre le [[dive]]."],
          ["Ils ont des soins.", "Ton [[ADC]] achète de l'[[anti-heal]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Renforce ton tireur", "Jet d'eau rebondi", "Laisse les sbires"],
          mid: ["Bulle sur ennemi immobile", "Balises au dragon"],
          late: ["Vague sur leur groupe", "Reste derrière"],
          keys: ["A : bulle qui étourdit", "Z : soin et dégâts", "R : vague qui soulève"]
        },
        adv: {
          early: ["Lane bully E et Z", "Z sur ton ADC", "A après un CC"],
          mid: ["R au drake", "Pierre de lune en premier"],
          late: ["R contre le dive", "Peel ton ADC"],
          keys: ["E sur les ADC rapides", "Mikael contre gros CC", "Rédemption en combat"]
        }
      }
    }
  }
};
