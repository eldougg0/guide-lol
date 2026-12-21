export default {
  id: 'Lillia',
  roles: {
    jungle: {
      identity: {
        deb: "Lillia est une jungler <b>très rapide</b>. Chaque sort qui touche un ennemi la fait <b>courir plus vite</b>. Elle tourne autour des ennemis en les touchant avec son <kbd>A</kbd>, et son ultime <kbd>R</kbd> <b>endort</b> tous les ennemis qu'elle a touchés.",
        adv: "Jungler de [[kite]] et de dégâts sur la durée : «Bâton chargé de rêves» applique des dégâts selon les PV max (Poussière de rêve), «Frappe fleurie» cumule de la [[MS]] et frappe plus fort en bordure. «Douce berceuse» endort toutes les cibles marquées, même loin. Sa [[win condition]] : [[full clear]] rapide, [[skirmish]] en tournant autour, et R de groupe en [[teamfight]]."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Fais tous tes camps vite en tournant avec <kbd>A</kbd>. Tu cours vite : après ton tour de jungle, va prendre le crabe ou aider une ligne.",
        adv: "[[Full clear]] rapide Red → Blue (A sur la bordure des camps), puis crabe. Tes [[gank]] sont meilleurs au niveau 6 grâce au sommeil."
      },
      spells: {
        P: {
          deb: ["Tes sorts font des dégâts en plus sur quelques secondes, selon la vie maximale de la cible. Ils marquent aussi pour ton ultime.", "Arrêter de toucher l'ennemi : les marques s'effacent."],
          adv: ["«Bâton chargé de rêves» : dégâts sur la durée selon PV max (plus forts contre les tanks), et Poussière de rêve pour R.", "Combat court contre un tank : tes dégâts sont sur la durée, reste en combat."],
          kw: ["Sorts : brûlure", "Marquent pour R"]
        },
        A: {
          deb: ["Passif : chaque sort qui touche te fait courir plus vite, jusqu'à beaucoup. Actif : tu frappes autour de toi ; le bord de la zone fait plus de dégâts.", "Te coller à l'ennemi : le centre fait moins mal, garde-le au bord."],
          adv: ["«Frappe fleurie» : [[MS]] cumulée, zone avec dégâts bruts en bordure. Ton [[clear]] et ton [[kite]] : tourne autour de la cible.", "Rester au contact : tu perds les dégâts bruts."],
          kw: ["A : frappe autour", "Bord : plus fort"]
        },
        Z: {
          deb: ["Tu frappes une zone devant toi après un petit délai : au centre, gros dégâts.", "La lancer sur un ennemi qui bouge beaucoup : il sort du centre avant l'impact."],
          adv: ["«Attention, désolée !» : zone à délai, centre très fort. Lance-la sur une cible endormie ou ralentie.", "Z sur une cible libre : elle sort du centre."],
          kw: ["Z : zone devant", "Centre : gros dégâts"]
        },
        E: {
          deb: ["Tu lances une graine qui ralentit. Si elle ne touche rien, elle continue de rouler jusqu'à un ennemi ou un mur. Utile pour ralentir de très loin.", "L'oublier : c'est ton seul ralentissement pour les rattraper."],
          adv: ["«Graine tournoyante» : lob + roulement jusqu'à une cible ou un mur, [[slow]]. Marque pour R de très loin.", "E au hasard : elle roule hors de la zone."],
          kw: ["E : graine qui roule", "Ralentit de loin"]
        },
        R: {
          deb: ["Tous les ennemis touchés récemment par tes sorts deviennent somnolents puis <b>s'endorment</b>. Les frapper pendant qu'ils dorment fait plus de dégâts.", "Le lancer sur un ennemi non marqué : rien ne se passe."],
          adv: ["«Douce berceuse» : somnolence puis sommeil sur toutes les cibles marquées ; le premier coup qui les réveille fait des dégâts bonus. Réveille-les avec Z.", "Réveiller les cibles avec une attaque faible : tu gâches les dégâts bonus."],
          kw: ["R : endort", "Les marqués seulement"]
        }
      },
      links: {
        deb: "Touche les ennemis avec <kbd>A</kbd>, <kbd>E</kbd> et <kbd>Z</kbd> en tournant autour. Ensuite <kbd>R</kbd> : ils s'endorment. Réveille-les avec <kbd>Z</kbd>.",
        adv: "E (marque de loin) → A en bordure → R → Z sur les endormis. [[Kite]] en tournant, la [[MS]] cumulée te garde hors de portée."
      },
      combos: [
        { n: 'Gank', k: 'E A R Z', deb: "Graine, frappe, endors, zone.", adv: "E → A → R → Z." },
        { n: 'Kite', k: 'A A', deb: "Frappe et tourne autour.", adv: "A en bordure en boucle." },
        { n: 'Groupe', k: 'A E R', deb: "Touche plusieurs, puis endors.", adv: "A + E sur le groupe → R." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tous tes camps vite."],
          ["Niveaux 4 à 6", "Prends le crabe et aide une ligne poussée."],
          ["Niveau 6", "Endors : tes gank deviennent forts."],
          ["Après 14:00", "Tourne autour des combats et endors le groupe."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]] rapide, crabe."],
          ["6 à 14", "[[Gank]] avec R, [[objectif]]."],
          ["14 à 25", "[[Skirmish]] en [[kite]]."],
          ["25+", "R de groupe, Z sur endormis."]
        ]
      },
      pathing: [
        ["Contre un jungler fort tôt", "Fais ton clear loin de lui : tu cours plus vite pour fuir."],
        ["Après le niveau 6", "[[Gank]] avec R : la ligne endormie ne fuit pas."],
        ["Avant un [[objectif]]", "Touche plusieurs ennemis en tournant, puis R."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Tourment de Liandry.",
        weak: "Niveaux 1 à 5 en duel contre les junglers forts tôt.",
        list: [["Niveau 6", "Sommeil"], ["Premier objet", "Brûlure", 6653], ["Deux objets", "Ralentit", 3116], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il te tombe dessus en duel tôt. Fais ton clear loin de lui, et fuis grâce à ta vitesse."],
          ["Elise", "Son cocon t'arrête alors que ta force est de bouger. Esquive le cocon en tournant."],
          ["XinZhao", "Il te bat au contact. Ne reste pas collée, tourne autour."],
          ["Rengar", "Il saute sur toi depuis les buissons. Évite les buissons sans balise."],
          ["Nocturne", "Son ultime t'isole. Reste avec ton équipe."]
        ],
        easy: [
          ["Sejuani", "Tank lente : ta brûlure selon la vie la fait fondre."],
          ["Amumu", "Lent : [[kite]] en tournant."],
          ["Maokai", "Tank lent : brûlure et vitesse."],
          ["Zac", "Tank : ta brûlure selon PV max."],
          ["Rammus", "Il te poursuit en ligne : tourne autour."]
        ]
      },
      synergy: [
        ["Orianna", "Son ultime regroupe les ennemis : ton A en bordure les marque tous, puis R les endort."],
        ["Amumu", "Son ultime les immobilise : tes sorts touchent tout le monde avant ton R."],
        ["Yasuo", "Ton sommeil fige leur groupe : il les projette en l'air en les réveillant."],
        ["Leona", "Son rayon immobilise un groupe : ta graine et ta zone le touchent à coup sûr."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable quand ils plongent sur toi."],
        ["Contre de la RM", [3135], "Bâton du vide : ta brûlure traverse leur résistance magique."],
        ["Contre des tanks", [6653], "Tourment de Liandry : ta brûlure selon la vie fond leur [[frontline]]."],
        ["Pour ralentir en [[kite]]", [3116], "Sceptre de Rylai : chaque sort ralentit, ils ne te rattrapent pas."]
      ],
      teamfight: "Ne te colle pas à eux : tourne autour du combat en touchant le plus d'ennemis possible avec A et E. Quand plusieurs sont marqués, R, puis Z sur un endormi pour le réveiller avec gros dégâts.",
      mistakes: {
        deb: [
          ["Te coller à l'ennemi", "Le centre de ta frappe fait moins mal : garde-le au bord de ta zone."],
          ["Ultime sans marques", "Il n'endort que ceux que tu as touchés : touche-les d'abord."],
          ["Réveiller les endormis avec une petite attaque", "Le premier coup fait des dégâts bonus : réveille-les avec Z."]
        ],
        adv: [
          ["Duel au contact tôt", "Tu es faible au corps à corps : [[kite]] et fuis avec ta [[MS]]."],
          ["E au hasard", "Elle roule hors de la zone : lance-la sur l'axe de fuite."],
          ["Arrêter de tourner", "Ta vitesse retombe : continue de toucher avec A."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser pour t'arrêter.", "Garde ta vitesse : tourne autour, hors de leur portée."],
          ["Ils vont plonger sur ton équipe.", "Touche-les en tournant puis endors-les."]
        ],
        adv: [
          ["Ils ont des assassins.", "Zhonya, et pas de [[pathing]] seule près de leurs buissons."],
          ["Ils ont beaucoup de [[CC]].", "Reste à la bordure : ta [[MS]] ne sert à rien si on t'attrape."]
        ]
      },
      compact: {
        deb: {
          early: ["Fais tes camps vite", "Tourne avec A", "Prends le crabe"],
          mid: ["Endors au niveau 6", "Gank ligne poussée"],
          late: ["Tourne autour du combat", "Endors le groupe"],
          keys: ["A : frappe autour", "E : graine qui roule", "R : endort"]
        },
        adv: {
          early: ["Full clear rapide", "Bordure de A", "Évite le duel"],
          mid: ["Liandry en premier", "Gank avec R"],
          late: ["Kite en tournant", "Z sur les endormis"],
          keys: ["Brûlure selon PV max", "Zhonya contre dive", "E marque de loin"]
        }
      }
    }
  }
};
