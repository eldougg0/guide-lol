export default {
  id: 'Leblanc',
  roles: {
    mid: {
      identity: {
        deb: "LeBlanc est une <b>assassin</b> très rapide. Elle <b>saute</b> sur l'ennemi avec <kbd>Z</kbd>, fait ses dégâts, puis <b>revient</b> à son point de départ en relançant <kbd>Z</kbd>. Son ultime <kbd>R</kbd> <b>copie</b> son dernier sort. Quand elle est presque morte, elle crée un faux double pour tromper l'ennemi.",
        adv: "Assassin de [[burst]] et de [[poke]] : «Sceau de malveillance» marque puis explose au sort suivant, «Distorsion» est un dash avec retour, «Imitation» double un sort. Elle punit un mage dès le niveau 3 et [[roam]] vite. Sa [[win condition]] : [[snowball]] en ligne et sur les autres lignes, puis [[pick]] les cibles isolées ; elle perd de la valeur en [[teamfight]] groupé."
      },
      spells: {
        P: {
          deb: ["Quand ta vie descend bas, tu deviens invisible un instant et un faux double apparaît. Fais-le courir dans une direction et toi dans une autre.", "Laisser le double à côté de toi : l'ennemi te retrouve."],
          adv: ["«Image miroir» : invisibilité courte + clone contrôlable sous 40 % de PV. Ton outil de fuite et d'[[outplay]].", "Fuir dans la même direction que le clone."],
          kw: ["Vie basse : un double", "Envoie-le ailleurs"]
        },
        A: {
          deb: ["Tu lances un sceau sur une cible. Si tu la touches avec un autre sort ensuite, le sceau explose et fait des dégâts en plus.", "Lancer un autre sort avant le sceau : il n'explose pas."],
          adv: ["«Sceau de malveillance» : marque ciblée, explosion au sort suivant. A → Z ou A → R(A) pour le [[burst]] maximal.", "Z avant A : tu n'actives pas l'explosion."],
          kw: ["A : sceau", "Sort suivant : explose"]
        },
        Z: {
          deb: ["Tu sautes vers un endroit en faisant des dégâts autour de ton arrivée. Pendant quelques secondes, relance pour <b>revenir</b> à ton point de départ.", "Oublier de revenir : tu restes au contact."],
          adv: ["«Distorsion» : dash zone avec retour possible. Ton [[trade]] : A → Z → E → retour.", "Rester sur place après Z alors que le mage riposte : reviens avant son combo."],
          kw: ["Z : saute", "Relance : reviens"]
        },
        E: {
          deb: ["Tu lances une chaîne : si l'ennemi reste attaché un moment, il est <b>immobilisé</b>.", "La lancer sur un ennemi qui peut s'éloigner vite : il casse le lien."],
          adv: ["«Chaînes éthérées» : [[skillshot]], [[root]] après un délai si le lien tient. Ton seul [[CC]] : lance-la après Z, au contact.", "E de loin : le lien casse."],
          kw: ["E : chaîne", "Tient : immobilisé"]
        },
        R: {
          deb: ["Ton ultime copie un de tes sorts : sceau, saut ou chaîne, avec plus de dégâts.", "L'oublier : il double ton combo."],
          adv: ["«Imitation» : copie amplifiée de A, Z ou E. R(A) pour le [[burst]], R(Z) pour un second saut (entrée ou fuite), R(E) pour un second [[root]].", "R utilisé sur un sort sans suite : copie le sceau quand tu veux tuer."],
          kw: ["R : copie un sort", "Plus de dégâts"]
        }
      },
      links: {
        deb: "Sceau <kbd>A</kbd>, saute <kbd>Z</kbd> (le sceau explose), chaîne <kbd>E</kbd>, relance <kbd>Z</kbd> pour revenir. Au niveau 6, <kbd>R</kbd> copie le sceau pour plus de dégâts.",
        adv: "A → R(A) → Z → E → retour Z. Pour un [[roam]] long, Z → R(Z) pour la distance."
      },
      combos: [
        { n: 'Échange', k: 'A Z E Z', deb: "Sceau, saute, chaîne, reviens.", adv: "A → Z → E → retour." },
        { n: 'Burst', k: 'A R Z E', deb: "Sceau, copie, saute, chaîne.", adv: "A → R(A) → Z → E." },
        { n: 'Fuite', k: 'Z R', deb: "Deux sauts d'affilée.", adv: "Z → R(Z)." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 2", "Prends tes sbires. Sceau sur le mage quand il s'approche."],
          ["Niveau 3", "Sceau, saut, chaîne, retour : échange."],
          ["Niveau 6", "Copie le sceau : tu peux tuer le mage."],
          ["Après 14:00", "Va chercher les ennemis isolés."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] au niveau 3, [[prio]]."],
          ["6 à 14", "[[Roam]] et [[snowball]]."],
          ["14 à 25", "[[Pick]] dans le brouillard."],
          ["25+", "Cible isolée, pas de combat groupé."]
        ]
      },
      waves: [
        ["Pour [[roam]]", "Pousse avec Z sur la vague, puis pars."],
        ["Contre un mage fort", "Laisse la vague près de ta tour."],
        ["Après un kill", "Prends les [[plaques]] ou aide une autre ligne."]
      ],
      spikes: {
        strong: "Niveau 3, niveau 6, puis après Écho de Luden.",
        weak: "En fin de partie contre les équipes groupées.",
        list: [["Niveau 3", "Combo complet"], ["Niveau 6", "Copie"], ["Premier objet", "Gros dégâts", 6655], ["Deux objets", "Dégâts bonus", 4645]]
      },
      matchups: {
        hard: [
          ["Galio", "Il encaisse ton [[burst]] magique et sa provocation te coupe. [[Roam]] plutôt que de forcer, et garde Z pour sortir de sa provocation."],
          ["Kassadin", "Sa passive réduit tes dégâts magiques et il te rattrape tard. Tue-le avant le niveau 6, puis [[roam]]."],
          ["Lissandra", "Son immobilisation et son ultime te bloquent après ton saut. Entre après son sort."],
          ["Malzahar", "Son bouclier absorbe ton combo et son ultime t'attrape. Casse le bouclier avec A, puis entre."],
          ["Vex", "Sa peur coupe ton saut. Attends qu'elle soit utilisée."]
        ],
        easy: [
          ["Xerath", "Il ne peut pas fuir : combo complet dès le niveau 3."],
          ["Velkoz", "Lent à lancer : saut sur lui après son sort."],
          ["Lux", "Fragile : entre après son immobilisation ratée."],
          ["Ziggs", "Fragile : saute sur lui après son saut."],
          ["Azir", "Fragile tôt : combo pendant ses soldats."]
        ]
      },
      synergy: [
        ["Elise", "Son cocon immobilise : ton combo touche à coup sûr."],
        ["Nocturne", "Son ultime coupe leur vision : tu arrives sans être vue."],
        ["Pantheon", "Vos sauts arrivent ensemble sur une ligne."],
        ["JarvanIV", "Son arène garde la cible sous ton combo."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : intouchable pendant leur riposte."],
        ["Contre de la RM", [3135], "Bâton du vide : ton [[burst]] traverse."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : ton combo tue en un passage."],
        ["Pour finir", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."]
      ],
      teamfight: "Ne va pas au milieu. Reste sur le côté et tue l'ennemi qui s'isole : sceau, saut, chaîne, retour. Ton double peut attirer leurs sorts.",
      mistakes: {
        deb: [
          ["Sauter avant le sceau", "Le sceau doit être posé avant un autre sort pour exploser : lance A d'abord."],
          ["Oublier de revenir", "Tu restes au contact pendant que le mage riposte : relance Z avant la fin."],
          ["Laisser le double à côté de toi", "L'ennemi te retrouve : envoie-le dans une autre direction que toi."]
        ],
        adv: [
          ["Entrer dans un combat groupé", "Ton combo ne tue qu'une cible : [[pick]] les isolés avant le combat."],
          ["E de loin", "Le lien casse avant l'immobilisation : lance-la au contact après Z."],
          ["Rester en ligne après ton avance", "Tu [[roam]] plus vite que les autres mages : pousse et va aider."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'immobiliser à ton arrivée.", "Attends qu'ils aient lancé leur sort, puis saute."],
          ["Ils vont rester groupés.", "Attends qu'un ennemi s'isole sur le côté de la carte."]
        ],
        adv: [
          ["Ils achètent de la RM contre toi.", "Bâton du vide, et vise leurs carrys sans RM."],
          ["Ils ont beaucoup de [[CC]].", "Garde le retour de Z pour sortir après leur contrôle."]
        ]
      },
      compact: {
        deb: {
          early: ["Prends tes sbires", "Sceau puis saute", "Relance pour revenir"],
          mid: ["Copie le sceau", "Aide les autres lignes"],
          late: ["Cible isolée", "Reste sur le côté"],
          keys: ["A : sceau", "Z : saute et reviens", "R : copie un sort"]
        },
        adv: {
          early: ["Trade au niveau 3", "Prio de la vague", "Luden en premier"],
          mid: ["Roam et snowball", "Z puis R pour fuir"],
          late: ["Pick dans le brouillard", "Pas de combat groupé"],
          keys: ["A puis R A", "Zhonya contre assassins", "E au contact"]
        }
      }
    }
  }
};
