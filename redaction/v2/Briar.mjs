export default {
  id: 'Briar',
  roles: {
    jungle: {
      identity: {
        deb: "Briar est une vampire affamée. Son <kbd>Z</kbd> la rend <b>folle</b> : elle fonce toute seule sur l'ennemi le plus proche et tape très vite, sans que tu puisses la contrôler. Moins elle a de vie, plus elle se <b>soigne</b>. Son ultime <kbd>R</kbd> traverse la carte pour sauter sur un ennemi.",
        adv: "Jungler de [[skirmish]] incontrôlable : «Folie sanguinaire» force l'attaque sur la cible la plus proche (champions prioritaires), «Malédiction écarlate» soigne davantage à bas PV, et «Cri sanglant» est la seule sortie de la frénésie. «Vol mortel» est un engage global. Sa [[win condition]] : [[gank]] tôt avec A ([[stun]]) + Z, et [[skirmish]] où la frénésie colle à une cible fragile."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Briar fait le tour de sa jungle en commençant par le Red. Ses sorts tuent les camps vite. Ensuite, elle cherche un ennemi à attaquer.",
        adv: "[[Full clear|Clear]] Red, ou trois camps puis [[gank]] niveau 3 sur une lane poussée : A + Z gagnent presque tous les 2v1 tôt. Elle n'a pas de [[sustain]] naturel : rentre au premier [[back]] si tes PV sont bas sans combat."
      },
      spells: {
        P: {
          deb: ["Tes coups font saigner l'ennemi et te soignent. Mais ta vie ne remonte pas toute seule : <b>moins tu as de vie, plus tu te soignes</b> en tapant.", "Croire que ta vie remonte en marchant : non. Rentre à la base si tu es basse sans combat en vue."],
          adv: ["«Malédiction écarlate» : saignement qui soigne, renforcé à bas PV, sans régénération naturelle. Tes [[trade]] longs gagnent quand tu es bas : c'est un piège pour l'ennemi.", "Arriver en [[gank]] à 40 % de PV après le [[clear]] : sans régénération, tu commences le combat sans réserve."],
          kw: ["Moins de vie : plus de soin", "Pas de régénération"]
        },
        A: {
          deb: ["Tu sautes sur un ennemi (ou un monstre) et tu lui donnes un coup de pied qui l'<b>étourdit</b> et réduit son armure.", "Le garder trop longtemps : c'est ton seul vrai contrôle pour commencer un gank."],
          adv: ["«À table !» : dash ciblé, [[stun]] et réduction d'armure. Ouvre le [[gank]] avec A, puis Z pour la frénésie : la cible ne s'échappe plus.", "A sur une cible sous tour sans plan : tu deviens la cible la plus proche pour la tour pendant la frénésie."],
          kw: ["A : saute et étourdit", "A ouvre le gank"]
        },
        Z: {
          deb: ["Tu deviens folle : tu fonces sur l'ennemi le plus proche et tu tapes très vite. Tu ne contrôles plus tes mouvements ! Appuie à nouveau sur <kbd>Z</kbd> pour un gros coup qui te soigne.", "L'activer près d'une tour ennemie : tu peux foncer dessous sans le vouloir."],
          adv: ["«Folie sanguinaire / Juste un croc» : frénésie (AS, [[MS]], dégâts de zone), cible la plus proche, réactivation pour une morsure qui soigne. Aligne la cible voulue comme la plus proche avant d'activer.", "Activer avec un sbire ou un tank plus proche que le carry : la frénésie les prend en premier."],
          kw: ["Z : folie, fonce seule", "Cible la plus proche"]
        },
        E: {
          deb: ["Tu retrouves tes esprits : tu sors de la folie et tu cries. Les ennemis sont ralentis. En chargeant le cri, tu prends moins de dégâts et tu te soignes.", "Oublier que c'est ta <b>seule façon de stopper la folie</b> : garde-le pour sortir d'un mauvais combat."],
          adv: ["«Cri sanglant» : sort de la frénésie, [[slow]], réduction de dégâts et soin pendant la charge ; chargé, il repousse (contre un mur : [[stun]]). C'est ta sortie et ton contre-[[burst]].", "Le lancer sans charge pour les dégâts : tu perds le soin et la réduction de dégâts."],
          kw: ["E stoppe la folie", "Charge-le pour le soin"]
        },
        R: {
          deb: ["Tu lances un projectile très loin : s'il touche un champion, tu <b>voles jusqu'à lui</b>, les autres ennemis proches ont peur, et tu deviens folle contre lui jusqu'à sa mort.", "Le lancer sur un ennemi au milieu de son équipe : tu arrives seule contre cinq, sans pouvoir t'arrêter."],
          adv: ["«Vol mortel» : projectile global, peur de zone à l'arrivée, frénésie verrouillée sur la cible. Utilise-le pour rejoindre un [[skirmish]] lointain ou finir un carry isolé.", "R dans un groupe complet : le peur est court et la frénésie verrouillée te garde au milieu."],
          kw: ["R : vole sur un ennemi", "Cible isolée seulement"]
        }
      },
      links: {
        deb: "Coup de pied <kbd>A</kbd> pour étourdir, puis folie <kbd>Z</kbd> : tu tapes très vite et tu te soignes. Si ça tourne mal, cri <kbd>E</kbd> pour t'arrêter et te soigner. Ton ultime <kbd>R</kbd> te fait arriver de loin sur un ennemi seul.",
        adv: "A ([[stun]] + réduction d'armure) → Z (frénésie sur la cible étourdie, la plus proche) → réactivation de Z à bas PV pour le soin → E chargé pour sortir. R remplace A en ouverture à longue distance."
      },
      combos: [
        { n: 'Gank', k: 'A Z Z', deb: "Coup de pied <kbd>A</kbd>, folie <kbd>Z</kbd>, puis gros coup <kbd>Z</kbd> qui soigne.", adv: "A ([[stun]]), Z (frénésie sur la cible), réactivation de Z quand elle tente de fuir." },
        { n: 'Sortie', k: 'E', deb: "Si tu es en danger dans la folie : cri <kbd>E</kbd> chargé.", adv: "E chargé : réduction de dégâts, soin, repoussement." },
        { n: 'Arrivée de loin', k: 'R Z E', deb: "Ultime <kbd>R</kbd> sur l'ennemi seul, folie, puis cri pour finir.", adv: "R sur le carry isolé, frénésie verrouillée, E pour le [[slow]] final." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Fais tes camps en commençant par le Red."],
          ["Niveaux 3 à 5", "Va aider une ligne où l'ennemi est avancé : coup de pied, puis folie."],
          ["Niveau 6", "Ton ultime te fait arriver de loin sur un ennemi seul."],
          ["Après 14:00", "Attaque les ennemis isolés ; évite les groupes."]
        ],
        adv: [
          ["0 à 4", "[[Clear]], [[gank]] niveau 3 possible sur lane poussée."],
          ["4 à 8", "[[Skirmish]] autour des crabes et des Larves."],
          ["8 à 20", "R [[crossmap]] sur les cibles isolées, Héraut et Dragons."],
          ["20+", "[[Flank]] la [[backline]] quand le carry est le plus proche."]
        ]
      },
      pathing: [
        ["Lanes gankables", "Celles où ton allié a un [[CC]] et l'ennemi n'a pas de Flash."],
        ["Contre un jungler fort tôt", "Évite son côté jusqu'au niveau 6, puis R sur lui s'il est isolé."],
        ["Avant un objectif", "R depuis ta jungle sur la balise ennemie proche de l'objectif."]
      ],
      spikes: {
        strong: "Niveaux 3 à 9 en [[skirmish]], et après Éclipse.",
        weak: "Contre les [[kite]] et les équipes groupées : la frénésie la jette au milieu.",
        list: [["Niveau 3", "A + Z : gank"], ["Niveau 6", "R global"], ["Premier objet", "Burst et bouclier", 6692], ["Deux objets", "Soins en combat", 6610]]
      },
      matchups: {
        hard: [
          ["Rammus", "Sa provocation et sa défense te font taper sur lui : ta frénésie t'y force. Ne l'active pas près de lui."],
          ["Poppy", "Son mur et sa charge contre les murs t'arrêtent. Évite les combats près des murs."],
          ["Nunu", "Il te ralentit et te [[kite]] avec sa boule. Garde E pour sortir."],
          ["Zac", "Il se coupe en morceaux et te fait taper le mauvais. Joue avec ton équipe."],
          ["Vi", "Son ultime ciblé t'arrête pendant la frénésie. Garde E pour la riposte."]
        ],
        easy: [
          ["Karthus", "Fragile et lent, il [[clear]] seul dans sa jungle : A + Z au niveau 3 sur son Red et il meurt avant de réagir."],
          ["Ivern", "Il ne se bat pas tôt : [[invade]] son côté, ta frénésie le colle même s'il fuit."],
          ["Fiddlesticks", "Fragile au contact et lent : A le coupe avant sa peur, Z le finit."],
          ["Amumu", "Il attend le niveau 6 : tes [[ganks|gank]] niveau 3 prennent l'avance avant son R."],
          ["Nidalee", "Fragile en forme humaine : A sur elle quand elle [[poke]], la frénésie la colle malgré ses bonds."]
        ]
      },
      synergy: [
        ["Leona", "Elle immobilise : ta frénésie arrive sur une cible qui ne peut pas s'éloigner."],
        ["Lulu", "Son ultime et son bouclier te gardent en vie pendant que la frénésie t'empêche de reculer."],
        ["Orianna", "Sa balle posée sur toi : son R part du centre du groupe que ta frénésie traverse."],
        ["Taric", "Son ultime te rend invulnérable pendant que ta frénésie fait les dégâts."]
      ],
      builds: [
        ["Contre des tanks", [3071], "Couperet noir : ton AS cumule la réduction d'armure."],
        ["Contre des assassins", [3053], "Gage de Sterak : bouclier pendant ta folie."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant la frénésie te coupe."],
        ["Contre une équipe AD", [3065], "Visage spirituel : tes soins augmentent encore."]
      ],
      teamfight: "Attends que le carry ennemi soit le plus proche de toi (ou isolé). A, puis Z. Si la frénésie te mène au mauvais endroit, E chargé pour sortir.",
      mistakes: {
        deb: [
          ["Folie près d'une tour ennemie", "Tu peux foncer dessous sans le vouloir."],
          ["Oublier le cri", "C'est ta seule façon de stopper la folie."],
          ["Combat à pleine vie sans soins", "Tu te soignes mieux quand tu as peu de vie : ne panique pas."]
        ],
        adv: [
          ["Frénésie avec le tank le plus proche", "La frénésie prend la cible la plus proche : place-toi pour que ce soit le carry avant d'activer Z."],
          ["R dans un groupe", "La frénésie verrouillée te garde au milieu de cinq ennemis : R seulement sur une cible isolée."],
          ["E lancé sans charge", "Le soin et la réduction de dégâts viennent de la charge : relâcher trop vite te laisse sans défense."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont mettre un tank devant pour que ta folie le vise.", "Contourne ou attends que le tireur soit plus proche."],
          ["Ils vont t'attirer sous une tour.", "Pas de folie près de leur tour."]
        ],
        adv: [
          ["Ils [[kite]] ta frénésie avec des [[ralentissements|slow]].", "Garde A pour coller à la fin de leur recul, et R pour arriver hors de leur vision."],
          ["Ils te [[focus]] avec des [[CC]] dès que la frénésie démarre.", "Sandales de Mercure, et E chargé pour sortir avant le deuxième [[CC]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Red d'abord, tous les camps", "Coup de pied puis folie", "Pas de folie sous tour"],
          mid: ["Ultime sur un ennemi seul", "Évite les groupes"],
          late: ["Folie sur le plus proche", "Cri pour sortir"],
          keys: ["A puis Z", "E stoppe la folie", "Moins de vie : plus de soin"]
        },
        adv: {
          early: ["Gank niveau 3", "Back si PV bas", "Skirmish aux crabes"],
          mid: ["R crossmap", "Éclipse en premier"],
          late: ["Carry le plus proche", "E chargé en sortie"],
          keys: ["Aligne la cible", "R sur isolé", "Mercure contre CC"]
        }
      }
    }
  }
};
