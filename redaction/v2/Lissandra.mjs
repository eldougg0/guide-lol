export default {
  id: 'Lissandra',
  roles: {
    mid: {
      identity: {
        deb: "Lissandra est une <b>magicienne de glace</b> qui <b>immobilise</b>. Son cercle <kbd>Z</kbd> gèle les ennemis autour d'elle, sa griffe <kbd>E</kbd> la <b>téléporte</b> plus loin, et son ultime <kbd>R</kbd> gèle un ennemi… ou elle-même pour devenir <b>intouchable</b> et se soigner.",
        adv: "Mage de contrôle et d'[[engage]] : «Chemin glacial» est un déplacement en deux temps, «Cercle de givre» un [[root]] de zone, «Tombeau polaire» un [[stun]] ciblé ou une auto-protection (intouchable + soin + zone de [[slow]]). Excellente contre les assassins de mêlée. Sa [[win condition]] : gagner la ligne au A, puis lancer ou contrer les [[teamfight]] avec E → R → Z."
      },
      spells: {
        P: {
          deb: ["Quand un ennemi meurt près de toi, il devient un serviteur de glace qui ralentit ses alliés puis explose.", "L'ignorer : le serviteur ralentit ceux qui fuient."],
          adv: ["«Emprise de la Sublimée» : les champions tués près de toi deviennent des serviteurs qui [[slow]] puis explosent. Utile pour enchaîner les kills en [[teamfight]].", "Rester loin des kills de ton équipe : tes serviteurs ralentissent les fuyards."],
          kw: ["Mort près de toi", "Serviteur de glace"]
        },
        A: {
          deb: ["Tu lances une lance de glace qui ralentit le premier ennemi, et des éclats continuent derrière lui. Pratique pour toucher le mage derrière ses sbires.", "La lancer sans sbire ni ennemi devant : elle va moins loin."],
          adv: ["«Éclat de glace» : [[skillshot]] qui [[slow]] et se prolonge derrière la première cible. Vise un sbire devant le mage pour l'atteindre.", "Ignorer l'extension : tu rates le [[poke]] par les sbires."],
          kw: ["A : lance de glace", "Traverse derrière"]
        },
        Z: {
          deb: ["Tu gèles tous les ennemis autour de toi : ils sont <b>immobilisés</b> un court instant.", "Le lancer quand personne n'est collé à toi : la portée est courte."],
          adv: ["«Cercle de givre» : [[root]] de zone autour de toi. Contre les assassins au contact, ou après E pour [[engage]].", "Z de trop loin : le cercle est petit."],
          kw: ["Z : cercle de givre", "Immobilise autour"]
        },
        E: {
          deb: ["Tu lances une griffe de glace en ligne. Relance pour te <b>téléporter</b> là où elle est. Pour entrer dans un combat ou fuir.", "Te téléporter au milieu d'eux sans ton ultime."],
          adv: ["«Chemin glacial» : projectile lent, recast pour te téléporter. [[Engage]] (E → recast → Z), fuite par les murs ou [[roam]].", "Recast prévisible : l'ennemi attend ton arrivée, attends un peu."],
          kw: ["E : griffe", "Relance : téléporte"]
        },
        R: {
          deb: ["Sur un ennemi : il est gelé et ne bouge plus. Sur toi : tu es intouchable, tu te soignes et tu ralentis autour. Utilise-le sur toi quand un assassin plonge.", "Le lancer sur un tank : vise leur carry ou garde-le pour toi."],
          adv: ["«Tombeau polaire» : [[stun]] ciblé ou auto-stase (intouchable, soin selon la vie manquante) + zone de [[slow]]. Contre un [[dive]], sur toi ; pour [[engage]], sur le carry.", "R sur toi trop tôt : l'assassin attend la fin."],
          kw: ["R : gèle un ennemi", "Ou toi : intouchable"]
        }
      },
      links: {
        deb: "Pour entrer : griffe <kbd>E</kbd>, relance pour te téléporter, ultime <kbd>R</kbd> sur la cible, cercle <kbd>Z</kbd>, lance <kbd>A</kbd>. Si un assassin plonge sur toi : <kbd>Z</kbd> puis <kbd>R</kbd> sur toi.",
        adv: "[[Engage]] : E → recast → R (cible) → Z → A. [[Peel]] : Z → R sur toi → A."
      },
      combos: [
        { n: 'Engage', k: 'E R Z A', deb: "Griffe, téléporte, gèle, cercle, lance.", adv: "E → recast → R → Z → A." },
        { n: 'Contre assassin', k: 'Z R', deb: "Cercle, ultime sur toi.", adv: "Z → R sur soi." },
        { n: 'Échange', k: 'A', deb: "Lance par un sbire devant lui.", adv: "A prolongée derrière un sbire." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle à la lance par les sbires."],
          ["Niveaux 4 à 6", "Cercle si le mage s'approche."],
          ["Niveau 6", "Ultime : va aider une autre ligne avec la griffe."],
          ["Après 14:00", "Entre sur leur carry avec ton équipe derrière."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, [[prio]]."],
          ["6 à 14", "[[Roam]] avec E, [[gank]] R."],
          ["14 à 25", "[[Engage]] et [[pick]]."],
          ["25+", "E → R sur le carry, ou R défensif."]
        ]
      },
      waves: [
        ["Pour harceler", "Vise un sbire devant le mage : les éclats le touchent."],
        ["Pour [[roam]]", "Pousse et passe par un mur avec la griffe."],
        ["Contre un assassin", "Laisse la vague près de ta tour."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Écho de Luden et Zhonya.",
        weak: "Contre les mages à longue portée.",
        list: [["Niveau 6", "Tombeau polaire"], ["Premier objet", "Dégâts de zone", 6655], ["Deux objets", "Intouchable", 3157], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il te harcèle de très loin et tu ne l'atteins pas. Reste derrière tes sbires et [[roam]] avec la griffe."],
          ["Velkoz", "Il te harcèle à longue portée. Esquive sur le côté et attends le niveau 6 pour entrer."],
          ["Cassiopeia", "Elle te bat en combat long. Échange court et recule."],
          ["Orianna", "Elle a plus de portée et protège. [[Roam]] plutôt que de forcer."],
          ["Anivia", "Son mur coupe ta griffe. Entre quand son mur est utilisé."]
        ],
        easy: [
          ["Zed", "Il doit venir au contact : cercle et ultime sur toi."],
          ["Katarina", "Elle saute sur toi : cercle quand elle arrive."],
          ["Akali", "Au contact : cercle, puis ultime sur elle."],
          ["Yasuo", "Il fonce sur toi : cercle à son arrivée."],
          ["Fizz", "Il saute sur toi : garde le cercle pour après sa perche."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton cercle et ton ultime immobilisent : il garde sa tornade pour ceux que tu as gelés."],
        ["MissFortune", "Ton cercle garde les ennemis immobiles sous sa pluie de balles."],
        ["JarvanIV", "Son arène enferme la cible : ta griffe t'amène au centre et ton cercle gèle tout le monde."],
        ["Amumu", "Vos deux contrôles de zone s'enchaînent : les ennemis restent immobiles longtemps."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : une deuxième stase en plus de ton ultime."],
        ["Contre de la RM", [3135], "Bâton du vide : tes sorts traversent leur résistance magique."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ton [[engage]] tue la cible gelée."]
      ],
      teamfight: "Attends le moment où leur carry est à portée de ta griffe. E, recast, ultime sur lui, cercle sur ceux qui sont autour, puis lance. Si leurs assassins plongent sur toi, cercle puis ultime sur toi.",
      mistakes: {
        deb: [
          ["Te téléporter au milieu d'eux sans ultime", "Tu n'as plus rien pour survivre : attends ton ultime."],
          ["Lancer le cercle de trop loin", "Il est petit : garde-le pour ceux qui sont collés à toi."],
          ["Ultime sur leur tank", "Il n'arrête rien d'important : vise leur carry."]
        ],
        adv: [
          ["Recast E prévisible", "Ils attendent ton arrivée : garde la griffe en l'air et choisis le moment."],
          ["R sur toi trop tôt", "L'assassin attend la fin : lance-le quand il a utilisé ses sorts."],
          ["Rester en ligne contre un mage à longue portée", "Tu perds le [[poke]] : [[roam]] avec E."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur toi.", "Cercle quand ils arrivent, puis ultime sur toi."],
          ["Ils vont te harceler de loin.", "Reste derrière tes sbires et va aider ailleurs."]
        ],
        adv: [
          ["Ils ont des mages à longue portée.", "[[Roam]] avec E et entre en [[teamfight]] par le côté."],
          ["Ils ont un bouclier anti-[[CC]].", "Gèle la cible qui ne l'a pas reçu."]
        ]
      },
      compact: {
        deb: {
          early: ["Lance par les sbires", "Cercle s'il approche", "Reste derrière"],
          mid: ["Griffe pour aider", "Ultime sur leur carry"],
          late: ["Entre avec ton équipe", "Ultime sur toi si besoin"],
          keys: ["Z : cercle de givre", "E : griffe téléporte", "R : gèle"]
        },
        adv: {
          early: ["Poke A prolongée", "Prio de la vague", "Luden en premier"],
          mid: ["Roam avec E", "Gank avec R"],
          late: ["Engage E puis R", "R défensif contre dive"],
          keys: ["Z contre assassins", "Zhonya en plus de R", "E par les murs"]
        }
      }
    }
  }
};
