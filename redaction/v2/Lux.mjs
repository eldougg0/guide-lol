export default {
  id: 'Lux',
  roles: {
    mid: {
      identity: {
        deb: "Lux est une <b>magicienne de loin</b>. Elle <b>immobilise</b> avec sa sphère <kbd>A</kbd>, ralentit et blesse avec sa zone <kbd>E</kbd>, et tire un <b>énorme rayon</b> avec son ultime <kbd>R</kbd>, qui part très loin. Au mid, elle fait beaucoup de dégâts d'un coup.",
        adv: "Mage de [[burst]] longue portée : «Entrave de lumière» [[root]] deux cibles, «Anomalie radieuse» [[slow]] puis explose, «Éclat final» a une portée énorme et une recharge courte en fin de partie. «Illumination» ajoute des dégâts à l'auto après chaque sort. Sa [[win condition]] : [[poke]] et [[waveclear]] de loin, [[pick]] à la racine, et R pour finir n'importe où à portée."
      },
      spells: {
        P: {
          deb: ["Tes sorts laissent une marque de lumière. Une attaque juste après fait des dégâts en plus. Après un sort, donne une attaque si l'ennemi est à portée.", "Oublier l'attaque : tu perds des dégâts gratuits."],
          adv: ["«Illumination» : chaque sort marque, l'auto suivante la déclenche. R → auto pour finir une cible.", "Lancer A → E → R hors de portée d'auto : tu perds les dégâts d'Illumination."],
          kw: ["Sort puis attaque", "Dégâts en plus"]
        },
        A: {
          deb: ["Tu lances une sphère qui <b>immobilise</b> les deux premiers ennemis touchés. Ensuite, tous tes autres sorts touchent facilement.", "La lancer à travers plusieurs sbires : elle s'arrête sur eux."],
          adv: ["«Entrave de lumière» : [[skillshot]] [[root]] sur deux unités. Ton ouverture : A → E → R garantis sur une cible immobilisée.", "A gâchée en [[waveclear]] : tu n'as plus de défense."],
          kw: ["A : sphère qui immobilise", "Deux ennemis max"]
        },
        Z: {
          deb: ["Tu lances ton bâton : il te protège, et tes alliés touchés à l'aller et au retour reçoivent un bouclier.", "L'oublier au mid : il absorbe le combo d'un assassin."],
          adv: ["«Barrière prismatique» : [[shield]] aller-retour. Au mid, contre le [[burst]] d'un assassin ; en combat, pour ton équipe.", "Z lancé après les dégâts : trop tard, lance-le quand il saute."],
          kw: ["Z : bouclier", "Aller et retour"]
        },
        E: {
          deb: ["Tu poses une zone qui ralentit ; relance pour la faire exploser. Pour tuer les sbires et blesser le mage.", "La faire exploser trop tôt : laisse-la ralentir."],
          adv: ["«Anomalie radieuse» : zone de [[slow]], explosion au recast. [[Waveclear]] et [[poke]] ; après A, elle touche à coup sûr.", "E puis recast immédiat sur une cible libre : elle sort."],
          kw: ["E : zone qui ralentit", "Relance : explose"]
        },
        R: {
          deb: ["Après un petit temps, tu tires un rayon <b>très long</b>. Il touche tous les ennemis sur la ligne. Pour finir un ennemi très loin.", "Le tirer sur un ennemi qui bouge beaucoup : immobilise-le d'abord."],
          adv: ["«Éclat final» : rayon à très longue portée après un délai, recharge courte. Finisseur à travers la carte et [[poke]] avant un [[objectif]].", "R sans immobilisation sur une cible mobile : elle l'esquive."],
          kw: ["R : rayon très long", "Finit de loin"]
        }
      },
      links: {
        deb: "Sphère <kbd>A</kbd> pour immobiliser, zone <kbd>E</kbd> dessous, rayon <kbd>R</kbd>, puis attaque. Si un assassin saute sur toi, bouclier <kbd>Z</kbd>.",
        adv: "A → E → R → auto (Illumination). [[Waveclear]] : E sur la vague. Défense : Z puis A sur l'assassin."
      },
      combos: [
        { n: 'Burst', k: 'A E R', deb: "Immobilise, zone, rayon.", adv: "A → E → R → auto." },
        { n: 'Poke', k: 'E', deb: "Zone sur le mage et ses sbires.", adv: "E sur la vague + mage." },
        { n: 'Défense', k: 'Z A', deb: "Bouclier, immobilise l'assassin.", adv: "Z → A sur le plongeur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec la zone et harcèle le mage."],
          ["Niveaux 4 à 6", "Si ta sphère le touche, enchaîne tout."],
          ["Niveau 6", "Rayon : finis les ennemis bas, même sur une autre ligne."],
          ["Après 14:00", "Reste loin derrière ton équipe et immobilise."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] E, [[prio]]."],
          ["6 à 14", "R sur les autres lignes, [[roam]] léger."],
          ["14 à 25", "[[Pick]] à la racine."],
          ["25+", "R à recharge courte, [[poke]] avant le combat."]
        ]
      },
      waves: [
        ["Pour [[waveclear]]", "E sur la vague : elle tue les sbires et touche le mage."],
        ["Contre un assassin", "Laisse la vague près de ta tour et garde A."],
        ["Avant un [[objectif]]", "Pousse et R sur ceux qui arrivent."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Écho de Luden.",
        weak: "Contre les assassins qui esquivent ta sphère.",
        list: [["Niveau 6", "Rayon"], ["Premier objet", "Gros dégâts de zone", 6655], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Fizz", "Sa perche esquive ta sphère et il saute sur toi. Garde A pour après sa perche, et Z contre son ultime."],
          ["Zed", "Il arrive par ses ombres et te tue vite. Achète Zhonya et garde A pour son retour."],
          ["Katarina", "Elle saute partout et esquive ta sphère. Zone sur ses dagues, A quand elle arrive."],
          ["Yasuo", "Son mur bloque ta sphère et ton rayon. Attends qu'il soit utilisé."],
          ["Kassadin", "Il encaisse les dégâts magiques et te rattrape plus tard. Tue-le avant son niveau 6."]
        ],
        easy: [
          ["Xerath", "Lui aussi est immobile : ta sphère l'attrape pour un [[burst]] complet."],
          ["Velkoz", "Lent à lancer : sphère quand il lance."],
          ["Ziggs", "Fragile : sphère après son saut."],
          ["Viktor", "Peu mobile : sphère et rayon."],
          ["Veigar", "Lent tôt : harcèle à la zone."]
        ]
      },
      synergy: [
        ["Amumu", "Son ultime immobilise tout le monde : ton rayon touche toute la ligne."],
        ["Leona", "Son rayon immobilise un groupe : ta zone et ton rayon suivent."],
        ["Nocturne", "Son ultime coupe leur vision : ta sphère arrive sans prévenir."],
        ["JarvanIV", "Son arène garde les ennemis sous ta zone."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable pendant leur [[burst]]."],
        ["Contre de la RM", [3135], "Bâton du vide : ton rayon traverse leur résistance."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ton combo tue en un passage."],
        ["Pour finir", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."]
      ],
      teamfight: "Reste loin derrière. Zone et rayon sur leur groupe avant le combat. Sphère sur l'assassin qui arrive ou sur leur carry. Bouclier sur ton équipe quand ils engagent.",
      mistakes: {
        deb: [
          ["Sphère à travers les sbires", "Elle s'arrête sur eux : vise quand le mage est dégagé."],
          ["Rayon sur un ennemi libre", "Il l'esquive : immobilise-le d'abord."],
          ["Avancer pour toucher", "Tes sorts portent loin : reste derrière."]
        ],
        adv: [
          ["A gâchée en [[waveclear]]", "C'est ta défense contre les assassins."],
          ["Oublier l'auto après le sort", "Illumination fait des dégâts gratuits."],
          ["Z après le [[burst]]", "Lance-le quand ils sautent, pas après."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde la sphère et le bouclier pour ce moment."],
          ["Ils vont se cacher derrière les sbires.", "Tue la vague avec E, puis sphère."]
        ],
        adv: [
          ["Ils ont des assassins.", "Zhonya, et position derrière ta [[frontline]]."],
          ["Ils ont un mur de vent ou des boucliers.", "Attends qu'ils soient utilisés avant R."]
        ]
      },
      compact: {
        deb: {
          early: ["Zone sur les sbires", "Harcèle le mage", "Garde la sphère"],
          mid: ["Rayon sur les bas", "Même sur une autre ligne"],
          late: ["Reste loin derrière", "Sphère sur l'assassin"],
          keys: ["A : immobilise", "E : zone qui explose", "R : rayon très long"]
        },
        adv: {
          early: ["Poke E", "Prio de la vague", "Luden en premier"],
          mid: ["R sur autres lignes", "Pick à la racine"],
          late: ["Poke avant objectif", "R recharge courte"],
          keys: ["Sort puis auto", "Zhonya contre assassins", "Z quand ils sautent"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Lux <b>harcèle</b> la ligne du bas de loin et protège son tireur avec son <b>bouclier</b> <kbd>Z</kbd>. Sa sphère <kbd>A</kbd> immobilise le support ou le tireur ennemi : ton tireur peut alors attaquer. Elle fait beaucoup de dégâts pour une support.",
        adv: "Support mage de [[poke]] et de [[pick]] : «Entrave de lumière» à longue portée ouvre les [[trade]] pour l'[[ADC]], «Barrière prismatique» protège à l'aller et au retour, «Éclat final» finit de loin et [[poke]] avant les [[objectif]]. Fragile. Sa [[win condition]] : gagner la ligne au [[poke]], contrôler la vision et attraper un ennemi isolé."
      },
      spells: {
        P: {
          deb: ["Une attaque juste après un sort fait plus de dégâts. En ligne, harcèle avec un sort puis une attaque.", "Rester loin sans jamais attaquer : tu perds tes dégâts en plus."],
          adv: ["«Illumination» : dégâts bonus à l'auto suivante, très utile en ligne pour gagner les [[trade]].", "Oublier l'auto après E en ligne : tu perds la moitié de ton [[trade]]."],
          kw: ["Sort puis attaque", "En ligne surtout"]
        },
        A: {
          deb: ["Ta sphère immobilise deux ennemis. Vise le tireur ou le support ennemi quand ils ne sont pas cachés derrière les sbires : ton tireur attaque ensuite.", "La lancer quand ton tireur ne peut pas suivre."],
          adv: ["«Entrave de lumière» : [[root]] longue portée, ton outil de [[pick]] et de [[peel]]. Préviens ton [[ADC]] avant de la lancer.", "A gâchée sur la vague : plus de [[peel]] contre un [[engage]]."],
          kw: ["A : immobilise", "Ton tireur attaque"]
        },
        Z: {
          deb: ["Ton bâton protège ton tireur à l'aller et au retour. Lance-le à travers lui pour le protéger deux fois.", "Le lancer à côté de ton tireur : il ne reçoit rien."],
          adv: ["«Barrière prismatique» : [[shield]] aller-retour sur plusieurs alliés. Contre le [[burst]] ou un [[engage]] sur ta ligne.", "Z sans viser l'aller-retour : ton [[ADC]] n'est protégé qu'une fois."],
          kw: ["Z : bouclier", "Aller et retour"]
        },
        E: {
          deb: ["Ta zone ralentit et explose. Pose-la sur le tireur ennemi quand il prend un sbire.", "Tuer les sbires de ton tireur avec la zone : laisse-les-lui."],
          adv: ["«Anomalie radieuse» : [[poke]] et [[slow]] ; en ligne, évite d'abîmer la vague pour ne pas voler le [[farm]].", "E sur la vague : tu pousses et voles l'or."],
          kw: ["E : zone sur leur tireur", "Laisse les sbires"]
        },
        R: {
          deb: ["Ton rayon part très loin : finis les ennemis presque morts, même au mid.", "Le garder trop longtemps : il revient vite, aide le mid avec."],
          adv: ["«Éclat final» : [[poke]] avant les dragons, finisseur à distance ; aide aussi les autres lignes.", "R sur une cible qui peut l'esquiver : immobilise-la d'abord."],
          kw: ["R : rayon lointain", "Aide les autres lignes"]
        }
      },
      links: {
        deb: "Sphère <kbd>A</kbd> sur leur tireur, ton tireur attaque. Zone <kbd>E</kbd> dessous. Bouclier <kbd>Z</kbd> sur ton tireur quand ils attaquent. Rayon <kbd>R</kbd> pour finir.",
        adv: "[[Poke]] : E → auto. [[Pick]] : A → E → R. [[Peel]] : A sur le plongeur, Z sur l'[[ADC]]."
      },
      combos: [
        { n: 'Pick', k: 'A E R', deb: "Immobilise, zone, rayon.", adv: "A → E → R." },
        { n: 'Harcèlement', k: 'E AA', deb: "Zone sur leur tireur, attaque.", adv: "E → auto." },
        { n: 'Protection', k: 'Z A', deb: "Bouclier, immobilise le plongeur.", adv: "Z → A en [[peel]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Harcèle leur tireur quand il prend un sbire."],
          ["Niveaux 4 à 6", "Sphère sur l'ennemi mal placé : ton tireur suit."],
          ["Niveau 6", "Rayon : aide aussi le mid."],
          ["Après 14:00", "Pose des balises et reste derrière."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] E + auto, [[lane bully]]."],
          ["6 à 14", "Vision et R sur les autres lignes."],
          ["14 à 25", "[[Pick]] dans le brouillard."],
          ["25+", "[[Peel]] et R avant le combat."]
        ]
      },
      waves: [
        ["En ligne", "Ne tue pas les sbires : laisse l'or à ton tireur."],
        ["Pour harceler", "Pendant que leur tireur prend un sbire, zone sur lui."],
        ["Avant un [[objectif]]", "Pose des balises, puis rayon sur ceux qui arrivent."]
      ],
      spikes: {
        strong: "Niveaux 2 à 6, puis après Écho de Luden.",
        weak: "Contre les supports qui plongent.",
        list: [["Niveau 2", "Sphère + zone"], ["Niveau 6", "Rayon"], ["Premier objet", "Gros dégâts", 6655], ["Deux objets", "Dégâts bonus", 4645]]
      },
      matchups: {
        hard: [
          ["Blitzcrank", "Son grappin t'attire et tu es fragile. Reste derrière les sbires, garde A pour le tenir après son grappin."],
          ["Nautilus", "Son crochet et son ultime t'atteignent. Reste derrière les sbires et bouclier quand il arrive."],
          ["Pyke", "Il t'attire et te tue sans perdre de vie. Joue loin, garde A pour quand il arrive."],
          ["Leona", "Elle fonce et t'étourdit. Recule hors de sa portée, sphère quand elle a sauté."],
          ["Morgana", "Son bouclier noir annule ta sphère. Attends qu'il soit utilisé."]
        ],
        easy: [
          ["Soraka", "Fragile : sphère et zone sur elle."],
          ["Sona", "Fragile : harcèle-la."],
          ["Yuumi", "Son tireur est seul : sphère sur lui."],
          ["Janna", "Faible en dégâts : ton harcèlement gagne."],
          ["Nami", "Elle doit s'approcher : zone sur elle."]
        ]
      },
      synergy: [
        ["Ezreal", "Vous harcelez tous les deux de loin : leur ligne arrive toujours basse."],
        ["Caitlyn", "Ta sphère immobilise : son piège se pose sous la cible et son tir suit."],
        ["Jhin", "Ta sphère blesse la cible : sa Z l'immobilise encore derrière."],
        ["MissFortune", "Ta sphère et ta zone gardent les ennemis sous sa pluie de balles."]
      ],
      builds: [
        ["Contre des plongeurs", [3157], "Sablier de Zhonya : intouchable quand leur support te saute dessus."],
        ["Contre de la RM", [3135], "Bâton du vide : ton [[poke]] traverse leur résistance."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ton rayon finit les cibles de très loin."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."]
      ],
      teamfight: "Reste derrière ton tireur. Rayon et zone sur leur groupe avant le combat. Garde la sphère pour celui qui plonge sur ton tireur, et le bouclier en aller-retour à travers ton équipe.",
      mistakes: {
        deb: [
          ["Tuer les sbires de ton tireur", "C'est son or : vise le tireur ennemi avec ta zone, pas la vague."],
          ["Sphère quand ton tireur ne peut pas suivre", "Préviens-le et attends qu'il soit à portée."],
          ["Avancer devant ton tireur", "Tu es fragile : reste derrière lui et derrière les sbires."]
        ],
        adv: [
          ["A gâchée en [[poke]]", "C'est ton [[peel]] contre leur support qui plonge : garde-la."],
          ["Z lancé à côté des alliés", "Vise pour qu'il passe sur ton [[ADC]] à l'aller et au retour."],
          ["Oublier la vision", "Ta sphère attrape bien mieux dans le brouillard avec une [[ward]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'attraper avec un grappin ou un crochet.", "Reste derrière tes sbires et garde la sphère pour répondre."],
          ["Ils vont plonger sur ton tireur.", "Bouclier sur lui, puis sphère sur le plongeur."]
        ],
        adv: [
          ["Ils ont un support d'[[engage]].", "Joue loin, Zhonya, et A après leur [[engage]]."],
          ["Ils ont un bouclier anti-[[CC]].", "Attends qu'il soit utilisé avant ta sphère."]
        ]
      },
      compact: {
        deb: {
          early: ["Harcèle leur tireur", "Laisse les sbires", "Bouclier sur ton tireur"],
          mid: ["Rayon au mid", "Balises autour du dragon"],
          late: ["Reste derrière", "Sphère sur le plongeur"],
          keys: ["A : immobilise", "Z : bouclier aller-retour", "R : rayon lointain"]
        },
        adv: {
          early: ["Poke E puis auto", "Lane bully", "Ne vole pas le farm"],
          mid: ["Vision et R", "Pick dans le brouillard"],
          late: ["Peel avec A", "R avant le combat"],
          keys: ["Préviens ton ADC", "Zhonya contre dive", "Z en aller-retour"]
        }
      }
    }
  }
};
