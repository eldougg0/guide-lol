export default {
  id: 'Zed',
  roles: {
    mid: {
      identity: {
        deb: "Zed est un <b>ninja des ombres</b>. Il envoie une <b>ombre</b> <kbd>Z</kbd> qui copie ses sorts, et peut <b>échanger de place</b> avec elle. Il lance des shurikens <kbd>A</kbd>, tranche autour de lui <kbd>E</kbd>, et son ultime <kbd>R</kbd> le rend <b>intouchable</b> pour marquer un ennemi qui explose ensuite.",
        adv: "Assassin à énergie : «Ombre vivante» copie A et E ; relance pour échanger de place. «Marque de la mort» : intouchable, marque qui rejoue une partie des dégâts. «Mépris des faibles» : bonus sur cible basse. Sa [[win condition]] : [[poke]] A avec l'ombre, puis R + combo sur le carry isolé, sortie par l'ombre."
      },
      spells: {
        P: {
          deb: ["Ton attaque fait plus mal aux ennemis blessés. Frappe-les quand leur vie est basse.", "Oublier l'attaque : frappe entre tes sorts."],
          adv: ["«Mépris des faibles» : %PV magique sous 50 %, une fois par cible et par délai.", "Combo sans AA : tisse-la."],
          kw: ["Bonus sur les blessés", "Frappe entre les sorts"]
        },
        A: {
          deb: ["Toi et tes ombres lancez des shurikens. S'ils touchent le même ennemi, il prend plus.", "Les lancer sans ombre : place l'ombre d'abord."],
          adv: ["«Shuriken-rasoir» : double touche = gros [[poke]].", "A sans Z : peu de dégâts."],
          kw: ["A : shurikens doublés", "Ombre d'abord"]
        },
        Z: {
          deb: ["Tu envoies une ombre. Relance pour échanger de place avec elle : c'est ta fuite.", "L'utiliser pour attaquer sans garder la fuite : pense à ta sortie."],
          adv: ["«Ombre vivante» : copie A/E, échange, rend de l'énergie.", "Z d'engage sans sortie : garde l'échange."],
          kw: ["Z : ombre et échange", "Pense à ta sortie"]
        },
        E: {
          deb: ["Toi et tes ombres tranchez autour de vous. Les ennemis touchés par une ombre sont ralentis.", "La lancer loin de l'ennemi : vise avec l'ombre près de lui."],
          adv: ["«Taillade des ombres» : [[slow]] via ombre, réduit la recharge de Z.", "E hors portée : rapproche l'ombre."],
          kw: ["E : taillade autour", "Avec l'ombre"]
        },
        R: {
          deb: ["Tu deviens intouchable et tu apparais derrière l'ennemi. Il est marqué : après 3 secondes, il reprend une partie de tes dégâts.", "Le lancer sur un ennemi plein de vie sans combo : enchaîne tout pendant la marque."],
          adv: ["«Marque de la mort» : intouchable, marque à 3 s, ombre au point de départ.", "R sans combo : tout dépenser sous la marque."],
          kw: ["R : marque intouchable", "Tout sous la marque"]
        }
      },
      links: {
        deb: "Harcèle : <kbd>Z</kbd> puis <kbd>A</kbd>. Pour tuer : <kbd>R</kbd>, <kbd>Z</kbd>, <kbd>E</kbd>, <kbd>A</kbd>, frappe, puis relance <kbd>R</kbd> pour revenir en sécurité.",
        adv: "Poke : Z → A. Kill : R → Z → E → A → AA → R2 (retour)."
      },
      combos: [
        { n: 'Poke', k: 'Z A', deb: "Ombre, shurikens.", adv: "Z → A double." },
        { n: 'Kill', k: 'R Z E A', deb: "Marque, ombre, taillade, shurikens.", adv: "R → Z → E → A → R2." },
        { n: 'Fuite', k: 'Z', deb: "Échange avec l'ombre.", adv: "Z2 hors danger." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Shurikens avec l'ombre."],
          ["Niveaux 4 à 6", "Harcèle et garde l'énergie."],
          ["Niveau 6", "Marque et combo pour tuer."],
          ["Après 14:00", "Cherche le carry isolé."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] Z → A."],
          ["6 à 14", "[[Roam]] et R."],
          ["14 à 25", "[[Pick]] sur les côtés."],
          ["25+", "R sur le carry."]
        ]
      },
      waves: [
        ["Pour harceler", "Ombre et shurikens sur lui."],
        ["Avant un roam", "Pousse avec la taillade."],
        ["Contre un mage", "Vague au milieu."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les tanks et le Sablier.",
        list: [["Niveau 6", "Marque"], ["Premier objet", "Létalité", 3142], ["Deux objets", "Burst", 6692], ["Trois objets", "Assassinat", 3814]]
      },
      matchups: {
        hard: [
          ["Lissandra", "Elle te gèle à ton arrivée. Attends son ultime."],
          ["Galio", "Il résiste et te provoque. Pousse et roame."],
          ["Malzahar", "Son ultime te tient. Évite la ligne."],
          ["Vex", "Elle punit tes sauts. Attends sa peur."],
          ["Annie", "Elle t'étourdit. Attends son passif."]
        ],
        easy: [
          ["Xerath", "Il est fragile : marque."],
          ["Lux", "Elle est fragile : marque."],
          ["Velkoz", "Il est fragile : marque."],
          ["Ziggs", "Il est fragile : marque."],
          ["Syndra", "Elle est lente : marque."]
        ]
      },
      synergy: [
        ["Elise", "Elle étourdit : combo."],
        ["Nocturne", "Il plonge avec toi."],
        ["Leona", "Elle immobilise."],
        ["Nautilus", "Son crochet."]
      ],
      builds: [
        ["Pour la létalité", [3142], "Lame spectre de Youmuu."],
        ["Pour le burst", [6692], "Éclipse."],
        ["Pour l'assassinat", [3814], "Manteau de la nuit."],
        ["Contre la magie", [3156], "Gueule de Malmortius."]
      ],
      teamfight: "Attends que leurs contrôles partent. Marque sur le carry, combo, retour à l'ombre. Ne reste pas au milieu.",
      mistakes: {
        deb: [
          ["Combo sans sortie", "Tu meurs : garde un retour d'ombre."],
          ["Shurikens sans ombre", "Peu de dégâts : place l'ombre d'abord."],
          ["Marque sans combo", "Elle explose faiblement : tout lancer dessous."]
        ],
        adv: [
          ["Énergie vide", "Plus de combo : garde-en."],
          ["R sur un tank", "Inutile : vise le carry."],
          ["Rester au milieu", "Tu meurs : sors par l'ombre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'étourdir à ton arrivée.", "Attends leurs contrôles avant la marque."],
          ["Ils vont acheter le Sablier.", "Attends qu'ils l'utilisent avant de tout lancer."]
        ],
        adv: [
          ["Ils ont des tanks.", "Rancune de Serylda et cible le carry."],
          ["Ils ont du [[CC]].", "Ils t'arrêtent net : Sandales et entre après leurs sorts."]
        ]
      },
      compact: {
        deb: {
          early: ["Shurikens avec l'ombre", "Garde l'énergie", "Retour d'ombre prêt"],
          mid: ["Marque pour tuer", "Aide les autres lignes"],
          late: ["Carry isolé", "Ne reste pas au milieu"],
          keys: ["Z : ombre et échange", "A : shurikens doublés", "R : marque intouchable"]
        },
        adv: {
          early: ["Poke Z puis A", "Énergie gardée", "AA sur les blessés"],
          mid: ["Roam et R", "Youmuu en premier"],
          late: ["Pick sur les côtés", "R sur le carry"],
          keys: ["R2 retour", "Double shuriken", "Z2 sortie"]
        }
      }
    },
    jungle: {
      identity: {
        deb: "Zed en jungle <b>vide ses camps</b> avec ses ombres et va <b>assassiner</b> les ennemis isolés. Son ombre <kbd>Z</kbd> le fait arriver de loin sur une ligne, et son ultime <kbd>R</kbd> tue le carry.",
        adv: "Jungler assassin : [[clear]] à l'énergie via A/E doublés, [[gank]] par l'ombre. Faible contre les envahisseurs tôt. Sa [[win condition]] : [[gank]] après le niveau 6, puis [[pick]] sur les carrys qui farment seuls."
      },
      route: {
        path: ['red', 'krug', 'rap', 'wolf', 'blue', 'gromp', 'scut', 'gank:mid', 'drag'],
        deb: "Commence par le rouge, fais tous tes camps avec l'ombre et la taillade, prends le crabe, puis va aider le mid.",
        adv: "[[Full clear]] rouge vers bleu, [[crabe]], [[gank]] mid. Niveau 6 : [[pick]] sur les lignes isolées."
      },
      spells: {
        P: {
          deb: ["Tes attaques font plus mal aux ennemis blessés. En gank, frappe-les quand ils fuient.", "Oublier tes attaques : frappe entre les sorts."],
          adv: ["«Mépris des faibles» : finit les cibles basses en [[gank]].", "Combo sans AA : tisse."],
          kw: ["Finit les blessés", "Frappe entre les sorts"]
        },
        A: {
          deb: ["Shurikens sur les camps avec l'ombre : tu les vides vite.", "Les lancer sans ombre : place-la au milieu du camp."],
          adv: ["«Shuriken-rasoir» : [[clear]] de zone.", "A seul : utilise l'ombre."],
          kw: ["A : vide les camps", "Ombre au milieu"]
        },
        Z: {
          deb: ["Envoie l'ombre par-dessus un mur, puis échange de place : tu arrives sur la ligne sans être vu.", "La lancer à découvert : passe par un mur."],
          adv: ["«Ombre vivante» : [[gank]] par-dessus les murs.", "Z visible : passe par le mur."],
          kw: ["Z : gank par l'ombre", "Par-dessus un mur"]
        },
        E: {
          deb: ["La taillade ralentit l'ennemi touché par l'ombre. Utile en gank.", "La lancer sans ombre près de lui : place l'ombre d'abord."],
          adv: ["«Taillade des ombres» : [[slow]] de [[gank]].", "E sans ombre : pas de [[slow]]."],
          kw: ["E : ralentit en gank", "Avec l'ombre"]
        },
        R: {
          deb: ["Marque leur carry et tue-le pendant les 3 secondes.", "La lancer sur un tank : vise le carry."],
          adv: ["«Marque de la mort» : [[pick]] des carrys.", "R sur un tank : vise le carry."],
          kw: ["R : tue le carry", "Pas le tank"]
        }
      },
      links: {
        deb: "Gank : <kbd>Z</kbd> par-dessus un mur, échange, <kbd>E</kbd>, <kbd>A</kbd>. Niveau 6 : <kbd>R</kbd> et tout ton combo.",
        adv: "Z mur → Z2 → E → A → R."
      },
      combos: [
        { n: 'Gank', k: 'Z E A', deb: "Ombre, taillade, shurikens.", adv: "Z mur → E → A." },
        { n: 'Kill', k: 'R Z E A', deb: "Marque et combo.", adv: "R → Z → E → A." },
        { n: 'Clear', k: 'Z A E', deb: "Ombre, shurikens, taillade.", adv: "Z → A → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Fais tes camps avec l'ombre."],
          ["Niveaux 4 à 6", "Aide le mid par un mur."],
          ["Niveau 6", "Marque sur les ennemis isolés."],
          ["Après 14:00", "Cherche les carrys qui farment seuls."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], [[crabe]]."],
          ["6 à 14", "[[Gank]] au R."],
          ["14 à 25", "[[Pick]] des carrys."],
          ["25+", "R sur le carry."]
        ]
      },
      pathing: [
        ["Si une ligne ennemie est isolée", "Va la tuer avec la marque."],
        ["Si leur jungler t'envahit", "Évite le duel : recule vers tes lignes."],
        ["Avant un dragon", "Prépare la vision et attends un carry seul."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Niveaux 1 à 3 contre les envahisseurs.",
        list: [["Niveau 6", "Marque"], ["Premier objet", "Létalité", 3142], ["Deux objets", "Burst", 6692], ["Trois objets", "Assassinat", 3814]]
      },
      matchups: {
        hard: [
          ["Warwick", "Il te bat tôt. Évite le duel."],
          ["XinZhao", "Il te bat tôt. Évite le duel."],
          ["Vi", "Elle te verrouille. Évite son ultime."],
          ["Rammus", "Il résiste. Vise les carrys."],
          ["Poppy", "Elle bloque tes sauts. Contourne-la."]
        ],
        easy: [
          ["Karthus", "Il est fragile : marque."],
          ["Lillia", "Elle est fragile : marque."],
          ["Kindred", "Elle est fragile : marque."],
          ["Nidalee", "Elle est fragile : marque."],
          ["Shyvana", "Elle est faible en duel tôt : envahis."]
        ]
      },
      synergy: [
        ["Leona", "Elle immobilise."],
        ["Nautilus", "Son crochet."],
        ["Lissandra", "Elle gèle."],
        ["Orianna", "Son ultime."]
      ],
      builds: [
        ["Pour la létalité", [3142], "Lame spectre de Youmuu."],
        ["Pour le burst", [6692], "Éclipse."],
        ["Pour l'assassinat", [3814], "Manteau de la nuit."],
        ["Contre des tanks", [6694], "Rancune de Serylda."]
      ],
      teamfight: "Attends que les contrôles partent, marque sur le carry, combo, retour à l'ombre.",
      mistakes: {
        deb: [
          ["Gank à découvert", "Ils te voient : passe par un mur."],
          ["Duel tôt contre un combattant", "Tu perds : évite."],
          ["Marque sur un tank", "Pas de kill : vise le carry."]
        ],
        adv: [
          ["Énergie vide en clear", "Clear lent : enchaîne bien."],
          ["Rester au milieu", "Tu meurs : retour à l'ombre."],
          ["Combo sans sortie", "Tu meurs : garde Z2."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont envahir ta jungle.", "Recule vers tes lignes et appelle-les."],
          ["Ils vont rester groupés.", "Attends un carry isolé avant la marque."]
        ],
        adv: [
          ["Ils ont des tanks.", "Rancune de Serylda et vise le carry."],
          ["Ils ont du [[CC]].", "Ils t'arrêtent net : Sandales et entre après leurs sorts."]
        ]
      },
      compact: {
        deb: {
          early: ["Camps avec l'ombre", "Gank par un mur", "Crabe au niveau 3"],
          mid: ["Marque sur l'isolé", "Carrys qui farment seuls"],
          late: ["Marque sur le carry", "Retour à l'ombre"],
          keys: ["Z : gank par l'ombre", "E : ralentit en gank", "R : tue le carry"]
        },
        adv: {
          early: ["Full clear rouge", "Gank mid", "Énergie gérée"],
          mid: ["Gank au R", "Youmuu en premier"],
          late: ["Pick des carrys", "R sur le carry"],
          keys: ["Ombre par le mur", "Pas de duel tôt", "Z2 sortie"]
        }
      }
    }
  }
};
