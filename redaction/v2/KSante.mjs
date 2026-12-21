export default {
  id: 'KSante',
  roles: {
    top: {
      identity: {
        deb: "K'Santé est un <b>tank</b> qui encaisse et protège. Il frappe le sol avec <kbd>A</kbd> pour ralentir, puis <b>attire</b> les ennemis au deuxième coup. Son ultime <kbd>R</kbd> le transforme : il <b>perd sa solidité</b> mais fait beaucoup plus de dégâts. Il repousse aussi un ennemi à travers un mur.",
        adv: "Tank à deux visages : forme normale ([[frontline]], [[CC]] : [[slow]], attraction, [[stun]] de «Pour Nazumah !») et «Grand jeu», qui sacrifie ses résistances pour des dégâts et du [[sustain]]. «Grand jeu» isole aussi un ennemi en le repoussant à travers un mur. Sa [[win condition]] : tenir la ligne, puis isoler leur carry avec R ou [[peel]] le tien avec E sur un allié."
      },
      spells: {
        P: {
          deb: ["Tes sorts marquent l'ennemi : ta prochaine attaque sur lui fait plus de dégâts. Après chaque sort, donne une attaque.", "Enchaîner les sorts sans attaquer : tu perds le bonus."],
          adv: ["«Instinct intrépide» : marque des sorts consommée par l'auto suivante ; en Grand jeu, dégâts amplifiés partout. Rythme : sort → auto.", "Oublier l'auto entre deux sorts : la marque se perd."],
          kw: ["Sort puis attaque", "Plus de dégâts"]
        },
        A: {
          deb: ["Tu frappes le sol en ligne : dégâts et ralentissement. Après deux coups réussis, le troisième <b>attire</b> les ennemis vers toi.", "Garder les deux charges et partir : elles disparaissent."],
          adv: ["«Coups de ntofo» : ligne courte de [[slow]], deux cumuls = onde qui attire. Ton outil de [[trade]] et de [[peel]] (attirer un plongeur loin de ton carry).", "Attraction lancée au hasard : garde-la pour un plongeur ou un [[gank]]."],
          kw: ["A : frappe le sol", "3e coup : attire"]
        },
        Z: {
          deb: ["Tu charges un coup en prenant moins de dégâts, puis tu fonces : les ennemis touchés sont repoussés et <b>étourdis</b>.", "Le charger trop longtemps au milieu d'eux."],
          adv: ["«Pour Nazumah !» : charge avec réduction des dégâts, dash qui repousse et [[stun]]. En Grand jeu : plus de dégâts, sans [[CC]]. Absorbe un [[burst]] puis engage.", "Z en Grand jeu pour [[peel]] : il ne repousse plus, utilise E."],
          kw: ["Z : charge et fonce", "Étourdit à l'arrivée"]
        },
        E: {
          deb: ["Tu fonces vers une cible et tu reçois un bouclier. Sur un allié, tu vas plus loin et il reçoit aussi un bouclier.", "L'utiliser pour entrer sans raison : il sert aussi à protéger un allié."],
          adv: ["«Jeu de jambes» : dash + [[shield]], plus long sur un allié. Outil de [[peel]] ou d'arrivée sur un [[engage]].", "E vers l'ennemi alors que ton carry est attaqué."],
          kw: ["E : fonce et bouclier", "Sur allié : plus loin"]
        },
        R: {
          deb: ["Tu repousses un ennemi loin, même à travers un mur, puis tu fonces sur lui. Tu fais beaucoup plus de dégâts, mais tu prends aussi beaucoup plus.", "Le lancer sur leur tank : vise leur carry pour l'isoler."],
          adv: ["«Grand jeu» : repoussement à travers les murs + transformation (moins de résistances, plus de dégâts et de soin). Isole la cible de son équipe, ou repousse-la vers la tienne.", "R au milieu de leur équipe : sans résistances, tu fonds."],
          kw: ["R : repousse au mur", "Plus fort, moins solide"]
        }
      },
      links: {
        deb: "<kbd>A</kbd>, attaque, <kbd>A</kbd>, attaque, puis le troisième <kbd>A</kbd> attire. <kbd>Z</kbd> pour étourdir. <kbd>E</kbd> sur un allié en danger.",
        adv: "A → AA → A → AA → A (attraction) → Z ([[stun]]). R sur le carry vers ton équipe, puis A en Grand jeu."
      },
      combos: [
        { n: 'Échange', k: 'A AA A', deb: "Frappe, attaque, frappe.", adv: "A → AA → A → AA." },
        { n: 'Contrôle', k: 'A Z', deb: "Attire puis étourdis.", adv: "A (attraction) → Z." },
        { n: 'Isoler', k: 'R A E', deb: "Repousse, frappe, fonce.", adv: "R au mur → A → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Échange A puis attaque. Prends tes sbires."],
          ["Niveaux 4 à 6", "Attire l'ennemi pour ton jungler."],
          ["Niveau 6", "Ultime : isole l'ennemi."],
          ["Après 14:00", "Devant ton équipe, protège ton tireur."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] sort → auto, [[farm]]."],
          ["6 à 14", "[[Gank]] facilités par l'attraction."],
          ["14 à 25", "[[Frontline]] et [[peel]]."],
          ["25+", "R sur le carry ou [[peel]] au E."]
        ]
      },
      waves: [
        ["Contre un combattant", "Laisse la vague près de ta tour pour les [[gank]]."],
        ["Après un avantage", "Pousse et prends les [[plaques]]."],
        ["Avant un [[objectif]]", "Rejoins ton équipe en premier."]
      ],
      spikes: {
        strong: "Niveau 6, puis après Gantelet givrant.",
        weak: "Contre les champions qui réduisent l'armure.",
        list: [["Niveau 6", "Grand jeu"], ["Premier objet", "Ralentit", 6662], ["Deux objets", "Renvoie les dégâts", 3075], ["Trois objets", "Soins renforcés", 3065]]
      },
      matchups: {
        hard: [
          ["Fiora", "Elle frappe tes points faibles et sa parade renvoie ton étourdissement. Lance Z seulement quand sa parade est utilisée."],
          ["Vayne", "Ses attaques font des dégâts selon ta vie et elle te repousse au mur. Prends tes sbires sous ta tour et attends ton jungler."],
          ["Gwen", "Ses dégâts magiques passent ton armure et sa brume bloque ton attraction. Attends qu'elle sorte de sa brume."],
          ["Mordekaiser", "Son ultime t'isole et ses dégâts magiques te font mal. Garde E pour sortir de sa zone de E."],
          ["Darius", "Il cumule ses saignements en combat long. Échanges courts, et recule après ta Z."]
        ],
        easy: [
          ["Garen", "Il fonce sans fuite : attire-le avec A puis étourdis avec Z."],
          ["Renekton", "Il saute sur toi : Z le repousse et l'étourdit à l'arrivée."],
          ["Sett", "Au contact seulement : ton bouclier de E absorbe son gros coup."],
          ["Nasus", "Il [[farm]] sans se battre tôt : échange A et attaque à chaque sbire."],
          ["Malphite", "Peu de dégâts tôt : échange tranquille et prends les [[plaques]]."]
        ]
      },
      synergy: [
        ["Orianna", "Ton attraction regroupe les ennemis : son ultime les touche tous."],
        ["Yasuo", "Ton repoussement et ton étourdissement immobilisent : il suit avec ses tornades."],
        ["Jinx", "Ton E sur elle la protège quand on plonge sur elle."],
        ["MissFortune", "Ton attraction garde les ennemis sous sa pluie de balles."]
      ],
      builds: [
        ["Contre une équipe AD", [3047, 3143], "Coques en acier et Randuin : leurs attaques font moins mal."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu restes debout pour protéger ton équipe."],
        ["Contre des soins", [3075], "Cotte épineuse : renvoie des dégâts et coupe leurs soins."],
        ["Pour tenir en combat long", [6665], "Jak'Sho : tes résistances montent pendant le combat."]
      ],
      teamfight: "Reste devant ton équipe. Attire avec A, étourdis avec Z, protège avec E sur un allié attaqué. Garde R pour envoyer leur carry vers ton équipe quand elle est prête.",
      mistakes: {
        deb: [
          ["Oublier l'attaque entre les sorts", "Chaque sort marque l'ennemi : une attaque juste après fait plus de dégâts."],
          ["Ultime sur leur tank", "Il ne sert à rien : vise leur carry pour l'isoler."],
          ["Charger Z trop longtemps", "Ils sortent de la ligne : lance-le dès que leur coup est passé."]
        ],
        adv: [
          ["R au milieu de leur équipe", "Sans tes résistances, tu fonds : vise une cible isolée."],
          ["Z en Grand jeu pour [[peel]]", "Il ne repousse plus : protège plutôt avec E."],
          ["E en attaque pendant que ton carry est visé", "Garde-le pour lui donner un bouclier."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont plonger sur ton tireur.", "E sur lui, puis A pour les attirer vers toi."],
          ["Ils vont t'ignorer pour taper derrière.", "Attire-les avec ton troisième A et étourdis avec Z."]
        ],
        adv: [
          ["Ils réduisent ton armure.", "Garde R pour finir une cible, pas pour engager."],
          ["Ils ont beaucoup de [[CC]].", "Mercure, et ne lance pas Grand jeu sous leur [[CC]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Frappe puis attaque", "Prends tes sbires", "Attire pour gank"],
          mid: ["Ultime : isole l'ennemi", "Protège ton tireur"],
          late: ["Devant ton équipe", "Étourdis avec Z"],
          keys: ["A : frappe et attire", "Z : étourdit", "R : repousse au mur"]
        },
        adv: {
          early: ["Sort puis auto", "Farm sous tour", "Gank facilités"],
          mid: ["Gantelet en premier", "Frontline et peel"],
          late: ["R carry vers toi", "E sur allié"],
          keys: ["Grand jeu : fragile", "Mercure contre CC", "Attraction sur plongeur"]
        }
      }
    }
  }
};
