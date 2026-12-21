export default {
  id: 'Vi',
  roles: {
    jungle: {
      identity: {
        deb: "Vi est une <b>cogneuse</b> avec d'énormes gants. Elle charge un coup de poing qui la fait <b>foncer et repousse</b> <kbd>A</kbd>, brise l'armure en frappant <kbd>Z</kbd>, frappe à travers <kbd>E</kbd>, et son ultime <kbd>R</kbd> <b>fonce sur un ennemi</b> et le projette en l'air : il ne peut pas l'esquiver.",
        adv: "Combattante de [[gank]] et de [[pick]] : «Brise-coffre» charge une ruée qui repousse. «Coups fracassants» : 3e coup qui réduit l'armure et donne de la vitesse d'attaque. «Mise en demeure» : ultime ciblé imparable, [[CC]] garanti sur le carry. Sa [[win condition]] : [[gank]] tôt, puis verrouiller le carry adverse en [[teamfight]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut', 'gank:mid', 'drag'],
        deb: "Commence par le rouge, fais tous tes camps, prends le crabe, puis va aider le mid avec ton coup de poing chargé.",
        adv: "[[Full clear]] côté rouge vers bleu, [[crabe]], [[gank]] au niveau 4 avec A chargé. Niveau 6 : R sur chaque ligne avancée."
      },
      spells: {
        P: {
          deb: ["Un bouclier se charge avec le temps. Il s'active quand tu touches un ennemi avec un sort.", "Ignorer le bouclier : touche un ennemi pour l'activer dans le combat."],
          adv: ["«Bouclier antichoc» : bouclier sur sort qui touche, rechargé en duel.", "Bouclier lancé trop tôt : ouvre avec A pour l'avoir au bon moment."],
          kw: ["Bouclier en touchant", "Ouvre avec un sort"]
        },
        A: {
          deb: ["Maintiens la touche pour charger le coup de poing, puis relâche : tu fonces et repousses l'ennemi. Ça passe par-dessus les murs fins.", "Le lâcher sans charge : la portée est courte, charge-le à fond."],
          adv: ["«Brise-coffre» : ruée chargée qui repousse, franchit les murs.", "A sans charge en [[gank]] : charge depuis le buisson."],
          kw: ["A : charge puis fonce", "Charge à fond"]
        },
        Z: {
          deb: ["Toutes les trois attaques, tu frappes plus fort et l'armure de l'ennemi baisse.", "Changer de cible : frappe trois fois le même ennemi."],
          adv: ["«Coups fracassants» : %PV et réduction d'armure au 3e coup.", "Cible changée trop tôt : finis tes trois coups."],
          kw: ["Troisième coup fort", "Même cible"]
        },
        E: {
          deb: ["Ta prochaine attaque traverse et touche ceux derrière. Parfait pour vider les camps.", "L'oublier sur les camps : elle rend ton farm bien plus rapide."],
          adv: ["«Force implacable» : AA en cône qui relance l'attaque, deux charges.", "E sur une cible seule sans reset : enchaîne-la après une attaque."],
          kw: ["E : coup qui traverse", "Vide les camps"]
        },
        R: {
          deb: ["Tu fonces sur un ennemi choisi et tu le projettes en l'air. Personne ne peut t'arrêter pendant ce temps.", "La lancer sur le tank : vise leur tireur ou leur mage."],
          adv: ["«Mise en demeure» : ruée ciblée imparable, knock-up, renverse ceux sur le passage.", "R sur la [[frontline]] : vise le carry."],
          kw: ["R : fonce sur le carry", "Impossible à arrêter"]
        }
      },
      links: {
        deb: "Charge <kbd>A</kbd> depuis un buisson, fonce, frappe trois fois, <kbd>E</kbd>. Niveau 6 : <kbd>R</kbd> sur le carry, puis <kbd>A</kbd>.",
        adv: "A chargé → AA → E → AA (Z) ; R → A → E pour enchaîner."
      },
      combos: [
        { n: 'Gank', k: 'A E', deb: "Coup chargé puis coup qui traverse.", adv: "A chargé → AA → E." },
        { n: 'Pick', k: 'R A E', deb: "Ultime, coup de poing, coup qui traverse.", adv: "R → A → E reset." },
        { n: 'Mur', k: 'A', deb: "Coup chargé par-dessus un mur.", adv: "A pour franchir un mur fin." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps avec le coup qui traverse."],
          ["Niveaux 4 à 6", "Aide une ligne avancée avec le coup chargé."],
          ["Niveau 6", "Ultime sur un ennemi isolé."],
          ["Après 14:00", "Ultime sur leur tireur en combat."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[gank]] niveau 4."],
          ["6 à 14", "R sur chaque ligne, [[drake]]."],
          ["14 à 25", "[[Pick]] sur le carry."],
          ["25+", "R sur le carry, [[peel]] des tiens."]
        ]
      },
      pathing: [
        ["Si une ligne ennemie est avancée", "Charge A depuis le buisson et fonce."],
        ["Avant un dragon", "Prépare la vision et reste à côté."],
        ["Si tu es en retard", "Fais tes camps et attends ton ultime."]
      ],
      spikes: {
        strong: "Niveaux 4 à 14.",
        weak: "Fin de partie contre les tanks.",
        list: [["Niveau 6", "Ultime ciblé"], ["Premier objet", "Armure brisée", 3071], ["Deux objets", "Survie", 3053], ["Trois objets", "Duel", 6333]]
      },
      matchups: {
        hard: [
          ["Kindred", "Elle te fuit au lapin. Évite le duel dans son ultime."],
          ["Graves", "Il te bat en duel tôt. Ne l'affronte pas avant le niveau 6."],
          ["Lillia", "Elle court plus vite. Vise ses ultimes lancés."],
          ["Nidalee", "Elle te vole les camps. Prends la vision de ta jungle."],
          ["Kayn", "Il te bat en fin de partie. Gank tôt pour finir vite."]
        ],
        easy: [
          ["Amumu", "Il a peu de duel : frappe-le tôt."],
          ["Sejuani", "Elle est lente au départ : envahis."],
          ["Zac", "Tu le bats tôt : attaque son premier camp."],
          ["Rammus", "Il est faible tôt : pression avant ses objets."],
          ["Ivern", "Il ne se défend pas : envahis."]
        ]
      },
      synergy: [
        ["Yasuo", "Ton ultime projette : son ultime suit."],
        ["Orianna", "Elle lance sa balle sur toi : elle suit ton ultime."],
        ["Ahri", "Son charme et ton coup chargé verrouillent."],
        ["Taliyah", "Son mur et ton ultime."]
      ],
      builds: [
        ["Pour briser l'armure", [3071], "Couperet noir : Coups fracassants plus forts."],
        ["Pour survivre", [3053], "Gage de Sterak quand tu plonges."],
        ["Contre du burst", [6333], "Danse de la mort."],
        ["Contre des tanks", [6694], "Rancune de Serylda."]
      ],
      teamfight: "Attends que leur carry se montre. Ultime sur lui, puis coup chargé et coup qui traverse. Si un assassin plonge sur ton tireur, ton coup chargé le repousse.",
      mistakes: {
        deb: [
          ["Ultime sur le tank", "Le carry tire librement : vise le tireur."],
          ["Coup chargé trop court", "Tu n'arrives pas : charge-le à fond depuis un buisson."],
          ["Changer de cible", "Pas d'armure brisée : frappe trois fois le même."]
        ],
        adv: [
          ["R en ouverture seule", "Tu meurs dans leur groupe : entre avec ton équipe."],
          ["Gank sans charge", "Il fuit : charge A hors vision."],
          ["Fin de partie passive", "Tu baisses : force les combats avant 25 minutes."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te ralentir.", "Garde le coup chargé pour arriver sur eux."],
          ["Ils vont envahir ta jungle.", "Pose une balise et appelle ton mid."]
        ],
        adv: [
          ["Ils ont du [[peel]].", "Attends leurs contrôles avant ton R."],
          ["Ils ont des tanks.", "Prends Rancune de Serylda et frappe le carry."]
        ]
      },
      compact: {
        deb: {
          early: ["Coup qui traverse en camp", "Coup chargé en gank", "Crabe au niveau 3"],
          mid: ["Ultime sur l'isolé", "Aide les lignes avancées"],
          late: ["Ultime sur le tireur", "Repousse les plongeurs"],
          keys: ["A : charge puis fonce", "Z : troisième coup fort", "R : fonce sur le carry"]
        },
        adv: {
          early: ["Full clear rouge", "Gank au niveau 4", "A depuis le buisson"],
          mid: ["R sur chaque ligne", "Couperet en premier"],
          late: ["Pick sur le carry", "Entre avec l'équipe"],
          keys: ["R imparable", "Armure brisée au 3e", "E remet l'attaque"]
        }
      }
    }
  }
};
