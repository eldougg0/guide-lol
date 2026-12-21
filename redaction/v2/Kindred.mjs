export default {
  id: 'Kindred',
  roles: {
    jungle: {
      identity: {
        deb: "Kindred est une <b>tireuse</b> qui joue en jungle : deux esprits, Agneau (l'arc) et Loup. Elle reçoit des <b>marques</b> sur des monstres ou des champions à chasser ; chaque marque récoltée la rend <b>plus forte</b> et lui donne plus de portée. Son ultime <kbd>R</kbd> empêche <b>tout le monde de mourir</b> dans une zone.",
        adv: "Jungler tireur de [[tempo]] : «Marque de Kindred» donne des cibles (monstres dans la jungle ennemie, champions) dont la récolte renforce les sorts et la portée tous les 4 cumuls. Elle doit [[invade]] et [[skirmish]] pour cumuler. «Repos d'Agneau» empêche toute mort dans la zone (alliés comme ennemis) puis soigne. Sa [[win condition]] : cumuler tôt, [[kite]] en [[skirmish]] et sauver un combat avec R."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Fais tes camps en commençant par le Red, puis regarde où sont tes marques : va les chercher si une ligne peut t'aider.",
        adv: "[[Full clear]] puis crabe ; la première marque de monstre apparaît dans la jungle ennemie : prends-la avec ta ligne en [[prio]] ou une [[ward]] sur leur jungler."
      },
      spells: {
        P: {
          deb: ["Des marques apparaissent sur des monstres ennemis et sur un champion ennemi. Si tu les tues (ou participes), tu deviens plus forte. Tous les 4, tu tires plus loin.", "Ignorer les marques : tu restes faible."],
          adv: ["«Marque de Kindred» : cumuls via monstres marqués (jungle ennemie) et champion marqué par Loup. Tous les 4 cumuls, portée d'attaque bonus. Planifie ton [[pathing]] selon les marques.", "Aller chercher une marque sans [[prio]] de ligne : tu te fais piéger."],
          kw: ["Marques : plus forte", "Tous les 4 : portée"]
        },
        A: {
          deb: ["Tu fais une petite cabriole et tu tires sur jusqu'à trois cibles proches. Utilise-la pour te replacer en combat.", "Sauter vers l'ennemi : saute de côté ou en arrière."],
          adv: ["«Danse des flèches» : dash court + tirs ; recharge réduite dans la zone de Z. Ton outil de [[kite]].", "A hors de la zone de Z : recharge longue."],
          kw: ["A : cabriole et tirs", "Pour te replacer"]
        },
        Z: {
          deb: ["Loup se met en colère et attaque les ennemis dans une zone. Reste dedans et combat là : tu sautes plus souvent.", "Sortir de la zone : Loup reste derrière."],
          adv: ["«Frénésie de Loup» : zone où Loup attaque ; dedans, A a moins de recharge. Le passif d'Agneau soigne au maximum de cumuls. Pose-la au centre du combat et [[kite]] dedans.", "Z puis fuite : Loup ne te suit pas."],
          kw: ["Z : Loup attaque", "Reste dans la zone"]
        },
        E: {
          deb: ["Tu ralentis la cible. Si tu l'attaques encore deux fois, Loup lui saute dessus et fait de gros dégâts, surtout si elle a perdu de la vie.", "Le lancer puis changer de cible : Loup ne saute pas."],
          adv: ["«Terreur mortelle» : [[slow]], et la 3e auto déclenche Loup (dégâts selon PV manquants). Ton finisseur et ton outil de [[clear]] sur les gros monstres.", "E sur une cible qui sort de ta portée."],
          kw: ["E : ralentit", "3e attaque : Loup"]
        },
        R: {
          deb: ["Tu poses une zone : <b>personne ne peut mourir dedans</b> quelques secondes, ni tes alliés ni les ennemis. Ensuite, tout le monde est soigné.", "Le lancer quand un ennemi va mourir dans la zone : il ne meurt pas non plus."],
          adv: ["«Repos d'Agneau» : immortalité de zone pour tous, puis soin. Sauve un [[dive]] ou un combat ; place-le pour que les ennemis bas soient dehors.", "R sur un [[objectif]] contesté : l'ennemi est protégé aussi."],
          kw: ["R : personne ne meurt", "Puis soin"]
        }
      },
      links: {
        deb: "Pose <kbd>Z</kbd>, ralentis avec <kbd>E</kbd>, attaque deux fois : Loup saute. Saute avec <kbd>A</kbd> pour rester loin. Si ton équipe va mourir, <kbd>R</kbd>.",
        adv: "Z au centre → E → AA → A dans la zone → AA (Loup). R pour sauver en gardant les ennemis bas hors de la zone."
      },
      combos: [
        { n: 'Gank', k: 'Z E AA A', deb: "Zone, ralentit, attaque, cabriole.", adv: "Z → E → AA → A → AA." },
        { n: 'Kite', k: 'A AA A', deb: "Cabriole, attaque, cabriole.", adv: "A + auto en boucle dans la zone de Z." },
        { n: 'Sauvetage', k: 'R', deb: "Zone où personne ne meurt.", adv: "R hors de portée des ennemis bas." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps, puis va chercher ta marque si c'est sûr."],
          ["Niveaux 4 à 6", "Aide une ligne : le champion marqué est une bonne cible."],
          ["Niveau 6", "Ultime : sauve ton équipe en combat."],
          ["Après 14:00", "Reste derrière ton équipe et attaque de loin."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], première marque avec [[prio]]."],
          ["6 à 14", "[[Invade]] pour les marques, [[skirmish]]."],
          ["14 à 25", "[[Kite]] en [[teamfight]], R défensif."],
          ["25+", "Portée max, R au bon endroit."]
        ]
      },
      pathing: [
        ["Marque dans leur jungle", "Prends-la quand ta ligne la plus proche a la [[prio]]."],
        ["Champion marqué", "[[Gank]] sa ligne : la marque te pousse à le chasser."],
        ["Contre un jungler fort tôt", "Prends tes marques côté opposé à lui."]
      ],
      spikes: {
        strong: "Après 4 marques, puis après Lame du roi déchu.",
        weak: "Si tu rates tes marques tôt.",
        list: [["4 marques", "Portée"], ["Niveau 6", "Ultime"], ["Premier objet", "Vol de vie", 3153], ["Deux objets", "Vitesse d'attaque", 3124]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il te tombe dessus pendant que tu chasses une marque. Prends les marques avec une ligne en [[prio]], et garde A pour sauter loin."],
          ["Elise", "Son cocon t'attrape et elle plonge. Reste derrière tes sbires, et Z/R quand elle plonge sur ton équipe."],
          ["Rengar", "Il saute depuis les buissons sur toi. Évite les buissons sans balise et garde A pour sauter."],
          ["Khazix", "Il te chasse isolée dans ta jungle. Reste près de tes lignes et de tes balises."],
          ["Nocturne", "Son ultime t'isole et il te tue. Garde R pour toi et regroupe-toi."]
        ],
        easy: [
          ["Amumu", "Lent et sans dégâts de loin : [[kite]] avec A."],
          ["Sejuani", "Elle est lente : [[kite]] et prends ses marques."],
          ["Maokai", "Pas de dégâts tôt : vole ses camps marqués."],
          ["Zac", "Son saut se voit : saute avec A quand il atterrit."],
          ["Rammus", "Il fonce en ligne : saute de côté et attaque."]
        ]
      },
      synergy: [
        ["Lulu", "Son bouclier et sa vitesse te gardent hors de portée pendant que tu [[kite]]."],
        ["Orianna", "Sa boule ralentit ceux qui plongent sur toi : tu continues de tirer dans la zone de Loup."],
        ["Braum", "Son bouclier arrête les projectiles qui te visent quand tu chasses une marque."],
        ["Janna", "Sa tornade repousse les plongeurs hors de ta zone de Loup."]
      ],
      builds: [
        ["Contre des tanks", [3036], "Salutations de Dominik : tes flèches traversent leur armure."],
        ["Contre des assassins", [3026], "Ange gardien : tu reviens après leur [[burst]]."],
        ["Pour plus de dégâts", [3031], "Lame d'infini : critiques énormes."],
        ["Pour les combats longs", [3153], "Lame du roi déchu : vol de vie sur les cibles pleines."]
      ],
      teamfight: "Reste derrière ta [[frontline]]. Pose Z au centre, [[kite]] avec A. Si tes alliés vont mourir, R : mais garde les ennemis bas hors de la zone.",
      mistakes: {
        deb: [
          ["Ignorer les marques", "Chaque marque te rend plus forte : regarde la carte et va les chercher quand c'est sûr."],
          ["Ultime avec des ennemis bas dedans", "Ils ne meurent pas non plus : place la zone pour qu'ils soient dehors."],
          ["Sortir de la zone de Loup", "Loup reste à sa place : combats à l'intérieur pour qu'il frappe."]
        ],
        adv: [
          ["Marque de monstre sans [[prio]]", "Leur ligne arrive avant toi : prends-la quand ta ligne proche pousse."],
          ["A hors de la zone de Z", "Sa recharge est longue dehors : [[kite]] dans la zone."],
          ["R sur un [[objectif]] contesté", "L'ennemi bas est protégé aussi : garde R pour le combat qui suit."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'attendre près des marques.", "Va les chercher avec ta ligne à côté, ou change de marque."],
          ["Ils vont plonger sur toi.", "Saute en arrière avec A et lance R si tu vas mourir."]
        ],
        adv: [
          ["Ils ont des assassins.", "Ange gardien et position derrière ta [[frontline]]."],
          ["Ils ont beaucoup de [[CC]].", "Reste à ta portée max : ta cabriole ne casse pas un crochet."]
        ]
      },
      compact: {
        deb: {
          early: ["Fais tes camps", "Va chercher les marques", "Gank le marqué"],
          mid: ["Ultime sauve l'équipe", "Reste derrière"],
          late: ["Attaque de loin", "Zone de Loup au centre"],
          keys: ["A : cabriole", "E : Loup saute", "R : personne ne meurt"]
        },
        adv: {
          early: ["Full clear Red", "Marque avec prio", "Invade marques"],
          mid: ["Roi déchu en premier", "Skirmish pour cumuler"],
          late: ["Kite dans Z", "R hors ennemis bas"],
          keys: ["4 marques : portée", "Dominik contre tanks", "Ange contre burst"]
        }
      }
    }
  }
};
