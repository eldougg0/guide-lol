export default {
  id: 'Chogath',
  roles: {
    top: {
      identity: {
        deb: "Cho'Gath est un monstre du Néant qui <b>grandit</b> à chaque fois qu'il mange un ennemi avec son ultime <kbd>R</kbd>. Plus la partie avance, plus il est grand et solide. Son <kbd>A</kbd> fait sortir des pics du sol qui <b>projettent en l'air</b>, et son cri <kbd>Z</kbd> empêche les ennemis de lancer leurs sorts.",
        adv: "Tank-mage de [[scaling]] : «Festin» inflige des dégâts bruts et donne des cumuls de PV max (sur sbires, monstres et champions). «Rupture» ([[knock-up]] à délai) et «Cri sauvage» (silence en cône) forment un enchaînement de [[CC]] ; «Carnivore» rend PV et mana à chaque élimination. Sa [[win condition]] : survivre à la [[lane]], cumuler R sur les grands monstres et les champions, puis [[frontline]] imposante avec [[execute]] brut."
      },
      spells: {
        P: {
          deb: ["Chaque fois que tu tues un sbire ou un monstre, tu récupères de la vie et de la mana. Tuer des sbires te garde en forme sur ta ligne.", "Laisser les sbires mourir sans les finir : tu perds la vie et la mana qu'ils te rendent."],
          adv: ["«Carnivore» : soin et mana par élimination, plus forts avec le niveau. Tes [[last hit]] sont aussi ton [[sustain]] : [[farm]] proprement remplace les potions.", "[[Trade]] en laissant passer les sbires : tu perds ta régénération principale."],
          kw: ["Tuer un sbire te soigne", "Finis tous les sbires"]
        },
        A: {
          deb: ["Des pics sortent du sol après un petit délai : les ennemis touchés sont <b>projetés en l'air</b>, puis ralentis.", "Le lancer sur un ennemi qui marche : vise là où il va, pas là où il est."],
          adv: ["«Rupture» : zone à délai, [[knock-up]] puis [[slow]]. Lance-la au point d'arrivée d'un dash ennemi ou sous une cible immobilisée par un allié.", "La lancer à portée maximale sur une cible mobile : elle sort avant que les pics ne sortent."],
          kw: ["A : projette en l'air", "Vise là où il va"]
        },
        Z: {
          deb: ["Tu cries devant toi : les ennemis touchés <b>ne peuvent plus lancer de sorts</b> pendant quelques secondes.", "Crier sur un ennemi qui a déjà lancé ses sorts : garde-le pour le couper avant."],
          adv: ["«Cri sauvage» : silence en cône. Coupe les dashes et les combos ({c:Riven}, {c:Irelia}) et protège ton carry d'un assassin qui arrive.", "Z dans la vague pour [[farm]] : il n'est plus prêt quand le bruiser engage."],
          kw: ["Z : plus de sorts", "Coupe ses enchaînements"]
        },
        E: {
          deb: ["Tes trois prochaines attaques lancent des <b>piques</b> en ligne devant toi, qui touchent plusieurs ennemis et ralentissent.", "Oublier de l'activer : il augmente beaucoup les dégâts de tes attaques."],
          adv: ["«Piques vorpales» : les trois autos suivantes percent en ligne et ralentissent ; leur portée augmente avec ta taille. Sert au [[waveclear]] et au [[trade]] sur un ennemi derrière ses sbires.", "E lancé sans cible : tes trois piques se perdent."],
          kw: ["E : piques en ligne", "Touche derrière les sbires"]
        },
        R: {
          deb: ["Tu <b>dévores</b> un ennemi devant toi : gros dégâts. S'il meurt, tu grandis et tu gagnes de la vie, pour toute la partie.", "Le lancer sur un ennemi encore plein de vie : il ne meurt pas et tu ne grandis pas."],
          adv: ["«Festin» : dégâts bruts ciblés, cumuls de PV max si la cible meurt (moins sur les sbires). Utilise-le sur les grands monstres (Dragon, Baron) pour [[steal]] et cumuler, ou pour [[execute]] un champion.", "R sur un sbire quand un champion bas peut venir : il n'est pas prêt pour l'[[execute]]."],
          kw: ["R mange et fait grandir", "Finis avec R"]
        }
      },
      links: {
        deb: "Les pics <kbd>A</kbd> projettent l'ennemi, puis ton cri <kbd>Z</kbd> l'empêche de lancer des sorts. Tes piques <kbd>E</kbd> le ralentissent, et ton ultime <kbd>R</kbd> le mange quand il est bas.",
        adv: "A ([[knock-up]]) → Z (silence pendant qu'il retombe) → E (autos percées) → R ([[execute]] brut). Chaque R qui tue renforce la taille, la portée d'E et la vie."
      },
      combos: [
        { n: 'Enchaînement de base', k: 'A Z E AA', deb: "Pics <kbd>A</kbd>, cri <kbd>Z</kbd>, piques <kbd>E</kbd> puis attaques.", adv: "A sur la cible, Z pendant le [[knock-up]], E pour les autos percées." },
        { n: 'Finir', k: 'A Z R', deb: "Pics, cri, puis ultime <kbd>R</kbd> pour le manger.", adv: "[[CC]] complet, puis R quand ses PV sont sous les dégâts bruts." },
        { n: 'Objectif', k: 'R', deb: "Mange le Dragon ou le Baron avec <kbd>R</kbd> au dernier moment.", adv: "R au moment du [[steal]], cumuls de taille garantis." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires avec tes attaques et <kbd>E</kbd> : chaque sbire te soigne."],
          ["Niveaux 4 à 6", "Pics <kbd>A</kbd> quand l'ennemi s'approche, puis recule."],
          ["Niveau 6", "Mange les gros sbires avec <kbd>R</kbd> pour grandir si aucun ennemi n'est bas."],
          ["Après 14:00", "Sois devant ton équipe. Mange les ennemis bas et les gros monstres."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] avec Carnivore, [[trade]] A + E derrière les sbires."],
          ["6 à 14", "R sur les gros sbires et le Héraut, garde-le pour l'[[execute]]."],
          ["14 à 25", "Groupe pour les Dragons : R pour [[steal]] et cumuler."],
          ["25+", "[[Frontline]] géante, Z sur les assassins."]
        ]
      },
      waves: [
        ["Pour farmer", "Piques E sur la vague : elles touchent toute la rangée."],
        ["Contre un bruiser fort tôt", "Laisse la vague près de ta tour et coupe-le avec Z."],
        ["Avec la vague poussée", "Va manger le Héraut ou un crabe avec R."]
      ],
      spikes: {
        strong: "En fin de partie avec beaucoup de cumuls de R, et en [[teamfight]] avec A + Z.",
        weak: "Niveaux 1 à 5 contre les bruisers et les tops à dégâts bruts.",
        list: [["Niveau 6", "R : grandit"], ["Premier objet", "Plus de PV", 3084], ["Deux objets", "Régénère sa vie", 3083], ["Trois objets", "Renvoie les dégâts", 3075]]
      },
      matchups: {
        hard: [
          ["Vayne", "Ses dégâts bruts en % de PV max ignorent ta taille. Garde A pour la fin de sa roulade, et achète Coques en acier tôt."],
          ["Fiora", "Sa parade renvoie ton cri ou tes pics sur toi. Lance-les quand elle a déjà paré, et ne prends pas de [[trade]] long."],
          ["Gwen", "Son brouillard bloque tes sorts et ses dégâts bruts percent ta vie. Joue sous ta tour et garde Z pour l'interrompre en sortie."],
          ["Quinn", "Elle te tape de loin et s'envole quand tu approches. [[Farm]] avec E sous ta tour et demande un [[gank]]."],
          ["Kayle", "Elle te tape de loin à partir du niveau 6 et grandit en fin de partie aussi. Pics A dès qu'elle avance pour un sbire, avant ses ailes."]
        ],
        easy: [
          ["Yasuo", "Il doit dasher sur les sbires : pics A au point d'arrivée, puis cri Z avant sa A chargée."],
          ["Yone", "Son E le ramène au point de départ : pose A là, et Z coupe son A chargée."],
          ["Riven", "Son combo enchaîne trois A : cri Z au deuxième, elle reste coincée devant toi."],
          ["Irelia", "Sa A se relance sur les sbires bas : Z la coupe, A la fixe au sol."],
          ["Tryndamere", "Il doit venir au contact : Z l'empêche de lancer son ultime pendant que tu le manges."]
        ]
      },
      synergy: [
        ["Sejuani", "Son ultime fige l'ennemi : tes pics A tombent dessus sans le rater."],
        ["Orianna", "Son ultime regroupe les ennemis : A et Z les touchent tous."],
        ["Amumu", "Son étourdissement de zone garantit tes pics."],
        ["Leona", "Son engage laisse le temps à tes pics de sortir."]
      ],
      builds: [
        ["Contre une équipe AD", [3075], "Cotte épineuse : leurs autos te blessent et t'anti-soignent moins que toi."],
        ["Contre une équipe AP", [4401], "Force de la nature : ta taille et la RM te rendent intuable par les mages."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : tu restes devant même quand ils t'immobilisent."],
        ["Contre des dégâts bruts", [6665], "Jak'Sho, le Protéiforme : résistances qui montent en combat long."]
      ],
      teamfight: "Sois devant ton équipe. Pics A sur le groupe, cri Z sur leurs assassins ou leurs mages, piques E en ligne. Garde R pour manger un ennemi bas, ou pour le Dragon et le Baron.",
      mistakes: {
        deb: [
          ["Ultime sur un ennemi plein de vie", "Il ne meurt pas et tu ne grandis pas : attends qu'il soit bas."],
          ["Oublier de manger les gros monstres", "Le Dragon et le Baron te font grandir : mange-les avec R."],
          ["Pics sur l'ennemi qui marche", "Vise là où il va, ils sortent après un délai."]
        ],
        adv: [
          ["R gaspillé sur les sbires en [[teamfight]]", "Garde-le pour un [[execute]] de champion ou un objectif."],
          ["Z lancé en [[farm]]", "Tu n'as plus de silence quand le bruiser engage."],
          ["Rester sur ta ligne au moment d'un Dragon", "Tu perds la meilleure occasion de cumuler et de [[steal]]."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te taper de loin pour éviter tes pics.", "Reste derrière tes sbires et tue-les avec E."],
          ["Ils vont rester hors de portée de ton ultime quand ils sont bas.", "Avance seulement avec tes pics prêts."]
        ],
        adv: [
          ["Ils jouent des dégâts en % de PV max.", "Résistances plutôt que PV, Jak'Sho."],
          ["Ils te kitent en [[frontline]].", "Garde R pour finir et Z pour couper leur engage."]
        ]
      },
      compact: {
        deb: {
          early: ["Finis les sbires", "Piques E sur la vague", "Pics puis recule"],
          mid: ["Mange les gros monstres", "Ultime sur ennemi bas"],
          late: ["Devant ton équipe", "Cri sur leurs mages"],
          keys: ["A projette en l'air", "Z coupe les sorts", "R : mange et grandis"]
        },
        adv: {
          early: ["Sustain par Carnivore", "Trade A et E", "Z contre bruisers"],
          mid: ["R sur Héraut et Dragon", "Cœuracier en premier"],
          late: ["Frontline géante", "Z sur les assassins"],
          keys: ["A puis Z", "R pour steal", "Coques contre AD"]
        }
      }
    }
  }
};
