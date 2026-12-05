# L'Express de Minuit — génération des illustrations

Ce dépôt génère les illustrations du jeu (les 56 d'origine, puis les nouvelles : Mrs Vane, la séance, les supports des documents) avec l'API Images d'OpenAI, directement sur les serveurs de GitHub.
Rien ne passe par le navigateur : la clé reste un secret GitHub, lu uniquement par l'étape de génération.

Aucune image n'est jamais affichée. Les rapports ne contiennent que du texte : des noms de fichiers, des contrôles et des coûts.

## Contenu

| Fichier | Rôle |
|---|---|
| `.github/workflows/illustrations.yml` | le workflow « Illustrations », à lancer à la main |
| `illustrations/generer.py` | le générateur : lots, reprise, budget, recadrage, contrôles |
| `illustrations/plan.json` | toutes les images dans l'ordre, avec leurs portraits de référence |
| `illustrations/prompts/…` | un prompt par image, style commun inclus |
| `illustrations/prompt_negatif.txt` | ce qu'il faut éviter, ajouté à chaque prompt |
| `illustrations/personnages.txt`, `style_commun.txt` | les fiches des personnages et le style, pour mémoire |

## Une seule fois : ajouter la clé OpenAI

Sur iPhone, dans Safari, ouvrez le dépôt sur github.com :

1. **Settings** → **Secrets and variables** → **Actions**.
2. **New repository secret**.
3. Nom : `OPENAI_API_KEY`. Valeur : votre clé OpenAI. Puis **Add secret**.

Si **Settings** n'apparaît pas, touchez **aA** dans la barre d'adresse, puis **Demander le site pour ordinateur**.

GitHub masque la clé dans tous les journaux, et personne ne peut la relire, pas même vous. Le mode simulation n'en a pas besoin.

## Lancer le workflow depuis l'iPhone

Avec l'app **GitHub** :

1. Ouvrez le dépôt → **Actions** → **Illustrations**.
2. Touchez **Run workflow**.
3. Réglez les options, puis validez.

Dans Safari, c'est la même chose : onglet **Actions** → **Illustrations** → bouton **Run workflow**.

| Option | Effet |
|---|---|
| **simulation** | cochée par défaut : **gratuite**, aucun appel à OpenAI. Elle produit des images abstraites factices, sert à tout vérifier et garde son propre état. **Décochez-la pour la vraie génération payante.** |
| **lot** | `5` génère les 5 images suivantes ; `tout` génère tout ce qui reste |
| **plafond** | budget total en dollars, tous lancements confondus (20 par défaut) |
| **qualite** | `high` par défaut ; `medium` est nettement moins cher (environ 0,09 $ estimés par image) |
| **modele** | `gpt-image-2.5-sunburst` par défaut |
| **refaire** | facultatif : un ou plusieurs noms, séparés par des virgules, par exemple `01_smith` ou `01_smith,03_beddows` |

Un seul lancement tourne à la fois. Un second attend la fin du premier.

## Ordre conseillé

1. **Simulation, lot tout.** C'est gratuit et vérifie tout le circuit, jusqu'au ZIP final factice nommé `SIMULATION_…`.
2. **Réel, lot 5.** Coût estimé : environ 1,25 $. Le résumé donne ensuite le vrai coût par image, et les estimations suivantes s'y ajustent.
3. **Réel, lot tout.** Il génère tout le reste, dans la limite du plafond.

## Suivre un lancement

Touchez le lancement dans la liste, puis la page **Summary**. Elle indique :

- l'avancement, sur le nombre total d'images ;
- le coût de chaque image et le total dépensé, comparé au plafond ;
- les échecs et les avertissements des contrôles.

## Le budget

- **Avant un lot :** si la dépense déjà faite plus le coût estimé du lot dépasse le plafond, rien n'est généré.
- **Avant chaque image :** le même calcul est refait. Le lancement s'arrête net s'il ferait dépasser le plafond.
- **Comment le coût est calculé :**
  - Avant la première vraie image, l'estimation est prudente : environ 0,25 $ par image en `high`, plus 0,03 $ par portrait de référence envoyé.
  - Ensuite, le coût réel vient de la consommation renvoyée par OpenAI, aux tarifs publiés : 5 $ par million de jetons de texte, 8 $ par million de jetons d'image en entrée, 30 $ par million de jetons d'image en sortie.
  - L'estimation suit alors la plus chère des images déjà faites.
- **Limite :** le plafond ne peut être dépassé que de l'écart entre l'estimation et le coût réel d'une seule image.

## Reprise

Après chaque image, l'état est sauvegardé : images terminées, coûts, échecs. Il est rangé dans un artifact nommé `etat-illustrations` (`etat-simulation` pour la simulation), et le lancement suivant repart de là.

La reprise fonctionne aussi après :

- une interruption volontaire (**Cancel workflow**) ;
- une panne ;
- la limite de durée d'environ 4 h 45 par lancement.

Une image refusée par OpenAI ou ratée est simplement retentée au lancement suivant.

## Le ZIP final

Quand toutes les images sont prêtes, le lancement joint un artifact **`L_Express_de_Minuit_illustrations`**. Pour le télécharger :

1. Ouvrez le lancement dans Safari, au besoin en version ordinateur.
2. Descendez jusqu'à **Artifacts**.
3. Touchez le nom pour télécharger le ZIP.

Si l'app GitHub n'affiche pas cette section, passez par Safari. Le ZIP reste disponible 30 jours.

Contenu du ZIP : `illustrations-express-de-minuit/` avec `ecran-titre/`, `londres/`, `portraits/` et `prologue/`, plus `documents/` pour les supports des documents. Ce sont tous les PNG, au format cinéma (documents en 1600 × 1200), sous les noms exacts que le jeu attend.

## Comment les images sont faites

- **Une image par appel.** Chaque appel envoie le prompt existant, tel quel, et demande une seule image : pas de planche, pas de collage.
- **Format :** 2304 × 960 (2,4:1), qu'OpenAI accepte directement.
  - Si un modèle refusait ce format, le générateur demanderait du 1536 × 1024.
  - Il recadrerait ensuite au bon format, en coupant la partie la moins détaillée.
  - Enfin, il mettrait l'image à l'échelle uniformément. Elle n'est jamais déformée.
- **Personnages récurrents :** leurs portraits sont générés en premier. Ils sont ensuite joints comme références d'identité aux scènes où ces personnages reviennent : Smith, Beddows, Fleming, Mustapha, le sergent Hobbs, Butter, Pike, etc. (voir `plan.json`).
- **Contrôles automatiques, écrits en texte :**
  - dimensions ;
  - nombre de fichiers ;
  - noms ;
  - doublons ;
  - image vide ;
  - noir et blanc avec une touche de rouge carmin ;
  - bandes du haut et du bas assez calmes pour l'interface du jeu.

  Seuls les vrais défauts (image vide, doublon) rejettent une image. Les autres points sont signalés « à vérifier ».

## Le format des images

Depuis la version 2 du plan, les illustrations sont générées au format cinéma 2,4:1, en **2304 × 960**, comme le cadre du jeu. Les supports de documents restent en 1600 × 1200, parce qu'ils s'affichent en entier dans le dossier de l'enquêteur.

Une image produite dans une version plus ancienne du plan est considérée comme à refaire : il suffit de lancer **lot = tout** pour tout régénérer au nouveau format. L'ancienne version reste en place tant que la nouvelle n'est pas prête.

## Les supports des documents

Les images de `documents/` (coupure de journal, télégramme, lettre, carte de visite…) sont générées **sans aucun texte**. Le jeu compose le texte par-dessus, dans des polices d'époque : il est donc toujours exact, et corrigeable sans rien regénérer.

## Refaire une image

Lancez le workflow en mode réel avec **refaire** = une partie du nom, par exemple `13_butter`.

- L'ancienne version reste en place tant que la nouvelle n'est pas réussie.
- Les scènes qui utilisaient ce portrait comme référence ne sont pas refaites automatiquement. Ajoutez-les à **refaire** si besoin.

## La branche « rendus »

Après chaque vraie génération, le workflow **Rendus** publie les images terminées sur la branche `rendus` du dépôt. C'est gratuit : il n'appelle jamais OpenAI. Claude peut ainsi les récupérer lui-même pour les intégrer au jeu. Les simulations ne sont jamais publiées.

## Stockage GitHub

Un dépôt privé gratuit dispose de 500 Mo pour les artifacts. L'état complet et le ZIP final pèsent chacun environ 200 Mo. Le workflow efface donc automatiquement les anciennes copies : il ne garde que le dernier état et le dernier ZIP.

## Tester en local, sans rien payer

```
cd illustrations
pip install -r requirements.txt
python generer.py --simulation --lot tout
```

## Les mots que le jeu comprend

Le jeu tolère les fautes de frappe : « tabel » devient « table ». Mais un vrai mot français ne doit jamais être pris pour un autre (« je me rends » n’est pas « je prends », « hommes » n’est pas « comment »). La liste `jeu/src/mots.js` contient environ 24 000 vrais mots français qui ressemblent à un mot du jeu sans en être : pour eux, aucun rapprochement. Après avoir ajouté beaucoup de vocabulaire au jeu, on la régénère avec les scripts de `jeu/tools/garde_mots/` (`liste_fr.py`, puis `audit.js`).

## La mémoire du joueur

Le jeu se souvient des quatre dernières personnes ou choses dont il a été question. « Je regarde la vieille dame », puis « je lui parle » : c’est à elle qu’on parle. « Lui », « leur », « avec elle » et les verbes de conversation désignent une personne ; « la », « le », « l’ » peuvent désigner un objet (« j’examine la table », puis « je la fouille »). Une action déjà faite n’est pas redite en entier : le Gardien rappelle qu’on l’a déjà faite et résume ce qu’on avait vu. Vérification : `node jeu/tools/test_pronoms.js`.

## Créer son investigateur

Au chapitre 1, le choix des personnages montre d'abord les trois investigateurs prêts à jouer ; la carte placée dessous ouvre la création (`jeu/src/creation.js`). Le Gardien pose ses questions une à une, sur des tuiles qui glissent de droite à gauche : genre, nom (Miss ou Mrs pour une femme), ville d’origine, profession, lien avec le professeur Smith, puis les dés.

- Les caractéristiques suivent les règles de L’Appel de Cthulhu : 3D6 × 5 pour FOR, CON, DEX, APP et POU, (2D6 + 6) × 5 pour TAI, INT et ÉDU. On peut tout relancer une fois.
- L’âge : de 20 à 39 ans, un jet d’amélioration d’Éducation ; de 40 à 49 ans, deux jets, 5 points à retirer entre FOR, CON et DEX (le joueur choisit, ou « Répartir pour moi »), 5 points d’APP en moins ; de 50 à 59 ans, trois jets, 10 et 10.
- La Chance : 3D6 × 5.
- Dix professions du livre de règles, choisies pour Londres en 1923 : antiquaire, archéologue, avocat, détective privé, dilettante, écrivain, journaliste, médecin, parapsychologue, professeur. Chacune a ses huit compétences (certaines au choix), sa fourchette de Crédit et sa formule de points (ÉDU × 4, ou ÉDU × 2 + APP × 2 pour le dilettante, ÉDU × 2 + DEX ou FOR × 2 pour le détective).
- Les points de profession puis les points d’intérêt personnel (INT × 2) se répartissent avec des boutons + et −, par 5 ; « Répartir pour moi » fait une répartition équilibrée.
- La fiche finale donne PV, SAN, Magie, Chance, argent (d’après le Crédit) et les trois objets du métier. Elle est gardée dans le navigateur (huit au plus) et revient dans le choix des personnages ; elle passe au chapitre 2 comme les autres.

La photographie est choisie d’après trois critères : le genre, la profession et l’Apparence (50 ou plus : la version charismatique, sinon une version terne, ordinaire, jamais caricaturale). Soit 40 images, `creation/<profession>_<h|f>_<charme|terne>`, dont les prompts sont écrits par `python3 jeu/tools/prompts_creation.py` et déjà inscrits dans `illustrations/plan.json`. Tant qu’elles ne sont pas générées, la fiche affiche « La photographie est encore au développement ». Vérification : `node jeu/tools/test_creation.js`.

## Ce qui est sur la table : les suites des répliques

Après chaque réplique, le moteur retient ce qu'elle vient de mettre sur la table : « il reste de la terrine et une tarte aux pommes ». Le sujet écrit porte ses suites (`suites`, sur un sujet de dialogue : un objet, un tableau indexé sur la réplique dite, ou une fonction). Chaque suite a ses mots (« tarte, tarte aux pommes, une part ») et ses réponses selon ce que fait le joueur : `prendre` (« je prends », « volontiers », « je veux bien », « va pour la tarte », « la tarte »), `demander` (« elle est bonne ? », « et la terrine ? »), `refuser` (« non merci »). `_choix` : la question quand le joueur ne dit pas laquelle (« La terrine ou la tarte, monsieur ? ») ; `_tout` : « les deux » ; `_refus` : « non merci » pour toute l'offre. Une suite peut porter ses propres suites. Pendant deux tours, ce que le joueur dit sans le nommer se rapporte à la table, avant les gestes (« je prends » n'emporte rien) et l'humeur (« non merci » n'est pas un compliment). Vérification : le corpus de `test_incomprehensions.js`, et `node jeu/tools/test_suites.js`, qui joue chaque suite de chaque chapitre par ses propres mots et compte les sujets qui n'ont pas encore de suites. Le prologue en a 46 (le cognac, l'évêque, le tunnel, la Lune, le pain du conducteur…), à la fin de `scene.js` ; Londres 38 (les hantises de Smith, Cook, la chambre du Chelsea Arms, le café de l'ambassade, le whisky de la taverne…), à la fin de `londres_objets.js` ; Paris, Poissy et le Simplon-Orient 38 (les titres de la Nationale, les vingt ou cinquante francs de Rémi, la chambre 13, les rosiers qui ne gèlent pas, les chambres de la Galleria, le cercueil du fourgon…), à la fin de `poissy.js`. Les autres sujets (politesses, insultes, jets, révélations de lieux) ne mettent rien sur la table. `offre: true` marque ce que le personnage propose : un simple « oui » ou « je prends » le choisit ; ce qui est seulement mentionné doit être nommé (« le whisky »), pour qu'un « oui » d'approbation ne fasse pas servir un verre.

Les suggestions restent courtes : quatre au plus. Quand quelque chose est sur la table, deux réponses à la table, une piste du scénario et une maladresse qui peut induire en erreur ; sinon, les pistes (selon l'Idée), une banalité et une maladresse. Un sujet épuisé (toutes ses répliques dites, plus de suite, rien de découvert depuis) disparaît des suggestions ; s'il lui reste une suite, la suggestion la fait dire au lieu de répéter la réplique. Hors conversation, « Réfléchir » est toujours le premier bouton.

## Les objets de l'enquête

Les objets qui comptent pour l'enquête (`jeu/src/objets.js`) ont une image carrée : quand on les trouve, qu'on les examine ou qu'on les prend, elle s'affiche en grand par-dessus le jeu, avec leur nom et le texte de l'indice, une seule fois par partie (`objetsVus`, dans la sauvegarde) ; un toucher la ferme. On les revoit ensuite par une vignette dans le carnet (aussi pour les indices des chapitres précédents) et dans la fiche, à côté des possessions. Seuls les objets importants y sont, pas les achats ni les couteaux à poisson. Une image pas encore générée ne montre rien : ni pop-up, ni vignette. Les dix-sept premières ont été générées le 17 novembre (0,92 $).

Dix-sept objets pour l'instant : la serviette de Ravel, le billet brûlé, le bouton de manchette (prologue) ; la carte de Smith, la valise de Beddows, la clé de la chambre 14, la lettre roussie, le message sur la peau, la maquette des Alexis, le guéridon truqué (Londres) ; le cahier de Delplace, le registre de Charenton, les plans de la villa, les actes de 1789, la lettre de Lausanne, le Bras gauche, les places pour Aïda (Paris et Poissy). Leurs prompts sont dans `illustrations/prompts/objets/`, au format carré (`"taille": "1024x1024"` dans `plan.json`), dans le style des autres images (noir et blanc, une seule touche de rouge, aucune écriture lisible) ; ils s'inspirent des descriptions du scénario, sans reprendre ses illustrations. `integrer_rendus.py` les convertit en WebP 800 × 800. Pour un nouveau chapitre : ajouter ses objets à `OBJETS` (par indice ou par nom exact de possession) et leurs prompts au plan.

## Quand la raison lâche

La santé mentale a quatre états (Lucide, Troublé, Fragile, Au bord du gouffre), selon ce que l’investigateur a perdu depuis le début. `jeu/src/folie.js` et `jeu/src/art.js` en tirent :

- **Le gros plan paranoïaque** : au bord du gouffre, l’image d’en-tête (et celles du fil) ne montre plus que le visage de l’investigateur, en gros plan, halluciné. Un par investigateur : les quatre prédéfinis (`paranoia/pj_*`) et les 40 photos de la création (`paranoia/<profession>_<h|f>_<charme|terne>`), chacun généré avec son portrait en référence d’identité. Tant que l’image manque, les décors restent.
- **Les visions éclair** : les 20 images du Mythe (`visions/*`) passent en plein écran, d'un coup, par-dessus tout le jeu : un éclair blanc, puis les images, très vite (sept à dix centièmes de seconde chacune, la dernière un peu plus), un noir à peine visible entre deux, sans secousse. À chaque perte de Santé mentale, une rafale d'images différentes : deux pour un point perdu, jusqu'à cinq pour quatre points ou plus En plus, au hasard, une image seule quand l'investigateur est fragile (rarement) ou au bord du gouffre (plus souvent). Elles se chargent dès le début de la partie. Le tunnel du Mont-d'Or (prologue) n'est plus un écran noir dessiné : l'image elle-même s'assombrit, les lampes vacillent, la lueur des lampes du tunnel glisse sur la vitre, et une vision surgit dans le noir. La folie passagère déclenche une rafale de cinq visions, à la place de l'ancien écran inversé et penché. Le menu « Visions : non » les coupe ; avec les animations réduites du système, une seule image, sans éclair blanc (`vision()`, dans `ui.js` ; `#vision`, dans `style.css`).
- **Pas de parasites ni de tremblements** : ni secousse de l'écran au frisson, ni houle ni bandes qui glissent dans l'image, ni inversion des couleurs, ni texte dédoublé ou qui tremble. La peur passe par les visions, et par la teinte rouge qui monte avec la folie.
- **Les répliques se dérèglent** : un mot vu de travers, barré puis corrigé (des dents à la place des yeux), une incise (« Ses dents transpirent. »), un mot de la langue des profondeurs glissé dans une phrase. L’information reste toujours lisible.
- **Les suggestions de conversation déraillent** : des mots de R’lyeh, des insultes d’époque (malotru, faquin, pignouf, vieille baderne), des visions dites à voix haute. Les personnages reculent, s’inquiètent, conseillent un médecin ; la police prend des notes.
- **Cesser de lutter** : au bord du gouffre, une idée propose d’abandonner. C’est une fin de partie par la folie, sans geste montré : on retrouve l’investigateur au matin, interné à Bethlem (Londres) ou à Charenton (Paris).
- **Se soigner**, d’après les règles (la psychothérapie rend 1D3 par séance réussie ; les calmants stabilisent) : « Consulter un aliéniste » (Harley Street ou boulevard Saint-Germain, en semaine de 9 h à 18 h, une séance par jour, une guinée ou trente francs, 60 % de chances de regagner 1D3), et le bromure, à la pharmacie ou sur ordonnance : un cachet par jour au plus, un point de santé mentale, une heure de somnolence. Six cachets par flacon.

Vérification : `node jeu/tools/test_folie.js`.

Les jets improvisés (« j’écoute », « Réfléchir », une fouille) n’existent pas dans le scénario : le moteur les fabrique à la demande, d’après leur nom (`jet:idee:INT`). Une partie rechargée avec un jet en attente, ou un jet forcé, les refait donc à l’identique ; un jet qui aurait disparu d’une version du jeu est retiré au lieu de bloquer le bouton. Vérification : `node jeu/tools/test_recharge.js`.

## L’image en fond, sur iPad en paysage

L’image est cadrée sur son point d’intérêt (`PHOTO_CADRAGE`), placé au milieu de la partie libre de l’écran. Garde-fou : quand ce point est à droite de l’image, celle-ci peut glisser vers la gauche jusqu’à ce que son bord droit touche le panneau de texte ; ce qui serait caché derrière le panneau vient ainsi à gauche, et c’est du noir qui passe sous le panneau. On peut toujours faire glisser l’image au doigt, et un double-clic la recentre.

## Les idées et les sujets

Les idées (hors conversation) et les sujets (en conversation) sont visibles par défaut ; on peut les replier. Quand on en choisit un, le Gardien reformule l’action (« Vous vous adressez au professeur Smith », « Vous interrogez Mme Vasseur sur son tarot ») : c’est `jeu/src/mj.js`.

Le carnet d’idées mêle, sans jamais les signaler, cinq familles : les gestes de base (regarder, parler à quelqu’un), les pistes qui font avancer l’enquête, les fausses pistes (cohérentes mais inutiles : du temps, parfois de l’argent), les tentations (santé mentale, blessure, plainte, arrestation, porte qui se ferme) et, quand la santé mentale passe à « Fragile », les folies. Fausses pistes, tentations et folies sont dans `jeu/src/idees.js`.

- L’intelligence décide du mélange : sur quatre idées, une piste vers INT 40, deux vers INT 75, parfois trois au-delà.
- Les idées suivent l’enquête : elles changent quand on change de lieu, qu’on trouve un indice, que l’heure tourne ou que la santé mentale baisse, et ne bougent pas sinon. Quand un lieu n’a plus rien à dire, « Aller ailleurs » apparaît.
- Le bouton « Réfléchir » lance un jet d’Idée (INT), au plus toutes les trois heures de jeu ; réussi, il met en tête la meilleure piste.
- En conversation, les sujets à aborder se mêlent à des banalités (le brouillard, la Ruhr, la TSF) et à des maladresses : une insulte, une menace, ou une phrase propre au personnage qui le vexe, le fait partir ou, avec la police, vous mène au poste.
- Dans le menu, « Suggestions : guidées » ajoute une piste et retire les tentations ; « normales » est le réglage par défaut ; « aucune » laisse le joueur seul avec son clavier.

Les banalités proposées en conversation (le brouillard, la Ruhr, le sport) vont droit à la culture du temps, dans la voix du personnage, sans passer par les sujets de l’enquête : « Quel temps de chien, cette nuit » ne fait plus parler le serveur de l’heure à laquelle Ravel est parti. Quelques personnages ont leur propre avis là où la réplique commune sonnerait faux (Mrs Vane sur le spiritisme, le révérend Hollis, l’attaché turc sur le cricket). `node jeu/tools/test_phrases.js` essaie chaque phrase toute faite devant chaque personnage, lucide puis au bord du gouffre, et signale une banalité qui déclencherait un sujet ou un indice, une insulte sans réaction d’humeur, une réplique vide ; `--voir` affiche toutes les réponses, pour les relire.

Vérifications : `node jeu/tools/test_idees.js` (chaque idée réussie et ratée, chaque maladresse) et `node jeu/tools/test_carnet.js paris 10` (des parties jouées uniquement avec les suggestions, par intelligence et par mode ; même chose avec `prologue` ou `londres`).

Une suggestion de sujet n’apparaît que si ce sujet a déjà été abordé avec ce personnage : vous l’avez nommé devant lui, ou lui-même en a parlé. Les choses qu’on a sous les yeux comptent aussi (la table de Ravel, le serveur), et les gestes restent toujours proposés (prendre congé, glisser un pourboire, l’interroger sur lui-même). Ainsi, la vieille dame ne propose « l’homme qui est venu le chercher » qu’après avoir dit qu’un autre homme était venu. Vérification : `node jeu/tools/test_suggestions.js`.

## Dire et Agir

Deux boutons envoient ce qu'on écrit. **Dire** : les paroles du personnage, mot pour mot ; le moteur n'en tire jamais un geste (« je vous étrangle », dit tout haut, est une menace). Hors conversation, la parole va à la personne qu'on nomme (« Bastien, … »), ou à la seule présente ; sinon le Gardien demande à qui l'on parle. **Agir** : ce que fait le personnage, gestes, déplacements, et aussi « je lui demande… ». La touche Entrée utilise le bouton mis en avant : Dire en conversation, Agir le reste du temps. Dans le code : `game.step(texte, 'dire')` ou `game.step(texte, 'agir')`. Vérification : `node jeu/tools/test_dire.js`.

## Le moteur de dialogue

Plusieurs règles générales évitent qu'un personnage réponde à côté :

- **L'allure.** « J'adore vos moustaches », « joli chapeau », « mon manteau » parlent de l'apparence de quelqu'un, jamais d'un personnage qu'on reconnaît à ce détail (l'homme à la moustache, l'homme au chapeau). Seule une référence définie le désigne : « l'homme au chapeau », « le moustachu ».
- **Le sujet de la phrase.** Un sujet écrit ne se déclenche que s'il porte sur ce que la phrase nomme : « où est Camberwell ? » parle de Camberwell.
- **L'écho juste.** Une réplique qui reprend la question (« Un homme qui nous observe ? ») ne garde cette reprise que si le joueur a dit ces mots. Quand le personnage ne connaît pas un nom, il répète le mot du joueur, pas une étiquette du jeu.
- **Le récit.** « J'ai essayé de l'étrangler », « si je le frappais », « je ne vais pas vous tuer », « il m'a menacé » racontent, supposent ou nient : aucun geste n'est joué. Le personnage réagit à l'aveu ou écoute le récit, selon ce qu'il est (policier, bourgeois, homme du peuple).
- **Oui et non.** Seul un vrai oui ou un vrai non répond à une question qu'un personnage vient de poser.
- **La conversation de tous les jours.** La soirée, le sommeil, les livres, la table, les voyages, la santé ont leurs réponses, par milieu.

**Le fil de l'intrigue** (`fils`, dans `jeu/src/fiches.js`) : quand le joueur s'égare deux fois de suite avec un personnage important, celui-ci revient de lui-même à ce qui compte, par une remarque dans sa voix (« Vous regardez sans cesse la salle, mon ami. Quelqu'un vous inquiète ? »). Une amorce par sujet, jamais deux de suite, jamais sur un sujet déjà abordé, et jamais par-dessus une question qu'il vient de poser.

Vérifications : `node jeu/tools/test_realisme.js` (phrases pièges), `node jeu/tools/test_fil.js` (retours à l'intrigue).

## Les verrous du moteur

Trois protections générales, dans le moteur, évitent d'avoir à corriger les dialogues au cas par cas :

- **Le verrou des faits** (`faits`, dans `jeu/src/londres_circuits.js`). Chaque événement daté de l'intrigue est déclaré une fois : les mots qui en parlent, et la condition pour qu'il existe (l'incendie : samedi 23 h). Tant qu'il n'existe pas, aucune réplique d'aucun personnage ne peut le mentionner. Si le joueur en parle lui-même, le personnage s'étonne (« Quel incendie ? »). Vérification : `node jeu/tools/test_chrono.js`.
- **Ce que disent les journaux** (`presse`, dans `jeu/src/londres.js`). Un événement n'est imprimé que dans l'édition du lendemain matin, qui sort des presses vers cinq heures : la conférence du vendredi soir paraît le samedi, l'incendie le dimanche, les meurtres le lundi, Stanley le mardi. Les journaux lus de nuit sont ceux de la veille. Tout ce qui cite la presse s'y règle : les articles, le garçon d'étage, les rumeurs des personnages, le concierge, les clients du pub, les archives du Daily Courier. Vérification : `node jeu/tools/test_presse.js`.
- **Le garde-fou des noms** (`nomsLus`, dans `jeu/src/engine.js`). Le carnet d'idées et les sujets de conversation ne citent jamais un nom que le joueur n'a pas encore lu : pas de « Chercher tout ce qu'on a écrit sur Makryat » le samedi, quand Makryat n'apparaît que dans le journal du lundi. Le moteur guette les noms propres des idées et des sujets ; chaque texte affiché marque ceux qu'il contient (`noms`, gardé dans la sauvegarde). Une idée peut avoir une version anonyme (`ideaAnon`, ou `anon` dans `idees.js`) : « Parler au gérant » tant que M. Blain ne s'est pas présenté. Les noms que tout voyageur connaît (Constantinople, l'Orient-Express…) ne sont jamais cachés, et chaque chapitre peut en ajouter (`nomsCommuns`). Vérification : `node jeu/tools/test_noms.js`.
- **Le terrain commun.** Un pronom (« je l'ai vu ») ne désigne quelqu'un, pour un personnage, que si on a déjà parlé de cette personne avec lui. La phrase qui ouvre une conversation passe par les mêmes garde-fous que les suivantes. Un mot qui est à la fois un nom et un verbe conjugué (« ne porte-t-il pas plainte ») n'est pas pris pour le nom.
- **Le récit.** Passé, hypothèse, négation, troisième personne : rien n'est joué (voir plus haut). Une question indirecte n'est pas un récit : « demander à l'accueil s'ils ont vu l'homme » se joue.
- **Le but d'un déplacement.** « Je vais au musée pour chercher les rouleaux » : le geste est d'aller au musée. Mais quand le déplacement n'a pas de destination (« sortir pour trouver l'homme à la moustache »), le but est le geste. « Dehors » après un verbe de mouvement veut dire sortir, pas la fenêtre ; « trouver » veut dire chercher.
- **Quelqu'un désigné par un détail.** « Un chapeau » reste un objet quelconque, mais « un homme à moustache », « une dame au chapeau » désignent la personne qu'on reconnaît à ce détail.
- **Chercher quelqu'un qui n'est pas là.** Le jeu ne répond plus « vous ne voyez pas l'homme ici » mais qu'il faudrait une piste (un nom, une adresse, un lieu). Au banquet, chercher l'homme à la moustache ou demander au vestiaire s'il est passé mène à la filature, tant qu'elle n'a pas eu lieu. Vérification : `node jeu/tools/test_questions_indirectes.js`.
- **Le discours rapporté.** « Dire qu'on est de la police », « je lui réponds que… », « me faire passer pour un médecin » : ce qui suit est une parole. Elle est dite à l'interlocuteur, ou à la seule personne présente ; sinon le Gardien demande à qui.
- **La question en suspens.** Un personnage qui vient de parler doit pouvoir entendre « oui », « non », « peut-être » ou « d'accord » : plus jamais « je n'ai pas saisi ». Le moteur retient, à chaque réplique, si c'était une question, de quelle sorte, et d'où elle venait. Une amorce du fil de l'intrigue (« Vous avez vu, n'est-ce pas ? ») : la réponse ouvre le sujet que le personnage voulait aborder. Une offre écrite (« cinquante francs la journée ») : le sujet dit quoi faire d'un oui ou d'un non (`oui:` et `non:` sur le sujet). Une réplique écrite : « oui » fait venir la suite du même sujet. Une question ouverte (« Que puis-je pour vous ? ») : « oui » n'y répond pas, on vous demande « Mais encore ? ». Une simple affirmation : on acquiesce ou l'on doute, et le personnage prend acte dans son ton. Sans rien de tout cela, il s'étonne (« À quoi répondez-vous ? »). Une question restée sans réponse s'éteint au tour suivant. Vérification : `node jeu/tools/test_bref.js` (le cas de Smith et de ses photographies, puis oui, non, peut-être et d'accord devant chaque personnage des trois chapitres).
- **Assez de mots compris.** Une longue phrase (quatre vrais mots ou plus) ne déclenche pas un geste sur un seul mot reconnu : le Gardien dit qu'il n'est pas sûr et propose des choix.

## Les répliques : parler aux personnages par choix écrits d'avance (prototype, façon Disco Elysium)

Avec un personnage qui a ses répliques (`npc.dialogue`), on ne tape plus rien : on choisit ce que dit son investigateur parmi des répliques écrites et numérotées (1 à 9 au clavier), chacune avec son étiquette :

- **Question**, **Relancer**, **Affirmer**, **Compatir**, **Plaisanter**, **Douter**, **Confier**, **Avouer**, **Flatter**, **Insister**, **Silence**, **Geste** (montrer, donner, poser un objet) ;
- **Compétence** : un jet de dés, avec sa chance affichée (« Psychologie · 60 % », « Charme · 30 % · dé bonus », « Baratin difficile · 30 % ») ;
- **Métier** : une réplique propre à la profession de l'investigateur (« Médecin », « Journaliste », « Antiquaire »…), parfois avec un jet ;
- **Conflit**, **Charme**, **Ruse** : bousculer, séduire, mentir. Le conflit refroidit le personnage (dé de malus sur les jets sociaux suivants), le charme le réchauffe (dé bonus) ;
- **Partir**.

**Les fils.** Chaque sujet ouvre un fil (`suite`) : trois ou quatre échanges, où les choix dépendent de ce qu'on vient de dire, avant de revenir à la liste. On reste dans le fil tant qu'il y reste à dire, puis on remonte d'un cran ; « Changer de sujet » ramène tout de suite à la liste (sauf dans un fil `oblige`, quand il faut répondre à la pique qu'on vient de lancer). Un fil quitté en route se rouvre depuis la liste (« Revenons à la porte refermée »). Un fil `exclusif` se referme après un seul choix : s'excuser, insister ou plaisanter, il faut choisir. L'interface nomme le fil en cours (« Sur la vendetta »).

**Les voix intérieures.** Les compétences de l'investigateur parlent d'elles-mêmes, sans jet, quand elles sont assez hautes (`voix: [{ comp, seuil, dit, ouvre }]`, ou `{ metier, dit }`) : « PSYCHOLOGIE [Moyen : réussite] — Il a vu votre main se poser sur votre poche. » Elles s'affichent dans le fil du récit, et ouvrent parfois une réplique nouvelle : chez Mr Pratt, la Psychologie remarque qu'il jauge les portefeuilles, et propose de glisser un shilling sur le comptoir.

**Les voix après les jets.** Un jet en conversation fait parler la compétence, après la réponse du personnage. Réussi, elle dit ce qu'elle a vu (« PSYCHOLOGIE — Ses doigts pianotent sur la nappe, son regard revient sans cesse à la porte. Ce n'est pas du trac : il a peur. ») ; raté, elle lance sur une fausse piste, du même ton et sans étiquette (« Le trac, simplement. Trente ans d'estrade… »). La voix ne dit pas si elle a raison : c'est au joueur d'en juger, d'après le résultat des dés. Les jets importants ont leurs propres phrases (`vu`, `leurre` sur la réplique, ou sur le jet d'un sujet) ; les autres puisent dans une réserve de fausses pistes propre à chaque compétence (Psychologie, Charme, Baratin, Persuasion, Intimidation, Trouver Objet Caché, Écouter, Médecine, Occultisme, Histoire, Évaluation, Crédit, Bibliothèque). Et chaque personnage qui a une fiche offre un jet de plus : « (L'observer attentivement.) », en Psychologie, qui révèle ce que sa fiche dit de lui, ou égare.

**Les jets blancs et rouges.** Un jet blanc raté se retente à la conversation suivante (il revient dans la liste, marqué « nouvel essai », même s'il était au fond d'un fil). Un jet rouge (`rouge: true`) ne se joue qu'une fois : bousculer l'inspecteur Fleming, rattraper une pique par un trait d'esprit.

Un jet réussi ouvre des répliques ou un fil (une confidence, une piste). Un jet raté en ferme et en propose d'autres, qui suivent l'échec : le réceptionniste du Chelsea Arms refuse de bavarder, mais une demi-couronne sur le comptoir peut encore le décider. Rien n'est perdu pour toujours : ce qu'un échec a fermé peut se rouvrir plus tard (`rouvre`), et un personnage vexé (`boude`) refuse de vous recevoir quelques heures, pas davantage. Les répliques et les voix obéissent au registre des savoirs : rien n'apparaît dont on n'a pas eu vent.

**Des listes courtes.** Un sujet qui ouvre un fil se montre dans la liste par son titre, en petites capitales (« ▸ Le Chelsea Arms ») ; sa phrase se dit quand on le choisit, et le fil déroule ses trois ou quatre répliques. Six choix au plus à l'écran, le reste derrière « (Parler d'autre chose…) » ; sur un téléphone, une réplique tient sur trois lignes.

**« Suite ».** En conversation, une réponse longue arrive par morceaux de quelques phrases (environ 240 signes sur un téléphone, 400 sur une tablette), coupés entre deux phrases ; coupée au milieu d'une réplique, elle referme les guillemets et les rouvre au morceau suivant. Le bouton « Suite ▸ » (ou Entrée, ou espace) donne le morceau suivant ; les choix reviennent à la fin.

Sur un téléphone, la conversation passe en mode compact : l'image devient un bandeau qui montre le visage de l'interlocuteur, les jauges tiennent sur une ligne, et le récit garde toujours au moins un bon tiers de l'écran (ce sont les répliques qui rétrécissent et défilent). Après un choix, le fil s'arrête sur votre réplique, pour lire la réponse depuis son début, et la poignée « Vos répliques » replie la liste pour relire la conversation en entier.

**Tous les personnages parlent en répliques**, dans les quatre chapitres. Pour chacun, le moteur assemble :

- les répliques écrites à la main (`dialogues_londres.js`, `dialogues_paris.js`, `dialogues_lausanne.js`, `dialogues_prologue.js`) : les fils, les voix, les métiers, les jets, et les sujets qui n'avaient pas de bouton ;
- les sujets à bouton que ces répliques ne reprennent pas : ils deviennent des répliques d'eux-mêmes, avec les mêmes gardes que les anciens boutons (le registre, les mots entendus, les sujets épuisés). Une question se dit (« Du courrier ? »), un geste se fait (« Glisser un pourboire »), un nom s'aborde (« Parlons de Ravel ») ;
- les suites d'un sujet (ce qu'il « met sur la table ») qui ont leur bouton : après la réponse, elles deviennent les répliques suivantes, avec leurs effets. Une réplique écrite peut aussi reprendre la réponse d'une suite sans la recopier (`table: 'ravel.porte'`) ;
- un fil « Parlez-moi un peu de vous », tiré de la fiche du personnage (origine, famille, métier, guerre, croyances, peurs), ouvert par son propre sujet « lui » s'il en a un ;
- « (Ne rien dire, et attendre.) » : le personnage vous pose une question de sa fiche, et vous répondez oui ou non ;
- une voix de Psychologie, tirée de ce que la fiche dit de lui (`psy`), s'il n'en a pas d'autre.

Une réplique qui reprend un sujet en garde les gardes (sa condition, le registre des savoirs) : elle n'apparaît que quand le sujet aurait pu être proposé. Et dernier rempart, d'où qu'elle vienne : une réplique ou une voix dont la phrase nomme un savoir qu'on n'a pas (ses mots, au registre) ne se propose pas ; une voix attend qu'on en sache assez. Ce qu'une réponse apprend (`apprend`) est su dès qu'elle est dite. Un sujet qui lance un jet affiche sa compétence et sa chance (`jet: 'persuasion_mustapha'`). La liste tient sur un téléphone : au-delà de huit répliques, les moins importantes passent derrière « (Parler d'autre chose…) » ; les sujets qui comptent (ceux qui avaient un bouton, les jets, le métier) viennent en premier.

Le format est décrit en tête du bloc « les répliques » de `engine.js`. `node jeu/tools/test_dialogues_tous.js` rejoint chaque personnage de chaque chapitre là où on lui parle, à plusieurs heures et plusieurs jours, et choisit au hasard parmi ses répliques : aucun plantage, toujours une réplique, jamais deux fois la même, aucun libellé abîmé, et l'on peut toujours partir. `node jeu/tools/test_dialogues.js` parcourt les dialogues de Londres des milliers de fois : chaque réplique, fils compris, doit pouvoir être proposée, chaque jet réussi et raté, aucune réplique cachée ne doit apparaître avant d'être ouverte, et jamais deux fois la même dans la liste.

## Les dés

Un jet se joue avec deux dés à dix faces, les dizaines (ivoire, 00 à 90) et les unités (rouges, 0 à 9), qui roulent sur une table de bois sombre, sous une lampe (`des.js`). Ils sont dessinés à la main dans un canvas, sans moteur 3D : chaque dé est un trapézoèdre pentagonal (dix faces en losange, planes), tourné par quaternions, éclairé face par face, ses chiffres posés sur les faces par une transformation affine. Le lancer suit une petite physique, calculée d'avance puis rejouée : lancés vite depuis la gauche, les dés volent en tournant, retombent, rebondissent de moins en moins haut, frottent, roulent, se cognent l'un contre l'autre et contre les bords de la table, ralentissent, oscillent un instant sur leur face, puis se posent (un peu plus d'une seconde). Pour la physique, chaque dé est une boule dont la rotation suit le roulement ; chaque choc fait un clac (plus fort quand ça cogne fort), et un choc violent fait trembler la table (et vibrer le téléphone, quand il le permet). Pour s'arrêter sur le vrai résultat, le dé est tourné « dans la main » avant le lancer, d'une rotation fixe et invisible : celle qui fait que sa position finale montre la bonne face, le chiffre presque droit. Le mouvement reste exactement le même. Parmi quelques lancers calculés, on garde un de ceux qui finissent bien en vue, vers le milieu de la table, les dés séparés. Le résultat est tiré par le moteur ; les dés ne font que le montrer. Toucher la table les arrête tout de suite ; avec « réduire les animations », ils s'affichent posés.

## Le registre des savoirs : ne jamais aborder ce dont on n'a pas eu vent

Le moteur ne devine plus, à partir des mots entendus, ce que le personnage sait : il le lit dans un registre. Chaque chapitre déclare ses savoirs (`savoirs`, dans `londres.js`, `paris.js`, `lausanne.js`, `scene.js`) :

- **un savoir** : un élément de l'intrigue (« les trois morts du Chelsea Arms », « la théorie des hantises »), les expressions qui le trahissent dans un texte (`mots`), les mots du joueur qui restent sourds tant qu'il l'ignore (`concepts`), et d'où il peut venir (`par` : un autre savoir, un indice ; `quand` : un lieu connu, un drapeau). Un indice du carnet est un savoir de plein droit ;
- **ce que chaque sujet exige** (`declarations`) : `'fleming/meurtres': ['MEURTRES']`, ou `'smith/beddows': 'libre'` (la personne, le lieu, ce qu'on a sous les yeux). Un sujet, une action ou une suite qui exige un savoir n'existe pas sans lui : ni proposé, ni déclenché par ce qu'on tape. Le dernier rempart est dans `runTopic` : d'où qu'il vienne, un sujet verrouillé ne se joue pas ;
- **ce qui apprend** : un sujet ou une action (`apprend`), un lieu où l'on va, un personnage qu'on rencontre (« Randolph Alexis, pour vous servir »), un titre crié dans la rue, un journal lu (`api.apprendre`).

Ce que tape le joueur passe aussi par le registre. Un mot d'un savoir inconnu est effacé de la phrase avant qu'aucun personnage ne la lise, fiches comprises. Un sujet d'intrigue ne s'ouvre que sur un mot fort et propre à lui, entendu tel quel : un mot approché (« mort ») ou un verbe seul ne suffisent jamais. Les expressions figées sont neutralisées avant l'analyse (`IDIOMES`, dans `engine.js`) : « je suis mort de faim » veut dire « j'ai faim », « ce brouillard me tue » qu'il fatigue.

**La reprise et le doute.** Un personnage reprend en question ce qu'il ne peut pas comprendre, sans rien ajouter : « Des meurtres ? Qu'entendez-vous par là ? » (un savoir qu'on n'a pas), « Le zorglub ? Je ne connais pas. » (un mot qui n'est ni du lexique ni du français courant, d'après `dico.js`, fabriqué par `jeu/tools/dico.py`). Les mots hors époque gardent leurs réponses (« iPhone ? »). Un sujet qu'on connaît, mais évoqué de loin, le fait douter : « Vous voulez parler des meurtres du Chelsea Arms ? », et un « oui » y mène. La première fois qu'on aborde soi-même un sujet d'intrigue, il reprend parfois le mot (« Les meurtres ? Oui, effectivement. »).

**Pourquoi y aller.** Un lieu ne se propose (« Où aller ? », les boutons « Aller : … ») que si le personnage a une raison d'y aller, tirée de ce qu'il a vu ou entendu, et la raison s'affiche en petit sous le bouton : « Scotland Yard — L'inspecteur Fleming y enquête sur les trois morts du Chelsea Arms ». Chaque chapitre tient sa table (`POURQUOI`, dans `londres.js`, `paris.js`, `lausanne.js`) : pour chaque lieu, des raisons dans l'ordre, la première qui vaut l'emporte. Sans raison, le lieu ne se propose pas, mais on peut toujours y aller en l'écrivant. Le censeur relit aussi ces raisons. Une idée qui désigne un lieu (`lieu: 'stjohn'` dans les conseils) ne vient que si ce lieu a aussi sa raison parmi les destinations : l'idée et « Où aller ? » disent la même chose au même moment. Et « Aller ailleurs » n'est plus suggéré quand rien n'appelle ailleurs (`utile` sur l'action).

**Les vérifications.**

- `node jeu/tools/test_registre.js` (lancé par la compilation, qui s'arrête en cas de faute) : chaque sujet déclare ce qu'il exige, chaque savoir cité existe, chaque déclaration a sa cible, chaque mot verrouillé est au lexique. Avec `--carte`, il écrit la carte des savoirs (ce que chacun ouvre).
- `node jeu/tools/test_censeur.js [chapitre]` : le censeur. Il joue des centaines de parties par chapitre, surtout en suivant les suggestions comme un vrai joueur, depuis le début et depuis des points avancés des parties écrites, plus les parcours complets. Après chaque geste, il relit tout ce qui s'affiche (récit, répliques, documents, boutons, suggestions) : une expression d'un savoir que le personnage n'a pas encore est une fuite. Il tape aussi des phrases pièges (« je suis mort de faim », « quel silence de mort »…) à chaque personnage : aucune ne doit ouvrir un sujet d'intrigue, même quand on connaît l'affaire. Une reprise, qui ne fait que répéter les mots du joueur, ne compte pas.

## Le chapitre 2 : Paris (première partie)

`jeu/src/paris.js` : la gare du Nord, l'hôtel du Cygne, la Bibliothèque nationale, la bibliothèque de l'Arsenal, la maison de santé de Charenton et un café. On y suit le comte Fenalik de la cour de 1789 jusqu'à une cave de Charenton, puis la mort récente du directeur de l'asile. Le train de banlieue mène ensuite à Poissy, seconde partie du chapitre (ci-dessous). La trame suit la campagne ; tous les textes sont écrits pour le jeu.

- **Enchaînement.** La campagne se joue dans l'ordre, avec le même investigateur : le chapitre 2 ne s'ouvre qu'une fois Londres fini (fin normale, ou en fugitif). Le bouton « Continuer : Paris » de la fin de Londres reprend l'investigateur tel quel : santé mentale, points de vie, compétences, Mythe, possessions, argent. L'écran-titre ne propose « Chapitre 2 : Paris » qu'avec les investigateurs qui ont fini Londres sur cet appareil (enregistrés dans le navigateur) ; une sauvegarde en fichier d'une partie de Londres finie le débloque aussi, sur n'importe quel appareil. « Rejouer le chapitre » repart de l'investigateur tel qu'il est arrivé à Paris.
- **Le passé.** La fin de Londres laisse à l'investigateur un passé (`pc.passe.londres`) : la date et l'heure du départ, les indices, les documents, les gens rencontrés et quelques faits (`L.memoire` : le discours de Smith, l'imposteur démasqué, Stanley sauvé ou non, la fin en fugitif…). Paris commence le jour du départ de Victoria, sept heures quarante plus tard ; l'arrivée raconte la liste de Smith telle qu'on l'a obtenue (dictée, ou ramassée dans les cendres), les doutes nés à Londres, les cauchemars de Stanley. Un fugitif est prévenu à l'arrivée, et sa première arrestation à Paris le renvoie à Scotland Yard. L'actualité suit la date : avant le jeudi 11 janvier, on attend l'entrée des troupes françaises dans la Ruhr ; après, on en parle au passé. Le carnet garde les indices, les documents et les gens de Londres, dans leur propre section. Vérification : `node jeu/tools/test_continuite.js`.
- **La recherche.** Il faut une carte de lecteur (jet de Crédit, sinon deux jours d'attente). Chaque séance en salle prend deux à trois heures et un jet de Bibliothèque, difficile si l'on ne lit pas le français (moins de 50 %) et qu'on n'a pas engagé Rémi, l'étudiant traducteur (vingt ou cinquante francs la journée). Trois réussites mènent à l'Arsenal puis à Charenton.
- **Les horaires.** La Nationale ouvre de 9 h à 17 h (plus d'ouvrages après 16 h), l'Arsenal de 10 h à 16 h, tous deux fermés le dimanche ; Charenton de 9 h à 19 h. À la fermeture, on est mis dehors. À l'hôtel, « dormir » mène au lendemain 8 h ; en plein jour, le jeu propose de laisser passer la journée.
- **La conversation.** Les personnages de Paris ont leur fiche (`P.fiches`), leur fil d'intrigue (`P.fils`) et leurs propres répliques sur l'actualité de janvier 1923 (`CULT_PA`, dans `parole.js`).
- **Les images.** En attendant les illustrations de Paris, les décors empruntent celles de Londres (`G.PHOTO_SCENES`, à la fin de `paris.js`). Les prompts de Paris sont prêts : huit portraits (`prompts/portraits/27` à `34`) et onze décors (`prompts/paris/`), ajoutés à la fin de `plan.json`. Les décors où figure un personnage citent son portrait en référence, pour garder le même visage ; le workflow « Illustrations » ne génère que ce qui manque.
- **Vérifications.** `node jeu/tools/test_revue.js paris` (tous les lieux, à quatre moments de la semaine), `node jeu/tools/test_fin_londres.js fichier.json` (joue Londres jusqu'au train et écrit la sauvegarde de la partie finie, pour tester Paris), `node jeu/tools/test_parcours_paris.js` (soixante parties jouées de la gare au train de Poissy), `node jeu/tools/test_fuzz_paris.js` (phrases au hasard).

## Le chapitre 2, seconde partie : Poissy

`jeu/src/poissy.js` (chargé juste après `paris.js`, dans le même chapitre) : la gare, la Grand-Rue, la mairie, l'église Notre-Dame, l'auberge du Lion d'or, la maison du docteur Lorien, son jardin, les caves du comte, puis la gare de Lyon et le Simplon-Orient jusqu'à Lausanne. La trame suit la campagne ; tous les textes sont écrits pour le jeu, et tous les personnages sont fictifs.

- **L'enquête.** On retrouve la maison du comte par les actes de 1789 de la mairie (le secrétaire, M. Fauvel, se laisse convaincre par Persuasion, Crédit ou un billet ; puis un jet de Bibliothèque, difficile sans le français) ou par l'abbé Thibierge, qui connaît la légende. Le terrain est chez les Lorien. La lettre de Wellington, les signes de la maison (la main de Véronique, la cicatrice de Christian, la petite et « le monsieur à la fenêtre ») et le dîner mènent à la fouille.
- **La permission de creuser.** Les plans trouvés à la mairie la donnent au dîner ; sinon, une Persuasion (difficile sans plans, une fois par jour). Garde-fou : après une nuit chez les Lorien qui suit le cri de la petite, le docteur cède de lui-même. Personne ne reste bloqué faute d'un jet.
- **La fouille.** Six heures seul pour dégager l'escalier, trois avec les frères Pruvost, par séances de deux heures ; le récit suit le nombre de marches. Puis la porte d'acier (Force, ou les Pruvost), les cellules, la salle des roses et le Bras gauche du Simulacre (`api.piece`). Au crépuscule, une brume s'échappe avec lui.
- **L'influence du Simulacre.** Chaque pièce possédée retire 5 % aux jets d'Idée, de Connaissance et de Chance (`pc.simulacre`) ; la fiche l'affiche.
- **Le départ.** Le Simplon-Orient part de la gare de Lyon chaque soir à 22 h 50 ; la gare n'est connue qu'une fois le bras pris (un avertissement si l'on y va sans lui). À bord : le conducteur, la voiture-salon, la Cavollaro et l'air qu'elle chantera à Milan, raconté. L'arrivée à Lausanne, 6 h 45, termine le chapitre, et ouvre le chapitre 3.
- **Les anciennes sauvegardes.** Une partie de Paris finie dans l'ancienne version (fin au départ pour Poissy) reprend à la gare de Poissy (`scene.reprise`).
- **La musique.** Deux ambiances de Yoann (Suno), découpées et bouclées sans couture par un fondu enchaîné de six secondes entre la fin et le début : « Cave Field Recording » pour les caves et la salle des roses (`cave`), « 1920 Wagon » pour la voiture-salon du Simplon-Orient (`salon`), dans `audio.js`. Les autres lieux reprennent un morceau existant en attendant les leurs : l'attente pour la campagne, la maison qui respire chez les Lorien, le train à la gare de Lyon.
- **Les images.** Huit portraits (`prompts/portraits/38` à `45`, sans portrait de l'enfant) et quatorze décors (`prompts/poissy/`), générés le 16 novembre (0,74 $) et intégrés (`photos_v2.js`, `art_portraits.js`, cadrage dans `cadrage.json`) ; la voiture-salon cite le portrait de la Cavollaro en référence. Si une illustration manquait, le décor emprunterait une image voisine (`REPLI`, à la fin de `poissy.js`).
- **Vérifications.** `node jeu/tools/test_parcours_paris.js` (soixante parties de la gare du Nord à Lausanne), `node jeu/tools/test_fuzz_poissy.js` (phrases au hasard, à quatre étapes de Poissy), `node jeu/tools/test_reprise_poissy.js` (anciennes sauvegardes et rechargements à Poissy et dans le train), `node jeu/tools/test_revue.js paris` (tous les lieux, Poissy compris).

## Le chapitre 3 : Lausanne

`jeu/src/lausanne.js` (la ville, l'horloge du meurtre, le train du lendemain) et `jeu/src/lausanne_reve.js` (la Lausanne du rêve, le procès, le déjeuner du duc). La trame suit la campagne ; tous les textes sont écrits pour le jeu. Le duc des Esseintes vient d'*À rebours* (1884, libre de droits) ; les autres personnages sont fictifs, et personne de réel n'est nommé (la conférence de Lausanne n'est qu'un décor).

- **L'arrivée.** Le chapitre s'ouvre le matin où Paris s'est fini, à 6 h 45, et hérite de `pc.passe.paris` : la lettre des Lorien, les billets de la Scala, le bras. Tout le monde a une raison de descendre : le billet retenu par Smith prévoyait une halte. Sans la lettre, une petite annonce d'Edgar dans la gazette mène à la rue Saint-Étienne.
- **La journée.** Le porteur Jean-Claude, l'hôtel des Alpes, la boutique Wellington (Edgar reçoit de 9 h à 16 h). Le thé à l'étage, William qui écrit dans son carnet (un personnage muet écrit ce qu'il dit : `npc.muet`, dans le moteur), puis le duc sonne, et propose la visite : la cathédrale et le chevalier sans mains, le musée et la bibliothèque, le Signal, le Chat Noir. Le club de sept heures et demie ; Max, ses trois heures d'histoire, l'addition.
- **L'horloge du meurtre.** 18 h : Edgar s'endort avec la drogue du duc. 18 h 20 : le duc entre. 18 h 45 : tout est fini. Qui est là à temps l'empêche : déjà dans la boutique à 18 h 20 (le duc repart), ou entré derrière lui avant 18 h 30 (on le surprend au chevet d'Edgar). Entre 18 h 30 et 18 h 45, William et Edgar peuvent encore être soignés (Premiers soins, Médecine). Les deux frères sauvés, Edgar se réveille à 22 h avec le vrai rouleau, ou l'apporte à la gare le matin.
- **La nuit.** La porte entrouverte, la pluie, l'interrupteur dans le noir, la cuisine, la chambre, les indices (le journal, le reçu, la fiole verte, le faux sous le lit, la piqûre du bras droit, « DUC » écrit dans le sang). Une porte laissée ouverte fait venir la police au bout de vingt minutes : fuir par l'arrière-cour, ou s'expliquer (Crédit ; un échec coûte la nuit au poste, pas la partie).
- **La maison du duc.** Rue du Pré, trouvée en suivant le duc, par le guet, par Max ou par la fiche de prêt d'un livre interdit. Une porte sculptée qui enferme des âmes de suicidés (Santé mentale), et qui ouvre, en chair et en os, sur la ville du rêve.
- **Le rêve.** La fiole verte, bue à l'hôtel, à la boutique ou dans le train (le train aux stores baissés, la porte clouée, la plaine de cendre). Sept présages qui annoncent la suite de la campagne, la cloche, la place de la Palud, le Prince.
- **Le procès.** Une scène qui prend toute la parole (`scene.capture`, dans le moteur) : trois accusations, et le joueur plaide avec ses mots, en « Dire » ou en « Agir ». Chaque plaidoirie est notée de 0 à 4 selon ses arguments (il dormait, le Prince est étranger lui-même, savoir n'est pas un crime, la pitié, la justice…), puis un jet de Persuasion ajoute un point. Seuil : 7. Pour qui ne veut pas écrire, trois arguments tout faits par accusation (2, 1 ou 0 point). Réfléchir donne une piste par accusation. Gagner, c'est fuir avec Edgar jusqu'à l'ours éventré, et le rouleau ; perdre, c'est se réveiller les mains vides.
- **Le Simplon.** Brigue sous la neige, le tunnel, puis le duc au wagon-restaurant : le faux rouleau (il ne l'a jamais vu), le vrai (on garde la traduction), ou le refus (une menace, une main flétrie, puis la police à Domodossola, sauf si l'on a fait sa déposition à Lausanne). Il disparaît avec sa chaise. Milan vers 13 h ; un rouleau gagné rend 1D6 de Santé mentale, les Wellington sauvés 1D4.
- **La culture de la ville.** Un chapitre peut dire ce qu'on répond chez lui aux banalités (`scene.culture`, lu par `parole.js` avant la culture de Paris) : le brouillard du lac, la conférence, le franc suisse, la fondue. Le carnet d'idées de Lausanne (`idees.js`), la fin par la folie (l'asile de Cery) et les soins (un aliéniste de l'avenue de Rumine) sont branchés.
- **Les images.** Les vingt décors de Lausanne, du rêve et du Simplon, huit portraits (46 à 53) et la façade de l'hôtel de police sont générés et inscrits dans `photos_v2.js` (lampes et pluie relevées, cadrage) et `art_portraits.js`. Un décor sans image propre emprunte toujours une image voisine (`REPLI`, à la fin de `lausanne.js`). Les sons à venir : brume et cloches, le guet de nuit, la musique du rêve.
- **Vérifications.** `node jeu/tools/test_parcours_lausanne.js` (180 parties, dix façons de jouer : le procès plaidé ou en boutons, le sauvetage, la filature, le silence, les refus, la porte du duc, le rêve à l'hôtel, l'arrivée tardive), `node jeu/tools/test_fuzz_lausanne.js` (phrases au hasard à sept étapes), `node jeu/tools/test_revue.js lausanne` (21 lieux, cinq heures de la journée).
- **Trois règles générales du moteur, trouvées en route.** La formule de salut suit l'heure (« Bonne soirée » le soir), mais plus « nous passerons une bonne soirée », qui parle d'un moment. Les phrases de répétition (« Vous regardez encore… ») gardent leurs jetons accordés (`{e}`), à toute santé mentale. L'esprit qui s'égare (au bord du gouffre) ne vole plus un geste au milieu d'une scène décisive.

## Le chapitre 4 : Milan

`jeu/src/milan.js` (la ville, l'arrivée, la voix de minuit, les savoirs), `jeu/src/milan_pnj.js` (les treize personnages, leurs fiches, leurs fils), `jeu/src/milan_scala.js` (la Scala, la filature de Greco, la première acte par acte, le départ) et `jeu/src/dialogues_milan.js` (les répliques). La trame suit la campagne ; tous les textes sont écrits pour le jeu, les personnages sont fictifs, et l'air d'Aïda (Verdi, 1871) est libre de droits.

- **L'arrivée.** Le chapitre s'ouvre à Milan vers 13 h 15, le jour où Lausanne s'est fini, et hérite de `pc.passe` (Paris et Lausanne) : les billets de la Scala, les chambres promises par Caterina, l'air entendu dans le train, le bras, le rouleau. La gare en travaux, Tonio le porteur, un milicien qui regarde les valises.
- **La disparition.** Caterina est sortie de l'hôtel de l'Octogone l'avant-veille, à onze heures du soir, sans manteau. Sa suite (les roses sans carte, la partition annotée, la carte « A. F. »), le Corriere (la « malédiction du costumier »), le portier de la Scala qui l'a vue partir au bras du commendatore (Persuasion, Baratin, Intimidation, un billet pour le chat, ou la promesse d'anonymat du journaliste).
- **La voix de minuit.** Les deux premières nuits, à minuit, un vieil homme maigre chante l'air du Nil sous la coupole de la Galleria, avec la voix de Caterina, un caméléon sur l'épaule. Endormi à l'hôtel, on est réveillé ; dans la Galleria, on peut le suivre jusqu'à sa voiture, l'interpeller, ou rester dans l'ombre.
- **La Scala.** L'entrée des artistes, le régisseur (un laissez-passer pour les amis de Caterina, ou une raison : Crédit, Persuasion, le métier), le dédale des décors (Volonté, Santé mentale), l'atelier et ses sept mannequins de Paris : le septième pèse le poids d'un homme, porte l'armure de Radamès, et qui le touche se réveille avec une éruption en damier. Les sacs de sable tombent quand le chauffeur est dans la maison.
- **Le vieil homme au caméléon.** Arturo Faccia, sur les toits du Duomo au coucher du soleil : la peau, les mues, saint Barthélemy. Il sent le bras de Poissy dans vos bagages, et nomme pour la première fois les Frères de la Peau. Benito, son chauffeur, vient le chercher.
- **Greco.** La filature où dort le chauffeur, trouvée en suivant la voiture (Chance), par la questure, ou par l'annuaire des soieries de Brera (les mêmes portraits gravés à soixante ans d'écart). Les patrons de parchemin, la lettre des Frères de Trieste, et Caterina : vieillie, sans voix, amnésique, avec des yeux de trente ans. Le jour, la filature est vide ; la nuit, le chauffeur part chercher son maître à minuit.
- **La première.** Le jour même, la Scala annonce le retour de la Cavollaro : c'est Faccia, avec son visage et sa voix. La première se joue à l'horloge (quatre actes, le triomphe à 21 h 10, l'air du Nil à 22 h 20). Caterina tirée de la loge quatorze (une ruse, le triomphe qui distrait le gardien, une ouvreuse, ou Benito lui-même s'il doute), conduite en coulisses ou par la fosse, reprend sa voix à la gorge de Faccia sur la scène. Sans elle, l'air du Nil s'accomplit et elle meurt dans sa loge ; sans le Torse dans la maison (Bassi devenu allié, un cri au feu), le rite échoue.
- **Le Torse.** Le mannequin s'emporte dans la confusion (Force, Orientation pour fuir par les coulisses), ou à Greco le lendemain, chez un Faccia retrouvé vidé de son sang : Fenalik veille. Ouvert à l'hôtel, il donne la deuxième pièce du Simulacre (l'influence double). Une malle, la douane (Évaluation ou Baratin, sinon une liasse de lires), Maria Stagliani en deuil sur le quai, et le Simplon-Orient part pour Venise avec cinq heures de retard.
- **Les règles du temps.** Mussolini gouverne depuis octobre : chemises noires (une patrouille la nuit, qu'on peut ignorer), passeports au registre, armes à déclarer à la questure. La culture de la ville (`scene.culture`), le carnet d'idées (`idees.js`), la folie (l'asile de Mombello) et les soins (un aliéniste de la via Manzoni) sont branchés. Les images de Milan sont générées et branchées : seize décors (`illustrations/prompts/milan`), quatorze portraits (54 à 67) et la questure, avec leurs lampes et leur cadrage. Le quai du départ, sous la neige, remplace la gare quand Maria y attend ; Caterina a son portrait vieilli tant qu'elle n'est pas rendue à elle-même, la fausse Caterina le sien. Une image qui manquerait retombe sur sa voisine (`REPLI`). Trois prompts ont été reformulés après un refus du filtre d'OpenAI (la gare, Ottone, Caterina vieillie).
- **Vérifications.** `node jeu/tools/test_parcours_milan.js` (108 parties, neuf façons de jouer : tout, Greco, la loge, Caterina laissée à son sort, le vol du mannequin, la première manquée, l'étranger sans billets, le prudent, le départ précipité), et Milan dans le censeur, le registre et le test de tous les personnages.

## Quand le jeu ne comprend pas : la méthode

Chaque incompréhension signalée en jeu se corrige en quatre temps, pour qu'elle ne revienne pas, ni ailleurs, ni dans les chapitres à venir :

1. **Reproduire** la phrase exacte, au même endroit, dans le même état de la partie.
2. **Trouver la règle générale** qui a manqué (une famille de phrases, pas cette phrase-là) et la corriger dans le moteur (`engine.js`), jamais par une exception dans un chapitre.
3. **L'ajouter au corpus** (`CORPUS`, dans `jeu/tools/test_incomprehensions.js`) : la phrase, l'endroit, ce qu'on attend, la règle. Elle y est rejouée telle quelle et sous ses variantes (sans accents, en minuscules, « je demande » ou « demander »…).
4. **Écrire une sonde** quand c'est possible : la même famille de phrases, fabriquée et jouée dans tous les lieux de tous les chapitres (questions indirectes, « dehors », but d'un déplacement…). Les sondes parcourent `CHAPTERS` : un chapitre nouveau est sondé sans rien ajouter.

Le même test vérifie le lexique : chaque nom se relit par son propre libellé (« la gare de Lyon » doit donner la gare de Lyon), et il compte les mots que deux concepts se disputent. C'est ainsi qu'il a trouvé les squelettes de Poissy, que les cellules avaient pris aux ossements. Règles déjà acquises : une question indirecte n'est pas un récit ; le but d'un déplacement sans destination est le geste ; « dehors » veut dire sortir ; « trouver » veut dire chercher ; « un homme à moustache » désigne quelqu'un ; un pluriel se lit comme son singulier (« les plans ») ; une entrée de plusieurs mots se lit dans la phrase (« gare de Lyon ») ; un nom qu'un verbe occupe déjà se lit après un article (« le dîner »). Vérification : `node jeu/tools/test_incomprehensions.js` (avec la batterie habituelle).

### Ce que la première batterie du testeur IA a appris (17 novembre)

Trois parties depuis Londres et deux depuis Paris, 400 tours chacune, pour 1,95 $. Aucune n'est allée au bout : les joueurs tournaient en rond, et ce qui les bloquait était presque toujours une règle générale du moteur. Règles ajoutées :

- **Chaque bouton se tape.** Le libellé d'une action, tapé tel quel, conjugué (« je cherche le comte Fenalik ») ou recopié avec son numéro (« 1. Aller : votre hôtel »), désigne son action. Une partie du libellé (« je lis les dossiers ») vaut des mots-clés. Il passe avant les improvisations et les mots du méta-jeu (« objets »). Même chose pour les sujets proposés dans une conversation, et pour les suites de la table (« Prendre le pain », « Thèse ? »). Sonde : tous les boutons de tous les lieux, avec leurs variantes.
- **Un lieu nommé avec un verbe de mouvement** : on y va, et le reste de la phrase dit pourquoi (« je me rends au Chelsea Arms, décidé à découvrir qui occupe la chambre 14 »). « Aller quelque part et y faire quelque chose » fait les deux gestes, le second sur place. Depuis un endroit dont on ne part pas comme ça (le banquet), on dit « pas d'ici, pas maintenant », avec la sortie possible.
- **Les moments ne sont pas des choses** : « dormir jusqu'à huit heures », « attendre le matin », « dormir jusqu'à lundi » choisissent la bonne façon de laisser passer le temps. « Attendre le soir devant le salon de Mrs Vane » y conduit d'abord. « Je m'allonge sur le lit » veut dire dormir.
- **En conversation**, un geste fort tapé avec « Agir » (« je dors », « lire les journaux ») fait quitter la conversation pour le faire. Avec « Dire », « je prends congé et je me rends au British Museum » ou « je vais me coucher » prennent congé puis le font. Un ordre à l'infinitif n'est pas une parole.
- **Les longues questions** : on répond au morceau qui accroche un sujet (« qui occupait la chambre 14, quand la police est-elle arrivée… »), de préférence un sujet qui a encore quelque chose à dire. Une question polie use moins la patience qu'une incongruité.
- **On s'adresse à la bonne personne** : « Docteur Leroux, … » parle à Leroux, même quand l'action de la secrétaire cite son nom. « Je demande la chambre 14 à la réception » s'adresse à la réception.
- **Cohérence** : un personnage ne nie pas connaître ce qu'il vient lui-même de dire ; un nom commun n'est pas un nom propre inconnu (« Paierai ? Connais pas ») ; « Bonne journée » devient « Bonne soirée » le soir ; quelqu'un qu'on ne peut pas aborder maintenant (le buraliste, rideau baissé) n'est pas listé parmi ce qu'on voit, et on dit pourquoi au lieu de « Vous parlez dans le vide ». « Sans l'ouvrir » n'ouvre pas.
- **Réfléchir à Paris et à Poissy** souffle maintenant une piste concrète à chaque étape, comme à Londres (et « je réfléchis », tapé, fait le jet). Vérification : `node jeu/tools/test_conseils.js`.

Deuxième batterie, même format (1,96 $). Le début de Paris est passé de 175 tours sans indice à 45 dans une partie ; une autre partie de Paris est allée jusqu'aux fouilles de Poissy. Ce qu'elle a encore appris :

- **Un vrai bug de moteur** : les jets improvisés (Réfléchir, Écouter, Trouver Objet Caché sur place, jets sociaux) se résolvaient dans la première partie qui les avait lancés. Cela touchait le testeur, qui joue plusieurs parties à la fois, mais aussi un joueur après « Rejouer le chapitre » ou au chapitre suivant. Ils se résolvent maintenant dans la partie qui les lance. Vérification : `node jeu/tools/test_parties_paralleles.js`.
- « Regagner son hôtel », « se glisser dans le couloir », « l’hôtel Chelsea Arms » (le Chelsea Arms, pas son propre hôtel), « profiter d’un moment d’inattention pour monter… », « attendre le soir devant le salon de Mrs Vane » (on s’y rend d’abord).
- Un trajet qui ressemble au précédent n’est plus remplacé par « Même résultat qu’à l’instant ».
- Une suite de la table dont on a eu toutes les réponses n’est plus récitée une deuxième fois, et quitte les suggestions.
- « Je suis chargé d’enquêter » n’est pas un métier qu’on prétend ; « Médecin ? » garde ses accents ; après « Voyons. », la phrase garde sa majuscule.
- Au guichet de la Nationale, un vrai titre (« je suis médecin ») vaut recommandation : « les titres ouvrent les portes, ici ».
- Le réceptionniste du Chelsea Arms reconnaît la clé de la chambre 14 ; la chambre est au troisième, partout.

## Les horaires

Les lieux et les gens ont des heures (`PLACES` et `DISPO`, dans `jeu/src/londres.js`) : le British Museum ferme à 20 h et le dimanche, l'ambassade le week-end, la pension de Stoke Newington dort la nuit ; les inspecteurs rentrent chez eux à 20 h, le buraliste ferme à 20 h et le dimanche, le laitier ne passe qu'à l'aube. Les boutiques sont ouvertes de 8 h à 20 h, sauf le dimanche ; les crieurs de journaux se taisent la nuit ; les billets se réservent de 9 h à 19 h (si l'on insiste, on attend l'ouverture). Vérification : `node jeu/tools/test_horaires.js`.

## Les personnages absents ne parlent pas

Un verrou dans le moteur empêche toute réplique d’un personnage qui n’est pas là. Un personnage est là si on lui parle, si on peut lui parler à cet endroit, s’il fait partie du décor, ou si sa fiche déclare ses lieux (`lieux: ['stoke']`). Quand un personnage entre en scène le temps d’un événement (Beddows qui ouvre la porte, les passagers du train fantôme), le scénario l’annonce avec `api.arrive('beddows')`. Quand on change de lieu, la conversation en cours s’arrête. Si une réplique est bloquée, elle n’est pas affichée ; les tests automatiques comptent ces blocages pour qu’on corrige le scénario. Celui qui met fin à un entretien (« Cet entretien est terminé ») est toujours compté comme présent pour sa dernière réplique.

## Les déplacements et les suites de gestes

En pleine conversation, « je me rends au 31, Gordon Square », « aller chez le professeur Smith » ou « je franchis le soufflet » font quitter la conversation et partir. « Je m’approche de l’agent et lui demande… » ou « j’interroge l’agent » s’adressent à la personne nommée, si elle est là. « Je dors jusqu’à l’aube, puis je prends un taxi pour St John’s Wood » fait les deux gestes, l’un après l’autre. « J’attends jusqu’à 21 h » fait passer le temps. Ce qu’on porte sur soi (la valise de Beddows) est toujours à portée de main.

## L'humeur des personnages

Quand on dit n'importe quoi à un personnage, qu'on l'insulte ou qu'on lui parle d'objets qui n'existent pas encore (un iPhone, Google, des euros…), il réagit selon son caractère (`jeu/src/humeur.js`) :

- **Les absurdités** : il ne comprend pas, cherche une raison (« Vous avez bu ? »), conclut que vous perdez la tête, s'agace, puis passe à l'acte si vous insistez.
- **Les insultes** : il essaie d'abord de vous calmer, vous avertit, vous menace, puis sévit. Un policier vous arrête (au bout de trois arrestations, c'est la prison), un costaud frappe, une dame gifle, un concierge vous fait raccompagner.
- **Les personnages faibles** (serveur, réceptionniste, laitier…) cessent de répondre tant que vous ne redevenez pas raisonnable. Ils menacent ensuite de prévenir un supérieur ou la police, puis le font : une plainte arrive à la police, et un agent finit par vous trouver.
- **Les mots d'un autre siècle** : le personnage répète le mot tel que vous l'avez écrit, s'en étonne, s'en méfie, puis vous croit dérangé.

Plusieurs phrases d’un coup reçoivent plusieurs réponses, dans l’ordre (« T’es con ou quoi ? Où est passé le barman ? »). Un personnage insulté répond du bout des lèvres, puis ne répond plus sans excuses. Un compliment déclenche un jet de Charme : réussi, le personnage vous a à la bonne pour la journée (dé bonus à vos jets sociaux avec lui) ; s’il vous en veut, c’est un dé de malus. Des excuses font retomber la tension. Un même personnage ne dit jamais deux fois la même phrase. La vérification se lance avec `node jeu/tools/test_humeur.js`.

## Les illustrations dans le fil

En plus de la grande image du haut, le fil de la partie montre le décor quand on arrive quelque part, et le portrait d'un personnage quand il prend la parole pour la première fois (ou quand on change d'interlocuteur). Sur téléphone, clavier ouvert, la grande image sort de l'écran : celles du fil restent sous les yeux. L'image choisie est notée sur l'entrée du journal (`img`, `pt`), pour qu'une partie rechargée retrouve les mêmes. C'est dans `jeu/src/ui.js` (`vueDe`). Une image ne s'ajoute dans le fil que si l'image d'en-tête n'est pas à l'écran (sur iPhone, quand le clavier est ouvert) ; sinon, c'est l'en-tête qui change, sans doublon.

## La pluie

La pluie n'est plus un bruit blanc filtré : c'est un enregistrement, `audio/pluie.mp3` (branche `gh-pages`), fait des quatre pluies de « Rain (loopable) » de Ylmir, sur OpenGameArt, sous licence CC0 (aucune obligation, le crédit est une politesse). `jeu/tools/pluie.sh` refait le fichier à partir des quatre MP3 d'origine : niveaux rapprochés, fondus enchaînés, une boucle d'environ deux minutes. Dans le jeu (`jeu/src/audio.js`), la fin de l'enregistrement se fond dans son début, pour une boucle sans couture ; on entre dans la boucle à un endroit pris au hasard ; le volume par lieu est celui d'avant, et le niveau moyen a été réglé sur celui de l'ancien son. Si le fichier manque ou ne se charge pas, l'ancien bruit blanc reste en secours. Le grondement du train et le claquement des rails restent synthétisés.

## La disposition sur iPad en paysage

Sur un écran large en paysage (iPad, ordinateur : au moins 960 × 600), l'image du lieu ou du personnage remplit tout l'écran, et le récit, les suggestions et la saisie flottent dans un panneau sombre à droite ; les jauges et le nom du lieu restent sur l'image, à gauche. Le téléphone et l'iPad en portrait gardent l'image en bandeau au-dessus du récit.

L'image (2,4:1) couvre toute la hauteur et déborde en largeur. On la décale pour que son point d'intérêt (le personnage, ou ce qui compte dans la scène) tombe au milieu de la partie libre de l'écran. Ce point est relevé à la main, image par image, dans `illustrations/cadrage.json` ; pour une image qui n'y est pas encore (celles de Paris, tant qu'elles ne sont pas générées), le prompt le donne (« in the left third », « in the right third »), sinon c'est le milieu. `jeu/tools/cadrage.py` en tire la table `PHOTO_CADRAGE` de `photos_v2.js` : à relancer après avoir complété `cadrage.json`. À chaque nouvelle image, un lent glissement (2,6 s) montre qu'elle est plus large que l'écran ; on la fait glisser au doigt (ou au pavé tactile), dans les limites de l'image ; un double tap la recadre ; la suivante repart de son cadrage. Les illustrations ne s'ajoutent plus dans le fil dans cette disposition, puisque l'image est toujours à l'écran.

## Plein écran

Sur ordinateur et Android, le jeu passe en plein écran quand on quitte l'écran-titre (le navigateur n'accepte qu'après un geste du joueur) ; le menu permet de le désactiver. Sur iPhone et iPad, Safari ne l'accorde pas à une page où l'on tape du texte : l'écran-titre conseille d'ajouter le jeu à l'écran d'accueil (Partager, puis « Sur l'écran d'accueil »). Il s'ouvre alors toujours sans les barres de Safari, avec son icône (`manifest.webmanifest`, `img/icone-*.png`, branche `gh-pages`). Dans l'aperçu de Claude, c'est le bouton d'agrandissement de l'application qui fait office de plein écran.

## La musique

Vingt morceaux de Yoann, en fondu enchaîné (`TRACKS`, `MUSIC` et `musicFor`, dans `jeu/src/audio.js`). Un morceau peut avoir plusieurs versions : le jeu en tire une au hasard chaque fois qu’il reprend. Un lieu qui a sa musique la garde :

- « Midnight Train Whispers » : l’écran-titre, le wagon-restaurant, les gares (Victoria, gare du Nord) ;
- « Something in the Water » : le soufflet et les voitures-lits du prologue, là où coule l’eau ; la Tamise, en alternance avec « The Deep Ones Sing » ;
- « Stillness Before the Surge » : les chambres d’hôtel, à Londres et à Paris, et le champ au petit matin, après le train fantôme ;
- « Static in the Dark » : Cheapside, la boutique de Makryat, la chambre de Stanley, le Chelsea Arms ;
- « Gothic Drone » : la salle de lecture du British Museum, les archives du Daily Courier, la Bibliothèque nationale, l’Arsenal ;
- « Gothic Shadows » : l’église St George, le salon de Mrs Vane, la maison de Smith ;
- « Abyssal Static » : les voitures du train fantôme ; « The Call from the Deep » : son retour vers l’Angleterre ;
- « Mechanical Dissolve » : le compartiment 7 et la cave d’Arthur Butter ;
- « The House That Breathes » : la maison de santé de Charenton.

Ailleurs, la musique suit la santé mentale : « Rumble in the Haze » tant que l’investigateur est lucide ou troublé, « The Deep Ones Sing » ou « The Call from the Deep » quand il devient fragile, « Abyssal Static » partout quand il est au bord du gouffre. Les fichiers sont réencodés à 96 kb/s, à un niveau sonore commun, sans pochette.

L’écran d’accueil reste sans musique : son image, en format cinéma, prend toute la largeur quand l’écran est à l’horizontale (en 4:3 à la verticale). Le son démarre avec la partie. Sur iPad ou iPhone, seul un toucher relâché compte comme un geste : en jeu, le premier `pointerup`, `touchend`, `click` ou `keydown` relance le son ou le morceau si le navigateur l’avait refusé.

## Les bruitages

Les bruitages passent peu à peu du son synthétisé à l'enregistrement libre de droits. Sont faits : la porte qui se referme quand on change de lieu, et la page qu'on tourne quand un indice entre au carnet (trois variantes chacune, tirées au hasard, jamais deux fois la même de suite, à une hauteur légèrement différente). Ils viennent du lot « RPG Audio » de Kenney (kenney.nl), sous licence CC0. `jeu/tools/bruitages.sh` refait les fichiers `audio/sfx/*.wav` (branche `gh-pages`) à partir des `.ogg` d'origine. Dans `jeu/src/audio.js`, la table `BRUITS` associe un geste à ses fichiers ; un geste sans fichier garde son son synthétisé. Les dés viennent d'un enregistrement fourni par Yoann (« dry dices », trois lancers découpés en `des1.wav` à `des3.wav`, mono, 44,1 kHz, avec un court fondu) : un des trois au hasard à chaque jet. Le train vient d'un enregistrement de wagon en marche fourni par Yoann (`audio/train.mp3`, près de deux minutes, bouclé sur place par un fondu de trois secondes, comme la pluie) : il joue sous la musique dans les scènes de train (le prologue, le train fantôme de Londres, le Simplon-Orient), à un niveau réglé lieu par lieu (`TRAINV`, dans `audio.js`), et y remplace le grondement synthétisé et les claquements réguliers. Ailleurs (les villes, les gares), le grondement synthétisé reste, très bas. Reste synthétisée pour l'instant : la perte de santé mentale.

## Les sauvegardes

La partie s’enregistre toute seule dans le navigateur après chaque geste (bouton « Continuer » à l’écran titre). Pour garder plusieurs parties ou faire des essais, le menu propose « Enregistrer dans un fichier » (un fichier `.json` nommé d’après le chapitre, l’investigateur et l’heure du jeu) et « Charger un fichier de sauvegarde ». L’écran titre a aussi « Charger une sauvegarde ». Un fichier se recharge sur n’importe quel appareil. Dans la visionneuse de Claude, l’enregistrement passe par sa fenêtre de confirmation.

## La version en ligne (GitHub Pages)

La branche `gh-pages` contient le jeu prêt à jouer : `index.html`, les images et la musique. Une fois GitHub Pages activé sur cette branche, le jeu est à l’adresse https://distortedimages-code.github.io/express-de-minuit/ . Chaque nouvelle version du jeu y est recopiée.

## Le testeur IA

Le workflow **Testeur IA** fait jouer ChatGPT à des parties entières du jeu, qui tourne sans écran sur les serveurs de GitHub (sources dans `jeu/src`). À chaque tour, le modèle lit ce que le jeu vient d'écrire et ce que montre l'écran (lieu, heure, carnet, boutons). Il répond comme un joueur : `AGIR : …` pour un geste, `DIRE : …` pour une réplique, ou `BOUTON n`. Il joue selon un profil : méthodique, bavard, absurde, menteur, pressé, ou qui fait des fautes de frappe.

- **Jusqu'au bout** : un chapitre fini enchaîne sur le suivant avec le même investigateur, comme dans le jeu (Londres, puis Paris et Poissy). On peut aussi partir directement de Paris ou du prologue (option « Chapitre de départ »).
- **Relecture** : à la fin, le modèle relit toute la transcription, par morceaux. Il relève les incompréhensions, les incohérences, les blocages, les sorties de rôle, les répétitions et les fautes.
- **Filtres automatiques gratuits**, branchés sur le moteur :
  - les réponses génériques « pas compris » ;
  - les conversations closes à bout de patience ;
  - les personnages qui parlent alors qu'ils sont absents ;
  - les plantages ;
  - 40 tours sans aucun progrès (le joueur tourne en rond) ;
  - les réponses répétées.
- Six parties se jouent en même temps.
- Par défaut, c'est une **simulation gratuite** : des actions tirées au hasard, aucun appel à OpenAI.
- En réel, le **plafond** arrête tout dès que la dépense estimée l'atteint. Avec `gpt-5.6-luna`, une partie de 500 tours coûte environ 0,50 $.
- Les transcriptions, le rapport et les données de chaque tour (`partie_*.json`) sont publiés sur la branche `tests-ia`, dans un dossier par lancement. Claude les y récupère pour corriger le jeu. Ils sont aussi joints au lancement (section « Artifacts »).
