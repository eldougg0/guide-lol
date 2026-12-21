export default {
  id: 'Blitzcrank',
  roles: {
    support: {
      identity: {
        deb: "Blitzcrank est un robot à vapeur avec un grand bras : son grappin <kbd>A</kbd> <b>attire</b> un ennemi vers toi. Si tu attrapes le bon ennemi, ton équipe le tue souvent tout de suite. Ensuite, ton poing <kbd>E</kbd> le projette en l'air.",
        adv: "Support de [[pick]] : «Grappin propulsé» est le [[skillshot]] d'[[engage]] le plus menaçant du jeu, «Poing d'acier» ajoute un [[knock-up]], et «Champ de stase» réduit au silence et casse les boucliers. Sa [[win condition]] : la menace du grappin force l'ennemi à rester derrière ses sbires, puis un seul grappin réussi gagne le 2v2 ou le combat."
      },
      spells: {
        P: {
          deb: ["Quand tu as peu de vie, un bouclier apparaît tout seul. Plus tu as de mana, plus il est gros.", "Vider ta mana : ton bouclier sera minuscule."],
          adv: ["«Barrière de mana» : bouclier automatique à bas PV selon la mana. Garde de la mana avant un [[all-in]] : il te fait survivre au [[focus]].", "Spammer A et Z : bouclier faible au moment où il compte."],
          kw: ["Bouclier à bas PV", "Garde de la mana"]
        },
        A: {
          deb: ["Tu lances ta main : le premier ennemi touché est <b>attiré</b> vers toi. Vise un ennemi qui sort de derrière ses sbires.", "Le lancer à travers les sbires : il s'arrête sur un sbire."],
          adv: ["«Grappin propulsé» : [[skillshot]] qui attire la première cible. Lance-le depuis un buisson ou le [[brouillard de guerre]], au moment où l'ADC ennemi fait un [[last hit]] ou se décale.", "Le lancer sur une cible avec un dash prêt : elle esquive par réflexe. Attends l'utilisation de sa mobilité."],
          kw: ["Grappin sur l'ennemi exposé", "Depuis un buisson"]
        },
        Z: {
          deb: ["Tu cours et tu tapes beaucoup plus vite pendant quelques secondes, puis tu ralentis un moment.", "L'utiliser pour fuir de loin : tu ralentis à la fin et l'ennemi te rattrape."],
          adv: ["«Surcharge» : [[MS]] et AS, puis [[slow]] sur toi. Utilise-le pour arriver à portée de grappin depuis un angle surprise.", "Z puis A raté : tu finis ralenti au milieu d'eux."],
          kw: ["Z pour approcher", "Ralenti à la fin"]
        },
        E: {
          deb: ["Ta prochaine attaque fait double dégâts et <b>projette l'ennemi en l'air</b>. Après un grappin, enchaîne tout de suite <kbd>E</kbd>.", "Oublier de l'enchaîner : l'ennemi attiré repart."],
          adv: ["«Poing d'acier» : auto renforcée avec [[knock-up]]. A → E garde la cible attirée immobilisée pendant que ton équipe arrive.", "Le lancer avant le grappin : il part sur le support ennemi au contact."],
          kw: ["A puis E tout de suite", "Garde la cible en l'air"]
        },
        R: {
          deb: ["Tu lances une onde électrique qui <b>casse les boucliers</b> et réduit au silence les ennemis autour (ils ne peuvent plus lancer de sorts).", "La lancer contre un ennemi sans bouclier ni sort important : garde-la pour un vrai combat."],
          adv: ["«Champ de stase» : dégâts, silence et destruction des boucliers. Lance-le juste après le grappin : la cible ne peut plus lancer son sort de fuite, et le bouclier de son support disparaît (le Flash reste possible).", "R à l'engage sans grappin : le silence est court, ton [[CC]] principal reste le grappin."],
          kw: ["R casse les boucliers", "Silence après grappin"]
        }
      },
      links: {
        deb: "Ton combo : grappin <kbd>A</kbd> pour attirer, poing <kbd>E</kbd> pour projeter, puis ultime <kbd>R</kbd> pour que l'ennemi ne puisse plus lancer de sorts. Ton équipe tape pendant ce temps.",
        adv: "A attire, E prolonge le [[CC]], R casse le bouclier et coupe les sorts de fuite (pas Flash). La menace du A suffit souvent à gagner la [[prio]] : l'ennemi ne peut plus [[last hit]] librement."
      },
      combos: [
        { n: 'Grappin complet', k: 'A E R', deb: "Grappin <kbd>A</kbd>, poing <kbd>E</kbd>, puis ultime <kbd>R</kbd>.", adv: "A, E à l'arrivée ([[knock-up]]), R pour le silence et le bouclier." },
        { n: 'Approche rapide', k: 'Z A E', deb: "Accélère <kbd>Z</kbd> pour approcher, grappin <kbd>A</kbd>, poing <kbd>E</kbd>.", adv: "Z depuis le [[brouillard de guerre]], A à portée maximale, E." },
        { n: 'Flash grappin', k: 'FL A', deb: "Saut éclair puis tout de suite grappin.", adv: "Flash pour changer l'angle de A au-dessus des sbires." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Reste derrière tes sbires et dans les buissons. Grappin sur l'ennemi qui sort."],
          ["Niveaux 4 à 6", "Chaque grappin réussi avec ton tireur à côté = un ennemi en moins."],
          ["Niveau 6", "Ton ultime casse les boucliers : utilise-le après un grappin."],
          ["Après 14:00", "Cache-toi dans les buissons autour des objectifs et attrape un ennemi seul."]
        ],
        adv: [
          ["0 à 3", "Contrôle les buissons, menace de A pour zoner l'ADC adverse."],
          ["3 à 6", "Grappin quand le support adverse a utilisé son outil défensif."],
          ["6 à 14", "[[Roam]] mid : A depuis le [[brouillard de guerre]]."],
          ["14+", "[[Pick]] avant les objectifs, A sur le carry exposé."]
        ]
      },
      waves: [
        ["Pour la menace", "Reste dans le buisson de la ligne : l'ennemi ne sait pas d'où vient le grappin."],
        ["Avant un [[all-in]]", "Laisse la vague près de ta tour : un grappin y est mortel."],
        ["Avant un [[roam]]", "Laisse ton ADC sur une vague sûre."]
      ],
      spikes: {
        strong: "Dès le niveau 2 : un grappin avec ton ADC à côté gagne la ligne.",
        weak: "Contre les supports qui bloquent les [[skillshot]] (Morgana, Braum).",
        list: [["Niveau 2", "A + E"], ["Niveau 6", "R : casse les boucliers"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109]]
      },
      matchups: {
        hard: [
          ["Morgana", "Son bouclier noir rend la cible insensible à ton grappin. Attends qu'elle l'ait posé, puis vise l'autre."],
          ["Braum", "Son bouclier arrête ton grappin. Vise le côté opposé ou attends qu'il l'utilise."],
          ["Janna", "Sa tornade et son ultime repoussent ta cible juste après le grappin. Garde R pour la réduire au silence avant qu'elle ne lance son ultime."],
          ["Lux", "Elle te [[poke]] et bloque avec son bouclier. Grappin quand son immobilisation est en recharge."],
          ["Thresh", "Son crochet et sa lanterne sauvent son ADC. Vise l'ADC quand la lanterne est en recharge."]
        ],
        easy: [
          ["Sona", "Fragile, lente et sans fuite : un grappin, E, et ton ADC la tue avant son ultime."],
          ["Soraka", "Elle avance pour soigner et n'a pas de fuite : grappin au moment où elle lance son soin."],
          ["Yuumi", "Accrochée à l'ADC, elle est attirée avec lui : grappin sur l'ADC, R pour casser ses boucliers."],
          ["Senna", "Lente et fragile : elle sort de la vague pour ramasser ses âmes, c'est là qu'il faut lancer le grappin."],
          ["Nami", "Sa bulle arrive lentement : grappin, E tout de suite, la cible est en l'air avant la bulle."]
        ]
      },
      synergy: [
        ["Draven", "Ses haches font assez de dégâts pour tuer la cible attirée avant la fin de ton [[knock-up]]."],
        ["Samira", "Ton [[knock-up]] lui permet de lancer son ultime instantanément sur la cible en l'air."],
        ["Jhin", "La cible attirée tombe sur ses pièges, et son tir lent la touche pendant le [[knock-up]]."],
        ["Lucian", "Ses rafales courtes finissent la cible pendant ton [[CC]], sans qu'il ait besoin de rester longtemps."]
      ],
      builds: [
        ["Contre des plongeurs", [3190], "Médaillon de l'Iron Solari : bouclier de groupe quand ils plongent après ton grappin raté."],
        ["Pour protéger un carry", [3109], "Vœu du chevalier : tu prends une partie des dégâts à sa place pendant qu'il tue la cible attirée."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : si tu es immobilisé, ton grappin ne part pas."],
        ["Contre beaucoup de soins", [3075], "Cotte épineuse : la cible attirée te frappe et reçoit l'anti-soin."]
      ],
      teamfight: "Reste dans le [[brouillard de guerre]] au bord du combat. Grappin sur le carry exposé, E, R. Si ton équipe est loin, attends.",
      mistakes: {
        deb: [
          ["Grappin à travers les sbires", "Vise un ennemi sorti de derrière ses sbires."],
          ["Oublier <kbd>E</kbd>", "Enchaîne tout de suite après le grappin."],
          ["Grappin sans ton tireur", "Vérifie qu'il est prêt à taper."]
        ],
        adv: [
          ["A sur une cible avec dash", "Attends qu'elle l'utilise."],
          ["Z puis A raté", "Tu finis ralenti au milieu d'eux."],
          ["Attraper un tank", "Tu ramènes un engage ennemi dans ton équipe."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont se cacher derrière leurs sbires.", "Attends qu'ils en sortent pour finir un sbire."],
          ["Ils vont poser des balises dans tes buissons.", "Casse-les ou change de buisson."]
        ],
        adv: [
          ["Ils jouent avec un support qui bloque les [[skillshot]].", "Vise l'autre cible ou attends son outil."],
          ["Ils te punissent quand ton A est en recharge.", "Recule après un A raté."]
        ]
      },
      compact: {
        deb: {
          early: ["Grappin hors des sbires", "Cache-toi dans le buisson", "A puis E tout de suite"],
          mid: ["Ultime après grappin", "Attends ton tireur"],
          late: ["Grappin sur le carry", "Reste dans le noir"],
          keys: ["A, E, R", "Pas à travers sbires", "Recule si A raté"]
        },
        adv: {
          early: ["Menace de A", "Contrôle des buissons", "A après leur outil"],
          mid: ["Roam mid", "A depuis le brouillard"],
          late: ["Pick avant objectif", "R casse bouclier"],
          keys: ["Pas sur un tank", "Z pour l'angle", "Garde de la mana"]
        }
      }
    }
  }
};
