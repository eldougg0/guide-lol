export default {
  id: 'Kassadin',
  roles: {
    mid: {
      identity: {
        deb: "Kassadin est <b>faible au début</b> et <b>très fort à la fin</b>. Son ultime <kbd>R</kbd> le <b>téléporte</b> à courte distance : plus tard, il peut l'utiliser plusieurs fois d'affilée pour sauter partout. Au début, il doit juste survivre et prendre ses sbires.",
        adv: "Assassin de [[scaling]] : «Pierre du Néant» réduit les dégâts magiques reçus, ce qui l'aide contre les mages. «Fissure» est un blink à coût croissant ; à partir des niveaux 11 puis 16, elle sert à [[engage]], [[roam]] et fuir sans arrêt. Sa [[win condition]] : survivre à la ligne, [[farm]], puis tuer la [[backline]] avec des Fissures enchaînées."
      },
      spells: {
        P: {
          deb: ["Tu prends moins de dégâts des sorts magiques et tu passes à travers les sbires et les champions.", "Penser que tu es solide contre les dégâts physiques : tu ne l'es pas."],
          adv: ["«Pierre du Néant» : réduction des dégâts magiques, traversée des unités. Tu gagnes en durée contre les mages, tu perds contre les assassins AD.", "Jouer pareil contre un AD : il te tue au contact."],
          kw: ["Moins de dégâts magiques", "Traverse les unités"]
        },
        A: {
          deb: ["Tu lances un orbe sur une cible. Il fait des dégâts, <b>interrompt</b> les sorts canalisés et te donne un bouclier contre la magie.", "Le lancer sur un sbire quand le mage va lancer un gros sort : garde-le pour l'interrompre."],
          adv: ["«Orbe du Néant» : ciblé, interruption des canalisations, [[shield]] magique. Ton [[farm]] sûr en ligne et ta défense contre le [[burst]] d'un mage.", "A gâchée sur un sbire avant leur combo : tu n'as plus de [[shield]] magique."],
          kw: ["A : orbe ciblé", "Bouclier magique"]
        },
        Z: {
          deb: ["Tes attaques font plus de dégâts. Active-le : ta prochaine attaque fait encore plus et te rend du mana.", "L'oublier : il te rend du mana pour tenir en ligne."],
          adv: ["«Lame éthérée» : dégâts magiques sur autos, actif qui rend du mana. Sers-t'en pour [[last hit]] les sbires et rester en ligne.", "Spam des autres sorts sans Z : tu manques de mana en ligne."],
          kw: ["Z : attaque renforcée", "Rend du mana"]
        },
        E: {
          deb: ["Quand des sorts sont lancés près de toi, il se charge. Quand il est prêt, tu ralentis et blesses en cône devant toi.", "Le lancer de trop loin : la portée est courte."],
          adv: ["«Pulsation» : se charge avec les sorts lancés à proximité, cône de [[slow]]. Après R, sert à tenir la cible.", "E avant R : la cible est hors de portée du cône."],
          kw: ["E : cône", "Ralentit devant toi"]
        },
        R: {
          deb: ["Tu te téléportes à côté. Si tu le relances vite, il fait plus de dégâts mais coûte plus de mana. Au début, garde-le pour fuir.", "Le lancer plusieurs fois au début : tu n'as plus de mana."],
          adv: ["«Fissure» : blink court, cumul de dégâts et de coût. Avant le niveau 11 : fuite. Après le 16 : [[engage]], [[roam]] et poursuite en chaîne.", "R tôt au contact du mage : il te tue après."],
          kw: ["R : téléportation", "Relance : plus fort"]
        }
      },
      links: {
        deb: "Au début, <kbd>A</kbd> et <kbd>Z</kbd> pour prendre tes sbires. Plus tard, <kbd>R</kbd> sur l'ennemi, <kbd>E</kbd> pour le ralentir, <kbd>A</kbd>, <kbd>Z</kbd>.",
        adv: "R → E → A → Z → R pour suivre ou sortir. Contre un [[burst]] magique, A d'abord pour le [[shield]]."
      },
      combos: [
        { n: 'Burst', k: 'R E A Z', deb: "Téléporte, cône, orbe, attaque.", adv: "R, E, A, Z." },
        { n: 'Défense', k: 'A', deb: "Orbe pour le bouclier.", adv: "A avant leur [[burst]] magique." },
        { n: 'Poursuite', k: 'R R', deb: "Téléporte deux fois.", adv: "R en chaîne (coût croissant)." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 5", "Prends tes sbires avec <kbd>A</kbd> et <kbd>Z</kbd>. Ne te bats pas."],
          ["Niveaux 6 à 10", "Ultime pour fuir, et pour finir un ennemi bas."],
          ["Niveau 11", "Tu peux te téléporter plus souvent : aide les autres lignes."],
          ["Niveau 16", "Tu es très fort : saute sur leur carry."]
        ],
        adv: [
          ["0 à 6", "[[Farm]] sûr, évite les [[trade]]."],
          ["6 à 11", "[[Farm]], R en fuite."],
          ["11 à 16", "[[Roam]] et [[pick]]."],
          ["16+", "R en chaîne sur la [[backline]]."]
        ]
      },
      waves: [
        ["Au début", "Laisse la vague venir vers ta tour : tu es en sécurité."],
        ["Après le niveau 6", "Tue la vague avec E sur les sbires."],
        ["Pour [[roam]]", "Pousse, puis R par-dessus les murs."]
      ],
      spikes: {
        strong: "Niveau 16, puis à trois objets.",
        weak: "Niveaux 1 à 6 contre les champions qui te harcèlent.",
        list: [["Niveau 6", "Téléportation"], ["Premier objet", "Plus de mana", 3003], ["Niveau 11", "Téléportation plus souvent"], ["Deux objets", "Gros dégâts", 3100]]
      },
      matchups: {
        hard: [
          ["Naafiri", "Ses dégâts sont physiques : ta passive ne te protège pas, et sa meute te bat au contact tôt. [[Farm]] sous ta tour avec A et Z, et garde R pour fuir son saut."],
          ["Zed", "Physique et très fort avant tes niveaux clés. Prends tes sbires de loin avec A, et achète Sablier de Zhonya pour son ultime."],
          ["Pantheon", "Il te harcèle au contact et t'étourdit. Reste loin des sbires de devant, et prends les sbires à Z quand il a lancé sa lance."],
          ["Qiyana", "Ses dégâts physiques et son immobilisation te punissent tôt. Évite les murs et les buissons quand elle a son ultime."],
          ["Tristana", "Elle pousse fort et te harcèle de loin. Prends ce que tu peux à A, et attends le niveau 11."]
        ],
        easy: [
          ["Syndra", "Ses dégâts sont magiques : ta passive et ton bouclier de A les réduisent. Fonce après son étourdissement raté."],
          ["Lux", "Magique et fragile : orbe pour le bouclier, puis R sur elle après son immobilisation."],
          ["Malzahar", "Ton orbe interrompt son ultime : garde A pour ce moment."],
          ["Velkoz", "Son ultime est canalisé : orbe pour l'interrompre."],
          ["Xerath", "Il ne peut pas fuir et ses sorts sont magiques : R sur lui après le niveau 6."]
        ]
      },
      synergy: [
        ["Shen", "Son ultime te protège quand tu plonges sur leur [[backline]]."],
        ["Lulu", "Son ultime te garde en vie au milieu de leur équipe."],
        ["Amumu", "Il immobilise leur groupe : tu sautes sur le carry sans riposte."],
        ["Galio", "Son ultime te suit quand tu plonges."]
      ],
      builds: [
        ["Contre des assassins AD", [3157], "Sablier de Zhonya : intouchable pendant leur [[burst]], ta passive ne les réduit pas."],
        ["Contre de la RM", [3135], "Bâton du vide : tes sorts traversent leur résistance."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : tu tues la [[backline]] en un passage."],
        ["Pour tenir en ligne", [3003], "Bâton de l'archange : plus de mana pour tes téléportations."]
      ],
      teamfight: "Attends que leur équipe ait lancé ses sorts. Téléporte-toi sur leur carry, cône, orbe, attaque, puis téléporte-toi dehors. Plusieurs téléportations d'affilée coûtent cher : garde du mana pour sortir.",
      mistakes: {
        deb: [
          ["Te battre avant le niveau 6", "Tu perds : prends tes sbires et attends."],
          ["Téléportations d'affilée au début", "Ton mana disparaît : une seule pour fuir."],
          ["Gâcher l'orbe sur un sbire", "Garde-le pour le bouclier contre leur gros sort."]
        ],
        adv: [
          ["Plonger avant leurs sorts", "Attends qu'ils les aient lancés."],
          ["Oublier le mana de sortie", "Chaque R coûte plus cher : garde de quoi repartir."],
          ["Combattre un assassin AD au contact", "Ta passive ne t'aide pas : Zhonya et recul."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont te harceler tôt.", "Reste près de ta tour et prends tes sbires à A."],
          ["Ils vont t'immobiliser quand tu sautes.", "Saute après leur sort."]
        ],
        adv: [
          ["Ils ont des assassins AD.", "Zhonya, et pas de plongée sans vision."],
          ["Ils ont beaucoup de [[CC]].", "Attends qu'il soit utilisé avant R."]
        ]
      },
      compact: {
        deb: {
          early: ["Prends tes sbires", "Ne te bats pas", "Reste près de la tour"],
          mid: ["Ultime pour fuir", "Aide les autres lignes"],
          late: ["Saute sur leur carry", "Téléporte plusieurs fois"],
          keys: ["A : bouclier", "Z : rend du mana", "R : téléportation"]
        },
        adv: {
          early: ["Farm sûr", "A contre le burst", "Évite les trade"],
          mid: ["Archange en premier", "Roam au niveau 11"],
          late: ["R en chaîne", "Backline au niveau 16"],
          keys: ["Pierre du Néant", "Zhonya contre burst", "E après R"]
        }
      }
    }
  }
};
