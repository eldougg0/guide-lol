// Section « Dans la série Arcane » des pages champion.
// Arcane (Riot Games / Fortiche, Netflix, saisons 1 et 2) raconte sa propre version de l'histoire de
// Piltover et Zaun. Elle est présentée à part, sans modifier la biographie du jeu ni le graphe des relations.
// Sources : la série elle-même et les textes officiels de arcane.com (fr-fr). Résumés avec nos propres mots ;
// la fin de la saison 2 n'est pas racontée, pour ne rien gâcher.

export const sources = [
  ['https://www.arcane.com/fr-fr/', 'Arcane : site officiel (présentation des personnages de la saison 2)'],
  ['https://www.netflix.com/title/81435684', 'Arcane, la série (Riot Games et Fortiche, Netflix, saisons 1 et 2)']
];

export default {
  Jinx: {
    deb: "Dans Arcane, Jinx s'appelait d'abord Powder : c'est la petite sœur de {{Vi}}. Après un drame, les deux sœurs sont séparées et Powder est élevée par Silco, un chef du crime de Zaun. Elle devient Jinx.",
    adv: "Enfants, Powder et sa grande sœur Vi sont recueillies par Vander, figure de la ville basse. Une invention de Powder tourne au drame ; Vi est arrêtée et Powder grandit auprès de Silco, qui en fait Jinx. La série la montre déchirée entre deux identités : la fille forte que Silco a élevée et la petite sœur que Vi protégeait. Son attaque contre le conseil de Piltover lance le conflit de la saison 2. La biographie du jeu, elle, ne dit jamais qu'elles sont sœurs.",
    liens: [
      { id: 'Vi', phrase: "Sa grande sœur, qu'elle croit l'avoir abandonnée." },
      { id: 'Ekko', phrase: "Son ami d'enfance, devenu chef des Feux volants et son adversaire." },
      { id: 'Caitlyn', phrase: "La pacifieur qui fait équipe avec Vi pour l'arrêter." },
      { id: 'Singed', phrase: "Le chimiste au service de Silco, l'homme qui l'a élevée." }
    ]
  },

  Vi: {
    deb: "Dans Arcane, Vi est la grande sœur de Powder, qui deviendra {{Jinx}}. Séparée d'elle et emprisonnée pendant des années, elle est libérée par {{Caitlyn}} et finit par faire équipe avec elle.",
    adv: "Orphelines, Vi et Powder sont élevées par Vander, qui tient un bar de la ville basse (la biographie du jeu parle elle aussi d'un « patron de bar » qui lui a appris la discipline). Après le drame qui les sépare, Vi passe des années en prison. Caitlyn la fait sortir pour enquêter. Comprenant que Powder n'est plus, Vi accepte de devoir affronter Jinx et, à la demande de Caitlyn, porte l'insigne de pacifieur.",
    liens: [
      { id: 'Jinx', phrase: "Sa petite sœur Powder, devenue Jinx." },
      { id: 'Caitlyn', phrase: "La pacifieur qui la libère et devient sa partenaire." },
      { id: 'Ekko', phrase: "Un ami d'enfance de la bande de Vander." },
      { id: 'Warwick', phrase: "Dans la saison 2, la bête créée à partir de Vander, son père adoptif." }
    ]
  },

  Caitlyn: {
    deb: "Dans Arcane, Caitlyn est une pacifieur de Piltover issue d'une famille du conseil, les Kiramman. Elle fait sortir {{Vi}} de prison pour enquêter avec elle.",
    adv: "Enquêtrice obstinée, elle met au jour la corruption qui relie Piltover et Zaun et s'associe à Vi. Le site officiel précise qu'après l'attaque de {{Jinx}} contre le conseil, elle abandonne tout espoir de paix.",
    liens: [
      { id: 'Vi', phrase: "Sa partenaire, qu'elle a fait sortir de prison." },
      { id: 'Jinx', phrase: "L'auteure de l'attaque contre le conseil, qu'elle traque." }
    ]
  },

  Ekko: {
    deb: "Dans Arcane, Ekko est un ami d'enfance de Powder, la future {{Jinx}}. Adulte, il dirige les Feux volants, un groupe de Zauniens qui protège son refuge.",
    adv: "Petit garçon de la bande de Vander, il retrouve des années plus tard Powder devenue Jinx et l'affronte. Le site officiel le présente comme le chef des Feux volants, qui se sont bâti un foyer qu'ils défendent, et comme l'allié improbable de {{Heimerdinger}} pour améliorer Zaun. La biographie du jeu, elle, ne parle pas de Jinx.",
    liens: [
      { id: 'Jinx', phrase: "Son amie d'enfance Powder, devenue son adversaire." },
      { id: 'Vi', phrase: "La grande sœur de Powder, qu'il connaît depuis l'enfance." },
      { id: 'Heimerdinger', phrase: "Son allié pour chercher une solution aux problèmes de Zaun." }
    ]
  },

  Heimerdinger: {
    deb: "Dans Arcane, Heimerdinger siège au conseil de Piltover et met en garde contre une magie utilisée sans précautions. Il finit par travailler avec {{Ekko}} à Zaun.",
    adv: "Doyen de l'Académie et patron de {{Viktor}}, prudent face aux recherches de {{Jayce}}, il avertit le conseil des dangers de l'Hextech. Le site officiel indique qu'il tire les leçons de ses erreurs avec Jayce : au lieu de se contenter de conseils, il aide Ekko à chercher une solution.",
    liens: [
      { id: 'Jayce', phrase: "Le jeune chercheur dont il a d'abord freiné les travaux." },
      { id: 'Viktor', phrase: "Son assistant." },
      { id: 'Ekko', phrase: "Son allié improbable dans la ville basse." }
    ]
  },

  Jayce: {
    deb: "Dans Arcane, Jayce invente l'Hextech avec {{Viktor}} et devient membre du conseil de Piltover. Il finit par douter de l'usage qu'on fait de son invention.",
    adv: "Jeune chercheur soutenu par {{Mel}}, il réussit avec Viktor à maîtriser la magie grâce à la science : c'est la naissance de l'Hextech. Le site officiel indique qu'il remet ensuite en question sa vision, et découvre avec {{Heimerdinger}} et {{Ekko}} que l'Hextech empoisonne la ville basse. Dans le jeu, les biographies de Jayce et de Viktor racontent leur histoire de deux façons incompatibles : la série en propose une troisième.",
    liens: [
      { id: 'Viktor', phrase: "Son partenaire pour l'invention de l'Hextech." },
      { id: 'Mel', phrase: "La conseillère qui le soutient." },
      { id: 'Heimerdinger', phrase: "Le doyen de l'Académie, prudent face à ses recherches." }
    ]
  },

  Viktor: {
    deb: "Dans Arcane, Viktor est un jeune Zaunien malade, assistant de {{Heimerdinger}}, qui invente l'Hextech avec {{Jayce}}.",
    adv: "Le site officiel le décrit repoussant les limites de l'Hextech malgré les avertissements, rongé par la culpabilité, et décidé à mettre cette technologie au service de tous. Sa biographie du jeu (création de l'Hextech avec Jayce, attentat contre le conseil) se rapproche de la série sur plusieurs points.",
    liens: [
      { id: 'Jayce', phrase: "Son partenaire de recherche." },
      { id: 'Heimerdinger', phrase: "Le professeur dont il est l'assistant." }
    ]
  },

  Mel: {
    deb: "Dans Arcane, Mel Medarda est une conseillère influente de Piltover. Sa mère, {{Ambessa}}, est une guerrière noxienne.",
    adv: "Le site officiel explique que sa prudence avec l'Hextech a fait de Piltover un grand carrefour marchand. Après l'attaque de {{Jinx}}, elle s'oppose à sa mère et au conseiller Salo pour protéger le rêve de {{Jayce}}. Sa biographie du jeu, écrite après ces événements, y fait allusion.",
    liens: [
      { id: 'Ambessa', phrase: "Sa mère." },
      { id: 'Jayce', phrase: "Le chercheur qu'elle soutient au conseil." }
    ]
  },

  Ambessa: {
    deb: "Dans Arcane, Ambessa Medarda est une guerrière noxienne, mère de {{Mel}}, qui vient à Piltover.",
    adv: "Selon le site officiel, elle jure de protéger l'héritage de sa famille, même s'il faut aller contre les souhaits de sa fille. Elle s'intéresse de près à l'Hextech.",
    liens: [
      { id: 'Mel', phrase: "Sa fille, conseillère de Piltover." }
    ]
  },

  Warwick: {
    deb: "Dans Arcane, Warwick est Vander, le père adoptif de {{Vi}} et de {{Jinx}}, transformé en bête par {{Singed}}.",
    adv: "Le site officiel le décrit comme une bête sauvage créée par Singed, dont la rage entre en conflit avec ce qui reste de son humanité. La biographie du jeu ne donne pas son ancien nom : elle parle d'un ancien criminel qui avait déposé les armes, et d'une petite fille qui criait un nom.",
    liens: [
      { id: 'Singed', phrase: "Le chimiste qui l'a transformé." },
      { id: 'Vi', phrase: "Sa fille adoptive." },
      { id: 'Jinx', phrase: "Sa fille adoptive, Powder." }
    ]
  },

  Singed: {
    deb: "Dans Arcane, Singed est un chimiste de Zaun qui travaille pour Silco, puis transforme Vander en {{Warwick}}.",
    adv: "Scientifique sans limites morales, il met ses recherches au service de Silco, le chef du crime qui élève {{Jinx}}. Le site officiel confirme qu'il a créé Warwick.",
    liens: [
      { id: 'Warwick', phrase: "La bête qu'il a créée à partir de Vander." },
      { id: 'Jinx', phrase: "La protégée de Silco, son employeur." }
    ]
  }
};
