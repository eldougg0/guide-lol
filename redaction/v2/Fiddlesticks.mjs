export default {
  id: 'Fiddlesticks',
  roles: {
    jungle: {
      identity: {
        deb: "Fiddlesticks est un épouvantail démoniaque. Il <b>fait peur</b> à ses ennemis avec <kbd>A</kbd> : ils s'enfuient sans pouvoir rien faire. Son ultime <kbd>R</kbd> le fait apparaître d'un coup au milieu des ennemis avec une <b>nuée de corbeaux</b>. Il a des épouvantails qui ressemblent à lui pour tromper l'ennemi.",
        adv: "Jungler AP d'[[engage]] de zone : «Rafale de corbeaux» se canalise puis téléporte au centre d'un groupe, «Terreur» devient plus forte s'il frappe sans être vu, «Moisson fructueuse» draine et finit les cibles basses. «Épouvantable épouvantail» remplace la relique par des Effigies qui imitent Fiddlesticks. Sa [[win condition]] : arriver invisible dans le brouillard avant un [[teamfight]], R sur 3+ ennemis, puis Z pour tout drainer."
      },
      route: {
        path: ['blue', 'gromp', 'wolf', 'rap', 'red', 'krug', 'scut'],
        deb: "Fiddlesticks commence au Blue et fait toute sa jungle. Son <kbd>Z</kbd> draine plusieurs monstres à la fois et le soigne.",
        adv: "[[Full clear]] Blue → Red : le drain du Z fait le [[clear]] des camps groupés et le [[sustain]]. Peu de [[gank]] avant 6, sauf sur une ligne poussée avec du [[CC]] allié."
      },
      spells: {
        P: {
          deb: ["Tu poses des <b>épouvantails</b> qui ressemblent à toi, à la place des balises jaunes. L'ennemi ne sait pas si c'est toi ou un épouvantail.", "Les poser au hasard : mets-les dans les buissons où tu passes, pour cacher tes vrais déplacements."],
          adv: ["«Épouvantable épouvantail» : les Effigies remplacent la relique et imitent Fiddlesticks (le vrai et les faux sont identiques pour l'ennemi). Elles donnent aussi de la vision.", "Laisser les Effigies en recharge : tu perds vision et bluff au moment clé."],
          kw: ["Épouvantails : vision et bluff", "Imitent ton apparence"]
        },
        A: {
          deb: ["Tu fais <b>peur</b> à un ennemi : il s'enfuit loin de toi sans contrôle. Si tu le touches avec un sort sans qu'il te voie, il a peur aussi.", "Le lancer trop tôt : garde-le pour empêcher l'ennemi de te frapper."],
          adv: ["«Terreur» : peur ciblée (dégâts en % de PV actuels) ; tout sort lancé depuis le brouillard applique aussi la peur. Avec R, arriver invisible et lancer E ou Z fait peur au groupe.", "A en ouverture d'un [[skirmish]] alors que ton Z n'est pas lancé : la cible s'enfuit hors du drain."],
          kw: ["A : fait peur", "Invisible : peur gratuite"]
        },
        Z: {
          deb: ["Tu <b>aspires la vie</b> des ennemis proches pendant quelques secondes : ça fait des dégâts et te soigne. À la fin, les ennemis bas prennent un gros coup final.", "Bouger trop loin : le drain se coupe si les ennemis sortent de la zone."],
          adv: ["«Moisson fructueuse» : canalisation de drain en zone ([[sustain]] et dégâts), coup final bonus sur cibles basses. Ton [[clear]] et ton principal outil de dégâts en [[teamfight]].", "Z lancé quand ils peuvent fuir : ils sortent et le drain s'arrête."],
          kw: ["Z : aspire la vie", "Reste dans leur groupe"]
        },
        E: {
          deb: ["Tu donnes un coup de faux en zone : les ennemis sont ralentis. Ceux au <b>centre</b> ne peuvent plus lancer de sorts.", "Toucher avec le bord : le centre de la zone empêche les sorts."],
          adv: ["«Fauchaison» : zone de [[slow]], silence au centre. Coupe un Flash ou un dash de sortie pendant ton drain.", "E au hasard : sans le centre, pas de silence."],
          kw: ["E : ralentit", "Centre : plus de sorts"]
        },
        R: {
          deb: ["Tu te concentres quelques secondes, puis tu <b>apparais</b> à l'endroit visé avec une nuée de corbeaux qui blesse tout autour de toi. Lance-le depuis un endroit où les ennemis ne te voient pas.", "Le lancer devant eux : ils voient l'animation et s'écartent."],
          adv: ["«Rafale de corbeaux» : canalisation puis blink, dégâts de zone par seconde. Lance-le depuis le brouillard ; avec Ceinture-roquette ou Flash pendant la canalisation, tu arrives encore plus loin.", "Canalisation visible par une balise : ils s'écartent avant l'arrivée."],
          kw: ["R : apparaît chez eux", "Depuis le brouillard"]
        }
      },
      links: {
        deb: "Cache-toi dans le brouillard, lance ton ultime <kbd>R</kbd>, apparais au milieu d'eux. Coup de faux <kbd>E</kbd> (ils ont peur car ils ne te voyaient pas), puis aspire leur vie avec <kbd>Z</kbd>. Ta peur <kbd>A</kbd> repousse celui qui te frappe.",
        adv: "R depuis le brouillard → E (silence au centre + peur d'invisibilité) → Z (drain) → A sur la menace principale. Les Effigies maquillent ta position avant le R."
      },
      combos: [
        { n: 'Arrivée', k: 'R E Z', deb: "Ultime <kbd>R</kbd> caché, coup de faux <kbd>E</kbd>, puis aspiration <kbd>Z</kbd>.", adv: "R hors vision, E (peur + silence), Z." },
        { n: 'Flash ultime', k: 'R FL E Z', deb: "Pendant l'ultime, Flash pour arriver plus loin.", adv: "Flash pendant la canalisation de R." },
        { n: 'Gank', k: 'A E Z', deb: "Peur <kbd>A</kbd>, coup de faux <kbd>E</kbd>, aspiration <kbd>Z</kbd>.", adv: "A (peur), E ([[slow]]), Z (drain)." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Blue, puis fais tous tes camps. Aspire plusieurs monstres à la fois."],
          ["Niveaux 3 à 5", "Aide une ligne seulement si l'ennemi est très avancé."],
          ["Niveau 6", "Ton ultime : cache-toi près d'une ligne et apparais sur eux."],
          ["Après 14:00", "Cache-toi près des objectifs et attends qu'ils se regroupent."]
        ],
        adv: [
          ["0 à 6", "[[Full clear]], Effigies dans la rivière."],
          ["6 à 14", "R depuis le brouillard sur la [[Botlane|botlane]] et le mid."],
          ["14 à 25", "Ceinture-roquette ou Zhonya, R sur les objectifs."],
          ["25+", "Attends le [[teamfight]], R sur leur [[backline]]."]
        ]
      },
      pathing: [
        ["Avant le niveau 6", "Fais tes camps ; [[gank]] seulement une ligne poussée avec un allié qui immobilise."],
        ["Après le niveau 6", "Va près de la [[Botlane|botlane]] ou du mid quand deux ennemis sont proches."],
        ["Avant un objectif", "Pose une Effigie dans la rivière et cache-toi dans le brouillard."]
      ],
      spikes: {
        strong: "Niveau 6 et en [[teamfight]] groupé.",
        weak: "Niveaux 1 à 5, et contre les balises de contrôle.",
        list: [["Niveau 6", "R : arrivée"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Survit dans le groupe", 3157], ["Trois objets", "Énormes dégâts", 3089]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il [[invade]] tôt et gagne les duels avant ton 6. Laisse les camps proches de lui et [[track]]-le."],
          ["XinZhao", "Sa charge te frappe pendant ton drain et il gagne tôt. Évite son côté avant 6."],
          ["Kindred", "Elle vole tes camps et son ultime annule ton combo. Joue sur le côté opposé."],
          ["Nidalee", "Elle [[invade]] et te [[poke]] avec ses lances. Reste près de tes alliés."],
          ["Graves", "Il [[invade]] tôt et sa fumée te révèle mal. Laisse-lui un camp plutôt que de combattre."]
        ],
        easy: [
          ["Amumu", "Il est lent et doit être au contact : ta peur le repousse hors de ton drain, puis Z."],
          ["MasterYi", "Il s'engage au contact : A pour lui faire peur, puis Z."],
          ["Karthus", "Il [[farm]] seul : arrive invisible avec R sur lui."],
          ["Shyvana", "Elle n'a pas de [[CC]] fiable : ta peur l'empêche de te frapper."],
          ["Udyr", "Il doit être au contact : peur, puis drain."]
        ]
      },
      synergy: [
        ["Amumu", "Son étourdissement de zone : tu arrives et tu draines un groupe immobile."],
        ["Orianna", "Son ultime regroupe : ton R tombe au centre."],
        ["Malphite", "Son ultime les projette : ton drain touche tout le monde."],
        ["Rumble", "Son ultime au sol ralentit le groupe : ils restent dans ta zone de drain jusqu'au coup final."]
      ],
      builds: [
        ["Contre des assassins", [3157], "Sablier de Zhonya : pendant ton drain au milieu d'eux, tu survis à leur [[burst]]."],
        ["Contre des tanks", [3135], "Bâton du vide : perce leur résistance pendant le drain."],
        ["Contre des soigneurs", [3165], "Morellonomicon : l'anti-soin passe à chaque tic de drain."],
        ["Pour plus de dégâts", [3089], "Coiffe de Rabadon : chaque seconde de drain et de corbeaux fait plus mal."]
      ],
      teamfight: "Cache-toi dans le brouillard sur le côté. Quand leur équipe est groupée, R au centre, E pour le silence, Z pour drainer, Zhonya si tu es [[focus]].",
      mistakes: {
        deb: [
          ["Lancer l'ultime devant eux", "Ils voient l'animation : lance-le depuis un endroit caché."],
          ["Bouger pendant l'aspiration", "Elle se coupe si les ennemis sortent : reste au milieu d'eux."],
          ["Aider avant le niveau 6", "Tu es faible : fais tes camps."]
        ],
        adv: [
          ["R dans la vision d'une balise", "Ils s'écartent avant ton arrivée : contourne ou retire la balise."],
          ["A en premier", "La cible s'enfuit hors du drain : garde A pour le plongeur."],
          ["Oublier les Effigies", "Elles cachent ta position : pose-les dans la rivière."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont poser des balises rouges.", "Contourne-les pour lancer ton ultime."],
          ["Ils vont se séparer.", "Attends qu'ils se regroupent autour d'un objectif."]
        ],
        adv: [
          ["Ils ont beaucoup de [[CC]].", "Zhonya, et entre après leur [[engage]]."],
          ["Ils [[invade]] avant ton 6.", "[[Track]] leur jungler et laisse les camps contestés."]
        ]
      },
      compact: {
        deb: {
          early: ["Blue puis tous les camps", "Aspire plusieurs monstres", "Pas d'aide avant 6"],
          mid: ["Ultime depuis le brouillard", "Aide bas et mid"],
          late: ["Cache-toi aux objectifs", "Ultime sur leur groupe"],
          keys: ["A : peur", "Z : aspire la vie", "R : caché d'abord"]
        },
        adv: {
          early: ["Full clear au drain", "Effigies dans la rivière", "Gank si CC allié"],
          mid: ["R hors vision", "Liandry en premier"],
          late: ["R sur la backline", "Zhonya dans le groupe"],
          keys: ["Flash pendant R", "E centre : silence", "A sur le plongeur"]
        }
      }
    }
  }
};
