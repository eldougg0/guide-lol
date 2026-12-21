export default {
  id: 'Tryndamere',
  roles: {
    top: {
      identity: {
        deb: "Tryndamere est un <b>barbare enragé</b>. Ses coups remplissent sa <b>fureur</b>, qui augmente ses chances de critique. Il se soigne en dépensant sa fureur <kbd>A</kbd>, tourbillonne pour avancer <kbd>E</kbd>, et son ultime <kbd>R</kbd> l'empêche de <b>mourir</b> pendant quelques secondes.",
        adv: "Duelliste de [[split push]] : «Vague de violence» transforme la fureur en critique. «Soif de sang» donne de l'AD selon les PV manquants et se soigne. «Moquerie» réduit l'AD proche et [[slow]] ceux de dos. «Balafre» est un dash dont la recharge baisse à chaque critique. «Rage inépuisable» : impossible de mourir 5 secondes. Sa [[win condition]] : [[split push]] et duels gagnés avec R."
      },
      spells: {
        P: {
          deb: ["Chaque coup remplit ta fureur. Plus elle est haute, plus tu fais de coups critiques.", "Rentrer avec une jauge vide : frappe les sbires pour la remplir avant l'échange."],
          adv: ["«Vague de violence» : fureur = critique. Garde-la haute avant le combat.", "Dépenser toute la fureur en soin hors combat : garde-la pour le critique."],
          kw: ["Fureur : coups critiques", "Remplis-la avant"]
        },
        A: {
          deb: ["Tu fais plus de dégâts quand tu es blessé. Active-le pour te soigner avec ta fureur.", "Te soigner pendant ton ultime : soigne-toi à la fin de l'ultime."],
          adv: ["«Soif de sang» : AD selon PV manquants, soin selon la fureur. Lance-le à la fin de R.", "A tôt dans le combat : garde-la pour la fin."],
          kw: ["A : soin à la fureur", "À la fin de l'ultime"]
        },
        Z: {
          deb: ["Un cri qui réduit les dégâts d'attaque des ennemis proches. Ceux qui te tournent le dos sont ralentis.", "La lancer face à eux pour ralentir : lance-la quand ils fuient."],
          adv: ["«Moquerie» : réduction d'AD, [[slow]] sur les dos tournés. Poursuite et duel.", "Z face à l'ennemi : elle ralentit seulement s'il fuit."],
          kw: ["Z : ralentit ceux qui fuient", "Quand ils tournent le dos"]
        },
        E: {
          deb: ["Tu tourbillonnes vers un endroit et blesses ceux sur le chemin. Chaque critique réduit sa recharge.", "Engager avec E sans fuite : garde-le pour sortir après ton ultime."],
          adv: ["«Balafre» : dash, recharge réduite par critique. Ton engage et ta fuite.", "E gaspillé en farm : garde-le pour un duel."],
          kw: ["E : tourbillon", "Garde-le pour sortir"]
        }
        ,
        R: {
          deb: ["Pendant cinq secondes, tu ne peux pas mourir. Lance-le quand ta vie est très basse, puis soigne-toi à la fin.", "Le lancer trop tôt : attends d'être presque mort."],
          adv: ["«Rage inépuisable» : PV min 1, fureur remplie. Puis A pour te soigner.", "R sans A prête : tu meurs à la fin, garde A."],
          kw: ["R : impossible de mourir", "Puis soigne-toi"]
        }
      },
      links: {
        deb: "Remplis ta fureur sur les sbires, <kbd>E</kbd> sur l'ennemi, attaque. Quand il fuit, <kbd>Z</kbd>. Presque mort : <kbd>R</kbd>, puis <kbd>A</kbd>.",
        adv: "Fureur pleine → E → autos → Z sur la fuite. R à bas PV → A à la fin."
      },
      combos: [
        { n: 'Duel', k: 'E AA Z', deb: "Tourbillon, coups, cri.", adv: "E → autos critiques → Z." },
        { n: 'Survie', k: 'R A', deb: "Invincible, soin.", adv: "R → autos → A à la fin." },
        { n: 'Fuite', k: 'E', deb: "Tourbillon loin.", adv: "E par-dessus un mur fin." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Remplis ta fureur et échange."],
          ["Niveaux 4 à 6", "Pousse et prends des plaques."],
          ["Niveau 6", "Duel avec l'ultime."],
          ["Après 14:00", "Pousse sur le côté et prends les tours."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] à fureur pleine, [[freeze]] si besoin."],
          ["6 à 14", "R + [[tower dive]], [[split push]]."],
          ["14 à 25", "[[Split push]] et tours."],
          ["25+", "[[Split push]] ou [[flank]] sur la [[backline]]."]
        ]
      },
      waves: [
        ["Pour échanger", "Fureur pleine avant d'engager."],
        ["Pour pousser", "Pousse et prends des plaques."],
        ["Contre un adversaire plus fort", "Laisse la vague à ta tour."]
      ],
      spikes: {
        strong: "Niveau 6 et deux objets.",
        weak: "Contre les tanks et les aveuglements.",
        list: [["Niveau 6", "Impossible de mourir"], ["Premier objet", "Gros dégâts", 6676], ["Deux objets", "Critiques forts", 3031], ["Trois objets", "Vitesse", 3046]]
      },
      matchups: {
        hard: [
          ["Malphite", "Son armure bloque tes critiques. Pousse et évite ses échanges."],
          ["Teemo", "Il t'aveugle. Attaque après sa fléchette."],
          ["Jax", "Il esquive tes coups. Attends la fin de son esquive."],
          ["Shen", "Il bloque tes coups. Attends la fin de son refuge."],
          ["Kennen", "Il t'étourdit de loin. Engage avec E sur lui."]
        ],
        easy: [
          ["Nasus", "Il est lent tôt : pousse et échange."],
          ["Yorick", "Il est lent : tourbillon et duel."],
          ["Sion", "Il est lent : duel au niveau 6."],
          ["Kayle", "Elle est faible tôt : écrase-la."],
          ["Singed", "Il court : cri pour le ralentir."]
        ]
      },
      synergy: [
        ["Lulu", "Son ultime et le tien : intuable."],
        ["Soraka", "Elle te soigne à la fin de ton ultime."],
        ["Ivern", "Son bouclier prolonge ton duel."],
        ["Zilean", "Son ultime te ramène après le tien."]
      ],
      builds: [
        ["Pour les dégâts", [6676], "Percepteur : finit les cibles basses."],
        ["Pour les critiques", [3031], "Lame d'infini : critiques forts."],
        ["Pour le split push", [3046], "Danseur fantôme : vitesse et duel."],
        ["Contre des tanks", [3036, 3026], "Dominik et Ange gardien."]
      ],
      teamfight: "Pousse sur le côté pendant que ton équipe tient. Si tu rejoins, contourne et tourbillonne sur leur carry. Ultime quand tu es presque mort, puis soin.",
      mistakes: {
        deb: [
          ["Ultime trop tôt", "Tu meurs à la fin : attends d'être presque mort."],
          ["Soin pendant l'ultime", "Il est perdu : soigne-toi à la fin."],
          ["Engager à fureur vide", "Pas de critique : remplis-la d'abord."]
        ],
        adv: [
          ["Combat à cinq", "Ta force est le [[split push]]."],
          ["Z face à l'ennemi", "Pas de ralentissement : attends qu'il fuie."],
          ["E sans fuite prévue", "Tu restes coincé : garde-le pour sortir."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont t'aveugler.", "Attends la fin de l'aveuglement."],
          ["Ils ont des tanks.", "Achète Dominik et pousse sur le côté."]
        ],
        adv: [
          ["Ils ont du [[CC]].", "Ils t'arrêtent avant l'ultime : Sandales ou Ange gardien."],
          ["Ils ont du [[burst]].", "R au bon moment, puis A."]
        ]
      },
      compact: {
        deb: {
          early: ["Remplis ta fureur", "Échange à jauge pleine", "Pousse et plaques"],
          mid: ["Duel avec l'ultime", "Pousse sur le côté"],
          late: ["Prends les tours", "Ultime puis soin"],
          keys: ["A : soin à la fureur", "E : tourbillon", "R : impossible de mourir"]
        },
        adv: {
          early: ["Trade fureur pleine", "Freeze si besoin", "E en duel"],
          mid: ["R et tower dive", "Percepteur en premier"],
          late: ["Split push", "Flank sur la backline"],
          keys: ["Critiques réduisent E", "A après R", "Z sur les dos"]
        }
      }
    }
  }
};
