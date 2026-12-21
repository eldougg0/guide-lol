export default {
  id: 'Orianna',
  roles: {
    mid: {
      identity: {
        deb: "Orianna est une <b>magicienne</b> qui contrôle une <b>sphère</b>. Elle l'envoie dans une zone <kbd>A</kbd>, la fait exploser <kbd>Z</kbd> ou l'attache à un allié pour le protéger <kbd>E</kbd>. Son ultime <kbd>R</kbd> <b>attire</b> tous les ennemis autour de la sphère : un des meilleurs ultimes de combat.",
        adv: "Mage de contrôle : tous ses sorts partent de la sphère. «Ordre : Attaque» la déplace, «Ordre : Dissonance» [[slow]] et accélère, «Ordre : Protection» [[shield]] et résistances sur un allié. «Ordre : Onde de choc» attire tout autour de la sphère. Sa [[win condition]] : [[poke]] en ligne, puis R sur plusieurs ennemis via un allié qui [[engage]]."
      },
      spells: {
        P: {
          deb: ["Tes attaques font plus de dégâts quand tu tapes la même cible plusieurs fois.", "Changer de cible sans arrêt : reste sur la même pour cumuler."],
          adv: ["«Remontoir» : dégâts magiques sur les autos, cumulables sur la même cible. Pense aux autos en ligne.", "Oublier les autos dans les échanges : attaque entre deux sorts."],
          kw: ["Tes attaques plus fortes", "Même cible plusieurs fois"]
        },
        A: {
          deb: ["Tu envoies ta sphère vers une zone ; elle fait des dégâts sur son passage et reste là. Tous tes autres sorts partent de la sphère.", "Laisser la sphère loin de l'action : garde-la près des ennemis."],
          adv: ["«Ordre : Attaque» : déplacement de la sphère, dégâts dégressifs par cible. Ton [[poke]] et ton positionnement de sphère.", "Sphère derrière toi en ligne : pas de menace, place-la devant."],
          kw: ["A : envoie la sphère", "Tout part de la sphère"]
        },
        Z: {
          deb: ["La sphère explose : dégâts autour d'elle, tes alliés accélèrent et les ennemis ralentissent.", "La lancer quand la sphère est loin des ennemis : approche-la d'abord."],
          adv: ["«Ordre : Dissonance» : dégâts de zone, [[MS]] alliée, [[slow]] ennemi. A → Z pour le [[poke]], ou Z pour fuir.", "Z sans ennemi à portée : mana perdu, garde-le pour le harcèlement."],
          kw: ["Z : explosion de la sphère", "Ralentit et accélère"]
        },
        E: {
          deb: ["La sphère s'attache à un allié (ou toi) : il reçoit un bouclier et devient plus solide. Les ennemis sur son trajet prennent des dégâts.", "La garder sur toi quand ton allié entre dans le combat : mets-la sur lui."],
          adv: ["«Ordre : Protection» : [[shield]], résistances, dégâts sur le trajet. Sur l'allié qui [[engage]] (Malphite, Jarvan) : ton ultime part avec lui.", "E sur un allié loin du combat : mets-la sur celui qui entre."],
          kw: ["E : sphère sur un allié", "Bouclier et solide"]
        },
        R: {
          deb: ["Après un court délai, la sphère attire tous les ennemis proches vers elle et les blesse. Lance-la quand plusieurs ennemis sont autour.", "Le lancer sur un seul ennemi sans kill : garde-le pour plusieurs."],
          adv: ["«Ordre : Onde de choc» : [[CC]] de zone qui attire. Sphère sur l'allié qui [[engage]], puis R. Ou Flash + A pour la placer.", "R avec la sphère visible longtemps : ils s'éloignent, lance vite."],
          kw: ["R : attire autour", "Sur plusieurs ennemis"]
        }
      },
      links: {
        deb: "Sphère <kbd>A</kbd> sur l'ennemi, puis <kbd>Z</kbd>. Quand un allié fonce, <kbd>E</kbd> sur lui, puis <kbd>R</kbd> quand il arrive au milieu.",
        adv: "A → Z ([[poke]]). [[Engage]] : E sur l'allié → R. Sinon : A → R."
      },
      combos: [
        { n: 'Poke', k: 'A Z', deb: "Sphère, explosion.", adv: "A → Z." },
        { n: 'Engagement', k: 'E R', deb: "Sphère sur l'allié, ultime.", adv: "E allié → R." },
        { n: 'Fuite', k: 'E Z', deb: "Sphère sur toi, explosion pour courir.", adv: "E toi → Z." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Sphère et explosion sur le mage ennemi."],
          ["Niveaux 4 à 6", "Pousse la vague avec la sphère."],
          ["Niveau 6", "Ultime sur plusieurs ennemis."],
          ["Après 14:00", "Sphère sur l'allié qui fonce, puis ultime."]
        ],
        adv: [
          ["0 à 6", "[[Poke]] A + Z, [[prio]]."],
          ["6 à 14", "Suis ton jungler aux [[objectif]]."],
          ["14 à 25", "E + R avec ton [[engage]]."],
          ["25+", "R sur le groupe."]
        ]
      },
      waves: [
        ["Pour harceler", "Sphère et explosion sur le mage."],
        ["Pour bouger", "Pousse avec la sphère et va aider."],
        ["Contre un assassin", "Sphère sur toi pour le bouclier."]
      ],
      spikes: {
        strong: "Niveau 6, puis avec Écho de Luden.",
        weak: "Contre les assassins qui la rattrapent.",
        list: [["Niveau 6", "Attire tout"], ["Premier objet", "Gros dégâts", 6655], ["Deux objets", "Dégâts bonus", 4645], ["Trois objets", "Beaucoup d'AP", 3089]]
      },
      matchups: {
        hard: [
          ["Zed", "Ses ombres te tombent dessus. Sphère sur toi au moment de son ultime, et Zhonya."],
          ["Fizz", "Il esquive tes sorts et te rattrape. Sphère sur toi quand il saute."],
          ["Syndra", "Sa portée et sa poussée te tiennent loin. Harcèle de loin et attends tes alliés."],
          ["Leblanc", "Elle te tue d'un combo. Sphère sur toi quand elle entre."],
          ["Katarina", "Elle saute sur toi dans les combats. Ultime quand elle est entrée."]
        ],
        easy: [
          ["Viktor", "Ta sphère porte plus loin que ses sorts tôt : harcèle-le avec A puis Z."],
          ["Velkoz", "Il est fragile et lent : sphère et explosion quand il lance son rayon."],
          ["Lux", "Elle est fragile : harcèle-la quand sa racine est en recharge."],
          ["Ziggs", "Il est fragile : sphère sur lui quand il avance."],
          ["Malzahar", "Ta sphère brise sa coque : harcèle-le pour la casser souvent."]
        ]
      },
      synergy: [
        ["Malphite", "Sphère sur lui : son ultime t'amène au milieu, puis ton ultime."],
        ["JarvanIV", "Sphère sur lui : son saut et son arène, puis ton ultime."],
        ["MonkeyKing", "Sphère sur lui : il entre au milieu, ton ultime regroupe."],
        ["Amumu", "Son ultime fige les ennemis : ton ultime les touche tous."]
      ],
      builds: [
        ["Pour plus de dégâts", [6655], "Écho de Luden : ton harcèlement fait plus mal."],
        ["Pour finir les cibles", [4645], "Flamme-ombre : plus de dégâts aux cibles basses."],
        ["Contre des assassins", [3157], "Sablier de Zhonya."],
        ["Contre de la RM", [3135], "Bâton du vide."]
      ],
      teamfight: "Reste derrière ton équipe. Attache la sphère sur l'allié qui fonce, et lance l'ultime quand il arrive au milieu. Sinon, harcèle avec la sphère et protège ton tireur avec le bouclier.",
      mistakes: {
        deb: [
          ["Ultime sur un seul ennemi", "Garde-le pour plusieurs."],
          ["Sphère loin du combat", "Place-la près des ennemis."],
          ["Bouclier sur toi quand ton allié fonce", "Mets-le sur lui pour l'ultime."]
        ],
        adv: [
          ["R visible longtemps", "E sur l'allié qui [[engage]] : l'ultime part sans prévenir."],
          ["Oublier les autos", "Ta passive ajoute des dégâts."],
          ["Rester en ligne", "Suis ton jungler."]
        ]
      },
      enemy: {
        deb: [
          ["Ils ont des assassins.", "Sphère sur toi et Zhonya."],
          ["Ils jouent groupés.", "Ultime au milieu avec ton allié."]
        ],
        adv: [
          ["Ils ont du [[poke]].", "E pour te protéger."],
          ["Ils ont du [[dive]].", "R contre le [[dive]]."]
        ]
      },
      compact: {
        deb: {
          early: ["Sphère puis explosion", "Pousse avec la sphère", "Harcèle le mage"],
          mid: ["Ultime sur plusieurs", "Suis ton jungler"],
          late: ["Sphère sur l'allié qui fonce", "Ultime au milieu"],
          keys: ["A : envoie la sphère", "E : bouclier sur un allié", "R : attire autour"]
        },
        adv: {
          early: ["Poke A puis Z", "Prio de vague", "Luden en premier"],
          mid: ["Suis le jungler", "E sur l'engage"],
          late: ["R sur le groupe", "Zhonya contre dive"],
          keys: ["E sur Malphite ou Jarvan", "Z pour fuir", "Autos pour la passive"]
        }
      }
    }
  }
};
