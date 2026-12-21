export default {
  id: 'Belveth',
  roles: {
    jungle: {
      identity: {
        deb: "Bel'Veth est une impératrice du Néant qui attaque <b>très vite</b>. Chaque monstre important et chaque champion tué la rend <b>plus rapide pour toujours</b>. Elle fonce dans 4 directions avec <kbd>A</kbd> et mange le corail laissé par un ennemi tué pour prendre sa vraie forme <kbd>R</kbd>.",
        adv: "[[Hypercarry]] de jungle à vitesse d'attaque : «Mer de lavande» cumule l'AS sans limite sur les grands monstres et les [[kill]]. «Charge du Néant» offre quatre dashes indépendants, «Banquet infini» la transforme après un [[kill]], et le corail du Baron lui donne des rémoras pour [[siege]]. Sa [[win condition]] : [[farm]] et [[skirmish]] en continu, puis dominer les [[teamfight]] longs."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Bel'Veth fait le tour complet de sa jungle en commençant par le Red : chaque grand monstre la rend plus rapide pour toujours.",
        adv: "[[Full clear|Clear]] départ Red : chaque grand monstre ajoute de l'AS permanente. Crabe le plus disputé ensuite : il compte aussi. Ses premiers [[ganks|gank]] viennent après le premier [[back]]."
      },
      spells: {
        P: {
          deb: ["Tuer un grand monstre, un grand sbire ou un champion te donne de la vitesse d'attaque <b>pour toujours</b>. Chaque sort te donne aussi un bonus court.", "Laisser les camps et les crabes à l'ennemi : tu perds des bonus pour toute la partie."],
          adv: ["«Mer de lavande» : cumuls d'AS permanents sur grands monstres, grands sbires et [[takedowns|kill]], plus un bonus temporaire après chaque sort. Tisse une auto entre chaque sort pour profiter du bonus.", "Ignorer les grands sbires en [[siege]] : ils donnent aussi des cumuls."],
          kw: ["Monstres : vitesse permanente", "Auto entre chaque sort"]
        },
        A: {
          deb: ["Tu fonces dans une direction. Tu as 4 directions (avant, arrière, gauche, droite), chacune avec sa propre recharge.", "Foncer deux fois dans la même direction : la deuxième est encore en recharge."],
          adv: ["«Charge du Néant» : quatre dashes, chaque direction avec sa recharge, réduite par l'AS. Utilise les directions latérales pour coller la cible, garde l'arrière pour sortir.", "Brûler les quatre directions à l'engage : plus aucune sortie quand le [[CC]] arrive."],
          kw: ["4 directions, 4 recharges", "Garde la direction de fuite"]
        },
        Z: {
          deb: ["Tu frappes le sol avec ta queue : les ennemis touchés sont <b>projetés en l'air</b> et ralentis.", "Le lancer de trop loin : la zone est une ligne courte devant toi."],
          adv: ["«Projection cinglante» : [[knock-up]] et [[slow]] en ligne. Touche un ennemi avec Z pour réduire la recharge de A dans sa direction : combo de [[gank]].", "Le garder pour les dégâts : c'est ton seul [[CC]]. Utilise-le pour couper un dash ennemi."],
          kw: ["Z : projette et ralentit", "Seul CC : coupe un dash"]
        },
        E: {
          deb: ["Tu t'arrêtes et tu frappes en tourbillon l'ennemi le plus blessé autour de toi. Tu te soignes et tu prends moins de dégâts pendant ce temps.", "Le lancer loin des ennemis : tu restes immobile pour rien."],
          adv: ["«Maelström impérial» : canalisation qui [[focus]] la cible la plus basse, avec vol de vie et réduction des dégâts. Termine un [[skirmish]] ou survit à un [[burst]].", "Le lancer quand l'ennemi peut fuir : tu restes immobile pendant qu'il part. E quand la cible est collée ou à bas PV."],
          kw: ["E finit le plus blessé", "Réduction de dégâts"]
        },
        R: {
          deb: ["Quand tu tues un champion ou un grand monstre, il laisse du corail. Mange-le avec <kbd>R</kbd> : tu prends ta <b>vraie forme</b>, plus forte et plus rapide. Le corail du Baron t'offre aussi des petits monstres qui t'aident.", "Oublier de manger le corail : tu perds ta vraie forme."],
          adv: ["«Banquet infini» : consommer le corail donne la forme véritable (PV, portée, AS) et, sur un monstre épique du Néant, des rémoras qui poussent les vagues. Mange le corail après chaque [[kill]] en [[skirmish]].", "Le manger trop tard : la forme ne dure qu'un temps, garde-la pour le combat."],
          kw: ["Mange le corail", "Vraie forme pour combattre"]
        }
      },
      links: {
        deb: "Chaque sort te donne un bonus de vitesse : enchaîne sort et attaque. Ta queue <kbd>Z</kbd> projette l'ennemi, tes ruées <kbd>A</kbd> te collent à lui, et ton tourbillon <kbd>E</kbd> finit le plus blessé. Après un kill, mange le corail <kbd>R</kbd>.",
        adv: "Z touche → recharge de A réduite dans sa direction : Z-A colle la cible. Le bonus d'AS après chaque sort récompense l'alternance sort-auto. E [[focus]] le plus bas en [[teamfight]], R prolonge le combat après chaque [[kill]]."
      },
      combos: [
        { n: 'Gank', k: 'A Z A AA', deb: "Ruée <kbd>A</kbd> vers l'ennemi, queue <kbd>Z</kbd>, nouvelle ruée <kbd>A</kbd>, attaques.", adv: "A pour approcher, Z ([[knock-up]]), A de côté (recharge réduite), autos." },
        { n: 'Skirmish', k: 'Z AA E R', deb: "Queue <kbd>Z</kbd>, attaques, tourbillon <kbd>E</kbd> sur le plus blessé, puis corail <kbd>R</kbd>.", adv: "Z, autos, E sur la cible basse, R sur le corail : forme véritable pour le combat suivant." },
        { n: 'Sortie', k: 'A A', deb: "Deux ruées dans des directions différentes pour t'échapper.", adv: "Deux dashes latéraux : le [[skillshot]] ennemi se perd." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Fais tous tes camps en commençant par le Red."],
          ["Avant le niveau 6", "Prends les crabes : chaque grand monstre te rend plus rapide."],
          ["Après 6", "Va aider les lignes et mange le corail après chaque kill."],
          ["Après 20:00", "Prends le Baron : tu gagnes des petits monstres qui poussent les lignes."]
        ],
        adv: [
          ["0 à 6", "[[Full clear|Clear]], crabes, AS permanente."],
          ["6 à 14", "[[Skirmish]] autour des crabes et des Larves, corail après chaque [[kill]]."],
          ["14 à 25", "Lame du roi déchu : Héraut et Dragon, [[split push]] avec rémoras."],
          ["25+", "Baron : rémoras pour [[siege]]. [[Teamfight]] long, E sur la cible basse."]
        ]
      },
      pathing: [
        ["Contre un jungler fort tôt", "Évite les duels avant 6 : [[farm]] à l'opposé et prends les crabes quand il est loin."],
        ["Pour les cumuls", "Chaque crabe et chaque grand monstre comptent : [[invade]] les camps ennemis non surveillés."],
        ["Avant un objectif", "Sois dans la rivière avec ton équipe : tu gagnes les combats longs."]
      ],
      spikes: {
        strong: "Après Lame du roi déchu et en fin de partie : son AS est sans limite.",
        weak: "Niveaux 1 à 5 contre les junglers forts en duel, et contre les [[CC]] lourds.",
        list: [["Niveau 6", "Corail et forme véritable"], ["Premier objet", "Vol de vie et AS", 3153], ["Deux objets", "Duel imbattable", 3091], ["Trois objets", "Survit au focus", 3053]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il [[invade]] tôt et gagne le duel avant ton premier objet. Pose une balise à ton entrée et [[farm]] à l'opposé."],
          ["Elise", "Son cocon t'immobilise et ses dégâts tôt sont forts. Garde Z pour couper son saut."],
          ["Rammus", "Sa défense renvoie tes attaques. Ne le frappe pas pendant son Z, attaque une autre cible."],
          ["Poppy", "Son mur annule tes dashes. Ne dash pas près d'elle."],
          ["Nidalee", "Elle vole tes camps et te [[poke]]. Garde de la vision et punis-la au contact."]
        ],
        easy: [
          ["Karthus", "Il est faible en duel : [[invade]] son côté et prends ses camps."],
          ["Amumu", "Il [[clear]] lentement tôt : vole son crabe et ses camps."],
          ["Ivern", "Il ne se bat pas tôt : prends ses camps."],
          ["Fiddlesticks", "Il est fragile au contact : Z puis E."],
          ["Nunu", "Il doit [[gank]] tôt : prends ses camps pendant ce temps."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime te garde en vie pendant tes combats longs."],
        ["Yuumi", "Elle reste sur toi : soins pendant ton E."],
        ["Orianna", "Sa balle sur toi pendant tes dashes."],
        ["Leona", "Elle engage : tes dashes suivent."]
      ],
      builds: [
        ["Contre des tanks", [3153], "Lame du roi déchu : dégâts en % des PV, ton AS fait le reste."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Contre beaucoup de [[CC]]", [3047], "Coques en acier pour l'armure, ou Sandales de Mercure contre l'AP."],
        ["Pour tenir longtemps", [3053], "Gage de Sterak : bouclier pendant ton E."]
      ],
      teamfight: "Attends le premier [[engage]], puis dash sur la cible la plus proche. Z pour couper un dash, E sur la cible la plus basse, R sur le corail après chaque [[kill]].",
      mistakes: {
        deb: [
          ["Laisser les crabes", "Chaque crabe te rend plus rapide pour toujours."],
          ["Toutes les ruées en même temps", "Garde une direction pour t'enfuir."],
          ["Oublier le corail", "Mange-le après chaque kill."]
        ],
        adv: [
          ["E contre une cible mobile", "Tu restes immobile pendant qu'elle part."],
          ["Z pour les dégâts", "C'est ton seul [[CC]] : coupe un dash."],
          ["Ignorer les grands sbires", "Ils donnent des cumuls."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser pour te tuer.", "Garde une ruée pour fuir."],
          ["Ils vont voler tes crabes.", "Va les prendre avec ton équipe."]
        ],
        adv: [
          ["Ils [[invade]] tôt.", "[[Farm]] à l'opposé."],
          ["Ils te [[focus]] avec des [[CC]].", "Attends leur premier contrôle."]
        ]
      },
      compact: {
        deb: {
          early: ["Tous les camps, Red d'abord", "Prends les crabes", "Garde une ruée"],
          mid: ["Mange le corail", "Aide les lignes"],
          late: ["Baron : petits monstres", "Tourbillon sur le blessé"],
          keys: ["Monstres : plus rapide", "4 directions de ruée", "Corail après kill"]
        },
        adv: {
          early: ["Full clear, crabes", "Évite les duels avant 6", "Invade camps libres"],
          mid: ["Skirmish, corail", "Lame du roi déchu"],
          late: ["Rémoras du Baron", "E sur cible basse"],
          keys: ["Z réduit la recharge A", "Auto entre chaque sort", "Garde la fuite"]
        }
      }
    }
  }
};
