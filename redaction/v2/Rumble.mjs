export default {
  id: 'Rumble',
  roles: {
    top: {
      identity: {
        deb: "Rumble est un petit pilote dans un <b>robot</b> qui chauffe. Chaque sort fait monter sa <b>Vapeur</b> : à moitié, ses sorts sont plus forts ; au maximum, il <b>surchauffe</b> et ne peut plus lancer de sorts un moment. Son lance-flammes <kbd>A</kbd> brûle tout devant lui, et son ultime <kbd>R</kbd> pose un <b>tapis de feu</b> qui ralentit.",
        adv: "Combattant AP de zone : «Titan de bric-à-brac» gère la Vapeur (Zone rouge 50-100 = sorts renforcés, Surchauffe à 100 = plus de sorts mais autos brûlantes). «Lance-flammes» gros dégâts en cône, «Harpon électrique» [[slow]] + réduction de RM, «Bouclier recyclé» [[shield]] + [[MS]]. «Éradication» : ligne de feu énorme. Sa [[win condition]] : gagner la ligne en Zone rouge, puis R sur les [[teamfight]] serrés."
      },
      spells: {
        P: {
          deb: ["Chaque sort chauffe ton robot. Entre la moitié et le maximum, tes sorts sont plus forts : reste dans cette zone. Au maximum, tu ne peux plus rien lancer pendant quelques secondes.", "Lancer tous tes sorts sans regarder la jauge : tu surchauffes en plein combat."],
          adv: ["«Titan de bric-à-brac» : Zone rouge = sorts renforcés, Surchauffe = autos magiques mais silence. Lance Z hors combat pour garder la jauge à 50.", "Surchauffe au début du [[trade]]."],
          kw: ["Vapeur : sorts plus forts", "Évite de surchauffer"]
        },
        A: {
          deb: ["Tu craches des flammes devant toi pendant trois secondes. Reste tourné vers l'ennemi : c'est ton sort le plus fort.", "Lancer les flammes puis te détourner."],
          adv: ["«Lance-flammes» : cône de dégâts sur la durée, renforcé en Zone rouge. Garde la cible dans le cône (E pour la ralentir).", "A sans E : la cible sort du cône."],
          kw: ["A : lance-flammes", "Reste tourné vers lui"]
        },
        Z: {
          deb: ["Tu te protèges d'un bouclier et cours un peu plus vite. Lance-le pour garder ta jauge chaude sans combattre.", "Le garder quand tu prends des coups."],
          adv: ["«Bouclier recyclé» : [[shield]] + [[MS]], courte recharge. Lance-le pour gérer la Vapeur et encaisser les [[trade]].", "Z gâché en surchauffe : impossible, lance-le avant."],
          kw: ["Z : bouclier et vitesse", "Garde la jauge chaude"]
        },
        E: {
          deb: ["Tu tires un harpon qui ralentit l'ennemi et le rend plus fragile à la magie. Tu as deux harpons.", "Tirer les deux harpons d'un coup à travers les sbires."],
          adv: ["«Harpon électrique» : deux charges, [[slow]] et réduction de RM. Garde la cible dans le lance-flammes.", "E dans les sbires : pas de [[slow]] sur le champion."],
          kw: ["E : harpon qui ralentit", "Deux harpons"]
        },
        R: {
          deb: ["Tu poses une ligne de feu : les ennemis dessus brûlent et ralentissent. Dessine-la le long de leur chemin, sur leur groupe.", "La lancer sur un seul ennemi qui en sort tout de suite."],
          adv: ["«Éradication» : ligne de dégâts et [[slow]] tracée (glisser). Dans les couloirs, sur les [[objectif]] et derrière leur groupe pour couper la fuite.", "R en travers : ils sortent vite."],
          kw: ["R : ligne de feu", "Trace-la sur leur groupe"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour ralentir l'ennemi, puis <kbd>A</kbd> en restant tourné vers lui. <kbd>Z</kbd> pour te protéger et garder ta jauge chaude. Dans les combats, <kbd>R</kbd> le long de leur groupe.",
        adv: "Zone rouge → E → A → E → Z. [[Teamfight]] : R tracé le long → E → A."
      },
      combos: [
        { n: 'Échange', k: 'E A Z', deb: "Harpon, flammes, bouclier.", adv: "E → A → Z en Zone rouge." },
        { n: 'Combat', k: 'R E A', deb: "Tapis de feu, harpon, flammes.", adv: "R → E → A → E." },
        { n: 'Chauffe', k: 'Z', deb: "Bouclier pour garder la chaleur.", adv: "Z hors combat." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Flammes sur l'ennemi quand il prend un sbire."],
          ["Niveaux 4 à 6", "Garde ta jauge chaude avant d'échanger."],
          ["Niveau 6", "Ligne de feu pour finir un ennemi."],
          ["Après 14:00", "Ligne de feu sur leur groupe aux objectifs."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] en Zone rouge, [[lane bully]]."],
          ["6 à 14", "R au [[drake]] avec Téléportation."],
          ["14 à 25", "R dans les couloirs."],
          ["25+", "R derrière leur groupe."]
        ]
      },
      waves: [
        ["Pour échanger", "Chauffe avec le bouclier, puis flammes."],
        ["Pour pousser", "Flammes sur la vague."],
        ["Avant un dragon", "Pousse et rejoins."]
      ],
      spikes: {
        strong: "Niveaux 3 à 6, puis premier objet.",
        weak: "Contre les adversaires à distance.",
        list: [["Niveau 6", "Ligne de feu"], ["Premier objet", "Brûlure magique", 6653], ["Deux objets", "Ralentit", 3116], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance et te repousse. Laisse la vague près de ta tour."],
          ["Quinn", "Elle te harcèle hors de ta portée. Harpon quand elle s'approche."],
          ["Kennen", "Il te harcèle et t'étourdit. Bouclier et attends ton jungler."],
          ["Teemo", "Il te harcèle de loin. Flammes quand il approche."],
          ["Gwen", "Elle bat tes flammes au contact. Échanges courts."]
        ],
        easy: [
          ["Garen", "Il doit venir au contact : flammes et harpons."],
          ["Darius", "Tes harpons le gardent loin et tes flammes le brûlent."],
          ["Nasus", "Il est faible tôt : brûle-le."],
          ["Sion", "Il est lent : flammes pendant sa charge."],
          ["Gragas", "Ton bouclier encaisse ses sorts."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène garde les ennemis sur ta ligne de feu."],
        ["Amumu", "Son ultime les fige sur ta ligne de feu."],
        ["Orianna", "Son ultime regroupe les ennemis dans tes flammes."],
        ["Sejuani", "Son ultime gèle : tes flammes et ta ligne touchent."]
      ],
      builds: [
        ["Pour brûler", [6653], "Tourment de Liandry : brûlure sur tes flammes."],
        ["Pour ralentir", [3116], "Sceptre de Rylai : tes sorts ralentissent."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des plongeurs", [3157], "Sablier de Zhonya."],
        ["Contre de la RM", [3135], "Bâton du vide."]
      ],
      teamfight: "Trace ta ligne de feu le long de leur groupe, ou derrière eux pour couper leur fuite. Puis harpon et flammes sur ceux qui restent dedans. Garde ta jauge chaude sans surchauffer.",
      mistakes: {
        deb: [
          ["Surchauffer en plein combat", "Regarde ta jauge et attends un peu entre deux sorts."],
          ["Se détourner pendant les flammes", "Reste tourné vers l'ennemi."],
          ["Ligne de feu en travers", "Trace-la le long de leur chemin."]
        ],
        adv: [
          ["Jauge froide avant le [[trade]]", "Z hors combat pour chauffer."],
          ["A sans E", "Ralentis-les pour qu'ils restent dans le cône."],
          ["R sans couloir", "Joue près des passages étroits."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Laisse la vague près de ta tour."],
          ["Ils jouent groupés.", "Ligne de feu sur eux."]
        ],
        adv: [
          ["Ils ont du [[kite]].", "Rylai et E."],
          ["Ils ont du [[dive]].", "Zhonya."]
        ]
      },
      compact: {
        deb: {
          early: ["Flammes sur l'ennemi", "Garde ta jauge chaude", "Évite de surchauffer"],
          mid: ["Ligne de feu pour finir", "Pousse avec les flammes"],
          late: ["Ligne de feu sur leur groupe", "Flammes sur ceux dedans"],
          keys: ["A : lance-flammes", "E : harpon qui ralentit", "R : ligne de feu"]
        },
        adv: {
          early: ["Trade en Zone rouge", "Liandry en premier", "Z pour chauffer"],
          mid: ["R au drake", "TP sur le dragon"],
          late: ["R dans les couloirs", "Zhonya contre dive"],
          keys: ["Surchauffe : autos", "E réduit la RM", "R derrière eux"]
        }
      }
    },
    mid: {
      identity: {
        deb: "Au milieu, Rumble <b>pousse sa vague</b> très vite avec son lance-flammes et <b>harcèle</b> le mage ennemi au contact. Son ultime est une arme redoutable pour les combats autour du <b>dragon</b>.",
        adv: "Mid de [[skirmish]] : [[waveclear]] A, [[prio]], puis [[roam]] vers la rivière où R est très fort dans les passages. Moins de portée que les mages : joue les angles et le Z. Sa [[win condition]] : gagner les combats de rivière et de [[drake]] avec R."
      },
      spells: {
        P: {
          deb: ["Garde ta jauge entre la moitié et le maximum avant d'aller au combat.", "Arriver froid sur un combat : lance Z en chemin pour chauffer."],
          adv: ["«Titan de bric-à-brac» : chauffe avant les [[skirmish]] de rivière.", "Surchauffe avant le combat : attends que la jauge redescende."],
          kw: ["Chauffe avant le combat", "Évite la surchauffe"]
        },
        A: {
          deb: ["Tes flammes tuent la vague vite : pousse puis bouge.", "Flammes seulement sur le mage, sans la vague : pousse aussi pour pouvoir bouger."],
          adv: ["«Lance-flammes» : [[waveclear]] et dégâts au contact.", "A sur le mage hors portée : approche avec Z d'abord."],
          kw: ["A : tue la vague", "Puis bouge"]
        },
        Z: {
          deb: ["Bouclier contre le harcèlement du mage, et vitesse pour aller à la rivière.", "Le garder quand le mage te harcèle : lance-le à chaque recharge."],
          adv: ["«Bouclier recyclé» : encaisse le [[poke]], [[MS]] de [[roam]].", "Z en surchauffe : impossible, gère ta jauge."],
          kw: ["Z : bouclier contre poke", "Vitesse pour bouger"]
        },
        E: {
          deb: ["Harpon pour ralentir le mage qui s'enfuit.", "Harpons à travers les sbires : vise par un angle libre."],
          adv: ["«Harpon électrique» : [[slow]] sur les mages sans fuite.", "E à travers la vague : vise le mage par un angle."],
          kw: ["E : ralentit le mage", "Puis flammes"]
        },
        R: {
          deb: ["Ligne de feu dans la rivière ou au dragon : les ennemis passent dessus.", "Ligne de feu sur un seul ennemi : garde-la pour le dragon."],
          adv: ["«Éradication» : contrôle de zone aux [[drake]] et dans la rivière.", "R loin des passages : attends qu'ils entrent dans un couloir."],
          kw: ["R : feu au dragon", "Dans la rivière"]
        }
      },
      links: {
        deb: "Flammes <kbd>A</kbd> sur la vague, bouclier <kbd>Z</kbd> pour aller à la rivière. Au dragon, <kbd>R</kbd> dans le passage, puis <kbd>E</kbd> et <kbd>A</kbd>.",
        adv: "A [[waveclear]] → Z [[roam]]. [[Skirmish]] : R passage → E → A."
      },
      combos: [
        { n: 'Vague', k: 'A', deb: "Flammes sur les sbires.", adv: "A [[waveclear]]." },
        { n: 'Dragon', k: 'R E A', deb: "Ligne de feu, harpon, flammes.", adv: "R → E → A." },
        { n: 'Protection', k: 'Z', deb: "Bouclier contre le harcèlement.", adv: "Z contre le [[poke]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Pousse la vague avec les flammes."],
          ["Niveaux 4 à 6", "Va à la rivière quand ton jungler y est."],
          ["Niveau 6", "Ligne de feu au dragon."],
          ["Après 14:00", "Ligne de feu dans les couloirs."]
        ],
        adv: [
          ["0 à 6", "[[Prio]], [[waveclear]]."],
          ["6 à 14", "[[Skirmish]] de rivière, R au [[drake]]."],
          ["14 à 25", "R sur les [[objectif]]."],
          ["25+", "R en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour bouger", "Pousse avec les flammes, puis va à la rivière."],
        ["Contre un mage à portée", "Bouclier et pousse."],
        ["Avant le dragon", "Pousse la vague du milieu."]
      ],
      spikes: {
        strong: "Niveau 6, puis premier objet.",
        weak: "Contre les mages qui le harcèlent de loin.",
        list: [["Niveau 6", "Feu au dragon"], ["Premier objet", "Brûlure magique", 6653], ["Deux objets", "Sorts qui ralentissent", 3116], ["Trois objets", "Contre les plongeurs", 3157]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il te harcèle hors de ta portée. Bouclier et pousse, puis va à la rivière."],
          ["Syndra", "Sa portée te tient loin. Harpon quand elle s'approche."],
          ["Anivia", "Son mur te bloque. Pousse et bouge."],
          ["Viktor", "Il te harcèle de loin. Bouclier contre son laser."],
          ["Orianna", "Sa sphère te harcèle. Flammes quand elle s'approche."]
        ],
        easy: [
          ["Yasuo", "Ses attaques au contact prennent tes flammes, et ton harpon passe son mur de vent."],
          ["Yone", "Il doit venir au contact : flammes et harpons."],
          ["Akali", "Ses dégâts te font peu au début, et tes flammes touchent sa brume."],
          ["Katarina", "Tes flammes la brûlent au contact."],
          ["Qiyana", "Ton bouclier encaisse son combo."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène les garde sur ta ligne de feu."],
        ["Amumu", "Son ultime les fige sur ta ligne de feu."],
        ["Sejuani", "Son ultime gèle sur ta ligne de feu."],
        ["Nautilus", "Son ultime soulève sur ta ligne de feu."]
      ],
      builds: [
        ["Pour brûler", [6653], "Tourment de Liandry."],
        ["Pour ralentir", [3116], "Sceptre de Rylai."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."],
        ["Contre de la RM", [3135], "Bâton du vide."]
      ],
      teamfight: "Combats dans la rivière et au dragon : trace ta ligne de feu dans le passage, puis harpon et flammes. Contre des mages à distance, attends qu'ils entrent dans ta zone.",
      mistakes: {
        deb: [
          ["Rester au milieu sans bouger", "Pousse et va à la rivière."],
          ["Ligne de feu loin des passages", "Vise les couloirs et le dragon."],
          ["Arriver froid", "Chauffe avec le bouclier avant."]
        ],
        adv: [
          ["[[Trade]] contre un mage à portée", "Pousse et [[roam]]."],
          ["Surchauffe au mauvais moment", "Gère ta jauge."],
          ["R sur un seul ennemi", "Vise un groupe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Bouclier et pousse."],
          ["Ils vont se battre au dragon.", "Ligne de feu dans le passage."]
        ],
        adv: [
          ["Ils ont du [[poke]].", "[[Engage]] avec ton jungler."],
          ["Ils ont du [[dive]].", "Zhonya."]
        ]
      },
      compact: {
        deb: {
          early: ["Pousse avec les flammes", "Bouclier contre le mage", "Va à la rivière"],
          mid: ["Ligne de feu au dragon", "Harpon puis flammes"],
          late: ["Feu dans les couloirs", "Chauffe avant le combat"],
          keys: ["A : tue la vague", "Z : bouclier et vitesse", "R : feu au dragon"]
        },
        adv: {
          early: ["Prio de vague", "Waveclear avec A", "Liandry en premier"],
          mid: ["Skirmish de rivière", "R au drake"],
          late: ["R sur les objectifs", "Zhonya contre dive"],
          keys: ["Gère la Vapeur", "E ralentit les mages", "R dans les passages"]
        }
      }
    }
  }
};
