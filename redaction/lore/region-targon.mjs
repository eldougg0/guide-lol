// Targon : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'mount-targon', complete: true,
  histoire: {
    deb: "Le mont Targon est la plus haute montagne du monde. Ceux qui atteignent son sommet peuvent être choisis par une Manifestation, une puissance venue des étoiles. À son pied vivent les tribus Rakkor.",
    adv: "Selon la page de la région, Targon domine la plus haute chaîne de Runeterra, aux confins de toute civilisation. Rares sont ceux qui atteignent le sommet ; certains en reviennent habités par une [[manifestations|Manifestation]]. Les [[rakkor|Rakkorans]] vivent sur ses pentes, divisés entre [[solaris|Solaris]], au pouvoir, et [[lunaris|Lunaris]], persécutés. Ces dernières années, plusieurs Manifestations sont apparues, et l'une d'elles, la Guerre, a été tuée par un Darkin."
  },
  culture: {
    deb: "Les Rakkorans sont des guerriers très religieux. La plupart vénèrent le soleil. L'ascension de la montagne est une épreuve sacrée.",
    adv: "La foi solari est stricte : discipline, combat, et même sacrifice au nom du soleil. Les [[rahoraks|Ra'Horaks]] sont ses guerriers sacrés. Gravir la montagne est une épreuve de la volonté, que des étrangers tentent aussi, comme le Demacien {{Taric}} et sa « Couronne de Pierre »."
  },
  gouvernement: {
    deb: "Les prêtres solaris dirigent les Rakkorans. Leona, Manifestation du Soleil, guide maintenant son peuple.",
    adv: "Les grands prêtres solaris dominent ; ils ont censuré le culte lunaire. Depuis le retour de {{Leona}}, Manifestation du Soleil, elle guide les Solaris, tandis que {{Diana}} remet leur pouvoir en cause."
  },
  croyances: {
    deb: "On vénère le soleil, et en secret la lune. Les Manifestations, des puissances célestes, peuvent habiter des mortels.",
    adv: "Les Manifestations (Soleil, Lune, Guerre, Protecteur, Crépuscule, Justice…) choisissent des hôtes mortels. Les Solaris et les Lunaris étaient peut-être jadis unis, selon la fresque découverte par Diana. {{Pantheon}} rejette désormais toutes les puissances divines."
  },
  magie: {
    deb: "Les Manifestations donnent des pouvoirs immenses à leurs hôtes. La magie de la lune passe aussi par le monde des esprits.",
    adv: "Les hôtes des Manifestations reçoivent armes et pouvoirs célestes. Les Lunaris utilisent la pierre de lune et le poison de la noctum ; le temple d'{{Aphelios}} et d'[[alune|Alune]] se trouve dans le [[royaume-spirituel|royaume spirituel]]. {{Soraka}}, être céleste incarné, soigne par la lumière des étoiles."
  },
  lieux: [
    { lex: 'mount-targon', desc: "La montagne sacrée, dont le sommet touche le royaume céleste." },
    { lex: 'rakkor', desc: "Tribus des pentes de Targon, berceau de Leona, Diana, Pantheon et Zoé." }
  ],
  factions: ['solaris', 'lunaris'],
  relations: [
    { region: 'demacia', deb: "Les Demaciens punis peuvent être condamnés à gravir Targon. Taric est devenu Manifestation ainsi. Kayle et Morgana sont nées sur la montagne.", adv: "{{Taric}}, condamné par {{Garen}} à la Couronne de Pierre, est devenu Manifestation du Protecteur. {{Kayle}} et {{Morgana}} sont nées pendant que leur mère devenait Manifestation de la Justice." },
    { region: 'shurima', deb: "Le Darkin Aatrox a tué la Manifestation de la Guerre près de Targon.", adv: "Les [[darkin|Darkin]], Transfigurés déchus, sont la cible de Pantheon ; {{Aatrox}} a tué la Manifestation de la Guerre. {{Taliyah}} voulait gravir Targon avant d'être trompée par Noxus." },
    { region: 'ionia', deb: "Soraka a été vue en Ionia, selon des légendes vastayas.", adv: "D'anciens mythes vastayas parlent d'une prophétesse qui guérissait par la lumière des étoiles ; Soraka vit aujourd'hui avec une tribu de [[vastayas|Vastayas]]." }
  ],
  flous: [
    "La fresque trouvée par Diana suggère que Solaris et Lunaris étaient autrefois alliés ; les sources utilisées ne racontent pas comment ils se sont séparés.",
    "Les sources ne donnent pas la liste des Manifestations ni la nature exacte du royaume céleste.",
    "Soraka est décrite comme une « entité céleste », pas comme une Manifestation."
  ],
  sources: [[`${U}/region/mount-targon/`, 'Univers : Targon']]
};

export const factions = {
  solaris: {
    nom: 'Les Solaris', region: 'mount-targon',
    qui: {
      deb: "Les Rakkorans qui vénèrent le soleil. Ils dominent Targon. Leona en est la Manifestation du Soleil.",
      adv: "Culte dominant des [[rakkor|Rakkorans]], avec ses grands prêtres et ses guerriers [[rahoraks|Ra'Horaks]]. Ils ont effacé la lune de leurs livres et pourchassent les Lunaris."
    },
    buts: {
      deb: "Honorer le soleil et garder le pouvoir sur Targon.",
      adv: "Préserver leur domination ; {{Leona}} veut aussi retrouver Diana pour l'aider."
    },
    membres: ['Leona'],
    membresAssocies: ['Pantheon'],
    notes: { Leona: 'Manifestation du Soleil', Pantheon: 'ancien Ra\'Horak' },
    pnj: [],
    relations: [
      { faction: 'lunaris', texte: "Ils les considèrent comme hérétiques et les ont attaqués." }
    ]
  },
  lunaris: {
    nom: 'Les Lunaris', region: 'mount-targon',
    qui: {
      deb: "Un culte caché qui vénère la lune, persécuté par les Solaris. Aphelios est leur arme.",
      adv: "Réfugiés dans des grottes et des temples oubliés, ils cultivent mystère et introspection. Leur foi a été révélée à {{Diana}} au sommet de Targon."
    },
    buts: {
      deb: "Survivre et se défendre.",
      adv: "Protéger les survivants de l'attaque solari ; {{Aphelios}} et [[alune|Alune]] sont leur arme."
    },
    membres: ['Aphelios'],
    membresAssocies: ['Diana'],
    notes: { Aphelios: "l'arme des Lunaris", Diana: 'Manifestation de la Lune' },
    pnj: ['alune'],
    relations: [
      { faction: 'solaris', texte: "Leurs persécuteurs ; Diana pense que les deux cultes ne sont pas ennemis." }
    ]
  }
};

export const lexique = {
  rakkor: { terme: 'Rakkor', variantes: ['Rakkorans', 'Tribu du Dernier Soleil'], cat: 'peuples', def: "Tribus guerrières des pentes du mont Targon." },
  solaris: { terme: 'Solaris', variantes: ['Solari'], cat: 'factions', def: "Culte rakkoran du soleil, dominant sur Targon." },
  lunaris: { terme: 'Lunaris', variantes: ['Lunari'], cat: 'factions', def: "Culte rakkoran de la lune, persécuté par les Solaris." },
  rahoraks: { terme: "Ra'Horaks", cat: 'factions', def: "Guerriers sacrés des Solaris." },
  alune: { terme: 'Alune', cat: 'pnj', def: "Sœur jumelle d'Aphelios, oracle lunari réfugiée dans le royaume spirituel." }
};

export const evenements = [
  { id: 'mort-guerre', apres: 'reveil-azir', epoque: 'recent', quand: 'Ces dernières années', titre: 'La mort de la Manifestation de la Guerre', regions: ['mount-targon'], champions: ['Pantheon', 'Aatrox'],
    deb: "Le Darkin Aatrox tue la Manifestation de la Guerre. Son hôte mortel, Atreus, survit et lui tranche le bras.",
    adv: "La Manifestation qui possédait Atreus chasse les [[darkin|Darkin]] ; près de Targon, {{Aatrox}} la transperce. {{Pantheon|Atreus}} se relève, défend des barbares contre le Darkin et lui tranche le bras. Il devient un Pantheon mortel." },
  { id: 'soleil-lune', apres: 'mort-guerre', epoque: 'recent', quand: 'Ces dernières années', titre: 'Le Soleil et la Lune', regions: ['mount-targon'], champions: ['Diana', 'Leona', 'Aphelios'],
    deb: "Au sommet de Targon, Diana devient l'hôte de la Lune et Leona celle du Soleil. Les deux amies s'affrontent. Les Lunaris, cachés, sont attaqués par les Solaris.",
    adv: "{{Diana}} et {{Leona}} deviennent Manifestations le même soir et se battent ; Diana tue des prêtres solaris. Une armée solari attaque les [[lunaris|Lunaris]] ; [[alune|Alune]] emporte leur temple dans le royaume spirituel et fait d'{{Aphelios}} leur arme. Les biographies ne disent pas si ces deux événements sont liés." },
  { id: 'targon-aujourdhui', epoque: 'present', quand: "Aujourd'hui", titre: 'Les Manifestations se multiplient', regions: ['mount-targon'], champions: ['Taric', 'Zoe', 'Leona', 'Diana', 'Pantheon'],
    deb: "Il y a plus de Manifestations dans le monde que jamais. Taric protège Valoran, Zoé voyage dans le temps, et Pantheon combat les dieux.",
    adv: "Selon la biographie de {{Zoe}}, jamais autant de Manifestations n'avaient parcouru le monde mortel. {{Taric}} est devenu le Bouclier de Valoran ; {{Pantheon}} s'oppose à toutes les puissances surnaturelles ; Leona cherche Diana." }
];
