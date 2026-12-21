export default {
  id: 'Hecarim',
  roles: {
    jungle: {
      identity: {
        deb: "Hécarim est un centaure fantôme qui <b>court très vite</b>. Plus il va vite, plus il tape fort. Sa charge <kbd>E</kbd> le fait galoper et <b>repousse</b> l'ennemi. Son ultime <kbd>R</kbd> le fait charger avec des cavaliers et <b>fait peur</b> aux ennemis à l'arrivée.",
        adv: "Jungler AD de vitesse : «Galop» convertit la [[MS]] bonus en AD, «Carnage» se cumule et réduit sa recharge quand il touche, «Charge dévastatrice» repousse avec des dégâts croissants selon la distance parcourue. «Légion des ombres» charge en ligne puis peur de zone. Sa [[win condition]] : [[clear]] rapide, [[gank]] avec E depuis loin, et [[engage]] R sur la [[backline]] en [[teamfight]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Hécarim tue ses camps très vite en tournant avec <kbd>A</kbd>. Commence au Red, fais tout, puis va aider une ligne.",
        adv: "[[Full clear]] Red → Blue très rapide (A spam), puis [[gank]] avec E lancé de loin pour la distance maximale ; le niveau 6 transforme chaque [[gank]] en kill."
      },
      spells: {
        P: {
          deb: ["Plus tu cours vite, plus tu tapes fort. Les objets et sorts qui donnent de la vitesse te rendent plus dangereux.", "Rester immobile en combat : tu perds ta vitesse, donc tes dégâts."],
          adv: ["«Galop» : AD bonus selon la [[MS]] bonus, et passage à travers les unités. Ton build (Trinité, Danse de la mort) et E l'alimentent.", "Négliger la [[MS]] : sans elle, Hécarim est un bruiser moyen."],
          kw: ["Vitesse : plus de dégâts", "Ne reste pas immobile"]
        },
        A: {
          deb: ["Tu frappes tout autour de toi. Si tu touches, tu tapes plus fort la fois suivante et le sort revient plus vite. Lance-le sans arrêt.", "Le lancer loin des ennemis : il doit toucher pour se cumuler."],
          adv: ["«Carnage» : zone autour de toi, cumuls de dégâts et réduction de recharge s'il touche. Ton [[clear]] et tes dégâts en combat : spam en continu au contact.", "Laisser retomber les cumuls avant d'arriver sur la cible."],
          kw: ["A : frappe autour", "Lance-le sans arrêt"]
        },
        Z: {
          deb: ["Tu deviens plus résistant et tu blesses les ennemis autour. Tu te <b>soignes</b> d'une partie des dégâts qu'ils prennent, même ceux de tes alliés.", "L'oublier en combat : il te soigne beaucoup au milieu des ennemis."],
          adv: ["«Essence de la peur» : armure, RM, dégâts de zone et soin sur les dégâts subis par les ennemis proches. Active-le en entrant dans un [[teamfight]] ou en [[clear]].", "Z loin des ennemis : le soin dépend des dégâts autour de toi."],
          kw: ["Z : soin et défense", "Au milieu du combat"]
        },
        E: {
          deb: ["Tu galopes de plus en plus vite et tu traverses les unités. Ta prochaine attaque <b>repousse</b> l'ennemi. Plus tu as couru, plus elle fait mal.", "La lancer tout près de l'ennemi : lance-la de loin pour arriver très vite."],
          adv: ["«Charge dévastatrice» : [[MS]] croissante, passage à travers les unités, auto qui repousse avec des dégâts selon la distance. Repousse la cible vers ta [[lane]] alliée ou ta tour.", "E au contact : peu de dégâts et pas de vitesse."],
          kw: ["E : galope et repousse", "Lance-le de loin"]
        },
        R: {
          deb: ["Tu charges en ligne droite avec des cavaliers fantômes. À l'arrivée, les ennemis autour <b>ont peur</b> et s'enfuient.", "La lancer sur un seul ennemi loin de ton équipe : vise un groupe ou le tireur."],
          adv: ["«Légion des ombres» : charge en ligne (dégâts), peur de zone à l'arrivée selon la distance. Entre sur leur [[backline]] avec R, puis E pour repousser le carry vers ton équipe.", "R court : la peur est plus courte quand la charge est courte."],
          kw: ["R : charge et fait peur", "Sur leur groupe"]
        }
      },
      links: {
        deb: "Galope avec <kbd>E</kbd> depuis loin, attaque pour repousser. Frappe autour avec <kbd>A</kbd> sans arrêt, <kbd>Z</kbd> pour te soigner. Ultime <kbd>R</kbd> pour faire peur à tout un groupe.",
        adv: "E (de loin) → R (fear) → auto repoussante → A spam → Z. La vitesse alimente Galop : chaque objet de [[MS]] augmente le [[burst]]."
      },
      combos: [
        { n: 'Gank', k: 'E AA A', deb: "Galop <kbd>E</kbd> depuis loin, attaque qui repousse, puis <kbd>A</kbd>.", adv: "E de loin, auto (repoussée vers ton allié), A." },
        { n: 'Engage', k: 'E R AA A Z', deb: "Galop, ultime sur le groupe, attaque, <kbd>A</kbd>, <kbd>Z</kbd>.", adv: "E, R (peur), auto, A, Z au centre." },
        { n: 'Camp', k: 'A Z A', deb: "<kbd>A</kbd>, <kbd>Z</kbd>, <kbd>A</kbd> sans arrêt.", adv: "A spam, Z pour le [[sustain]]." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Commence au Red, fais tous tes camps avec <kbd>A</kbd>."],
          ["Niveaux 3 à 5", "Aide une ligne avancée : galop de loin, puis repousse vers ton allié."],
          ["Niveau 6", "Ultime : tes aides deviennent mortelles."],
          ["Après 14:00", "Ultime sur leur groupe au début des combats."]
        ],
        adv: [
          ["0 à 4", "[[Full clear]] rapide, [[gank]] niveau 3 possible."],
          ["4 à 8", "[[Ganks|Gank]] avec E et R."],
          ["8 à 20", "Trinité : [[engage]] sur les objectifs."],
          ["20+", "R sur la [[backline]], E pour repousser le carry."]
        ]
      },
      pathing: [
        ["Lanes gankables", "Celles où l'ennemi est avancé : ta charge le repousse vers ton allié."],
        ["Contre un jungler qui [[invade]]", "Ton [[clear]] est rapide : prends l'autre côté."],
        ["Avant un objectif", "Arrive par le côté avec E pour R sur leur groupe."]
      ],
      spikes: {
        strong: "Niveau 6 et après Trinité.",
        weak: "Contre les [[CC]] qui l'arrêtent dans sa charge.",
        list: [["Niveau 6", "R : peur"], ["Premier objet", "Vitesse et dégâts", 3078], ["Deux objets", "Survit au burst", 6333], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Poppy", "Son Z arrête ta charge et ton ultime. Engage quand son Z est en recharge, ou par un angle qu'elle ne voit pas."],
          ["Rammus", "Sa provocation t'arrête au contact et son armure réduit tes coups. Évite le duel, va aider loin de lui."],
          ["Nunu", "Il te ralentit et sa boule t'arrête. Garde E pour arriver après sa boule."],
          ["Jax", "Son étourdissement de zone t'arrête au contact. Attends qu'il l'utilise."],
          ["Kindred", "Elle te [[kite]] et son ultime t'empêche de finir. R après sa zone."]
        ],
        easy: [
          ["Karthus", "Fragile et lent : E sur lui pendant son [[clear]], il meurt."],
          ["MasterYi", "Il [[farm]] seul : ton [[clear]] plus rapide te donne le niveau 6 avant lui."],
          ["Evelynn", "Faible avant 6 : [[invade]] son côté avec ton [[clear]] rapide."],
          ["Shyvana", "Elle ne [[gank]] pas tôt : tu avances tes lignes avant elle."],
          ["Ivern", "Il ne se bat pas : prends ses camps et [[gank]] ses lignes."]
        ]
      },
      synergy: [
        ["Orianna", "Sa balle sur toi pendant ta charge : son ultime part du centre de leur groupe."],
        ["Kayle", "Son ultime te rend invincible pendant que tu cours dans leur groupe."],
        ["Lulu", "Sa vitesse augmente encore tes dégâts (Galop)."],
        ["Yuumi", "Ses soins et sa vitesse : tu traverses leur équipe."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tu tiens au milieu de leurs autos."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ta charge l'arrête."],
        ["Contre des tanks", [3071], "Couperet noir : ton A spam cumule la réduction d'armure."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : ton Z soigne plus."]
      ],
      teamfight: "Arrive par le côté. E depuis loin, R sur leur [[backline]] pour faire peur à leur groupe, puis E pour repousser le carry vers ton équipe. A sans arrêt, Z au centre.",
      mistakes: {
        deb: [
          ["Charge <kbd>E</kbd> tout près", "Elle a besoin de distance pour la vitesse et les dégâts : lance-la de loin."],
          ["Rester immobile en combat", "Ta vitesse fait tes dégâts : bouge sans arrêt."],
          ["Ultime sur un ennemi seul loin de ton équipe", "Vise leur groupe ou leur tireur."]
        ],
        adv: [
          ["R court", "La peur dure moins : lance R de plus loin."],
          ["E qui repousse vers leur équipe", "Place-toi derrière la cible avant l'auto pour la renvoyer vers la tienne."],
          ["Engager dans leurs [[CC]]", "Un [[CC]] pendant la charge t'arrête : attends qu'ils l'utilisent."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'arrêter avec un contrôle pendant ta charge.", "Attends qu'ils l'utilisent avant de charger."],
          ["Ils vont mettre des balises dans la rivière.", "Passe par un autre chemin pour arriver par surprise."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]] ponctuel.", "Mercure, et R après leur [[engage]]."],
          ["Ils [[kite]] ta charge.", "R pour arriver, E pour coller."]
        ]
      },
      compact: {
        deb: {
          early: ["Red puis tous les camps", "A sans arrêt", "Galop de loin"],
          mid: ["Ultime sur leur groupe", "Repousse vers ton allié"],
          late: ["Arrive par le côté", "Ultime sur leur tireur"],
          keys: ["Vitesse : plus de dégâts", "E de loin", "R : peur"]
        },
        adv: {
          early: ["Full clear rapide", "Gank E de loin", "A spam"],
          mid: ["Trinité en premier", "R sur ganks"],
          late: ["R backline", "E vers ton équipe"],
          keys: ["R de loin", "Mercure contre CC", "Z au centre"]
        }
      }
    }
  }
};
