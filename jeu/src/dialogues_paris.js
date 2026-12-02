/* Les répliques de Paris et de Poissy (format : engine.js, « les répliques » ; exemples : dialogues_londres.js).
   Les sujets à bouton de chaque personnage deviennent des répliques d'eux-mêmes (et leurs suites à bouton aussi) ;
   on écrit ici ce qui manque : les sujets sans bouton, les suites qui n'en ont pas, les fils, les voix, les métiers. */
(function (G) {
  'use strict';
  var C = G.CHAPTERS && G.CHAPTERS.paris; if (!C) return;
  var jour = function (api) { return Math.floor(api.s.min / 1440); };
  var argent = function (n) { return function (api) { return (api.s.money || 0) >= n; }; };

  // ---------------------------------------------------------------- M. Blain, le gérant de l'hôtel
  C.npcs.gerant.adieu = '« Merci, monsieur Blain. »';
  C.npcs.gerant.voix = [{ comp: 'Psychologie', seuil: 45, dit: 'Il récite son anglais comme un compliment appris par cœur. Mais quand il dit « le professeur Smith », sa voix se casse un peu : il l’aimait bien, ce client qui laissait des cendres partout.' }];
  C.npcs.gerant.dialogue = [
    { id: 'smith', garde: true, sujet: 'smith', theme: 'le professeur Smith', suite: [
      { id: 'douze', ton: 'relancer', dit: '« La 12, sur la cour ? »', r: '« Elle donne sur la cour, au calme. Il disait qu’on y entendait l’horloge du Palais-Royal compter ses nuits blanches. »' },
      { id: 'pourboires', ton: 'humour', dit: '« Des pourboires de prince ? Ça lui ressemble. »', r: '« Un louis pour une tasse de chocolat, {m}. Le garçon d’étage l’appelait « Milord ». Lui riait : il disait qu’il était fils de pasteur. »' }
    ] },
    { id: 'charenton', garde: true, dit: '« Que savez-vous de Charenton ? »', sujet: 'charenton', theme: 'Charenton', suite: [
      { id: 'sade', ton: 'relancer', dit: '« Le marquis de Sade ? »', r: '« Le marquis y montait des pièces de théâtre avec les fous, {m}. Le Tout-Paris venait applaudir. Drôle d’époque. Drôle de maison. »' },
      { id: 'encore', ton: 'relancer', dit: '« Et le directeur, dont parlent les journaux ? »', sujet: 'charenton' }
    ] },
    { id: 'fenalik', garde: true, dit: '« Le nom de Fenalik vous dit quelque chose ? »', sujet: 'fenalik' },
    { id: 'm_medecin', metier: 'medecin', dit: '« Vous avez un médecin de quartier à me recommander, monsieur Blain ? Simple curiosité de confrère. »',
      r: '« Le docteur Morel, rue de Valois. Il soigne les rhumes des ministres et les gueules de bois des poètes. » Il baisse la voix. « Les deux se confondent souvent, à Paris. »' }
  ];

  // ---------------------------------------------------------------- M. Gaudry, au secrétariat de la Nationale
  C.npcs.gaudry.adieu = '« Merci, monsieur. »';
  C.npcs.gaudry.voix = [{ comp: 'Psychologie', seuil: 50, dit: 'Un homme qui dit non par principe, et oui par lassitude. Il suffit d’être plus patient que lui. Ou mieux recommandé.' }];
  C.npcs.gaudry.dialogue = [
    { id: 'carte', garde: true, sujet: 'carte', jet: 'credit_carte', theme: 'la carte de lecteur', suite: [
      { id: 'consul', ton: 'relancer', dit: '« Et une lettre de mon consul ? »', r: '« Comptez une semaine. Deux, avec les fêtes. Les consulats ne se pressent pas pour la science, {m}. »' }
    ] },
    { id: 'fenalik', garde: true, dit: '« Je cherche tout ce qui concerne un certain comte Fenalik. »', sujet: 'fenalik' },
    { id: 'horaires', ton: 'relancer', dit: '« Vous fermez à quelle heure ? »', sujet: 'horaires' },
    { id: 'm_professeur', metier: ['professeur', 'archeologue', 'ecrivain'], ton: 'flatter', dit: '« J’ai lu votre catalogue des manuscrits. Un travail admirable. »',
      r: 'Les lorgnons glissent d’un millimètre. « Vous l’avez lu ? Personne ne le lit. » Il tire un formulaire, presque à regret. « Remplissez ceci. Je verrai ce que je peux faire. »', humeur: 1 }
  ];

  // ---------------------------------------------------------------- Rémi Vangeim, l'étudiant traducteur
  var remiLibre = function (api) { return !!api.flag('remiVu') && api.flag('remiJour') !== jour(api); };
  C.npcs.remi.adieu = '« À plus tard, Rémi. »';
  C.npcs.remi.dialogue = [
    { id: 'travail', garde: true, sujet: 'travail', cond: function (api) { return !api.flag('remiVu'); } },
    { id: 'cinquante', toujours: true, cond: remiLibre, ton: 'affirmer', dit: '« Cinquante francs, et vous cherchez avec moi jusqu’à la fermeture. »', sujet: 'engager' },
    { id: 'vingt', toujours: true, cond: remiLibre, ton: 'affirmer', dit: '« Vingt francs, juste pour traduire. »', sujet: 'engager20' },
    { id: 'marchander', cond: function (api) { return remiLibre(api) && !api.flag('remiMarchande'); }, comp: 'Baratin', ton: 'ruse', pourquoi: 'faire baisser le prix d’un étudiant fauché',
      dit: '« Cinquante francs ? Un étudiant de la Sorbonne devrait payer pour travailler avec moi. »',
      ok: { r: 'Il éclate de rire. « Celle-là, on ne me l’avait jamais faite. » Il ajuste ses lunettes. « Trente francs, et vous me payez un café. C’est mon dernier mot. »', fait: function (api) { api.flag('remiMarchande', true); } },
      ko: { r: '« Payer ? » Il se raidit. « Je ne suis pas un domestique, {m}. Cinquante, ou vous lirez le françois de 1789 tout seul. »', humeur: -1, fait: function (api) { api.flag('remiMarchande', true); } } },
    { id: 'lui', dit: '« Et vous, Rémi, que faites-vous quand vous ne traduisez pas ? »', sujet: 'lui', theme: 'Rémi', suite: [
      { id: 'these', ton: 'relancer', dit: '« Votre thèse, sur quoi ? »', r: '« Les libelles contre la reine, 1789. Des centaines. On y trouve des noms qu’on ne trouve nulle part ailleurs : ce qu’on n’osait pas écrire dans les journaux, on l’imprimait la nuit, à Londres. »' },
      { id: 'humanite', ton: 'douter', dit: '« L’Humanité ? Vous êtes communiste ? »', r: '« Je suis pauvre, {m}. C’est le début. » Il sourit. « Le reste dépend des jours, et de qui paie le café. »' }
    ] },
    { id: 'fenalik', garde: true, sujet: 'fenalik' },
    { id: 'charenton', garde: true, dit: '« Charenton, ça vous évoque quoi ? »', sujet: 'charenton' },
    { id: 'm_journaliste', metier: 'journaliste', dit: '« Entre confrères de la presse, Rémi : L’Humanité paie combien la ligne ? »',
      r: '« En nature, {m} : en lecteurs indignés. » Il soupire. « Un sou la ligne, quand ils paient. Pour cinquante francs, je vous écris un éditorial et je vous traduis Voltaire. »', humeur: 1 }
  ];

  // ---------------------------------------------------------------- Mlle Brévin, à l'Arsenal
  C.npcs.brevin.adieu = '« Merci, mademoiselle. »';
  C.npcs.brevin.dialogue = [
    { id: 'lieu', garde: true, sujet: 'lieu', theme: 'l’Arsenal', suite: [
      { id: 'boue', ton: 'relancer', dit: '« Dans la boue des fossés ? »', r: '« Le 14 juillet, on a jeté les papiers de la Bastille par les fenêtres. Les fossés étaient pleins d’eau. On en a repêché pendant des semaines. Certains cartons sentent encore la vase, {m}. »' }
    ] },
    { id: 'lui', ton: 'compatir', dit: '« Vous devez aimer ce lieu, pour y rester. »', sujet: 'lui' },
    { id: 'm_archeologue', metier: ['archeologue', 'antiquaire', 'professeur'], dit: '« Des papiers repêchés dans la vase… Vous les séchez comment ? »',
      r: 'Ses yeux s’allument. « Feuille à feuille, entre deux buvards, sous une presse à livres. Il en reste six cents cartons. J’en fais un par semaine. » Elle calcule. « Encore onze ans. »', humeur: 1 }
  ];

  // ---------------------------------------------------------------- Mme Rogniat et le docteur Leroux, à Charenton
  C.npcs.rogniat.adieu = '« Bonne journée, madame. »';
  C.npcs.rogniat.voix = [{ comp: 'Trouver Objet Caché', seuil: 45, dit: 'Les caisses, contre le mur. Sur l’une, une étiquette : « Effets du Dr Delplace ». Sur une autre, rien, mais le couvercle a été cloué deux fois.' }];
  C.npcs.rogniat.dialogue = [
    { id: 'leroux', garde: true, sujet: 'leroux', jet: 'credit_leroux' },
    { id: 'caisses', garde: true, dit: '« Ces caisses, contre le mur ? »', sujet: 'caisses', theme: 'les caisses', suite: [
      { id: 'veuve', ton: 'relancer', dit: '« Sa veuve ? »', r: '« Madame Delplace, à Vincennes. On les lui porte ce soir. Elle ne les ouvrira pas, je pense. Elle n’ouvrait déjà pas ses lettres. »' }
    ] },
    { id: 'guimart', garde: true, ton: 'douter', dit: '« Et M. Guimart, l’infirmier ? »', sujet: 'guimart' }
  ];
  if (C.npcs.leroux) {
    C.npcs.leroux.adieu = '« Merci de votre temps, docteur. »';
    C.npcs.leroux.voix = [{ comp: 'Psychologie', seuil: 50, dit: 'Il range, il aligne, il redresse. Un homme qui met de l’ordre dehors parce qu’il n’en a plus dedans. Il a peur de quelque chose, dans cette maison.' }];
    C.npcs.leroux.dialogue = [
      { id: 'asile', dit: '« Une maison de six cents pensionnaires, ce doit être lourd. »', sujet: 'asile' },
      { id: 'fenalik', garde: true, dit: '« Je cherche la trace d’un pensionnaire de 1789. »', sujet: 'fenalik', theme: 'les registres', suite: [
        { id: 'caves', ton: 'relancer', dit: '« Les caves sont condamnées ? Pourquoi ? »', r: '« Humides, insalubres, inutiles. » Il ne cille pas. « Et je n’ai pas à me justifier devant vous. »', humeur: -1 }
      ] },
      { id: 'delplace', garde: true, ton: 'conflit', dit: '« Et la mort du docteur Delplace ? »', sujet: 'delplace' },
      { id: 'guimart', garde: true, dit: '« Je voudrais voir M. Guimart. »', sujet: 'guimart' },
      { id: 'm_medecin', metier: 'medecin', dit: '« Entre confrères, docteur : l’électricité en thérapeutique, vous y croyez ? »',
        r: 'Le pince-nez s’arrête. « Je crois aux bains, au repos et à la discipline. L’électricité, c’était la marotte de mon prédécesseur. » Un temps. « Vous voyez où elle l’a mené. »' }
    ];
  }

  // ---------------------------------------------------------------- Paul Mandrin, l'infirmier, au café
  C.npcs.mandrin.adieu = '« Merci, Mandrin. Bonne chance pour Neuilly. »';
  C.npcs.mandrin.dialogue = [
    { id: 'verre', toujours: true, cond: argent(0.05), ton: 'geste', dit: '(Faire signe au patron de remettre une tournée.)', sujet: 'verre' },
    { id: 'delplace', garde: true, sujet: 'delplace' },
    { id: 'patient', garde: true, sujet: 'patient', theme: 'l’aile privée', suite: [
      { id: 'bouillon', ton: 'relancer', dit: '« On le redescendait plein ? »', r: '« Jamais touché, monsieur. Trois semaines de bouillon, et jamais touché. Mais le patron, lui, maigrissait. Je dis ça, je dis rien. »',
        voix: [{ comp: 'Médecine', seuil: 55, dit: 'Un patient qui ne mange pas pendant trois semaines meurt. Un médecin qui maigrit à sa place… Vous chassez l’idée. Elle revient.' }] }
    ] },
    { id: 'parole', garde: true, sujet: 'parole' },
    { id: 'guimart', garde: true, sujet: 'guimart' },
    { id: 'griffures', ton: 'compatir', dit: '« Ces griffures, sur votre joue… Ça vous fait mal ? »',
      r: 'Il y porte la main, comme s’il les découvrait. « Ça brûle, la nuit. » Il vide son verre. « Un pensionnaire. Il ne voulait pas qu’on le remonte. Il voulait rester en bas. »' },
    { id: 'lui', ton: 'relancer', dit: '« Sept ans dans cette maison… Pourquoi rester ? »', sujet: 'lui', theme: 'Mandrin', suite: [
      { id: 'neuilly', ton: 'relancer', dit: '« Une clinique à Neuilly ? »', r: '« Une maison de santé pour dames qui ont des vapeurs. On sert le thé à quatre heures, et personne ne crie. J’ai écrit trois fois. On m’a pas répondu. »' },
      { id: 'lettre', metier: 'medecin', ton: 'affirmer', dit: '« Je peux vous écrire une recommandation, si vous voulez. »',
        r: 'Il vous regarde comme si vous lui tendiez un billet de loterie gagnant. « Vous feriez ça ? » Il se mouche bruyamment. « Alors je vous dois tout ce que je sais, docteur. Tout. »', humeur: 2 }
    ] }
  ];

  // ---------------------------------------------------------------- Poissy : la mairie, l'église, l'auberge
  if (C.npcs.fauvel) {
    C.npcs.fauvel.adieu = '« Merci, monsieur Fauvel. »';
    C.npcs.fauvel.dialogue = [
      { id: 'poissy', dit: '« Poissy, c’est une ville tranquille ? »', sujet: 'poissy' },
      { id: 'heures', ton: 'relancer', dit: '« La mairie ouvre à quelle heure ? »', sujet: 'heures' },
      { id: 'lui', ton: 'flatter', dit: '« Vous devez connaître chaque pierre de cette ville. »', sujet: 'lui' }
    ];
  }
  if (C.npcs.thibierge) {
    C.npcs.thibierge.adieu = '« Merci, mon père. »';
    C.npcs.thibierge.voix = [{ comp: 'Psychologie', seuil: 45, dit: 'Un vieux lutteur. Il ne croit plus à grand-chose, sauf au mal, qu’il a vu de près. Il vous jauge pour savoir si vous êtes du côté des vivants.' }];
    C.npcs.thibierge.dialogue = [
      { id: 'fonts', garde: true, sujet: 'fonts', theme: 'les fonts', suite: [
        { id: 'poussiere', ton: 'relancer', dit: '« Ils boivent la poussière de la pierre ? »', r: '« Saint Louis guérit la fièvre, mon enfant, c’est connu. Sept siècles de fièvres. Regardez la pierre : elle est usée jusqu’au cœur. Et pourtant, la fièvre revient toujours. »' }
      ] },
      { id: 'lorien', garde: true, sujet: 'lorien', theme: 'les Lorien', suite: [
        { id: 'cauchemars', ton: 'relancer', dit: '« La petite fait des cauchemars ? »', r: '« Des cauchemars d’enfant, dit sa mère. Mais une enfant de trois ans qui ne veut plus regarder sa fenêtre, mon enfant, ce n’est pas un cauchemar d’enfant. »' },
        { id: 'messe', ton: 'humour', dit: '« Un médecin qui ne va pas à la messe… Vous le confesseriez quand même ? »', r: '« Surtout lui. Les athées ont les plus beaux péchés : ils les font avec méthode. » Il rit, un rire de vieux boxeur.' }
      ] },
      { id: 'lui', ton: 'compatir', dit: '« Trente ans dans cette paroisse… Vous avez dû en voir. »', sujet: 'lui' }
    ];
  }
  if (C.npcs.arnoult) {
    C.npcs.arnoult.adieu = '« Merci, madame Arnoult. »';
    C.npcs.arnoult.dialogue = [
      { id: 'lorien', garde: true, sujet: 'lorien', theme: 'les Lorien', suite: [
        { id: 'facteur', ton: 'relancer', dit: '« Le facteur s’est blessé, chez eux ? »', r: '« Le père Dubreuil, qui fait la route de Saint-Germain. Il a voulu cueillir une rose pour sa femme. Douze points, et la main qui a gonflé comme un gant. Depuis, il jette le courrier par-dessus le mur. »' }
      ] },
      { id: 'lui', ton: 'flatter', dit: '« Le Lion d’or a l’air d’une vieille maison. »', sujet: 'lui' },
      { id: 'soupe', ton: 'humour', dit: '« La soupe est vraiment à sept heures pile ? »', r: '« Sept heures pile, et ceux qui arrivent à sept heures cinq mangent du pain sec en regardant les autres. » Elle sourit enfin. « Même les docteurs de Londres. »' }
    ];
  }

  // ---------------------------------------------------------------- les Lorien
  if (C.npcs.lorien) {
    C.npcs.lorien.adieu = '« Merci, docteur Lorien. »';
    C.npcs.lorien.voix = [
      { comp: 'Médecine', seuil: 50, cond: function (api) { return !!api.flag('cicatriceVue'); }, dit: 'Une griffure qui ne guérit pas depuis un an, des cernes violets, une pâleur de cire. Ce n’est plus une infection : c’est une maison qui le dévore, lui et les siens.' },
      { comp: 'Psychologie', seuil: 50, dit: 'Un homme bon, épuisé, qui sait que quelque chose ne va pas chez lui et qui se l’interdit. Il ne veut pas qu’on le lui dise. Il veut qu’on le prouve.' }
    ];
    C.npcs.lorien.dialogue = [
      { id: 'cicatrice', garde: true, sujet: 'cicatrice' },
      { id: 'veronique', garde: true, sujet: 'veronique', theme: 'sa femme', suite: [
        { id: 'calmant', ton: 'relancer', dit: '« Quel calmant lui donnez-vous ? »', r: '« Du véronal, une demi-dose. Elle dort mal, elle aussi. Toute la maison dort mal depuis l’automne. Sauf moi. Moi, je ne dors plus du tout. »' }
      ] },
      { id: 'roses', garde: true, sujet: 'roses', theme: 'les rosiers', suite: [
        { id: 'printemps', ton: 'relancer', dit: '« Un mur de fleurs, au printemps ? »', r: '« Des roses grosses comme le poing, d’un rouge presque noir. Les gens de Saint-Germain viennent les voir le dimanche. Ils ne les sentent pas : elles n’ont pas d’odeur. Aucune. »' }
      ] },
      { id: 'm_medecin', metier: 'medecin', dit: '« Entre confrères, Christian : montrez-moi cette main. »',
        r: 'Il hésite, puis relève sa manche. La griffure est violacée, gonflée, chaude. « Je sais ce que vous allez me dire. Je me le dis tous les soirs. » Il rabaisse la manche. « Ça ne guérit pas, et je ne sais pas pourquoi. »', fait: function (api) { api.flag('cicatriceVue', true); } }
    ];
  }
  if (C.npcs.veronique) {
    C.npcs.veronique.adieu = '« Reposez-vous, madame. »';
    C.npcs.veronique.dialogue = [
      { id: 'lui', ton: 'compatir', dit: '« Et vous, madame, que vouliez-vous faire, avant ? »', sujet: 'lui' },
      { id: 'milan', ton: 'relancer', cond: function (api) { var st = api.npcs('veronique'); return !!(st && st.asked && st.asked.opera); }, dit: '« Milan, la Scala, Aïda ? »',
        r: '« La création d’Aïda à la Scala, dans quelques jours. Toute l’Italie y sera. Si j’avais encore mes deux bras, je prendrais le train demain. »' }
    ];
  }
  if (C.npcs.quitterie) {
    C.npcs.quitterie.adieu = '« Au revoir, Quitterie. »';
    C.npcs.quitterie.dialogue = [
      { id: 'lui', ton: 'humour', dit: '« Quel âge as-tu, Quitterie ? »', sujet: 'lui' },
      { id: 'bras', ton: 'compatir', dit: '« Tu as mal au bras ? »', sujet: 'bras',
        voix: [{ comp: 'Psychologie', seuil: 40, dit: 'Elle cache son bras exactement comme sa mère cache le sien. Elle ne fait pas semblant. Elle imite ce qu’elle ressent.' }] }
    ];
  }
  if (C.npcs.pruvost) {
    C.npcs.pruvost.adieu = '« Merci, les gars. »';
    C.npcs.pruvost.dialogue = [
      { id: 'travail', dit: '« Alors, ce qu’il y a là-dessous ? »', sujet: 'travail', theme: 'le trou', suite: [
        { id: 'peur', ton: 'douter', dit: '« Vous avez peur, vous ? Des gaillards comme vous ? »', r: 'L’aîné crache dans ses mains. « Peur, non. Mais le cadet a entendu frapper, de l’autre côté de la brique. Trois coups. Comme quelqu’un qui demande à entrer. » Le cadet boit sans répondre.' },
        { id: 'payer', ton: 'geste', cond: argent(0.1), dit: '(Leur glisser de quoi boire un coup ce soir.) « Pour le courage. »', r: '« Ça, c’est causé. » La pièce disparaît. L’aîné reprend sa pioche avec un entrain tout neuf.', fait: function (api) { if (api.pay) api.pay(0.1); } }
      ] }
    ];
  }

  // ---------------------------------------------------------------- dans le Simplon-Orient : Caterina, Bertin
  if (C.npcs.caterina) {
    C.npcs.caterina.adieu = '« Bonne nuit, signora. »';
    C.npcs.caterina.voix = [{ comp: 'Psychologie', seuil: 45, dit: 'Elle joue la diva parce que c’est ce qu’on attend d’elle. Derrière le rire, une jeune femme seule dans un train de nuit, qui parle pour ne pas penser.' }];
    C.npcs.caterina.dialogue = [
      { id: 'paris', ton: 'flatter', dit: '« On dit que l’Opéra vous a couverte de fleurs, ce soir. »', sujet: 'paris' },
      { id: 'lui', ton: 'relancer', dit: '« Qui êtes-vous, vraiment, signora Cavollaro ? »', sujet: 'lui' },
      { id: 'voyage', ton: 'reagir', dit: '(La laisser deviner pourquoi vous voyagez.)', sujet: 'voyage', theme: 'votre voyage', suite: [
        { id: 'objet', ton: 'avouer', dit: '« Un objet, oui. Très ancien. Et très dangereux. »', r: 'Elle cesse de rire. « Alors ne me dites pas lequel. » Elle vous effleure la main. « En Italie, on dit que les choses anciennes choisissent leurs porteurs. Soyez sûr{e} qu’il vous a choisi{e} pour de bonnes raisons. »' },
        { id: 'mentir', ton: 'mentir', dit: '« Les affaires, simplement. Des antiquités. »', r: '« Des antiquités. » Elle sourit, pas dupe une seconde. « Vous mentez très mal, et c’est charmant. Gardez votre secret. »' }
      ] },
      { id: 'duomo', ton: 'relancer', cond: function (api) { var st = api.npcs('caterina'); return !!(st && st.asked && st.asked.milan); }, dit: '« Et que faut-il voir, à Milan ? »',
        r: '« Le Duomo, c’est une forêt de marbre où les saints vous regardent passer. Montez sur les toits au coucher du soleil, et vous me direz si Dieu n’est pas milanais. »' }
    ];
  }
  if (C.npcs.bertin) {
    C.npcs.bertin.adieu = '« Merci, Bertin. »';
    C.npcs.bertin.dialogue = [
      { id: 'horaire', garde: true, sujet: 'horaire', theme: 'le réveil', suite: [
        { id: 'frapper', ton: 'affirmer', dit: '« Frappez une demi-heure avant, voulez-vous ? »', r: '« Six heures et quart, {m}. Deux coups légers, puis un troisième. Si vous ne répondez pas, j’entrerai avec le café. »' },
        { id: 'refus', ton: 'reagir', dit: '« Ne frappez pas, je me réveillerai seul{e}. »', r: '« Comme vous voudrez, {m}. Mais à Lausanne, le train ne s’arrête que quatre minutes. »' }
      ] },
      { id: 'fourgon', garde: true, sujet: 'fourgon', theme: 'le fourgon', suite: [
        { id: 'lettre', ton: 'relancer', dit: '« La lettre de voiture est en règle ? »', r: '« Tout est en règle, {m} : cachets, signatures, taxes payées. Seul le nom est effacé. La pluie, sans doute. Il ne pleuvait pas, pourtant. »',
          voix: [{ comp: 'Trouver Objet Caché', seuil: 50, dit: 'Il a dit « effacé ». Pas « délavé », pas « taché » : effacé. Un conducteur des Wagons-Lits sait faire la différence.' }] }
      ] }
    ];
  }
})(typeof window !== 'undefined' ? window : globalThis);
