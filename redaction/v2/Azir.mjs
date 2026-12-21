export default {
  id: 'Azir',
  roles: {
    mid: {
      identity: {
        deb: "Azir est un empereur qui ne se bat pas lui-même : il fait apparaître des <b>soldats de sable</b> <kbd>Z</kbd> qui attaquent à sa place. Tu restes en arrière, tes soldats frappent devant toi. Son ultime <kbd>R</kbd> pose un mur de soldats qui <b>repousse</b> les ennemis. C'est un champion difficile.",
        adv: "Mage de dégâts continus à distance : «Dresse-toi !» invoque des soldats qui remplacent ses autos, «Sables conquérants» les déplace et «Sables mouvants» le fait foncer vers eux. «Partition impériale» est un mur de repoussement : en [[peel]] ou en [[engage]] (le célèbre ‘shuffle’). Sa [[win condition]] : contrôler la zone avec ses soldats et [[scale|scaling]] avec Dent de Nashor."
      },
      spells: {
        P: {
          deb: ["Sur les ruines d'une tour détruite, tu peux poser un <b>disque solaire</b> qui tire sur les ennemis comme une tour.", "L'oublier : une tour en plus aide énormément à défendre ou attaquer."],
          adv: ["«Héritage de Shurima» : une tour bonus sur toute ruine de tourelle. Pose-la sur une tour mid tombée pour [[siege]] ou défendre l'inhibiteur.", "La poser loin de toute action : elle disparaît sans servir. Pose-la là où le combat va avoir lieu."],
          kw: ["Ruine de tour : disque", "Tour bonus en siège"]
        },
        A: {
          deb: ["Tu envoies tous tes soldats vers un endroit : ils blessent et <b>ralentissent</b> les ennemis qu'ils traversent.", "Les envoyer trop loin de toi : ils ne frappent plus et tu perds ta protection."],
          adv: ["«Sables conquérants» : déplace tous les soldats, [[slow]] sur leur trajet. Il repositionne aussi ta zone d'attaque et prépare la ruée de E.", "A pour [[poke]] sans soldat proche de la cible : aucun soldat ne la touche après."],
          kw: ["Soldats vers l'ennemi", "A ralentit sur le trajet"]
        },
        Z: {
          deb: ["Tu fais apparaître un soldat de sable. Quand un ennemi est près de lui, <b>ton attaque devient l'attaque du soldat</b>. Tu peux en avoir plusieurs.", "Poser un soldat trop loin de l'ennemi : tes attaques ne le touchent pas."],
          adv: ["«Dresse-toi !» : chaque soldat remplace l'auto dans sa zone et touche en ligne. Pose-les au bord de la vague : ils touchent l'adversaire derrière les sbires.", "Les poser tous d'un coup sur la vague : plus de charges pour le [[trade]] ou la fuite."],
          kw: ["Soldat : attaque pour toi", "Garde une charge"]
        },
        E: {
          deb: ["Tu fonces vers un de tes soldats avec un bouclier. Si tu touches un ennemi en chemin, tu t'arrêtes sur lui.", "Foncer vers un soldat posé au milieu des ennemis : tu t'arrêtes au mauvais endroit."],
          adv: ["«Sables mouvants» : dash vers un soldat avec bouclier, qui s'arrête au premier champion touché. Base du ‘shuffle’ : Z devant, E vers lui, A pendant le dash, puis R.", "L'utiliser pour fuir vers un soldat derrière un ennemi : tu t'arrêtes sur lui."],
          kw: ["E vers un soldat", "Shuffle : Z, E, A, R"]
        },
        R: {
          deb: ["Tu poses un mur de soldats qui fonce et <b>repousse</b> les ennemis. Utilise-le pour protéger ton équipe ou pour pousser un ennemi vers tes alliés.", "Repousser un ennemi loin de ton équipe : tu le sauves."],
          adv: ["«Partition impériale» : mur qui repousse et bloque. En [[peel]], il sépare les plongeurs de ton carry ; en ‘shuffle’, il ramène un ennemi dans ton équipe.", "R contre une équipe sans [[dive]] : tu perds ton meilleur outil défensif pour un kill incertain."],
          kw: ["Mur qui repousse", "Peel ou shuffle"]
        }
      },
      links: {
        deb: "Tout passe par les soldats <kbd>Z</kbd>. Tu les déplaces avec <kbd>A</kbd>, tu fonces vers eux avec <kbd>E</kbd>, et ton mur <kbd>R</kbd> repousse les ennemis. Reste derrière tes soldats.",
        adv: "Z pose la zone, A la déplace et ralentit, E t'y amène. Le ‘shuffle’ (Z-E-A-R) passe derrière l'ennemi et le repousse dans ton équipe. Dent de Nashor transforme chaque attaque de soldat en dégâts continus."
      },
      combos: [
        { n: 'Shuffle', k: 'Z E A R', deb: "Soldat <kbd>Z</kbd> derrière l'ennemi, fonce <kbd>E</kbd>, envoie les soldats <kbd>A</kbd> pendant la ruée, puis mur <kbd>R</kbd> vers ton équipe.", adv: "Z, E vers le soldat, A pendant le dash (plus loin), R vers ton équipe." },
        { n: 'Échange', k: 'Z AA AA', deb: "Soldat près de l'ennemi, puis attaques.", adv: "Z au bord de la vague, autos à travers les sbires." },
        { n: 'Fuite', k: 'Z E', deb: "Soldat derrière toi, puis fonce vers lui.", adv: "Z derrière, E : dash de fuite avec bouclier." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Pose un soldat près des sbires et récolte. Garde un soldat pour fuir."],
          ["Niveau 6", "Ton mur protège contre les ennemis qui te sautent dessus."],
          ["Après 14:00", "Pose ton disque sur les tours tombées."],
          ["Fin de partie", "Reste derrière tes soldats et tape le plus proche."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] avec Z, [[poke]] à travers la vague."],
          ["6 à 14", "R en [[peel]], Dent de Nashor."],
          ["14 à 25", "[[Siege]] avec le disque."],
          ["25+", "Shuffle sur le carry ou [[peel]]."]
        ]
      },
      waves: [
        ["Contre un assassin", "[[Freeze]] près de ta tour avec un soldat prêt."],
        ["Pour la [[prio]]", "Soldats sur la vague : [[waveclear]] rapide."],
        ["En [[siege]]", "Disque sur la ruine."]
      ],
      spikes: {
        strong: "Après Dent de Nashor : ses soldats font des dégâts énormes.",
        weak: "Avant 6 contre les assassins : il est lent.",
        list: [["Niveau 6", "R : peel"], ["Premier objet", "Soldats rapides", 3115], ["Deux objets", "Burst", 4645], ["Trois objets", "Dégâts maximum", 3089]]
      },
      matchups: {
        hard: [
          ["Zed", "Il ignore tes soldats et arrive sur toi avec son ultime. Garde un soldat derrière toi pour E dès qu'il marque, et prends Zhonya en deuxième objet."],
          ["Fizz", "Il saute par-dessus tes soldats et esquive ton R avec son E. Pose R seulement après son saut, quand il retombe."],
          ["Kassadin", "Après 6, il saute sur toi sans que tes soldats l'arrêtent. Prends la [[prio]] avant, et pose ton mur entre lui et toi."],
          ["Leblanc", "Elle te [[burst]] et revient à sa position. Garde une charge de Z pour fuir et ne [[trade]] pas quand sa chaîne est prête."],
          ["Yasuo", "Ses dashes sur les sbires le mettent au contact, hors de tes soldats. Garde R pour son engage : ton mur le renvoie vers sa vague."]
        ],
        easy: [
          ["Xerath", "Il est immobile et a besoin de distance : tes soldats au bord de la vague le touchent sans que tu t'exposes."],
          ["Viktor", "Tes dégâts continus dépasse le sien après Dent de Nashor : [[farm]] tranquille et gagne la [[prio]]."],
          ["Lux", "Son immobilisation est bloquée par ses propres sbires : reste derrière la vague, tes soldats la touchent quand même."],
          ["Ziggs", "Il pousse vite mais tes soldats nettoient aussi vite : tu le suis en [[roam]] grâce à E."],
          ["Malzahar", "Tes soldats cassent son bouclier passif sans risque, et le R ne te garde pas si tu as un soldat pour fuir."]
        ]
      },
      synergy: [
        ["JarvanIV", "Son ultime enferme la cible : ton shuffle la renvoie vers ton équipe sans qu'elle puisse sortir de l'arène."],
        ["Sejuani", "Son gel la garde immobile : tes soldats frappent en continu pendant le [[stun]]."],
        ["Leona", "Elle engage au contact : ton mur derrière la cible lui coupe la retraite."],
        ["Orianna", "Deux zones de contrôle : son R regroupe, ton R les repousse ensemble dans ton équipe."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : ta seule fuite est E vers un soldat ; Zhonya couvre le moment où il est en recharge."],
        ["Contre de la RM", [3135], "Bâton du vide : chaque attaque de soldat est magique, la pénétration augmente tous tes dégâts continus."],
        ["Contre des carrys fragiles", [4645], "Flamme-ombre : tes soldats et ton shuffle tuent une cible fragile avant qu'elle ne sorte du mur."],
        ["Tu es en avance", [3089], "Coiffe de Rabadon : tes soldats touchent en ligne, chaque attaque frappe plusieurs ennemis."]
      ],
      teamfight: "Reste derrière ton équipe, soldats au bord du combat. Si les ennemis plongent, R entre eux et ton carry. Si l'équipe ennemie est exposée, shuffle (Z, E, A, R) sur le carry pour le renvoyer dans ton équipe.",
      mistakes: {
        deb: [
          ["Soldats trop loin de toi", "Tes soldats n'attaquent que si tu es près d'eux. Reste à distance moyenne, derrière eux."],
          ["Aucun soldat pour fuir", "Garde toujours une charge de <kbd>Z</kbd> : c'est ta seule façon de t'échapper avec <kbd>E</kbd>."],
          ["Mur dans le mauvais sens", "Ton mur pousse les ennemis : vérifie qu'il les pousse vers ton équipe, pas vers la leur."]
        ],
        adv: [
          ["E vers un soldat derrière un ennemi", "La ruée s'arrête sur le premier champion touché : tu finis au contact. Pose le soldat de côté."],
          ["Tous les soldats sur la vague", "Sans charge, plus de [[trade]] ni de fuite : la vague ne vaut pas ta vie."],
          ["R pour un kill incertain", "Contre une compo de [[dive]], ton R vaut plus en [[peel]] qu'en shuffle."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te sauter dessus parce que tu es lent.", "Garde un soldat derrière toi et ton mur pour les repousser."],
          ["Ils vont rester hors de portée de tes soldats.", "Déplace tes soldats avec <kbd>A</kbd> vers eux."]
        ],
        adv: [
          ["Ils [[dive]] ta [[backline]] dès que tu entres.", "Garde R en [[peel]] et ne shuffle que si leurs plongeurs sont morts."],
          ["Ils te [[poke]] en ligne pour te garder bas.", "Anneau de Doran, [[farm]] avec les soldats sans t'avancer."]
        ]
      },
      compact: {
        deb: {
          early: ["Soldat près des sbires", "Garde un soldat", "Reste derrière"],
          mid: ["Mur contre les sauts", "Disque sur les ruines"],
          late: ["Derrière tes soldats", "Tape le plus proche"],
          keys: ["Z puis attaques", "E vers un soldat", "R vers ton équipe"]
        },
        adv: {
          early: ["Poke à travers vague", "Garde une charge Z", "Freeze contre assassin"],
          mid: ["Dent de Nashor", "Disque en siège"],
          late: ["Shuffle ou peel", "Zhonya contre burst"],
          keys: ["Shuffle : Z, E, A, R", "R en peel d'abord", "A pendant le dash"]
        }
      }
    }
  }
};
