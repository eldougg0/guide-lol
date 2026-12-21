export default {
  id: 'Anivia',
  roles: {
    mid: {
      identity: {
        deb: "Anivia est un oiseau de glace. Elle <b>contrôle le terrain</b> : son mur <kbd>Z</kbd> bloque le passage, sa tempête <kbd>R</kbd> ralentit tout le monde dans une grande zone. Quand elle meurt, elle se transforme en <b>œuf</b> et revient à la vie si l'œuf survit.",
        adv: "Mage de contrôle de zone : «Cristallisation» coupe les couloirs, «Tempête glaciale» zone et [[slow]] en continu, «Lance de glace» + «Gelure» forment un [[burst]] doublé. «Renaissance» lui donne une seconde vie. Sa [[win condition]] : [[scale|scaling]] avec Bâton de l'archange, puis [[siege]] et défense de tours imprenables avec R."
      },
      spells: {
        P: {
          deb: ["Quand tu devrais mourir, tu deviens un œuf. Si l'œuf n'est pas détruit pendant quelques secondes, tu reviens avec toute ta vie. Ça ne marche qu'une fois de temps en temps.", "Croire que l'œuf te protège toujours : il a un long délai. Si ton œuf vient d'éclore, joue prudemment."],
          adv: ["«Renaissance» : seconde vie sur un long [[cooldown]]. Elle oblige l'ennemi à [[focus]] l'œuf pendant que ton R continue de les ralentir.", "Plonger en comptant sur l'œuf contre une équipe à [[burst]] : l'œuf meurt aussi vite que toi."],
          kw: ["Œuf : seconde vie", "Long délai, compte-le"]
        },
        A: {
          deb: ["Tu lances une boule de glace lente. Appuie à nouveau sur <kbd>A</kbd> quand elle passe sur l'ennemi : elle <b>explose</b> et l'étourdit.", "Attendre qu'elle aille au bout : elle explose toute seule trop loin. Relance <kbd>A</kbd> au bon moment."],
          adv: ["«Lance de glace» : projectile lent à détonation manuelle, [[stun]] à l'explosion. Fais-la exploser derrière la cible pour couvrir son esquive, puis E pour les dégâts doublés.", "La lancer en ligne droite sur une cible mobile : elle se décale. Vise le chemin de fuite, pas la position."],
          kw: ["A, relance sur l'ennemi", "Explose sur sa fuite"]
        },
        Z: {
          deb: ["Tu poses un <b>mur de glace</b> que personne ne peut traverser. Pose-le derrière un ennemi qui fuit, ou devant un ennemi qui veut te sauter dessus.", "Le poser au mauvais endroit et bloquer ton propre allié."],
          adv: ["«Cristallisation» : mur temporaire. Dans les couloirs étroits de la jungle, il isole une cible ; en ligne, il bloque la retraite après A.", "Mur de travers dans une large zone : l'ennemi le contourne. Utilise-le dans les passages étroits."],
          kw: ["Mur derrière le fuyard", "Passages étroits seulement"]
        },
        E: {
          deb: ["Tu lances un éclat de glace sur une cible. Si elle a été touchée par ta boule ou par ta tempête au maximum, les dégâts sont <b>doublés</b>.", "Le lancer avant la boule : les dégâts ne sont pas doublés."],
          adv: ["«Gelure» : dégâts doublés après A ou R à taille max. Toujours après la détonation, pendant le [[stun]].", "E en [[poke]] sans A : la moitié des dégâts et une recharge gâchée."],
          kw: ["E après la boule", "Doublé sur cible gelée"]
        },
        R: {
          deb: ["Tu crées une tempête de glace qui grandit. Les ennemis dedans prennent des dégâts et sont <b>ralentis</b>. Elle coûte de la mana chaque seconde : coupe-la quand tu n'en as plus besoin.", "La laisser allumée sans ennemi dedans : ta mana fond."],
          adv: ["«Tempête glaciale» : zone canalisée qui grandit et passe en «taille maximale», doublant E. Ton [[waveclear]] et ta [[zoner|zone]] en [[siege]] : place-la sur la vague sous ta tour.", "La garder active pendant un [[back]] ou un déplacement : le coût continu vide ton Bâton de l'archange."],
          kw: ["Tempête sur la vague", "Coupe-la après"]
        }
      },
      links: {
        deb: "Ta boule <kbd>A</kbd> étourdit, puis ton éclat <kbd>E</kbd> fait double dégâts. Ton mur <kbd>Z</kbd> empêche l'ennemi étourdi de fuir. Ta tempête <kbd>R</kbd> ralentit tout le monde et, une fois grande, double aussi ton <kbd>E</kbd>.",
        adv: "A → E est le [[burst]] ; R à taille max → E est le [[DPS|burst]] continu. Z rend chaque [[stun]] mortel en coupant la retraite. R + Z en [[siege]] : l'ennemi ne peut ni avancer ni contourner."
      },
      combos: [
        { n: 'Boule puis éclat', k: 'A A E', deb: "Lance la boule <kbd>A</kbd>, fais-la exploser <kbd>A</kbd>, puis éclat <kbd>E</kbd>.", adv: "A, détonation sur la cible, E pendant le [[stun]] : dégâts doublés." },
        { n: 'Mur de fuite', k: 'A A Z E', deb: "Boule qui étourdit, mur derrière l'ennemi, puis éclat.", adv: "A + [[stun]], Z derrière la cible, E : la retraite est coupée." },
        { n: 'Tempête et éclat', k: 'R E', deb: "Tempête <kbd>R</kbd> sur l'ennemi, puis éclat <kbd>E</kbd> quand elle est grande.", adv: "R à taille max, E : dégâts doublés sans [[skillshot]]." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Récolte prudemment. Ta boule <kbd>A</kbd> étourdit l'ennemi qui s'approche trop."],
          ["Niveau 6", "Ta tempête <kbd>R</kbd> récolte les vagues d'un coup. Coupe-la après."],
          ["Après 14:00", "Défends les tours avec ta tempête et ton mur."],
          ["Fin de partie", "Reste derrière ton équipe. Mur pour couper les ennemis, tempête sur le groupe."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] et [[sustain]] : Anneau de Doran. A sur les engages adverses."],
          ["6 à 14", "R sur la vague : [[waveclear]] instantané, [[prio]] pour les objectifs."],
          ["14 à 25", "Bâton de l'archange : défends et [[siege]] avec R."],
          ["25+", "Z pour couper l'ennemi en deux, R sur le groupe le plus grand."]
        ]
      },
      waves: [
        ["Contre un assassin", "[[Freeze]] près de ta tour : son engage tombe dans ton A."],
        ["Après 6", "R sur la vague : [[crash]] et rotation."],
        ["En [[siege]]", "R sur la vague ennemie sous ta tour : ils ne peuvent pas avancer."]
      ],
      spikes: {
        strong: "Après Bâton de l'archange et en fin de partie : R contrôle une zone entière.",
        weak: "Niveaux 1 à 5 contre les assassins, et quand l'œuf est en recharge.",
        list: [["Niveau 6", "R : waveclear"], ["Premier objet", "Mana illimitée", 3003], ["Deux objets", "Survit au focus", 3157], ["Trois objets", "Tempête mortelle", 3089]]
      },
      matchups: {
        hard: [
          ["Syndra", "Elle te [[poke]] de loin et son R te [[burst]]. Reste à distance et vise ses sphères avec ton mur."],
          ["Xerath", "Sa portée dépasse la tienne. [[Farm]] avec R après 6 et ne t'avance pas."],
          ["Zed", "Il ignore ton mur avec son ombre. Garde A pour son retour."],
          ["Kassadin", "Il saute ton mur. Joue la [[prio]] avant son 6."],
          ["Fizz", "Il esquive ta boule avec son saut. Lance A après son saut."]
        ],
        easy: [
          ["Yasuo", "Son mur bloque ta boule, mais pas ta tempête. R sur lui et la vague."],
          ["Katarina", "Ton mur bloque son entrée et R la ralentit."],
          ["Akali", "Ta tempête la ralentit dans sa fumée."],
          ["Pantheon", "Il doit venir au contact avec son saut : boule à son arrivée, puis mur derrière lui pour couper son retour."],
          ["Irelia", "Ton R la ralentit, ton mur bloque ses dashes."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son ultime enferme les ennemis : pose ta tempête dans l'arène, ils ne peuvent pas en sortir."],
        ["Sejuani", "Son ultime gèle les ennemis au centre de ta tempête : elle atteint sa taille maximale pendant qu'ils sont immobiles."],
        ["Amumu", "Son R immobilise le groupe dans ta tempête : ton éclat double sur chacun."],
        ["Leona", "Elle immobilise sa cible : ta boule lente touche à coup sûr, puis éclat doublé."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : une seconde protection quand ton œuf est en recharge, ta tempête continue de tourner pendant ce temps."],
        ["Contre beaucoup de RM", [3135], "Bâton du vide : ta tempête fait des dégâts en continu, la pénétration augmente chaque seconde."],
        ["Contre des plongeurs", [3116], "Sceptre de Rylai : ta tempête et ton éclat ralentissent plus fort, les plongeurs n'arrivent jamais jusqu'à toi."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : la tempête à taille max devient une zone que personne ne traverse."]
      ],
      teamfight: "Reste derrière ton équipe. Z pour couper l'ennemi en deux, R sur le groupe, A sur le plongeur, E sur les cibles gelées.",
      mistakes: {
        deb: [
          ["Tempête allumée sans ennemi", "Coupe-la après la vague."],
          ["Mur qui bloque un allié", "Regarde où sont tes alliés avant."],
          ["Éclat avant la boule", "Lance <kbd>E</kbd> après <kbd>A</kbd>."]
        ],
        adv: [
          ["A en ligne droite", "Vise le chemin de fuite."],
          ["Plonger avec l'œuf", "L'œuf meurt vite contre le [[burst]]."],
          ["Z dans une zone ouverte", "Utilise les passages étroits."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te sauter dessus avant ton niveau 6.", "Reste près de ta tour et garde ta boule."],
          ["Ils vont attaquer ton œuf.", "Reste près de ton équipe quand tu es en œuf."]
        ],
        adv: [
          ["Ils [[dive]] sous ta tour.", "R + Z sous la tour."],
          ["Ils [[poke]] de loin.", "Anneau de Doran et [[farm]] avec R."]
        ]
      },
      compact: {
        deb: {
          early: ["Boule, relance sur lui", "Éclat après la boule", "Près de ta tour"],
          mid: ["Tempête sur la vague", "Coupe la tempête après"],
          late: ["Mur pour couper", "Tempête sur le groupe"],
          keys: ["A puis E", "Mur derrière le fuyard", "Œuf : seconde vie"]
        },
        adv: {
          early: ["Freeze contre assassin", "A sur leur chemin", "Anneau de Doran"],
          mid: ["R waveclear, prio", "Archange pour la mana"],
          late: ["Z coupe en deux", "R taille max + E"],
          keys: ["E sur cible gelée", "Z dans passages étroits", "Zhonya contre assassins"]
        }
      }
    }
  }
};
