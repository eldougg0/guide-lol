// Le Néant : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'void', complete: true,
  histoire: {
    deb: "Le Néant n'est pas un pays : c'est une autre dimension, faite de non-existence. Ses maîtres, les Veilleurs, veulent détruire le monde. Il y a très longtemps, ils ont été repoussés, mais le Néant revient, surtout à Shurima.",
    adv: "Selon la page de la région, le Néant est apparu « dans un cri » à la naissance de l'univers. L'existence a heurté ses entités, les [[veilleurs|Veilleurs]] ; certaines ont tenté d'envahir le monde et sont restées gelées sous [[freljord|Freljord]]. Les autres ont créé les [[neantins|Néantins]]. La révolte d'[[icathia|Icathia]] l'a déchaîné contre Shurima. Aujourd'hui, des failles s'ouvrent dans le désert et une impératrice, {{Belveth}}, est née."
  },
  culture: {
    deb: "Le Néant n'a pas de culture humaine. Ses créatures veulent manger, apprendre ou détruire. Certains humains, pourtant, le vénèrent.",
    adv: "Les créatures du Néant sont disparates, souvent peu intelligentes, mais toutes veulent détruire Runeterra. Certaines évoluent en dévorant ({{Khazix}}, {{Chogath}}), d'autres étudient ({{Velkoz}}). Des humains se tournent vers lui : les fidèles du « Prophète » {{Malzahar}} se sacrifient, et des villages offrent du bétail aux créatures souterraines."
  },
  gouvernement: {
    deb: "Les Veilleurs sont les maîtres du Néant. Depuis peu, il s'est aussi donné une impératrice, Bel'Veth.",
    adv: "Les Veilleurs, en partie emprisonnés sous la glace, commandent de loin. Selon sa biographie, le Néant a « compris qu'il lui fallait un chef » et a donné naissance à Bel'Veth, qui veut détruire jusqu'au domaine de ses ancêtres."
  },
  croyances: {
    deb: "Malzahar prêche que disparaître dans le Néant mettra fin à toutes les souffrances.",
    adv: "Malzahar présente la non-existence comme un salut. À Shurima, la peur fait naître de nouvelles superstitions. Les tribus antiques craignaient déjà le démon Vel'Koz."
  },
  magie: {
    deb: "Toucher le Néant peut rendre fou. Ses créatures mutent et s'adaptent à ce qu'elles dévorent.",
    adv: "Un contact avec le Néant donne un aperçu de l'irréalité capable de briser l'esprit. Ses créatures mutent en dévorant ; la carapace qui a fusionné avec {{Kaisa}} grandit avec elle. Des armes anciennes, comme la Lame éthérée d'Horok de {{Kassadin}}, permettent de le combattre."
  },
  lieux: [
    { lex: 'icathia', desc: "Ruines de la nation rebelle qui appela le Néant ; Malzahar y entendit sa voix." },
    { lex: 'mer-lavande', desc: "Paysage étrange que Bel'Veth façonne avec ce qu'elle dévore." },
    { lex: 'abime-hurlant', desc: "Gouffre de Freljord sous lequel les Veilleurs sont prisonniers de la glace." }
  ],
  factions: ['neantins', 'culte-prophete'],
  relations: [
    { region: 'shurima', deb: "Le Néant s'est réveillé sous Shurima. Des villages entiers ont été engloutis.", adv: "La révolte d'[[icathia|Icathia]] l'a déchaîné il y a des millénaires ; aujourd'hui, des failles avalent des villages, comme ceux de {{Kaisa}} et de {{Kassadin}}. {{Taliyah}} et Kai'Sa ont traversé d'anciens tunnels du Néant." },
    { region: 'freljord', deb: "Les Veilleurs sont prisonniers sous la glace de Freljord. Mais elle fond.", adv: "Gelés lors de leur invasion, les [[veilleurs|Veilleurs]] sont gardés par les [[gardiens-du-givre|Gardiens du givre]] de {{Lissandra}}. La nouvelle « L'Œil qui gît dans l'Abîme » montre ce qui remue sous la glace." },
    { region: 'ixtal', deb: "Kha'Zix chasse dans les jungles et veut dévorer Rengar.", adv: "Univers lie {{Khazix}} à {{Rengar}} ; sa biographie raconte leur combat." }
  ],
  flous: [
    "Les biographies de Bel'Veth et de Vel'Koz expliquent l'origine du Néant avec des mots différents ; aucune ne dit qui a refermé le passage qui gela les Veilleurs. Les biographies de Freljord l'attribuent aux Trois Sœurs.",
    "La biographie de Cho'Gath rapporte, comme une rumeur, que les Néantins furent chassés de Runeterra par une magie oubliée."
  ],
  sources: [[`${U}/region/void/`, 'Univers : le Néant']]
};

export const factions = {
  neantins: {
    nom: 'Les Néantins', region: 'void',
    qui: {
      deb: "Les créatures du Néant venues dans notre monde. Chacune est différente, mais toutes veulent le détruire.",
      adv: "Créés par les Veilleurs à partir de la matière du monde pour être leurs yeux, selon la biographie de {{Velkoz}}. Certains, comme {{Belveth}}, sont nés de ce que le Néant a dévoré."
    },
    buts: {
      deb: "Dévorer, apprendre et détruire Runeterra.",
      adv: "Servir les Veilleurs, ou, pour Bel'Veth, remplacer le monde par le sien."
    },
    membres: ['Belveth', 'Chogath', 'Khazix', 'KogMaw', 'RekSai', 'Velkoz'],
    membresAssocies: [],
    notes: { Belveth: 'impératrice', Velkoz: 'le plus ancien', RekSai: 'Xer\'Sai' },
    pnj: [],
    relations: [
      { faction: 'culte-prophete', texte: "Malzahar fait surgir des créatures du Néant pour ses fidèles." },
      { faction: 'gardiens-du-givre', texte: "Les Gardiens du givre veillent sur les Veilleurs prisonniers de la glace." }
    ]
  },
  'culte-prophete': {
    nom: 'Les fidèles du Prophète', region: 'void',
    qui: {
      deb: "Les nomades de Shurima qui suivent Malzahar, le prophète du Néant.",
      adv: "Disciples de {{Malzahar}}, recrutés d'abord parmi les nomades ; certains s'offrent en sacrifice."
    },
    buts: {
      deb: "Faire disparaître le monde dans le Néant.",
      adv: "Mettre fin à la souffrance par la non-existence, selon le Prophète."
    },
    membres: ['Malzahar'],
    membresAssocies: [],
    notes: { Malzahar: 'le Prophète' },
    pnj: [],
    relations: []
  }
};

export const lexique = {
  'mer-lavande': { terme: 'Mer de lavande', cat: 'lieux', def: "Paysage inhumain que Bel'Veth façonne à partir de ce qu'elle dévore." },
  'abime-hurlant': { terme: 'Abîme hurlant', cat: 'lieux', def: "Gouffre de Freljord au fond duquel la glace retient les Veilleurs." },
  neantins: { terme: 'Néantins', cat: 'peuples', def: "Créatures du Néant, créées par les Veilleurs pour observer le monde." },
  'xer-sai': { terme: "Xer'Sai", cat: 'peuples', def: "Créatures du Néant qui chassent sous le sable de Shurima ; Rek'Sai est la plus grande." },
  'culte-prophete': { terme: 'Fidèles du Prophète', variantes: ['Prophète'], cat: 'factions', def: "Disciples de Malzahar, qui prêchent la non-existence." }
};

export const evenements = [
  { id: 'villages-engloutis', apres: 'reveil-azir', epoque: 'recent', quand: 'Il y a une dizaine d\'années', titre: 'Les villages engloutis', regions: ['void', 'shurima'], champions: ['Kaisa', 'Kassadin', 'Malzahar'],
    deb: "Le sol s'ouvre sous des villages de Shurima. Kai'Sa, enfant, tombe dans le Néant ; Kassadin perd sa femme et sa fille.",
    adv: "Une faille avale le village de {{Kaisa}}, qui survit seule dans les profondeurs. Celui de {{Kassadin}} disparaît de même. Les rumeurs parlent de séismes et de sacrifices liés au Prophète {{Malzahar}} ; Kassadin part pour [[icathia|Icathia]]." },
  { id: 'naissance-belveth', epoque: 'present', quand: "Aujourd'hui", titre: "L'impératrice du Néant", regions: ['void'], champions: ['Belveth', 'Kaisa'],
    deb: "Le Néant dévore une ville et sa mer et donne naissance à son impératrice, Bel'Veth.",
    adv: "Née d'une cité portuaire dévorée, {{Belveth}} commence à refaçonner le monde en [[mer-lavande|Mer de lavande]]. Elle capture {{Kaisa}}, puis la relâche avec un défi : trouver une arme capable de l'arrêter." }
];
