// Lore des champions de Freljord, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.
// Chaque texte existe en deux versions : deb (l'essentiel, phrases simples) et adv (tous les détails).

export default {
  Anivia: {
    slug: 'anivia', region: 'freljord', faction: 'demi-dieux',
    resume: {
      deb: "Anivia est un grand oiseau de glace, une demi-déesse de Freljord. Elle meurt et renaît depuis toujours, et son retour annonce souvent une grande menace.",
      adv: "Demi-déesse ancestrale de [[freljord]], le Cryophénix incarne le cycle de la vie, de la mort et de la renaissance. Les tribus lui attribuent l'hiver, les vents et le don de la [[glace-pure]] ; chacune de ses renaissances ouvre une nouvelle ère et précède souvent un danger majeur."
    },
    bio: {
      origines: {
        deb: "Les chants des tribus racontent que la neige est née quand Anivia est sortie de son œuf de glace. Elle a guidé les premiers humains arrivés à Freljord vers des vallées abritées.",
        adv: "Selon les chants des [[notais|Notaïs]], les flocons sont les éclats de son œuf, projetés dans le ciel à sa naissance ; selon la tribu des Cornoirs, les vents glacés viennent de ses premiers battements d'ailes. Quand les premiers mortels arrivèrent, incapables de supporter le froid, elle les conduisit vers des vallées isolées et veilla sur eux pendant des siècles. Ils se mirent à la vénérer, mais leurs querelles déçurent son espoir de les voir défendre ensemble leur terre."
      },
      evenements: {
        deb: "Anivia a puni des envahisseurs avec une tempête de neige qui aurait duré un siècle. On dit qu'elle s'est déjà sacrifiée pour arrêter des monstres, avant de revenir à la vie.",
        adv: "Les légendes lui prêtent une tempête « d'un siècle et un jour » contre l'armée d'un roi cupide venu du sud : les pierres dressées de la Plaine mordante seraient ses soldats. Elle aurait protégé toute sa vie la chef de guerre [[sublimes|sublimée]] Ulla Brise-Lance, puis l'aurait accueillie à sa mort. Une autre saga raconte qu'elle s'écrasa volontairement au sol pour ensevelir des « marcheurs sinistres » qu'elle ne pouvait vaincre. Abattue plusieurs fois, elle est toujours revenue, parfois après des siècles."
      },
      aujourdhui: {
        deb: "Des chamans disent qu'Anivia est revenue et qu'elle s'est montrée à {{Ashe}}. Si c'est vrai, une grande menace approche.",
        adv: "De plus en plus de chamans et de [[gardiens-des-esprits]] affirment qu'elle est sortie de son œuf et s'est présentée devant {{Ashe}}, peut-être parce qu'elle voit en elle la personne capable d'unir [[freljord]]. Sa biographie pose elle-même la question : si le Cryophénix est de retour, quelle menace vient-il affronter ?"
      }
    },
    nouvelles: [
      { slug: 'legend-of-the-frozen-watchers', titre: 'La légende des Veilleurs de glace', auteur: '', resume: "Le récit interdit par {{Lissandra}} : comment les [[trois-soeurs|Trois Sœurs]] affrontèrent les [[veilleurs|Veilleurs]], et comment la Sorcière de glace les scella sous la glace en sacrifiant ses sœurs." },
      { slug: 'tales-of-ornn', titre: "Les contes oubliés d'Ornn", auteur: '', resume: "Une conteuse transmet aux enfants les légendes perdues d'{{Ornn}} et des [[feux-de-latre|Feux de l'Âtre]], où apparaissent aussi les autres demi-dieux de Freljord." }
    ],
    relations: [
      { id: 'Volibear', type: 'rival', phrase: "Quand les Trois Sœurs prirent le pouvoir, Anivia choisit de travailler avec elles, alors que Volibear voulait les détruire." },
      { id: 'Ornn', type: 'allie', incertain: true, phrase: "Tous deux sont des demi-dieux anciens de Freljord et apparaissent dans les mêmes légendes ; les sources ne précisent pas leur lien exact." },
      { id: 'Ashe', type: 'allie', incertain: true, phrase: "Selon une rumeur rapportée par des chamans, Anivia se serait présentée devant Ashe, peut-être pour soutenir son projet d'unité." }
    ],
    univers: ['Ornn', 'Volibear', 'Ashe', 'Nunu'],
    flous: [
      "Les récits sur Anivia sont des légendes de tribus, souvent invérifiables : sa biographie elle-même les présente comme « ce que racontent les sagas ».",
      "La biographie d'{{Aurora}} évoque « Ysjarn, le cryophénix » qui perpétue le cycle de la vie et de la mort. Les sources ne disent pas clairement s'il s'agit d'un autre nom d'Anivia."
    ]
  },

  Ashe: {
    slug: 'ashe', region: 'freljord', faction: 'avarosans',
    resume: {
      deb: "Ashe est la reine des Avarosans. Elle porte l'arc légendaire d'Avarosa et rêve d'unir toutes les tribus de Freljord, mais beaucoup de monde s'y oppose.",
      adv: "Fille de [[grena|Grena]] et [[sublimes|Sublimée]] capable de manier la [[glace-pure]], Ashe a fait des [[avarosans|Avarosans]] la plus grande coalition de tribus que [[freljord]] ait connue depuis des générations. Beaucoup la croient réincarnation d'[[avarosa|Avarosa]] ; elle-même doit au moins faire semblant d'y croire pour tenir une paix fragile, menacée par la [[griffe-hivernale|Griffe hivernale]], les intrigues et les puissances étrangères."
    },
    bio: {
      origines: {
        deb: "Ashe est la fille de Grena, cheffe d'une petite tribu. Enfant, sa meilleure amie était Sejuani, mais une dispute entre leurs familles les a séparées.",
        adv: "Fille unique de Grena, matriarche de la petite tribu des Avarosans, Ashe se sentait isolée par son héritage guerrier. Ses seuls moments de répit étaient les étés de chasse avec {{Sejuani}} autour des Rocs d'Ornnkaal. Quand Grena offensa [[hejian|Hejian]], la grand-mère de Sejuani, l'amitié entre les deux tribus prit fin. Grena se lança alors dans la quête du « Trône d'Avarosa », un trésor légendaire, et ses prises de risque coûtèrent cher à son peuple."
      },
      evenements: {
        deb: "Sa mère est morte pendant un raid. Seule, Ashe a trouvé l'arc d'Avarosa dans une tombe gelée, puis elle a accueilli dans sa tribu tous les peuples perdus qu'elle croisait.",
        adv: "Grena mourut lors d'un raid inutile ; Ashe dut fuir avec les restes de sa tribu. En suivant la dernière carte de sa mère, elle trouva dans un glacier la tombe supposée d'Avarosa et son [[arc-avarosa|arc de glace pure]], et vengea Grena. En marchant vers l'ouest puis le sud, elle refusa d'asservir les vaincus et les intégra à sa tribu ; sa renommée grandit et beaucoup la crurent Avarosa revenue. Pour nourrir les siens, elle s'appuya sur ces mythes pour nouer des alliances avec les puissantes tribus du sud. Pour éviter qu'un mariage avec l'une d'elles n'enrage les autres, elle prit pour seul [[lie-par-le-sang|Lié-par-le-sang]] un vagabond sans pouvoir élémentaire : {{Tryndamere}}."
      },
      aujourdhui: {
        deb: "Ashe dirige aujourd'hui la plus grande alliance de tribus de Freljord. Mais cette paix est fragile, et son ancienne amie Sejuani veut la détruire.",
        adv: "Le mariage était politique, mais une affection sincère est née entre Ashe et Tryndamere. Sa coalition reste instable : intrigues internes, puissances étrangères, horde de la [[griffe-hivernale|Griffe hivernale]] menée par {{Sejuani}}, et {{Lissandra}} qui surveille les deux femmes en cherchant à les dresser l'une contre l'autre."
      }
    },
    nouvelles: [
      { slug: 'ashe-color-story', titre: 'La voie la plus difficile', auteur: 'Lillian Herington', resume: "Lors d'une grande fête des moissons, Ashe doit choisir entre vengeance et pardon face à une tribu qui l'a blessée. Elle choisit d'en faire des Avarosans, en gardant sa colère pour elle." }
    ],
    relations: [
      { id: 'Sejuani', type: 'rival', phrase: "Amies d'enfance, elles sont devenues rivales : Sejuani accuse Ashe d'avoir trahi leur amitié et l'héritage de Grena, et veut détruire sa coalition." },
      { id: 'Tryndamere', type: 'amoureux', phrase: "Son époux et unique Lié-par-le-sang : un mariage d'abord politique, devenu une affection sincère." },
      { id: 'Braum', type: 'allie', phrase: "Braum croit qu'Ashe peut mettre fin aux guerres de tribus ; les Avarosans l'ont adopté de façon officieuse." },
      { id: 'Lissandra', type: 'ennemi', phrase: "La Sorcière de glace fait éliminer depuis des siècles les « réincarnations » d'Avarosa, et surveille Ashe pour la dresser contre Sejuani." },
      { id: 'Gragas', type: 'allie', phrase: "Gragas a fait échouer, par une bagarre puis une tournée générale, une guerre entre deux tribus qui négociaient avec Ashe." },
      { id: 'Anivia', type: 'allie', incertain: true, phrase: "Des chamans affirment qu'Anivia s'est présentée devant elle ; rien ne le confirme." }
    ],
    univers: ['Sejuani', 'Tryndamere', 'Braum', 'Lissandra'],
    flous: [
      "Ashe est-elle vraiment la réincarnation d'Avarosa ? Les sources présentent cela comme une croyance de ses partisans, à laquelle elle « doit au moins faire semblant de croire ». Rien ne tranche."
    ]
  },

  Aurora: {
    slug: 'aurora', region: 'freljord', faction: null,
    resume: {
      deb: "Aurora est une vastaya (une créature mi-humaine, mi-animale) qui voit à la fois le monde réel et le monde des esprits. Elle aide les esprits perdus à rentrer chez eux.",
      adv: "Vastaya de la tribu des Bryni, Aurora perçoit en même temps le monde matériel et le [[royaume-spirituel]]. Elle soigne des esprits devenus « fous » et voyage avec l'un d'eux, un élan monstrueux qui s'avère être [[hestrelk|Hestrelk]], un demi-dieu oublié, frère d'{{Ornn}}."
    },
    bio: {
      origines: {
        deb: "Petite, Aurora parlait à des amis que personne d'autre ne voyait. Seule sa grand-tante Havu la croyait. En grandissant, elle a compris que ces amis étaient de vrais esprits.",
        adv: "Née au village retiré d'Aamu, chez les Bryni, Aurora vivait entourée de créatures invisibles pour les autres ; même ses parents les croyaient imaginaires. Sa grand-tante Havu l'encouragea à aimer ce qui la rendait unique. Aurora comprit qu'elle voyait à travers le voile qui sépare les mortels des esprits, et entreprit de documenter ce monde. Elle découvrit aussi qu'elle pouvait aider les esprits égarés, rendus féroces par des affaires mortelles, en trouvant la source de leur douleur."
      },
      evenements: {
        deb: "En voyage, elle a rencontré un esprit en forme d'élan, devenu fou. Pour le soigner, elle est allée voir Udyr, puis le dieu forgeron Ornn.",
        adv: "Elle gagna la confiance d'un esprit enragé à forme d'élan, qu'elle cacha dans le royaume spirituel faute de pouvoir le soigner. Les gardiens des esprits l'envoyèrent vers {{Udyr}}, qui reconnut la puissance de l'élan sans pouvoir communier avec lui et lui conseilla de chercher les demi-dieux. Aurora retrouva l'[[atre-foyer|Âtre-Foyer]] en ruines, ouvrit un passage entre les mondes et entra dans la forge d'{{Ornn}}. Méfiant au départ, Ornn finit par lui révéler le nom de son compagnon : Haestryr, autrefois appelé Hestrelk, un de ses frères devenu l'ombre de lui-même avec le déclin des cultes anciens. Il lui parla aussi d'Ysjarn le cryophénix et de son frère Valhir."
      },
      aujourdhui: {
        deb: "Aurora voyage entre les deux mondes à travers Freljord. Elle cherche les autres demi-dieux pour guérir son compagnon.",
        adv: "Convaincue que les demi-dieux peuvent guérir Hestrelk, Aurora parcourt Freljord en passant d'un royaume à l'autre, toujours en quête de savoir."
      }
    },
    nouvelles: [],
    relations: [
      { id: 'Ornn', type: 'allie', phrase: "Ornn a fini par lui faire confiance et lui a révélé que son élan est son frère Hestrelk." },
      { id: 'Udyr', type: 'allie', phrase: "Udyr a reconnu la puissance de son compagnon et l'a orientée vers les demi-dieux." }
    ],
    univers: ['Ornn', 'Udyr', 'Anivia', 'Volibear'],
    flous: [
      "Ornn parle à Aurora d'« Ysjarn, le cryophénix » et de son frère « Valhir ». Valhir est donné comme un des noms de {{Volibear}} dans la biographie de ce dernier ; pour Ysjarn, les sources ne disent pas s'il s'agit d'{{Anivia}}."
    ]
  },

  Braum: {
    slug: 'braum', region: 'freljord', faction: null,
    resume: {
      deb: "Braum est un géant au grand cœur qui protège tout le monde avec son énorme bouclier. Il rêve que toutes les tribus de Freljord forment une seule famille.",
      adv: "[[sublimes|Sublimé]] à la force légendaire, Braum parcourt [[freljord]] pour secourir quiconque en a besoin, sans allégeance à une tribu. Son [[bouclier-braum|bouclier]], une porte enchantée indestructible, lui vaut l'hostilité inexpliquée des [[gardiens-du-givre|Gardiens du givre]]. Il soutient {{Ashe}}, qu'il croit capable d'unir Freljord."
    },
    bio: {
      origines: {
        deb: "Sa mère lui a appris que la force sert à protéger, pas à dominer. Un jour, elle a aidé une tribu ennemie, et les deux tribus sont devenues amies.",
        adv: "Issue d'une lignée de bergers, la mère de Braum lui apprit que le vrai courage est de protéger les plus faibles. Quand des géants de glace ravagèrent une tribu voisine qui pillait leurs troupeaux, elle alla secourir les survivants ; les deux tribus devinrent alliées. Braum jura alors de réunir la grande « famille » de Freljord. Devenu un héros local, il sauvait les enfants tombés dans les ravins et les voyageurs perdus."
      },
      evenements: {
        deb: "On raconte beaucoup d'histoires exagérées sur Braum, et il en rit. À Rakelstake, il a protégé un guerrier vaincu contre la fureur de Tryndamere, puis ils sont devenus amis.",
        adv: "Les récits de ses exploits deviennent de plus en plus fantaisistes, et Braum ne les dément jamais. L'un d'eux dit que son bouclier était une porte enchantée qui fermait une caverne : il aurait traversé la roche à coups de poing pour sauver un petit troll prisonnier, puis arraché la porte. Au site sacré de [[rakelstake|Rakelstake]], où les tribus écoutaient {{Ashe}}, il s'interposa, bouclier levé, quand {{Tryndamere}} allait tuer un adversaire déjà vaincu ; la rage du barbare retombée, les deux hommes finirent par trinquer. Certains disent que c'est Braum qui présenta Tryndamere à Ashe."
      },
      aujourdhui: {
        deb: "Braum soutient Ashe sans appartenir à sa tribu. Les Gardiens du givre lui en veulent à cause de son bouclier, et il ne sait pas pourquoi.",
        adv: "Officieusement adopté par les [[avarosans|Avarosans]], Braum rêve de prendre sa retraite comme berger de Poros une fois Freljord unifié. Il ne se connaît pas d'ennemi, mais les [[gardiens-du-givre|Gardiens du givre]] s'en prennent à lui depuis qu'il a trouvé son bouclier, sans qu'il comprenne ce qui les intéresse dans cette porte."
      }
    },
    nouvelles: [
      { slug: 'braum-color-story', titre: 'La tombe du jeune troll', auteur: '', resume: "Une grand-mère raconte à sa petite-fille comment Braum aurait trouvé son bouclier en sauvant un petit troll enfermé derrière une porte enchantée." }
    ],
    relations: [
      { id: 'Ashe', type: 'allie', phrase: "Il croit qu'Ashe peut finir les guerres de tribus ; les Avarosans l'ont adopté sans cérémonie." },
      { id: 'Tryndamere', type: 'allie', phrase: "Il a arrêté sa rage à Rakelstake avec son bouclier ; ils ont fini par rire et trinquer ensemble." },
      { id: 'Lissandra', type: 'ennemi', phrase: "Les Gardiens du givre de Lissandra le harcèlent à cause de son bouclier, sans qu'il sache pourquoi." }
    ],
    univers: ['Ashe', 'Tryndamere', 'Lissandra', 'Ornn'],
    flous: [
      "L'origine du bouclier est incertaine : la biographie de Braum présente l'histoire de la porte comme une légende qu'il ne dément pas, et celle d'{{Ornn}} rapporte que « certains disent » que le bouclier sort de ses forges. Personne ne l'a vérifié.",
      "Le lien avec les Gardiens du givre est posé comme un mystère : leurs raisons ne sont pas expliquées."
    ]
  },

  Gnar: {
    slug: 'gnar', region: 'freljord', faction: null, courte: true,
    resume: {
      deb: "Gnar est un petit yordle préhistorique, resté gelé pendant très longtemps. Quand il se met en colère, il devient énorme.",
      adv: "[[yordles|Yordle]] d'une époque antérieure à l'hiver de [[freljord]], Gnar a été congelé par une magie élémentaire alors qu'il se jetait sur un monstre surgi d'un abîme. Réveillé bien plus tard dans un monde couvert de neige, il ignore tout de ce qui s'est passé."
    },
    bio: {
      origines: {
        deb: "Il y a très longtemps, Gnar vivait librement dans un Freljord sans glace. Son trésor était une vieille mâchoire qu'il lançait comme un boomerang.",
        adv: "Avant que la glace ne donne son nom à Freljord, Gnar vivait parmi les tribus du nord avec d'autres yordles. Colérique, il se sentait proche des « grands yordles à fourrure blanche » qui vivaient à l'écart. Son trésor : une mâchoire de [[druvask|drüvask]] qu'il lançait comme un boomerang, en se prenant pour un chasseur."
      },
      evenements: {
        deb: "Un jour, un monstre à un seul œil est sorti de la terre. Gnar est devenu géant pour le combattre, mais un froid magique l'a gelé sur place.",
        adv: "Sentant le monde s'assombrir et les tribus se battre, Gnar rejoignit les grands yordles blancs dans de hautes montagnes où se trouvaient aussi de nombreux mortels. Le sol s'ouvrit : un monstre à cornes, à tentacules et à œil unique en sortit. Furieux, Gnar grandit jusqu'à leur taille et bondit, rocher en main, mais une magie élémentaire plus froide que l'hiver le figea, comme tout le reste, monstre compris."
      },
      aujourdhui: {
        deb: "Quand il s'est réveillé, tout le monde avait disparu et la neige couvrait tout. Il a retrouvé son boomerang et part à l'aventure.",
        adv: "À son réveil, il n'y avait plus personne et tout était couvert de neige. Gnar ignore toujours ce qui s'est passé ; il a retrouvé son boomerang et explore ce monde nouveau."
      }
    },
    nouvelles: [
      { slug: 'snow-day', titre: 'Jour de neige', auteur: '', resume: "Une journée de blizzard dans la vie de Gnar, qui découvre que les animaux de ce nouveau monde ne sont plus ceux qu'il connaissait." },
      { slug: 'gnar-color-story', titre: 'Le chasseur chassé', auteur: 'Leslee Sullivant', resume: "Un chasseur traque une bête aux traces impressionnantes et tombe sur un petit yordle… avant de comprendre qu'il a commis une terrible erreur." }
    ],
    relations: [],
    univers: ['Nunu', 'Rengar'],
    flous: [
      "Le monstre « à œil unique » sorti de l'abîme et la magie de glace qui gèle tout ressemblent beaucoup à la chute des [[veilleurs|Veilleurs]] racontée par {{Lissandra}}. La biographie de Gnar ne fait pas le lien : c'est une hypothèse, pas un fait.",
      "Les « grands yordles à fourrure blanche » sont vus avec les yeux de Gnar ; la biographie ne les nomme pas. Il pourrait s'agir de [[yetis|yétis]], sans certitude."
    ]
  },

  Gragas: {
    slug: 'gragas', region: 'freljord', faction: null,
    resume: {
      deb: "Gragas est un brasseur géant qui cherche à créer la bière parfaite. Sans le vouloir, il a déjà empêché une guerre entre deux tribus.",
      adv: "Brasseur colossal et bagarreur, Gragas parcourt [[freljord]] en quête des ingrédients de la bière ultime, la seule qui pourrait enfin l'enivrer. Un éclat de glace qui ne fond jamais garde sa bière à la température parfaite."
    },
    bio: {
      origines: {
        deb: "Gragas est si énorme qu'il n'arrive jamais à être ivre. Il a donc décidé d'inventer lui-même la bière la plus forte du monde.",
        adv: "Sa constitution massive l'empêchait d'atteindre l'ivresse, même après une douzaine de tonneaux. Il décida de consacrer sa vie à concevoir la bière ultime, en cherchant les ingrédients les plus improbables. Sa quête le mena à Freljord, à la recherche de l'eau arctique la plus pure."
      },
      evenements: {
        deb: "Dans le blizzard, il a trouvé un éclat de glace magique. En partageant sa bière, il a réconcilié deux tribus qui allaient se battre devant Ashe.",
        adv: "Perdu dans le blizzard, il découvrit au bord d'un abîme un éclat de glace sans défaut qu'on ne pouvait faire fondre, qui donna à sa bière des propriétés étonnantes. De retour vers la civilisation, il tomba sur une négociation tendue entre deux tribus au sujet d'une alliance avec {{Ashe}}. Insultés par son intrusion, les guerriers l'attaquèrent ; il répondit par une bagarre mémorable. Au réveil, Ashe proposa de trinquer, et les deux tribus se réconcilièrent autour de ses chopes."
      },
      aujourdhui: {
        deb: "Salué comme un héros, Gragas continue pourtant de chercher la bière parfaite à travers la toundra.",
        adv: "La guerre a été évitée et Gragas acclamé, mais il n'a toujours pas atteint son but : il repart dans la toundra chercher les ingrédients de la bière parfaite de Runeterra."
      }
    },
    nouvelles: [
      { slug: 'gragas-color-story', titre: 'Un pourboire bien mérité', auteur: 'Laura Michet', resume: "Dans une auberge d'un col entre Demacia et Freljord, un garçon qui travaille pour soigner sa sœur croise Gragas, avec des conséquences explosives… et un pourboire inattendu." }
    ],
    relations: [
      { id: 'Ashe', type: 'allie', phrase: "Sa bagarre puis sa bière ont réconcilié deux tribus qui négociaient avec Ashe ; c'est elle qui a proposé de trinquer." }
    ],
    univers: ['Tryndamere', 'Braum', 'Jax', 'Ashe'],
    flous: [
      "L'éclat de glace qui ne fond pas ressemble à de la [[glace-pure]], mais la biographie ne le nomme pas ainsi."
    ]
  },

  Lissandra: {
    slug: 'lissandra', region: 'freljord', faction: 'gardiens-du-givre',
    resume: {
      deb: "Lissandra, la Sorcière de glace, est une des trois sœurs légendaires de Freljord. Pour sauver le monde, elle a enfermé des êtres terribles sous la glace, mais elle a aussi trahi ses sœurs et ment depuis des millénaires.",
      adv: "Sœur d'[[avarosa|Avarosa]] et de [[serylda|Serylda]], Lissandra conclut jadis un pacte secret avec les [[veilleurs|Veilleurs]] du [[neant|Néant]], puis les emmura sous la [[glace-pure]] en sacrifiant ses sœurs. À la tête des [[gardiens-du-givre|Gardiens du givre]], elle a réécrit l'histoire de [[freljord]] pour cacher la vérité. Aujourd'hui, la glace qui retient les Veilleurs commence à fondre."
    },
    bio: {
      origines: {
        deb: "Il y a des milliers d'années, Lissandra et ses sœurs Avarosa et Serylda voulaient maîtriser les grandes forces du monde. Chacune y a perdu quelque chose : Lissandra, la vue.",
        adv: "À une époque antérieure aux sables de [[shurima]], Lissandra naquit avec Serylda et Avarosa. Serylda, voulant commander aux cieux, perdit la voix ; Avarosa, en regardant les ténèbres sous le monde, perdit l'ouïe ; Lissandra, en embrassant la magie sauvage du monde mortel, fut aveuglée par les griffes d'un dieu primitif. Unies, les trois sœurs étaient irrésistibles. Aveugle, Lissandra apprit à marcher dans les rêves."
      },
      evenements: {
        deb: "En secret, elle a passé un marché avec des êtres du Néant, les Veilleurs. Quand ils ont attaqué, elle les a enfermés sous la glace en sacrifiant ses sœurs. Puis elle a effacé cette histoire.",
        adv: "Dans les rêves, elle vit dans l'abîme non seulement une fin, mais une forme d'éternité. Sans prévenir ses sœurs, elle promit aux Veilleurs de préparer Runeterra à la venue du Néant, en échange d'une quasi-immortalité : ainsi naquirent les [[sublimes|Sublimés]]. Quand le Néant fit irruption au nord, elle sacrifia ses sœurs et leurs alliés pour emmurer les Veilleurs derrière une glace que rien ne peut faire fondre. Mais ils n'étaient qu'endormis : ils corrompent lentement la glace pure en [[glace-noire|glace noire]] et hantent ses rêves. Avec le premier des Gardiens du givre, elle confisqua archives et écrits, et fit tuer en secret celles qu'on saluait comme réincarnations d'Avarosa ou de Serylda."
      },
      aujourdhui: {
        deb: "Lissandra surveille Ashe et Sejuani, qui rappellent ses sœurs, et cherche à les monter l'une contre l'autre. Mais la glace qui retient les Veilleurs commence à fondre.",
        adv: "Elle se renouvelle périodiquement dans l'ombre. Deux puissantes Sublimées, l'une idéaliste ({{Ashe}}), l'autre conquérante ({{Sejuani}}), mènent désormais de nombreuses tribus : Lissandra les surveille et cherche à les dresser l'une contre l'autre, tout en verrouillant ce qu'elle a enfoui sous sa citadelle. Le temps presse : la glace fond."
      }
    },
    nouvelles: [
      { slug: 'legend-of-the-frozen-watchers', titre: 'La légende des Veilleurs de glace', auteur: '', resume: "Le récit interdit, puni de mort par Lissandra : la guerre contre les Veilleurs, présentée comme le martyre d'Avarosa et Serylda et le sauvetage du monde par la Sorcière de glace." },
      { slug: 'the-eye-in-the-abyss', titre: "L'Œil qui gît dans l'Abîme", auteur: 'Anthony Reynolds', resume: "Le Sublimé Sigvar, champion des Gardiens du givre, descend dans les profondeurs et revient avec une nouvelle terrible : la glace fond et « l'un des Neuf » a émergé." },
      { slug: 'dream-thief', titre: 'La voleuse de rêves', auteur: 'Matt Dunn', resume: "Lissandra voyage dans les rêves de ceux qu'elle manipule, tandis que cinq inconnus, attirés par ce qui ronge sous la glace, cherchent sa citadelle cachée." },
      { slug: 'tales-of-ornn', titre: "Les contes oubliés d'Ornn", auteur: '', resume: "Des légendes anciennes sur Ornn et les demi-dieux, que les Gardiens du givre ont tenté d'effacer." }
    ],
    relations: [
      { id: 'Ashe', type: 'ennemi', phrase: "Ashe passe pour la réincarnation d'Avarosa, le genre de figure que Lissandra fait disparaître depuis des siècles." },
      { id: 'Sejuani', type: 'ennemi', phrase: "La Griffe hivernale de Sejuani défie ouvertement les Gardiens du givre ; Lissandra l'oppose à Ashe." },
      { id: 'Trundle', type: 'allie', phrase: "Elle lui a offert la massue Boneshiver pour qu'il devienne roi des trolls et s'allie à ses Gardiens du givre." },
      { id: 'Volibear', type: 'ennemi', phrase: "Volibear voulait détruire les Trois Sœurs ; il raconte avoir aveuglé l'une d'elles, celle qui convoitait le pouvoir des demi-dieux." },
      { id: 'Braum', type: 'ennemi', phrase: "Ses Gardiens du givre s'en prennent à Braum depuis qu'il porte son bouclier, pour des raisons non expliquées." },
      { id: 'Nunu', type: 'ennemi', incertain: true, phrase: "Elle a longuement questionné l'enfant sur les chansons de sa mère et sur le yéti ; ses intentions restent troubles." }
    ],
    univers: ['Ashe', 'Sejuani', 'Nunu'],
    flous: [
      "La biographie de Lissandra dit qu'un « dieu primitif » l'a aveuglée, celle de {{Volibear}} qu'il a aveuglé « l'une des sœurs » qui voulait le pouvoir des demi-dieux. Les deux textes se répondent sans se nommer : le lien est très probable mais jamais écrit noir sur blanc.",
      "« La légende des Veilleurs de glace » est la version officielle des Gardiens du givre (Lissandra y sauve le monde) ; la biographie de Lissandra révèle son pacte secret. Les deux versions coexistent volontairement."
    ]
  },

  Nunu: {
    slug: 'nunu', region: 'freljord', faction: null, nom: 'Nunu et Willump',
    resume: {
      deb: "Nunu est un petit garçon qui voyage avec Willump, un yéti magique. Ensemble, ils parcourent Freljord pour retrouver la mère de Nunu.",
      adv: "Enfant [[notais|notaï]] séparé de sa mère [[layka|Layka]] lors d'une attaque, Nunu a reçu du dernier mage [[yetis|yéti]] le pouvoir de rendre son imagination réelle. Avec [[willump|Willump]], il suit les chansons de sa mère à travers [[freljord]], tandis que la [[glace-noire|glace obscure]] fond peu à peu."
    },
    bio: {
      origines: {
        deb: "Nunu voyageait avec sa mère Layka, qui transformait les histoires en chansons. Des pillards ont attaqué leur caravane, et ils ont été séparés.",
        adv: "Né chez les Notaïs, une tribu nomade, Nunu collectait avec sa mère Layka des contes qu'elle transformait en chansons. Pour ses cinq ans, elle lui offrit une flûte. Quand des pillards attaquèrent leur caravane, il fut séparé d'elle ; des [[gardiens-du-givre|Gardiens du givre]] recueillirent les enfants près de leur citadelle, mais refusèrent qu'il parte la chercher."
      },
      evenements: {
        deb: "Lissandra lui a parlé d'un monstre redoutable. Nunu est parti seul l'affronter avec sa flûte. Mais au lieu d'un monstre, il a trouvé un ami : le yéti Willump.",
        adv: "Il rencontra {{Lissandra}}, qui le questionna sur les chansons de sa mère et lui parla d'un monstre qui tuait chaque année les Gardiens du givre envoyés contre lui. Nunu comprit qu'elle s'intéressait au yéti de l'une de ces chansons et partit seul le défier. Le monstre était le dernier mage yéti, gardien d'une gemme qui façonne son apparence selon le regard des autres : les hommes cruels voyaient un monstre. Nunu, lui, vit quelqu'un qui avait besoin d'un ami, et lança une bataille de boules de neige. Touché par l'amour de l'enfant pour sa mère, le yéti lui transmit la magie de la gemme : Nunu répara sa flûte en glace pure et « imagina » un meilleur copain, Willump."
      },
      aujourdhui: {
        deb: "Nunu et Willump vivent de grandes aventures en suivant les chansons de Layka. Mais Willump sait qu'un danger se réveille sous la glace.",
        adv: "Guidés par les chansons de Layka, ils courent Freljord dans l'espoir qu'elle soit toujours en vie. Willump, qui a vu dans la gemme la fin de son peuple, « la menace qu'ils avaient enterrée » et « la trahison de l'aveugle », sait que la glace obscure fond au cœur de Freljord."
      }
    },
    nouvelles: [
      { slug: 'nunu-color-story', titre: 'Dur comme la pierre', auteur: 'David Slagle', resume: "Nunu entend de nouveau la chanson de sa mère en rêve et entraîne Willump sur sa piste ; un récit raconté en partie par le yéti." },
      { slug: 'frozen-hearts', titre: 'Cœurs gelés', auteur: 'David Slagle', resume: "Un souvenir tendre entre Nunu et sa mère, qui lui explique que la maison, c'est la personne qu'on aime, où que l'on aille." },
      { slug: 'legend-of-the-frozen-watchers', titre: 'La légende des Veilleurs de glace', auteur: '', resume: "Le récit interdit de la guerre contre les Veilleurs, qui éclaire « la menace enterrée » dont se souvient Willump." }
    ],
    relations: [
      { id: 'Lissandra', type: 'ennemi', incertain: true, phrase: "Lissandra cherchait à en savoir plus sur le yéti à travers lui ; Willump se souvient de « la trahison de l'aveugle »." }
    ],
    univers: ['Lissandra', 'Anivia'],
    flous: [
      "Le sort de Layka n'est pas connu : la biographie laisse ouverte la possibilité qu'elle soit vivante.",
      "Willump se rappelle la visite de « trois sœurs » et « la trahison de l'aveugle » : tout indique les Trois Sœurs et Lissandra, mais le texte reste allusif."
    ]
  },

  Olaf: {
    slug: 'olaf', region: 'freljord', faction: 'griffe-hivernale',
    resume: {
      deb: "Olaf est un guerrier qui veut mourir glorieusement au combat. Une prophétie lui a promis une mort paisible de vieillesse, alors il cherche les combats les plus dangereux.",
      adv: "Berzerker de la péninsule de [[lokfar|Lokfar]], Olaf a appris par les augures qu'il mourrait vieux et en paix, la pire malédiction pour les siens. Il a juré de défier ce destin et sert désormais {{Sejuani}}, qui lui a promis une mort digne de lui."
    },
    bio: {
      origines: {
        deb: "Dans son pays, Lokfar, mourir vieux est une honte. Quand les os d'une prophétie lui ont annoncé une longue vie, Olaf est devenu fou de rage.",
        adv: "À Lokfar, l'un des endroits les plus hostiles de [[freljord]], la pire malédiction est le vieil âge et l'oubli. Olaf, guerrier vaniteux couvert de trophées, fut mis au défi par un vieux combattant de consulter les augures. Les os annoncèrent une longue vie et une mort paisible : le clan se tut, et Olaf s'enfuit dans la nuit, décidé à contredire la prophétie."
      },
      evenements: {
        deb: "Il a tué un serpent de givre géant, puis d'autres monstres, sans jamais mourir. Il a fini par attaquer la Griffe hivernale et s'est battu à égalité avec Sejuani.",
        adv: "Il plongea dans la gueule du terrible serpent de givre de Lokfar et en ressortit vainqueur. Il chassa ensuite toutes les créatures légendaires, mais sa fureur le sauvait chaque fois au moment de mourir. Il décida alors d'affronter la pire tribu de Freljord, la [[griffe-hivernale|Griffe hivernale]] : il traversa des dizaines de guerriers et combattit {{Sejuani}} à égalité, au point d'ébranler le glacier."
      },
      aujourdhui: {
        deb: "Sejuani lui a proposé un marché : s'il combat pour elle, elle lui trouvera une mort glorieuse. Olaf a accepté.",
        adv: "Au point mort, Sejuani lui promit de lui trouver une mort glorieuse s'il prêtait sa hache à sa guerre de conquête. Olaf jura de tailler son destin dans les glaces de Freljord à ses côtés."
      }
    },
    nouvelles: [
      { slug: 'shadow-and-fortune-story', titre: 'Ombre et Fortune', auteur: '', resume: "Un long récit qui se déroule à [[bilgewater|Bilgewater]] après la chute du roi corsaire ; Olaf y croise plusieurs champions des Îles de la Flamme bleue et des Îles obscures." }
    ],
    relations: [
      { id: 'Sejuani', type: 'allie', phrase: "Il sert sa guerre de conquête en échange de la promesse d'une mort glorieuse." }
    ],
    univers: ['Sejuani', 'Volibear', 'MissFortune', 'Lucian'],
    flous: [
      "Le rôle exact d'Olaf dans « Ombre et Fortune » dépasse ce qu'en dit sa biographie : nous n'en résumons que le cadre."
    ]
  },

  Ornn: {
    slug: 'ornn', region: 'freljord', faction: 'demi-dieux',
    resume: {
      deb: "Ornn est le dieu forgeron de Freljord. Il vit seul sous un volcan et fabrique des objets légendaires. Un combat contre son frère Volibear a détruit le peuple qui l'admirait.",
      adv: "Aîné des enfants des demi-dieux qui ont façonné [[freljord]], Ornn préfère la solitude de sa forge sous un volcan. Ses apprentis mortels, les [[feux-de-latre|Feux de l'Âtre]], ont péri dans son affrontement avec son frère {{Volibear}}. Rongé par la culpabilité, il sent qu'une nouvelle ère approche, où Freljord aura besoin d'un bon forgeron."
    },
    bio: {
      origines: {
        deb: "Ornn est un demi-dieu très ancien qui aime le calme. Des artisans venus de partout s'étaient installés près de sa forge pour apprendre de lui.",
        adv: "Selon la légende, il est l'aîné des demi-dieux qui ont façonné la terre et conjuré les premières neiges. Discret, il forgeait sous un volcan endormi des artefacts d'une qualité extraordinaire. Des apprentis venus de tout [[valoran|Valoran]], les Feux de l'Âtre, s'installèrent sur les flancs de l'[[atre-foyer|Âtre-Foyer]] : forgerons, bâtisseurs et brasseurs. Ornn ne commentait leur travail que d'un hochement de tête, mais ils créèrent les meilleurs outils, bâtiments et bières de leur temps."
      },
      evenements: {
        deb: "En une seule nuit, un combat terrible entre Ornn et son frère Volibear a détruit l'Âtre-Foyer et tous les Feux de l'Âtre. Ornn s'est enfermé dans sa forge pendant des siècles.",
        adv: "En une nuit, un affrontement titanesque entre Ornn et {{Volibear}} réduisit l'Âtre-Foyer en caldeira fumante et ensevelit les Feux de l'Âtre. Ornn, qui avait vu chez eux le potentiel des mortels, fut dévasté et s'enterra des siècles dans sa forge. Ses exploits furent presque effacés par ses ennemis et par le temps ; seules quelques tribus issues d'anciens clans d'artisans s'en souviennent."
      },
      aujourdhui: {
        deb: "Ornn sent que le monde change : d'autres dieux reviennent, et des dangers anciens se réveillent. Il se prépare à aider Freljord.",
        adv: "Certains membres de sa famille semblent avoir repris forme physique, entourés de cultes de plus en plus violents ; Freljord est divisé et d'antiques horreurs guettent. Ornn sait que Runeterra aura besoin d'un forgeron. Il a récemment accueilli {{Aurora}} et lui a révélé le nom de son compagnon, son frère [[hestrelk|Hestrelk]]."
      }
    },
    nouvelles: [
      { slug: 'ornn-color-story', titre: 'La Voix du Foyer', auteur: 'Matt Dunn', resume: "Une tribu chassée par la Griffe hivernale gravit une montagne vers un feu mystérieux et en redescend transformée, portant les symboles du marteau et du bélier." },
      { slug: 'tales-of-ornn', titre: "Les contes oubliés d'Ornn", auteur: '', resume: "Une conteuse transmet aux enfants les légendes du « dieu oublié », des Feux de l'Âtre et de ses frères et sœurs demi-dieux." }
    ],
    relations: [
      { id: 'Volibear', type: 'famille', phrase: "Son frère. Ils combattaient côte à côte, jusqu'au jour où Ornn refusa d'armer les Ursidés ; leur combat détruisit l'Âtre-Foyer." },
      { id: 'Aurora', type: 'allie', phrase: "Il a fini par lui faire confiance et lui a confié le vrai nom de son compagnon, son frère Hestrelk." },
      { id: 'Anivia', type: 'allie', incertain: true, phrase: "Tous deux sont des demi-dieux de Freljord ; les sources ne disent pas quel lien les unit." }
    ],
    univers: ['Volibear', 'Anivia', 'Braum'],
    flous: [
      "Pourquoi Ornn et Volibear se sont-ils battus ? La biographie d'Ornn dit que leurs raisons « resteront obscures aux humains » ; celle de Volibear explique qu'Ornn refusa de forger des armes pour les Ursidés. Ce sont deux points de vue, pas forcément contradictoires.",
      "Le bouclier de {{Braum}} viendrait de ses forges selon « certains », sans confirmation."
    ]
  },

  Sejuani: {
    slug: 'sejuani', region: 'freljord', faction: 'griffe-hivernale',
    resume: {
      deb: "Sejuani est la cheffe de guerre de la Griffe hivernale, une tribu redoutée. Elle chevauche un énorme sanglier, Bristle, et veut conquérir tout Freljord, en commençant par écraser son ancienne amie Ashe.",
      adv: "[[sublimes|Sublimée]] à la tête de la [[griffe-hivernale|Griffe hivernale]], Sejuani a pris le pouvoir contre sa mère [[kalkia|Kalkia]] et les Prêtres du givre, puis rassemblé une horde où se mêlent chamans réprouvés, [[gardiens-des-esprits]] et fidèles des dieux anciens. Elle juge qu'{{Ashe}} a trahi leur amitié et l'héritage de [[grena|Grena]], et veut prouver qu'elle seule mérite de gouverner [[freljord]]."
    },
    bio: {
      origines: {
        deb: "Sa mère, Kalkia, est partie quand elle était petite. Élevée durement par sa grand-mère, Sejuani n'a connu la tendresse que chez les Avarosans, avec son amie Ashe.",
        adv: "Née d'un mariage politique, elle fut abandonnée par sa mère Kalkia, partie retrouver un ancien amour ; la tribu périclita. Élevée par sa grand-mère [[hejian|Hejian]], dont elle ne combla jamais les attentes, Sejuani ne connut l'affection qu'en passant ses étés chez les [[avarosans|Avarosans]], tribu sœur : elle admirait Grena, qui avait jadis vaincu Kalkia en duel, et {{Ashe}} était sa seule amie. Quand Grena critiqua la façon dont Hejian traitait Sejuani, Hejian rompit tout lien."
      },
      evenements: {
        deb: "Pour prendre le pouvoir, elle a attaqué un navire de guerre noxien et y a libéré un petit sanglier, Bristle. Puis elle a défié sa mère ; Kalkia est morte dans la bagarre.",
        adv: "Kalkia revint diriger la tribu, mais la paix laissa la Griffe hivernale sur des terres pauvres, dépendante des [[gardiens-du-givre|Gardiens du givre]]. Sejuani jura de mener un assaut contre un navire de guerre noxien ; elle y libéra un jeune [[druvask|drüvask]], [[bristle|Bristle]], devenu sa monture géante. Forte de ce succès, elle défia sa mère malgré l'interdit d'un duel entre mère et fille : les Prêtres du givre intervinrent et Kalkia mourut dans la lutte. Devenue cheffe, Sejuani absorba les tribus voisines."
      },
      aujourdhui: {
        deb: "La Griffe hivernale attaque désormais les tribus du sud, Noxus et même Demacia. Son but : détruire l'alliance d'Ashe.",
        adv: "Rapide, brutale et dévouée à sa cheffe, la horde attaque les tribus méridionales, les intrus noxiens et les frontières de [[demacia]]. Son objectif ultime est d'éradiquer la coalition d'Ashe. {{Udyr}}, devenu une figure presque paternelle, la conseille ; {{Olaf}} combat pour elle."
      }
    },
    nouvelles: [
      { slug: 'silence-for-the-damned', titre: 'Silence pour les damnés', auteur: 'Odin Austin Shafer', resume: "Udyr tente de convaincre Sejuani de changer de cible, puis se dresse seul face à Volibear pour la protéger, quel qu'en soit le prix." }
    ],
    relations: [
      { id: 'Ashe', type: 'rival', phrase: "Son amie d'enfance, devenue sa rivale : Sejuani veut détruire sa coalition et prouver qu'elle seule mérite Freljord." },
      { id: 'Lissandra', type: 'ennemi', phrase: "Elle défie ouvertement les Gardiens du givre, dont sa tribu dépendait ; Lissandra cherche à l'opposer à Ashe." },
      { id: 'Olaf', type: 'allie', phrase: "Après un duel à égalité, elle lui a promis une mort glorieuse s'il servait sa conquête." },
      { id: 'Udyr', type: 'mentor', phrase: "Udyr la conseille et la protège ; ils sont devenus une sorte de père et de fille, sans jamais l'avouer." },
      { id: 'Darius', type: 'ennemi', phrase: "Sa horde a mis en échec, par des années d'embuscades, la campagne de Darius dans Freljord." }
    ],
    univers: ['Ashe', 'Lissandra', 'Olaf'],
    flous: [
      "Le lien entre les Prêtres du givre et Lissandra n'est pas détaillé dans la biographie de Sejuani : on sait seulement qu'ils sont intervenus lors du duel contre Kalkia."
    ]
  },

  Trundle: {
    slug: 'trundle', region: 'freljord', faction: null,
    resume: {
      deb: "Trundle est un troll plus malin que les autres. Chassé de sa tribu, il a reçu de Lissandra une massue de glace magique et il est revenu devenir le roi des trolls.",
      adv: "[[trolls|Troll]] rusé banni pour avoir contredit son chef, Trundle a reçu de {{Lissandra}} la massue de [[glace-pure]] [[boneshiver|Boneshiver]]. Revenu en vainqueur, il s'est imposé comme roi des trolls, allié aux [[gardiens-du-givre|Gardiens du givre]]."
    },
    bio: {
      origines: {
        deb: "Trundle est né dans une grotte avec quinze frères et sœurs. Quand il a dit à son chef que piller toujours le même village était idiot, il a été chassé.",
        adv: "Né dans une grotte crasseuse avec quinze frères et sœurs, il fut l'un des rares à survivre à son premier hiver de raids. Quand le chef voulut piller à nouveau des terres déjà vidées, Trundle conseilla d'attendre que les greniers se remplissent. Ses pairs ne comprirent pas ; le chef le frappa avec une pierre et le chassa."
      },
      evenements: {
        deb: "Perdu dans un gouffre, il a rencontré la Sorcière de glace. Elle lui a donné Boneshiver, une massue de glace pure. Trundle est rentré et a vaincu son ancien chef.",
        adv: "Errant loin des siens, il rêvait des rois trolls d'antan, comme Grubgrack le Sage, qui servaient les dieux anciens. Au fond d'un dédale de crevasses, il rencontra la Sorcière de glace au milieu d'un lac gelé dont la glace était plus noire que la nuit. Elle lui dit qu'il était un « Sublimé » et voulut le garder ; il lui parla plutôt de son ambition. Elle lui offrit Boneshiver, en échange d'une alliance entre les trolls et sa tribu humaine. De retour chez lui, il gela puis brisa le vieux chef d'un coup de massue."
      },
      aujourdhui: {
        deb: "Les trolls l'ont reconnu comme leur roi. Pour lui, l'âge des trolls est enfin arrivé.",
        adv: "Impressionnée, la tribu accepta l'alliance promise : Trundle est roi. Avec lui à leur tête, les trolls comptent bien que leur ère soit enfin venue."
      }
    },
    nouvelles: [
      { slug: 'feast-fit-for-a-king', titre: 'Un festin de roi', auteur: 'Graham McNeill', resume: "Trundle traverse le blizzard pour affronter d'autres trolls et prouver qu'il est le vrai roi ; il en repart avec un allié inattendu, le malin Petit Sligu." }
    ],
    relations: [
      { id: 'Lissandra', type: 'allie', phrase: "Elle lui a offert Boneshiver contre une alliance entre les trolls et ses Gardiens du givre." }
    ],
    univers: ['Lissandra', 'Ashe', 'Sejuani', 'Ryze'],
    flous: [
      "Lissandra qualifie Trundle de « Sublimé » ; le texte ne dit pas si c'est vrai ou si c'est une flatterie pour le retenir."
    ]
  },

  Tryndamere: {
    slug: 'tryndamere', region: 'freljord', faction: 'avarosans',
    resume: {
      deb: "Tryndamere est un guerrier dont le clan a été massacré par une créature cornue venue de l'est. Sa rage le rend presque immortel. Il est devenu l'époux d'Ashe.",
      adv: "Survivant d'un clan des steppes anéanti par une silhouette cornue armée d'une épée vivante, Tryndamere tire de sa fureur une guérison anormale. Devenu l'unique [[lie-par-le-sang|Lié-par-le-sang]] d'{{Ashe}}, il protège les [[avarosans|Avarosans]] sans oublier sa soif de vengeance."
    },
    bio: {
      origines: {
        deb: "Son clan vivait dans des steppes toujours gelées. Ils étaient de grands guerriers et vénéraient leur propre dieu, un seigneur de la harde.",
        adv: "Son clan des steppes glacées priait les anciens dieux et les Trois, mais révérait surtout son propre esprit divin, un seigneur de la harde immortel. Faute de métal pour les armures, il forgeait de grandes lames inspirées des défenses de ce dieu, et repoussait raids, bêtes et Noxiens."
      },
      evenements: {
        deb: "Une nuit, une créature cornue est arrivée de l'est et a tué presque tout le monde. Tryndamere a survécu grâce à sa rage. Il a emmené les survivants chez Ashe et a prouvé sa valeur en duel.",
        adv: "Lors d'une tempête venue de l'est, une grande silhouette cornue gorgée de magie antique massacra le clan ; ceux qui s'agenouillèrent, croyant voir leur dieu, moururent les premiers. Rejeté comme un insecte, Tryndamere survécut, réveillé par une rage inconnue, le rire de la créature gravé en mémoire. Il conduisit les survivants vers l'ouest, où l'on disait que des tribus se rassemblaient autour de la réincarnation d'[[avarosa|Avarosa]]. Il y défia tout le monde en duel ; sa fureur et sa guérison rapide inquiétaient. {{Ashe}} lui proposa d'adopter son peuple s'il devenait son unique Lié-par-le-sang."
      },
      aujourdhui: {
        deb: "Tryndamere aime sincèrement Ashe et se bat pour elle. Mais il n'a pas oublié la créature qui a détruit son clan.",
        adv: "Peu à peu, il en est venu à croire qu'Ashe est Avarosa ; sa rage s'est tempérée et une vraie affection est née. Champion de la reine, il voit la guerre approcher et se demande si son destin n'est pas de combattre à ses côtés plutôt que de courir après sa vengeance."
      }
    },
    nouvelles: [
      { slug: 'tryndamere-color-story', titre: 'Charbons fumants', auteur: 'Roy Graham', resume: "Une gardienne raconte ce qu'elle a vu derrière les yeux éteints du roi barbare, deux hivers plus tôt, et pourquoi certaines braises doivent rester endormies." }
    ],
    relations: [
      { id: 'Ashe', type: 'amoureux', phrase: "Son épouse : un mariage politique devenu une affection sincère. Il est son champion." },
      { id: 'Braum', type: 'allie', phrase: "Braum a bloqué sa rage avec son bouclier à Rakelstake ; ils ont fini amis, et Braum l'aurait présenté à Ashe." },
      { id: 'Aatrox', type: 'ennemi', hors: true, incertain: true, phrase: "La silhouette cornue venue de l'est qui a massacré son clan ; sa biographie ne la nomme pas, mais Univers lie les deux champions." }
    ],
    univers: ['Ashe', 'Braum', 'Aatrox'],
    flous: [
      "La biographie ne nomme jamais la créature cornue à l'épée vivante. Univers lie Tryndamere à Aatrox, ce qui oriente fortement vers lui, mais le texte ne l'écrit pas."
    ]
  },

  Udyr: {
    slug: 'udyr', region: 'freljord', faction: 'gardiens-des-esprits',
    resume: {
      deb: "Udyr est le plus puissant des Gardiens des esprits : il entend les esprits de tous les êtres vivants et peut prendre leur force. Il protège Sejuani comme un père.",
      adv: "[[gardiens-des-esprits|Gardien des esprits]] capable d'entendre tous les esprits à la fois, Udyr a longtemps été submergé par leurs voix. Formé à l'équilibre en [[ionia|Ionia]] aux côtés de Lee Sin, il est revenu à [[freljord]] et soutient la [[griffe-hivernale|Griffe hivernale]] contre le projet d'unification des [[avarosans|Avarosans]]."
    },
    bio: {
      origines: {
        deb: "Udyr entendait depuis sa naissance les pensées de tous les esprits autour de lui. Des Gardiens du givre ont massacré sa tribu ; Udyr, terrifié, a utilisé ses pouvoirs pour les tuer.",
        adv: "Né sous une lune rouge, il entendait sans filtre tous les esprits, sans pouvoir s'en isoler. Quand des [[gardiens-du-givre|Gardiens du givre]] vinrent s'emparer de lui, sa tribu fut massacrée ; il puisa dans les esprits de la forêt et les décima. Recueilli plus tard par la Griffe hivernale, il apprit la guerre avec Kalkia, fille de la cheffe [[hejian|Hejian]], avant d'être banni pour avoir failli tuer un enfant en perdant le contrôle."
      },
      evenements: {
        deb: "Un moine ionien, Lee Sin, l'a emmené en Ionia. Là-bas, Udyr a appris à calmer les voix dans sa tête. Puis il est rentré à Freljord.",
        adv: "Kalkia, devenue cheffe, leva son bannissement, mais il refusa de revenir tout en jurant de protéger les siens. Un moine étranger, Lee Sin, le défia ; aucun ne l'emporta, et Lee l'emmena en Ionia. Au monastère d'Hirana, assiégé par les Noxiens, ils se battirent puis s'entraînèrent : Udyr apprit à entendre ses propres pensées et aida Lee à équilibrer le dragon en lui. Il comprit que l'équilibre de Freljord repose sur la lutte et le changement, et repartit, avec un bandeau de Lee à lui rendre un jour."
      },
      aujourdhui: {
        deb: "Udyr pense que l'alliance d'Ashe fait du mal à l'esprit de la terre. Il aide donc Sejuani, qu'il protège comme sa fille.",
        adv: "Il jugea que l'unification voulue par les Avarosans nuirait à l'esprit de la terre et choisit de conseiller {{Sejuani}}, fille de Kalkia ; ils sont devenus une sorte de père et de fille. Béni par la [[soeur-phoque|Sœur Phoque]] sous un déguisement, il a convaincu une partie des Gardiens des esprits de combattre les Avarosans aux côtés de la Griffe hivernale."
      }
    },
    nouvelles: [
      { slug: 'udyr-color-story', titre: 'Des voix au bord du lac', auteur: 'Michael Luo', resume: "Seul dans la montagne, Udyr savoure un rare moment de silence intérieur, puis livre un combat qui le laisse blessé mais lucide : sa lutte est loin d'être finie." },
      { slug: 'silence-for-the-damned', titre: 'Silence pour les damnés', auteur: 'Odin Austin Shafer', resume: "Udyr veut détourner Sejuani d'une cible et se retrouve face à Volibear, qu'il affronte pour la protéger, quel qu'en soit le prix." }
    ],
    relations: [
      { id: 'Sejuani', type: 'mentor', phrase: "Il la conseille et la protège ; ils sont devenus une sorte de père et de fille, sans l'avouer." },
      { id: 'Volibear', type: 'ennemi', phrase: "Dans « Silence pour les damnés », il se dresse contre Volibear pour protéger Sejuani." },
      { id: 'Aurora', type: 'allie', phrase: "Il a reconnu la puissance de son compagnon esprit et l'a envoyée chercher les demi-dieux." },
      { id: 'LeeSin', type: 'allie', hors: true, phrase: "Le moine ionien qui l'a emmené à Hirana ; ils se sont entraînés et aidés l'un l'autre." }
    ],
    univers: ['LeeSin', 'Sejuani', 'Volibear'],
    flous: [
      "La biographie fait de Kalkia une amie d'Udyr, quand celle de Sejuani la décrit surtout comme une mère absente. Ce sont deux regards différents sur le même personnage."
    ]
  },

  Volibear: {
    slug: 'volibear', region: 'freljord', faction: 'demi-dieux',
    resume: {
      deb: "Volibear est un demi-dieu ours, incarnation de la tempête et de la destruction. Il veut détruire les villes et les murs pour rendre Freljord sauvage, comme autrefois.",
      adv: "Demi-dieu de la tempête, de la force et de la destruction, Volibear (aussi appelé Valhir) a façonné [[freljord]] avec sa famille. Rejeté par les tribus au profit des [[trois-soeurs|Trois Sœurs]], brouillé avec son frère {{Ornn}}, il a juré d'abattre toute civilisation pour rendre aux mortels leur force sauvage."
    },
    bio: {
      origines: {
        deb: "Avant l'arrivée des humains, Volibear et sa famille ont façonné Freljord. Il a tracé les fjords d'un coup de griffes. Les premières tribus le vénéraient.",
        adv: "Avec sa famille de demi-dieux, il façonna la terre qu'ils nommèrent [[vorrijaard|Vorrijaard]] : il aurait créé les Cinq fjords d'un coup de griffes, et son combat contre le serpent-magma Rhond aurait formé vallées et ravins, le corps du monstre devenant les [[monts-dos-de-wyrm|Monts Dos-de-Wyrm]]. Les premières tribus le vénéraient ; il combattait avec elles, vêtu d'une armure runique forgée par Ornn, et grandissait des sacrifices offerts."
      },
      evenements: {
        deb: "Quand trois sœurs ont voulu gouverner Freljord, Volibear a voulu les détruire. Son frère Ornn a refusé de l'aider. Ils se sont battus, et Volibear a rejeté l'armure qu'Ornn lui avait faite.",
        adv: "Quand les Trois Sœurs prirent le pouvoir, les demi-dieux se divisèrent : {{Anivia}} collabora avec elles, Volibear et le Sanglier de fer voulurent les détruire. Il demanda à Ornn d'armer ses fidèles les plus bestiaux, les [[ursides|Ursidés]] ; Ornn refusa et un terrible combat éclata. Volibear maudit son frère, jeta son armure et découvrit une puissance libérée. Il vainquit l'une des sœurs devant son armée et lui ôta la vue, sans pouvoir arrêter ce qu'elle avait lancé."
      },
      aujourdhui: {
        deb: "Pendant des siècles, les tribus l'ont oublié. Aujourd'hui, de plus en plus de gens répondent à son appel, et sa puissance grandit.",
        adv: "Au fil des siècles, les tribus vénérèrent les Trois Sœurs, s'abritèrent derrière des murs, labourèrent et bâtirent des barrages. Jugeant les mortels devenus dociles, Volibear jura de rendre Freljord à l'état sauvage. Les anciennes traditions reviennent et sa puissance croît avec le nombre de ses fidèles."
      }
    },
    nouvelles: [
      { slug: 'legend-of-the-frozen-watchers', titre: 'La légende des Veilleurs de glace', auteur: '', resume: "Le récit interdit de la guerre contre les Veilleurs, à l'époque où les demi-dieux se divisaient au sujet des Trois Sœurs." },
      { slug: 'tales-of-ornn', titre: "Les contes oubliés d'Ornn", auteur: '', resume: "Les légendes d'Ornn, dans lesquelles son frère tient une place centrale." },
      { slug: 'ornn-color-story', titre: 'La Voix du Foyer', auteur: 'Matt Dunn', resume: "Une tribu en fuite trouve refuge auprès d'un feu mystérieux sur une montagne sans sommet." }
    ],
    relations: [
      { id: 'Ornn', type: 'famille', phrase: "Son frère, qui refusa d'armer les Ursidés ; Volibear le maudit et rejeta son armure." },
      { id: 'Anivia', type: 'rival', phrase: "Elle choisit de coopérer avec les Trois Sœurs, que lui voulait anéantir." },
      { id: 'Lissandra', type: 'ennemi', phrase: "Il raconte avoir aveuglé la sœur qui voulait s'emparer du pouvoir des demi-dieux." },
      { id: 'Udyr', type: 'ennemi', phrase: "Udyr l'affronte dans « Silence pour les damnés » pour protéger Sejuani." }
    ],
    univers: ['Ornn', 'Anivia', 'Lissandra'],
    flous: [
      "La sœur aveuglée n'est pas nommée dans la biographie de Volibear ; celle de {{Lissandra}} raconte qu'un « dieu primitif » lui creva les yeux. Le recoupement est très probable mais pas écrit.",
      "Ses noms sont nombreux (Grondement de tonnerre, Grande tempête, Valhir, l'Ours aux mille piques…) selon les tribus."
    ]
  }
};
