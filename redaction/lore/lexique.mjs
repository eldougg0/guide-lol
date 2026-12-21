// Lexique du Lore (séparé du lexique du jeu). Définitions courtes, rédigées avec nos propres mots.
// cat : regions, lieux, factions, peuples, pnj (personnages non jouables), evenements, objets, magie.
// La page liée est déduite par le script de construction (région, faction, champion ou événement).

export const categories = {
  lieux: 'Lieux', regions: 'Régions', factions: 'Factions', peuples: 'Peuples et espèces',
  pnj: 'Personnages non jouables', evenements: 'Événements', objets: 'Objets et artefacts', magie: 'Magie et concepts'
};

export default {
  // Régions
  freljord: { terme: 'Freljord', cat: 'regions', def: "Terre glacée du nord de Valoran, peuplée de tribus guerrières." },
  noxus: { terme: 'Noxus', cat: 'regions', def: "Empire conquérant où chacun peut s'élever par la force." },
  demacia: { terme: 'Demacia', cat: 'regions', def: "Royaume de lois et d'honneur, fondé comme refuge contre la magie après les Guerres runiques." },
  ionia: { terme: 'Ionia', variantes: ['Terres premières'], cat: 'regions', def: "Archipel en quête d'équilibre entre monde matériel et spirituel, envahi par Noxus il y a une douzaine d'années." },
  piltover: { terme: 'Piltover', cat: 'regions', def: "Cité marchande du progrès, berceau de l'Hextech." },
  shurima: { terme: 'Shurima', cat: 'regions', def: "Ancien empire du désert, aujourd'hui en ruines, forgé par les Transfigurés." },
  bilgewater: { terme: 'Bilgewater', cat: 'regions', def: "Ville portuaire de pirates et de contrebandiers des Îles de la Flamme bleue." },
  'bandle-city': { terme: 'Bandle', cat: 'regions', def: "Foyer magique des yordles, hors du temps." },
  'mount-targon': { terme: 'Targon', variantes: ['Mont Targon'], cat: 'regions', def: "La plus haute montagne de Runeterra ; ceux qui atteignent son sommet en reviennent parfois transformés." },
  'shadow-isles': { terme: 'Îles obscures', cat: 'regions', def: "Anciennes Îles bénies, maudites par un cataclysme et noyées dans la Brume noire." },
  valoran: { terme: 'Valoran', cat: 'regions', def: "Le grand continent du nord de Runeterra, où se trouvent notamment Demacia, Noxus et Freljord." },

  // Lieux
  'bastion-immortel': { terme: 'Bastion immortel', cat: 'lieux', def: "Forteresse élevée par Mordekaiser, devenue le cœur de la capitale noxienne ; elle renferme des savoirs interdits." },
  'arene-ordalie': { terme: "Arène de l'Ordalie", cat: 'lieux', def: "Arènes de Noxus où l'on punit les criminels et règle les disputes nobles ; Draven en est la star." },
  basilich: { terme: 'Basilich', cat: 'lieux', def: "Ville portuaire conquise par Noxus, où Darius et Draven ont grandi orphelins." },
  hvardis: { terme: 'Hvardis', cat: 'lieux', def: "Cité frontalière où Sion tua le roi Jarvan Ier en mourant, puis qu'il rasa après sa sécession." },
  rokrund: { terme: 'Rokrund', cat: 'lieux', def: "Foyer ancestral de la famille Medarda, au bord de la mer." },
  belzhun: { terme: "Bel'zhun", cat: 'lieux', def: "Ville portuaire de Shurima sous domination noxienne, refuge de la famille de Samira." },
  urzeris: { terme: 'Urzeris', cat: 'lieux', def: "Cité côtière de Shurima conquise par Noxus, où vit Cassiopeia." },
  trevale: { terme: 'Trevale', cat: 'lieux', def: "Collines rocailleuses où se trouvait la ferme impériale où grandit Riven." },
  dalamor: { terme: 'Dalamor', variantes: ['Plaine de Dalamor'], cat: 'lieux', def: "Région de Noxus ; Darius y remporta une victoire décisive." },
  drugne: { terme: 'Drugne', cat: 'lieux', def: "Collines arides où se déroula la plus ancienne bataille connue de Kled." },
  placidium: { terme: 'Placidium', cat: 'lieux', def: "Lieu d'Ionia où Swain subit une cuisante défaite pendant l'invasion." },
  'citadelle-givre': { terme: 'Citadelle des Gardiens du givre', cat: 'lieux', def: "Forteresse cachée de Lissandra ; sous elle dorment les Veilleurs." },
  rakelstake: { terme: 'Rakelstake', cat: 'lieux', def: "Site sacré de Freljord où les tribus se rassemblaient pour écouter Ashe." },
  'atre-foyer': { terme: 'Âtre-Foyer', cat: 'lieux', def: "Village des Feux de l'Âtre près de la forge d'Ornn, réduit en caldeira par son combat contre Volibear." },
  lokfar: { terme: 'Lokfar', cat: 'lieux', def: "Péninsule hostile de Freljord, patrie d'Olaf, où mourir vieux est une malédiction." },
  'pic-hivernal': { terme: 'Pic hivernal', cat: 'lieux', def: "Montagne de Freljord où la Griffe hivernale attendait l'armée de Darius." },
  'monts-dos-de-wyrm': { terme: 'Monts Dos-de-Wyrm', cat: 'lieux', def: "Montagnes nées, selon la légende, du corps du serpent-magma tué par Volibear." },
  aamu: { terme: 'Aamu', cat: 'lieux', def: "Village retiré de la tribu vastaya des Bryni, où est née Aurora." },
  vorrijaard: { terme: 'Vorrijaard', cat: 'lieux', def: "Nom donné par les demi-dieux à la terre qu'ils façonnèrent et qui deviendrait Freljord." },

  // Factions
  avarosans: { terme: 'Avarosans', cat: 'factions', def: "La tribu d'Ashe, devenue la plus grande coalition de Freljord." },
  'griffe-hivernale': { terme: 'Griffe hivernale', cat: 'factions', def: "Horde de pillards menée par Sejuani, ennemie de la coalition d'Ashe." },
  'gardiens-du-givre': { terme: 'Gardiens du givre', variantes: ['Prêtres du givre'], cat: 'factions', def: "Ordre fondé par Lissandra, qui vénère les Trois Sœurs et garde les secrets de la glace." },
  'gardiens-des-esprits': { terme: 'Gardiens des esprits', cat: 'factions', def: "Chamans de Freljord liés dès leur naissance à un esprit de la nature." },
  'demi-dieux': { terme: 'Dieux anciens de Freljord', cat: 'factions', def: "La famille de demi-dieux qui façonna Freljord : Volibear, Ornn, Anivia…" },
  trifarix: { terme: 'Trifarix', cat: 'factions', def: "Conseil de trois chefs (vision, puissance, ruse) qui gouverne Noxus depuis Swain." },
  'legion-trifarian': { terme: 'Légion Trifarian', cat: 'factions', def: "Troupe d'élite noxienne fondée par Darius." },
  'rose-noire': { terme: 'Rose noire', cat: 'factions', def: "Société secrète menée par LeBlanc, qui manipule Noxus dans l'ombre depuis des siècles." },
  'maison-du-couteau': { terme: 'Maison Du Couteau', cat: 'factions', def: "Famille noble noxienne de maîtres assassins : Katarina, Cassiopeia, et Talon à leur service." },
  'maison-medarda': { terme: 'Maison Medarda', variantes: ['Medarda'], cat: 'factions', def: "Puissante famille noxienne d'origine marchande, dirigée par Ambessa." },
  'cercle-ecarlate': { terme: 'Cercle écarlate', cat: 'factions', def: "Secte récente dédiée à Vladimir et à la magie du sang." },
  'haut-commandement': { terme: 'Haut commandement', cat: 'factions', def: "La direction militaire de l'empire noxien." },
  ursides: { terme: 'Ursidés', cat: 'factions', def: "Les fidèles les plus bestiaux de Volibear, pour qui Ornn refusa de forger des armes." },
  'feux-de-latre': { terme: "Feux de l'Âtre", cat: 'factions', def: "Peuple d'artisans installé près de la forge d'Ornn, anéanti lors de son combat contre Volibear." },

  // Peuples et espèces
  sublimes: { terme: 'Sublimés', cat: 'peuples', def: "Freljordiens dotés d'un lien ancestral avec la magie, qui résistent au froid ; nés, selon Lissandra, d'un pacte avec les Veilleurs." },
  yordles: { terme: 'Yordles', cat: 'peuples', def: "Petit peuple magique originaire de Bandle." },
  trolls: { terme: 'Trolls', cat: 'peuples', def: "Créatures massives de Freljord, qui guérissent très vite et vivent en tribus dans les montagnes." },
  yetis: { terme: 'Yétis', cat: 'peuples', def: "Ancienne race noble des montagnes de Freljord, retombée dans la sauvagerie après un cataclysme de glace." },
  notais: { terme: 'Notaïs', cat: 'peuples', def: "Tribu nomade de Freljord qui transmet les légendes en chansons ; c'est le peuple de Nunu." },
  noxii: { terme: 'Noxiis', cat: 'peuples', def: "Tribus barbares qui vainquirent Mordekaiser et fondèrent Noxus dans sa cité." },
  darkin: { terme: 'Darkin', cat: 'peuples', def: "Nom méprisant donné aux Transfigurés déchus qui ravagèrent le monde ; beaucoup furent emprisonnés." },
  transfigures: { terme: 'Transfigurés', cat: 'peuples', def: "Dieux-guerriers de Shurima qui forgèrent son empire et combattirent le Néant." },
  druvask: { terme: 'Drüvask', cat: 'peuples', def: "Grand sanglier de Freljord ; Bristle, la monture de Sejuani, en est un." },

  // Personnages non jouables
  avarosa: { terme: 'Avarosa', cat: 'pnj', def: "L'une des Trois Sœurs, sacrifiée par Lissandra ; beaucoup voient Ashe comme sa réincarnation." },
  serylda: { terme: 'Serylda', cat: 'pnj', def: "L'une des Trois Sœurs, qui perdit la voix en voulant commander aux cieux." },
  grena: { terme: 'Grena', cat: 'pnj', def: "Mère d'Ashe et matriarche des Avarosans, tuée lors d'un raid." },
  kalkia: { terme: 'Kalkia', cat: 'pnj', def: "Mère de Sejuani, cheffe de la Griffe hivernale, morte lors du défi de sa fille." },
  hejian: { terme: 'Hejian', cat: 'pnj', def: "Grand-mère de Sejuani, cheffe de guerre exigeante de la Griffe hivernale." },
  layka: { terme: 'Layka', cat: 'pnj', def: "Mère de Nunu, chanteuse notaï ; son sort est inconnu." },
  willump: { terme: 'Willump', cat: 'pnj', def: "Le yéti ami de Nunu, dernier mage de son peuple." },
  bristle: { terme: 'Bristle', cat: 'pnj', def: "Le drüvask géant de Sejuani, libéré d'un navire noxien." },
  'soeur-phoque': { terme: 'Sœur Phoque', cat: 'pnj', def: "Divinité ancienne qui, déguisée en vieille femme, mit Udyr à l'épreuve et le bénit." },
  hestrelk: { terme: 'Hestrelk', variantes: ['Haestryr'], cat: 'pnj', def: "Demi-dieu oublié, frère d'Ornn, devenu l'élan-esprit qui accompagne Aurora." },
  darkwill: { terme: 'Boram Darkwill', variantes: ['Darkwill'], cat: 'pnj', def: "Ancien Grand général de Noxus, allié de la Rose noire, renversé par Swain." },
  'general-du-couteau': { terme: 'Général Du Couteau', cat: 'pnj', def: "Père de Katarina et Cassiopeia, maître de Talon ; il a disparu." },
  soreana: { terme: 'Soreana Du Couteau', variantes: ['Soreana'], cat: 'pnj', def: "Mère de Katarina et Cassiopeia, membre de la Rose noire." },
  menelik: { terme: 'Menelik Medarda', variantes: ['Menelik'], cat: 'pnj', def: "Grand-père d'Ambessa, patriarche mort sans héritier désigné." },
  kino: { terme: 'Kino Medarda', variantes: ['Kino'], cat: 'pnj', def: "Fils d'Ambessa et frère de Mel, assassiné ; son meurtrier n'est pas révélé." },
  cyrus: { terme: 'Cyrus', cat: 'pnj', def: "Officier noxien qui recruta Darius et Draven à Basilich." },
  indari: { terme: 'Indari', cat: 'pnj', def: "Ancienne capitaine de Samira, devenue sa partenaire qui lui trouve des contrats." },
  skaarl: { terme: 'Skaarl', cat: 'pnj', def: "La monture dracosaure de Kled, un peu froussarde." },
  'jarvan-ier': { terme: 'Jarvan Ier', cat: 'pnj', def: "Roi de Demacia tué par Sion à Hvardis." },

  // Événements
  'guerres-runiques': { terme: 'Guerres runiques', cat: 'evenements', def: "Conflits magiques dévastateurs qui ont marqué le monde et poussé à fonder Demacia." },
  'guerre-darkin': { terme: 'Guerre des Darkin', cat: 'evenements', def: "Époque où les Transfigurés déchus dominaient et ravageaient Valoran." },
  'invasion-ionia': { terme: "Invasion d'Ionia", cat: 'evenements', def: "Guerre lancée par Darkwill contre Ionia, achevée par le retrait de Noxus." },
  'coup-swain': { terme: "Coup d'État de Swain", cat: 'evenements', def: "La nuit où Swain renversa Darkwill et prit Noxus." },
  'bataille-placidium': { terme: 'Bataille du Placidium', cat: 'evenements', def: "Défaite de Swain en Ionia, où il fut gravement blessé." },
  'bataille-drugne': { terme: 'Bataille de Drugne', cat: 'evenements', def: "Combat où Kled sauva un régiment noxien en déroute." },

  // Objets et artefacts
  'arc-avarosa': { terme: "Arc d'Avarosa", cat: 'objets', def: "Arc de glace pure trouvé par Ashe dans la tombe supposée d'Avarosa." },
  boneshiver: { terme: 'Boneshiver', cat: 'objets', def: "Massue de glace pure offerte à Trundle par Lissandra." },
  vesper: { terme: 'Vesper', cat: 'objets', def: "Masse de Mordekaiser, forgée avec les âmes des sorciers qui l'avaient ressuscité." },
  'lame-runique': { terme: 'Lame runique de Riven', cat: 'objets', def: "Épée enchantée offerte par Darkwill à Riven, qu'elle a brisée." },
  'bouclier-braum': { terme: 'Bouclier de Braum', cat: 'objets', def: "Ancienne porte enchantée et indestructible, devenue le bouclier de Braum." },
  'pilori-hemolithe': { terme: 'Pilori de Briar', variantes: ['Hémolithe'], cat: 'objets', def: "Carcan verrouillé par une pierre de sang, l'hémolithe, qui retient la frénésie de Briar." },

  // Magie et concepts
  'glace-pure': { terme: 'Glace pure', cat: 'magie', def: "Glace magique qui ne fond jamais et amplifie les pouvoirs ; mortelle pour la plupart des gens." },
  'glace-noire': { terme: 'Glace noire', variantes: ['Glace obscure'], cat: 'magie', def: "Glace pure corrompue par les Veilleurs emprisonnés dessous." },
  veilleurs: { terme: 'Veilleurs', cat: 'magie', def: "Entités du Néant qui attendent la fin du monde ; certains sont emmurés sous Freljord." },
  neant: { terme: 'Néant', cat: 'magie', def: "Force de non-existence affamée, au service des Veilleurs." },
  'trois-soeurs': { terme: 'Trois Sœurs', variantes: ['les Trois'], cat: 'magie', def: "Avarosa, Serylda et Lissandra, qui unirent Freljord dans un passé lointain." },
  'lie-par-le-sang': { terme: 'Lié-par-le-sang', cat: 'magie', def: "Époux ou épouse d'un chef de guerre de Freljord, uni par un serment." },
  'demi-dieu': { terme: 'Demi-dieux', cat: 'magie', def: "Êtres divins anciens de Freljord, dont la puissance dépend en partie de leurs fidèles." },
  hemomancie: { terme: 'Hémomancie', variantes: ['magie du sang'], cat: 'magie', def: "Magie du sang héritée des Darkin, pratiquée par Vladimir et la Rose noire." },
  ochnun: { terme: 'Ochnun', cat: 'magie', def: "Langue des morts que Mordekaiser apprit dans l'au-delà." },
  'hall-ossements': { terme: 'Hall des Ossements', cat: 'magie', def: "Paradis des guerriers auquel croyait Sahn-Uzal, futur Mordekaiser." },
  'au-dela-mordekaiser': { terme: 'Royaume de Mordekaiser', variantes: ['Mitna Rachnun'], cat: 'magie', def: "L'au-delà que Mordekaiser a forgé avec les âmes de ses sujets." },
  'royaume-spirituel': { terme: 'Royaume spirituel', cat: 'magie', def: "Monde des esprits, parallèle au monde matériel et invisible pour la plupart." },
  noxtoraa: { terme: 'Noxtoraa', cat: 'magie', def: "Grands monuments noxiens élevés sur les terres conquises." },
  'runes-telluriques': { terme: 'Runes telluriques', cat: 'magie', def: "Fragments de magie brute qui auraient servi à façonner le monde." },
  manifestations: { terme: 'Manifestations', cat: 'magie', def: "Pouvoirs surhumains venus d'ailleurs, que reçoivent certains élus au sommet du Targon." },
  ascension: { terme: 'Ascension', cat: 'magie', def: "Rituel de Shurima qui élève un mortel au rang d'être quasi divin ; l'échec de celle du dernier empereur ruina la capitale." },
  hextech: { terme: 'Hextech', cat: 'magie', def: "Technologie de Piltover qui canalise la magie." }
};
