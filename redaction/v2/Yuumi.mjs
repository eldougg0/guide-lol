export default {
  id: 'Yuumi',
  roles: {
    support: {
      identity: {
        deb: "Yuumi est une <b>chatte magique</b> qui <b>s'accroche</b> à un allié <kbd>Z</kbd>. Accrochée, seules les tours peuvent la toucher. Elle lance un projectile guidé qui ralentit <kbd>A</kbd>, donne un bouclier et de la vitesse à son allié <kbd>E</kbd>, et son ultime <kbd>R</kbd> envoie des vagues qui <b>blessent et soignent</b>.",
        adv: "Support d'[[enchanteur]] attaché : «Chat-maraderie» : soin périodique et lien de meilleur ami qui renforce ses effets. «Tête chat-sseuse» guidée, plus forte si elle vole longtemps. «Chat-pitre final» : 5 vagues, racine à 3 touches. Sa [[win condition]] : rendre son porteur imbattable."
      },
      spells: {
        P: {
          deb: ["Quand tu touches un ennemi, tu charges un soin pour ton allié. Tu crées un lien avec l'allié que tu aides le plus.", "Ne jamais toucher l'ennemi : lance ton projectile pour charger le soin."],
          adv: ["«Chat-maraderie» : soin sur touche, meilleur ami = bonus.", "Pas de touches : [[poke]] A pour le soin."],
          kw: ["Touche pour soigner", "Lien avec un allié"]
        },
        A: {
          deb: ["Un projectile que tu guides avec ta souris. S'il vole longtemps, il fait plus mal et ralentit plus.", "Le lancer droit sur l'ennemi : fais-le tourner pour qu'il vole plus longtemps."],
          adv: ["«Tête chat-sseuse» : guidée, renforcée après 1,35 s.", "A courte : guide-la en arc."],
          kw: ["A : guide le projectile", "Vol long : plus fort"]
        },
        Z: {
          deb: ["Tu sautes sur un allié et tu restes accrochée. Seules les tours peuvent te toucher.", "Rester seule au sol : accroche-toi vite, tu es très fragile."],
          adv: ["«Félin pour l'autre !» : attache, intouchable sauf tours.", "Détachée en combat : reste accrochée."],
          kw: ["Z : accroche-toi", "Ne reste pas seule"]
        },
        E: {
          deb: ["Ton allié gagne un bouclier, de la vitesse de course et d'attaque.", "Le lancer sans danger : garde-le pour quand on le frappe."],
          adv: ["«Zouuu !» : bouclier, vitesse, vitesse d'attaque à l'allié.", "E tôt : lance-le sur le [[burst]]."],
          kw: ["E : bouclier et vitesse", "Quand on le frappe"]
        },
        R: {
          deb: ["Cinq vagues qui blessent les ennemis et soignent tes alliés. Un ennemi touché trois fois est immobilisé.", "Les lancer de travers : vise leur groupe en ligne."],
          adv: ["«Chat-pitre final» : 5 vagues, racine à 3 touches, mobile.", "R hors axe : aligne-toi."],
          kw: ["R : vagues de soin", "Trois touches : racine"]
        }
      },
      links: {
        deb: "Accroche-toi avec <kbd>Z</kbd>, lance <kbd>A</kbd> en arc. Quand ton allié est frappé : <kbd>E</kbd>. En grand combat : <kbd>R</kbd>.",
        adv: "Z → A guidé → E sur [[burst]] → R aligné."
      },
      combos: [
        { n: 'Poke', k: 'A', deb: "Projectile en arc.", adv: "A renforcée." },
        { n: 'Protection', k: 'E', deb: "Bouclier sur l'allié.", adv: "E sur le [[burst]]." },
        { n: 'Combat', k: 'R A', deb: "Vagues, projectile.", adv: "R → A → E." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Accrochée à ton tireur, projectile sur eux."],
          ["Niveaux 4 à 6", "Bouclier quand il est frappé."],
          ["Niveau 6", "Vagues dans les combats."],
          ["Après 14:00", "Accroche-toi à l'allié le plus fort."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A, soin du passif."],
          ["6 à 14", "Change d'allié selon les combats."],
          ["14 à 25", "R en [[teamfight]]."],
          ["25+", "Meilleur ami sur le [[carry]]."]
        ]
      },
      waves: [
        ["Pour harceler", "Projectile sur leur tireur."],
        ["Contre un support d'engage", "Bouclier prêt."],
        ["Avant un dragon", "Accroche-toi au jungler."]
      ],
      spikes: {
        strong: "Avec un allié en avance.",
        weak: "Niveaux 1 à 3 contre l'engage.",
        list: [["Niveau 6", "Vagues"], ["Premier objet", "Soins", 6617], ["Deux objets", "Soins plus forts", 6616], ["Trois objets", "Soin de groupe", 3107]]
      },
      matchups: {
        hard: [
          ["Nautilus", "Son crochet tue ton tireur. Bouclier dès qu'il touche."],
          ["Leona", "Elle engage. Bouclier sur son arrivée."],
          ["Blitzcrank", "Son grappin vise ton tireur. Bouclier prêt."],
          ["Zyra", "Ses plantes harcèlent. Accroche-toi et soigne."],
          ["Brand", "Il brûle. Soigne et recule."]
        ],
        easy: [
          ["Sona", "Elle est fragile : projectile."],
          ["Soraka", "Elle soigne moins vite : pression."],
          ["Janna", "Elle est passive : soigne."],
          ["Milio", "Il est passif : pression."],
          ["Lulu", "Elle est fragile : pression."]
        ]
      },
      synergy: [
        ["Zeri", "Elle court : tu suis."],
        ["Twitch", "Il est invisible : tu le suis."],
        ["Ezreal", "Il saute : tu le suis."],
        ["KogMaw", "Il frappe fort : tu le protèges."]
      ],
      builds: [
        ["Pour les soins", [6617], "Régénérateur de pierre de lune."],
        ["Pour renforcer les soins", [6616], "Bâton des flots."],
        ["Pour les combats d'équipe", [3107], "Rédemption."],
        ["Contre le contrôle", [3222], "Bénédiction de Mikael."]
      ],
      teamfight: "Accroche-toi à l'allié qui fait le plus de dégâts. Bouclier quand il est frappé, vagues alignées sur leur groupe.",
      mistakes: {
        deb: [
          ["Rester seule au sol", "Tu meurs vite : accroche-toi."],
          ["Projectile droit", "Peu de dégâts : guide-le en arc."],
          ["Bouclier sans danger", "Gâché : garde-le pour le coup."]
        ],
        adv: [
          ["Mauvais porteur", "Tu suis un mort : change vers le carry."],
          ["R hors axe", "Pas de racine : aligne-toi."],
          ["Pas de poke", "Pas de soin passif : touche avec A."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont engager sur ton tireur.", "Bouclier sur lui à leur arrivée."],
          ["Ils vont réduire les soins.", "Accroche-toi au plus sûr et protège-le au bouclier."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "Bénédiction de Mikael sur ton porteur."],
          ["Ils ont du [[burst]].", "E sur le combo, pas avant."]
        ]
      },
      compact: {
        deb: {
          early: ["Accrochée au tireur", "Projectile en arc", "Bouclier prêt"],
          mid: ["Vagues en combat", "Change d'allié"],
          late: ["Suis le plus fort", "Vagues alignées"],
          keys: ["Z : accroche-toi", "E : bouclier et vitesse", "R : vagues de soin"]
        },
        adv: {
          early: ["Poke au A", "Soin du passif", "E sur le burst"],
          mid: ["Change de porteur", "Pierre de lune en premier"],
          late: ["R en teamfight", "Meilleur ami carry"],
          keys: ["Intouchable attachée", "A guidée", "Racine à trois"]
        }
      }
    }
  }
};
