// Ionia : région, factions, termes du lexique et événements, rédigés avec nos propres mots
// à partir de la page Univers de la région et des biographies officielles des champions.
const U = 'https://universe.leagueoflegends.com/fr_FR';

export const region = {
  id: 'ionia', complete: true,
  histoire: {
    deb: "Ionia a longtemps vécu en paix, protégée par ses moines guerriers, ses milices et sa magie. Il y a une douzaine d'années, Noxus l'a envahie. Ionia a gagné la guerre, mais elle en est sortie divisée.",
    adv: "Pendant des siècles, les provinces des [[ionia|Terres premières]] ont prospéré, protégées par les moines guerriers, les milices et la terre elle-même. L'[[invasion-ionia|invasion noxienne]] a duré des années : héros de la [[resistance-ionienne|Résistance]] comme {{Irelia}}, sacrifices comme celui de [[wuju|Wuju]], ruptures comme le coup d'État de {{Zed}} dans l'[[ordre-kinkou|ordre Kinkou]]. La victoire a coûté cher, et la paix reste fragile."
  },
  culture: {
    deb: "Les Ioniens cherchent l'équilibre entre le monde des humains et le monde des esprits. Danse, peinture, poésie et arts martiaux y sont souvent liés à la magie.",
    adv: "La culture ionienne vise l'équilibre universel. Les arts y sont souvent magiques : danses de la soie d'Irelia, peinture de {{Hwei}}, écoles d'escrime comme celle de l'Ancien [[souma|Souma]]. Les festivals, comme celui de la [[fleur-spirituelle|Fleur spirituelle]], rythment la vie. Les [[vastayas|Vastayas]], êtres mi-humains mi-animaux, y vivent en tribus, souvent en conflit avec les colonies humaines."
  },
  gouvernement: {
    deb: "Ionia n'a pas de roi : c'est un ensemble de provinces alliées. Depuis la guerre, plusieurs groupes s'opposent sur l'avenir du pays.",
    adv: "Ionia est faite de provinces alliées, avec leurs conseils locaux (comme le Conseil de [[zhyun|Zhyun]]) et leurs milices. Aucune source utilisée ne décrit de pouvoir central. Depuis la guerre, des factions rivales s'affrontent : les [[moines-shojin|moines de Shojin]] et le Kinkou veulent revenir à l'isolement et au pacifisme, la [[fraternite-navori|Fraternité Navori]] et l'[[ordre-ombre|Ordre de l'ombre]] veulent militariser la magie pour se venger de Noxus."
  },
  croyances: {
    deb: "Les Ioniens vénèrent l'Esprit d'Ionia et de nombreux esprits, comme celui du dragon. Karma, une âme qui se réincarne, est leur grande guide spirituelle.",
    adv: "L'[[esprit-ionia|Esprit d'Ionia]], la terre elle-même, peut agir : il a emprisonné {{Syndra}}. {{Karma}} en est l'incarnation qui renaît à chaque génération. Les Ioniens honorent de nombreux esprits, dont celui du dragon que canalise {{LeeSin}}, et des arbres sacrés comme le saule fantôme de Navori ou le [[dieu-saule|Dieu-Saule]]."
  },
  magie: {
    deb: "En Ionia, la magie est partout, dans la terre, les forêts et les esprits. La frontière avec le monde des esprits y est très fine.",
    adv: "La frontière avec le [[royaume-spirituel|royaume spirituel]] y est plus perméable, surtout dans les montagnes et les forêts. Cette magie est imprévisible : elle nourrit les Vastayas, que les humains ont appris à contenir avec les [[quinlon|quinlons]] ; elle peut aussi engendrer des [[azakana|azakana]], démons nés de la négativité. Des armes ioniennes, comme celles de la forge de [[kashuri|Kashuri]], renferment de la magie."
  },
  lieux: [
    { lex: 'navori', desc: "Grande province, cœur de la Résistance pendant la guerre." },
    { lex: 'placidium', desc: "Lieu sacré de Navori où Irelia a brisé l'armée de Swain." },
    { lex: 'shon-xan', desc: "Hautes terres du nord, où sont nés Karma (Darha) et Ahri." },
    { lex: 'zhyun', desc: "Province du sud, terrain de chasse du « Démon doré », Jhin." },
    { lex: 'bahrl', desc: "Province centrale : village de Wuju et embouchure de l'Epool." },
    { lex: 'hirana', desc: "Monastère sacré que Lee Sin a sauvé en invoquant le dragon." },
    { lex: 'autel-eternel', desc: "Monastère de montagne, résidence de Karma." },
    { lex: 'koyehn', desc: "Île du nord-ouest, temple des arts de Hwei, incendié par Jhin." },
    { lex: 'fae-lor', desc: "Île où Syndra tua son maître et fut endormie ; sa tour s'y élève." },
    { lex: 'jardin-oubli', desc: "Jardin caché de l'Arbre des rêves, berceau de Lillia." }
  ],
  factions: ['ordre-kinkou', 'ordre-ombre', 'resistance-ionienne', 'autel-eternel', 'moines-shojin', 'wuju', 'vastayas-rebelles'],
  relations: [
    { region: 'noxus', deb: "Noxus a envahi Ionia il y a une douzaine d'années. Les blessures de la guerre sont encore vives.", adv: "L'invasion voulue par [[darkwill|Darkwill]] a laissé des cicatrices partout : Wuju brûlé, familles massacrées, enfants soldats comme {{Kayn}}. Des Noxiens sont restés : {{Riven}} vit en Ionia, et le père noxien de {{Sett}} combattait dans ses arènes. Beaucoup d'Ioniens veulent se venger." },
    { region: 'demacia', deb: "Des Ioniens vivent à Demacia, comme Xin Zhao et Sona.", adv: "{{XinZhao}}, captif devenu fidèle de la couronne demacienne, enseigne la philosophie ionienne au prince ; {{Sona}}, née en Ionia, a été adoptée par les Buvelle." },
    { region: 'freljord', deb: "Lee Sin s'est lié d'amitié avec Udyr, venu de Freljord. Ivern vient aussi du nord, il y a très longtemps.", adv: "{{LeeSin}} a ramené {{Udyr}} en Ionia, où ils ont défendu Hirana. Bien avant, {{Ivern}} avait quitté le [[vorrijaard|Vorrijaard]] pour piller la magie d'Ionia." },
    { region: 'shurima', deb: "Le Darkin Varus, venu de Shurima, était enterré en Ionia.", adv: "{{Varus}}, Transfiguré shurimien devenu Darkin, fut enterré au-dessus de [[pallas|Pallas]]. {{Yasuo}} a formé {{Taliyah}}, Shurimienne évadée des Noxiens." },
    { region: 'bandle-city', deb: "Kennen, un yordle, a quitté Bandle pour Ionia.", adv: "Les [[yordles]] sont respectés en Ionia pour leur origine spirituelle ; {{Kennen}} y sert le Kinkou depuis des siècles." },
    { region: 'piltover', deb: "Jhin a aussi tué à Piltover et à Zaun.", adv: "Les meurtres de {{Jhin}} s'étendent jusqu'à [[piltover|Piltover]] et Zaun, et les armes de Kashuri dépassent celles de Piltover selon la nouvelle « L'homme à la canne d'acier »." }
  ],
  flous: [
    "La page de la région dit que Noxus a attaqué « il y a douze ans » ; les biographies parlent d'une guerre qui a duré « de nombreuses années ». Les dates exactes ne sont pas données.",
    "Les sources utilisées ne décrivent pas de gouvernement central ionien : seulement des provinces, des conseils locaux et des ordres.",
    "Plusieurs biographies racontent les mêmes faits de points de vue différents (Yasuo et Yone, Yi et Wukong, Akali, Shen et Kennen) ; nous signalons les écarts sur les pages des champions."
  ],
  sources: [[`${U}/region/ionia/`, 'Univers : Ionia']]
};

export const factions = {
  'ordre-kinkou': {
    nom: "L'ordre Kinkou", region: 'ionia',
    qui: {
      deb: "Un ordre de guerriers qui protège l'équilibre entre le monde des humains et celui des esprits. Il est dirigé par Shen et Kennen.",
      adv: "Gardiens autoproclamés de l'équilibre d'Ionia, ils agissent dans les deux royaumes. Trois rôles le dirigent : l'Œil du crépuscule ({{Shen}}, après [[kusho|Kusho]]), le Poing des ombres (longtemps [[mayym|Mayym]], puis {{Akali}}) et le Cœur de la tempête ({{Kennen}}). Ses principes : l'Observation des étoiles, la Poursuite du soleil et la Taille de l'arbre."
    },
    buts: {
      deb: "Garder l'équilibre d'Ionia, sans prendre parti, même pendant la guerre.",
      adv: "Arbitrer entre monde matériel et spirituel et éliminer le déséquilibre, avec une neutralité qui a révolté Zed puis Akali. Décimé par le coup d'État de Zed, l'ordre se reconstruit et forme de nouveaux acolytes."
    },
    membres: ['Shen', 'Kennen', 'Yunara'],
    membresAssocies: ['Akali'],
    notes: { Shen: 'Œil du crépuscule', Kennen: 'Cœur de la tempête', Yunara: 'ancienne Poing des ombres', Akali: "a quitté l'ordre" },
    pnj: ['kusho', 'mayym'],
    relations: [
      { faction: 'ordre-ombre', texte: "Né d'une scission sanglante ; une trêve précaire les lie depuis la guerre." },
      { faction: 'moines-shojin', texte: "Comme eux, le Kinkou veut renouer avec les valeurs traditionnelles, selon la page de la région." }
    ]
  },
  'ordre-ombre': {
    nom: "L'Ordre de l'ombre", region: 'ionia',
    qui: {
      deb: "L'ordre fondé par Zed après avoir pris le temple Kinkou. Ses membres utilisent la magie des ombres.",
      adv: "Fondé par {{Zed}} sur les ruines du Kinkou, avec la magie d'une boîte interdite. Ses acolytes portent des tatouages d'ombre et combattent avec leurs reflets. {{Kayn}}, recueilli enfant, en est l'élève le plus redoutable."
    },
    buts: {
      deb: "Rendre Ionia forte et se venger de Noxus, par tous les moyens.",
      adv: "Militariser la magie ionienne pour bâtir une nation puissante et punir Noxus, sans pitié pour ceux qui ne défendent pas Ionia, Vastayas compris."
    },
    membres: ['Zed', 'Kayn'],
    membresAssocies: [],
    notes: { Zed: 'maître', Kayn: 'élève, porteur de Rhaast' },
    pnj: [],
    relations: [
      { faction: 'ordre-kinkou', texte: "L'ordre dont il est issu, par la violence." },
      { faction: 'vastayas-rebelles', texte: "Xayah voit l'Ordre de l'ombre parmi les Ioniens les plus dangereux pour les Vastayas." }
    ]
  },
  'resistance-ionienne': {
    nom: 'La Résistance ionienne', region: 'ionia',
    qui: {
      deb: "Les Ioniens qui se sont battus contre l'invasion noxienne. Irelia en est devenue la cheffe.",
      adv: "Née des dissidents de [[navori|Navori]], alliée aux milices qui protégeaient monastères et jardins sacrés. Après le [[placidium|Placidium]], {{Irelia}} en prit la tête malgré elle et la mena jusqu'à la [[baie-dalu|baie de Dalu]]."
    },
    buts: {
      deb: "Libérer Ionia. C'est chose faite, mais la paix est fragile.",
      adv: "Libérer Ionia de Noxus. Après la victoire, beaucoup attendent d'Irelia qu'elle guide le pays, alors que des groupes comme la [[fraternite-navori|Fraternité Navori]] veulent aller plus loin."
    },
    membres: ['Irelia'],
    membresAssocies: [],
    notes: { Irelia: 'cheffe malgré elle' },
    pnj: ['duqal'],
    relations: [
      { faction: 'wuju', texte: "Yi et ses condisciples ont combattu à Navori pendant la guerre." }
    ]
  },
  'autel-eternel': {
    nom: "Les moines de l'Autel éternel", region: 'ionia',
    qui: {
      deb: "Les moines qui entourent Karma dans son monastère de montagne.",
      adv: "Ils cherchent chaque nouvelle incarnation de {{Karma}} et l'aident à communier avec ses vies passées. Ils ont désapprouvé son attaque contre un navire noxien."
    },
    buts: {
      deb: "Guider Ionia vers la paix et l'harmonie.",
      adv: "Préserver l'harmonie spirituelle d'Ionia ; Karma prône aujourd'hui la paix quand c'est possible, l'action quand c'est nécessaire."
    },
    membres: ['Karma'],
    membresAssocies: [],
    pnj: [],
    relations: []
  },
  'moines-shojin': {
    nom: 'Les moines de Shojin', region: 'ionia',
    qui: {
      deb: "Des moines guerriers qui étudient l'esprit du dragon. Lee Sin a été leur élève.",
      adv: "Moines guerriers du monastère de Shojin, liés au monastère sacré d'[[hirana|Hirana]]. Ils ont banni {{LeeSin}} pour son orgueil, puis lui ont pardonné après la bataille d'Hirana."
    },
    buts: {
      deb: "Préserver la sagesse ancienne d'Ionia et vivre en paix.",
      adv: "Selon la page de la région, ils veulent renouer après la guerre avec l'isolement et le pacifisme traditionnels."
    },
    membres: ['LeeSin'],
    membresAssocies: [],
    pnj: [],
    relations: [
      { faction: 'ordre-kinkou', texte: "Même volonté de revenir aux valeurs traditionnelles." }
    ]
  },
  wuju: {
    nom: 'Le Wuju', region: 'ionia',
    qui: {
      deb: "Un art de l'épée secret, né dans un village caché. Maître Yi en est le dernier maître, et Wukong son élève.",
      adv: "Art martial fondé par des épéistes qui le jugeaient trop sacré pour verser le sang, pratiqué en secret dans un village de [[bahrl|Bahrl]]. Noxus l'a presque effacé en brûlant le village. {{MasterYi}} le transmet aujourd'hui à {{MonkeyKing|Wukong}}."
    },
    buts: {
      deb: "Faire survivre le Wuju et combattre l'injustice.",
      adv: "Préserver l'héritage du Wuju et défendre ceux que l'après-guerre laisse sans protection."
    },
    membres: ['MasterYi', 'MonkeyKing'],
    membresAssocies: [],
    notes: { MasterYi: 'dernier maître', MonkeyKing: 'disciple' },
    pnj: [],
    relations: [
      { faction: 'resistance-ionienne', texte: "Yi a combattu à Navori avec ses condisciples." }
    ]
  },
  'vastayas-rebelles': {
    nom: 'La rébellion vastaya', region: 'ionia',
    qui: {
      deb: "Des Vastayas qui se battent pour reprendre les terres que les humains leur ont prises. Xayah et Rakan en sont les héros.",
      adv: "Groupes de [[vastayas|Vastayas]] révoltés à travers Ionia après des générations de traités brisés et de magie confisquée par les [[quinlon|quinlons]]. {{Xayah}} et {{Rakan}}, de la tribu [[lhotla|Lhotla]], en sont les figures les plus célèbres."
    },
    buts: {
      deb: "Rendre aux Vastayas leurs terres et leur magie.",
      adv: "Reprendre les Terres premières pour toutes les tribus et libérer la magie naturelle, en frappant bastions et quinlons."
    },
    membres: ['Xayah', 'Rakan'],
    membresAssocies: [],
    pnj: [],
    relations: [
      { faction: 'ordre-ombre', texte: "Zed s'est montré impitoyable envers les Vastayas d'allégeance incertaine." }
    ]
  }
};

export const lexique = {
  // Lieux
  navori: { terme: 'Navori', cat: 'lieux', def: "Grande province d'Ionia, où se trouve le Placidium ; centre de la Résistance." },
  'shon-xan': { terme: 'Shon-Xan', cat: 'lieux', def: "Hautes terres du nord d'Ionia, région de naissance de Karma et d'Ahri." },
  zhyun: { terme: 'Zhyun', cat: 'lieux', def: "Province montagneuse du sud d'Ionia, ravagée par les meurtres de Jhin." },
  bahrl: { terme: 'Bahrl', cat: 'lieux', def: "Province centrale d'Ionia, où se trouvaient le village de Wuju et l'embouchure de l'Epool." },
  epool: { terme: 'Epool', cat: 'lieux', def: "Fleuve de Bahrl où Noxus massacra des défenseurs ioniens ; Zed y trouva Kayn." },
  hirana: { terme: 'Hirana', cat: 'lieux', def: "Monastère sacré d'Ionia, défendu par Lee Sin et Udyr pendant l'invasion." },
  'autel-eternel': { terme: 'Autel éternel', cat: 'lieux', def: "Monastère taillé dans la montagne où réside Karma." },
  koyehn: { terme: 'Koyehn', cat: 'lieux', def: "Île du nord-ouest d'Ionia et son temple des arts, héritage de Hwei, incendié par Jhin." },
  'fae-lor': { terme: "Fae'lor", cat: 'lieux', def: "Île où Syndra fut confiée au prêtre Konigen, puis endormie par l'Esprit d'Ionia." },
  'jardin-oubli': { terme: "Jardin de l'oubli", cat: 'lieux', def: "Jardin caché où pousse l'Arbre des rêves, né d'une graine du Dieu-Saule." },
  omikayalan: { terme: 'Omikayalan', variantes: ['Cœur du Monde'], cat: 'lieux', def: "Ancien bosquet sacré d'Ionia, où se dressait le Dieu-Saule." },
  qaelin: { terme: 'Qaelin', cat: 'lieux', def: "Île orientale d'Ionia, terre ancestrale de la tribu Lhotla." },
  vlonqo: { terme: 'Vlonqo', cat: 'lieux', def: "Village de montagne où Xayah et Rakan se sont rencontrés pendant le festival des moissons." },
  tuula: { terme: 'Tuula', cat: 'lieux', def: "Prison monastique où Jhin fut enfermé pendant des années." },
  kashuri: { terme: 'Kashuri', cat: 'lieux', def: "Forge ionienne réputée pour ses armes magiques, dont celles de Jhin." },
  'col-jyom': { terme: 'Col de Jyom', cat: 'lieux', def: "Col de montagne où Jhin fut capturé pendant le festival de la Fleur spirituelle." },
  'baie-dalu': { terme: 'Baie de Dalu', cat: 'lieux', def: "Lieu de la victoire finale d'Irelia sur l'amiral Duqal." },
  pallas: { terme: 'Pallas', cat: 'lieux', def: "Village d'Ionia au-dessus duquel l'arc de Varus fut enterré." },
  koeshin: { terme: 'Koeshin', cat: 'lieux', def: "Ruines où furent retrouvés les fragments du journal de Yunara." },
  icathia: { terme: 'Icathia', cat: 'lieux', def: "Cité qui se révolta contre Shurima et appela le Néant ; Varus combattit dans cette guerre." },
  // Factions
  'ordre-kinkou': { terme: 'Ordre Kinkou', variantes: ['Kinkou'], cat: 'factions', def: "Ordre ionien qui garde l'équilibre entre monde matériel et royaume spirituel." },
  'ordre-ombre': { terme: "Ordre de l'ombre", cat: 'factions', def: "Ordre fondé par Zed, qui veut militariser la magie ionienne contre Noxus." },
  'ordre-yanlei': { terme: 'Ordre Yánléi', cat: 'factions', def: "Groupe lié à Zed, attaqué par Jhin ; la biographie ne précise pas son lien avec l'Ordre de l'ombre." },
  'resistance-ionienne': { terme: 'Résistance ionienne', cat: 'factions', def: "Mouvement qui combattit l'invasion noxienne, mené par Irelia." },
  'fraternite-navori': { terme: 'Fraternité Navori', variantes: ['Fraternité'], cat: 'factions', def: "Faction radicale qui veut une Ionia unie et militarisée pour se venger de Noxus." },
  'moines-shojin': { terme: 'Moines de Shojin', variantes: ['Shojin'], cat: 'factions', def: "Moines guerriers ioniens qui ont formé, banni puis pardonné Lee Sin." },
  wuju: { terme: 'Wuju', cat: 'factions', def: "Art de l'épée secret d'un village de Bahrl, détruit par Noxus ; Maître Yi en est le dernier maître." },
  'vastayas-rebelles': { terme: 'Rébellion vastaya', cat: 'factions', def: "Vastayas révoltés pour reprendre leurs terres aux humains, dont Xayah et Rakan." },
  // Peuples
  vastayas: { terme: 'Vastayas', variantes: ['Vastaya'], cat: 'peuples', def: "Êtres chimériques mi-humains mi-animaux, liés à la magie d'Ionia et organisés en tribus." },
  lhotla: { terme: 'Lhotla', variantes: ['Lhotlas'], cat: 'peuples', def: "Tribu vastaya de Qaelin, chassée de ses terres, celle de Xayah et Rakan." },
  shimon: { terme: 'Shimon', cat: 'peuples', def: "Tribu vastaya sage et prudente, qui exila le jeune Kong (Wukong)." },
  vesani: { terme: 'Vesani', cat: 'peuples', def: "Tribu vastaya inventive presque disparue, ancêtres d'Ahri." },
  // Personnages
  kusho: { terme: 'Kusho', cat: 'pnj', def: "Grand Maître du Kinkou, père de Shen, tué par Zed." },
  mayym: { terme: 'Mayym', cat: 'pnj', def: "Poing des ombres du Kinkou, mère d'Akali." },
  duqal: { terme: 'Duqal', cat: 'pnj', def: "Amiral noxien qui fit tuer la famille d'Irelia ; elle le vainquit à la baie de Dalu." },
  souma: { terme: 'Ancien Souma', variantes: ['Souma'], cat: 'pnj', def: "Maître de la technique du vent, tué pendant la guerre ; on en accusa Yasuo." },
  rhaast: { terme: 'Rhaast', cat: 'pnj', def: "Darkin enfermé dans une faux vivante, que porte Kayn." },
  // Magie et concepts
  'esprit-ionia': { terme: "Esprit d'Ionia", cat: 'magie', def: "La force sacrée de la terre ionienne, que Karma incarne et qui peut agir d'elle-même." },
  'dieu-saule': { terme: 'Dieu-Saule', cat: 'magie', def: "Arbre colossal et sacré d'Omikayalan, abattu par Ivern, qui devint ce qu'il en reste." },
  azakana: { terme: 'Azakana', cat: 'magie', def: "Démon ionien qui se nourrit de la négativité de son hôte ; connaître son nom le change en masque inerte." },
  quinlon: { terme: 'Quinlon', variantes: ['quinlons'], cat: 'magie', def: "Cercle de rochers flottants qui contient la magie naturelle d'Ionia, utilisé par les humains." },
  'mu-takl': { terme: "Mu'takl", cat: 'magie', def: "Chez les Vastayas, paria qui collabore volontairement avec les humains." },
  'aion-erna': { terme: "Aion Er'na", cat: 'objets', def: "Relique-arme de Yunara ; le sens exact du nom reste obscur." },
  // Événements
  'fleur-spirituelle': { terme: 'Festival de la Fleur spirituelle', variantes: ['Fleur spirituelle'], cat: 'evenements', def: "Festival ionien aux rituels de guérison ; Jhin y fut capturé, Yasuo y retrouva Yone." }
};

export const evenements = [
  { id: 'chute-dieu-saule', epoque: 'origines', quand: 'À la fin du Vorrijaard antique', titre: 'La chute du Dieu-Saule', regions: ['ionia', 'freljord'], champions: ['Ivern', 'Lillia'],
    deb: "Un guerrier venu du nord, Ivern, abat l'arbre sacré d'Ionia. La magie le transforme en homme-arbre bienveillant.",
    adv: "{{Ivern}} « le Cruel », ennemi des [[trois-soeurs|Trois Sœurs]], traverse la mer et abat le [[dieu-saule|Dieu-Saule]] d'[[omikayalan|Omikayalan]]. Il devient ce qu'il en reste. Une graine tombée donnera l'Arbre des rêves de {{Lillia}}." },
  { id: 'emprisonnement-varus', apres: 'guerre-darkin', epoque: 'empires', quand: 'À la fin de la guerre des Darkin', titre: "L'arc de Varus enterré en Ionia", regions: ['ionia', 'shurima'], champions: ['Varus'],
    deb: "Le Darkin Varus est enfermé dans son arc. Une reine l'apporte en Ionia et le fait enterrer dans un temple.",
    adv: "Des mages et des chasseurs vastayas emprisonnent {{Varus}} dans son arc ; la reine à l'armure dorée qui s'en sert le fait enterrer au-dessus de [[pallas|Pallas]], où des prêtresses le gardent." },
  { id: 'capture-jhin', apres: 'reveil-sion', epoque: 'recent', quand: "Avant l'invasion noxienne", titre: 'La capture du Démon doré', regions: ['ionia'], champions: ['Jhin', 'Shen', 'Zed'],
    deb: "Le chef du Kinkou, son fils Shen et Zed capturent le « Démon doré » : c'est un homme, Jhin. Il est emprisonné au lieu d'être tué.",
    adv: "Après quatre ans d'enquête, [[kusho|Kusho]], {{Shen}} et {{Zed}} piègent {{Jhin}} au [[col-jyom|col de Jyom]]. Kusho refuse qu'on le tue et le fait enfermer à [[tuula|Tuula]], décision que Zed ne pardonnera pas." },
  { id: 'guerre-ionia', apres: 'invasion-ionia', epoque: 'recent', quand: "Pendant l'invasion", titre: "Les héros de la guerre d'Ionia", regions: ['ionia', 'noxus'], champions: ['Irelia', 'Karma', 'LeeSin', 'MasterYi', 'Swain'],
    deb: "Irelia bat le général Swain au Placidium et prend la tête de la Résistance. Karma détruit un navire noxien, Lee Sin sauve un monastère, et les Noxiens brûlent le village de Maître Yi.",
    adv: "Au [[placidium|Placidium]], {{Irelia}} blesse {{Swain}} : c'est le tournant. {{Karma}} anéantit un navire noxien, {{LeeSin}} et {{Udyr}} défendent [[hirana|Hirana]], et Noxus détruit [[wuju|Wuju]] pour punir {{MasterYi}}. Trois ans plus tard, Irelia triomphe à la [[baie-dalu|baie de Dalu]]." },
  { id: 'coup-zed', apres: 'guerre-ionia', epoque: 'recent', quand: "Pendant l'invasion", titre: "Le coup d'État de Zed", regions: ['ionia'], champions: ['Zed', 'Shen', 'Akali', 'Kennen'],
    deb: "Zed revient au temple Kinkou, tue son maître et fonde l'Ordre de l'ombre. Shen, Kennen et Akali fuient dans les montagnes.",
    adv: "Armé de la magie d'une boîte interdite, {{Zed}} tue [[kusho|Kusho]] et massacre le Kinkou. {{Shen}} devient Œil du crépuscule ; {{Kennen}} guide l'ordre, et {{Akali}} fuit avec sa mère." },
  { id: 'massacre-epool', apres: 'coup-zed', epoque: 'recent', quand: 'Après la bataille du Placidium', titre: "Le massacre de l'Epool", regions: ['ionia', 'noxus'], champions: ['Kayn', 'Zed'],
    deb: "Noxus envoie des enfants soldats combattre en Ionia. Zed trouve l'un d'eux, Kayn, seul survivant, et l'emmène.",
    adv: "À l'embouchure de l'[[epool|Epool]], des défenseurs ioniens sont massacrés. {{Zed}} y trouve {{Kayn}}, enfant soldat noxien, et l'accueille dans l'[[ordre-ombre|Ordre de l'ombre]]." },
  { id: 'mort-souma', apres: 'massacre-epool', epoque: 'recent', quand: 'Pendant la guerre', titre: "La mort de l'Ancien Souma", regions: ['ionia', 'noxus'], champions: ['Yasuo', 'Yone', 'Riven'],
    deb: "Le maître de Yasuo est tué. Yasuo est accusé, s'enfuit et tue son frère Yone. On apprendra plus tard que c'était un accident causé par Riven.",
    adv: "[[souma|Souma]] meurt pendant que {{Yasuo}} a quitté son poste. Fugitif, Yasuo tue {{Yone}} en duel. Des années plus tard, un tribunal établit que la mort de Souma était un accident causé par {{Riven}}." },
  { id: 'ionia-divisee', epoque: 'present', quand: "Aujourd'hui", titre: 'Une paix fragile', regions: ['ionia'], champions: ['Irelia', 'Akali', 'Kayn', 'Jhin', 'Syndra', 'Xayah'],
    deb: "La guerre est finie, mais Ionia est divisée. Jhin a été libéré, Akali a quitté le Kinkou, Kayn est revenu avec une arme darkin et les Vastayas se révoltent.",
    adv: "Les factions s'opposent sur l'avenir : tradition (Kinkou, Shojin) ou militarisation ([[fraternite-navori|Fraternité Navori]], Ordre de l'ombre). {{Jhin}} a été libéré, {{Akali}} agit seule, {{Kayn}} revient avec [[rhaast|Rhaast]], {{Syndra}} s'est éveillée et la rébellion de {{Xayah}} gagne des partisans." }
];
