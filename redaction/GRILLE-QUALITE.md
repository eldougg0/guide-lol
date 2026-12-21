# Grille de qualité des fiches champion

Une fiche est **unique** quand on ne peut pas remplacer le nom du champion par un autre sans que le texte devienne faux.
Chaque fiche (un champion + un rôle) est relue avec cette grille, dans les deux modes (Débutant et Avancé).

## Le test du « nom échangé »
Remplace mentalement le nom du champion par un autre champion du même rôle.
- Si la phrase reste vraie, elle est **générique** : elle a sa place dans le modèle du rôle, pas dans la fiche.
- Une fiche doit contenir **au moins 80 %** de phrases qui échouent à ce test.

## Critères (chaque point vaut 1, une fiche doit faire au moins 12 sur 14)

| # | Critère | Unique ✔ | Générique ✘ |
|---|---|---|---|
| 1 | **Identité** : dit *comment* ce champion gagne (sa win condition), avec un mécanisme qui lui est propre | « Malphite gagne quand son ultime touche 3 ennemis groupés » | « Il est fort en combat et aide son équipe » |
| 2 | **Fenêtre de force / faiblesse** datée (niveau, objet, minute) et expliquée | « Faible avant le niveau 6 contre les mages : son armure ne sert à rien » | « Il devient fort en fin de partie » |
| 3 | **Chaque sort** a un usage concret avec CE champion (cible, timing, position) | « Z avant E : l'onde touche aussi les ennemis derrière » | « Utilise ce sort en combat » |
| 4 | **Chaque sort** a un piège réel (une erreur que les joueurs font vraiment avec ce sort) | « Lancer R sur un seul ennemi pour le tuer : tu gâches ton engage » | aucun piège, ou « ne le rate pas » |
| 5 | **Interactions entre les sorts** du champion (ordre, combinaison, ressource) | « La sphère A posée devant toi devient le projectile de E » | sorts décrits un par un, sans lien |
| 6 | **Combo** écrit dans l'ordre des touches AZERTY, avec la raison de l'ordre | « A → E (pendant l'animation) : la sphère part plus loin » | « Utilise tous tes sorts » |
| 7 | **Plan de partie** qui dépend du style du champion (ganker / farmer / lane bully / scaling / roamer) | « Kha'Zix : full clear, puis chasse les junglers isolés dans leurs camps » | le déroulé type du rôle recopié |
| 8 | **Erreurs** que l'on fait sur CE champion (pas celles du rôle) | « Utiliser l'ultime pour une vague : Jinx n'a plus d'exécution » | « Ne meurs pas », « Regarde la mini-carte » |
| 9 | **Ce que l'ennemi va te faire**, avec la parade adaptée au kit | « Ils jouent dispersés pour éviter ton R : cherche les flancs » | « L'ennemi va essayer de te tuer » |
| 10 | **Matchups** (avancé) : 5 difficiles + 5 faciles, chacun avec une raison mécanique et une action concrète | « Mordekaiser : ses dégâts sont magiques, ton armure ne compte pas » | une liste de noms sans raison |
| 11 | **Synergies** (avancé) nommées avec la raison (quel sort se combine avec quoi) | « Yasuo : ton R projette, son ultime a besoin d'ennemis en l'air » | « Joue avec un bon support » |
| 12 | **Builds situationnels** (avancé) : situation → objets → *pourquoi pour ce champion* | « Contre les soins : Cotte épineuse, et ton E scale sur l'armure » | « Achète de l'armure contre l'AD » |
| 13 | **Vocabulaire** : en Débutant, zéro jargon non expliqué ; en Avancé, le jargon du lexique est utilisé et lié `[[terme]]` | « freeze » sans définition en Débutant | phrases longues pour expliquer « prio » en Avancé |
| 14 | **Exactitude** : noms des sorts et des objets identiques à Data Dragon (patch en cours), effets conformes, aucun chiffre inventé | « Choc au sol » ralentit la vitesse d'attaque (description officielle) | sort inventé, effet d'un ancien patch |

## Règles d'écriture
- **Débutant** : « tu », phrases courtes, un mot de jargon = une explication. Pas plus de 2 idées par phrase.
- **Avancé** : dense, on suppose les bases connues ; termes du lexique sans réexplication, entourés de `[[ ]]` pour l'infobulle.
- **Prudence** : en cas de doute sur un matchup ou un build, on écrit la raison mécanique (toujours vraie) plutôt qu'une affirmation chiffrée. Pas de pourcentage de victoire, pas de valeurs de dégâts.
- **Mode compact** : 3 à 6 mots par info, verbes à l'impératif, pas de phrase.

## Contrôles automatiques (`node scripts/build-v2.mjs --check`)
- Chaque `[[terme]]` existe dans le lexique ; chaque objet `{i:ID}` et champion `{c:ID}` existe.
- Chaque nom entre « » est un vrai nom (sort du champion, objet, sort d'invocateur, rune connue).
- Matchups : 5 + 5 champions différents, qui jouent bien ce rôle.
- Compact : 3 à 6 mots par ligne, exactement 3 rappels clés par mode.
- Ressemblance : deux fiches qui partagent trop de groupes de 4 mots (score de Jaccard > 0,12, nom du champion masqué) sont signalées pour réécriture. Pour un même champion dans deux rôles (même kit), le seuil est 0,30.
