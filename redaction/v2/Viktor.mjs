export default {
  id: 'Viktor',
  roles: {
    mid: {
      identity: {
        deb: "Viktor est un <b>inventeur</b> qui améliore ses sorts en tuant. Il vole un peu de vie avec un bouclier <kbd>A</kbd>, pose un champ qui ralentit puis <b>étourdit</b> <kbd>Z</kbd>, tire un <b>rayon en ligne</b> qui vide les vagues <kbd>E</kbd>, et crée une <b>tempête</b> qui suit les ennemis <kbd>R</kbd>.",
        adv: "Mage de contrôle de zone : «Glorieuse évolution» : fragments par kill, chaque palier améliore un sort. «Rayon Hextech» : [[waveclear]] et [[poke]] en ligne, cœur du kit. «Champ gravitationnel» : zone de [[stun]], anti-[[dive]]. Sa [[win condition]] : améliorer E tôt, puis tenir la zone en [[teamfight]] avec la tempête."
      },
      spells: {
        P: {
          deb: ["Chaque sbire ou champion tué te donne des fragments. À 100, tu améliores un sort pour toujours.", "Rater des sbires : farme bien pour améliorer tes sorts vite."],
          adv: ["«Glorieuse évolution» : fragments par kill, amélioration au choix. E d'abord.", "Amélioration au hasard : prends le rayon en premier."],
          kw: ["Tue pour améliorer", "Rayon en premier"]
        },
        A: {
          deb: ["Tu frappes un ennemi, tu gagnes un bouclier, et ta prochaine attaque fait plus mal.", "Ne pas suivre d'une attaque : frappe tout de suite après."],
          adv: ["«Siphonnage» : dégâts, bouclier, AA renforcée. Échange court.", "A sans AA : enchaîne l'attaque renforcée."],
          kw: ["A : bouclier et attaque", "Puis frappe"]
        },
        Z: {
          deb: ["Un champ au sol : les ennemis dedans sont ralentis, puis étourdis s'ils restent.", "Le lancer sur un ennemi libre : pose-le entre toi et celui qui fonce."],
          adv: ["«Champ gravitationnel» : [[slow]] puis [[stun]], zone anti-assassin.", "Z offensif en ligne : garde-le contre le saut."],
          kw: ["Z : champ qui étourdit", "Entre toi et eux"]
        },
        E: {
          deb: ["Clique et glisse : le rayon part du premier point dans la direction choisie. Il touche tout sur sa ligne.", "Le tirer droit vers toi : lance-le de côté pour toucher plus."],
          adv: ["«Rayon Hextech» : clic-glisser, [[waveclear]] et [[poke]].", "Mauvais angle : trace le long de la vague."],
          kw: ["E : rayon en ligne", "Clique et glisse"]
        },
        R: {
          deb: ["Une tempête qui fait des dégâts dans le temps. Tu peux la déplacer vers un ennemi.", "La lâcher sans la guider : relance pour la déplacer sur eux."],
          adv: ["«Tempête arcanique» : zone mobile, interrompt les canalisations.", "R sans contrôle : pose-la sur un ennemi étourdi."],
          kw: ["R : tempête mobile", "Guide-la sur eux"]
        }
      },
      links: {
        deb: "<kbd>Z</kbd> sous l'ennemi, <kbd>E</kbd> sur lui, <kbd>A</kbd> puis attaque. Pour tuer : <kbd>R</kbd> sur lui et déplace-la.",
        adv: "Z → E → A → AA → R guidée. [[Poke]] au E."
      },
      combos: [
        { n: 'Poke', k: 'E', deb: "Rayon de côté.", adv: "E en angle." },
        { n: 'Combo', k: 'Z E A R', deb: "Champ, rayon, vol, tempête.", adv: "Z → E → A → R." },
        { n: 'Défense', k: 'Z', deb: "Champ sur l'assassin.", adv: "Z à ses pieds." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Farme avec le rayon, harcèle de côté."],
          ["Niveaux 4 à 6", "Améliore le rayon, garde le champ."],
          ["Niveau 6", "Champ puis tempête sur l'ennemi."],
          ["Après 14:00", "Tempête sur leur groupe en combat."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] pour l'amélioration E."],
          ["6 à 14", "[[Poke]] et [[waveclear]]."],
          ["14 à 25", "Zone en [[teamfight]]."],
          ["25+", "Toutes améliorations, R sur groupe."]
        ]
      },
      waves: [
        ["Pour pousser", "Rayon le long de la vague."],
        ["Contre un assassin", "Garde le champ, farme au rayon."],
        ["Avant un dragon", "Vide la vague au rayon."]
      ],
      spikes: {
        strong: "Rayon amélioré et deux objets.",
        weak: "Niveaux 1 à 5.",
        list: [["Rayon amélioré", "Vague vidée"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Fizz", "Il esquive ton champ. Pose-le après son saut."],
          ["Kassadin", "Il te rattrape tard. Pousse et finis vite."],
          ["Yasuo", "Son mur bloque ton rayon. Attends sa recharge."],
          ["Zed", "Il te tue tôt. Champ quand il revient."],
          ["Xerath", "Il harcèle plus loin. Farme au rayon."]
        ],
        easy: [
          ["Malzahar", "Il est lent : harcèle au rayon."],
          ["Lux", "Elle est fragile : rayon sur elle."],
          ["Anivia", "Elle est lente : rayon dans son mur."],
          ["Veigar", "Il farme : harcèle-le."],
          ["Lissandra", "Elle a moins de portée : rayon."]
        ]
      },
      synergy: [
        ["Amumu", "Il groupe : tempête."],
        ["JarvanIV", "Son arène : tempête dedans."],
        ["Sejuani", "Elle gèle : champ et rayon."],
        ["Leona", "Elle immobilise : combo."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour les dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide."]
      ],
      teamfight: "Reste derrière. Champ devant toi contre les plongeurs, rayon sur le groupe, tempête au milieu et guide-la sur leur carry.",
      mistakes: {
        deb: [
          ["Rayon tiré droit", "Il touche peu : trace-le de côté le long d'eux."],
          ["Champ gaspillé en ligne", "Plus de défense : garde-le contre l'assassin."],
          ["Tempête laissée seule", "Elle rate : relance pour la guider."]
        ],
        adv: [
          ["Amélioration Z en premier", "Farm lent : prends E d'abord."],
          ["R sans contrôle", "Ils sortent : pose-la sur un étourdi."],
          ["A sans attaque", "Dégâts perdus : enchaîne l'AA renforcée."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Pose le champ à tes pieds quand ils arrivent."],
          ["Ils vont te harceler.", "Farme au rayon de loin, sans avancer."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Ils plongent sur toi : pose le champ à tes pieds et garde le Sablier."],
          ["Ils ont de la résistance magique.", "Tes dégâts baissent : achète le Bâton du vide."]
        ]
      },
      compact: {
        deb: {
          early: ["Farme au rayon", "Garde le champ", "Améliore le rayon"],
          mid: ["Champ puis tempête", "Vide les vagues"],
          late: ["Champ contre les plongeurs", "Tempête sur le groupe"],
          keys: ["E : rayon en ligne", "Z : champ qui étourdit", "R : tempête mobile"]
        },
        adv: {
          early: ["Farm pour E", "Z défensif", "A puis AA"],
          mid: ["Poke au E", "Luden en premier"],
          late: ["Zone en teamfight", "R sur groupe"],
          keys: ["Amélioration E", "R guidée", "Rayon en clic-glisser"]
        }
      }
    }
  }
};
