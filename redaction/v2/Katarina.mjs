export default {
  id: 'Katarina',
  roles: {
    mid: {
      identity: {
        deb: "Katarina est une <b>assassin</b> qui saute partout avec ses <b>dagues</b>. Elle lance des dagues qui tombent au sol ; quand elle en ramasse une, elle frappe tout autour d'elle. Quand un ennemi qu'elle a touché meurt, ses sorts <b>reviennent presque tout de suite</b> : elle enchaîne les kills.",
        adv: "Assassin de [[reset]] : «Voracité» réduit fortement ses recharges sur un kill ou une [[assist]], et ramasser une dague déclenche des dégâts de zone. «Shunpo» se téléporte sur n'importe quelle unité (ou dague), alliés compris. Elle n'a pas de [[CC]] et craint les immobilisations pendant «Lotus mortel». Sa [[win condition]] : entrer en [[teamfight]] après les [[CC]] adverses, et enchaîner les [[reset]] sur les cibles basses."
      },
      spells: {
        P: {
          deb: ["Quand un ennemi que tu as touché meurt, tes sorts reviennent presque tout de suite. Ramasser une dague au sol fait des dégâts autour de toi.", "Arriver en premier dans un combat : attends que les ennemis aient perdu de la vie."],
          adv: ["«Voracité» : réduction massive des recharges sur kill ou [[assist]], dégâts de zone en ramassant une dague. Ton combat se construit sur les [[reset]].", "Entrer sans cible basse : pas de [[reset]], pas de suite."],
          kw: ["Kill : sorts reviennent", "Dague : frappe autour"]
        },
        A: {
          deb: ["Tu lances une dague sur un ennemi ; elle rebondit sur d'autres puis tombe au sol derrière la première cible. Va la ramasser.", "La lancer sans aller la chercher : la dague ne sert qu'une fois ramassée."],
          adv: ["«Lame rebondissante» : ciblée, rebonds, dague au sol derrière la cible. Sert de [[poke]] et de point d'appui pour E.", "A dans les sbires : la dague tombe loin de l'ennemi."],
          kw: ["A : dague lancée", "Tombe : ramasse-la"]
        },
        Z: {
          deb: ["Tu cours plus vite et tu lances une dague en l'air au-dessus de toi. Elle retombe à ta place après un instant.", "Partir tout de suite : reste là où la dague va tomber."],
          adv: ["«Préparation» : [[MS]] et dague à tes pieds. Z puis E sur la cible, puis retour sur la dague.", "Z loin de l'ennemi : la dague tombe sans dégâts."],
          kw: ["Z : dague en l'air", "Et vitesse"]
        },
        E: {
          deb: ["Tu te téléportes près d'un ennemi, d'un allié, d'un sbire ou d'une dague, et tu frappes. Sur une dague, tu la ramasses tout de suite.", "Te téléporter au milieu d'eux sans dague à ramasser : tu fais peu de dégâts."],
          adv: ["«Shunpo» : blink sur unité ou dague, frappe à l'arrivée ; recharge réduite par les dagues ramassées. Ton [[engage]], ta fuite et tes [[reset]].", "Gâcher E en ligne : tu n'as plus de fuite contre un [[gank]]."],
          kw: ["E : téléportation", "Sur dague : frappe"]
        },
        R: {
          deb: ["Tu tournes sur place et tu lances des couteaux sur les 3 ennemis les plus proches. Si on t'étourdit, ça s'arrête.", "Le lancer quand l'ennemi a encore son étourdissement."],
          adv: ["«Lotus mortel» : canalisation, couteaux sur 3 champions proches, anti-soin. Après une [[reset]], annule-le avec E pour enchaîner.", "R face à un [[CC]] disponible : tu perds tout."],
          kw: ["R : couteaux autour", "Craint l'étourdissement"]
        }
      },
      links: {
        deb: "Lance <kbd>A</kbd>, puis <kbd>E</kbd> sur la dague tombée pour frapper. Ou <kbd>Z</kbd>, <kbd>E</kbd> sur l'ennemi, et attends la dague. Quand un ennemi meurt, tes sorts reviennent : continue.",
        adv: "A → E (dague) ou Z → E (cible) → ramasser. R quand leurs [[CC]] sont utilisés ; sur [[reset]], E pour quitter R et enchaîner."
      },
      combos: [
        { n: 'Échange', k: 'A E', deb: "Dague, puis téléporte-toi dessus.", adv: "A → E sur la dague au sol." },
        { n: 'Burst', k: 'Z E R', deb: "Dague en l'air, téléporte, ultime.", adv: "Z → E → R, ramasser la dague." },
        { n: 'Reset', k: 'E A E', deb: "Kill, puis téléporte-toi sur le suivant.", adv: "Kill → E → A → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Prends tes sbires. Dague <kbd>A</kbd>, puis va la ramasser."],
          ["Niveaux 4 à 6", "Téléporte-toi sur la dague quand le mage est à côté."],
          ["Niveau 6", "Ultime : va aider une autre ligne."],
          ["Après 14:00", "Entre dans les combats quand les ennemis sont déjà bas."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] A → E dague, [[farm]]."],
          ["6 à 14", "[[Roam]] et [[skirmish]] avec [[reset]]."],
          ["14 à 25", "[[Flank]], entrée après leurs [[CC]]."],
          ["25+", "Chaîne de [[reset]] en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour [[roam]]", "Pousse avec A et les dagues, puis pars."],
        ["Contre un mage fort", "Laisse la vague près de ta tour."],
        ["Avant un combat", "Prends la vague et arrive par le côté."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Ceinture-roquette Hextech.",
        weak: "Contre les équipes avec beaucoup d'immobilisations.",
        list: [["Niveau 3", "Dague, téléport"], ["Niveau 6", "Ultime"], ["Premier objet", "Saut en plus", 3152], ["Deux objets", "Dégâts bonus", 4645]]
      },
      matchups: {
        hard: [
          ["Galio", "Sa provocation coupe ton ultime et il encaisse. Entre après sa provocation, et fais tes sorts en dehors."],
          ["Lissandra", "Son immobilisation et son ultime t'arrêtent. Attends qu'elle les ait lancés."],
          ["Malzahar", "Son ultime t'immobilise et son bouclier absorbe ton combo. Casse son bouclier à A avant d'aller sur lui."],
          ["Annie", "Son étourdissement coupe ton ultime. Regarde son compteur et entre quand il est vide."],
          ["Vex", "Sa peur arrête ta téléportation. Entre quand sa peur est utilisée."]
        ],
        easy: [
          ["Xerath", "Il ne peut pas fuir : dague, téléporte et ultime."],
          ["Velkoz", "Lent à lancer : sautes sur lui après son sort."],
          ["Ziggs", "Fragile : entre après son saut."],
          ["Lux", "Fragile : entre après son immobilisation ratée."],
          ["Azir", "Il est fragile tôt : téléporte-toi sur lui pendant ses soldats."]
        ]
      },
      synergy: [
        ["Amumu", "Son ultime immobilise leur groupe : ils ne peuvent plus couper ton Lotus mortel."],
        ["Malphite", "Son ultime projette toute leur équipe : tu arrives pendant qu'ils sont en l'air."],
        ["Orianna", "Son ultime regroupe les ennemis : tes couteaux et tes dagues touchent tout le monde."],
        ["JarvanIV", "Son arène garde les ennemis enfermés près de toi pendant ton ultime."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu évites leur [[burst]] au milieu du combat."],
        ["Contre de la RM", [3135], "Bâton du vide : tes couteaux traversent."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : tu finis les cibles en un passage."],
        ["Pour entrer plus loin", [3152], "Ceinture-roquette : un saut de plus."]
      ],
      teamfight: "Attends sur le côté. Quand leurs immobilisations sont lancées et que des ennemis sont bas, téléporte-toi sur une dague ou une cible et ultime. Sur un kill, enchaîne vers la cible suivante.",
      mistakes: {
        deb: [
          ["Entrer en premier dans un combat", "Sans ennemi bas, tes sorts ne reviennent pas : attends qu'ils aient perdu de la vie."],
          ["Oublier les dagues au sol", "C'est elles qui font tes dégâts : téléporte-toi dessus ou marche dessus."],
          ["Ultime face à un étourdissement prêt", "Il coupe tout ton ultime : attends que ce sort soit utilisé."]
        ],
        adv: [
          ["Gâcher E en ligne", "C'est ta seule fuite contre un [[gank]] : garde-le si leur jungler n'est pas vu."],
          ["Rester dans R après un [[reset]]", "Quitte-le avec E pour atteindre la cible suivante avant qu'elle fuie."],
          ["Lancer A dans les sbires", "La dague tombe loin de l'ennemi : vise le champion pour qu'elle tombe près de lui."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'étourdir dès que tu arrives.", "Attends qu'ils aient lancé leur sort, ou entre par un autre côté."],
          ["Ils vont se cacher derrière leur tank.", "Passe par le côté et téléporte-toi sur un sbire ou un allié près de leur tireur."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Joue l'entrée tardive : leurs sorts lancés sur ton équipe, puis [[flank]]."],
          ["Ils ont un tank qui t'arrête.", "Ignore-le et vise leur [[backline]] basse : il ne peut pas tout protéger."]
        ]
      },
      compact: {
        deb: {
          early: ["Prends tes sbires", "Dague puis ramasse-la", "Téléporte-toi sur dague"],
          mid: ["Ultime : aide ailleurs", "Entre après leurs sorts"],
          late: ["Attends les ennemis bas", "Kill : sorts reviennent"],
          keys: ["A : dague", "E : téléportation", "R : couteaux autour"]
        },
        adv: {
          early: ["Trade A puis E", "Garde E contre gank", "Ceinture en premier"],
          mid: ["Roam avec reset", "Skirmish sur cible basse"],
          late: ["Flank après CC", "Chaîne de reset"],
          keys: ["E quitte R", "Zhonya contre burst", "Dagues près de la cible"]
        }
      }
    }
  }
};
