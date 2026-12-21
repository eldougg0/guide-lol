export default {
  id: 'Aatrox',
  roles: {
    top: {
      identity: {
        deb: "Aatrox est un guerrier qui se <b>soigne en frappant</b> les champions ennemis. Son épée <kbd>A</kbd> se lance 3 fois de suite, et chaque coup fait très mal s'il touche avec <b>le bout de la lame</b>. Il gagne en restant longtemps dans les combats : plus il tape, plus il se soigne.",
        adv: "[[Bruiser]] de [[sustain]] : «Ruée obscure» convertit les dégâts sur champions en soins, et «Fossoyeur des mondes» amplifie ces soins. Sa [[win condition]] : toucher les zones sucrées des trois «Épée des Darkin» pour gagner des [[trade]] longs, puis survivre à 1v2 en [[teamfight]] prolongé. Il est puni par l'[[anti-heal]] et les [[kite]] à distance."
      },
      spells: {
        P: {
          deb: ["Une fois de temps en temps, ton attaque normale brille : elle fait plus mal et te soigne. Garde-la pour frapper un champion, pas un sbire.", "La gaspiller sur un sbire juste avant un échange : tu perds le soin au moment où tu en avais besoin."],
          adv: ["«Posture du massacreur» : auto renforcée en % des PV max de la cible avec soin. Les sorts réduisent son délai : place une auto renforcée entre deux A pour maximiser le [[trade]].", "Sur un tank, le % PV max est précieux : ne la dépense pas sur la vague pendant un [[all-in]] contre {c:Ornn} ou {c:Sion}."],
          kw: ["Attaque brillante sur champion", "Auto renforcée entre deux A"]
        },
        A: {
          deb: ["Tu frappes 3 fois de suite avec <kbd>A</kbd>. Chaque coup touche une zone différente. Le <b>bout de l'épée</b> (le bord de la zone) fait bien plus de dégâts et soulève l'ennemi un instant.", "Te mettre collé à l'ennemi : le bout de l'épée passe derrière lui et tu fais peu de dégâts. Garde un peu de distance."],
          adv: ["«Épée des Darkin» : trois lancers, chacun avec une zone sucrée au bord qui fait un court [[knock-up]]. Un E pendant l'animation déplace la zone : c'est ainsi qu'on corrige la position d'un coup.", "Lancer les trois coups d'affilée sans raison : le [[cooldown]] démarre seulement après le troisième, ou quand la fenêtre se ferme. Espace-les pour rester menaçant."],
          kw: ["Vise avec le bout", "Sweetspot, E pour ajuster"]
        },
        Z: {
          deb: ["Tu lances une chaîne. Si l'ennemi ne sort pas de la zone à temps, il est <b>tiré</b> vers le centre. Lance-la juste avant ton 2e ou 3e coup d'épée : il sera au bon endroit.", "La lancer de très loin sur un ennemi qui court : il sort facilement de la zone, et tu n'as plus de quoi le retenir."],
          adv: ["«Chaînes infernales» : [[slow]] puis rappel au centre si la cible ne sort pas. Lance-la pour forcer la position avant le troisième A, la zone sucrée devient facile à toucher.", "Elle est bloquée par les sbires : contre un adversaire derrière sa vague, elle touche un sbire. Attends une ouverture ou contourne."],
          kw: ["Chaîne puis coup d'épée", "Slow et rappel, vise libre"]
        },
        E: {
          deb: ["Tu fais un petit saut. Pendant un coup d'épée, il déplace la zone : tu peux ainsi viser l'ennemi qui s'est écarté. Toujours <b>prêt pour fuir</b> aussi.", "Sauter vers l'ennemi pour l'attaquer : tu n'as plus rien pour corriger ton épée ni pour t'enfuir."],
          adv: ["«Ruée obscure» : dash court qui peut être lancé pendant A pour décaler la zone sucrée ; passivement, soins sur les dégâts aux champions. Garde une charge pour le 3e A, c'est lui qui fait le plus mal.", "L'utiliser pour [[engage]] : Aatrox n'a pas d'approche sûre. Ton engage, c'est Z et la menace de A."],
          kw: ["E pendant l'épée", "Dash = correcteur du A"]
        },
        R: {
          deb: ["Tu deviens un démon : plus de dégâts, plus de soin, tu cours plus vite, et les sbires ennemis ont peur de toi. Si tu tues un champion pendant ce temps, l'effet dure plus longtemps.", "L'activer en fuyant sans combattre : le soin vient de tes coups, et sans coups tu ne te soignes pas."],
          adv: ["«Fossoyeur des mondes» : AD bonus, soins accrus, [[MS]] hors combat. Chaque [[élimination|kill]] prolonge la durée : en [[teamfight]], active-le avant d'entrer et reste au contact tant qu'il dure.", "L'activer contre une équipe avec de l'[[anti-heal]] et du [[kite]] : tes soins chutent et tu ne touches personne. Attends qu'un ennemi ait utilisé son sort de fuite."],
          kw: ["R avant le combat", "R amplifie soins, reste au contact"]
        }
      },
      links: {
        deb: "Tes sorts se lancent dans un ordre précis : <kbd>Z</kbd> retient l'ennemi, puis ton épée <kbd>A</kbd> tombe sur lui. Si l'ennemi s'écarte, un petit saut <kbd>E</kbd> pendant le coup d'épée déplace la zone. Chaque coup réussi te soigne.",
        adv: "A est le centre du kit : Z place la cible dans la zone du 3e lancer, E repositionne la zone sucrée pendant l'animation, et le passif comble les trous entre deux lancers. R multiplie le soin de E : toucher les trois A sous R équivaut à une seconde barre de vie."
      },
      combos: [
        { n: 'Combo des trois épées', k: 'A Z A E A', deb: "Premier coup <kbd>A</kbd>, puis la chaîne <kbd>Z</kbd>, deuxième coup <kbd>A</kbd>, puis un saut <kbd>E</kbd> et le troisième coup <kbd>A</kbd> pour viser juste.", adv: "A1, Z pendant la récupération du A1, A2 sur la zone de rappel, E + A3 pour décaler le dernier [[knock-up]] sur la cible tirée par Z." },
        { n: 'Échange court en ligne', k: 'A AA A', deb: "Un coup d'épée sur l'ennemi qui vient récolter, ton attaque brillante, puis un deuxième coup d'épée et tu recules.", adv: "A1 sur le [[last hit]] ennemi, auto renforcée du passif, A2 puis recul : tu gardes A3 + E en menace pour son retour." },
        { n: 'Teamfight', k: 'R Z A E A', deb: "Active <kbd>R</kbd> en arrivant, chaîne <kbd>Z</kbd> sur un groupe, puis tes coups d'épée en sautant <kbd>E</kbd> pour viser.", adv: "R avant d'entrer (la [[MS]] te rapproche), Z sur le [[frontline]] groupé, puis A1-A3 sur plusieurs cibles : le [[sustain]] multi-cibles est maximal." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tape l'ennemi avec le bout de ton épée <kbd>A</kbd> quand il vient récolter. Ne reste pas collé à lui : tu fais moins mal de près."],
          ["Niveaux 4 à 6", "Tu as tes 3 sorts. Échange souvent : chaque coup te soigne. Recule si ton adversaire a plus de vie que toi et que ton épée est en recharge."],
          ["Niveau 6", "Avec <kbd>R</kbd>, tu peux combattre ton adversaire même avec moins de vie. Active-le au début du combat, pas à la fin."],
          ["Après 15:00", "Va aux combats d'équipe. Reste au milieu du combat avec <kbd>R</kbd> : tant que tu tapes, tu te soignes."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] sur les [[last hit]] adverses avec A1 + auto renforcée. Achète Lame de Doran, garde la vague près du milieu pour avoir de la place pour les zones sucrées."],
          ["6 à 14", "[[All-in]] dès que l'adversaire perd son sort de fuite : R, Z, trois A. Avec la [[prio]], prends les plaques puis aide le jungler aux Larves."],
          ["14 à 25", "Ciel éventré + Couperet noir : tu deviens la [[frontline]] qui inflige des dégâts. [[Split push]] côté Baron quand les objectifs ne sont pas prêts."],
          ["25+", "Groupe pour les objectifs. Entre par le côté, R avant le contact, et frappe le groupe le plus serré pour maximiser les soins multi-cibles."]
        ]
      },
      waves: [
        ["Contre un adversaire plus fort au niveau 1", "Laisse la vague pousser vers toi et [[farm]] avec A sous ta tour : tu reprends l'avantage au niveau 3."],
        ["Après un [[trade]] gagné", "[[Slow push]] pour que la grosse vague arrive sur la tour ennemie : l'adversaire doit choisir entre perdre des sbires et prendre un A3 dans la vague."],
        ["Avant les Larves ou le Héraut", "[[Crash]] la vague avec A sur les sbires groupés, puis va à l'objectif avec la [[prio]]."]
      ],
      spikes: {
        strong: "Niveaux 3 à 9 en duel, et premier objet qui renforce tes soins. Très fort contre les champions au corps à corps qui restent dans ses zones.",
        weak: "Contre l'[[anti-heal]] tôt et les champions à distance qui le [[kite]]. Sans E ni A disponibles, il ne fait presque rien.",
        list: [["Niveau 3", "Combo complet des trois A"], ["Niveau 6", "R : all-in avec soins"], ["Premier objet", "Soins et rapidité en combat", 6610], ["Deux objets", "Frontline qui fait mal", 3071]]
      },
      matchups: {
        hard: [
          ["Fiora", "Sa riposte bloque ton A3 et peut t'étourdir. Lance tes A quand sa riposte est en recharge, sinon contente-toi de [[farm]]."],
          ["Vayne", "Elle te [[kite]] et te repousse contre un mur. Joue sous ta tour, attends ton jungler, et ne lance Z que si elle a déjà utilisé sa roulade."],
          ["Irelia", "Elle esquive tes zones avec ses dashes sur les sbires. Fais disparaître la vague avec A pour la priver de cibles de dash."],
          ["Kayle", "Elle est faible au début : punis-la tôt. Après 11, elle frappe de loin et tu ne l'atteins plus : prends l'avance avant."],
          ["Teemo", "Il t'aveugle et ses dégâts à distance contournent ton soin. Achète Sandales de Mercure et force les échanges quand son aveuglement est en recharge."]
        ],
        easy: [
          ["Garen", "Il reste au contact : ton A3 touche sans effort. Recule pendant sa toupie, puis Z et épée quand elle se termine."],
          ["Darius", "Il doit se coller à toi : garde la distance des zones sucrées et ne le laisse pas cumuler son saignement."],
          ["Nasus", "Il veut [[farm]] tranquille : [[trade]] à chaque fois qu'il approche des sbires. Avant son R, il ne te tient pas tête."],
          ["Sion", "Son grand coup chargé se voit de loin : esquive avec E et frappe-le dans la zone sucrée. Le passif fait mal à ses gros PV."],
          ["Malphite", "Sans R, il n'a qu'un échange court. Joue les trades longs : ton soin l'emporte, achète de la pénétration d'armure."]
        ]
      },
      synergy: [
        ["Orianna", "Sa balle sur toi transforme ton entrée dans le groupe en onde de choc : son R regroupe les ennemis dans tes zones de A."],
        ["Amumu", "Ses bandages immobilisent : tes trois A touchent la zone sucrée à coup sûr."],
        ["Yuumi", "Ses soins se cumulent avec les tiens : sous R, tu deviens presque impossible à tuer."],
        ["Lissandra", "Son ultime gèle les ennemis sur place : l'occasion parfaite pour un Z suivi de trois épées."]
      ],
      builds: [
        ["Contre des tanks", [3071, 3053], "Couperet noir réduit leur armure à chaque coup ; tes A3 sur le bord de zone font bien plus mal."],
        ["Contre beaucoup de soins ennemis", [3071, 3033], "Rappel mortel applique l'anti-soin sur tes coups de zone, qui touchent souvent plusieurs ennemis."],
        ["Contre une équipe AD qui te focus", [3047, 3065], "Visage spirituel augmente tes propres soins : la valeur de E et R monte encore."],
        ["Tu es en avance et l'ennemi est fragile", [6610, 6694], "Rancune de Serylda : ton R et tes A3 deviennent une menace mortelle pour la [[backline]]."]
      ],
      teamfight: "Active R juste avant le contact pour profiter de la vitesse. Lance Z sur le groupe, puis frappe les cibles les plus serrées avec tes trois A. Garde E pour corriger le A3 ou sortir quand ton R s'éteint. Ne poursuis pas la [[backline]] au loin : ton soin vient des cibles proches.",
      mistakes: {
        deb: [
          ["Taper collé à l'ennemi", "La zone qui fait mal est le <b>bout de l'épée</b>. Garde un pas de distance quand tu lances <kbd>A</kbd>."],
          ["Utiliser <kbd>E</kbd> pour attaquer", "Ton saut sert à viser avec l'épée ou à t'enfuir. Si tu l'utilises pour arriver, tu n'as plus de solution."],
          ["Lancer <kbd>R</kbd> trop tard", "Avec <kbd>R</kbd>, tu tapes plus fort et tu te soignes plus. Active-le au début du combat, pas quand tu es déjà presque mort."]
        ],
        adv: [
          ["A1-A2-A3 en rafale", "Les lancer sans espacement laisse l'ennemi esquiver par réflexe et lance le [[cooldown]] tôt. Espace-les pour forcer des erreurs."],
          ["Ignorer l'[[anti-heal]] ennemi", "Contre Rappel mortel ou Ignite, ton R perd beaucoup de valeur : joue le [[trade]] court et le [[farm]]."],
          ["Z bloqué par un sbire", "Z touche la première unité : aligne-toi hors de la vague avant de lancer, sinon pas de rappel sur le champion."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester loin de toi et te taper avec des sorts à distance.", "Avance seulement quand leur sort principal est en recharge, puis touche avec le bout de l'épée."],
          ["Ils vont acheter des objets qui réduisent les soins.", "Si tes soins semblent faibles, joue plus prudemment et attends tes alliés."]
        ],
        adv: [
          ["Ils esquivent les zones sucrées en dash dans ta direction.", "Lance A3 derrière toi avec E pour toucher le dash, ou garde A3 pour après leur mouvement."],
          ["Ils te [[kite]] en [[teamfight]] avec un [[peel]] lourd.", "Joue au [[flank]] sur leur [[frontline]] plutôt que de courir vers la [[backline]] : le soin multi-cibles fait le travail."]
        ]
      },
      compact: {
        deb: {
          early: ["Vise avec le bout", "Pas collé à l'ennemi", "Garde E pour fuir"],
          mid: ["R au début du combat", "Z puis coup d'épée"],
          late: ["Reste au cœur du combat", "Tape les groupes serrés"],
          keys: ["Bout de l'épée = dégâts", "E déplace le coup", "R avant de combattre"]
        },
        adv: {
          early: ["Trade A1 + auto renforcée", "Espacer les trois A", "Z hors de la vague"],
          mid: ["All-in sans dash adverse", "Split côté Baron"],
          late: ["R avant contact", "Multi-cibles pour le sustain"],
          keys: ["Sweetspot A3 avec E", "Couperet noir contre tanks", "Prudence contre anti-heal"]
        }
      }
    }
  }
};
