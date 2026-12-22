# LoL Anything

Page locale (HTML + CSS + JS, sans framework ni build) : tous les champions, tous les rôles, dans le style du guide Trundle de référence.

## Lancer la page

**En un clic :** double-clique sur `lancer.bat` (la page d'accueil : Guides techniques ou Lore) ou sur `Lore.bat` (directement le Lore de Runeterra).
Le lanceur récupère la dernière version (`git pull`, si possible), démarre le petit serveur local
dans une fenêtre réduite (ferme-la pour l'arrêter) et ouvre la page dans ton navigateur.
Astuce : clic droit sur `Lore.bat` → « Envoyer vers » → « Bureau (créer un raccourci) » pour l'avoir sur le bureau.

À la main, si tu préfères : Python n'est pas installé sur ce PC, mais Node l'est. Donc, dans ce dossier :

```powershell
node serve.mjs
```

Puis ouvre **http://127.0.0.1:8000** dans ton navigateur.
Un double-clic sur `index.html` ne suffit pas : le navigateur bloque la lecture des fichiers JSON sans serveur.
Si tu installes Python un jour, `python -m http.server 8000` marche aussi.

## Sur iPhone

**Partout (même en 4G) :** ouvre **https://eldougg0.github.io/guide-lol/** dans Safari.
Ce site en ligne se met à jour tout seul quelques minutes après chaque modification envoyée sur GitHub.
Astuce : bouton Partager → « Sur l'écran d'accueil » pour l'avoir comme une appli.

**À la maison, sans Internet :** double-clique sur `iPhone.bat` sur le PC. La fenêtre affiche une adresse
du type `http://192.168.1.20:8080` : tape-la dans Safari sur l'iPhone (connecté au même Wi-Fi que le PC).
La première fois, Windows demande d'autoriser Node.js sur le réseau : coche « Réseaux privés » et accepte.
Laisse la fenêtre ouverte pendant que tu utilises le guide.

## Mettre à jour à chaque patch

```powershell
node scripts/update-data.mjs
```

Le script récupère la dernière version de Data Dragon, la liste des champions, les sorts et objets en français, les images, et les rôles (Meraki). Il n'écrase jamais les guides rédigés ni les modèles de rôle.
Ensuite, vérifie que tous les guides sont encore valides (objets et sorts d'invocateur qui existent toujours, ordre des sorts correct…) :

```powershell
node scripts/build-guides.mjs --check
```

Le script affiche « Aucun problème. » ou la liste des choses à corriger. Après un patch, vérifie aussi à la main `data/timers.json`, puis les builds et runes : ils sont une base solide, pas la méta exacte du patch. Dans le jeu, l'onglet **Recommandé** de la boutique reste la référence.

Pour réécrire des guides en masse, le même script accepte un fichier source compact : `node scripts/build-guides.mjs mon-lot.mjs` (voir le commentaire en tête du script).

## Polices hors ligne

Les polices Cinzel et Inter Tight sont déjà dans `fonts/` (licence SIL OFL), donc la page marche sans Internet. Pour les retélécharger : `node scripts/fetch-fonts.mjs`.

## Structure

```
index.html                 la page
css/client.css             style façon client LoL (barre, sélecteur, en-tête, HUD, boutique, carte, mode compact)
js/map.js                  mini-carte (vraie carte + vraies icônes) et légende
js/app.js                  moteur : chargement, menus, rendu des sections, mode compact
js/accueil.js, css/accueil.css  page d'accueil (#accueil) et choix du Lore (#lore-choix)
serve.mjs, lancer.bat      petit serveur local
iPhone.bat                 serveur pour l'iPhone sur le Wi-Fi de la maison
Lore.bat, lore.html        ouverture directe du Lore
scripts/lancer.ps1         lanceur appelé par les deux .bat
scripts/update-data.mjs    mise à jour des données
scripts/build-guides.mjs   vérification (--check) et génération des guides
scripts/fetch-fonts.mjs    télécharge les polices dans fonts/
css/fonts.css, fonts/      polices locales (Cinzel, Inter Tight)

data/meta.json             version Data Dragon, patch, date      (généré)
data/champions.json        index : id, nom FR, icône, rôles      (généré)
data/ddragon/<Id>.json     sorts FR officiels d'un champion      (généré)
data/items.json            objets FR                             (généré)
data/summoners.json        sorts d'invocateur FR                 (généré)
img/                       icônes, splash, chargement, carte     (généré)
                           img/position, img/minimap, img/ui : icônes CommunityDragon

data/roles-override.json   corrections manuelles des rôles       (à la main)
data/timers.json           timers vérifiés                       (à la main)
data/common.json           bases, touches, lexique, conseils     (à la main)
data/roles/<rôle>.json     modèle par rôle : top, jungle, mid, adc, support (à la main)
data/guides/<Id>.json      contenu propre à un champion          (à la main)

sauvegarde-v1/             ancienne interface, pour revenir en arrière
captures/                  captures avant / après la refonte
```

## Sources

- **Data Dragon (Riot)** : champions, sorts, objets, images, en `fr_FR`.
- **Rôles** : champ `positions` de Meraki Analytics (`cdn.merakianalytics.com/riot/lol/resources/latest/en-US/champions.json`). Le premier rôle est présélectionné. `data/roles-override.json` passe avant Meraki (ex. Pyke support + mid, et les champions trop récents pour Meraki : Locke, Zaahen).
- **Timers** : vérifiés pour le patch 26.24.

## Format d'un guide champion (`data/guides/<Id>.json`)

```jsonc
{
  "id": "Trundle", "patch": "26.24", "updated": "2026-12-20",
  "tagline": "Trundle, le roi des trolls",
  "roles": {
    "jungle": {                         // une entrée par rôle rédigé
      "intro": "…", "hero": "…",
      "spells": { "P|A|Z|E|R": { "simple": "ce que ça fait", "when": "quand l'utiliser", "short": "version compacte" } },
      "summonersWhen": { "SummonerSmite": "…" },   // optionnel
      "order": "AZEAARAZAZRZZEEREE",               // 18 lettres, R aux niveaux 6, 11, 16
      "orderText": "…",
      "mapNotes": { "1": "…" },                     // note ajoutée au point n de la carte
      "planNotes": { "1": "…" },                    // note ajoutée à l'étape n (0 = première)
      "combo": "…",
      "build": { "start": [ids], "core": [ids], "boots": [ids], "extra": [ids], "text": "…" },
      "runes": "…",
      "outnumbered": { "title", "intro", "avoid": [], "late": [], "teamfight" }
    }
  }
}
```

Un champion ou un rôle sans guide affiche quand même tout le reste : sorts officiels, carte et partie du rôle, avec un avertissement.

Les modèles de rôle (`data/roles/*.json`) contiennent : explication du rôle, missions, carte (`kind` lane/jungle, points numérotés `stand|bush|ward|tower|retreat` en coordonnées côté bleu sur 100×100), action pour chaque objectif, partie étape par étape, erreurs, réflexes et 5 rappels clés pour le mode compact.

## Lore de Runeterra

Section `#/lore` (ou `Lore.bat`). Sources officielles uniquement, résumées avec nos propres mots, citées en bas de chaque page :

- biographies, régions et nouvelles du site Univers, champ « lore » de Data Dragon (fr_FR) ;
- bandes dessinées officielles d'Univers (sauf « Gardiens des étoiles » et « K/DA », univers alternatifs) ;
- série Arcane et textes de arcane.com, présentés à part (autre continuité) ;
- Legends of Runeterra (Data Dragon de LoR) : carte champion, région, court texte d'ambiance ;
- lieux de la carte interactive officielle (map.leagueoflegends.com).

```
redaction/lore/            textes sources (champions-*.mjs, region-*.mjs, arcane.mjs, bd.mjs, lor.mjs, carte.mjs…)
scripts/build-lore.mjs     vérifie (--check) et génère data/lore/
data/lore/                 données du Lore (générées)
img/lor/                   illustrations réduites des cartes Legends of Runeterra
img/lore/runeterra.webp    fond de la carte officielle de Runeterra (map.leagueoflegends.com)
js/lore.js, css/lore.css   affichage du Lore
```
