export default {
  id: 'Zoe',
  roles: {
    mid: {
      identity: {
        deb: "Zoé est une <b>enfant cosmique</b> qui fait de très gros dégâts de loin. Son étoile <kbd>A</kbd> fait plus mal si elle <b>vole longtemps</b>. Elle ramasse les <b>sorts d'invocateur</b> utilisés par les ennemis <kbd>Z</kbd>, lance une <b>bulle qui endort</b> <kbd>E</kbd>, et se téléporte un court instant avec son ultime <kbd>R</kbd>.",
        adv: "Mage de [[burst]] à longue portée : «Astro-pong !» : dégâts selon la distance, redirigeable. «Bulle soporifique» : sommeil, dégâts doublés au réveil. «Bond dimensionnel» : téléport aller-retour pour allonger A. Sa [[win condition]] : E → R → A pour un one-shot."
      },
      spells: {
        P: {
          deb: ["Après chaque sort, ta prochaine attaque fait plus mal.", "Oublier l'attaque : frappe après tes sorts."],
          adv: ["«Plus d'étincelles !» : AA magique après sort.", "Combo sans AA : tisse."],
          kw: ["Attaque après sort", "Frappe entre"]
        },
        A: {
          deb: ["Lance l'étoile, puis relance pour la rediriger. Plus elle vole loin, plus elle fait mal.", "La rediriger trop près : éloigne-toi d'abord."],
          adv: ["«Astro-pong !» : dégâts par distance, redirection.", "A courte : allonge avec R."],
          kw: ["A : étoile qui vole loin", "Relance pour rediriger"]
        },
        Z: {
          deb: ["Ramasse les éclats des sorts que les ennemis ont utilisés : tu peux t'en servir une fois.", "Les ignorer : ramasse-les, ce sont des sorts gratuits."],
          adv: ["«Voleuse de sorts» : sorts et objets ramassés.", "Éclats ignorés : prends-les."],
          kw: ["Z : ramasse leurs sorts", "Sorts gratuits"]
        },
        E: {
          deb: ["Une bulle qui endort l'ennemi. Le premier coup qui le réveille fait deux fois plus de dégâts.", "Le réveiller avec une attaque faible : utilise l'étoile."],
          adv: ["«Bulle soporifique» : sommeil, dégâts doublés, passe par-dessus les murs.", "Réveil faible : A longue."],
          kw: ["E : bulle qui endort", "Réveil à l'étoile"]
        },
        R: {
          deb: ["Tu te téléportes un instant puis tu reviens. Lance l'étoile pendant ce temps pour qu'elle vole plus loin.", "L'utiliser pour fuir : tu reviens à ta place."],
          adv: ["«Bond dimensionnel» : aller-retour 1 s, allonge A.", "R en fuite : tu reviens."],
          kw: ["R : bond aller-retour", "Allonge l'étoile"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour endormir, <kbd>A</kbd>, <kbd>R</kbd> pour sauter, relance <kbd>A</kbd> sur lui : gros dégâts.",
        adv: "E → A → R → A2 (dégâts doublés)."
      },
      combos: [
        { n: 'Burst', k: 'E A R A', deb: "Bulle, étoile, bond, étoile.", adv: "E → A → R → A2." },
        { n: 'Poke', k: 'A A', deb: "Étoile redirigée.", adv: "A → A2 longue." },
        { n: 'Contrôle', k: 'E', deb: "Bulle sur l'assassin.", adv: "E par-dessus un mur." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Étoile longue sur l'ennemi."],
          ["Niveaux 4 à 6", "Bulle puis étoile."],
          ["Niveau 6", "Combo complet."],
          ["Après 14:00", "Endors leur carry."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A longue."],
          ["6 à 14", "[[Roam]] et combo."],
          ["14 à 25", "E sur le carry."],
          ["25+", "[[Pick]] au combo."]
        ]
      },
      waves: [
        ["Pour pousser", "Étoile sur la vague."],
        ["Contre un assassin", "Bulle prête."],
        ["Avant un roam", "Vide la vague."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet.",
        weak: "Contre les assassins.",
        list: [["Niveau 6", "Bond"], ["Premier objet", "Burst", 6655], ["Deux objets", "Dégâts", 4645], ["Trois objets", "Gros dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["Fizz", "Il esquive ta bulle. Attends son saut."],
          ["Yasuo", "Son mur bloque. Attends sa recharge."],
          ["Kassadin", "Il te rattrape. Finis vite."],
          ["Zed", "Il te tue. Bulle sur son retour."],
          ["Katarina", "Elle te saute dessus. Bulle à son arrivée."]
        ],
        easy: [
          ["Malzahar", "Il est lent : étoile."],
          ["Veigar", "Il est lent : étoile."],
          ["Annie", "Courte portée : étoile."],
          ["Lissandra", "Elle doit avancer : étoile."],
          ["Viktor", "Il est lent : bulle."]
        ]
      },
      synergy: [
        ["Amumu", "Il immobilise : étoile."],
        ["Leona", "Elle immobilise."],
        ["Sejuani", "Elle gèle."],
        ["JarvanIV", "Son arène."]
      ],
      builds: [
        ["Pour le burst", [6655], "Écho de Luden."],
        ["Contre des cibles fragiles", [4645], "Flamme-ombre."],
        ["Pour les dégâts", [3089], "Coiffe de Rabadon."],
        ["Contre des assassins", [3157, 3135], "Sablier ou Bâton du vide."]
      ],
      teamfight: "Reste loin. Endors leur carry ou leur plongeur, puis étoile longue pour le réveiller.",
      mistakes: {
        deb: [
          ["Étoile courte", "Peu de dégâts : fais-la voler loin."],
          ["Bond pour fuir", "Tu reviens : ce n'est pas une fuite."],
          ["Réveil faible", "Dégâts perdus : réveille à l'étoile."]
        ],
        adv: [
          ["Éclats ignorés", "Sorts perdus : ramasse."],
          ["E en ligne droite", "Esquivée : passe par un mur."],
          ["Position avancée", "Tu meurs : reste loin."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont sauter sur toi.", "Garde la bulle et lance-la sur leur arrivée."],
          ["Ils vont se cacher derrière les sbires.", "Redirige l'étoile pour passer au-dessus d'eux."]
        ],
        adv: [
          ["Ils ont du [[dive]].", "Ils plongent sur toi : Sablier et bulle à leur arrivée."],
          ["Ils ont un mur de vent.", "Il bloque ton étoile : attends sa recharge."]
        ]
      },
      compact: {
        deb: {
          early: ["Étoile longue", "Bulle prête", "Ramasse leurs sorts"],
          mid: ["Combo complet", "Aide les autres lignes"],
          late: ["Reste loin", "Endors leur carry"],
          keys: ["A : étoile qui vole loin", "E : bulle qui endort", "R : bond aller-retour"]
        },
        adv: {
          early: ["Poke A longue", "E défensive", "AA après sort"],
          mid: ["Roam et combo", "Luden en premier"],
          late: ["E sur le carry", "Pick au combo"],
          keys: ["Dégâts par distance", "Réveil doublé", "R allonge A"]
        }
      }
    }
  }
};
