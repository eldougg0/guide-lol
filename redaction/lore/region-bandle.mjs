// Bandle : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'bandle-city', complete: true,
  histoire: {
    deb: "Bandle est le pays des yordles. Personne n'est d'accord sur l'endroit où il se trouve : on dit qu'on y arrive par des chemins invisibles, en dehors du monde ordinaire. Bandle n'a presque pas d'histoire écrite, car le temps n'y passe pas comme ailleurs.",
    adv: "La page Univers de [[bandle-city|Bandle]] ne donne ni carte ni chronologie : elle décrit un foyer des [[yordles]] situé au-delà du monde matériel, que des mortels disent avoir atteint par des sentiers invisibles. La seule certitude qu'elle énonce est que Bandle et ses habitants vivent hors du temps. L'histoire de la région se lit donc surtout à travers les yordles qui en sortent : {{Veigar}}, captif de {{Mordekaiser}} il y a plus d'un millénaire, ou les yordles installés à Piltover autour d'{{Heimerdinger}}."
  },
  culture: {
    deb: "Les yordles sont curieux, joueurs et adorent le monde des mortels. Beaucoup le visitent en cachette. Certains s'y installent, d'autres reviennent avec des idées nouvelles, comme les canons ou les scouts.",
    adv: "Les biographies montrent des yordles fascinés par les mortels et prompts à les imiter : {{Tristana}} copie la discipline militaire et les canons de Bilgewater, {{Teemo}} distribue badges et règles aux [[eclaireurs-bandle|éclaireurs de Bandle]], dont les festivals et les biscuits courent tout Runeterra. Les tensions existent aussi : {{Rumble}} refuse une académie qu'il juge « vendue » aux humains."
  },
  gouvernement: {
    deb: "Les sources officielles ne décrivent aucun roi ni aucun gouvernement à Bandle. Les yordles s'organisent en petits groupes, comme les éclaireurs de Teemo ou les canonniers de Tristana.",
    adv: "Aucune source utilisée ne mentionne de pouvoir central. Les groupes connus sont des associations nées d'initiatives personnelles : les [[eclaireurs-bandle|éclaireurs]], dont Teemo ne sait plus qui les a fondés, les [[canonniers-bandle|Canonniers]] de Tristana, ou les Forces expéditionnaires de Bandle dans lesquelles {{Corki}} a servi."
  },
  croyances: {
    deb: "Pour les mortels, Bandle est un lieu de légende : tout y serait plus beau, plus coloré et plus délicieux. Mais chacun raconte une histoire différente.",
    adv: "Les récits rapportés par la page de la région parlent de couleurs éclatantes, de récoltes abondantes et de saveurs inoubliables, tout en précisant qu'aucun conteur n'est d'accord avec les autres. Chez les yordles eux-mêmes, la [[clairiere|Clairière]] de {{Lulu}} passe pour une source de magie peut-être plus ancienne que Bandle."
  },
  magie: {
    deb: "Les yordles sont des êtres magiques. Ils voyagent par des portails cachés, et certains, comme Lulu ou Veigar, sont de puissants sorciers.",
    adv: "Les yordles passent d'un monde à l'autre par des portails autour desquels poussent les [[bois-bandle|bois de Bandle]], qui en tirent leur magie. Le [[grimoire-seuils|Grimoire des Seuils]] de [[norra|Norra]] ouvre un passage vers chaque lieu dessiné dans ses pages. Leur nature magique attire les convoitises : {{Mordekaiser}} garda {{Veigar}} justement parce qu'il était un yordle."
  },
  lieux: [
    { lex: 'bandle-city', desc: "Le foyer des yordles, hors du temps, dont personne ne s'accorde sur l'emplacement." },
    { lex: 'bois-bandle', desc: "Bois qui poussent autour des portails yordles ; Tristana en a vu un détruit." },
    { lex: 'clairiere', desc: "Lieu caché du royaume spirituel où Lulu a gagné ses pouvoirs." }
  ],
  factions: ['eclaireurs-bandle', 'canonniers-bandle'],
  relations: [
    { region: 'piltover', deb: "Beaucoup de yordles vivent à Piltover, autour d'Heimerdinger. Ils y ont inventé la machine volante de Corki.", adv: "{{Heimerdinger}} enseigne à Piltover ; des yordles de la ville ont conçu l'appareil de {{Corki}}. {{Rumble}}, lui, rejette cette académie qu'il juge trop proche des humains." },
    { region: 'noxus', deb: "Mordekaiser a gardé Veigar prisonnier pendant très longtemps. Teemo et Tristana se méfient des soldats noxiens.", adv: "Le Revenant de fer retint {{Veigar}} et fit de sa magie un outil de conquête. {{Teemo}} a libéré des basilics d'un camp de guerre noxien, et dans « Le Bidule qui murmure », {{Tristana}} prévient que les Noxiens reviennent toujours." },
    { region: 'bilgewater', deb: "Tristana a acheté son canon en s'inspirant de ceux de Bilgewater.", adv: "Boomer, le canon de {{Tristana}}, s'inspire de l'artillerie de Bilgewater ; le yordle {{Fizz}}, sans région fixe, vit lui aussi dans ces eaux." }
  ],
  flous: [
    "L'emplacement de Bandle n'est donné nulle part : la page de la région dit seulement que les avis divergent.",
    "La page de la région présente presque tout ce qu'on dit de Bandle comme des rumeurs de voyageurs, « peut-être vraies, peut-être non ».",
    "Le temps passe autrement à Bandle : la page dit que les mortels qui en reviennent semblent avoir terriblement vieilli, et Lulu ignore combien de temps elle est restée dans la Clairière."
  ],
  sources: [[`${U}/region/bandle-city/`, 'Univers : Bandle']]
};

export const factions = {
  'eclaireurs-bandle': {
    nom: 'Les éclaireurs de Bandle', region: 'bandle-city',
    qui: {
      deb: "Un groupe de jeunes yordles aventuriers, un peu comme des scouts. Teemo en est le plus célèbre.",
      adv: "Association de yordles qui explorent le monde, aident les inconnus et gagnent des badges. {{Teemo}} forme les cadets ; {{Corki}} dit son affection pour eux. Personne ne se souvient de qui les a fondés."
    },
    buts: {
      deb: "Explorer, rendre service et ne pas avoir peur de l'inconnu.",
      adv: "Suivre un serment et des règles, réécrites par Teemo après la perte du manuel ; organiser festivals et ventes de biscuits."
    },
    membres: ['Teemo'],
    membresAssocies: [],
    notes: { Teemo: 'éclaireur modèle' },
    pnj: [],
    relations: [
      { faction: 'canonniers-bandle', texte: "Deux groupes de yordles qui sillonnent le monde, l'un pour l'aventure, l'autre pour la défense." }
    ]
  },
  'canonniers-bandle': {
    nom: 'Les Canonniers de Bandle', region: 'bandle-city',
    qui: {
      deb: "Des yordles qui imitent Tristana et protègent les portails avec des canons.",
      adv: "Fondés par {{Tristana}} face aux yordles qui l'imitaient ; {{Rumble}} leur fabrique des armes."
    },
    buts: {
      deb: "Défendre les bois de Bandle et les yordles.",
      adv: "Protéger les [[bois-bandle|bois de Bandle]] et leurs portails contre les maraudeurs du monde matériel."
    },
    membres: ['Tristana'],
    membresAssocies: ['Rumble'],
    notes: { Tristana: 'fondatrice', Rumble: 'armurier' },
    pnj: [],
    relations: [
      { faction: 'eclaireurs-bandle', texte: "Ils partagent le goût des yordles pour le monde extérieur." }
    ]
  }
};

export const lexique = {
  pix: { terme: 'Pix', cat: 'pnj', def: "Esprit féérique qui accompagne Lulu et l'a guidée vers la Clairière." },
  clairiere: { terme: 'la Clairière', cat: 'lieux', def: "Lieu caché du royaume spirituel, source de magie primordiale, où Lulu a gagné ses pouvoirs." },
  'eclaireurs-bandle': { terme: 'Éclaireurs de Bandle', variantes: ['éclaireurs'], cat: 'factions', def: "Association de yordles explorateurs, dont Teemo est le modèle." },
  'bois-bandle': { terme: 'Bois de Bandle', cat: 'lieux', def: "Bois qui poussent autour des portails yordles et en tirent leur magie." },
  'canonniers-bandle': { terme: 'Canonniers de Bandle', variantes: ['Canonniers'], cat: 'factions', def: "Groupe de défense fondé par Tristana." },
  norra: { terme: 'Norra', cat: 'pnj', def: "Enchanteresse yordle, maîtresse de Yuumi, disparue derrière un portail détruit." },
  'grimoire-seuils': { terme: 'Grimoire des Seuils', cat: 'objets', def: "Livre de Norra qui mène instantanément à tout lieu dessiné dans ses pages ; Yuumi le garde." }
};

export const evenements = [
  { id: 'bandle-aujourdhui', epoque: 'present', quand: "Aujourd'hui", titre: "Les yordles sortent de Bandle", regions: ['bandle-city'], champions: ['Tristana', 'Teemo', 'Yuumi', 'Lulu'],
    deb: "Tristana forme ses Canonniers, Teemo guide les jeunes éclaireurs, Yuumi cherche Norra avec son livre magique et Lulu cherche le chemin de la Clairière.",
    adv: "{{Tristana}} défend les portails avec les [[canonniers-bandle|Canonniers]], {{Teemo}} enquête sur l'origine des [[eclaireurs-bandle|éclaireurs]], {{Yuumi}} saute de page en page à la recherche de [[norra|Norra]] et {{Lulu}} tente de retrouver la [[clairiere|Clairière]]." }
];
