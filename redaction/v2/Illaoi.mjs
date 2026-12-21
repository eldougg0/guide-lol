export default {
  id: 'Illaoi',
  roles: {
    top: {
      identity: {
        deb: "Illaoi est une prêtresse qui fait sortir des <b>tentacules</b> des murs. Les tentacules frappent les ennemis proches et la <b>soignent</b>. Son <kbd>E</kbd> arrache l'<b>esprit</b> d'un ennemi : en tapant l'esprit, tu blesses aussi l'ennemi. Son ultime <kbd>R</kbd> fait sortir un tentacule par ennemi touché.",
        adv: "[[Bruiser]] de zone : «Prophétesse d'un dieu ancestral» fait apparaître des tentacules près des murs, qui la soignent quand ils touchent un champion. «Épreuve de l'esprit» transforme la cible en Réceptacle : les tentacules la visent et elle est ralentie si elle s'éloigne. «Acte de foi» crée un tentacule par champion et réduit la recharge de Z. Sa [[win condition]] : gagner les combats dans sa zone de tentacules, surtout à plusieurs ennemis grâce au R."
      },
      spells: {
        P: {
          deb: ["Des tentacules apparaissent régulièrement sur les <b>murs</b> près de toi. Ils frappent quand tu utilises tes sorts, et te soignent s'ils touchent un ennemi.", "Te battre loin des murs : tu n'as presque pas de tentacules."],
          adv: ["«Prophétesse d'un dieu ancestral» : tentacules sur les murs proches (recharge), qui frappent avec A, Z et les Réceptacles ; chaque champion touché soigne. Combats près des murs de la [[lane]].", "Engager au milieu d'une zone dégagée : pas de tentacule, pas de soin."],
          kw: ["Tentacules sur les murs", "Ils te soignent"]
        },
        A: {
          deb: ["Tu fais frapper un tentacule devant toi. Ce sort rend aussi tous tes tentacules plus forts en permanence.", "La lancer sur un ennemi qui recule : le tentacule frappe après un délai."],
          adv: ["«Coup de tentacule» : passif de dégâts des tentacules, active = frappe en ligne (avec délai). Utilise-la sur un ennemi ralenti par E ou pour [[farm]].", "A sur une cible libre à distance maximale : elle sort avant l'impact."],
          kw: ["A : tentacule frappe", "Rend tes tentacules forts"]
        },
        Z: {
          deb: ["Tu bondis sur l'ennemi et tu le frappes : tous tes tentacules proches le frappent aussi.", "L'utiliser quand aucun tentacule n'est près de toi : peu de dégâts."],
          adv: ["«Âpre leçon» : auto-saut renforcé (dégâts en % PV), et tous les tentacules à portée frappent la cible. Ton gros [[burst]] quand plusieurs tentacules sont prêts.", "Z sans tentacules : seul le coup d'Illaoi touche."],
          kw: ["Z : bondis, tentacules frappent", "Avec tentacules proches"]
        },
        E: {
          deb: ["Tu tires sur l'<b>esprit</b> d'un ennemi : il sort de son corps. Tape l'esprit : une partie des dégâts va à l'ennemi. Si l'ennemi s'éloigne trop, il est ralenti, et des tentacules apparaissent pour le frapper.", "L'esprit est bloqué par les sbires : vise une ligne libre."],
          adv: ["«Épreuve de l'esprit» : [[skillshot]] bloqué par les sbires ; l'esprit relaie une part des dégâts et, détruit ou abandonné, marque la cible en Réceptacle (tentacules supplémentaires, [[slow]]). C'est ton outil pour gagner un [[trade]] sans entrer au contact.", "E lancé à travers la vague : il s'arrête sur un sbire."],
          kw: ["E : arrache l'esprit", "Tape l'esprit : il souffre"]
        },
        R: {
          deb: ["Tu frappes le sol : <b>un tentacule apparaît pour chaque ennemi touché</b>. Plus il y a d'ennemis, plus tu es forte. Ton <kbd>Z</kbd> se recharge aussi plus vite.", "La lancer contre un seul ennemi au milieu de rien : utilise-la quand plusieurs ennemis sont autour."],
          adv: ["«Acte de foi» : dégâts de zone, un tentacule par champion, recharge de Z réduite pendant la durée. Dans un [[dive]] adverse à plusieurs, R transforme le 2v1 en victoire.", "R en [[1v1]] sans E : un seul tentacule."],
          kw: ["R : un tentacule par ennemi", "Plusieurs ennemis : forte"]
        }
      },
      links: {
        deb: "Arrache l'esprit <kbd>E</kbd>, tape-le pour faire souffrir l'ennemi. Quand l'ennemi est proche, <kbd>Z</kbd> : tous tes tentacules le frappent. <kbd>A</kbd> pour un tentacule de plus. Contre plusieurs ennemis, ultime <kbd>R</kbd>.",
        adv: "E (esprit) → autos et A sur l'esprit → Réceptacle → Z (tous les tentacules). En [[teamfight]] : R au centre, Z à chaque recharge réduite."
      },
      combos: [
        { n: 'Esprit', k: 'E A Z', deb: "<kbd>E</kbd> sur l'ennemi, <kbd>A</kbd> sur l'esprit, puis <kbd>Z</kbd>.", adv: "E, A sur l'esprit, Z sur l'esprit (dégâts relayés)." },
        { n: 'Combat à plusieurs', k: 'R Z Z', deb: "Ultime au milieu, puis <kbd>Z</kbd> sans arrêt.", adv: "R (tentacules), Z à chaque recharge." },
        { n: 'Défense', k: 'E R', deb: "Ils plongent sur toi : <kbd>E</kbd>, puis ultime.", adv: "E sur le plongeur, R sur le groupe sous la tour." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec <kbd>A</kbd>. Esprit <kbd>E</kbd> quand l'ennemi n'a pas de sbire devant lui."],
          ["Niveaux 4 à 6", "Combats près des murs : tes tentacules sont là."],
          ["Niveau 6", "Ton ultime te fait gagner les combats à 2 contre 1."],
          ["Après 14:00", "Pousse une ligne seule : ils doivent venir à plusieurs, et tu gagnes avec ton ultime."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] au A, [[trade]] E sur ligne libre."],
          ["6 à 14", "R contre les [[dives|dive]], [[split push]]."],
          ["14 à 25", "[[Split push]] près des murs."],
          ["25+", "R sur le groupe en [[teamfight]] serré."]
        ]
      },
      waves: [
        ["Pour farmer", "<kbd>A</kbd> sur la rangée de sbires."],
        ["Pour lancer <kbd>E</kbd>", "Laisse la vague mourir pour une ligne libre."],
        ["Pour [[split push]]", "Pousse près des murs : tes tentacules t'y attendent."]
      ],
      spikes: {
        strong: "Niveau 6 et en combat à plusieurs dans sa zone.",
        weak: "Contre les tops à distance et quand l'esprit est raté.",
        list: [["Niveau 6", "R : tentacules"], ["Premier objet", "Soins en combat", 6610], ["Deux objets", "Perce l'armure", 3071], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Fiora", "Sa parade renvoie tes tentacules et elle te frappe aux points faibles. Lance E quand sa parade est en recharge, et reste près des murs."],
          ["Gwen", "Son brouillard bloque ton E et tes tentacules. Attends qu'elle en sorte pour lancer E."],
          ["Vayne", "Elle te tape de loin et te repousse loin de tes murs. [[Farm]] au A et demande un [[gank]]."],
          ["Yone", "Son E le ramène hors de ta zone et son ultime te coupe. Garde E pour son retour."],
          ["Gnar", "Il te tape de loin petit et t'immobilise grand. Esprit E quand il est petit et proche."]
        ],
        easy: [
          ["Darius", "Il doit venir au contact : tes tentacules et ton E le font fondre près des murs."],
          ["Garen", "Il fonce dans ta zone : E sur lui, puis Z sur l'esprit."],
          ["Sett", "Il doit venir au contact : tentacules et soin."],
          ["Nasus", "Il doit [[farm]] au contact : E sur lui à chaque vague."],
          ["Mordekaiser", "Son ultime vous isole, mais tes tentacules te soignent. E dans son royaume."]
        ]
      },
      synergy: [
        ["Amumu", "Il regroupe et immobilise : ton R touche tout le monde."],
        ["Orianna", "Son ultime regroupe : un tentacule par ennemi."],
        ["JarvanIV", "Son arène garde les ennemis dans ta zone."],
        ["Lulu", "Son ultime te garde en vie au milieu d'eux."]
      ],
      builds: [
        ["Contre une équipe AD", [3047], "Coques en acier : tu tiens au contact pendant que tes tentacules frappent."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] t'empêche de frapper avec Z."],
        ["Contre l'anti-soin", [3065], "Visage spirituel : tes tentacules soignent plus."],
        ["Contre des [[kites|kite]]", [3742], "Plaque du mort : la vitesse t'amène dans ta zone."]
      ],
      teamfight: "Combats près des murs. E sur le carry ou le plongeur, R au milieu du groupe, Z sans arrêt grâce à la recharge réduite.",
      mistakes: {
        deb: [
          ["Esprit à travers les sbires", "Il s'arrête sur le premier : attends une ligne libre."],
          ["Combattre loin des murs", "Tes tentacules apparaissent sur les murs : reste près d'eux."],
          ["Ultime contre un seul ennemi", "Garde-le pour plusieurs ennemis."]
        ],
        adv: [
          ["Z sans tentacule proche", "Le gros de tes dégâts vient des tentacules : attends qu'ils soient prêts."],
          ["Ignorer l'esprit", "Taper l'esprit fait souffrir l'ennemi sans le suivre."],
          ["Chasser un ennemi hors de ta zone", "Laisse-le partir : il devient Réceptacle et tes tentacules le suivent."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont se cacher derrière leurs sbires.", "Attends que la vague meure pour lancer ton esprit."],
          ["Ils vont t'attirer loin des murs.", "Ne les suis pas : reste dans ta zone."]
        ],
        adv: [
          ["Ils jouent des tops à distance.", "[[Farm]] au A et attends ton jungler."],
          ["Ils plongent à deux sur toi.", "E et R sous ta tour : tu gagnes."]
        ]
      },
      compact: {
        deb: {
          early: ["A sur les sbires", "Esprit sur ligne libre", "Reste près des murs"],
          mid: ["Ultime à plusieurs", "Pousse une ligne seule"],
          late: ["Combats près des murs", "Z sans arrêt"],
          keys: ["E : esprit", "Z : tentacules frappent", "R : un par ennemi"]
        },
        adv: {
          early: ["Farm au A", "Trade E", "Murs de la lane"],
          mid: ["R contre les dives", "Split push"],
          late: ["R au centre", "Z recharge réduite"],
          keys: ["Tape l'esprit", "Z avec tentacules", "Coques contre AD"]
        }
      }
    }
  }
};
