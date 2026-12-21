// Lore des champions d'Ixtal, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

export default {
  Malphite: {
    slug: 'malphite', region: 'ixtal', faction: null,
    resume: {
      deb: "Malphite est un être de pierre vivante. Il est le dernier morceau d'une forteresse volante créée par un mage d'Ixtal pour combattre le Néant, il y a des milliers d'années. La forteresse s'est écrasée, mais Malphite a survécu et sait que le Néant revient.",
      adv: "Pendant la guerre contre le [[neant|Néant]] déchaîné à [[icathia|Icathia]], le mage ixtali [[nezuk|Ne'Zuk]] créa le Monolithe, forteresse flottante de pierre vivante. Elle s'écrasa et sombra presque entière dans l'abîme ; ses éclats perdirent leur vie, sauf un. Réveillé après des siècles de sommeil, Malphite erre seul et se prépare au retour du Néant."
    },
    bio: {
      origines: {
        deb: "Quand le Néant est apparu à Icathia, l'empire de Shurima a eu besoin d'une arme. Ne'Zuk, un mage d'Ixtal très puissant et très orgueilleux, a construit une énorme forteresse volante en pierre vivante.",
        adv: "La corruption s'étendait jusqu'aux jungles d'Ixtal. Ne'Zuk, membre de l'Ost des [[transfigures|Transfigurés]], promit à l'empereur une arme capable de frapper le Néant à sa source. Le Monolithe, aussi vaste qu'une cité, était maintenu en l'air par l'élite des mages élémentaires."
      },
      evenements: {
        deb: "La bataille a duré des semaines. La forteresse, abîmée, s'est écrasée et a ouvert un trou vers le Néant. Presque toute la pierre a disparu dedans.",
        adv: "Le Néant creusa la pierre vivante de « malphites », mot ixtali pour « mauvaise pierre ». Le Monolithe s'écrasa, perça le sol d'Icathia et fut englouti. Ne'Zuk, seul Transfiguré survivant, s'enfuit. Les éclats tentèrent de se reformer, mais le Néant aspira leur énergie."
      },
      aujourdhui: {
        deb: "Un seul éclat a survécu sous la terre. Il s'est réveillé seul. On l'a vu partout, de Targon à Zaun. Il sent que le Néant se réveille.",
        adv: "Enfoui profondément, oublié même des créatures de l'abîme, un éclat reprit des forces et s'éveilla après des siècles. L'étincelle allumée par Ne'Zuk brûle toujours ; Malphite sait qu'il devra bientôt affronter les ténèbres à nouveau."
      }
    },
    nouvelles: [
      { slug: 'malphite-color-story', titre: "Les racines d'un mal profond", auteur: '', resume: "Dans une mine zaunienne, une prospectrice et un chef tunnelier découvrent que la roche bouge. Face à Malphite, ils fuient et décident de déclarer le filon épuisé." }
    ],
    relations: [],
    univers: ['Ezreal', 'Kassadin', 'Qiyana', 'Taliyah'],
    flous: [
      "La biographie de Malphite présente Ne'Zuk comme un Transfiguré ixtali ; on ne sait pas ce qu'il est devenu après sa fuite."
    ]
  },

  Milio: {
    slug: 'milio', region: 'ixtal', faction: null,
    resume: {
      deb: "Milio est un garçon de douze ans qui a inventé une magie de feu qui soigne. Sa famille a été exilée à cause d'une ancienne trahison. Il est parti seul pour la capitale d'Ixtal, où il veut réussir l'épreuve qui permettrait à sa famille d'être pardonnée.",
      adv: "Sa grand-mère Lupé fut bannie à cause des complots de sa jumelle Luné contre les [[yun-tal|Yun Tal]]. Autodidacte, Milio maîtrisa l'Axiome du feu et inventa le « feu guérisseur », d'où naquit son fuemigo. Portant les espoirs de sa famille, il a gagné [[ixaocan|Ixaocan]] pour affronter le [[vidalion|Vidalion]], tandis que Luné, prisonnière sous la ville, s'intéresse à lui."
    },
    bio: {
      origines: {
        deb: "Sa grand-mère et sa sœur jumelle faisaient partie de la caste qui dirige Ixtal. La sœur a comploté, et les deux ont été punies. La famille vit depuis en exil, mais heureuse.",
        adv: "Lupé et Luné avaient réussi ensemble l'épreuve du Vidalion en mêlant leurs [[axiomes|Axiomes]] de terre et de feu. Luné fut surprise à comploter ; Lupé fut bannie aux confins d'Ixtal et Luné disparut. Milio grandit dans l'amour, au village."
      },
      evenements: {
        deb: "Sa grand-mère a arrêté de lui apprendre la magie, car il n'aimait pas les règles. Il a appris seul le feu et a découvert qu'il pouvait soigner. Une petite flamme vivante est née.",
        adv: "Doué mais rétif à la discipline, il fut abandonné par Lupé, et apprit seul en observant la nature, jusqu'au feu, l'Axiome qu'elle refusait d'enseigner. Une nuit, pour sauver une chasseuse blessée, il sentit la flamme intérieure de toute vie et créa un nouvel Axiome : le feu guérisseur. Sa grand-mère y vit une chance de rédemption, malgré son inquiétude."
      },
      aujourdhui: {
        deb: "Il a traversé Ixtal avec son sac spécial et sa flamme, le fuemigo. À Ixaocan, il s'entraîne pour l'épreuve. On parle beaucoup de lui.",
        adv: "Parti à douze ans avec sa « feusace », il écrivit à sa famille tout au long du voyage. À Ixaocan, il s'entraîne pour le Vidalion ; les murmures le suivent, et Luné attend son heure dans une prison sous la ville."
      }
    },
    nouvelles: [
      { slug: 'milios-reports', titre: 'Comptes rendus des aventures de Milio', auteur: '', resume: "Les lettres enjouées que Milio envoie à sa famille pendant son voyage à travers Ixtal, puis depuis Ixaocan, où il se prépare au Vidalion malgré une drôle de sensation au ventre." }
    ],
    relations: [],
    univers: ['Neeko', 'Nidalee', 'Qiyana'],
    flous: []
  },

  Neeko: {
    slug: 'neeko', region: 'ixtal', faction: null,
    resume: {
      deb: "Neeko est une Vastaya qui peut prendre l'apparence des autres. Sa tribu a disparu dans une catastrophe. Elle a vécu un temps avec Nidalee dans la jungle, puis est partie seule pour fonder une grande tribu où tout le monde aurait sa place.",
      adv: "Dernière des [[oovi-kat|Oovi-Kat]], tribu [[vastayas|vastaya]] capable de mêler son essence aux autres êtres et d'en imiter la forme, Neeko échappa à la destruction de son île. Après Harelport, elle trouva l'amitié de {{Nidalee}} dans la jungle. Elle parcourt désormais le monde pour réunir une nouvelle tribu de Vastayas, de yordles et d'humains."
    },
    bio: {
      origines: {
        deb: "Elle est née sur une île lointaine, dans une tribu très ancienne et pacifique. Elle était curieuse et aimait jouer.",
        adv: "Les Oovi-Kat descendaient des Vastayashai'rei, ancêtres de tous les Vastayas. Leur sho'ma, leur essence spirituelle, se mêlait à celle des autres. Neeko était la plus curieuse et la plus têtue."
      },
      evenements: {
        deb: "Une catastrophe a détruit son île. Elle s'est enfuie en se changeant en oiseau. Arrivée dans une ville, elle a fui un marin vastaya qui l'effrayait, puis a rencontré Nidalee.",
        adv: "Les anciens l'aidèrent à fuir ; elle entendit les siens disparaître dans l'abîme entre les mondes. Recueillie par un navire marchand jusqu'à Harelport, elle effraya un marin vastaya, Krete, et s'enfuit dans la jungle. En courant avec des félins, elle rencontra Nidalee, qui l'accepta."
      },
      aujourdhui: {
        deb: "Nidalee n'a pas voulu partir avec elle. Neeko voyage seule pour se faire des amis et rêve d'une nouvelle tribu.",
        adv: "Ses ancêtres lui montrent en rêve des arbres morts qui ont besoin de couleurs. Nidalee refusa de la suivre ; Neeko partit seule, promettant de défendre le sho'ma de tous ceux qu'elle rencontrera."
      }
    },
    nouvelles: [
      { slug: 'neeko-color-story', titre: "Le monstre de l'avant-poste de Kalduga", auteur: '', resume: "Dans un avant-poste militaire, Neeko se fond parmi les soldats ; chacun finit par soupçonner l'autre d'être « la bête sous forme humaine », et tous abandonnent le poste." }
    ],
    relations: [
      { id: 'Nidalee', type: 'allie', phrase: "Son amie, avec qui elle a exploré la jungle des mois durant." }
    ],
    univers: ['Nidalee', 'Rengar', 'Ezreal'],
    flous: [
      "Sa biographie ne dit ni ce qui a détruit son île ni où se trouvait exactement sa terre natale."
    ]
  },

  Nidalee: {
    slug: 'nidalee', region: 'ixtal', faction: null,
    resume: {
      deb: "Nidalee a été abandonnée bébé dans la jungle et élevée par des félins. Elle peut passer d'une forme humaine à une forme de félin. Elle protège sa jungle contre les pilleurs.",
      adv: "Trouvée bébé par une mère [[pakaa]], Nidalee grandit dans la meute. Quand des chasseurs [[kiilash|Kiilash]] tuèrent sa mère adoptive, elle prit une forme presque humaine et les chassa. Devenue cheffe de la meute, elle défend la jungle entre Ixtal et Shurima. Elle s'interroge sur ses origines."
    },
    bio: {
      origines: {
        deb: "Personne ne sait pourquoi elle était seule dans la jungle. Une femelle félin l'a adoptée et elle a grandi comme un félin.",
        adv: "Ses pleurs attirèrent une mère pakaa, les félins les plus féroces de la jungle, qui l'adopta. Parfois, prise de fièvre, son corps hésitait entre deux formes et elle suivait les silhouettes de deux inconnus dont les voix la réconfortaient."
      },
      evenements: {
        deb: "Des chasseurs vastayas ont tué sa mère adoptive. Furieuse, Nidalee s'est transformée et les a chassés. Ses frères et sœurs l'ont choisie comme cheffe.",
        adv: "Les Kiilash, chasseurs de trophées vastayas, abattirent la vieille pakaa. Nidalee prit une forme presque humaine, retourna leurs armes contre eux et comprit en partie leur langue ; ils s'enfuirent en la maudissant. Elle apprit à maîtriser ses formes, à fabriquer pièges, baumes et lumières."
      },
      aujourdhui: {
        deb: "Elle a été l'amie de Neeko, puis Neeko est partie. Elle se demande toujours d'où elle vient.",
        adv: "Elle partagea un temps la vie de {{Neeko}}, jusqu'à ce que celle-ci parte. Les moments de calme la ramènent à ses origines et à sa rencontre avec les Kiilash."
      }
    },
    nouvelles: [
      { slug: 'nidalee-color-story', titre: 'Du sang humain', auteur: '', resume: "Des chasseurs armés de fusils entrent dans la jungle. Nidalee les met en garde, puis chasse celui qui n'a pas écouté." }
    ],
    relations: [
      { id: 'Neeko', type: 'allie', phrase: "Son amie vagabonde, avec qui elle a partagé la jungle avant de la voir partir." }
    ],
    univers: ['Neeko', 'Rengar'],
    flous: [
      "Ses origines restent un mystère : sa biographie évoque deux silhouettes dans ses visions et les Kiilash qui la comprennent, sans conclure. Neeko sent chez elle un « lien oublié » avec les Vastayas."
    ]
  },

  Qiyana: {
    slug: 'qiyana', region: 'ixtal', faction: 'yun-tal',
    resume: {
      deb: "Qiyana est la plus jeune fille de la famille qui gouverne Ixtal. Elle est extrêmement douée pour la magie des éléments, mais elle est dixième dans l'ordre pour hériter du trône. Arrogante, elle est prête à tout pour régner.",
      adv: "Benjamine des souverains d'[[ixaocan|Ixaocan]], Qiyana surpassa ses neuf sœurs aînées en magie élémentaire et vainquit l'héritière, Inessa, en duel. Ses parents lui refusèrent pourtant la succession. Elle massacra des mineurs venus de Piltover, fut emprisonnée puis libérée grâce aux élémentalistes de la cour. Elle veut devenir impératrice d'Ixtal."
    },
    bio: {
      origines: {
        deb: "Ses parents s'occupaient surtout de ses sœurs aînées. Dès sept ans, Qiyana s'est montrée bien plus douée qu'elles en magie.",
        adv: "Destinée à rester dans l'ombre, elle découvrit à sept ans un talent extraordinaire et maîtrisa en semaines ce que ses sœurs n'apprenaient pas en années. Elle enrageait de voir ses aînées présider aux rituels qui cachent Ixtal."
      },
      evenements: {
        deb: "Elle a battu sa sœur aînée en duel. Ses parents l'ont quand même laissée dixième héritière. Elle a ensuite tué des mineurs étrangers contre l'avis de ses parents et a été emprisonnée.",
        adv: "Le duel rituel contre Inessa laissa celle-ci incapable de marcher, mais la tradition maintint Qiyana dixième. Respectée par le peuple, elle voulut repousser les mineurs qui détruisaient la jungle ; ses parents refusèrent tout contact. Elle tua tous les ouvriers d'une mine sauf un, chargé de raconter l'histoire à Piltover."
      },
      aujourdhui: {
        deb: "Des mages de la cour l'ont fait libérer pour défendre la ville. Elle a de plus en plus de partisans et se voit déjà impératrice.",
        adv: "Libérée après avoir juré allégeance et promis d'éviter les étrangers, elle gagne des soutiens et grimpera la succession « par tous les moyens nécessaires »."
      }
    },
    nouvelles: [
      { slug: 'qiyana-color-story', titre: 'Née pour régner', auteur: '', resume: "Qiyana se rend dans un village saccagé par des mineurs et des mercenaires, déterminée à les massacrer et à prouver qu'elle mérite de commander." },
      { slug: 'axiomata', titre: 'Les Axiomes', auteur: '', resume: "Un apprenti des Yun Tal voyage avec sa maîtresse Mivasim à travers Ixtal et découvre les débats, les traditions et les limites de la caste dirigeante. Il finit par se ranger aux côtés de Qiyana." }
    ],
    relations: [],
    univers: ['Malphite', 'Rengar', 'Zyra'],
    flous: []
  },

  Rengar: {
    slug: 'rengar', region: 'ixtal', faction: null,
    resume: {
      deb: "Rengar est un Vastaya chasseur qui ne vit que pour la traque. Né trop petit, rejeté par son père, il a appris seul à chasser. Kha'Zix, une créature du Néant, lui a arraché un œil : il veut le tuer à tout prix.",
      adv: "Avorton du chef [[kiilash|Kiilash]] Ponjaf, Rengar fut épargné par le chasseur humain Markon et apprit en l'observant. Revenu chargé de trophées, il fut envoyé chasser {{Khazix}}, qui lui arracha un œil. Comprenant la lâcheté de son père, il le tua, refusa de diriger la tribu et part traquer le Néantin."
    },
    bio: {
      origines: {
        deb: "Il était le plus petit de la portée. Son père, chef de la tribu, l'a ignoré. Rengar s'est enfui et a suivi un grand chasseur humain, Markon, pour apprendre.",
        adv: "Les Kiilash, tribu vastaya de Shurima, vénèrent la chasse. Ponjaf, persuadé que son fils mourrait, l'ignora. Rengar survécut de larves, puis suivit Markon des mois en mangeant ses restes ; lassé, Markon lui lança un couteau et le poussa dans un ravin, l'obligeant à tuer pour la première fois."
      },
      evenements: {
        deb: "Il est revenu avec des trophées. Son père lui a demandé de rapporter la tête de Kha'Zix. Rengar a échoué et a perdu un œil.",
        adv: "Faucon des sables, hurleur : ses trophées s'accumulèrent. Ponjaf exigea la tête de Kha'Zix ; la créature lui arracha un œil. Remarquant que les trophées de son père étaient vieux et poussiéreux, Rengar le traita de lâche et l'éventra."
      },
      aujourdhui: {
        deb: "La tribu voulait qu'il devienne chef. Il a refusé et est parti chasser Kha'Zix, pour lui-même.",
        adv: "Les chasseurs le couronnèrent ; il partit sans même prendre de trophée sur Ponjaf. Il ne chasse ni pour la tribu ni pour la gloire, mais pour la beauté de la poursuite, et d'abord pour retrouver Kha'Zix."
      }
    },
    nouvelles: [
      { slug: 'rengar-prey', titre: 'Proie', auteur: '', resume: "Rengar suit la piste sanglante d'une bête qui a massacré des humains, l'affronte et choisit quel trophée il prendra." },
      { slug: 'vastaya-field-journal', titre: "Journal d'exploration en territoire vastaya, par Eduard Santangelo", auteur: '', resume: "Le journal comique d'un explorateur prétentieux qui croit étudier les Vastayas d'Ionia et ne comprend pas grand-chose à ce qu'il voit." }
    ],
    relations: [
      { id: 'Khazix', type: 'rival', phrase: "Le Néantin qui lui a arraché un œil ; chacun voit en l'autre la proie ultime." }
    ],
    univers: ['Khazix', 'Nidalee', 'Gnar'],
    flous: [
      "Sa biographie dit que Kha'Zix lui arracha un œil puis s'enfuit ; celle de Kha'Zix décrit un long combat jusqu'à l'aube dont les deux sortent blessés.",
      "Les Kiilash sont présentés comme une tribu de Shurima ; Rengar est rattaché à Ixtal par Univers."
    ]
  },

  Skarner: {
    slug: 'skarner', region: 'ixtal', faction: null,
    resume: {
      deb: "Skarner est un Brackern, une immense créature de cristal, âgée de plusieurs millénaires. Il a aidé les premiers Ixtali à bâtir leur capitale et fondé avec eux la caste qui gouverne. Méfiant envers le monde, il vit caché sous la ville et veut protéger Ixtal à tout prix.",
      adv: "Fils de la légendaire Nixalẹ, chez les [[brackerns|Brackerns]], Skarner s'attacha aux colons ixtali, les sauva d'un éboulement et les aida à bâtir [[ixaocan|Ixaocan]] et à fonder les [[yun-tal|Yun Tal]]. Écœuré par l'alliance avec Shurima, la chute de l'empire et les Guerres runiques, il convainquit Ixtal de se cacher. Terré sous la ville, il craint qu'Ixtal ne rouvre ses portes."
    },
    bio: {
      origines: {
        deb: "Il sentait les vibrations de la terre de très loin. Quand des humains sont arrivés, il les a observés, puis les a sauvés d'un éboulement. Il est devenu leur protecteur.",
        adv: "Resté auprès de sa mère pour apprendre, il affina sa maîtrise de la terre et la lecture des vibrations. Fasciné par ces êtres éphémères qui construisaient sans cesse, il intervint lors d'un éboulement et s'éloigna peu à peu de son clan. Il bâtit avec eux l'arcologie cardinale d'Ixaocan, à la jonction des lignes de puissance."
      },
      evenements: {
        deb: "Ixtal s'est alliée à l'empire de Shurima malgré ses mises en garde. Après la chute de l'empire et les grandes guerres de magie, il a convaincu Ixtal de se cacher.",
        adv: "Les [[transfigures|Transfigurés]] prirent le continent ; les Yun Tal s'allièrent à Shurima. La rébellion d'[[icathia|Icathia]] lui donna raison. Après la chute de l'empire et les [[guerres-runiques|Guerres runiques]], il persuada les Yun Tal de se protéger par la magie et le mensonge."
      },
      aujourdhui: {
        deb: "Il vit sous la capitale et écoute tout. Les Ixtali le croient être une légende. Il a peur qu'Ixtal s'ouvre de nouveau au monde.",
        adv: "Il ne fait plus confiance aux Yun Tal et ne quitte plus son antre ; seuls les dirigeants qui le consultent le savent vivant. Les jeunes maîtres des éléments envisagent de rouvrir Ixtal ; il fera tout pour l'empêcher, quitte à devenir la cause de sa destruction."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Malphite', 'Qiyana', 'Milio'],
    flous: [
      "Sa biographie dit qu'il « fera tout » pour protéger Ixtal, « même s'il doit devenir la cause de sa destruction », sans préciser ce qu'il prépare."
    ]
  },

  Zyra: {
    slug: 'zyra', region: 'ixtal', faction: null,
    resume: {
      deb: "Zyra est une créature née de plantes carnivores magiques, après une explosion pendant les grandes guerres de magie. Elle méprise les mortels et répand partout une végétation dévorante.",
      adv: "Les [[jardins-zyr|Jardins de Zyr]], peuplés de plantes carnivores nées de la magie élémentaire, furent détruits pendant les [[guerres-runiques|Guerres runiques]] par une explosion déclenchée par une sorcière. Des siècles plus tard, une graine germa : Zyra en sortit, chargée de souvenirs qui ne sont pas les siens. Méprisant mortels et esprits, elle répand sa flore meurtrière."
    },
    bio: {
      origines: {
        deb: "Dans les jungles de Shurima existaient des jardins de plantes qui mangeaient tout. Pendant une bataille, une sorcière a provoqué une explosion qui a tout détruit.",
        adv: "Au sud de Kumungu, entre les fleuves de la Shurima orientale, les plantes des Jardins de Zyr dévoraient tout. Une troupe de soldats sans allégeance y entra, menée par une sorcière ambitieuse ; son sort runique enflamma les gaz des marais et tout fut oblitéré."
      },
      evenements: {
        deb: "Des siècles plus tard, une graine a poussé et une créature en est sortie. Elle a pris le nom de Zyra sans savoir pourquoi.",
        adv: "Nourrie par les énergies accumulées, la graine donna naissance à une créature dont l'esprit mêle les souvenirs de la terre : chaleur, pluie, mots de pouvoir, souffrance de centaines de morts."
      },
      aujourdhui: {
        deb: "Elle déteste les mortels, qui ne respectent pas la nature. Partout où elle passe, des plantes dangereuses envahissent tout.",
        adv: "Elle étouffe terres arables et villages. Depuis que les fleuves de Shurima coulent à nouveau, une flore étrange progresse vers l'ouest le long de leurs berges, impossible à arracher ou à brûler."
      }
    },
    nouvelles: [
      { slug: 'zyra-color-story', titre: 'Parmi les fleurs', auteur: '', resume: "Sur un marché, une acheteuse est fascinée par un bouton de fleur que le fleuriste lui déconseille. Elle finit parmi les fleurs de Zyra." }
    ],
    relations: [],
    univers: ['Ivern', 'Nidalee'],
    flous: [
      "Sa biographie la situe dans la Shurima orientale ; Univers la rattache à Ixtal.",
      "On ne sait pas qui était la sorcière qui provoqua l'explosion."
    ]
  }
};
