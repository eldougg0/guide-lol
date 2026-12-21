export default {
  id: 'Alistar',
  roles: {
    support: {
      identity: {
        deb: "Alistar est un minotaure très solide qui <b>engage les combats</b>. Son combo le plus connu : il fonce sur un ennemi avec <kbd>Z</kbd>, puis le <b>projette en l'air</b> avec <kbd>A</kbd>. Avec son ultime, il ne craint plus les contrôles et encaisse presque tout.",
        adv: "Support [[engage]] de [[CC]] : «Coup de tête» suivi d'«Atomisation» (Z-A) est un double contrôle instantané, et «Volonté de fer» purge les contrôles et réduit les dégâts. Sa [[win condition]] : forcer les [[all-in]] de botlane au niveau 2, puis [[peel]] ou plonger en [[teamfight]]. Il est faible contre les compos de [[poke]] qui refusent le contact."
      },
      spells: {
        P: {
          deb: ["Quand tu étourdis ou projettes des ennemis, ou quand des ennemis meurent près de toi, tu charges un cri. À plein, il soigne <b>toi et tes alliés proches</b>.", "Rester loin de ton tireur : le soin du cri ne le touche pas. Reste près de lui en ligne."],
          adv: ["«Cri triomphant» : charges sur [[CC]] et morts proches, soin de zone à pleine charge. En ligne, chaque Z-A et chaque sbire mort près de toi le remplissent : c'est ton [[sustain]] gratuit.", "Le déclencher seul en avant : ton ADC n'en profite pas. Positionne-toi entre lui et la vague."],
          kw: ["Contrôle : charge le soin", "Soin de zone en ligne"]
        },
        A: {
          deb: ["Tu frappes le sol autour de toi : les ennemis proches sont <b>projetés en l'air</b>. Très utile juste après ton coup de tête.", "Le lancer quand l'ennemi est trop loin : la zone est petite et autour de toi."],
          adv: ["«Atomisation» : [[knock-up]] de zone, très court rayon. Lancé pendant la fin de la ruée de Z, il touche la cible avant qu'elle n'atterrisse : c'est le Z-A.", "Le lancer avant Z : la cible est projetée loin de toi par Z, et A ne touche plus personne."],
          kw: ["A juste après Z", "Z puis A, jamais l'inverse"]
        },
        Z: {
          deb: ["Tu fonces sur un ennemi et tu le <b>repousses</b> loin. Enchaîne tout de suite <kbd>A</kbd> pendant la course : il est projeté avant de pouvoir partir.", "Le pousser vers ses alliés ou sa tour : tu l'aides à fuir. Place-toi d'abord pour le pousser vers ton équipe."],
          adv: ["«Coup de tête» : dash ciblé et repoussement. Contourne la cible avant de lancer : tu la repousses dans ton équipe ou ta tour (‘insec’).", "Le lancer sur un ADC qui a un dash : il revient avant que tu le suives. Attends qu'il ait utilisé sa mobilité."],
          kw: ["Pousse vers ton équipe", "Contourne avant Z"]
        },
        E: {
          deb: ["Tu piétines autour de toi en avançant à travers les sbires. Si tu touches un champion assez de fois, ta prochaine attaque normale l'<b>étourdit</b>.", "L'activer loin des champions : il ne charge pas l'étourdissement."],
          adv: ["«Piétinement» : [[MS]] sans collision et 5 cumuls sur champions pour un étourdissement à l'auto. Après Z-A, lance E pendant que la cible est au sol : l'auto suivante prolonge le [[CC]] (triple contrôle).", "L'utiliser pour avancer à travers la vague en ligne : il manque ensuite pour le [[CC]] supplémentaire."],
          kw: ["E puis attaque : étourdit", "Triple CC Z-A-E"]
        },
        R: {
          deb: ["Tu rugis : tous les contrôles sur toi disparaissent, et tu prends <b>beaucoup moins de dégâts</b> pendant un moment.", "L'activer trop tard, quand tu es déjà presque mort : active-le au début, quand tous les ennemis te tapent."],
          adv: ["«Volonté de fer» : purge + forte réduction des dégâts. Engage avec Z-A, puis R dès que l'ennemi riposte : tu absorbes leur [[focus]] le temps que ton équipe arrive.", "Le garder pour fuir : il ne te rend pas plus rapide. Son rôle est de rester devant."],
          kw: ["R au début du combat", "Purge et encaisse"]
        }
      },
      links: {
        deb: "Ton combo phare : coup de tête <kbd>Z</kbd>, puis tout de suite <kbd>A</kbd> pour projeter l'ennemi. Ensuite <kbd>E</kbd> et une attaque : il est étourdi. Chaque contrôle remplit ton cri, qui soigne ton équipe. Ton <kbd>R</kbd> te permet de rester au milieu des ennemis.",
        adv: "Z-A est le cœur : le A doit partir avant l'atterrissage. E rallonge la chaîne de [[CC]] grâce à l'étourdissement à l'auto, le passif se charge à chaque contrôle et soigne ton ADC. R couvre la fenêtre où l'ennemi riposte."
      },
      combos: [
        { n: 'Coup de tête puis projection', k: 'Z A', deb: "Coup de tête <kbd>Z</kbd> sur l'ennemi, puis tout de suite <kbd>A</kbd> pendant la course.", adv: "Z sur la cible, A pendant la ruée : [[knock-up]] avant le repoussement." },
        { n: 'Triple contrôle', k: 'Z A E AA', deb: "<kbd>Z</kbd>, <kbd>A</kbd>, piétine <kbd>E</kbd>, puis attaque pour étourdir.", adv: "Z-A, E pendant le [[knock-up]], auto : étourdissement qui prolonge le [[CC]]." },
        { n: 'Engage avec Flash', k: 'FL A Z', deb: "Saut éclair à côté de l'ennemi, <kbd>A</kbd> pour le projeter, puis <kbd>Z</kbd> pour le pousser vers ton équipe.", adv: "Flash-A puis Z : tu repousses la cible vers ton ADC (‘insec’)." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 2", "Au niveau 2, tu as <kbd>Z</kbd> et <kbd>A</kbd> : fonce sur l'ennemi le plus proche quand ton tireur est prêt."],
          ["Niveaux 3 à 6", "Reste près de ton tireur et engage dès que leur support utilise son contrôle."],
          ["Après 14:00", "Accompagne ton jungler pour mettre des balises et engager autour des objectifs."],
          ["Fin de partie", "Protège ton tireur : repousse loin de lui l'ennemi qui saute dessus."]
        ],
        adv: [
          ["0 à 2", "Arrive au niveau 2 en premier et lance Z-A sur l'ADC ennemi."],
          ["2 à 6", "Contrôle les buissons et cherche le [[trade]] quand ils sont mal placés."],
          ["6 à 14", "[[Roam]] mid avec le jungler : Z-A sur un mid sans Flash."],
          ["14+", "Engage sur l'objectif ou [[peel]] selon ta compo : R pour encaisser."]
        ]
      },
      waves: [
        ["Pour atteindre le niveau 2", "Laisse ton ADC [[farm]] la première vague, mais tape les sbires avec lui pour accélérer le niveau 2."],
        ["Après un engage réussi", "Fais [[crash]] la vague et rentrez acheter ensemble."],
        ["Avant un [[roam]]", "Laisse ton ADC sur une vague [[gelée|freeze]] ou à côté de sa tour."]
      ],
      spikes: {
        strong: "Niveau 2 (Z-A) et niveau 6 (R) : il peut forcer un [[all-in]] presque à chaque fois.",
        weak: "Contre les compos de [[poke]] et quand Z ou A sont en recharge.",
        list: [["Niveau 2", "Z-A : premier engage"], ["Niveau 6", "R : tu encaisses"], ["Premier objet", "Bouclier de groupe", 3190], ["Deux objets", "Protège le carry", 3109]]
      },
      matchups: {
        hard: [
          ["Janna", "Son tornade et son repoussement annulent ton engage. Engage quand elle a utilisé son R."],
          ["Morgana", "Son bouclier bloque tes contrôles. Attends qu'elle l'ait lancé."],
          ["Braum", "Son bouclier bloque tes tirs alliés et son passif t'étourdit. Joue le [[trade]] court."],
          ["Zyra", "Ses plantes te [[poke]] avant que tu arrives. [[Farm]] les plantes avant d'engager."],
          ["Lux", "Sa [[poke]] et son bouclier gênent ton engage. Attends son immobilisation."]
        ],
        easy: [
          ["Sona", "Elle est fragile et sans fuite : Z-A la tue avec ton ADC."],
          ["Soraka", "Elle n'a pas de fuite : engage dès qu'elle soigne."],
          ["Yuumi", "Engage sur l'ADC qu'elle accompagne : il est seul."],
          ["Senna", "Elle est lente : Z-A la met hors de combat."],
          ["Nami", "Sa bulle se voit venir : engage après son lancer."]
        ]
      },
      synergy: [
        ["Kalista", "Son R te projette sur l'ennemi : tu enchaînes Z-A en arrivant."],
        ["Yasuo", "Tes projections lancent son ultime."],
        ["Samira", "Tes contrôles l'aident à charger son style."],
        ["Draven", "Ton engage précoce et ses haches tuent un ennemi au niveau 2."]
      ],
      builds: [
        ["Contre une compo de [[poke]]", [3107], "Rédemption soigne ton équipe pendant les échanges à distance."],
        ["Contre un ADC à auto-attaques", [3110], "Cœur gelé réduit sa vitesse d'attaque."],
        ["Contre trop de contrôles", [3111], "Sandales de Mercure pour rester actif."],
        ["Contre beaucoup de soins", [3075], "Cotte épineuse applique l'anti-soin."]
      ],
      teamfight: "Engage sur la cible principale avec Z-A quand ton équipe est prête, puis R pour encaisser. Si l'ennemi plonge ton ADC, utilise plutôt Z pour repousser le plongeur et A pour l'arrêter.",
      mistakes: {
        deb: [
          ["Lancer <kbd>A</kbd> avant <kbd>Z</kbd>", "Le coup de tête repousse l'ennemi hors de la zone : <kbd>Z</kbd> d'abord, puis <kbd>A</kbd>."],
          ["Pousser l'ennemi vers ses alliés", "Place-toi d'abord pour le pousser vers ton équipe."],
          ["Engager sans ton tireur", "Vérifie que ton tireur peut suivre avant de foncer."]
        ],
        adv: [
          ["Z sur un ADC avec dash", "Attends qu'il ait utilisé sa mobilité."],
          ["E gâché en ligne", "Garde E pour l'étourdissement supplémentaire."],
          ["R tardif", "Active-le dès que l'ennemi riposte."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester loin de toi et te taper avec des sorts.", "Engage quand leur sort principal est en recharge."],
          ["Ils vont attendre que ton combo soit utilisé pour attaquer.", "Recule quand <kbd>Z</kbd> et <kbd>A</kbd> sont en recharge."]
        ],
        adv: [
          ["Ils jouent [[poke]] et [[disengage]].", "Rédemption et attends l'erreur."],
          ["Ils te [[kite]] avec des ralentissements.", "Flash-A pour fermer la distance."]
        ]
      },
      compact: {
        deb: {
          early: ["Z puis A tout de suite", "Niveau 2 : engage", "Reste près du tireur"],
          mid: ["Balises avec ton jungler", "Engage sur objectif"],
          late: ["Protège ton tireur", "R au début du combat"],
          keys: ["Z puis A", "Pousse vers ton équipe", "R pour encaisser"]
        },
        adv: {
          early: ["Z-A au niveau 2", "Contrôle les buissons", "Engage après leur CC"],
          mid: ["Roam mid avec jungler", "Insec vers ton ADC"],
          late: ["Engage ou peel", "R pour absorber"],
          keys: ["A pendant la ruée", "E pour triple CC", "Rédemption contre poke"]
        }
      }
    }
  }
};
