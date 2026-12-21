// Lore des champions sans région fixe (1/2), rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const CENDRES = { slug: 'from-the-ashes', titre: 'Les braises sous les cendres', auteur: '', resume: "Kegan Rodhe, jeune apprenti de Ryze, n'arrive pas à maîtriser sa magie. Entre deux leçons dans la neige, on revit son enfance de paria au Port de Rygann, la mort de sa mère et la nuit où il se vengea par le feu, avant sa rencontre avec le sorcier. Ryze voit son potentiel… et commence à en avoir peur." };
const ICATHIA = { slug: 'where-icathia-once-stood', titre: "Les ruines d'Icathia", auteur: '', resume: "Un jeune soldat icathien raconte la révolte contre Shurima aux côtés de Saijax, le futur Jax, et des Kohari : la bataille contre l'Ost des Transfigurés, puis le moment où le Néant est libéré et ravage tout. Le narrateur sent sa propre mémoire s'effacer peu à peu." };

export default {
  Aatrox: {
    slug: 'aatrox', region: 'unaffiliated', faction: 'darkin',
    resume: {
      deb: "Aatrox était autrefois un héros de Shurima, un dieu-guerrier aux ailes dorées. Devenu un Darkin, il a été enfermé dans sa propre épée. Il prend le corps de ceux qui la saisissent et veut une guerre qui détruirait tout, lui compris.",
      adv: "[[transfigures|Transfiguré]] modèle de [[shurima]], Aatrox combattit la rébellion d'[[icathia|Icathia]] et le [[neant|Néant]] qu'elle libéra. Après la chute de l'empire, il fit partie des [[darkin|Darkin]] qui s'entre-déchirèrent ; les mortels, aidés par Targon, l'enfermèrent dans son épée. Il possède ceux qui la portent et rêve d'une bataille finale qui l'anéantirait enfin."
    },
    bio: {
      origines: {
        deb: "Choisi devant le Disque solaire, il est devenu un dieu-guerrier. Il était juste et courageux, et des milliers de soldats le suivaient.",
        adv: "Champion de Shurima conduit au [[disque-solaire|Disque solaire]], il devint l'avatar d'une entité céleste aujourd'hui oubliée. Sa droiture rassemblait les autres dieux-guerriers ; quand la reine-guerrière [[setaka|Setaka]] l'appela contre Icathia, il accourut."
      },
      evenements: {
        deb: "Après des années de guerre contre le Néant, il a changé. Les dieux-guerriers se sont battus entre eux. Les mortels les ont piégés, et Aatrox a été enfermé dans son épée.",
        adv: "Le Néant fut arrêté, mais les Transfigurés en sortirent marqués. Sans empire à défendre, ils se firent la guerre ; on les nomma Darkin. Selon la biographie, la Manifestation du crépuscule enseigna aux mortels comment les piéger, et celle de la Guerre unit leurs combattants. Attiré dans une bataille, Aatrox fut aspiré dans son épée."
      },
      aujourdhui: {
        deb: "Il prend possession des gens qui touchent son épée et leur donne sa forme. Il sait qu'il ne sera jamais libre, alors il veut tout détruire.",
        adv: "Il impose sa forme à chaque porteur, au prix de sa vie, et se nourrit de ses victimes au combat. Comprenant qu'il ne retrouvera jamais sa forme passée, il cherche l'oblitération : une guerre totale où même son épée cesserait d'exister. Selon la page de {{Pantheon}}, il a tué la Manifestation de la Guerre, et Atreus lui a tranché le bras."
      }
    },
    nouvelles: [
      { slug: 'aatrox-color-story', titre: 'La Cage', auteur: '', resume: "Monologue d'Aatrox prisonnier des ténèbres de son épée, puis libéré dans un nouveau corps au cœur d'une bataille. Il se souvient de sa gloire passée et répète son vœu : continuer jusqu'à l'anéantissement total." }
    ],
    relations: [
      { id: 'Pantheon', type: 'ennemi', phrase: "Il a tué la Manifestation de la Guerre qui habitait Atreus ; celui-ci lui a tranché le bras." },
      { id: 'Tryndamere', type: 'ennemi', incertain: true, phrase: "Univers lie les deux champions ; la biographie de Tryndamere parle d'une silhouette cornue venue de l'est qui massacra son clan, sans la nommer." }
    ],
    univers: ['Kayn', 'Varus', 'Tryndamere'],
    flous: [
      "Le nom de l'entité céleste dont Aatrox fut l'avatar n'est pas donné : la biographie la dit « oubliée ».",
      "La biographie présente le rôle des Manifestations de Targon dans l'emprisonnement des Darkin comme ce que « l'on prétend », pas comme un fait établi."
    ]
  },

  Alistar: {
    slug: 'alistar', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Alistar est un minotaure des montagnes. Trahi par d'autres clans alliés à Noxus, il a été forcé de combattre dans les arènes. Une servante, Ayelia, l'a aidé à s'enfuir, puis il l'a perdue. Il aide maintenant ceux que Noxus opprime.",
      adv: "Guerrier respecté des clans de minotaures de la [[grande-barriere|Grande Barrière]], Alistar refusa l'alliance proposée par Noxus et fut trahi par les clans qui l'avaient acceptée. Seul survivant de l'[[hecatombe|Hécatombe]] dans les arènes de l'[[arene-ordalie|Ordalie]], il s'évada grâce à la servante [[ayelia|Ayelia]], qu'il perdit dans la fuite. Il soutient désormais la résistance contre l'empire."
    },
    bio: {
      origines: {
        deb: "Les minotaures gardaient les routes de montagne et restaient à l'écart des guerres. Alistar voulait qu'ils se rapprochent des autres peuples.",
        adv: "Pendant des siècles, ses clans protégèrent les routes commerciales menant à l'ancienne Zaun, sans se mêler des grands conflits. Alistar plaidait pour des liens avec les autres mortels, mais beaucoup voyaient les minotaures comme des bêtes."
      },
      evenements: {
        deb: "Noxus a proposé une alliance. Alistar l'a refusée, mais les autres clans l'ont trahi. Il a été emmené à Noxus et forcé à se battre dans l'arène, jusqu'à perdre la raison.",
        adv: "Une émissaire de la maison Tewain voulait leur aide pour prendre [[basilich|Basilich]]. Envoyé dire non, Alistar fut attaqué par les clans ralliés ; il tua l'émissaire mais fut enchaîné et accusé de rébellion. Pendant les vingt et un jours de l'Hécatombe, toute sa tribu mourut. Il tua encore et encore, presque devenu une bête."
      },
      aujourdhui: {
        deb: "Ayelia lui a parlé chaque jour, puis l'a libéré. Pendant leur fuite, ils ont été séparés. Il la cherche partout et combat pour les plus faibles.",
        adv: "La servante Ayelia, dont le pays avait aussi été conquis, lui rendit son humanité et ouvrit sa cage. Sur le fleuve, des agents noxiens les attaquèrent ; aveuglé par la rage, il ne vit pas le bateau partir avec elle. Le coup d'État qui suivit fit oublier son évasion. Il aide la résistance et demande partout des nouvelles d'Ayelia."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['XinZhao'],
    flous: [
      "On ne sait pas ce qu'est devenue Ayelia : la biographie se demande si elle a été capturée ou tuée.",
      "La biographie parle d'un coup d'État « des semaines plus tard » sans le nommer ; il s'agit probablement de celui de Swain, mais ce n'est pas écrit."
    ]
  },

  Annie: {
    slug: 'annie', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Annie est une petite fille avec un pouvoir de feu immense. Son ours en peluche, Tibbers, peut devenir un énorme ours de flammes. Elle a perdu ses parents dans un incendie qu'elle a provoqué, et elle erre dans les forêts de Noxus.",
      adv: "Fille d'un colon noxien et d'une sorcière, Annie est née pyrokinétique. Sa mère disparut une nuit de fièvre ; plus tard, sa belle-mère s'en prit à [[tibbers|Tibbers]], la peluche cousue par sa mère, et la colère d'Annie déchaîna un brasier qui emporta ses parents. Elle vit seule à la frontière, inconsciente du danger qu'elle représente."
    },
    bio: {
      origines: {
        deb: "Ses parents se sont installés près des montagnes, au nord de Noxus. Sa mère lui a cousu un ours en peluche juste avant sa naissance.",
        adv: "Dans la dernière année du règne de [[darkwill|Boram Darkwill]], Gregori le Gris et la sorcière Amoline s'installèrent près des Monts Pic-de-fer. Amoline cousit un ours de l'ombre en peluche et accoucha d'Annie au pied de l'âtre."
      },
      evenements: {
        deb: "Une nuit de fièvre, sa mère a disparu. Plus tard, son père s'est remarié. Quand sa belle-mère a abîmé Tibbers, Annie a perdu le contrôle et tout a brûlé.",
        adv: "Brûlante de fièvre, Annie guérit en une nuit, mais Amoline, partie chercher de l'eau glacée, ne revint jamais. Gregori épousa Leanna, mère de Marguerite. Après la mort accidentelle de Marguerite, Leanna accusa Annie et s'en prit à Tibbers ; la peluche s'embrasa et prit vie, et l'incendie engloutit les deux parents."
      },
      aujourdhui: {
        deb: "Elle vit seule dans la nature, protégée par Tibbers. Elle cherche un ami pour jouer.",
        adv: "Méfiante envers les adultes, elle se fait parfois héberger par des pionniers, mais quiconque touche à Tibbers périt dans les flammes. Elle espère trouver un compagnon de jeu qui lui ressemble."
      }
    },
    nouvelles: [
      { slug: 'annie-color-story', titre: 'Problèmes', auteur: '', resume: "Dans une taverne enneigée, un serveur qui évite les ennuis voit un chasseur de primes se moquer d'une petite fille et de son ours en peluche. Quand il secoue Tibbers, la taverne finit en flammes." }
    ],
    relations: [],
    univers: [],
    flous: [
      "La biographie laisse entendre, sans le dire, que la mère d'Annie a disparu à cause de la fièvre magique de sa fille.",
      "La mort de Marguerite est décrite comme un accident provoqué par ses propres jeux ; seule Leanna en accuse Annie."
    ]
  },

  AurelionSol: {
    slug: 'aurelionsol', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Aurelion Sol est un immense dragon des étoiles, plus vieux que les mortels. Les Manifestations de Targon l'ont piégé avec une couronne et ont utilisé son pouvoir. Aujourd'hui, la couronne s'affaiblit, et il veut se venger.",
      adv: "Être céleste qui crée des étoiles, Aurelion Sol descendit vers Runeterra pour y être adoré. Les [[manifestations|Manifestations]] de [[mount-targon|Targon]] lui firent offrir une couronne qui l'asservit ; son pouvoir servit à bâtir le [[disque-solaire|Disque solaire]] et à créer les dieux-guerriers. Libéré en partie, il contemple le monde avec une fureur de vengeance."
    },
    bio: {
      origines: {
        deb: "Il vient du royaume céleste, où il crée des étoiles. Il a découvert un monde, Runeterra, et y est descendu pour être admiré.",
        adv: "Né au premier souffle de la création, il peuplait le vide de merveilles, jugeant les Manifestations éternelles froides et indifférentes. Celles-ci l'incitèrent à visiter un monde éclairé par un soleil qu'il avait créé ; il y prit la forme d'un dragon stellaire."
      },
      evenements: {
        deb: "Les mortels de Targon lui ont offert une couronne. C'était un piège : elle l'a enchaîné et a volé son savoir. On s'est servi de son pouvoir pour créer des dieux-guerriers.",
        adv: "La couronne offerte au sommet de Targon lui serra le crâne, livra son savoir à des esprits inférieurs et le repoussa dans les cieux. Les mortels construisirent un disque géant pour canaliser son pouvoir et créer des guerriers immortels. Il vit le premier Disque échouer, puis un second réussir, et ces dieux-guerriers se battre entre eux."
      },
      aujourdhui: {
        deb: "Après de grandes catastrophes, la couronne a perdu de sa force. Il regarde Runeterra et prépare sa vengeance.",
        adv: "Une série de cataclysmes magiques affaiblit Targon ; la magie de la couronne faiblit et ses grains d'or tombent comme des comètes. Il attend que la balance cosmique penche de nouveau en sa faveur. Selon la page de {{Zoe}}, la Manifestation du Crépuscule a juré de le protéger."
      }
    },
    nouvelles: [
      { slug: 'aurelionsol-color-story', titre: 'Aubes jumelles', auteur: '', resume: "Aurelion Sol raconte comment, sous le contrôle de la couronne, la Manifestation de la Guerre l'oblige à combattre une faille du Néant. Il y projette une étoile ; l'hôte de la Manifestation y perd la vie, et le forgeur d'étoiles retrouve une part de sa liberté." }
    ],
    relations: [
      { id: 'Zoe', type: 'allie', phrase: "La Manifestation du Crépuscule a juré de le protéger, et il a renoncé à la menacer, selon la page de Zoe." }
    ],
    univers: ['Soraka', 'Leona', 'Diana'],
    flous: [
      "La biographie dit que la couronne s'affaiblit à cause de cataclysmes magiques ; la nouvelle « Aubes jumelles » raconte qu'une part de lui s'est libérée lors d'un combat contre le Néant. Les deux versions ne s'excluent pas, mais aucune source ne les relie.",
      "Qui a créé Runeterra, et dans quel but, reste inconnu : la biographie dit qu'Aurelion Sol lui-même l'ignore."
    ]
  },

  Bard: {
    slug: 'bard', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Bard est un être venu des étoiles, qui entend l'univers comme une musique. Avec ses petits compagnons, les Meeps, il parcourt Runeterra pour cacher des objets dangereux.",
      adv: "Troubadour immortel du royaume céleste, Bard perçut une dissonance dans la symphonie cosmique : Runeterra, un monde doté de sa propre musique, devenue trop puissante. Descendu en Ionia avec ses [[meeps|Meeps]], il récupère les artefacts qui perturbent l'ordre du monde et attend un grand conflit à venir."
    },
    bio: {
      origines: {
        deb: "Pour Bard, le ciel est une musique. Les Meeps, de petits esprits, sont nés avec les premières étoiles et le suivent.",
        adv: "Il erra dans un cosmos silencieux jusqu'à la naissance des étoiles, dont il entendit les premières notes. Les Meeps, particules d'énergie inachevées, chantaient avec lui."
      },
      evenements: {
        deb: "Il a entendu une fausse note venue de Runeterra. Il y est descendu, en Ionia, et s'est fabriqué un corps avec des objets trouvés.",
        adv: "Il remonta la dissonance jusqu'à Runeterra, dont la musique brute menaçait l'équilibre céleste. Arrivé dans les Terres premières d'[[ionia|Ionia]], il se façonna un corps avec les babioles d'un joueur de flûte itinérant, et un masque percé de trois trous."
      },
      aujourdhui: {
        deb: "Il ramasse les objets magiques dangereux et les cache. Il sait qu'une grande guerre approche.",
        adv: "Il a compris que d'autres entités cosmiques sont à l'œuvre et que de nombreux objets imprévisibles sont tombés sur Runeterra. Il les met à l'abri, en sachant que ce n'est qu'un premier pas, et attend le moment de choisir son camp dans un conflit qui touchera tous les royaumes."
      }
    },
    nouvelles: [
      { slug: 'bard-color-story', titre: 'Témoignage du baladin', auteur: '', resume: "Un vieil homme à l'air un peu escroc raconte à un Demacien comment le carillon de sa mère l'a mis sur la piste du « Gardien errant ». Il prétend avoir pour mission de rassembler les fragments d'une cloche-monde… à commencer par les métaux précieux de ses auditeurs." }
    ],
    relations: [],
    univers: ['AurelionSol', 'Ryze'],
    flous: [
      "La biographie ne dit pas quelles sont les « autres entités cosmiques » à l'œuvre sur Runeterra, ni quel est le conflit qui se prépare.",
      "Le narrateur de « Témoignage du baladin » est peu fiable : rien n'indique que Bard lui ait vraiment confié une mission."
    ]
  },

  Brand: {
    slug: 'brand', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Brand s'appelait autrefois Kegan Rodhe. Rejeté par son village de Freljord, il est devenu l'apprenti du mage Ryze. En touchant une Rune tellurique, il a été consumé par le feu et il est devenu un être de flammes.",
      adv: "Paria du Port de Rygann à [[freljord|Freljord]], Kegan Rodhe incendia son village avant d'être recueilli par {{Ryze}}. Malgré ses avertissements, il voulut s'emparer d'une [[runes-telluriques|Rune tellurique]] : la magie brute consuma son âme et donna naissance à Brand, un vengeur de feu qui traque les runes depuis des siècles."
    },
    bio: {
      origines: {
        deb: "Fils d'une guérisseuse, il était rejeté parce que son père était un pillard ennemi. À la mort de sa mère, il a brûlé le village et s'est enfui.",
        adv: "Sa mère, guérisseuse, les faisait vivre en marge du [[port-rygann|Port de Rygann]] ; les villageois le traitaient de « bâtard de raid ». Personne ne vint à ses funérailles ; Kegan incendia le village et partit, couvert de cicatrices."
      },
      evenements: {
        deb: "Il allait mourir de froid quand Ryze l'a trouvé et l'a pris comme élève. Mais un jour, il a voulu le pouvoir d'une Rune tellurique.",
        adv: "Réfugié dans une grotte pour y mourir, il fut recueilli par Ryze, qui le forma malgré sa magie sauvage et son impatience. En trouvant une rune, Kegan céda à la tentation ; Ryze le vit englouti par le feu, et l'être qui en sortit n'était plus son ami."
      },
      aujourdhui: {
        deb: "Brand a failli tuer Ryze. Il dort parfois sous terre et se réveille dès qu'il sent une Rune tellurique.",
        adv: "Il déchaîna une tempête de feu à laquelle Ryze survécut de justesse. Depuis des siècles, il traverse le ciel comme une comète ou dort sous terre, attendant l'odeur d'une autre rune. S'il en trouve une, peu de gens pourront l'arrêter."
      }
    },
    nouvelles: [CENDRES],
    relations: [
      { id: 'Ryze', type: 'mentor', phrase: "Son ancien maître, qui l'a recueilli et formé, et qu'il a presque tué après avoir été consumé par une rune." }
    ],
    univers: ['Ryze', 'Anivia', 'Lissandra', 'Nasus', 'Renekton', 'Xerath'],
    flous: [
      "La biographie ne dit pas quand Kegan a vécu : seulement que Brand existe « depuis des siècles ».",
      "Univers lie Brand à Anivia, Lissandra, Nasus, Renekton et Xerath, sans que sa biographie explique ces liens."
    ]
  },

  Evelynn: {
    slug: 'evelynn', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Evelynn est un démon. Elle prend l'apparence d'une femme séduisante pour attirer ses victimes, puis se nourrit de leur douleur. Elle est née des souffrances des Guerres runiques.",
      adv: "Ombre informe pendant des siècles, Evelynn s'éveilla en absorbant la souffrance des [[guerres-runiques|Guerres runiques]] et devint un parasite spirituel. Privée de cette douleur à la fin des guerres, elle apprit à la provoquer en se façonnant un corps désirable. Elle rêve de replonger le monde dans le chaos."
    },
    bio: {
      origines: {
        deb: "Au début, elle n'était qu'une ombre presque sans conscience.",
        adv: "Il y a une éternité, elle n'était qu'une forme primordiale, engourdie, à peine consciente."
      },
      evenements: {
        deb: "Pendant les Guerres runiques, elle a absorbé toute la douleur du monde et elle est devenue un démon. Quand les guerres ont cessé, elle s'est mise à faire souffrir les gens elle-même.",
        adv: "La souffrance des Guerres runiques l'éveilla et la transforma ; elle y trouvait un plaisir sans limite. La paix la laissa vide. Ses premiers corps faisaient fuir ses proies ; elle étudia les humains et façonna une apparence taillée pour leurs désirs."
      },
      aujourdhui: {
        deb: "Elle séduit, torture et tue. Une victime ne lui suffit jamais longtemps.",
        adv: "Elle torture ses amants jusqu'à la mort, mais leur douleur est trop brève. Elle rêve de l'extase permanente que lui offrait un monde en guerre."
      }
    },
    nouvelles: [
      { slug: 'evelynn-color-story', titre: 'La plus grande des marguerites', auteur: '', resume: "Evelynn rôde la nuit dans une ville et dédaigne les proies déjà brisées. Elle choisit un homme heureux, entouré de sa famille, car il a bien plus à perdre… et donc plus de souffrance à offrir." }
    ],
    relations: [
      { id: 'Locke', type: 'rival', phrase: "Selon la page de Locke, ils se sont déjà affrontés : il la neutralise, puis la laisse partir contre des informations." },
      { id: 'Vayne', type: 'ennemi', incertain: true, phrase: "Le démon qui a tué les parents de Vayne lui ressemble, et Univers lie les deux champions, mais la biographie de Vayne ne la nomme pas." }
    ],
    univers: ['Vayne', 'TahmKench', 'Ryze'],
    flous: [
      "La biographie de Vayne décrit le meurtrier de ses parents sans le nommer ; le lien avec Evelynn n'est qu'un indice."
    ]
  },

  Fiddlesticks: {
    slug: 'fiddlesticks', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Fiddlesticks est un démon très ancien, qui ressemble à un épouvantail entouré de corbeaux. Partout, on raconte des histoires sur lui pour faire peur aux enfants. Il s'est réveillé dans les campagnes de Demacia.",
      adv: "Entité plus ancienne que l'histoire, peut-être « le démon qui précédait la connaissance des démons », Fiddlesticks n'existe plus que dans des contes de [[freljord|Freljord]] à [[shurima|Shurima]]. Attiré par la peur qui règne dans l'arrière-pays de [[demacia|Demacia]], il s'y est réveillé : villages vidés, voyageurs disparus, survivants qui parlent de faux corbeaux."
    },
    bio: {
      origines: {
        deb: "Selon une légende, un jeune mage l'a invoqué dans une tour au bord de la mer, et tous ont disparu.",
        adv: "La légende parle d'un mage imprudent qui, dans une tour en bord de mer, invoqua une chose plus ancienne que l'histoire ; le mage, la créature et la tour se perdirent dans le temps."
      },
      evenements: {
        deb: "Chaque peuple raconte sa propre version : un monstre fait d'armures à Freljord, une silhouette sur un îlot à Bilgewater, un fermier revenu d'entre les morts à Noxus.",
        adv: "Freljord parle d'un monstre de casques et de fourrures surgissant des tombes, Bilgewater d'une silhouette sur un atoll, Targon d'un enfant du crépuscule qui lui vola sa seule joie, Noxus d'un fermier livré aux corbeaux. Ces récits ont été tant réécrits qu'ils sont devenus des fables."
      },
      aujourdhui: {
        deb: "Il est de retour en Demacia et sème la terreur. Les gens accusent les mages, mais c'est lui.",
        adv: "Les protectorats ruraux se vident, les patrouilles ne reviennent pas. On accuse les mages renégats en ces temps de rébellion, mais c'est une créature informe qui imite ceux qui la craignent. Sa biographie conclut simplement : Fiddlesticks est réel."
      }
    },
    nouvelles: [
      { slug: 'fiddlesticks-color-story', titre: 'Voix', auteur: '', resume: "Un survivant terrifié raconte comment une milice de paysans demaciens, partie chasser de prétendus mages, a été décimée par des voix, des corbeaux de fumée et un épouvantail. Il croit l'entendre encore." }
    ],
    relations: [],
    univers: ['Nocturne', 'Shaco'],
    flous: [
      "Toute la biographie repose sur des légendes contradictoires ; elle-même répète « du moins, c'est ce que disent les histoires »."
    ]
  },

  Fizz: {
    slug: 'fizz', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Fizz est un yordle qui vit dans la mer. Sa cité sous-marine a été détruite par des monstres il y a très longtemps. Après un très long sommeil, il est arrivé à Bilgewater, où il joue des tours aux marins.",
      adv: "Yordle accueilli dans une grande cité sous-marine de la [[mer-gardien|mer du Gardien]], Fizz la vit anéantie par les [[gigalodons]]. Il dériva, endormi, pendant des millénaires, avant de remonter vers la surface et de suivre les navires jusqu'à [[bilgewater|Bilgewater]], où il est devenu le Filou des mers, aussi espiègle qu'imprévisible."
    },
    bio: {
      origines: {
        deb: "Il vivait dans une ville au fond de l'océan, avec un peuple qui l'aimait bien, même s'il n'était pas des leurs.",
        adv: "Les océans abritaient des civilisations plus anciennes que celles des terres. Fizz vivait parmi les artisans et guerriers d'une cité, qui le traitaient en égal pour son esprit joueur."
      },
      evenements: {
        deb: "D'énormes requins-dragons, les gigalodons, ont détruit la ville. Fizz est arrivé trop tard et, désespéré, il s'est endormi pendant des milliers d'années.",
        adv: "Le réchauffement des mers chassa les prédateurs de leurs fosses. Parti chercher des survivants d'autres colonies, Fizz revint trop tard : les gigalodons avaient tout détruit. Sa magie s'éteignant, il dériva, perdu dans ses rêves pendant des millénaires."
      },
      aujourdhui: {
        deb: "Des pièces jetées dans l'eau l'ont réveillé. À Bilgewater, il guide ou piège les marins, et il n'aime pas les avares.",
        adv: "Des pièces de bronze tombées d'un navire le réveillèrent. Il prit les offrandes des marins pour des signes d'amitié et les suivit jusqu'à Bilgewater. Il peut mener les pêcheurs vers le poisson ou vers le calme plat, et les capitaines cupides finissent souvent sur les récifs."
      }
    },
    nouvelles: [
      { slug: 'fizz-color-story', titre: 'Le kraken porte-bonheur', auteur: '', resume: "Un vieux marin unijambiste de Bilgewater raconte à des enfants sa rencontre avec le Filou des mers : la pièce offerte à la mer par son capitaine, volée par Fizz, et le naufrage qui suivit." }
    ],
    relations: [],
    univers: ['Illaoi', 'Nami', 'Nautilus'],
    flous: [
      "La biographie ne nomme pas le peuple de la cité engloutie ; elle précise seulement que Fizz n'en faisait pas partie.",
      "Les pouvoirs que lui prêtent les habitants de Bilgewater (commander des créatures, percer les coques) sont présentés comme des rumeurs."
    ]
  },

  Jax: {
    slug: 'jax', region: 'unaffiliated', faction: null,
    resume: {
      deb: "Jax est un ancien guerrier d'Icathia, un royaume détruit par le Néant il y a très longtemps. Il porte la dernière lumière d'Icathia et cherche des guerriers assez forts pour combattre le Néant avec lui.",
      adv: "Né Saijax à [[icathia|Icathia]], satrapie de Shurima, il rejoignit les [[kohari|Kohari]] lors de la révolte qui libéra le [[neant|Néant]]. Survivant de la destruction de sa patrie, il emporta un bâton-brasero dont le feu peut blesser le Néant. Il parcourt le monde depuis des siècles pour reformer les Kohari, prêt à affronter seul le Néant s'il le faut."
    },
    bio: {
      origines: {
        deb: "Son père lui racontait la cruauté de Shurima, qui avait conquis Icathia. Jax a grandi plein de colère et s'est entraîné au combat.",
        adv: "Son père avait vu l'empereur exhiber les corps des Kohari, gardes du Mage royal, et empaler celui-ci aux portes de la ville. Saijax hérita de cette rancœur et étudia les armes auprès de maîtres shurimiens comme des anciens de son clan."
      },
      evenements: {
        deb: "Icathia a découvert le Néant et s'en est servie contre Shurima. Le Néant a tout détruit. Jax a survécu et a gardé une flamme capable de le combattre.",
        adv: "Un séisme à [[saabera|Saabera]] révéla le Néant ; Saijax escorta les mages qui l'étudiaient et regretta de ne pas les avoir tués. Le conseil couronna un nouveau Mage royal ; Saijax, devenu Kohari, vainquit même un Transfiguré. Face à l'Ost, les mages libérèrent le Néant, qui engloutit tout. Prêt à se donner la mort, il trouva un bâton-brasero encore allumé."
      },
      aujourdhui: {
        deb: "Il a pris le nom de Jax. Il voyage partout, défie les meilleurs combattants et attend le retour du Néant.",
        adv: "Par honte, il abandonna son nom pour celui de Jax. La flamme a prolongé sa vie, mais faiblit loin d'Icathia ; il a compris qu'il devait revenir se battre. Il cherche des guerriers dignes des Kohari, sans en avoir encore trouvé."
      }
    },
    nouvelles: [
      { slug: 'jax-color-story', titre: 'Nul ne passera', auteur: '', resume: "Assis au milieu d'un pont demacien, Jax bat les uns après les autres les soldats venus le déloger, en mangeant des œufs durs. Arrive enfin {{Fiora}}, qui déclare que c'est son pont : Jax tient un adversaire à sa mesure." },
      ICATHIA
    ],
    relations: [],
    univers: ['Aatrox', 'Fiora', 'Kassadin', 'Zilean'],
    flous: [
      "La biographie de Jax dit que les mages libérèrent le Néant pendant la bataille contre l'Ost ; celle d'{{Aatrox}} dit seulement que les Icathiens en perdirent le contrôle. Les deux racontent la même catastrophe, vue de deux camps.",
      "Le nom complet de Jax est donné sous deux formes : Saijax Cail-Rynx Icath'un, puis Saijax Cail-Rynx Kohari Icath'un après son entrée chez les Kohari."
    ]
  }
};
