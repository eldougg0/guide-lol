export default {
  id: 'Karthus',
  roles: {
    jungle: {
      identity: {
        deb: "Karthus est un <b>mage</b> qui joue en jungle. Il nettoie ses camps avec ses explosions <kbd>A</kbd> et devient très fort en fin de partie. Son ultime <kbd>R</kbd> touche <b>tous les ennemis, partout sur la carte</b>. Même mort, il peut encore lancer ses sorts quelques secondes.",
        adv: "Jungler [[farm]] et [[scaling]] : clear rapide à «Dévastation» (dégâts doublés sur cible isolée), ultime global «Requiem» pour tuer les cibles basses n'importe où, et «Déni de mort» qui transforme sa mort en quelques secondes de dégâts. Faible en duel tôt. Sa [[win condition]] : [[full clear]] efficace, ultimes globaux après chaque combat, puis zone de dégâts énorme en [[teamfight]]."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut'],
        deb: "Fais tous tes camps, en commençant par le Blue pour le mana. Ne va pas aider de ligne avant ton niveau 6, sauf si un ennemi est très bas.",
        adv: "[[Full clear]] Blue → Gromp → Loups → Rapaces → Red → Krugs, puis crabe. Vise le niveau 6 vite pour ton ultime global ; tes [[gank]] servent surtout sur des cibles déjà basses."
      },
      spells: {
        P: {
          deb: ["Quand tu meurs, tu restes quelques secondes en esprit : tu peux encore lancer tes sorts et ton ultime. Continue de te battre.", "Arrêter de jouer quand tu meurs : tu as encore des secondes pour faire des dégâts."],
          adv: ["«Déni de mort» : quelques secondes de sorts après la mort, sans coût. Place-toi au milieu de leur groupe, E activé, et lance R si besoin.", "Mourir loin des ennemis : ton passif ne sert à rien."],
          kw: ["Mort : sorts encore", "Continue de jouer"]
        },
        A: {
          deb: ["Tu crées une explosion au sol après un petit délai. Si elle ne touche qu'un ennemi, elle fait <b>beaucoup plus</b> de dégâts. Spamme-la sur les camps et les ennemis.", "La lancer pile sur l'ennemi qui bouge : vise un peu devant lui."],
          adv: ["«Dévastation» : zone à délai, dégâts doublés si une seule cible. Ton [[clear]], ton [[poke]] et tes dégâts de combat ; vise où la cible sera.", "A au milieu des sbires sur un champion : pas de bonus isolé."],
          kw: ["A : explosion au sol", "Cible seule : double"]
        },
        Z: {
          deb: ["Tu poses un mur. Les ennemis qui le traversent sont <b>ralentis</b> et prennent plus de dégâts de tes sorts.", "Le poser où personne ne passera : mets-le sur le chemin de fuite de l'ennemi."],
          adv: ["«Mur de douleur» : mur qui [[slow]] et réduit la RM à la traversée. Coupe une fuite en [[gank]] ou bloque un [[engage]].", "Mur placé derrière toi en combat : personne ne le traverse."],
          kw: ["Z : mur", "Ralentit à la traversée"]
        },
        E: {
          deb: ["Allume une aura qui blesse les ennemis autour de toi tant qu'elle est active. Elle coûte beaucoup de mana : éteins-la quand tu n'en as plus besoin.", "La laisser allumée en marchant : ton mana disparaît."],
          adv: ["«Souillure» : aura de dégâts à coût de mana par seconde, mana rendu sur les kills. Allume-la sur les camps et en combat, coupe-la en déplacement.", "E oubliée après un camp : plus de mana au suivant."],
          kw: ["E : aura de dégâts", "Coupe-la après"]
        },
        R: {
          deb: ["Après 3 secondes sans bouger, tu fais des dégâts à <b>tous les ennemis de la carte</b>. Utilise-le pour finir les ennemis presque morts, n'importe où.", "Le lancer quand un ennemi peut t'interrompre : cache-toi d'abord."],
          adv: ["«Requiem» : canalisation de 3 secondes, dégâts à tous les champions ennemis. Après un combat sur une autre ligne, il finit les fuyards ; en [[teamfight]], lance-le pendant ton passif.", "R sur des cibles pleines vie : il ne tue personne."],
          kw: ["R : toute la carte", "Finit les ennemis bas"]
        }
      },
      links: {
        deb: "Allume <kbd>E</kbd> sur les camps et spamme <kbd>A</kbd>. En gank, mur <kbd>Z</kbd> sur sa fuite puis <kbd>A</kbd>. Regarde la vie des ennemis sur toute la carte : s'ils sont bas, <kbd>R</kbd>.",
        adv: "Z (mur de fuite) → A spam sur cible isolée → E en combat. R après chaque [[skirmish]] où des ennemis restent bas."
      },
      combos: [
        { n: 'Gank', k: 'Z A A', deb: "Mur sur sa fuite, explosions.", adv: "Z coupe la fuite, A sur cible isolée." },
        { n: 'Combat', k: 'E A R', deb: "Aura, explosions, ultime si mort.", adv: "E + A au milieu, R pendant le passif." },
        { n: 'Global', k: 'R', deb: "Ultime sur les ennemis bas partout.", adv: "R après un combat ailleurs." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tous tes camps avec E allumé et A."],
          ["Niveaux 4 à 6", "Continue de nettoyer, et prends le crabe."],
          ["Niveau 6", "Ultime : regarde la vie des ennemis sur la carte."],
          ["Après 14:00", "Reste avec ton équipe, explosions sur les groupes."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]] rapide, [[farm]] avant tout."],
          ["6 à 14", "R sur les [[skirmish]] ailleurs, [[gank]] sur cibles basses."],
          ["14 à 25", "[[Teamfight]] autour des [[objectif]]."],
          ["25+", "Zone de dégâts, R pendant ton passif."]
        ]
      },
      pathing: [
        ["Contre un jungler d'[[invade]]", "Fais ton côté opposé à lui et pose une [[ward]] à l'entrée."],
        ["Ligne qui se bat souvent", "Reste près d'elle : ton R finit les combats même de loin."],
        ["Après le niveau 6", "Avant chaque [[objectif]], regarde la vie des ennemis pour R."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Tourment de Liandry et Rabadon.",
        weak: "Niveaux 1 à 5 en duel en jungle.",
        list: [["Niveau 6", "Ultime global"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Ralentit", 3116], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il envahit et te bat en duel tôt. Pose une balise à ton entrée de jungle et nettoie loin de son côté."],
          ["Shaco", "Il te piège et te tue pendant ton clear. Balise de contrôle dans tes camps, et reste près de tes lignes."],
          ["Nidalee", "Elle vole tes camps et te harcèle. Ne la poursuis pas : finis ton clear et punis-la avec R plus tard."],
          ["Kindred", "Elle vient chercher ses marques chez toi. Nettoie du côté opposé à sa marque."],
          ["Graves", "Il te tue en duel. Reste près de tes lignes et laisse-lui un camp si besoin."]
        ],
        easy: [
          ["Amumu", "Il ne t'envahit pas tôt : [[farm]] tranquille."],
          ["Sejuani", "Lente tôt : nettoie et prends l'avance de niveaux."],
          ["Maokai", "Il ne fait pas de dégâts tôt : finis ton clear avant lui."],
          ["Zac", "Son saut se voit de loin : mur sur son arrivée."],
          ["Shyvana", "Elle [[farm]] aussi : tu arrives au niveau 6 en même temps, ton R est global."]
        ]
      },
      synergy: [
        ["Amumu", "Son ultime fige leur groupe : tes explosions touchent tout le monde."],
        ["Orianna", "Son ultime les regroupe : ton aura et tes explosions suivent."],
        ["Yasuo", "Sa tornade groupe les ennemis en l'air : tes explosions touchent tous ceux qui retombent."],
        ["Leona", "Elle immobilise une cible : tes explosions la touchent à coup sûr, doublées si elle est seule."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable 2 secondes, ton aura continue."],
        ["Contre de la RM", [3135], "Bâton du vide : tes sorts traversent leur résistance."],
        ["Contre des tanks", [6653], "Tourment de Liandry : brûle selon leur vie."],
        ["Pour ralentir", [3116], "Sceptre de Rylai : chaque explosion ralentit."]
      ],
      teamfight: "Attends derrière ton [[frontline]]. Allume E, spamme A sur les groupes. Si tu meurs, continue avec ton passif et lance R. Sinon, garde R pour finir ceux qui restent bas.",
      mistakes: {
        deb: [
          ["Aller aider une ligne trop tôt", "Tu es faible avant ton niveau 6 : nettoie d'abord."],
          ["Laisser l'aura allumée", "Elle mange ton mana : éteins-la quand le camp est mort."],
          ["Arrêter de jouer après ta mort", "Ton passif te laisse quelques secondes de sorts."]
        ],
        adv: [
          ["Oublier de regarder la carte pour R", "Chaque combat ailleurs laisse des ennemis bas : R finit ceux qui fuient."],
          ["Explosions au milieu des sbires", "Le bonus ne s'applique qu'à une cible seule : vise le champion à l'écart."],
          ["Mourir loin des ennemis", "Ton passif ne sert qu'au milieu d'eux : place-toi avec E allumé avant de mourir."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont venir dans ta jungle.", "Pose une balise et nettoie de l'autre côté."],
          ["Ils vont t'interrompre pendant ton ultime.", "Cache-toi avant de le lancer."]
        ],
        adv: [
          ["Ils ont un jungler d'[[invade]].", "[[Track]] son départ et nettoie le côté opposé : tu ne gagnes pas le duel tôt."],
          ["Ils ont des boucliers ou des soins.", "Attends que leurs boucliers soient utilisés avant R : sinon il ne tue personne."]
        ]
      },
      compact: {
        deb: {
          early: ["Fais tous tes camps", "Aura allumée sur camp", "Pas de gank tôt"],
          mid: ["Ultime sur ennemis bas", "Regarde toute la carte"],
          late: ["Explosions sur groupes", "Joue même mort"],
          keys: ["A : explosion", "Z : mur qui ralentit", "R : toute la carte"]
        },
        adv: {
          early: ["Full clear Blue", "Niveau 6 vite", "Évite le duel"],
          mid: ["R après les skirmish", "Liandry en premier"],
          late: ["E plus A au milieu", "R pendant le passif"],
          keys: ["A cible isolée", "Zhonya contre dive", "Coupe E en route"]
        }
      }
    }
  }
};
