export default {
  id: 'Vex',
  roles: {
    mid: {
      identity: {
        deb: "Vex est une <b>mage sombre</b> qui punit les champions qui <b>sautent</b>. De temps en temps, son prochain sort fait <b>fuir de peur</b> les ennemis. Elle lance une vague d'ombre <kbd>A</kbd>, se protège avec un bouclier qui repousse <kbd>Z</kbd>, ralentit avec une zone <kbd>E</kbd>, et fonce sur un ennemi marqué avec son ultime <kbd>R</kbd>.",
        adv: "Mage anti-mobilité : «Malheur et Désespoir» : la charge du passif fait fuir et coupe les ruées ; chaque ruée ennemie proche la marque pour des dégâts bonus. «Déferlement d'Ombre» : ultime à deux temps, se relance si la cible meurt. Sa [[win condition]] : punir les assassins et les plongeurs, enchaîner les ultimes en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Quand ton passif est prêt, ton prochain sort fait fuir de peur les ennemis touchés. Il arrête aussi un ennemi qui saute.", "Le gaspiller sur les sbires : garde-le pour un ennemi qui saute."],
          adv: ["«Malheur et Désespoir» : la charge coupe les ruées, la marque punit chaque saut proche.", "Charge brûlée en [[farm]] : garde-la contre le plongeur."],
          kw: ["Passif : fait fuir", "Coupe les sauts"]
        },
        A: {
          deb: ["Une vague d'ombre qui accélère en vol. Elle touche plus facilement de loin.", "La lancer de près : elle est lente au début, vise de plus loin."],
          adv: ["«Mistral perdant» : [[poke]] qui accélère, bonne pour finir une cible.", "A à courte portée : lent au départ, vise loin."],
          kw: ["A : vague qui accélère", "Vise de loin"]
        },
        Z: {
          deb: ["Un bouclier et une onde autour de toi. Avec le passif, elle fait fuir ceux qui sont collés.", "Le lancer trop tôt : attends que l'ennemi soit collé à toi."],
          adv: ["«Lâchez-moi !» : bouclier + [[CC]] autour, ton anti-assassin.", "Z avant leur saut : garde-le pour leur arrivée."],
          kw: ["Z : bouclier anti-saut", "Quand ils collent"]
        },
        E: {
          deb: ["Une zone qui ralentit et marque les ennemis. Lance ensuite A ou Z pour faire exploser la marque.", "Ne pas suivre la zone : enchaîne avec un autre sort."],
          adv: ["«Ténèbres imminentes» : [[slow]] + Désespoir, consommée par les sorts.", "E seul : consomme la marque avec A."],
          kw: ["E : zone qui ralentit", "Puis un sort"]
        },
        R: {
          deb: ["Une flèche qui marque un champion. Relance pour foncer sur lui. S'il meurt vite, tu peux la relancer.", "Foncer seule dans leur équipe : vise un ennemi blessé et isolé."],
          adv: ["«Déferlement d'Ombre» : marque, ruée, remise à zéro sur kill. Enchaîne les cibles.", "Relance au milieu de cinq : attends un kill sûr."],
          kw: ["R : marque puis fonce", "Se relance sur kill"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour ralentir, <kbd>A</kbd> pour toucher, <kbd>Z</kbd> si l'ennemi saute sur toi. Pour tuer : <kbd>R</kbd> deux fois, puis tes sorts.",
        adv: "E → A (marque consommée) ; R → R2 → Z (peur) → A. Garde la charge contre les sauts."
      },
      combos: [
        { n: 'Combo', k: 'E A', deb: "Zone puis vague.", adv: "E → A, Désespoir consommé." },
        { n: 'Kill', k: 'R R Z A', deb: "Marque, ruée, onde, vague.", adv: "R → R2 → Z → A." },
        { n: 'Défense', k: 'Z', deb: "Onde quand il saute.", adv: "Z avec charge sur sa ruée." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Vague d'ombre sur l'ennemi quand il farme."],
          ["Niveaux 4 à 6", "Garde l'onde pour quand il saute."],
          ["Niveau 6", "Marque et fonce sur un ennemi blessé."],
          ["Après 14:00", "Fais fuir leurs plongeurs en combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, charge gardée."],
          ["6 à 14", "[[Roam]] avec R sur les lignes voisines."],
          ["14 à 25", "Anti-[[dive]] en [[teamfight]]."],
          ["25+", "R en chaîne sur les cibles basses."]
        ]
      },
      waves: [
        ["Pour pousser", "Zone puis vague sur les sbires."],
        ["Contre un assassin", "Reste près de ta tour, onde prête."],
        ["Avant un roam", "Vide la vague, puis va avec l'ultime."]
      ],
      spikes: {
        strong: "Niveau 6 et contre les sauteurs.",
        weak: "Contre les mages de longue portée.",
        list: [["Niveau 6", "Ruée d'ultime"], ["Premier objet", "Burst", 6655], ["Deux objets", "Assassinat", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Xerath", "Il te harcèle de très loin. Farme à ta tour et attends ton ultime."],
          ["Ziggs", "Il pousse et harcèle de loin. Vide la vague et va aider ailleurs."],
          ["Anivia", "Son mur te bloque. Ne fonce pas quand son œuf est prêt."],
          ["Syndra", "Elle te contrôle de loin. Avance quand sa sphère est utilisée."],
          ["Lux", "Sa racine te fixe. Esquive de côté puis riposte."]
        ],
        easy: [
          ["Yasuo", "Il fonce sans arrêt : chaque ruée lui coûte ta marque."],
          ["Yone", "Il saute : onde avec passif à son arrivée."],
          ["Katarina", "Elle saute partout : la peur coupe son ultime."],
          ["Akali", "Elle bondit : onde au moment où elle arrive."],
          ["Kassadin", "Il saute : peur sur son retour."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son arène : enchaîne tes ultimes dedans."],
        ["Amumu", "Il immobilise le groupe : zone et peur."],
        ["Vi", "Elle verrouille une cible : marque et fonce."],
        ["Nocturne", "Il plonge avec toi après le noir."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden : combo plus fort."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre pour finir."],
        ["Pour les dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide selon la menace."]
      ],
      teamfight: "Attends que leurs plongeurs sautent : onde avec le passif pour les faire fuir. Puis marque un carry blessé et fonce, relance si le kill tombe.",
      mistakes: {
        deb: [
          ["Passif gaspillé sur les sbires", "Plus de peur contre le saut : garde-le pour l'ennemi."],
          ["Ultime au milieu de cinq", "Tu meurs aussitôt : vise un ennemi isolé."],
          ["Vague lancée de près", "Elle est lente au départ : lance-la de plus loin."]
        ],
        adv: [
          ["Z avant leur ruée", "Plus de riposte : attends qu'ils arrivent sur toi."],
          ["E sans suivi", "Marque perdue : consomme-la avec A."],
          ["R2 sans kill sûr", "Pas de remise à zéro : attends que la cible soit basse."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde le passif chargé et l'onde pour leur arrivée."],
          ["Ils vont te harceler de loin.", "Farme près de ta tour et attends ton ultime."]
        ],
        adv: [
          ["Ils ont du [[poke]] longue portée.", "Évite la ligne : [[roam]] avec R pour compenser."],
          ["Ils ont beaucoup de ruées.", "Chaque saut te marque : garde Z pour punir."]
        ]
      },
      compact: {
        deb: {
          early: ["Vague de loin", "Garde la peur", "Farm près de la tour"],
          mid: ["Fonce sur le blessé", "Aide les autres lignes"],
          late: ["Peur sur les plongeurs", "Ultime en chaîne"],
          keys: ["Passif : fait fuir", "Z : bouclier anti-saut", "R : marque puis fonce"]
        },
        adv: {
          early: ["Poke au A", "Charge pour les ruées", "E puis A"],
          mid: ["Roam au R", "Luden en premier"],
          late: ["Anti-dive de groupe", "R en chaîne"],
          keys: ["Punit les sauts", "R2 sur kill sûr", "Z à leur arrivée"]
        }
      }
    }
  }
};
