export default {
  id: 'Camille',
  roles: {
    top: {
      identity: {
        deb: "Camille est une combattante aux jambes en lames. Elle s'accroche aux <b>murs</b> avec son grappin <kbd>E</kbd> pour sauter sur l'ennemi, et son ultime <kbd>R</kbd> l'<b>enferme</b> avec lui dans une petite arène. Ses coups <kbd>A</kbd> en deux temps font de gros dégâts.",
        adv: "[[Bruiser]] de [[split push]] et de [[pick]] : «Protocole de précision» relancé après 1,5 s inflige des dégâts bruts, «Grappin» depuis un mur donne un [[stun]] et «Ultimatum Hextech» isole une cible. Sa [[win condition]] : gagner les [[trade]] courts A → A renforcé, prendre l'avance au [[split push]], puis isoler le carry adverse avec R en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Quand tu frappes un champion, tu gagnes un bouclier contre son type de dégâts. Il revient régulièrement.", "Commencer un échange quand le bouclier est en recharge : tu prends tous les dégâts."],
          adv: ["«Protection modulable» : bouclier (PV max) contre le type de dégâts de la cible, avec un temps de recharge. Ouvre chaque [[trade]] avec une auto pour l'activer.", "[[Trade]] sans regarder sa recharge : tu perds ta défense principale."],
          kw: ["Frappe : bouclier", "Échange quand il est prêt"]
        },
        A: {
          deb: ["Ta prochaine attaque est renforcée. Si tu relances <kbd>A</kbd> après un petit moment (ta jambe brille), le deuxième coup fait <b>beaucoup plus de dégâts</b>.", "Relancer tout de suite : attends que ta jambe brille pour le coup fort."],
          adv: ["«Protocole de précision» : deux autos renforcées ; la seconde, après 1,5 s, inflige des dégâts doublés en partie bruts. Utilise la première sur un sbire et garde la seconde chargée pour le champion.", "Relancer A trop tôt : tu perds les dégâts bruts."],
          kw: ["A, attends, puis A", "Le 2e coup est le fort"]
        },
        Z: {
          deb: ["Tu frappes en éventail devant toi après un court délai. Les ennemis au <b>bord</b> de l'éventail sont ralentis et te soignent.", "Toucher l'ennemi avec le centre de l'éventail : vise avec le bord."],
          adv: ["«Balayage tactique» : cône avec bord extérieur ([[slow]], dégâts % PV max, soin). Sers-t'en pour te soigner en [[farm]] et pour ralentir celui qui fuit l'arène.", "Rester immobile pendant la charge : le bord passe derrière ta cible."],
          kw: ["Z : vise avec le bord", "Bord : ralentit et soigne"]
        },
        E: {
          deb: ["Tu lances un grappin vers un <b>mur</b>, puis tu peux sauter du mur vers l'ennemi : il est étourdi à l'arrivée.", "Lancer le grappin sans mur à portée : il ne fait rien."],
          adv: ["«Grappin» : accroche un mur, puis dash qui [[stun]] les champions à l'arrivée et donne de l'AS. Passe des murs pour [[gank]] ou fuir, et engage depuis le côté du mur.", "E d'engage quand l'ennemi a un dash : il sort de la zone d'arrivée."],
          kw: ["E sur un mur, puis saute", "Étourdit à l'arrivée"]
        },
        R: {
          deb: ["Tu sautes sur un ennemi et vous êtes <b>enfermés</b> dans une petite arène. Ses alliés ne peuvent pas facilement l'aider, et il ne peut pas sortir.", "L'utiliser sur un tank : enferme le tireur ou le mage ennemi."],
          adv: ["«Ultimatum Hextech» : dash non ciblable, zone qui repousse les autres et retient la cible, dégâts % PV en plus. Isole le carry de sa [[frontline]], ou annule un ultime adverse (le saut est intouchable).", "R au milieu de 4 ennemis : la zone ne te protège pas des sorts de loin."],
          kw: ["R enferme le carry", "Le saut esquive les sorts"]
        }
      },
      links: {
        deb: "Grappin <kbd>E</kbd> sur un mur, saut sur l'ennemi : il est étourdi. Puis <kbd>A</kbd>, attends, <kbd>A</kbd> fort. Si l'ennemi fuit, éventail <kbd>Z</kbd> pour le ralentir. Ton ultime <kbd>R</kbd> enferme le tireur ennemi.",
        adv: "E ([[stun]] + AS) → A chargé pendant le [[stun]] → Z au bord en sortie. R garde la cible dans la zone pendant que A rebondit. Le passif absorbe la riposte."
      },
      combos: [
        { n: 'Échange court', k: 'A AA A AA', deb: "<kbd>A</kbd> sur un sbire, attends que ta jambe brille, puis <kbd>A</kbd> fort sur l'ennemi.", adv: "Premier A sur un sbire, second A chargé sur le champion, sortie." },
        { n: 'Engage depuis un mur', k: 'E E A AA Z', deb: "Grappin sur le mur, saut sur l'ennemi, <kbd>A</kbd>, puis éventail <kbd>Z</kbd>.", adv: "E-E ([[stun]]), A chargé, Z au bord pour le [[slow]]." },
        { n: 'Arène', k: 'R A AA E', deb: "Ultime <kbd>R</kbd> sur le tireur, puis tes coups.", adv: "R sur le carry, A, E depuis le bord de l'arène." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 3", "Tue les sbires. Échange court : <kbd>A</kbd>, attends, <kbd>A</kbd> fort, puis recule."],
          ["Niveaux 4 à 6", "Grappin sur un mur de ta ligne pour attaquer quand l'ennemi s'avance."],
          ["Niveau 6", "Ultime pour enfermer l'ennemi et le battre en duel."],
          ["Après 14:00", "Pousse une ligne seule, puis enferme le tireur ennemi en combat."]
        ],
        adv: [
          ["0 à 6", "[[Trade]] courts A chargé, [[farm]] au Z."],
          ["6 à 14", "R en [[1v1]], [[split push]] sur la ligne opposée aux objectifs."],
          ["14 à 25", "[[Pick]] avec E à travers les murs."],
          ["25+", "R sur le carry en [[teamfight]]."]
        ]
      },
      waves: [
        ["Contre un ennemi fort tôt", "Laisse la vague près de ta tour et [[farm]] avec A et Z."],
        ["Avec avantage", "[[Slow push]] puis [[crash]], et va vers la rivière."],
        ["Pour [[split push]]", "Pousse sur la ligne opposée aux objectifs, E sur un mur pour fuir."]
      ],
      spikes: {
        strong: "Niveau 6 et premier objet ; en [[split push]] en mi-partie.",
        weak: "Niveaux 1 à 3 contre les tops à distance.",
        list: [["Niveau 6", "R : duel gagné"], ["Premier objet", "Gros dégâts", 3078], ["Deux objets", "Soins en combat", 6610], ["Trois objets", "Bouclier, tient", 3053]]
      },
      matchups: {
        hard: [
          ["Jax", "Sa contre-attaque esquive tes coups et l'étourdit à la fin : ton A chargé tombe dans le vide. Attends qu'il l'ait lancée, recule pendant sa durée, puis A chargé quand elle est en recharge."],
          ["Renekton", "Son entrée-sortie étourdit et inflige plus que ton échange court au niveau 1 à 5. [[Farm]] avec Z à distance et ne prends le combat qu'au niveau 6, avec R pour lui couper la sortie."],
          ["Fiora", "Sa parade renvoie l'étourdissement de ton E sur toi. Fais-lui lancer sa parade sur une auto ou un Z, puis seulement E depuis le mur."],
          ["Quinn", "Elle te [[poke]] de loin et son E te repousse quand tu sautes. Joue près de ta tour, garde E pour la rejoindre quand son E est en recharge, et demande un [[gank]]."],
          ["Teemo", "Son aveuglement annule ton A chargé et ses champignons te ralentissent. Achète Coques tôt et ne lance A qu'après son aveuglement."]
        ],
        easy: [
          ["Nasus", "Il a besoin de [[farm]] sa A en paix : chaque A chargé sur lui au [[last hit]] lui coûte des cumuls. Garde E pour fuir son ralentissement."],
          ["Mordekaiser", "Il est lent et son A se voit venir : esquive-la avec E, gagne l'échange au A chargé, et R pour sortir du royaume s'il lance son ultime."],
          ["Sion", "Sa charge et son A chargé se voient de loin : écarte-toi avec E sur un mur et punis-le au A chargé pendant ses longues animations."],
          ["Malphite", "Il n'a pas de [[sustain]] et son armure ne bloque pas les dégâts bruts de ton second A : [[trade]] dès que son bouclier tombe."],
          ["Gangplank", "Il doit poser des tonneaux et n'a pas de fuite : E sur un mur pour arriver sur lui hors de ses tonneaux, et A chargé."]
        ]
      },
      synergy: [
        ["Galio", "Son ultime arrive là où ton R a enfermé la cible : il la garde, toi tu tapes."],
        ["Orianna", "Sa balle posée sur toi : son ultime part de l'arène que ton R vient d'ouvrir."],
        ["Rakan", "Son engage suit ton saut de grappin, et son ultime charme ceux qui viennent aider."],
        ["Lulu", "Sa vitesse te fait atteindre le mur plus vite, et son ultime te garde en vie dans l'arène."]
      ],
      builds: [
        ["Contre des tanks", [3071], "Couperet noir : tes deux coups de A cumulent la réduction d'armure en une seconde."],
        ["Contre une équipe AD", [3047], "Coques en acier : ton passif bloque déjà l'AD, les coques réduisent les autos restantes."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ton grappin annule tout ton engage."],
        ["Contre des assassins", [3026], "Ange gardien : ils te [[focus]] dès que tu entres dans l'arène, tu reviens à la vie."]
      ],
      teamfight: "Reste sur le côté, près d'un mur. Grappin E vers le carry ennemi quand leur [[frontline]] avance, ou ultime R pour l'enfermer. Le passif absorbe sa riposte, Z au bord pour le ralentir.",
      mistakes: {
        deb: [
          ["Relancer A tout de suite", "Le second coup ne fait ses gros dégâts que quand ta jambe brille : compte une seconde."],
          ["Grappin sans mur à portée", "Le E ne fait rien sans mur : regarde les murs de ta ligne avant d'avancer."],
          ["Ultime sur le tank", "Il a beaucoup de vie : enferme le tireur ou le mage, ils meurent dans l'arène."]
        ],
        adv: [
          ["Engager passif en recharge", "Sans le bouclier, tu perds les [[trade]] : attends qu'il revienne (il est affiché sous ta barre)."],
          ["E dans le brouillard", "Le saut t'envoie au milieu de leur équipe : ne grappine que vers une cible que tu vois."],
          ["R au milieu des ennemis", "La zone repousse les autres mais pas leurs sorts de loin : R sur la cible qui est déjà à l'écart."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont rester loin des murs pour éviter ton grappin.", "Garde E pour fuir, et approche avec <kbd>A</kbd> qui te donne de la vitesse."],
          ["Ils vont te taper de loin.", "Avance seulement quand ils ont lancé leur sort principal."]
        ],
        adv: [
          ["Ils te [[focus]] avec des [[CC]] à l'arrivée du grappin.", "Mercure, et E par le côté pour qu'ils ne le voient pas venir."],
          ["Ils jouent groupés autour du carry.", "R seulement quand il est isolé ; sinon [[split push]] et force-les à se séparer."]
        ]
      },
      compact: {
        deb: {
          early: ["A, attends, A fort", "Recule après l'échange", "Grappin sur les murs"],
          mid: ["Ultime pour le duel", "Pousse une ligne seule"],
          late: ["Enferme le tireur ennemi", "Éventail pour ralentir"],
          keys: ["2e coup de A fort", "E sur un mur", "R sur le tireur"]
        },
        adv: {
          early: ["Trade court A chargé", "Farm au Z", "Back avec la vague"],
          mid: ["R en duel", "Split push loin"],
          late: ["Pick par les murs", "R sur le carry"],
          keys: ["Passif prêt avant trade", "E par le côté", "Couperet contre tanks"]
        }
      }
    },
    support: {
      identity: {
        deb: "En support, Camille protège son tireur en <b>sautant</b> sur l'ennemi : son grappin <kbd>E</kbd> l'accroche à un mur, puis elle saute pour <b>étourdir</b>. Son ultime <kbd>R</kbd> enferme le tireur ennemi pour que ton tireur le tue.",
        adv: "Support d'[[engage]] et de [[pick]] : «Grappin» passe les murs de la rivière, «Ultimatum Hextech» isole l'ADC ennemi face à ton ADC, «Protocole de précision» lance des dégâts bruts. Sa [[win condition]] : [[engage]] niveau 2 depuis un mur, [[roam]] au mid avec E, et R sur le carry en [[teamfight]]."
      },
      spells: {
        P: {
          deb: ["Quand tu tapes un ennemi, tu reçois un bouclier contre ses dégâts.", "Engager quand le bouclier est en recharge."],
          adv: ["«Protection modulable» : avec l'objet support (Atlas), ce bouclier rend tes [[engage]] durables.", "Engager sans lui : tu prends tous les dégâts de la [[Botlane|botlane]]."],
          kw: ["Frappe : bouclier", "Attends qu'il soit prêt"]
        },
        A: {
          deb: ["Coup renforcé, puis un second coup plus fort après un moment.", "Le lancer sur les sbires : tu voles l'or de ton tireur."],
          adv: ["«Protocole de précision» : garde le premier coup pour le champion, la vitesse aide à suivre ton ADC.", "Utiliser A sur la vague : ton ADC perd des [[last hit]]."],
          kw: ["A seulement sur champion", "Ne tue pas les sbires"]
        },
        Z: {
          deb: ["Éventail devant toi : le bord ralentit.", "Le lancer au milieu de la vague."],
          adv: ["«Balayage tactique» : [[slow]] au bord pour garder l'ADC ennemi dans la portée du tien.", "Z en [[poke]] : ta mana part avant l'[[engage]]."],
          kw: ["Z : ralentit au bord", "Garde-le pour le combat"]
        },
        E: {
          deb: ["Grappin sur un mur, puis saut sur l'ennemi : il est <b>étourdi</b>. Les murs de la rivière et de la jungle te servent.", "Sauter quand ton tireur est loin : il ne peut pas taper."],
          adv: ["«Grappin» : [[engage]] depuis le mur du buisson de la [[Botlane|botlane]]. Synchronise avec ton ADC à portée, et sers-t'en pour [[roam]] mid par la rivière.", "E vers deux ennemis avec un sbire en travers : l'ADC esquive."],
          kw: ["E depuis un mur", "Ton tireur à portée"]
        },
        R: {
          deb: ["Tu enfermes un ennemi dans une arène : ton tireur et toi le tuez avant qu'il ne fuie.", "Enfermer le support ennemi : enferme le tireur."],
          adv: ["«Ultimatum Hextech» : isole l'ADC ennemi de son support (bouclier, soins) ; en [[teamfight]], R sur le carry pour que ton ADC le [[focus]].", "R sur un ennemi hors de portée de ton ADC."],
          kw: ["R sur le tireur ennemi", "Ton tireur proche"]
        }
      },
      links: {
        deb: "Grappin <kbd>E</kbd> depuis un mur sur le tireur ennemi : étourdi. Ton tireur tape. Ultime <kbd>R</kbd> pour l'empêcher de fuir.",
        adv: "E ([[stun]]) → R (isolement du support) → A chargé : ton ADC fait le reste. Z au bord ralentit la fuite."
      },
      combos: [
        { n: 'Engage niveau 2', k: 'E E A Z', deb: "Grappin, saut sur le tireur ennemi, coup, éventail.", adv: "E-E, A, Z au bord : ton ADC suit." },
        { n: 'Isoler', k: 'R E', deb: "Ultime <kbd>R</kbd> sur le tireur ennemi, puis grappin.", adv: "R sur l'ADC, E depuis le mur de la zone." },
        { n: 'Roam', k: 'E E R', deb: "Va aider le mid par la rivière, grappin.", adv: "E par le mur de rivière, R sur le mid adverse." }
      ],
      plan: {
        deb: [
          ["Niveaux 1 à 2", "Ne tue pas les sbires. Au niveau 2, grappin sur le tireur ennemi."],
          ["Niveaux 3 à 6", "Pose des balises. Va aider le mid quand la vague est poussée."],
          ["Niveau 6", "Ultime sur le tireur ennemi : ton tireur le tue."],
          ["Après 14:00", "Reste avec ton équipe, ultime sur leur tireur."]
        ],
        adv: [
          ["0 à 3", "[[Engage]] niveau 2 depuis le mur."],
          ["3 à 6", "[[Roam]] mid via la rivière."],
          ["6 à 14", "R sur l'ADC : 2v1 contre leur support."],
          ["14+", "[[Pick]] avec E, R sur le carry."]
        ]
      },
      waves: [
        ["Niveau 2", "Ton tireur prend 2 niveaux avant : engage."],
        ["Avant un [[roam]]", "[[Crash]] la vague avec ton tireur."],
        ["Contre un engage", "Laisse la vague revenir et engage à ton tour."]
      ],
      spikes: {
        strong: "Niveau 2 et niveau 6.",
        weak: "Contre les supports de [[poke]] qui t'empêchent d'approcher.",
        list: [["Niveau 2", "Engage"], ["Niveau 6", "R : isole le tireur"], ["Premier objet", "Dégâts et bouclier", 3078], ["Deux objets", "Tient le combat", 3053]]
      },
      matchups: {
        hard: [
          ["Janna", "Sa tornade et son repoussement annulent ton saut avant l'étourdissement. Fais-lui lancer son A sur un autre allié, puis grappin."],
          ["Lulu", "Sa métamorphose te transforme en plein saut. Attends son Z, et engage avec ton jungler pour la forcer à choisir."],
          ["Braum", "Son E absorbe les coups de ton tireur et son ultime te projette pendant le combat. Engage par le côté, derrière son bouclier."],
          ["Morgana", "Son bouclier noir rend son tireur insensible à ton étourdissement. Attends qu'elle le lance, puis E."],
          ["Xerath", "Il te [[poke]] avant que tu atteignes le mur. Achète des potions et engage quand ton jungler arrive dans son dos."]
        ],
        easy: [
          ["Sona", "Fragile et sans fuite : grappin depuis le buisson, R, et elle meurt avant de soigner."],
          ["Yuumi", "Ton R repousse les autres : elle se détache et son tireur reste seul dans l'arène."],
          ["Soraka", "Ses soins demandent qu'elle reste proche : grappin sur elle, ton tireur tape."],
          ["Senna", "Lente à tirer et fragile : E depuis le mur, puis R pour la garder."],
          ["Seraphine", "Pas de dash : ton E arrive avant son immobilisation, et l'arène la coupe de son tireur."]
        ]
      },
      synergy: [
        ["Kalista", "Son ultime te lance sur la cible : arrive, puis R pour l'enfermer."],
        ["Draven", "Ses haches font le travail pendant que ton arène garde l'ADC ennemi."],
        ["Samira", "Ton étourdissement lui laisse le temps de cumuler son style."],
        ["Lucian", "Ses dégâts rapides suivent ton grappin avant que l'ennemi ne se relève."]
      ],
      builds: [
        ["Contre des plongeurs", [3190], "Médaillon de l'Iron Solari : bouclier de groupe pendant que tu es dans l'arène."],
        ["Contre des tanks", [3071], "Couperet noir : réduit leur armure pour que ton tireur les tue."],
        ["Contre beaucoup de [[CC]]", [3111], "Sandales de Mercure : un [[CC]] pendant ton grappin annule l'engage."],
        ["Contre des assassins", [3026], "Ange gardien : tu survis au [[focus]] après ton R."]
      ],
      teamfight: "Grappin sur le carry ennemi depuis un mur, puis ultime pour l'isoler de sa [[frontline]]. Ton tireur suit dans l'arène.",
      mistakes: {
        deb: [
          ["Tuer les sbires", "L'or va à ton tireur : tape seulement les champions avec A."],
          ["Engager quand ton tireur est loin", "Tu es seule contre deux : attends qu'il soit à côté de toi."],
          ["Ultime sur le support", "Le tireur ennemi continue de taper : enferme-le, lui."]
        ],
        adv: [
          ["E sans mur proche", "Sans mur, tu n'as pas d'[[engage]] : joue près du buisson de la [[Botlane|botlane]]."],
          ["Roam sans [[crash]]", "Ton ADC perd la vague : pousse-la d'abord sous leur tour."],
          ["R hors de portée de l'ADC", "Personne ne tape dans l'arène : R seulement si ton ADC peut suivre."]
        ]
      },
      enemy: {
        deb: [
          ["Ils vont reculer loin des murs.", "Ne force pas : attends qu'ils s'approchent pour un sbire."],
          ["Ils vont te ralentir à l'approche.", "Engage quand ils ont lancé leurs sorts."]
        ],
        adv: [
          ["Ils jouent un enchanteur qui protège.", "Fais-lui lancer son sort de [[peel]], puis E."],
          ["Ils te [[poke]] avant l'engage.", "Engage avec ton jungler, potions en réserve."]
        ]
      },
      compact: {
        deb: {
          early: ["Ne tue pas les sbires", "Grappin au niveau 2", "Balises dans les buissons"],
          mid: ["Aide le mid", "Ultime sur leur tireur"],
          late: ["Reste avec l'équipe", "Grappin sur le carry"],
          keys: ["E depuis un mur", "R sur le tireur", "Ton tireur proche"]
        },
        adv: {
          early: ["Engage niveau 2", "Roam mid", "Vision rivière"],
          mid: ["R isole l'ADC", "Trinité en premier"],
          late: ["Pick par les murs", "R sur le carry"],
          keys: ["Passif prêt", "E synchro ADC", "Iron Solari"]
        }
      }
    }
  }
};
