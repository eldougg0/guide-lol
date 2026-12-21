// Lore des champions de Bandle, rédigé avec nos propres mots à partir des biographies
// officielles de l'Univers de League of Legends (fr_FR) et du champ « lore » de Data Dragon.
// Syntaxe : [[terme]] ou [[terme|texte]] renvoie au lexique Lore ; {{Id}} ou {{Id|texte}} renvoie à un champion.

const BIDULE = { slug: 'the-whispering-doodad', titre: 'Le Bidule qui murmure', auteur: '', resume: "Racontée par l'esprit d'une clairière magique : Lulu et Tristana y passent, se heurtent à des soldats noxiens venus chercher un objet étrange, et repartent par un portail. Tristana prévient que les Noxiens reviennent toujours." };

export default {
  Corki: {
    slug: 'corki', region: 'bandle-city', faction: null,
    courte: "La biographie officielle de Corki tient en quelques lignes : elle raconte sa carrière de pilote. Voici ce qu'elle dit, puis des pistes pour explorer Bandle.",
    resume: {
      deb: "Corki est un pilote yordle. Il vole dans une machine volante armée, inventée par des yordles de Piltover. Il a été le plus courageux de son escadrille et regrette le temps des combats.",
      adv: "Lorsque des [[yordles]] comme {{Heimerdinger}} s'installèrent à Piltover, ils inventèrent la Machine Destructrice de Reconnaissance, devenue le pilier des Forces expéditionnaires de Bandle. Corki, as des Serpents volants, multipliait les missions risquées. Mis à la retraite à la fin des hostilités, il cherche en vain des sensations aussi fortes."
    },
    bio: {
      origines: {
        deb: "Il a gagné son surnom d'Artilleur téméraire en pilotant une machine volante de combat.",
        adv: "Il testa l'appareil d'assaut aérien conçu par les yordles de Piltover et rejoignit l'escadrille des Serpents volants, qui patrouillait le ciel de Valoran en multipliant les acrobaties."
      },
      evenements: {
        deb: "Il partait toujours en premier pour les missions dangereuses. Il a ajouté beaucoup d'armes à sa machine.",
        adv: "Volontaire pour porter des messages derrière les lignes ennemies, il améliora son appareil d'un arsenal qui, selon certains, sert surtout à épater la galerie."
      },
      aujourdhui: {
        deb: "La guerre est finie et il a dû arrêter. Il fait des courses et des acrobaties, mais l'action lui manque.",
        adv: "Retraité, il court les canyons et les acrobaties, sans oublier « le doux parfum de la poudre ». Dans la biographie de {{Teemo}}, il dit son affection pour les éclaireurs de Bandle."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Heimerdinger', 'Veigar'],
    flous: [
      "Sa biographie parle de la fin des « hostilités » sans dire de quelle guerre il s'agit ni contre qui les Forces expéditionnaires de Bandle se battaient."
    ]
  },

  Lulu: {
    slug: 'lulu', region: 'bandle-city', faction: null,
    resume: {
      deb: "Lulu est une sorcière yordle très joyeuse, accompagnée de Pix, un petit esprit des fées. Pix l'a conduite dans un endroit magique, la Clairière, où elle a obtenu de grands pouvoirs. Elle cherche à y retourner et sème le chaos partout où elle passe.",
      adv: "En poursuivant [[pix|Pix]], un esprit féérique, Lulu passa sans le savoir dans le [[royaume-spirituel|royaume spirituel]] et atteignit la [[clairiere|Clairière]], source de magie primordiale peut-être plus ancienne que [[bandle-city|Bandle]]. Elle y gagna le pouvoir de remodeler les choses. Revenue au monde matériel, elle cherche le chemin du retour en jouant des tours au monde entier."
    },
    bio: {
      origines: {
        deb: "Un jour, elle a voulu aider un oiseau blessé. C'était Pix, un esprit farceur, qui a volé sa canne. Lulu l'a poursuivi en riant.",
        adv: "Attentionnée mais rêveuse, elle suivit Pix à travers la forêt, sous une cascade et dans des profondeurs où le haut devenait bas. Pix transforma sa canne en bâton qui fait pousser feuilles et fleurs."
      },
      evenements: {
        deb: "Pix l'a menée dans la Clairière, un lieu plein de magie. Elle pouvait tout transformer, même elle-même. Elle y a joué si longtemps qu'elle a oublié le reste.",
        adv: "Dans la Clairière, cachée de tous les yordles, ses pouvoirs explosèrent : elle remodelait son environnement et sa propre forme. Elle ne sait pas si Pix voulait une camarade de jeu ou si la Clairière l'a appelée. Elle revint au monde sans savoir combien de temps avait passé."
      },
      aujourdhui: {
        deb: "Elle a gardé une partie de ses pouvoirs. Elle voyage au hasard et fait des farces : elle a changé des enfants en champignons et des armes en fleurs.",
        adv: "Ni elle ni Pix ne retrouvent le chemin. À Demacia, elle changea des écoliers en amanites pendant un cycle lunaire ; à Freljord, elle fleurit les armes de deux tribus ; en Ionia, elle taquina des acolytes de l'[[ordre-ombre|Ordre de l'ombre]]. Elle garde la Clairière dans son cœur."
      }
    },
    nouvelles: [BIDULE],
    relations: [
      { id: 'Tristana', type: 'allie', phrase: "Elles voyagent ensemble dans « Le Bidule qui murmure »." }
    ],
    univers: ['Veigar', 'Gnar'],
    flous: [
      "Sa biographie suggère que la Clairière a peut-être donné naissance à Bandle, sans l'affirmer.",
      "On ne sait pas combien de temps Lulu est restée dans la Clairière : « un jour ? des milliers d'années ? »."
    ]
  },

  Rumble: {
    slug: 'rumble', region: 'bandle-city', faction: null,
    courte: "La biographie officielle de Rumble est courte. On la complète avec sa nouvelle officielle et la biographie de Tristana.",
    resume: {
      deb: "Rumble est un yordle bricoleur et rancunier. Il trouve qu'Heimerdinger a trahi les yordles en travaillant pour les humains. Après une humiliation, il a construit un énorme robot pour montrer de quoi les yordles sont capables.",
      adv: "Souffre-douleur devenu inventeur solitaire, Rumble refusa d'entrer à l'académie d'{{Heimerdinger}} à Piltover, qu'il juge vendue aux humains. Rossé par des diplômés humains venus visiter [[bandle-city|Bandle]], il disparut des mois et revint aux commandes d'une machine monstrueuse. Il fabrique des armes pour les recrues de {{Tristana}}, dont il cherche l'attention."
    },
    bio: {
      origines: {
        deb: "Les autres yordles se moquaient de lui. Il passait son temps dans les décharges à réparer de vieilles machines.",
        adv: "Soupe au lait, il rendait toujours les coups. Doué en mécanique, il aurait pu devenir le disciple d'Heimerdinger, mais refusa."
      },
      evenements: {
        deb: "Des humains formés par Heimerdinger sont venus à Bandle. Rumble est allé les voir et est revenu couvert de bleus.",
        adv: "Ces diplômés humains de l'académie yordle le traitèrent de honte pour les yordles « éclairés ». Le lendemain, il quitta Bandle sans bruit."
      },
      aujourdhui: {
        deb: "Il est revenu avec un grand robot. Il fabrique aussi des armes pour les recrues de Tristana.",
        adv: "Paradant sur sa machine, il annonça qu'il montrerait au monde la puissance yordle. Selon la biographie de Tristana, il équipe ses Canonniers en essayant d'attirer son attention."
      }
    },
    nouvelles: [
      { slug: 'rumble-color-story', titre: 'Déchet shurimien', auteur: '', resume: "Racontée par Rumble : à Nashramae, en compagnie de Tristana, il se dispute avec des humains qui ont maltraité sa précieuse ferraille, obtient des excuses et finit par offrir une masse ancienne à un enfant." }
    ],
    relations: [
      { id: 'Heimerdinger', type: 'rival', phrase: "Il le juge « vendu » aux humains et a refusé de devenir son disciple." },
      { id: 'Tristana', type: 'allie', phrase: "Il fabrique des armes pour ses recrues et cherche sans cesse à attirer son attention." }
    ],
    univers: ['Tristana', 'Ziggs', 'Heimerdinger', 'Teemo', 'Veigar'],
    flous: []
  },

  Teemo: {
    slug: 'teemo', region: 'bandle-city', faction: 'eclaireurs-bandle',
    resume: {
      deb: "Teemo est l'éclaireur de Bandle le plus décoré de tous les temps. Il voyage dans tout Runeterra pour aider, découvrir et gagner des badges. Il a donné envie à beaucoup de yordles de devenir éclaireurs.",
      adv: "Fidèle au serment des [[eclaireurs-bandle|éclaireurs de Bandle]], Teemo traverse les portails de Runeterra pour aider des inconnus, adopter des animaux ou étudier les champignons. Son exemple a fait grandir les éclaireurs ; il distribue badges et règles aux cadets. Il se demande désormais qui a fondé les éclaireurs… et si ce n'était pas lui."
    },
    bio: {
      origines: {
        deb: "Il est éclaireur d'aussi loin qu'il se souvienne. Il collectionne les badges : aider un inconnu, adopter un animal, connaître les champignons…",
        adv: "La biographie, en partie écrite comme un manuel d'éclaireur, énumère ses badges et ses règles (« N'ayez pas peur de l'inconnu »)."
      },
      evenements: {
        deb: "D'autres yordles l'ont suivi. Il a réécrit les règles de mémoire, car il avait perdu son manuel en mer.",
        adv: "Il forma de jeunes cadets et réécrivit les règles, son manuel ayant coulé au sud des Îles aux serpents. Les éclaireurs organisent des festivals et vendent des biscuits aux cent parfums dans tout Runeterra."
      },
      aujourdhui: {
        deb: "Il mène ses propres missions. Il a libéré des bêtes d'un camp noxien et répandu une rare espèce de champignon explosif.",
        adv: "Ses dernières missions : propager un champignon explosif presque éteint et libérer les basilics d'un camp de guerre noxien. Il enquête sur l'origine des éclaireurs."
      }
    },
    nouvelles: [],
    relations: [],
    univers: ['Tristana', 'Lulu', 'Corki'],
    flous: [
      "Sa biographie, au ton humoristique, laisse ouverte la question de savoir si Teemo a lui-même fondé les éclaireurs de Bandle, à une époque dont il ne se souvient plus."
    ]
  },

  Tristana: {
    slug: 'tristana', region: 'bandle-city', faction: 'canonniers-bandle',
    resume: {
      deb: "Tristana est une yordle qui adorait explorer le monde. Un jour, elle a vu des soldats et un sorcier détruire un bois sacré des yordles. Elle a juré de protéger ces lieux et s'est armée d'un canon, Boomer.",
      adv: "Exploratrice discrète du monde matériel, Tristana vit un sorcier et ses maraudeurs raser un [[bois-bandle|bois de Bandle]] et détruire son portail. Rongée de culpabilité, elle se fit gardienne des bois et des [[yordles]], adopta une discipline toute militaire et s'offrit un canon, Boomer. Elle forme aujourd'hui les [[canonniers-bandle|Canonniers de Bandle]]."
    },
    bio: {
      origines: {
        deb: "Elle voyageait partout grâce aux passages secrets des yordles. Elle a vu les trolls de Freljord, des batailles navales et des armées dans le désert.",
        adv: "Fascinée par les mortels, elle explora le monde par les passages connus des seuls yordles, presque sans se faire voir."
      },
      evenements: {
        deb: "Pendant une sieste, elle a vu des soldats brûler un bois sacré. Un sorcier a détruit le passage vers Bandle. Tous les yordles l'ont ressenti.",
        adv: "Les bois de Bandle poussent autour des portails et en tirent leur magie. L'effondrement du passage se répercuta jusqu'à Bandle. Imitant les mortels qui défendent ce qui leur est cher, elle patrouilla les frontières, mangea des « rations » et acheta Boomer, inspiré des canons de Bilgewater."
      },
      aujourdhui: {
        deb: "Elle protège les bois de Bandle partout dans le monde. D'autres yordles veulent l'imiter ; elle les entraîne.",
        adv: "Elle chassa des chasseurs de trésors près d'un portail des Îles aux serpents et fit exploser un monstre du Néant dans une oasis shurimienne. Devant ses imitateurs, souvent armés par {{Rumble}}, elle créa les Canonniers de Bandle, mais patrouille souvent seule."
      }
    },
    nouvelles: [
      { slug: 'tristana-color-story', titre: 'Une nuit tranquille', auteur: '', resume: "Tristana campe sous les étoiles et leur invente des noms. Des bandits l'attaquent ; elle les met en déroute avec Boomer et repart en sifflotant." },
      BIDULE
    ],
    relations: [
      { id: 'Rumble', type: 'allie', phrase: "L'inventeur qui arme ses recrues et cherche son attention ; elle trouve cela un peu embarrassant." },
      { id: 'Lulu', type: 'allie', phrase: "Elles voyagent ensemble dans « Le Bidule qui murmure »." }
    ],
    univers: ['Teemo', 'Rumble'],
    flous: [
      "Le sorcier qui a détruit le portail n'est pas identifié dans sa biographie."
    ]
  },

  Veigar: {
    slug: 'veigar', region: 'bandle-city', faction: null,
    resume: {
      deb: "Veigar est un yordle sorcier. Il y a très longtemps, il a été capturé par Mordekaiser et forcé à utiliser sa magie pour lui. Libéré, changé et sans souvenirs, il veut devenir le plus grand méchant du monde, mais il n'y arrive pas vraiment.",
      adv: "Après la guerre des [[darkin|Darkin]], Veigar étudia la magie céleste avec un ordre de mages des terres noxii. {{Mordekaiser}} massacra l'ordre, garda le yordle et le lia au monde matériel. Après des décennies ou des siècles de captivité, Veigar en sortit transformé, sans mémoire. Il veut régner par la peur, mais ses méfaits tournent souvent au bienfait."
    },
    bio: {
      origines: {
        deb: "Il voulait apprendre la magie des étoiles. Il a rejoint un ordre de mages et leur a même appris des choses.",
        adv: "Dans un monde en ruines, les survivants se tournaient vers les cieux. Veigar rejoignit un ordre des terres [[noxii]] et leur apprit à puiser l'espoir dans le mouvement des étoiles."
      },
      evenements: {
        deb: "Mordekaiser a tué les mages, mais a gardé Veigar. Il l'a enfermé dans sa forteresse et l'a obligé à faire de la magie noire. Veigar a perdu ses souvenirs.",
        adv: "Le seigneur de guerre reconnut sa nature de yordle, habile artisan de magie, et l'empêcha de fuir vers Bandle. Forcé à de sinistres enchantements, Veigar vit son maître approcher de l'immortalité ; son apparence et sa magie s'altérèrent et ses souvenirs s'effacèrent."
      },
      aujourdhui: {
        deb: "Quand Mordekaiser est tombé, Veigar s'est échappé. Il veut être craint. Mais parfois, ses « mauvaises actions » aident les gens.",
        adv: "Libéré quand les serviteurs de Mordekaiser renversèrent leur maître, il revêtit une armure de sorcier noir et jura de se faire respecter par la peur. Champs brûlés et manoirs rasés, mais aussi brigands chassés et loups exterminés : difficile de dire s'il est maléfique ou utile."
      }
    },
    nouvelles: [
      { slug: 'veigar-color-story', titre: 'Le conte horrible et véridique de la bête qui habitait la Tour de Boleham', auteur: '', resume: "Des villageois en colère prennent d'assaut la tour de Veigar. Il les accueille avec joie, puis les renvoie… avant de leur demander des nouvelles d'un autre sorcier." }
    ],
    relations: [
      { id: 'Mordekaiser', type: 'ennemi', phrase: "Son ancien geôlier, qui l'a forcé à mettre sa magie au service de son empire." }
    ],
    univers: ['Mordekaiser', 'Leblanc'],
    flous: [
      "Sa biographie place sa capture après la « Grande guerre des Darkin », pendant l'ascension de Mordekaiser ; elle ne précise pas combien de temps elle a duré (« des décennies, ou des siècles »)."
    ]
  },

  Yuumi: {
    slug: 'yuumi', region: 'bandle-city', faction: null,
    resume: {
      deb: "Yuumi est une chatte magique. Sa maîtresse, la yordle Norra, a disparu. Avec le Grimoire des Seuils, un livre vivant qui ouvre des portails, elle parcourt le monde pour la retrouver.",
      adv: "Chatte de l'enchanteresse yordle [[norra|Norra]], Yuumi est née avec des pouvoirs de protection. Quand Norra disparut en détruisant derrière elle un portail menant à un lieu dangereux, Yuumi découvrit qu'elle comprenait le [[grimoire-seuils|Grimoire des Seuils]]. Gardienne du livre, elle saute de page en page à travers les royaumes pour retrouver sa maîtresse."
    },
    bio: {
      origines: {
        deb: "Elle vivait avec Norra dans une vallée près de Bandle. Norra collectionnait d'étranges objets et Yuumi la protégeait pendant leurs voyages.",
        adv: "Siestes, chasses aux papillons de lune, voyages dans les royaumes matériel et spirituel : le Grimoire de Norra les menait instantanément en tout lieu dessiné dans ses pages, là où les autres yordles devaient attendre l'ouverture capricieuse des portails."
      },
      evenements: {
        deb: "Un jour, Norra avait disparu. Des pages du Grimoire étaient arrachées. Yuumi a compris que le livre lui parlait.",
        adv: "Le Grimoire lui apprit que Norra était partie dans un endroit si dangereux qu'elle avait détruit le passage. Yuumi jura de protéger le livre, car entre de mauvaises mains il ouvrirait les portes de [[bandle-city|Bandle]] à n'importe qui."
      },
      aujourdhui: {
        deb: "Elle voyage avec le Grimoire. Elle a senti l'odeur de Norra dans des ruines de Shurima, mais un monstre l'a fait fuir.",
        adv: "Elle s'est liée d'amitié avec un berger moustachu qui ne quitte jamais sa porte. Dans des ruines shurimiennes, elle trouva un éclat de théière de Norra avant qu'une bête ne surgisse du sable. Le Grimoire, prudent et grognon, est devenu son ami."
      }
    },
    nouvelles: [
      { slug: 'yuumi-color-story', titre: 'La plus grosse prise', auteur: '', resume: "Racontée par Yuumi : un rêve de papillons changés en poissons, une aventure avec un yordle perdu qu'elle aide à rentrer, puis un nouveau saut dans les pages du Grimoire pour chercher Norra." }
    ],
    relations: [],
    univers: ['Lulu', 'Tristana', 'Teemo'],
    flous: [
      "Sa biographie ne nomme pas le berger « qui ne se déplace jamais sans sa porte » ; on ne sait pas non plus où Norra est partie."
    ]
  }
};
