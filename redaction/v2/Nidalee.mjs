export default {
  id: 'Nidalee',
  roles: {
    jungle: {
      identity: {
        deb: "Nidalee est une <b>chasseuse</b> à deux formes. En humaine, elle lance des <b>javelots</b> de loin et se soigne. En couguar <kbd>R</kbd>, elle bondit et griffe au contact. C'est un champion <b>difficile</b> : chaque sort change selon la forme.",
        adv: "Jungler de [[poke]] et de [[tempo]] : le javelot humain fait plus de dégâts selon la distance et marque la cible (Chassée), ce qui allonge le bond du couguar et renforce ses sorts. Le changement de forme est presque sans recharge. Sa [[win condition]] : [[clear]] rapide, [[invade]] et [[gank]] tôt, prendre l'avance avant que les tanks ne deviennent solides."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:mid', 'wolf', 'blue', 'gromp', 'scut', 'gank:bot'],
        deb: "Fais trois camps, puis lance un javelot sur un ennemi de la ligne du milieu avant d'y aller. Ensuite, finis tes camps et prends le crabe.",
        adv: "[[Clear]] rapide en alternant les formes (A humaine, puis Z/E couguar), [[gank]] au niveau 3-4 sur une cible marquée par le javelot. [[Invade]] dès que leur jungler est vu ailleurs."
      },
      spells: {
        P: {
          deb: ["Dans les buissons, tu cours plus vite. Quand ton javelot ou ton piège touche un ennemi, il est <b>chassé</b> : ton bond de couguar va plus loin sur lui.", "Oublier que la marque allonge ton bond : touche d'abord avec le javelot."],
          adv: ["«Prédateur» : [[MS]] dans les buissons, marque Chassée via javelot ou piège : bond allongé et sorts couguar renforcés sur la cible.", "Bond sur une cible non marquée : il est court, marque-la avant."],
          kw: ["Javelot : ennemi chassé", "Bond plus long dessus"]
        },
        A: {
          deb: ["En humaine, tu lances un javelot : plus il va loin, plus il fait mal. En couguar, ta prochaine attaque fait plus mal sur un ennemi blessé.", "Lancer le javelot de près : il fait peu de dégâts."],
          adv: ["Javelot (humaine) : [[skillshot]] dont les dégâts montent avec la distance. Mise à terre (couguar) : [[execute]] sur cible blessée. Javelot de loin, puis couguar pour finir.", "Couguar A sur une cible pleine : peu de dégâts, harcèle avant."],
          kw: ["A : javelot de loin", "Couguar : finit le blessé"]
        },
        Z: {
          deb: ["En humaine, tu poses un piège qui révèle l'ennemi. En couguar, tu bondis et frappes en atterrissant.", "Bondir dans les ennemis sans fuite prévue : garde un bond pour repartir."],
          adv: ["Guérilla (humaine) : piège qui révèle et marque. Bond (couguar) : ruée de zone, recharge réduite au kill.", "Pièges oubliés : pose-les dans les buissons pour la vision et les marques."],
          kw: ["Z : piège ou bond", "Bond pour entrer"]
        },
        E: {
          deb: ["En humaine, tu soignes un allié (ou toi) et il attaque plus vite. En couguar, tu griffes devant toi.", "Se soigner en couguar : impossible, change de forme."],
          adv: ["Charge primale (humaine) : soin + AS à un allié. Taillade (couguar) : dégâts en cône. Soigne-toi entre les camps.", "Rentrer à la base au lieu de te soigner : soigne-toi en humaine entre les camps."],
          kw: ["E : soin ou griffes", "Soigne entre les camps"]
        },
        R: {
          deb: ["Tu passes d'une forme à l'autre presque sans attendre. Humaine pour le javelot et le soin, couguar pour le combat au contact.", "Rester en couguar quand tu dois soigner ou viser de loin."],
          adv: ["«Aspect du Couguar» : changement de forme rapide, sorts différents selon la forme. Tout le champion repose sur l'alternance.", "Changer de forme au mauvais moment : tous tes sorts en recharge."],
          kw: ["R : change de forme", "Humaine ou couguar"]
        }
      },
      links: {
        deb: "Javelot <kbd>A</kbd> de loin. S'il touche, <kbd>R</kbd> pour le couguar, puis <kbd>Z</kbd> pour bondir, <kbd>E</kbd> pour griffer et <kbd>A</kbd> pour finir.",
        adv: "A humaine (marque) → R → Z (bond long) → E → A couguar ([[execute]]). [[Clear]] : A humaine → R → Z → E → A."
      },
      combos: [
        { n: 'Chasse', k: 'A R Z E A', deb: "Javelot, couguar, bond, griffes, morsure.", adv: "A → R → Z → E → A." },
        { n: 'Soin', k: 'R E', deb: "Humaine, puis soin.", adv: "R → E humaine." },
        { n: 'Fuite', k: 'R Z', deb: "Couguar, puis bond.", adv: "R → Z par-dessus un mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais trois camps en alternant les formes."],
          ["Niveaux 4 à 6", "Javelot sur un ennemi blessé avant d'aller l'aider."],
          ["Niveau 6", "Tes sorts sont plus forts : cherche les ennemis blessés."],
          ["Après 14:00", "Javelots avant les objectifs, puis finis au couguar."]
        ],
        adv: [
          ["0 à 6", "[[Clear]] rapide, [[invade]], [[crabe]]."],
          ["6 à 14", "[[Gank]] après javelot, [[drake]]."],
          ["14 à 25", "[[Poke]] avant les [[objectif]]."],
          ["25+", "Javelots et [[execute]] sur les cibles basses."]
        ]
      },
      pathing: [
        ["Si leur jungler est vu ailleurs", "Va voler ses camps du côté opposé."],
        ["Si une ligne a une cible blessée", "Javelot de loin, puis bond."],
        ["Si tu es en retard", "Javelots dans les combats et soins pour ton équipe."]
      ],
      spikes: {
        strong: "Du niveau 3 au milieu de partie.",
        weak: "En fin de partie contre les tanks.",
        list: [["Niveau 3", "Premier gank"], ["Premier objet", "Ruée en plus", 3152], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il est aussi fort tôt et rattrape tes bonds. Évite le duel seul et invade seulement avec tes lignes."],
          ["Elise", "Son cocon t'étourdit en plein bond. Garde ton bond pour après son cocon."],
          ["Kindred", "Elle te gagne en duel et vole tes camps. Joue avec tes lignes."],
          ["Graves", "Ses dégâts au contact te tuent en couguar. Reste en humaine et javelots de loin."],
          ["RekSai", "Elle te sent sous terre et te surprend. Balises et javelots de loin."]
        ],
        easy: [
          ["Amumu", "Il est lent à faire ses camps : envahis-le dès le début."],
          ["MasterYi", "Il a besoin de temps : vole ses camps."],
          ["Karthus", "Il est fragile : javelot puis bond."],
          ["Sejuani", "Elle est lente au début : invade."],
          ["Shyvana", "Elle n'a pas de contrôle tôt : vole ses camps."]
        ]
      },
      synergy: [
        ["Lucian", "Ses échanges rapides finissent ce que ton javelot a blessé."],
        ["Ezreal", "Vous harcelez tous les deux avant les objectifs."],
        ["Leona", "Elle immobilise : ton javelot de loin touche à coup sûr."],
        ["Thresh", "Son crochet immobilise : ton bond et tes griffes finissent."]
      ],
      builds: [
        ["Pour entrer et sortir", [3152], "Ceinture-roquette Hextech : une ruée en plus."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : javelots très forts."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : après ton bond, tu deviens intouchable."],
        ["Contre de la RM", [3135], "Bâton du vide : perce la résistance magique."]
      ],
      teamfight: "Reste en humaine derrière ton équipe et lance des javelots avant le combat. Quand une cible est basse et marquée, couguar, bond, griffes et morsure pour la finir, puis repars. Soigne tes alliés entre les combats.",
      mistakes: {
        deb: [
          ["Javelot de près", "Il fait peu de dégâts : lance-le de loin."],
          ["Rester en couguar", "Change de forme pour soigner et lancer les javelots."],
          ["Bond sans fuite", "Garde un sort pour repartir."]
        ],
        adv: [
          ["Oublier l'[[invade]]", "Ton point fort tôt : vole les camps adverses."],
          ["Couguar sur une cible pleine", "Mise à terre fait des dégâts sur les blessés."],
          ["Jouer passif en fin de partie", "Ton pic est tôt : finis avant."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te rattraper au contact.", "Reste en humaine et javelots de loin."],
          ["Ils jouent des tanks.", "Prends l'avance tôt, avant qu'ils soient solides."]
        ],
        adv: [
          ["Ils ont du [[CC]] ciblé.", "Bond après leur [[CC]]."],
          ["Ils ont de la vision partout.", "Pièges pour la contrer."]
        ]
      },
      compact: {
        deb: {
          early: ["Trois camps, formes alternées", "Javelot avant d'aider", "Vole leurs camps"],
          mid: ["Javelot de loin", "Couguar pour finir"],
          late: ["Javelots avant les combats", "Soigne tes alliés"],
          keys: ["A : javelot de loin", "R : change de forme", "Z : bond plus long marqué"]
        },
        adv: {
          early: ["Clear rapide alterné", "Invade si leur jungler loin", "Gank après javelot"],
          mid: ["Ceinture en premier", "Drake et crabe"],
          late: ["Poke les objectifs", "Execute couguar"],
          keys: ["Marque allonge le bond", "E soigne entre camps", "Pièges pour la vision"]
        }
      }
    }
  }
};
