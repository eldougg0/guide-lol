export default {
  id: 'Evelynn',
  roles: {
    jungle: {
      identity: {
        deb: "Evelynn est une démone qui devient <b>invisible</b> à partir du niveau 6 quand elle ne combat pas. Elle s'approche sans être vue, <b>charme</b> sa cible avec <kbd>Z</kbd> (l'ennemi marche vers elle), puis la tue en quelques secondes. Son ultime <kbd>R</kbd> finit les ennemis bas et la fait <b>reculer d'un bond</b>.",
        adv: "Assassin AP furtif : «Ombre démoniaque» donne le camouflage hors combat dès le niveau 6 et soigne à bas PV. «Séduction» charme plus longtemps et réduit la RM si tu attends avant de frapper. «Faiseuse de veuves» inflige un énorme bonus sous 30 % de PV et te téléporte en arrière, non ciblable. Sa [[win condition]] : [[farm]] jusqu'au niveau 6, puis [[pick]] les cibles fragiles isolées dans le brouillard."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Avant le niveau 6, Evelynn est faible : elle fait <b>toute sa jungle</b> sans aider les lignes. Au niveau 6, elle devient invisible et va surprendre les ennemis.",
        adv: "[[Full clear]] Red → Blue, puis deuxième tour de camps : l'objectif est le niveau 6 le plus vite possible. Avant 6, ne [[gank]] que si la cible est très basse et sans Flash."
      },
      spells: {
        P: {
          deb: ["Hors combat, tu te caches dans ton ombre : à partir du niveau 6, tu deviens <b>invisible</b> pour les ennemis, sauf de tout près ou avec une balise rouge. Si ta vie est basse, l'ombre te soigne.", "Passer tout près d'un ennemi : il voit une silhouette et sait que tu es là. Contourne-le."],
          adv: ["«Ombre démoniaque» : camouflage dès le 6 (révélée par les balises de contrôle et à courte portée), soin à bas PV. Un œil apparaît au-dessus de l'ennemi quand il est près de te voir.", "Traverser une balise de contrôle : tu es révélée et ton [[pick]] est perdu."],
          kw: ["Niveau 6 : invisible", "Évite les balises rouges"]
        },
        A: {
          deb: ["Tu frappes le premier ennemi touché, puis tu peux tirer des piques vers lui plusieurs fois.", "La lancer sur un sbire alors que tu veux toucher un champion : la première frappe touche le premier."],
          adv: ["«Piques de haine» : premier coup en [[skillshot]], puis plusieurs relances de piques sur la cible. Tes dégâts principaux en combat et en [[clear]].", "Lancer A pour [[clear]] juste avant un [[pick]] : il n'est plus rechargé."],
          kw: ["A : frappe puis piques", "Relance plusieurs fois"]
        },
        Z: {
          deb: ["Tu maudis un ennemi : ton prochain coup le <b>charme</b>, il marche vers toi sans pouvoir rien faire. Si tu attends un peu avant de frapper, le charme dure plus longtemps.", "Frapper tout de suite après : attends que la malédiction soit pleine (environ 2 secondes)."],
          adv: ["«Séduction» : malédiction ciblée, charme au prochain coup ; après le délai, charme plus long et réduction de RM. Lance-la depuis le camouflage et attends le plein effet avant d'entrer.", "Z puis frappe immédiate : charme court et pas de réduction de RM."],
          kw: ["Z : charme", "Attends avant de frapper"]
        },
        E: {
          deb: ["Coup de fouet sur un ennemi, puis tu cours plus vite. Sorti de l'invisibilité, il te fait <b>sauter</b> sur la cible.", "L'utiliser loin de la cible : rapproche-toi en restant invisible."],
          adv: ["«Coup de fouet» : dégâts en % de PV + [[MS]] ; lancé depuis l'Ombre démoniaque, il te fait dasher sur la cible avec plus de dégâts. Entre avec E depuis le camouflage.", "E révélée : pas de dash, la cible recule."],
          kw: ["E : fouet et vitesse", "Invisible : saute dessus"]
        },
        R: {
          deb: ["Tu frappes devant toi et tu <b>sautes en arrière</b>, intouchable pendant le saut. Les ennemis qui ont peu de vie prennent beaucoup plus de dégâts.", "Le lancer sur un ennemi plein de vie : le bonus ne marche que sous un tiers de sa vie."],
          adv: ["«Faiseuse de veuves» : dégâts en cône, non ciblable, téléportation en arrière ; dégâts très augmentés sous 30 % de PV. C'est ton [[execute]] et ta sortie à la fois.", "R pour engager : tu te retrouves loin de la cible."],
          kw: ["R : finit et recule", "Sous un tiers de vie"]
        }
      },
      links: {
        deb: "Invisible, approche-toi. Malédiction <kbd>Z</kbd>, attends un peu, puis fouet <kbd>E</kbd> (tu sautes dessus) : l'ennemi est charmé. Piques <kbd>A</kbd>, puis ultime <kbd>R</kbd> quand il est bas : tu repars en arrière.",
        adv: "Camouflage → Z (attente du plein effet) → E (dash depuis l'Ombre) → A et relances → R sous 30 % pour [[execute]] et sortir."
      },
      combos: [
        { n: 'Assassinat', k: 'Z E A A R', deb: "<kbd>Z</kbd> invisible, attends, <kbd>E</kbd> pour sauter, <kbd>A</kbd> plusieurs fois, ultime <kbd>R</kbd>.", adv: "Z, plein effet, E dash, A et relances, R sous 30 %." },
        { n: 'Échange rapide', k: 'E A AA', deb: "Fouet <kbd>E</kbd>, piques <kbd>A</kbd>, attaques.", adv: "E, A, auto : [[burst]] sans charme si la cible est déjà basse." },
        { n: 'Sortie', k: 'R', deb: "En danger : ultime <kbd>R</kbd> vers l'arrière.", adv: "R dans la direction opposée à la fuite pour te replacer." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Fais tous tes camps. N'aide pas les lignes : tu es faible avant le niveau 6."],
          ["Niveau 6", "Tu deviens invisible : va surprendre le mid ou le tireur ennemi."],
          ["Niveaux 6 à 11", "Cherche les ennemis seuls, surtout les tireurs et les mages."],
          ["Après 14:00", "Reste invisible autour des combats, et attaque le plus fragile."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]] en boucle, crabe si sûr."],
          ["6 à 14", "[[Pick]] sur les lanes poussées : mid et [[Botlane|botlane]]."],
          ["14 à 25", "[[Flank]] invisible autour des objectifs."],
          ["25+", "Attends le [[teamfight]], entre sur le carry après leur [[engage]]."]
        ]
      },
      pathing: [
        ["Avant le niveau 6", "Fais tous tes camps et ne combats pas."],
        ["Après le niveau 6", "Va vers la lane la plus poussée : la cible est loin de sa tour."],
        ["Contre des balises de contrôle", "Contourne les zones où ils ont posé des balises rouges."]
      ],
      spikes: {
        strong: "Niveau 6 (camouflage), et après Ceinture-roquette.",
        weak: "Niveaux 1 à 5, et contre les balises de contrôle.",
        list: [["Niveau 6", "Invisible"], ["Premier objet", "Saut et burst", 3152], ["Deux objets", "Finit les cibles", 4645], ["Trois objets", "Énormes dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il [[invade]] avant ton niveau 6 et gagne tous les duels. [[Track]]-le, laisse-lui les camps proches de lui et demande à ton mid de couvrir ton entrée de jungle."],
          ["XinZhao", "Il domine les niveaux 1 à 5 et sa charge t'attrape même après ton R. Évite son côté avant 6, et après 6 seulement s'il est déjà bas."],
          ["Kindred", "Elle vole tes camps avec ses marques et gagne en duel tôt. Joue sur le côté opposé et garde ton [[farm]] pour le niveau 6."],
          ["Rengar", "Son saut depuis les buissons te trouve même invisible, et il gagne en duel. Garde R pour sortir quand il arrive."],
          ["Graves", "Il [[invade]] tôt et sa fumée te révèle mal. Ne combats pas avant 6 et contourne ses zones."]
        ],
        easy: [
          ["Karthus", "Il [[farm]] seul et n'a aucune fuite : après ton 6, va le surprendre dans sa jungle, Z, E, A, R."],
          ["Fiddlesticks", "Fragile et lent à lancer sa peur : ton charme le coupe avant qu'il ne te terrifie."],
          ["MasterYi", "Il [[farm]] seul et sa A ne passe pas un charme déjà posé : Z avant qu'il ne te voie."],
          ["Shyvana", "Elle n'a pas de vision ni de [[CC]] fiable : [[pick]] ses lignes poussées après ton 6."],
          ["Ivern", "Il est fragile et laisse ses camps à ses alliés : invisible, Z, il meurt avant son bouclier."]
        ]
      },
      synergy: [
        ["Morgana", "Sa chaîne immobilise longtemps : tu arrives invisible et ton charme se pose à pleine force."],
        ["Lux", "Son immobilisation te laisse le temps d'attendre le plein effet de Z."],
        ["Ahri", "Son charme puis le tien : la cible ne bouge plus pendant tout ton combo."],
        ["Leona", "Son engage force l'ennemi à réagir : tu entres invisible sur le carry qui recule."]
      ],
      builds: [
        ["Contre des tanks", [3135], "Bâton du vide : la pénétration complète la réduction de RM de ton charme."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur riposte quand ton R est en recharge."],
        ["Pour plus de [[burst]]", [3089], "Coiffe de Rabadon : tes piques et ton R tuent en un combo."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] avant ton E te laisse révélée devant eux."]
      ],
      teamfight: "Reste invisible autour du combat. Attends que leur équipe ait engagé et utilisé ses [[CC]], puis charme le carry, E, A, et finis avec R pour sortir.",
      mistakes: {
        deb: [
          ["Aider une ligne avant le niveau 6", "Sans invisibilité, tu es une cible facile : fais tes camps."],
          ["Passer près d'une balise rouge", "Elle te révèle : tu perds la surprise et ils te tombent dessus."],
          ["Frapper tout de suite après Z", "Le charme est court : attends que la malédiction soit pleine (environ 2 secondes)."]
        ],
        adv: [
          ["R pour engager", "Il te téléporte en arrière : tu te retrouves loin de la cible."],
          ["E alors que tu es révélée", "Pas de dash : la cible recule hors de portée."],
          ["Entrer avant leur [[engage]]", "Leurs [[CC]] sont prêts : tu meurs avant ton combo."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont poser des balises rouges pour te voir.", "Contourne ces zones, ou attaque ailleurs."],
          ["Ils vont rester groupés pour se protéger.", "Attends qu'un ennemi s'éloigne seul."]
        ],
        adv: [
          ["Ils achètent beaucoup de balises de contrôle.", "Change de côté de carte, et attaque là où ils n'en ont pas posé."],
          ["Ils [[invade]] avant ton 6.", "[[Track]] leur jungler et laisse les camps contestés."]
        ]
      },
      compact: {
        deb: {
          early: ["Tous tes camps", "N'aide pas avant 6", "Ne combats pas"],
          mid: ["Invisible au niveau 6", "Attaque les ennemis seuls"],
          late: ["Attends leur engage", "Charme le plus fragile"],
          keys: ["Niveau 6 : invisible", "Z : charme", "R : finit et recule"]
        },
        adv: {
          early: ["Full clear rapide", "Crabe si sûr", "Niveau 6 vite"],
          mid: ["Pick sur lanes poussées", "Ceinture-roquette en premier"],
          late: ["Flank invisible", "R sous 30 %"],
          keys: ["Z plein effet", "E depuis l'Ombre", "Évite les balises rouges"]
        }
      }
    }
  }
};
