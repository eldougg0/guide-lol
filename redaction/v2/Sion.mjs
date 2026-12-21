export default {
  id: 'Sion',
  roles: {
    top: {
      identity: {
        deb: "Sion est un <b>géant mort-vivant</b> très solide. Il charge un gros coup de hache qui <b>étourdit</b> s'il est assez chargé <kbd>A</kbd>, se protège avec un bouclier <kbd>Z</kbd> et fonce à travers la carte avec son ultime <kbd>R</kbd>. Même mort, il <b>revient un moment</b> pour frapper encore.",
        adv: "[[Tank]] de [[scaling]] : «Fracas meurtrier» chargé projette et étourdit. «Feu intérieur» donne un [[shield]] et cumule des PV max à chaque kill (sbires compris). «Cri du tueur» [[slow]], réduit l'armure et rebondit sur les sbires. «Assaut inarrêtable» est un [[engage]] imparable de longue distance. «Gloire posthume» le ramène pour une seconde vie. Sa [[win condition]] : farmer ses PV, puis engager ou [[split push]]."
      },
      spells: {
        P: {
          deb: ["Quand tu meurs, tu reviens quelques secondes. Tes attaques sont très rapides et font mal, mais ta vie baisse vite. Frappe le plus proche.", "Courir pendant ta seconde vie : frappe tout de suite l'ennemi le plus proche."],
          adv: ["«Gloire posthume» : résurrection courte, autos rapides en % PV max et vol de vie.", "Marcher vers un carry loin : frappe la cible à portée, tu n'as pas le temps."],
          kw: ["Mort : revient frapper", "Frappe le plus proche"]
        },
        A: {
          deb: ["Tu charges un gros coup de hache devant toi. Assez chargé, il <b>projette et étourdit</b>. Relâche avant si l'ennemi s'éloigne.", "Charger quand l'ennemi peut sortir de la zone : lance-le quand il est ralenti."],
          adv: ["«Fracas meurtrier» : charge, dégâts croissants, knock-up + [[stun]] si chargé à fond.", "A à pleine charge sans contrôle avant : pose E d'abord."],
          kw: ["A : coup chargé", "Assez chargé : étourdit"]
        },
        Z: {
          deb: ["Tu reçois un bouclier, puis tu peux le faire exploser autour de toi. Chaque sbire ou ennemi que tu tues te donne des PV max pour toujours.", "Oublier de tuer des sbires : chaque dernier coup te rend plus solide."],
          adv: ["«Feu intérieur» : [[shield]] + explosion en % PV max, PV permanents sur kills.", "Laisser le bouclier sans exploser : réactive-le pour les dégâts."],
          kw: ["Z : bouclier puis explosion", "Chaque kill : PV en plus"]
        },
        E: {
          deb: ["Une onde courte qui ralentit le premier ennemi et baisse son armure. Si elle touche un sbire, il est projeté et frappe ceux derrière lui.", "La tirer droit sans sbire ni ennemi : vise par un sbire pour toucher derrière."],
          adv: ["«Cri du tueur» : [[slow]] + réduction d'armure, rebond via sbire. Prépare ton A.", "E à l'aveugle : vise un sbire aligné avec le champion."],
          kw: ["E : onde qui ralentit", "Rebondit sur les sbires"]
        },
        R: {
          deb: ["Tu charges en ligne droite de plus en plus vite. Rien ne t'arrête. Au contact d'un ennemi, il est projeté et étourdi.", "Charger droit vers une tour ennemie : vise un mur ou un groupe d'ennemis."],
          adv: ["«Assaut inarrêtable» : charge imparable, [[CC]] selon la distance. [[Engage]] global ou fuite.", "R sans ton équipe derrière : attends qu'elle puisse suivre."],
          kw: ["R : charge imparable", "Ton équipe doit suivre"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour le ralentir, puis <kbd>A</kbd> chargé. <kbd>Z</kbd> pour te protéger, puis fais-le exploser.",
        adv: "E → A chargé → Z (explosion). R pour engager depuis loin."
      },
      combos: [
        { n: 'Échange', k: 'E A Z', deb: "Ralentis, gros coup, bouclier.", adv: "E → A chargé → Z explosé." },
        { n: 'Engagement', k: 'R A Z', deb: "Charge, coup, bouclier.", adv: "R → A → Z au contact." },
        { n: 'Farm', k: 'Z A', deb: "Bouclier, coup sur la vague.", adv: "Z et A sur la vague pour les PV." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Prends tous les sbires possibles."],
          ["Niveaux 4 à 6", "Gros coup sur l'ennemi ralenti."],
          ["Niveau 6", "Charge depuis loin sur les combats."],
          ["Après 14:00", "Ouvre les combats avec ta charge."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] des PV au Z, échanges courts."],
          ["6 à 14", "R d'[[engage]] sur bot et mid."],
          ["14 à 25", "[[Frontline]] et [[split push]]."],
          ["25+", "R sur la [[backline]], seconde vie."]
        ]
      },
      waves: [
        ["Pour farmer", "Z sur la vague : chaque kill compte."],
        ["Contre un adversaire plus fort", "Laisse la vague à ta tour et farm."],
        ["Avant un ultime", "Pousse puis fonce vers un autre combat."]
      ],
      spikes: {
        strong: "Niveau 6 et après 25 minutes.",
        weak: "Niveaux 1 à 5 contre les combattants agressifs.",
        list: [["Niveau 6", "Charge imparable"], ["Premier objet", "PV qui montent", 3084], ["Deux objets", "Très solide", 6665], ["Trois objets", "Contre les attaques", 3075]]
      },
      matchups: {
        hard: [
          ["Fiora", "Sa parade bloque ton gros coup. Charge seulement après sa parade."],
          ["Vayne", "Ses dégâts fixes ignorent tes PV. Farm à ta tour et joue les combats."],
          ["Gwen", "Ses dégâts magiques te font mal. Évite les longs échanges et farm."],
          ["Darius", "Il te punit en échange long. Reste derrière tes sbires et farm au Z."],
          ["Kayle", "Elle devient forte en fin de partie. Prends tes PV et pousse-la tôt."]
        ],
        easy: [
          ["Malphite", "Il a peu de dégâts tôt : farm tes PV tranquillement."],
          ["Ornn", "Vous êtes deux tanks : farm et ouvre les combats avant lui."],
          ["Yorick", "Ses goules meurent sous ton Z : farm et réactive-le sur la vague."],
          ["Nasus", "Il est faible tôt : pousse-le et ralentis-le avec E."],
          ["Singed", "Il court : ton gros coup chargé l'attend dans sa traînée."]
        ]
      },
      synergy: [
        ["Orianna", "Sa boule sur toi : ta charge l'emmène au milieu d'eux."],
        ["Yasuo", "Ton gros coup projette : il enchaîne avec son ultime."],
        ["MissFortune", "Ta charge les étourdit : elle lance son ultime."],
        ["Galio", "Il te rejoint quand tu charges : double engage."]
      ],
      builds: [
        ["Pour cumuler des PV", [3084], "Cœuracier : PV qui montent à chaque combat."],
        ["Contre des dégâts physiques", [3075, 3047], "Cotte épineuse et Coques : contre les autos."],
        ["Contre des mages", [3111, 6665], "Sandales et Jak'Sho : résistances et moins de CC."],
        ["Contre des tireurs", [3143], "Présage de Randuin : réduit leurs critiques."]
      ],
      teamfight: "Ouvre le combat avec ta charge sur leur backline ou leur groupe. Gros coup chargé quand ils sont ralentis, bouclier, puis tiens la ligne. À ta mort, frappe encore le plus proche.",
      mistakes: {
        deb: [
          ["Rater les derniers coups", "Chaque kill te donne des PV."],
          ["Gros coup sur un ennemi libre", "Il sort de la zone pendant la charge : ralentis-le d'abord."],
          ["Charger seul", "Attends que ton équipe suive."]
        ],
        adv: [
          ["Z sans réactivation", "Fais-le exploser pour les dégâts."],
          ["Seconde vie vers un carry lointain", "Ta seconde vie est courte : frappe le plus proche."],
          ["R dans une tour", "Vise un mur ou un groupe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont échapper à ton gros coup.", "Ralentis-les avec E avant de charger le coup."],
          ["Ils vont te harceler en ligne.", "Farm à ta tour, tu deviens solide."]
        ],
        adv: [
          ["Ils ont des dégâts en % PV.", "Ta vie ne te protège plus : armure et combats courts."],
          ["Ils ont du [[split push]].", "R pour revenir vite au combat."]
        ]
      },
      compact: {
        deb: {
          early: ["Prends tous les sbires", "Ralentis puis gros coup", "Bouclier sur l'échange"],
          mid: ["Charge sur les combats", "Pousse avant de partir"],
          late: ["Ouvre avec la charge", "Frappe encore mort"],
          keys: ["A : coup qui étourdit", "Z : bouclier et PV", "R : charge imparable"]
        },
        adv: {
          early: ["Farm des PV", "Échanges courts", "E par un sbire"],
          mid: ["R d'engage", "Cœuracier en premier"],
          late: ["Frontline devant l'équipe", "Split push"],
          keys: ["A chargé : stun", "Z explosé", "Seconde vie : proche"]
        }
      }
    }
  }
};
