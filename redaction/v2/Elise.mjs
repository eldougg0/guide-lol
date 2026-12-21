export default {
  id: 'Elise',
  roles: {
    jungle: {
      identity: {
        deb: "Elise est une reine araignée qui a <b>deux formes</b>. Son <kbd>R</kbd> change de forme (pas d'ultime classique) : en <b>humaine</b>, elle attaque de loin et étourdit avec son cocon <kbd>E</kbd> ; en <b>araignée</b>, elle bondit sur l'ennemi avec ses petites araignées. Elle est très forte tôt pour aider les lignes.",
        adv: "Jungler AP de [[gank]] tôt : six sorts répartis sur deux formes via «Forme arachnéenne». le Cocon ([[stun]] en [[skillshot]]) ouvre chaque [[gank]], la forme araignée enchaîne la Morsure (dash) et la Frénésie (AS). La Suspension la rend non ciblable et sert à esquiver ou à faire tirer la tour sur ses araignées. Sa [[win condition]] : [[gank]] et [[dive]] aux niveaux 3-8 pour faire [[snowball]] ses lignes avant que les autres junglers ne scalent."
      },
      route: {
        path: ['red', 'krug', 'rap', 'gank:top', 'wolf', 'blue', 'gromp', 'scut'],
        deb: "Elise commence au Red, fait trois camps, puis va tout de suite aider une ligne au niveau 3. Elle revient ensuite finir sa jungle.",
        adv: "Trois camps puis [[gank]] niveau 3 (Cocon + forme araignée), ou [[full clear]] si aucune lane n'est gankable. Ne perds pas ton [[tempo]] : chaque minute sans [[gank]] réduit son avantage."
      },
      spells: {
        P: {
          deb: ["Quand tes sorts humains touchent un ennemi, une petite araignée attend. En forme araignée, elles sortent et attaquent avec toi.", "Passer en araignée sans avoir touché de sort humain : tu as moins d'araignées."],
          adv: ["«Reine araignée» : chaque sort humain qui touche ajoute une araignée en réserve ; en forme araignée, elles combattent et la tour les cible en premier. Ouvre toujours en humaine avant de transformer.", "Transformer trop tôt : moins d'araignées, moins de dégâts et pas de bouclier contre la tour."],
          kw: ["Sorts humains : araignées", "Humaine puis araignée"]
        },
        A: {
          deb: ["<b>Humaine</b> : tu lances du poison sur un ennemi, il prend des dégâts selon sa vie. <b>Araignée</b> : tu bondis sur l'ennemi et tu le mords.", "En araignée, garder la morsure pour la fin : utilise-la pour rejoindre l'ennemi."],
          adv: ["«Neurotoxine/Morsure venimeuse» : humaine = % PV actuels (fort à l'ouverture) ; araignée = dash ciblé + % PV manquants (fort pour finir). Ouvre avec Neurotoxine, finis avec Morsure.", "Morsure en ouverture : elle fait peu sur une cible pleine de vie."],
          kw: ["Humaine : poison", "Araignée : bondit"]
        },
        Z: {
          deb: ["<b>Humaine</b> : tu lâches une araignée qui court vers l'ennemi et explose. <b>Araignée</b> : toi et tes araignées tapez beaucoup plus vite.", "Lâcher l'araignée explosive à travers les sbires : elle explose sur le premier."],
          adv: ["«Araignée explosive/Frénésie symbiotique» : humaine = projectile qui suit, araignée = AS + vol de vie pour toi et tes araignées. Frénésie en fin de combo, quand tes araignées sont au contact.", "Frénésie en arrivant : elle se termine avant que tu sois au contact."],
          kw: ["Humaine : araignée explosive", "Araignée : tape plus vite"]
        },
        E: {
          deb: ["<b>Humaine</b> : tu lances un cocon qui <b>étourdit</b> le premier ennemi touché. <b>Araignée</b> : tu montes au plafond, personne ne peut te toucher, puis tu redescends sur un ennemi.", "Lancer le cocon de loin à travers les sbires : il touche le premier sbire. Approche et vise une ligne libre."],
          adv: ["«Cocon/Suspension» : humaine = [[stun]] en [[skillshot]] (révèle) ; araignée = non ciblable, redescente sur une cible proche. Cocon ouvre le [[gank]] ; Suspension esquive un sort ou fait changer la tour de cible pendant un [[dive]].", "Cocon raté et transformation quand même : sans [[stun]], la cible part."],
          kw: ["Cocon : étourdit", "Suspension : intouchable"]
        },
        R: {
          deb: ["Tu changes de forme : humaine (attaques de loin) ou araignée (combat de près). C'est disponible dès le début et se recharge vite.", "Rester dans une forme : pour faire tous tes dégâts, tu dois changer souvent."],
          adv: ["«Forme arachnéenne» : bascule entre les formes, chaque forme garde ses propres temps de recharge. Combo : sorts humains → R → sorts araignée → R pour relancer les sorts humains rechargés.", "Retourner en humaine sans que ses sorts soient rechargés : aucun sort à lancer."],
          kw: ["R : change de forme", "Change souvent"]
        }
      },
      links: {
        deb: "En humaine : cocon <kbd>E</kbd> pour étourdir, poison <kbd>A</kbd>, araignée explosive <kbd>Z</kbd>. Puis <kbd>R</kbd> : tu deviens araignée, tu bondis avec <kbd>A</kbd> et tu tapes vite avec <kbd>Z</kbd>.",
        adv: "Cocon → Neurotoxine → Araignée explosive (3 araignées) → R → Morsure → Frénésie → R pour un second Cocon si le combat continue. Suspension sert à esquiver ou à manipuler l'aggro de la tour."
      },
      combos: [
        { n: 'Gank', k: 'E A Z R A Z', deb: "Cocon <kbd>E</kbd>, poison <kbd>A</kbd>, araignée <kbd>Z</kbd>, transformation <kbd>R</kbd>, bond <kbd>A</kbd>, frénésie <kbd>Z</kbd>.", adv: "Cocon, Neurotoxine, Araignée explosive, R, Morsure, Frénésie." },
        { n: 'Plongée sous la tour', k: 'E R E', deb: "Quand la tour te vise, monte au plafond <kbd>E</kbd> en araignée : la tour vise tes araignées.", adv: "Suspension pour que la tour change de cible vers tes araignées, puis redescente." },
        { n: 'Double cocon', k: 'E R A Z R E', deb: "Cocon, combat en araignée, puis retour en humaine pour un second cocon.", adv: "Cocon, R, sorts araignée, R, second Cocon dès sa recharge." }
      ],
      plan: {
        deb: [
          ["Début (1:30)", "Red, deux autres camps, puis va aider une ligne au niveau 3."],
          ["Niveaux 3 à 6", "Aide les lignes avec ton cocon : c'est ta meilleure période."],
          ["Niveaux 6 à 10", "Plonge sous les tours avec ton allié : tes araignées prennent les tirs."],
          ["Après 14:00", "Attrape les ennemis seuls avec ton cocon."]
        ],
        adv: [
          ["0 à 3", "Trois camps, [[gank]] niveau 3."],
          ["3 à 8", "[[Ganks|Gank]] et [[dive]] en boucle, [[snowball]] tes lignes."],
          ["8 à 20", "Objectifs et [[pick]] au Cocon."],
          ["20+", "Cocon sur le carry, joue avec ton équipe : tu baisses en fin de partie."]
        ]
      },
      pathing: [
        ["Lanes gankables", "Celles où l'ennemi est avancé ; ton Cocon a besoin d'une ligne libre de sbires."],
        ["Contre un jungler qui scale", "Mets-lui la pression : [[invade]] avec ton mid avant son 6."],
        ["Avant un objectif", "Cocon dans le buisson à l'entrée du Dragon pour un [[pick]]."]
      ],
      spikes: {
        strong: "Niveaux 3 à 9 en [[gank]] et [[dive]].",
        weak: "En fin de partie et contre les tanks.",
        list: [["Niveau 3", "Gank au cocon"], ["Premier objet", "Brûle sur la durée", 6653], ["Deux objets", "Survit au dive", 3157], ["Trois objets", "Gros burst", 4645]]
      },
      matchups: {
        hard: [
          ["LeeSin", "Il est aussi fort que toi tôt et plus mobile. Ne l'affronte pas seul ; [[gank]] la ligne opposée à lui et prends ses camps quand il est loin."],
          ["XinZhao", "Il te projette et te colle, ta Suspension ne le fait pas lâcher. Combats-le seulement avec un allié qui peut l'immobiliser."],
          ["Rammus", "Il est trop résistant pour tes dégâts en % de PV et sa provocation te colle. Évite le duel et [[gank]] là où il n'est pas."],
          ["Nocturne", "Son bouclier bloque ton Cocon. Lance-le seulement après son bouclier, sinon garde E pour esquiver son ultime."],
          ["Kindred", "Elle [[invade]] et sa zone d'ultime annule tes plongées. Garde ta pression sur l'autre côté de la carte."]
        ],
        easy: [
          ["Karthus", "Il [[farm]] seul et fragile : Cocon sur lui dans sa jungle niveau 3, il ne survit pas."],
          ["MasterYi", "Il a besoin de [[farm]] : [[invade]] son côté et [[gank]] tôt pour qu'il prenne du retard."],
          ["Shyvana", "Elle ne [[gank]] pas tôt : ton [[snowball]] de lignes la dépasse avant son 6."],
          ["Amumu", "Son [[clear]] est lent : tu [[gank]] trois fois avant qu'il soit utile."],
          ["Udyr", "Il n'a pas de [[gank]] à distance : prends l'avance sur ses lignes."]
        ]
      },
      synergy: [
        ["Leona", "Son immobilisation te laisse un Cocon garanti, puis un [[dive]] à deux."],
        ["Nautilus", "Son crochet aligne la cible pour ton Cocon."],
        ["TwistedFate", "Sa carte jaune et son ultime l'amènent sur tes [[ganks|gank]] : double [[stun]]."],
        ["Renekton", "Il [[dive]] avec toi niveau 3 : son étourdissement et ton Cocon s'enchaînent."]
      ],
      builds: [
        ["Contre des tanks", [3135], "Bâton du vide : tes dégâts en % de PV percent mieux leur résistance."],
        ["Contre des assassins", [3157], "Sablier de Zhonya : tu survis à leur [[burst]] après un [[dive]]."],
        ["Pour plus de [[burst]]", [4645], "Flamme-ombre : tes dégâts finissent plus vite les cibles basses."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ta forme araignée te coupe au contact."]
      ],
      teamfight: "Reste sur le côté. Cocon sur le carry qui sort de sa [[frontline]], puis forme araignée pour le finir. Suspension pour esquiver leur sort clé.",
      mistakes: {
        deb: [
          ["Rester toujours dans la même forme", "Tu n'utilises que la moitié de tes sorts : change de forme pendant le combat."],
          ["Cocon à travers les sbires", "Il s'arrête sur le premier : approche pour avoir une ligne libre."],
          ["Farmer seulement", "Elise est forte tôt : chaque minute sans aider une ligne est perdue."]
        ],
        adv: [
          ["Transformer avant les sorts humains", "Tu as moins d'araignées : ouvre toujours en humaine."],
          ["Morsure en ouverture", "Elle fait des dégâts sur la vie perdue : garde-la pour finir."],
          ["Combats de fin de partie à la face", "Tu baisses : joue les [[pick]] au Cocon plutôt que les [[teamfight]] frontaux."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont se cacher derrière leurs sbires.", "Ton cocon touche le premier sbire : attends une ligne libre."],
          ["Ils vont attendre la fin de partie.", "Aide tes lignes tôt pour qu'elles gagnent avant."]
        ],
        adv: [
          ["Ils mettent des balises pour voir tes [[ganks|gank]].", "Contourne-les, et [[dive]] quand la vague est sous leur tour."],
          ["Ils jouent des tanks.", "Liandry et Bâton du vide, et [[pick]] les carries isolés."]
        ]
      },
      compact: {
        deb: {
          early: ["Red, 2 camps, puis aide", "Cocon puis araignée", "Aide souvent les lignes"],
          mid: ["Plonge sous la tour", "Plafond quand la tour vise"],
          late: ["Cocon sur l'ennemi seul", "Reste avec ton équipe"],
          keys: ["E humaine : étourdit", "R change de forme", "Humaine puis araignée"]
        },
        adv: {
          early: ["Gank niveau 3", "Snowball tes lignes", "Dive avec allié"],
          mid: ["Liandry en premier", "Pick au Cocon"],
          late: ["Pas de combat frontal", "Suspension sur sort clé"],
          keys: ["Neurotoxine puis Morsure", "Suspension contre tour", "Bâton contre tanks"]
        }
      }
    }
  }
};
