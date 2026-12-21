export default {
  id: 'Mordekaiser',
  roles: {
    top: {
      identity: {
        deb: "Mordekaiser est un <b>combattant magique</b> lent mais très solide. Après trois coups, il s'entoure d'une <b>aura</b> qui fait des dégâts autour de lui. Son ultime <kbd>R</kbd> emmène un ennemi dans une <b>autre dimension</b> pour un duel à deux : personne ne peut venir l'aider.",
        adv: "[[Bruiser]] AP de colosse : pas de saut, mais «Vortex de ténèbres» (aura après 3 coups), «Indestructible» (bouclier puis soin) et «Emprise funeste» (attraction). «Royaume des morts» isole un carry en 1v1 et vole ses stats. Sa [[win condition]] : [[split push]] et R sur le carry adverse pour retirer une menace du [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Après trois coups (attaques ou sorts) sur un champion, tu fais des dégâts autour de toi et tu cours plus vite. Reste au contact pour la garder.", "Reculer après deux coups : l'aura ne s'allume pas."],
          adv: ["«Vortex de ténèbres» : aura de dégâts + [[MS]] après 3 coups, maintenue au contact. Ta source de dégâts dans les échanges longs.", "[[Trade]] trop court : l'aura ne sert à rien."],
          kw: ["Trois coups : aura", "Reste au contact"]
        },
        A: {
          deb: ["Tu frappes le sol devant toi. Elle fait beaucoup plus mal si elle touche <b>un seul</b> ennemi. Vise le champion quand il est seul hors de ses sbires.", "La lancer dans la vague sur le champion : les sbires réduisent les dégâts."],
          adv: ["«Oblitération» : bonus contre une cible isolée. Ton [[poke]] principal : lance-la quand l'adversaire [[last hit]] hors de sa vague.", "A dans les sbires : dégâts divisés."],
          kw: ["A : frappe devant", "Cible seule : gros dégâts"]
        },
        Z: {
          deb: ["Les dégâts que tu fais et reçois remplissent un bouclier. Active-la pour le poser, puis réactive pour récupérer des PV.", "La garder pleine sans l'utiliser."],
          adv: ["«Indestructible» : [[shield]] issu des dégâts, réactivation pour se soigner. Bouclier au début du [[trade]], soin à la fin.", "Soin trop tôt : tu perds la moitié de sa valeur."],
          kw: ["Z : bouclier", "Réactive : soin"]
        },
        E: {
          deb: ["Tu tires les ennemis devant toi vers toi. C'est ton seul moyen de rattraper quelqu'un.", "La lancer de trop loin : elle rate."],
          adv: ["«Emprise funeste» : attraction en ligne, passif de pénétration magique. Lance-la avant A pour garder la cible dans la zone.", "E gâchée : plus rien pour rattraper."],
          kw: ["E : tire vers toi", "Puis A dessus"]
        },
        R: {
          deb: ["Tu emmènes un ennemi dans une autre dimension pour un duel à deux. Si tu le tues, tu gardes une partie de sa force. Vise leur joueur le plus dangereux.", "L'utiliser sur un tank : tu perds le combat pendant ce temps."],
          adv: ["«Royaume des morts» : 1v1 isolé, vol de stats, conservé au kill. Retire le carry ou [[assassin]] du [[teamfight]]. Combo avec Embrasement.", "R sur un tank alors que leur carry est libre."],
          kw: ["R : duel à deux", "Vise leur carry"]
        }
      },
      links: {
        deb: "<kbd>E</kbd> pour tirer l'ennemi, puis <kbd>A</kbd> sur lui seul. <kbd>Z</kbd> pour le bouclier pendant l'échange. Ton <kbd>R</kbd> l'emmène en duel.",
        adv: "E → A → autos (3 coups : aura) → Z. R + Embrasement sur le carry, E → A dans la dimension."
      },
      combos: [
        { n: 'Échange', k: 'E A AA', deb: "Attire, frappe, attaque.", adv: "E → A → auto." },
        { n: 'Tenir', k: 'Z AA Z', deb: "Bouclier, attaque, soin.", adv: "Z → autos → réactivation." },
        { n: 'Duel', k: 'R E A', deb: "Ultime, attire, frappe.", adv: "R → E → A → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Frappe-le avec A quand il est seul devant ses sbires."],
          ["Niveaux 4 à 6", "Attire avec E et reste au contact pour l'aura."],
          ["Niveau 6", "Ultime + Embrasement pour un duel à deux."],
          ["Après 14:00", "Pousse sur le côté, ultime sur leur carry en combat."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A isolé, [[trade]] long."],
          ["6 à 14", "R + Embrasement : kill en solo."],
          ["14 à 25", "[[Split push]] et Téléportation."],
          ["25+", "R sur leur carry en [[teamfight]]."]
        ]
      },
      waves: [
        ["Pour harceler", "A quand il va chercher un sbire hors de la vague."],
        ["Contre un adversaire à distance", "Laisse la vague près de ta tour pour qu'il s'approche."],
        ["Après un kill", "Pousse et prends des plaques."]
      ],
      spikes: {
        strong: "Niveau 6, puis à deux objets.",
        weak: "Avant le niveau 6 contre les champions à distance.",
        list: [["Niveau 6", "Duel à deux"], ["Premier objet", "Brûlure magique", 6653], ["Deux objets", "Vitesse et PV", 4633], ["Trois objets", "Ralentissement", 3116]]
      },
      matchups: {
        hard: [
          ["Vayne", "Elle te tient à distance et ses dégâts fixes ignorent ta solidité. Joue sous ta tour et attends ton jungler."],
          ["Gwen", "Sa brume bloque ton ultime de l'extérieur et ses dégâts magiques fondent ton bouclier. Ne lance pas l'ultime dans sa brume."],
          ["Fiora", "Sa parade bloque ton attraction. Lance l'attraction quand sa parade est utilisée."],
          ["Olaf", "Son ultime l'immunise contre ton attraction. Garde-toi pour après son ultime."],
          ["Quinn", "Elle te harcèle de loin et fuit. Pousse et attends le niveau 6."]
        ],
        easy: [
          ["Garen", "Il doit venir au contact : aura et bouclier gagnent."],
          ["Darius", "Il fait des dégâts physiques : Coques en acier et bouclier."],
          ["Malphite", "Il a peu de dégâts tôt : écrase-le."],
          ["Nasus", "Il est faible au début : frappe-le seul."],
          ["Sion", "Il est lent : attraction et duel."]
        ]
      },
      synergy: [
        ["Orianna", "Elle attache sa boule sur toi : tu entres avec un bouclier et de la vitesse."],
        ["Lulu", "Son ultime te garde vivant dans la mêlée."],
        ["Amumu", "Il fige les ennemis : ton attraction et ta frappe touchent à coup sûr."],
        ["Yuumi", "Elle te soigne pendant tes duels."]
      ],
      builds: [
        ["Pour les duels", [6653], "Tourment de Liandry : brûlure sur les cibles qui restent au contact."],
        ["Pour rattraper", [4633, 3116], "Créateur de failles et Rylai : vitesse et ralentissement."],
        ["Contre des dégâts physiques", [3047], "Coques en acier."],
        ["Contre de l'immobilisation", [3111], "Sandales de Mercure."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."]
      ],
      teamfight: "Avance vers leur carry. Ultime sur lui (ou sur leur assassin) pour l'isoler, avec Embrasement. Sinon, reste au milieu : attraction sur plusieurs ennemis, frappe, et garde ton bouclier pour quand ils te tapent.",
      mistakes: {
        deb: [
          ["Ultime sur un tank", "Pendant ce temps leur carry joue librement : vise le plus dangereux."],
          ["Frapper dans les sbires", "Ta frappe fait plus mal sur un champion seul."],
          ["Reculer après deux coups", "L'aura s'allume au troisième : reste au contact."]
        ],
        adv: [
          ["Soin Z trop tôt", "Laisse le bouclier encaisser, puis soigne-toi."],
          ["E lancée de loin", "Approche d'abord, puis attraction."],
          ["Oublier le [[split push]]", "Ton R gagne les 1v1 sur le côté."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler de loin.", "Laisse la vague près de ta tour et attends le niveau 6."],
          ["Ils vont te ralentir et fuir.", "Créateur de failles et Rylai pour les rattraper."]
        ],
        adv: [
          ["Ils ont des dégâts fixes ou en pourcentage.", "Ne prolonge pas l'échange : R + Embrasement pour finir."],
          ["Ils ont du [[kite]].", "Flash → E → A."]
        ]
      },
      compact: {
        deb: {
          early: ["Frappe-le quand il est seul", "Attire puis frappe", "Reste au contact"],
          mid: ["Ultime + Embrasement", "Pousse sur le côté"],
          late: ["Ultime sur leur carry", "Bouclier quand ils tapent"],
          keys: ["A : cible seule", "E : tire vers toi", "R : duel à deux"]
        },
        adv: {
          early: ["A isolé en poke", "Trade long avec aura", "Liandry en premier"],
          mid: ["R plus Ignite", "Split push et TP"],
          late: ["R sur le carry", "E puis A en combat"],
          keys: ["Z : bouclier puis soin", "Pas de R sur tank", "Zhonya contre assassins"]
        }
      }
    }
  }
};
