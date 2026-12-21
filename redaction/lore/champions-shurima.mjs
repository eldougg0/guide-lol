// Lore des champions de Shurima, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const LIGNEE = { slug: 'rg-shurima-story', titre: 'Lignée', auteur: '', resume: "De retour à [[vekaura|Vekaura]], Taliyah soigne une mercenaire blessée, Sivir, et promet de la protéger. Nasus cherche lui aussi la lignée d'Azir, et Xerath vient l'éteindre : le temple du soleil s'effondre dans leur affrontement." };
const CREPUSCULE = { slug: 'twilight-of-the-gods', titre: 'Le Crépuscule des dieux', auteur: '', resume: "Longtemps après la chute de Shurima, le Transfiguré Ta'anari réunit les dieux-guerriers survivants pour mettre fin à leurs guerres, guidé par une mortelle, [[myisha|Myisha]]. Mais l'arme qu'elle lui a fait prendre cache un piège, et le nom qu'elle leur donne à la fin est « Darkin »." };
const LEGENDE = { slug: 'the-legend-of-the-darkin', titre: 'La légende des Darkin', auteur: '', resume: "Un court récit des origines des [[darkin|Darkin]] : la guerre contre le Néant, la chute de Shurima, puis la guerre entre Transfigurés déchus, jusqu'à ce que des mages les enferment dans leurs armes." };

export default {
  Akshan: {
    slug: 'akshan', region: 'shurima', faction: 'sentinelles-lumiere',
    resume: {
      deb: "Akshan est un justicier de Shurima. Il a été formé par Shadya, une Sentinelle de la lumière. Il possède une arme interdite qui peut ramener à la vie la victime d'un meurtrier en tuant ce meurtrier.",
      adv: "Gamin des rues de [[marwi|Marwi]], laissé pour mort, Akshan fut recueilli par [[shadya|Shadya]], des [[sentinelles-lumiere|Sentinelles de la lumière]], ordre ancien qui combat la Brume noire. Elle lui interdit l'Expiateur, une arme qui tue un meurtrier pour ressusciter sa dernière victime. Après le meurtre de Shadya par des seigneurs de guerre, Akshan a pris l'arme et les traque un à un pour la ramener."
    },
    bio: {
      origines: {
        deb: "Enfant, Akshan défendait toujours les plus faibles. Un jour, on l'a battu et laissé pour mort. Une vieille femme, Shadya, l'a sauvé et formé.",
        adv: "À Marwi, où les seigneurs de guerre font la loi, il ne supportait aucune injustice. Shadya le recueillit et lui proposa un marché : un abri, en échange d'une vie au service des Sentinelles."
      },
      evenements: {
        deb: "Shadya lui a interdit une arme magique très puissante. Akshan a compris qu'elle s'en était servie pour le sauver, enfant.",
        adv: "Une grande Nuit de l'horreur approchait, venue des Îles obscures ; les armes des Sentinelles avaient été volées par des seigneurs de guerre. Akshan découvrit l'Expiateur et comprit que Shadya l'avait utilisé sur lui, des années plus tôt, en abattant son agresseur."
      },
      aujourdhui: {
        deb: "Shadya a été tuée. Akshan a pris l'arme et chasse les seigneurs de guerre jusqu'à ce qu'elle revienne à la vie.",
        adv: "Il trouva Shadya morte presque là où elle l'avait trouvé enfant. Il modifia l'Expiateur et partit dans le désert : il tuera les seigneurs de guerre un par un, jusqu'à ce que le coupable tombe et que Shadya revienne."
      }
    },
    nouvelles: [
      { slug: 'akshan-color-story', titre: 'En quête de choses perdues', auteur: '', resume: "Quelques semaines après la mort de Shadya, Akshan, qui sent ses souvenirs d'elle s'effacer, retrouve des bracelets volés et décide finalement de les donner à une jeune fille des rues." }
    ],
    relations: [],
    univers: ['Lucian', 'Senna', 'Viego', 'Gwen'],
    flous: [
      "La biographie ne dit pas quel seigneur de guerre a tué Shadya.",
      "Le lien d'Akshan avec les autres Sentinelles (Univers cite {{Lucian}} et {{Senna}}) n'est pas raconté dans sa biographie."
    ]
  },

  Amumu: {
    slug: 'amumu', region: 'shurima', faction: null,
    resume: {
      deb: "Amumu est une petite momie triste de l'ancienne Shurima. Une malédiction le condamne à rester seul : tout ce qu'il touche meurt. Il cherche un ami.",
      adv: "Âme maudite née dans la Shurima antique, Amumu erre à la recherche d'un ami, condamné à la solitude : son toucher tue. Sa biographie donne plusieurs légendes incompatibles sur son origine, sans en choisir aucune."
    },
    bio: {
      origines: {
        deb: "Personne ne connaît sa vraie histoire. Les Shurimiens racontent plusieurs légendes différentes.",
        adv: "Première légende : dernier enfant d'une famille impériale décimée par une maladie de peau, il tua sans le vouloir une servante en l'enlaçant, et la grand-mère de celle-ci le maudit."
      },
      evenements: {
        deb: "Selon une légende, c'était un jeune empereur cruel enfermé dans une crypte. Selon une autre, c'était un yordle mort de chagrin.",
        adv: "Deuxième légende : jeune empereur cruel, il chercha l'Œil d'Angor, relique de vie éternelle ; ses esclaves l'enfermèrent dans la crypte, d'où un séisme le libéra des années plus tard. Troisième légende : seul [[yordles|yordle]] à avoir régné sur Shurima, il vécut en mendiant pour trouver un vrai ami et mourut de chagrin."
      },
      aujourdhui: {
        deb: "Toutes les histoires sont d'accord sur un point : il est maudit et cherche toujours un ami.",
        adv: "Les nuits d'hiver, on entendrait ses pleurs dans le désert. Quoi qu'il cherche, pardon, affection ou compassion, il ne l'a pas encore trouvé."
      }
    },
    nouvelles: [
      { slug: 'amumu-color-story', titre: 'Cupidité et sanglots', auteur: '', resume: "Autour d'un feu, le vieux Khaldun raconte l'histoire d'un pilleur de tombe qui entend un enfant pleurer dans les ténèbres. Les auditeurs se disputent ensuite pour savoir qui est vraiment Amumu." }
    ],
    relations: [],
    univers: [],
    flous: [
      "La biographie officielle présente elle-même trois légendes incompatibles (prince maudit, empereur cruel, yordle mendiant) et dit qu'il est impossible de démêler le vrai du faux. Nous ne tranchons pas."
    ]
  },

  Azir: {
    slug: 'azir', region: 'shurima', faction: 'transfigures',
    resume: {
      deb: "Azir était l'empereur de Shurima il y a des milliers d'années. Son ami Xerath l'a trahi pendant le rituel qui devait le rendre immortel, et l'empire a été détruit. Revenu à la vie en dieu-guerrier, il veut reconstruire Shurima.",
      adv: "Dernier fils négligé de l'empereur, Azir devint empereur avec son ami {{Xerath}}, ancien esclave. Lors de son [[ascension|Ascension]], il affranchit Xerath et tous les esclaves ; Xerath le précipita hors du rituel, et la cité fut anéantie. Des millénaires plus tard, le sang de sa descendante {{Sivir}} le ranima : Transfiguré, il a fait ressurgir sa capitale et son [[disque-solaire|Disque solaire]]."
    },
    bio: {
      origines: {
        deb: "Enfant, Azir aimait les livres. Il est devenu ami avec un jeune esclave, à qui il a donné un nom : Xerath. Après une attaque, ses frères sont morts et il est devenu l'héritier.",
        adv: "Il étudiait à la Grande Bibliothèque de {{Nasus}} plus qu'il ne s'entraînait avec {{Renekton}}. Il nomma son ami esclave Xerath (« Celui qui partage »). Lors d'une attaque d'assassins dans une oasis, Xerath lui sauva la vie ; tous ses frères périrent. Renekton entreprit ensuite son éducation martiale."
      },
      evenements: {
        deb: "Devenu empereur, Azir a voulu devenir immortel. Pendant le rituel, il a libéré Xerath, mais celui-ci l'a trahi. Le rituel a explosé et la capitale a été détruite.",
        adv: "Après la mort de l'impératrice et de son nouveau-né, puis de l'empereur, Azir régna une décennie, en préparant secrètement l'abolition de l'esclavage. Poussé par Xerath, il imposa son Ascension aux prêtres. Au sommet du temple, il affranchit Xerath et tous les esclaves ; Xerath le projeta hors du cercle runique et prit sa place. La déflagration engloutit la cité."
      },
      aujourdhui: {
        deb: "Des milliers d'années plus tard, il est revenu à la vie. Il a fait sortir sa ville du sable et a juré de reprendre ses terres.",
        adv: "Ranimé par le sang de sa dernière descendante, il soigna celle-ci dans l'[[oasis-aube|Oasis de l'aube]] ; cet acte désintéressé fit de lui un Transfiguré. Des fantômes de sable lui montrèrent la trahison de Xerath. Il a juré de reprendre ce qui était à lui."
      }
    },
    nouvelles: [
      { slug: 'azir-color-story', titre: 'Résurrection', auteur: '', resume: "Azir parcourt sa capitale ressuscitée et fait rejouer par le sable les derniers instants de Shurima, jusqu'à comprendre comment son peuple a péri." },
      LIGNEE, LEGENDE, CREPUSCULE
    ],
    relations: [
      { id: 'Xerath', type: 'ennemi', phrase: "Son ami d'enfance, qui l'a trahi et tué pendant l'Ascension." },
      { id: 'Sivir', type: 'famille', phrase: "Sa lointaine descendante ; son sang l'a ramené à la vie." },
      { id: 'Renekton', type: 'mentor', phrase: "Le héros transfiguré qui lui a appris à se battre." },
      { id: 'Nasus', type: 'allie', phrase: "Le gardien de la Grande Bibliothèque, qui veut le conseiller depuis son retour." }
    ],
    univers: ['Nasus', 'Sivir', 'Xerath', 'Renekton', 'Taliyah', 'Cassiopeia'],
    flous: [
      "La biographie d'Azir rapporte des rumeurs sur la mort de l'impératrice et de l'empereur ; celle de {{Xerath}} affirme que c'est lui qui les a tués. Azir ne le sait pas, d'après sa propre biographie.",
      "La biographie ne nomme pas la descendante dont le sang le ranime ; c'est celle de {{Sivir}} qui dit qu'il s'agit d'elle."
    ]
  },

  KSante: {
    slug: 'ksante', region: 'shurima', faction: 'nazumah',
    resume: {
      deb: "K'Santé est le plus grand guerrier de Nazumah, une cité libre du sud de Shurima. Il a appris, en perdant celui qu'il aimait, que la force seule ne suffit pas.",
      adv: "Guerrier-chasseur de la République libre de [[nazumah|Nazumah]], fondée par des ancêtres qui avaient fui la tyrannie des Transfigurés, K'Santé traquait avec Tope, son compagnon, un [[baccai|Baccai]] lion-cobra. Son orgueil les sépara ; c'est grâce au journal de Tope qu'il vainquit la bête. Devenu la Fierté de Nazumah, il est prêt à barrer la route à Azir ou Xerath."
    },
    bio: {
      origines: {
        deb: "Enfant, K'Santé écoutait les histoires des héros de Nazumah, qui avaient résisté aux dieux-guerriers. Il voulait devenir comme eux.",
        adv: "Ses parents lui contaient la fondation de Nazumah, hors de portée des Transfigurés, il y a cinq siècles. Il s'entraîna vingt ans et apprit des érudits que la cité tirait ses armes et ses machines de bêtes redoutables."
      },
      evenements: {
        deb: "Avec Tope, son partenaire et amoureux, il a chassé un monstre invincible. Trop fier, K'Santé a refusé ses idées, et ils se sont séparés.",
        adv: "Avec Tope, de Medulla, il vainquait caillours, Shakkals et Xer'Sai. Ils s'aimèrent. Quand un monstre lion-cobra échappé des troupes d'Azir et Xerath ravagea la savane, K'Santé s'obstina dans la force brute et rejeta les stratégies de Tope. Ils se séparèrent."
      },
      aujourdhui: {
        deb: "Grâce au journal laissé par Tope, il a vaincu le monstre. Il a appris l'humilité et protège son peuple.",
        adv: "Tope lui avait laissé son journal : la bête était un Baccai, une Ascension ratée, peut-être œuvre de Xerath. K'Santé l'abattit sous une cascade et forgea ses ntofos dans son armure, gravés du symbole dessiné par Tope."
      }
    },
    nouvelles: [
      { slug: 'ksante-color-story', titre: 'Tout ce que nous aurions dû nous dire', auteur: '', resume: "Blessé dans une embuscade tendue par les disciples d'un Transfiguré, K'Santé est soigné par Tope. Ils parlent enfin de ce qu'ils ne s'étaient jamais dit." }
    ],
    relations: [],
    univers: ['Azir', 'Renekton', 'Xerath'],
    flous: [
      "La biographie dit que Tope « soupçonnait » Xerath d'avoir créé le Baccai : ce n'est pas confirmé.",
      "La nouvelle ne nomme pas le Transfiguré dont les disciples attaquent K'Santé."
    ]
  },

  Naafiri: {
    slug: 'naafiri', region: 'shurima', faction: 'darkin',
    resume: {
      deb: "Naafiri est une Darkin, une ancienne déesse-guerrière enfermée dans un couteau. Libérée par une meute de chiens du désert, elle vit dans tous les chiens à la fois.",
      adv: "[[darkin|Darkin]] qui faillit prendre la tête des siens, Naafiri fut piégée par la Manifestation [[myisha|Myisha]] et enfermée dans un couteau de lancer. Quand une meute de chiens des sables dévora l'homme qui transportait l'arme, et l'arme avec, elle devint la meute entière. Elle y a découvert la force du groupe et veut réunir les Darkin."
    },
    bio: {
      origines: {
        deb: "Il y a très longtemps, Naafiri était une Darkin puissante. Elle a été piégée et enfermée dans un couteau.",
        adv: "Elle aurait pu vaincre n'importe quel Darkin en duel et devenir leur cheffe, mais tomba dans le piège de Myisha. Des siècles durant, son esprit resta lié à un couteau enfermé dans une crypte."
      },
      evenements: {
        deb: "Un homme a sorti le couteau de sa crypte sans le toucher. Naafiri a attiré des chiens sauvages, qui ont tout dévoré, couteau compris.",
        adv: "Son « sauveur » la manipula avec des pinces et un tissu plombé. Elle appela une meute de chiens des sables ; ils dévorèrent l'homme, son cheval et le couteau, dont les éclats se retrouvèrent dans chaque bête."
      },
      aujourdhui: {
        deb: "Elle est maintenant toute la meute. Elle veut retrouver les autres Darkin pour les unir.",
        adv: "D'abord dégoûtée, elle comprit la sagesse de la meute : seuls, les chiens meurent de faim ; ensemble, ils sont le prédateur ultime. Les Darkin se sont perdus dans leurs querelles ; elle veut leur montrer la voie de la meute."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Aatrox', 'Kayn', 'Varus'],
    flous: [
      "La biographie ne date pas sa libération et ne dit pas qui a ouvert son tombeau.",
      "Elle appelle Myisha une « Manifestation » ; la nouvelle « Le Crépuscule des dieux » la présente comme une mortelle. Nous ne tranchons pas sur sa nature."
    ]
  },

  Nasus: {
    slug: 'nasus', region: 'shurima', faction: 'transfigures',
    resume: {
      deb: "Nasus est un dieu-guerrier à tête de chacal, très savant. Il a dû enfermer son frère Renekton avec le traître Xerath pour sauver Shurima. Aujourd'hui, il veut aider l'empereur Azir revenu à la vie.",
      adv: "Érudit devenu le plus jeune général de Shurima, Nasus fut choisi pour l'[[ascension|Ascension]] alors qu'il mourait ; {{Renekton}} l'y porta et ils devinrent tous deux [[transfigures|Transfigurés]]. Après la trahison de {{Xerath}}, il scella son frère et le mage dans la [[tombe-empereurs|Tombe des empereurs]]. Depuis leur libération, il veut conseiller {{Azir}} et retrouver Renekton."
    },
    bio: {
      origines: {
        deb: "Nasus était un génie, passionné par les livres. Il est devenu un grand général, plus doué pour les plans de bataille que pour le combat.",
        adv: "Passé par le Collège du Soleil, il traitait bien ses soldats et faisait conserver le savoir des peuples conquis dans les bibliothèques de l'empire. Atteint d'une maladie mortelle, il fut jugé digne de l'Ascension par l'Ost de Setaka."
      },
      evenements: {
        deb: "Trop faible pour monter jusqu'au soleil sacré, il y a été porté par son frère. Ils sont devenus dieux tous les deux. Plus tard, Xerath a trahi l'empereur Azir.",
        adv: "Il dut affronter la cruauté croissante de Renekton, qui rasa la bibliothèque de [[nashramae|Nashramae]]. La guerre d'[[icathia|Icathia]] brisa beaucoup de Transfigurés. Absents lors de l'Ascension d'Azir, les frères ne purent vaincre Xerath ; Renekton l'entraîna dans la Tombe et ordonna à Nasus de la sceller."
      },
      aujourdhui: {
        deb: "Pendant des siècles, il a erré, rongé par la culpabilité. Maintenant que la Tombe a été ouverte et qu'Azir est revenu, il reprend espoir.",
        adv: "Sans Disque solaire, l'empire sombra et les Transfigurés se déchirèrent. Nasus se retira, coupable. Quand la Tombe fut brisée, il sut Xerath libre ; voyant Azir ressuscité, il décida de l'aider et espère retrouver son frère."
      }
    },
    nouvelles: [
      { slug: 'nasus-color-story', titre: 'Ouroboros', auteur: '', resume: "Nasus voyage de nuit dans le désert avec un jeune garçon qui le suit ; face à des mercenaires, il finit par l'appeler du nom de son frère." },
      CREPUSCULE, LIGNEE
    ],
    relations: [
      { id: 'Renekton', type: 'famille', phrase: "Son frère cadet, qu'il a dû enfermer avec Xerath et qui le hait désormais." },
      { id: 'Xerath', type: 'ennemi', phrase: "Le traître qu'il a scellé dans la Tombe des empereurs et qu'il a juré d'y renvoyer." },
      { id: 'Azir', type: 'allie', phrase: "L'empereur ressuscité qu'il veut conseiller et protéger." }
    ],
    univers: ['Renekton', 'Azir', 'Xerath', 'Sivir'],
    flous: [
      "Les biographies d'Azir, de Nasus, de Renekton et de Xerath racontent la chute de Shurima avec des détails différents (pourquoi les frères étaient absents, comment Xerath fut enfermé) ; elles s'accordent sur l'essentiel."
    ]
  },

  Rammus: {
    slug: 'rammus', region: 'shurima', faction: null,
    resume: {
      deb: "Rammus est un tatou à carapace qui roule à travers le désert. Personne ne sait vraiment ce qu'il est : un dieu, un oracle ou un simple animal. Les Shurimiens adorent les histoires sur lui.",
      adv: "Demi-dieu, oracle, [[transfigures|Transfiguré]] ou bête changée par la magie ? Les théories sur Rammus abondent. On retrouve son image sur des mosaïques et des monuments des premières Ascensions. Des sectes l'imitent, des pèlerins le cherchent, et des récits lui prêtent des exploits, comme la déroute d'une troupe noxienne au Temple des Transfigurés."
    },
    bio: {
      origines: {
        deb: "Personne ne sait d'où il vient. Il apparaît sur des dessins très anciens.",
        adv: "Certains le croient Transfiguré, héraut des changements de pouvoir ; d'autres, dernier survivant d'une espèce d'avant les [[guerres-runiques|Guerres runiques]] ; les sceptiques pensent qu'il a des semblables."
      },
      evenements: {
        deb: "On raconte qu'il a détruit une forteresse maléfique et sauvé une ville attaquée par Noxus.",
        adv: "Il aurait fait s'effondrer la forteresse de Siram en moins d'une heure, traversé le lac d'Imalli pendant un déluge et fait reculer une armée noxienne au Temple des Transfigurés, peut-être sans le vouloir."
      },
      aujourdhui: {
        deb: "Il parcourt toujours le désert. Les pèlerins lui apportent des sucreries.",
        adv: "Les histoires sur lui se multiplient depuis la renaissance de Shurima. Selon la légende, sa présence annonce des heures sombres."
      }
    },
    nouvelles: [
      { slug: 'rammus-color-story', titre: 'Caravane vers le nord', auteur: '', resume: "Une caravane marchande est attaquée par des scarabées géants. Rammus surgit et les écrase ; le jeune Ojan lui offre la figurine qu'il avait sculptée de lui." }
    ],
    relations: [],
    univers: [],
    flous: [
      "Sa nature reste inconnue : la biographie liste les théories sans en confirmer aucune.",
      "Le rôle exact de Rammus dans la bataille du Temple des Transfigurés est lui-même discuté dans la biographie."
    ]
  },

  Renekton: {
    slug: 'renekton', region: 'shurima', faction: 'transfigures',
    resume: {
      deb: "Renekton est un dieu-guerrier à tête de crocodile. Il a été enfermé des milliers d'années avec Xerath, qui l'a rendu fou. Libéré, il veut se venger de son frère Nasus.",
      adv: "Héros de l'armée shurimienne, Renekton porta son frère {{Nasus}} jusqu'au Disque solaire et devint lui aussi [[transfigures|Transfiguré]]. De plus en plus cruel, il se sacrifia pourtant pour enfermer {{Xerath}} dans la [[tombe-empereurs|Tombe des empereurs]]. Des siècles de mensonges du mage l'ont convaincu que Nasus l'avait trahi : libéré, il traque son frère."
    },
    bio: {
      origines: {
        deb: "Renekton adorait se battre. Son frère Nasus l'a fait entrer dans l'armée, où il est devenu un héros.",
        adv: "Bagarreur, il fut enrôlé trop jeune grâce à Nasus. Il gagna les batailles que son frère planifiait et fut nommé Gardien de Shurima après avoir sauvé la cité de Zuretta."
      },
      evenements: {
        deb: "Il a porté son frère mourant jusqu'au soleil sacré, et ils sont devenus dieux. Après la trahison de Xerath, il s'est enfermé avec lui sous la ville.",
        adv: "Transfiguré, il gagna le surnom de « Dévoreur des sables » et servit chaque empereur, jusqu'à la guerre d'[[icathia|Icathia]]. Après l'Ascension ratée d'Azir, il attira Xerath dans la Tombe et demanda à Nasus de la sceller. Là, Xerath lui empoisonna l'esprit."
      },
      aujourdhui: {
        deb: "Quand la tombe a été ouverte, il s'est enfui pour retrouver son frère. Il est devenu une bête enragée.",
        adv: "Libéré par des pilleurs, il traque Nasus. L'Ost des Transfigurés n'existe plus ; des pillards sanguinaires le suivent, mais dans ses crises, il ne distingue plus ses alliés de ses ennemis."
      }
    },
    nouvelles: [
      { slug: 'renekton-color-story', titre: 'Le renouveau des ténèbres', auteur: '', resume: "Perdu dans ses souvenirs, Renekton ne sait plus s'il est un dieu. Une voix, le « Chuchoteur », lui redonne un but : la haine." },
      { slug: 'teeth', titre: 'Des sauriens et des hommes', auteur: '', resume: "Dans les ruines de Vekaura, une bande de pillards, les Chasseurs des sables, voit surgir Renekton. Il défie leur chef et le bat, mais refuse de diriger une armée : il poursuit l'odeur de son frère." },
      LIGNEE
    ],
    relations: [
      { id: 'Nasus', type: 'famille', phrase: "Son frère aîné, qu'il croit coupable de l'avoir abandonné." },
      { id: 'Xerath', type: 'ennemi', phrase: "Le mage qu'il a combattu pendant des siècles dans la Tombe, et qui l'a rendu fou." },
      { id: 'Azir', type: 'mentor', phrase: "Il a formé au combat le jeune prince Azir." }
    ],
    univers: ['Nasus', 'Azir', 'Xerath', 'Sivir'],
    flous: [
      "La biographie présente comme des mensonges de Xerath l'idée que Nasus l'aurait trahi ; Renekton, lui, y croit."
    ]
  },

  Sivir: {
    slug: 'sivir', region: 'shurima', faction: null,
    resume: {
      deb: "Sivir est une mercenaire du désert, qui travaille pour qui paie le mieux. Trahie par Cassiopeia, elle a failli mourir, mais son sang a réveillé l'empereur Azir : elle est sa descendante.",
      adv: "Orpheline devenue cheffe de mercenaires, Sivir a trouvé le Chalicar, une arme antique. Engagée par {{Cassiopeia}}, elle fut poignardée devant la tombe d'un Transfiguré ; son sang, celui d'une lignée royale oubliée, ranima {{Azir}}, qui la soigna. Elle a fui et refuse pour l'instant le destin qu'on lui prête."
    },
    bio: {
      origines: {
        deb: "Sa famille a été tuée quand elle était petite. Elle a survécu en volant et en fouillant les ruines.",
        adv: "Les Kthaons massacrèrent sa famille. Trahie par une amie, Mhyra, elle se jura de ne plus l'être. Mercenaire auprès d'Iha Ziharo, elle la renversa sans la tuer et prit la tête de la troupe."
      },
      evenements: {
        deb: "Elle a trouvé une arme magique, le Chalicar. Une Noxienne, Cassiopeia, l'a engagée puis poignardée dans le dos.",
        adv: "Chargée de retrouver le [[chalicar|Chalicar]] pour un patriarche de [[nashramae|Nashramae]], elle le garda pour elle. Au service de Cassiopeia, elle guida l'expédition vers la capitale perdue ; devant une tombe, Cassiopeia la frappa et ouvrit la porte avec le Chalicar."
      },
      aujourdhui: {
        deb: "Azir l'a soignée. À Vekaura, elle a échappé à Xerath grâce à Nasus et Taliyah. Elle doit choisir son chemin.",
        adv: "Soignée par Azir dans l'[[oasis-aube|Oasis de l'aube]], elle vit Shurima ressurgir et s'enfuit. À [[vekaura|Vekaura]], {{Xerath}} voulut éteindre la lignée d'Azir ; {{Nasus}} et {{Taliyah}} la sauvèrent."
      }
    },
    nouvelles: [
      { slug: 'sivir-color-story', titre: 'Eau', auteur: '', resume: "Assoiffée et traquée par des Kthaons, Sivir attend près d'une source… quand l'eau de la ville ressuscitée dévale l'ancien lit de la rivière." },
      { slug: 'trial-of-the-masks', titre: "L'épreuve des masques", auteur: '', resume: "Un récit onirique : Sivir mène une vie paisible dans un petit village, mais des visions étranges lui font douter que ce monde soit réel." },
      LIGNEE
    ],
    relations: [
      { id: 'Cassiopeia', type: 'ennemi', phrase: "Sa cliente noxienne, qui l'a poignardée dans le dos." },
      { id: 'Azir', type: 'famille', phrase: "Son lointain ancêtre, ranimé par son sang." },
      { id: 'Taliyah', type: 'allie', phrase: "Elle l'a soignée et protégée face à Xerath à Vekaura." }
    ],
    univers: ['Azir', 'Nasus', 'Taliyah'],
    flous: [
      "« L'épreuve des masques » est un récit volontairement onirique : il n'est pas clair si ce qu'y vit Sivir est réel."
    ]
  },

  Taliyah: {
    slug: 'taliyah', region: 'shurima', faction: null,
    resume: {
      deb: "Taliyah est une jeune magicienne nomade qui fait bouger la pierre. Partie apprendre à maîtriser son pouvoir, elle a été trompée par Noxus, puis formée par Yasuo en Ionia. Elle est rentrée protéger sa tribu.",
      adv: "Fille d'une tribu de tisseurs nomades, Taliyah « tisse » la roche. Attirée à Noxus par de fausses promesses, puis jetée à la mer en Ionia pour avoir refusé de tuer des villageois, elle fut formée par {{Yasuo}}. Apprenant le retour d'{{Azir}}, elle est rentrée à Shurima pour protéger les siens."
    },
    bio: {
      origines: {
        deb: "Petite, Taliyah sentait déjà la pierre bouger sous ses pieds. Elle a caché ce pouvoir, qui lui faisait peur.",
        adv: "Née près des confins d'[[icathia|Icathia]], elle provoqua un éboulement à six ans. L'aïeule Babajan y vit la main de la [[grande-tisseuse|Grande Tisseuse]] ; Taliyah cacha la vérité. Lors de sa danse sous la pleine lune, elle tissa la pierre devant toute sa tribu et blessa sa mère."
      },
      evenements: {
        deb: "Sa tribu l'a soutenue, mais elle est partie apprendre. Des Noxiens l'ont trompée. En Ionia, un épéiste l'a formée.",
        adv: "Personne ne pouvant l'instruire, elle partit vers Targon. Des Noxiens la conduisirent à la capitale, puis un capitaine l'emmena en Ionia pour en faire une arme ; elle refusa et fut jetée par-dessus bord. Dans les montagnes, elle trouva un maître « dont la lame commandait au vent »."
      },
      aujourdhui: {
        deb: "En apprenant qu'un ancien empereur était revenu, elle est rentrée chez elle pour protéger sa famille.",
        adv: "Selon les rumeurs, Azir voudrait réunir les tribus pour les asservir. Sa formation inachevée, elle rentra à Shurima pour retrouver sa tribu. Elle a croisé la route de {{Sivir}}, puis de {{Kaisa}}."
      }
    },
    nouvelles: [
      { slug: 'taliyah-color-story', titre: 'Des souvenirs dans la pierre', auteur: '', resume: "Fuyant une tempête de sable, Taliyah entre dans la capitale ressuscitée. En touchant ses murs, elle perçoit les derniers instants des victimes de l'ancienne catastrophe." },
      LIGNEE,
      { slug: 'bird-and-branch-story', titre: "L'oiseau et la branche", auteur: '', resume: "Évadée des Noxiens, Taliyah rencontre Yasuo dans les montagnes enneigées. Ils s'apprennent l'un à l'autre, puis se séparent quand elle décide de rentrer protéger sa famille." },
      { slug: 'hollowspun', titre: 'Le bout du tunnel', auteur: '', resume: "Kai'Sa et Taliyah guident des réfugiés à travers d'anciens tunnels du Néant. Leurs désaccords manquent de coûter cher quand des créatures les attaquent." }
    ],
    relations: [
      { id: 'Yasuo', type: 'mentor', phrase: "L'épéiste du vent qui l'a formée en Ionia." },
      { id: 'Sivir', type: 'allie', phrase: "La mercenaire qu'elle a soignée et protégée à Vekaura." },
      { id: 'Kaisa', type: 'allie', phrase: "Ensemble, elles ont guidé des réfugiés à travers les tunnels du Néant, malgré leurs désaccords." }
    ],
    univers: ['Yasuo', 'Azir', 'Nasus', 'Sivir', 'Xerath'],
    flous: [
      "Sa biographie ne nomme pas son maître ; c'est la nouvelle « L'oiseau et la branche » qui montre qu'il s'agit de Yasuo.",
      "Les intentions réelles d'Azir envers les tribus ne sont connues que par des rumeurs."
    ]
  },

  Xerath: {
    slug: 'xerath', region: 'shurima', faction: 'transfigures',
    resume: {
      deb: "Xerath était l'esclave et l'ami de l'empereur Azir. Il l'a trahi pour voler son immortalité, et la capitale a été détruite. Devenu un être d'énergie pure, il a été libéré et veut dominer le monde.",
      adv: "Esclave lettré devenu conseiller d'{{Azir}}, Xerath tua en secret l'impératrice, son enfant et l'empereur pour protéger son ami, puis se retourna contre lui quand l'esclavage ne fut pas aboli. Il usurpa l'[[ascension|Ascension]] au moment même où Azir l'affranchissait. Enfermé avec {{Renekton}} dans la [[tombe-empereurs|Tombe des empereurs]], il en est sorti et veut un monde à son image."
    },
    bio: {
      origines: {
        deb: "Fils d'esclaves, il a appris à lire très jeune. Il est devenu l'ami du prince Azir, qui lui a donné son nom.",
        adv: "Fils d'érudits réduits en esclavage, apprenti d'un bâtisseur de tombeaux, il aida le jeune Azir à lire un texte à la Grande Bibliothèque. Azir le nomma Xerath. Il lui sauva la vie lors de l'attaque de l'oasis."
      },
      evenements: {
        deb: "Il a appris la magie noire et tué en secret pour protéger Azir. Déçu que l'esclavage ne soit pas aboli, il l'a trahi pendant le rituel d'Ascension.",
        adv: "Il empêcha par la magie les grossesses de l'impératrice, puis la foudroya avec son nouveau-né et brûla l'empereur. Azir refusant d'abolir l'esclavage, il le poussa vers l'Ascension et éloigna Nasus et Renekton en libérant un être de feu enfermé dans un sarcophage. Azir l'affranchit au dernier moment ; Xerath le tua tout de même et prit sa place."
      },
      aujourdhui: {
        deb: "Enfermé pendant des millénaires avec Renekton, il a été libéré. Il sait qu'Azir est revenu et veut le détruire.",
        adv: "Nasus et Renekton l'enchaînèrent dans le sarcophage, qu'il brisa, puis l'enfermèrent dans la Tombe. Il y corrompit Renekton. Libéré par {{Sivir}} et {{Cassiopeia}}, il cherche à recouvrer ses forces ; une part de lui se sait toujours enchaînée."
      }
    },
    nouvelles: [
      { slug: 'xerath-color-story', titre: 'Libéré de ses chaînes', auteur: '', resume: "Le jour de l'Ascension, vu par Xerath : au moment où il s'apprête à frapper, son maître l'affranchit, lui et tous les esclaves." },
      LIGNEE
    ],
    relations: [
      { id: 'Azir', type: 'ennemi', phrase: "Son ami d'enfance, qu'il a trahi et tué ; aucun des deux ne connaîtra la paix tant que l'autre vit." },
      { id: 'Nasus', type: 'ennemi', phrase: "Celui qui l'a scellé dans la Tombe des empereurs." },
      { id: 'Renekton', type: 'ennemi', phrase: "Son compagnon de prison, qu'il a rendu fou par ses mensonges." }
    ],
    univers: ['Renekton', 'Cassiopeia', 'Nasus', 'Azir', 'Sivir', 'Taliyah', 'Brand'],
    flous: [
      "La biographie de Xerath parle d'un « être de feu pur » enfermé dans un sarcophage, sans le nommer ; Univers lie Xerath à {{Brand}}.",
      "La biographie d'Azir dit que Xerath éloigna les frères vers une « menace aux frontières » ; celle de Xerath précise qu'il s'agissait de cet être de feu."
    ]
  }
};
