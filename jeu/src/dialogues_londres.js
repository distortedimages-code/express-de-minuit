/* Les répliques de Londres : on parle aux personnages en choisissant ce que dit son investigateur, façon Disco Elysium.
   - Chaque sujet ouvre un fil (suite) : trois ou quatre échanges, où les choix dépendent de ce qu'on vient de dire ;
     on affirme, on compatit, on plaisante, on doute, on ment, on menace, pas seulement des questions.
   - Les voix intérieures (voix) : une compétence assez haute parle d'elle-même et ouvre parfois une réplique nouvelle.
   - Les jets blancs se retentent à la conversation suivante ; les jets rouges (rouge) ne se jouent qu'une fois.
   Prototype : Smith et Beddows au banquet, l'inspecteur Fleming, le réceptionniste du Chelsea Arms, Mr Pratt.
   Le format est décrit dans engine.js (« les répliques »). Les identifiants cités dans ouvre / ferme / apres sont
   complets : « sujet.trac » est la réplique trac du fil de sujet. */
(function (G) {
  'use strict';
  var L = G.CHAPTERS && G.CHAPTERS.londres; if (!L) return;
  var H = L._h || {};
  var avant = function (api) { return !api.flag('conference'); }, apres = function (api) { return !!api.flag('conference'); };
  var aCle = function (api) { return (api.s.inv || []).some(function (x) { return /Chelsea Arms, 14/.test(x); }); };
  var lieu = function (id) { return function (api) { return api.s.loc === id; }; };
  var et = function () { var f = [].slice.call(arguments); return function (api) { return f.every(function (g) { return g(api); }); }; };
  var jour = function (api) { return Math.floor(api.s.min / 1440); };
  var dejaDit = function (npc, ids) { return function (api) { var R = (api.npcs(npc) || {}).rep; return !!R && ids.some(function (k) { return R.dit[k]; }); }; };

  // ================================================================ Smith, au banquet
  L.npcs.smith.adieu = '« Je vous laisse à vos notes, Julius. Bonne chance. »';
  L.npcs.smith.voix = [
    { comp: 'Psychologie', seuil: 45, cond: avant, dit: 'Il rit fort, il serre des mains, il parle à tout le monde. Il ne regarde personne plus de deux secondes. Sauf la porte.' },
    { metier: 'medecin', cond: avant, dit: 'Teint gris sous le rouge du champagne, les doigts jaunis jusqu’à la deuxième phalange. Cet homme fume pour ne pas trembler.' },
    { comp: 'Écouter', seuil: 45, cond: apres, dit: 'Autour de vous, on ne parle plus que de lui. « Sénile », dit un amiral. « Génial », répond une dame. Personne ne dit « faux ».' }
  ];
  L.npcs.smith.dialogue = [
    // ---------------------------------------------------------------- avant la conférence
    { id: 'sujet', cond: avant, dit: '« Alors, ce fameux sujet ? Vous ne m’en direz vraiment rien ? »', sujet: 'sujet', theme: 'la conférence', suite: [
      { id: 'insister', ton: 'flatter', theme: 'l’indice', dit: '« Un indice, Julius. Pour un vieil ami qui a traversé Londres dans ce brouillard. »',
        r: 'Il fait mine de réfléchir, ravi d’être assiégé. « Un indice… Ce que ces messieurs ne croient pas, ils le voient pourtant tous les jours. Du coin de l’œil. »', suite: [
          { id: 'oeil', ton: 'relancer', dit: '« Du coin de l’œil ? Vous allez nous parler de revenants ? »',
            r: '« Revenants ! Quel mot de grand-mère. » Il lève un doigt. « Je vais vous parler de mesures, mon {ami}. Trois angles, trois plaques, et sur chacune la même chose qui n’a rien à faire là. »',
            voix: [{ comp: 'Occultisme', seuil: 45, dit: 'Trois angles, trois plaques : la photographie triangulée. Les médiums truqueurs la redoutent, elle trahit la gaze et le carton. Lui l’emploie à l’envers : pour prouver.' }] },
          { id: 'secret', comp: 'Charme', ton: 'charme', pourquoi: 'arracher un mot à Smith avant sa conférence',
            dit: '« Allons. Un mot. Un seul, et je me tais jusqu’à dix heures. »', redit: '« Toujours rien, Julius ? Pas même un mot ? »',
            ok: { r: 'Il rit. « Un seul, alors : retour. » Il se tapote le nez. « Gardez-le pour vous jusqu’à dix heures. »', humeur: 1 },
            ko: { r: '« Ah non ! Vous ne m’aurez pas avec ces yeux-là. » Il glisse ses notes sous son assiette, et les y laisse.' } },
          { id: 'moquer', ton: 'humour', dit: '« Si ce sont encore les tables tournantes, je file au bar. »',
            r: '« Filez, et vous raterez la seule conférence de l’année dont on se souviendra. » Il vous retient pourtant par la manche. « Restez près de moi, voulez-vous ? Les amis sont rares, ce soir. »' }
        ] },
      { id: 'trac', ton: 'compatir', theme: 'le trac', dit: '« Vous avez le trac, Julius. Ça se voit. »',
        r: '« Le trac ? » Il rit trop fort. « Un peu. Ce soir je joue ma réputation à pile ou face, devant la Royal Society au grand complet. »', suite: [
          { id: 'nerveux', comp: 'Psychologie', pourquoi: 'lire ce qui inquiète Smith', dit: '« Ce n’est pas que le trac. Il y a autre chose. »', redit: '« Vous m’avez paru inquiet, l’autre soir. Ce n’était pas que le trac. »',
            ok: { r: 'Il hésite, puis baisse la voix. « Le trac, et autre chose. Depuis une semaine, j’ai l’impression d’être suivi. Dans la rue, au club, jusque devant chez moi. » Il rit, un peu trop vite. « Beddows dit que je vieillis. »', theme: 'ce qui l’inquiète', suite: [
                { id: 'qui', ton: 'relancer', dit: '« Suivi ? Par qui ? »',
                  r: '« Des sceptiques, des admirateurs, des fous : j’en ai une collection. » Son regard passe par-dessus votre épaule et fait le tour de la salle. « Ne parlons pas de ça ce soir. Ce soir, je parle aux vivants. »' },
                { id: 'police', ton: 'affirmer', dit: '« Allez voir la police, Julius. Demain matin. »',
                  r: '« La police ! Pour leur dire quoi ? Qu’un vieux fou se sent regardé ? Ils riraient, et ils auraient raison. »',
                  voix: [{ comp: 'Psychologie', seuil: 50, dit: 'Il a déjà pensé à la police. Il a décidé de ne pas y aller. Ce n’est pas la honte qui le retient : il a peur de ce qu’on lui demanderait.' }] },
                { id: 'jaloux', ton: 'humour', dit: '« Un mari jaloux, peut-être ? »',
                  r: '« À mon âge ? Vous me flattez. » Il rit, et pendant un instant, c’est vrai.', humeur: 1 }
              ] },
            ko: { r: '« Nerveux, moi ? J’ai démasqué des médiums armés de revolvers, mon {ami}. » Il vous tapote l’épaule, et la conversation vous glisse entre les doigts.' } },
          { id: 'rassurer', ton: 'compatir', dit: '« Vous les mettrez dans votre poche. Comme d’habitude. »',
            r: '« Comme d’habitude… » Il regarde ses notes. « Ce soir n’a rien d’habituel, mon {ami}. Mais merci. » Il vous serre l’avant-bras, fort.', humeur: 1 },
          { id: 'renoncer', ton: 'douter', dit: '« Et si vous renonciez ? Personne ne vous en voudrait. »',
            r: 'Il vous regarde comme si vous lui aviez proposé de voler l’argenterie. « Renoncer ? J’ai attendu ce soir pendant trente ans. » Puis, plus bas : « Si je ne le dis pas maintenant, je ne le dirai jamais. »' }
        ] }
    ] },
    { id: 'raille', cond: avant, ton: 'conflit', humeur: -1, dit: '« Encore une soirée à démasquer des voyantes de foire ? »',
      r: '« Des voyantes de foire ? » Ses moustaches retombent. « Ce soir, mon {ami}, je ne démasque personne. »', theme: 'votre pique', oblige: true, exclusif: true, suite: [
        { id: 'excuse', ton: 'avouer', dit: '« Pardon, Julius. C’était bête. Le champagne, sans doute. »',
          r: 'Il vous regarde un instant, puis sourit à moitié. « Le champagne a bon dos. » Il vous tend sa coupe pour trinquer. « Vous verrez bien, tout à l’heure. »', humeur: 1 },
        { id: 'insiste', ton: 'insister', dit: '« Vous en avez fait votre fonds de commerce. Avouez-le. »',
          r: '« Mon fonds de commerce, comme vous dites, a sauvé des veuves de la ruine. » Il se tourne vers la duchesse, et ne revient plus tout à fait vers vous.', humeur: -1, ferme: ['sujet.trac'] },
        { id: 'rire', ton: 'humour', comp: 'Charme', pourquoi: 'rattraper une pique par un trait d’esprit', rouge: true,
          dit: '« Je plaisante ! Si vous démasquez quelqu’un ce soir, je veux une place au premier rang. »',
          ok: { r: 'Il éclate de rire, malgré lui. « Au premier rang, et avec une ombrelle : il pourrait y avoir des éclaboussures. »', humeur: 2 },
          ko: { r: '« Vous aurez la place que vous méritez, mon {ami}. Près de la porte. »' } }
      ] },
    // le métier
    { id: 'm_medecin', cond: avant, metier: 'medecin', dit: '« Votre main tremble, Julius. Depuis quand dormez-vous mal ? »',
      r: '« Depuis que j’ai l’âge de lire, docteur. » Il pose la main à plat sur la nappe, pour qu’elle se tienne tranquille. « Trois mois sur ces plaques. Ça passera. »',
      voix: [{ comp: 'Médecine', seuil: 60, dit: 'Tremblement fin, aux deux mains, pupilles un peu larges. Pas l’alcool. La peur, entretenue des semaines durant, et des nuits trop courtes.' }],
      theme: 'sa santé', suite: [
        { id: 'tisane', ton: 'relancer', dit: '« Vous prenez quelque chose pour dormir ? »',
          r: '« Du lait chaud et du Gibbon. » Il sourit. « Beddows me prépare une tisane qui sent la tourbe. Je la verse dans l’aspidistra. La plante n’a jamais aussi bien dormi. »' },
        { id: 'ordonner', ton: 'affirmer', dit: '« Après ce soir, une semaine de repos. Je ne plaisante pas. »',
          r: '« Une semaine ! Vous voulez ma mort. » Il soupire. « Disons un dimanche. Et vous viendrez vérifier, docteur, avec votre petite valise. »', humeur: 1 }
      ] },
    { id: 'm_journaliste', cond: avant, metier: 'journaliste', dit: '« Le Courier aimerait un mot avant la conférence, professeur. Un seul. »',
      r: '« Pas un, pas même pour le Courier ! » Il rit. « Mais après, je vous donne l’exclusivité de mes moustaches. »', theme: 'le Courier', suite: [
        { id: 'officieux', comp: 'Baratin', ton: 'ruse', pourquoi: 'obtenir une confidence « officieuse »', dit: '« Officieusement, alors. Je n’écris rien avant demain matin. »',
          ok: { r: 'Il se penche, l’œil brillant. « Officieusement ? Ce soir, je prouve que certaines choses reviennent. Et je ne parle pas des impôts. »' },
          ko: { r: '« Officieusement, ma chère fouine, vous attendrez comme tout le monde. » Il vous pince la joue, ce qui est pire qu’un refus.' } },
        { id: 'titre', ton: 'humour', dit: '« Je titre comment ? « Le professeur Smith perd la tête » ? »',
          r: '« Mettez « retrouve », c’est plus vendeur. » Il lisse ses moustaches. « Et une photographie de profil. Le gauche. »' }
      ] },
    { id: 'm_antiquaire', cond: avant, metier: 'antiquaire', dit: '« On dit dans Museum Street que vous avez acheté des pièces bien étranges, cet hiver. »',
      r: '« Étranges ? Anciennes, mon {ami}. Quand vous verrez ma bibliothèque refaite, vous en pleurerez de jalousie. »', theme: 'ses achats', suite: [
        { id: 'quoi', ton: 'relancer', dit: '« Quel genre de pièces ? »',
          r: '« Le genre que vous ne pourriez pas vous offrir. » Il élude, mais sa main se pose sur la poche intérieure de son habit.',
          voix: [{ comp: 'Trouver Objet Caché', seuil: 45, dit: 'Sa main droite, sur la poche intérieure. Une forme plate, rectangulaire, qu’il touche comme on vérifie qu’un portefeuille est toujours là. Un carnet. Un carnet qu’il ne quitte pas.' }] },
        { id: 'prix', comp: 'Évaluation', pourquoi: 'deviner ce que Smith a payé, et à qui', dit: '« À ce qu’on raconte, vous les avez payées le prix fort. Trop fort, même. »',
          ok: { r: 'Il se rembrunit. « Trop fort ? On ne marchande pas avec certains vendeurs, mon {ami}. Ils ne vous laissent pas le choix du prix. Ni de l’article. »' },
          ko: { r: '« Les ragots de Museum Street ! Vous valez mieux que ça. »' } }
      ] },
    { id: 'm_archeologue', cond: avant, metier: 'archeologue', dit: '« Vos photographies, Julius, elles ont des couches, comme un terrain de fouille ? »',
      r: '« Des couches ! » Il vous montre du doigt, enchanté. « C’est exactement cela, et personne ici ne le comprendra. Vous verrez tout à l’heure. »' },
    { id: 'm_avocat', cond: avant, metier: 'avocat', dit: '« Vous savez que la moitié de cette salle rêve de vous voir trébucher, Julius ? »',
      r: '« La moitié ? Vous êtes généreux. » Il lisse ses moustaches. « Plaidez pour moi s’ils me lapident, mon {ami}. Ce sera votre plus belle affaire. »' },
    { id: 'm_detective', cond: avant, metier: 'detective', dit: '« Il y a là-bas des messieurs qui ne vous quittent pas des yeux. Vous les connaissez ? »',
      r: '« Seulement ceux-là ? Moi qui croyais en avoir quarante. » Il ne se retourne pas, et c’est peut-être ce qui vous frappe le plus.' },
    { id: 'm_dilettante', cond: avant, metier: 'dilettante', dit: '« Si vous m’ennuyez ce soir, Julius, je vous le ferai payer en champagne. »',
      r: '« M’ennuyer ? Ce soir, on va s’accrocher aux nappes. » Il vous fait signe de vous pencher. « Asseyez-vous près de la porte, au cas où il faudrait fuir. »' },
    { id: 'm_ecrivain', cond: avant, metier: 'ecrivain', dit: '« Vous me donnerez de quoi écrire, ce soir ? »',
      r: '« De quoi écrire ? De quoi ne plus dormir, mon {ami}. Les deux vont ensemble, chez les gens de votre métier. »' },
    { id: 'm_parapsychologue', cond: avant, metier: 'parapsychologue', dit: '« Entre nous, Julius : ce soir, vous croyez ou vous démasquez ? »',
      r: 'Il vous regarde longuement, sans rire, pour une fois. « Ce soir, je doute à voix haute. Vous serez le seul ici à savoir que c’est pire. »' },
    { id: 'm_professeur', cond: avant, metier: 'professeur', dit: '« Ces messieurs de l’Institut ont lu votre résumé ? »',
      r: '« Il n’y a pas de résumé, cher collègue. Il n’y a qu’une bombe et une mèche. » Il tapote la poche où dorment ses notes.' },
    { id: 'beddows', dit: '« Beddows veille sur vous comme une mère. »', sujet: 'beddows', theme: 'Beddows', suite: [
      { id: 'lettres', ton: 'humour', dit: '« Il censure vos lettres ? Même les miennes ? »',
        r: '« Surtout les vôtres. Il trouve que vous me donnez de mauvaises idées. » Il cherche Beddows des yeux, le trouve, se rassure.' },
      { id: 'soucieux', ton: 'douter', dit: '« Il a l’air soucieux, ce soir. Plus que d’habitude. »',
        r: '« Beddows a l’air soucieux depuis 1892. » Il jette pourtant un coup d’œil vers lui, et Beddows le lui rend, comme une réponse.',
        voix: [{ comp: 'Psychologie', seuil: 45, dit: 'Ce regard échangé. Ce n’est pas un maître qui surveille son domestique : ce sont deux hommes qui partagent un secret, et qui comptent les invités.' }] }
    ] },
    { id: 'maison', cond: avant, dit: '« Pourquoi m’avoir logé à l’hôtel, au fait ? »', sujet: 'maison', theme: 'la maison', suite: [
      { id: 'margaret', ton: 'compatir', dit: '« Margaret aurait été fière de vous, ce soir. »',
        r: 'Il ne répond pas tout de suite. « Margaret aurait trouvé tout ceci ridicule. Et elle aurait eu raison. » Il tourne sa coupe entre ses doigts. « Elle me manque, vous savez. Surtout les soirs où j’ai raison. »', humeur: 1 },
      { id: 'travaux', ton: 'douter', dit: '« Des travaux en plein hiver ? Drôle d’idée. »',
        r: '« Les ouvriers sont moins chers en hiver. » Il a répondu très vite.',
        voix: [{ comp: 'Psychologie', seuil: 50, dit: 'Trop vite. Les ouvriers n’ont rien à voir là-dedans. Il ne voulait personne chez lui en ce moment. Pas même vous. Surtout pas vous.' }] }
    ] },
    { id: 'visite', dit: '« Je peux passer vous voir, ce week-end ? »', sujet: 'visite' },
    // ---------------------------------------------------------------- après la conférence
    { id: 'bravo', cond: apres, ton: 'affirmer', dit: '« Vous les avez secoués, Julius. »',
      r: '« Secoués ? Ils dormiront avec la lumière, cette nuit ! » Il rayonne comme un collégien.', humeur: 1, theme: 'la conférence', suite: [
        { id: 'amiral', ton: 'humour', dit: '« L’amiral a failli avaler son cigare. »',
          r: '« J’ai vu ! Trente ans de marine, Jutland, et terrassé par une jument au ralenti. » Il rit aux larmes, puis s’essuie les yeux, et ne rit plus.' },
        { id: 'rieurs', ton: 'douter', dit: '« Certains riaient, au fond de la salle. »',
          r: '« Qu’ils rient. Galilée aussi les faisait rire. » Il se reprend aussitôt. « Je ne me compare pas à Galilée. Beddows me l’interdit. »' },
        { id: 'fatigue', ton: 'compatir', dit: '« Et maintenant, vous tenez debout comment ? »',
          r: '« Par habitude. » Il s’appuie au dossier d’une chaise, de tout son poids.',
          voix: [{ metier: 'medecin', dit: 'L’exaltation retombe, et derrière il n’y a plus rien. Pouls rapide, lèvres pâles. Il lui faut son lit, et vite, ou c’est sur cette moquette qu’il s’allongera.' }] }
      ] },
    { id: 'theorie', cond: apres, dit: '« Ces retours dont vous parlez, vous y croyez vraiment ? »',
      r: '« Croire ? Je mesure, mon {ami}. Des choses, des gens, des lieux ont été retirés de notre monde, et ils essaient d’y revenir à travers ce que j’appelle les rideaux de la perception. La plupart échouent. Ce sont nos hantises. »',
      theme: 'les retours', suite: [
        { id: 'plusloin', ton: 'relancer', theme: 'l’autre côté', dit: '« Et s’ils réussissaient, un jour ? »',
          r: '« Alors nous apprendrions à passer de l’autre côté. Ou à en faire revenir quelque chose. » Il tourne sa coupe entre ses doigts. « La question, voyez-vous, est de savoir quoi. »', suite: [
            { id: 'passer', comp: 'Occultisme', pourquoi: 'deviner où mènent les recherches de Smith', dit: '« Si l’on peut revenir, on peut aussi passer. Vous y avez pensé. »',
              redit: '« Passer de l’autre côté, Julius. Vous y travaillez, n’est-ce pas ? »',
              ok: { r: 'Il baisse la voix. « Pensé ? J’y travaille, mon {ami}. Il existe des objets, des choses très anciennes, qui… » Une main se pose sur son épaule : Beddows. « Monsieur. » Smith se tait aussitôt.', theme: 'les objets', suite: [
                  { id: 'objets', ton: 'relancer', dit: '« Quels objets, Julius ? »',
                    r: '« Plus tard. » Il a soudain l’air très fatigué. « Je vous écrirai. C’est promis, cette fois. »' },
                  { id: 'beddows', ton: 'douter', dit: '« Beddows ne veut pas que vous en parliez. Pourquoi ? »',
                    r: 'Smith regarde son domestique, qui regarde le plancher. « Parce que Beddows a plus de bon sens que moi. » Il pose sa coupe. « Je vous écrirai, mon {ami}. Ne venez pas avant. »' }
                ] },
              ko: { r: '« Passer ? Je suis physicien, pas portier. » Il rit, et le sujet se referme derrière lui comme une porte.' } },
            { id: 'quoi', ton: 'douter', dit: '« Quoi, justement ? Vous avez une idée. »',
              r: '« Une idée ? J’en ai cent, et toutes m’empêchent de dormir. » Il vide sa coupe d’un trait.' }
          ] },
        { id: 'sceptique', ton: 'douter', dit: '« Vous avez démasqué des tricheurs toute votre vie. Et si on vous avait trompé, cette fois ? »',
          r: '« J’y ai pensé, mon {ami}. Toutes les nuits, pendant trois mois. » Il secoue la tête. « Trois photographes qui ne se connaissent pas, trois pays, la même erreur au millimètre ? Non. »',
          voix: [{ comp: 'Psychologie', seuil: 55, dit: 'Il est sincère. C’est presque pire : il aimerait tant avoir tort.' }] },
        { id: 'peur', ton: 'confier', dit: '« Ça me fait peur, Julius. Pour de bon. »',
          r: '« À moi aussi. » Il le dit simplement, sans un sourire. « C’est bon signe. Les gens qui n’ont pas peur ne regardent pas. »', humeur: 1 }
      ] },
    { id: 'hantises', cond: apres, sait: ['HANTISES'], dit: '« Ces photographies, d’où viennent-elles ? »', sujet: 'hantises' },
    { id: 'moustachu', cond: function (api) { return apres(api) && api.has('OBSERVATEUR'); }, dit: '« Un homme brun, moustachu, ne vous a pas quitté des yeux pendant la conférence. »',
      sujet: 'moustachu', theme: 'l’homme à la moustache', suite: [
        { id: 'peur', comp: 'Psychologie', pourquoi: 'voir si Smith connaît cet homme', dit: '« Cet homme vous inquiète plus que vous ne le dites. »', redit: '« Cet homme à la moustache, Julius. Vous le connaissez. »',
          ok: { r: 'Le sourire de Smith se fige une seconde. « Je l’ai déjà vu. Devant chez moi, mardi. Et jeudi, à la porte de mon club. » Il vide sa coupe d’un trait. « Un admirateur très assidu. »', suite: [
              { id: 'filature', ton: 'affirmer', dit: '« Deux fois, c’est déjà une filature. Parlez-en à Scotland Yard. »',
                r: '« Et dire quoi ? Qu’un homme poli aime ma conversation ? » Il pose la main sur votre bras. « Si cela vous rassure, je fermerai ma porte à double tour. »' },
              { id: 'trouver', ton: 'affirmer', dit: '« S’il est encore là, je vais le trouver. »',
                r: '« Ne faites pas de bêtises, mon {ami}. » Mais il ne vous retient pas, et ses yeux vont vers le vestiaire.' }
            ] },
          ko: { r: '« Un admirateur, vous dis-je. Ou un sceptique. » Il hèle un serveur, et vous perdez son attention.' } },
        { id: 'decrire', ton: 'relancer', dit: '« Brun, la quarantaine. Il s’est excusé d’un geste quand je l’ai surpris. »',
          r: '« Un homme bien élevé, alors. Ils sont rares, ce soir. » Il plaisante, mais ses yeux font le tour de la salle.',
          voix: [{ comp: 'Trouver Objet Caché', seuil: 50, dit: 'Ses yeux ne font pas le tour de la salle : ils vont droit au vestiaire, et reviennent. Il sait par où l’homme est parti.' }] }
      ] },
    { id: 'm_medecin2', cond: apres, metier: 'medecin', ton: 'affirmer', dit: '« Rentrez vous coucher, Julius. Ordre du médecin. »',
      r: '« Oui, docteur. Dans une heure, docteur. » Il lève sa coupe vers vous. « Beddows vous obéira mieux que moi. Il n’attendait que ça. »' },
    { id: 'adieu2', cond: apres, ton: 'partir', dit: '« Bonne nuit, Julius. Et écrivez-moi. »', fin: true }
  ];

  // ================================================================ Beddows, au banquet
  var institut = lieu('institut');
  // ce que Beddows finit par dire de l'homme sans carte (après un jet réussi : Psychologie ou Charme)
  function hommeSansCarte() {
    return [
      { id: 'homme', ton: 'relancer', dit: '« À quoi ressemblait cet homme ? »',
        r: function (api) { return '« Brun, {m}. Une moustache. Très poli. Trop poli. »' + (api.has('OBSERVATEUR') ? ' Il suit votre regard vers la salle, et pâlit légèrement.' : ''); } },
      { id: 'quand', ton: 'relancer', dit: '« Quand est-il venu ? »',
        r: '« Mardi, et jeudi, {m}. À l’heure du thé. Les deux fois, Monsieur était sorti. Et les deux fois, il savait que Monsieur était sorti. »', reste: true,
        voix: [{ comp: 'Psychologie', seuil: 45, dit: 'Ce n’est pas la visite qui l’effraie. C’est que l’homme connaissait les habitudes de la maison mieux que les fournisseurs.' }] },
      { id: 'dire', ton: 'affirmer', dit: '« Vous devriez en parler au professeur. »',
        r: '« Je l’ai fait, {m}. Monsieur a ri. Puis il a fait changer la serrure de la bibliothèque. »' }
    ];
  }
  L.npcs.beddows.adieu = '« Je vous laisse, Beddows. »';
  L.npcs.beddows.voix = [
    { comp: 'Psychologie', seuil: 40, cond: institut, dit: 'Il se tient droit comme un piquet, mais ses yeux ne quittent pas Smith. Pas le regard d’un domestique : celui d’un garde du corps.' }
  ];
  L.npcs.beddows.dialogue = [
    { id: 'maitre', cond: institut, dit: '« Le professeur a l’air épuisé. »', sujet: 'maitre', theme: 'le professeur', suite: [
      { id: 'plaques', ton: 'relancer', dit: '« Refait ses plaques deux fois ? Il n’en était pas content ? »',
        r: '« Ce n’était pas les plaques, {m}. C’était ce qu’il y avait dessus. Il disait qu’elles changeaient. » Il se reprend. « Monsieur était fatigué, voilà tout. »',
        voix: [{ comp: 'Psychologie', seuil: 50, dit: 'Il regrette déjà la phrase. Ce n’est pas une image : il l’a entendu le dire, la nuit, et il y a cru.' }] },
      { id: 'repos', ton: 'compatir', dit: '« Et vous, Beddows, quand vous reposez-vous ? »',
        r: '« Quand Monsieur dort, {m}. C’est-à-dire rarement. » Un sourire, très bref, comme un rideau qu’on soulève.', humeur: 1 },
      { id: 'reproche', ton: 'affirmer', dit: '« Vous auriez dû l’empêcher de travailler autant. »',
        r: '« On n’empêche pas Monsieur, {m}. On l’accompagne. »', humeur: -1 }
    ] },
    { id: 'lui', cond: institut, dit: '« Depuis combien de temps êtes-vous à son service ? »', sujet: 'lui', theme: 'trente ans de service', suite: [
      { id: 'madame', ton: 'compatir', dit: '« Madame vous manque aussi, je suppose. »',
        r: '« Madame était la seule à qui Monsieur obéissait, {m}. Depuis 1919, la maison n’a plus de gouvernail. » Il se tait, surpris d’en avoir tant dit.', humeur: 1 },
      { id: 'quitter', ton: 'douter', dit: '« Trente et un ans… Vous n’avez jamais eu envie de partir ? »',
        r: '« Partir où, {m} ? » Il a l’air sincèrement étonné, comme si vous lui demandiez s’il a déjà songé à changer de visage.' }
    ] },
    { id: 'souci', cond: institut, sauf: 'complice:ok', comp: 'Psychologie', pourquoi: 'lire ce qui tracasse Beddows',
      dit: '« Quelque chose vous tracasse, Beddows. »',
      ok: { r: 'Il hésite, jette un regard vers la table d’honneur. « Un homme est venu deux fois à St John’s Wood, cette semaine, {m}. Il voulait voir les collections de Monsieur. Il n’a pas laissé de carte. » Il se redresse aussitôt. « Je n’aurais pas dû vous le dire. »', theme: 'l’homme sans carte', suite: hommeSansCarte() },
      ko: { r: '« Rien du tout, {m}. Un domestique n’a pas de soucis : il n’a que des devoirs. »' } },
    { id: 'complice', cond: institut, sauf: 'souci:ok', comp: 'Charme', ton: 'charme', pourquoi: 'dérider un domestique en service',
      dit: '« Une coupe, Beddows ? Le professeur ne vous verra pas. »',
      ok: { r: 'Le coin de sa bouche frémit. « Pas en service, {m}. Mais c’est aimable. » Il se détend d’un cran, et baisse la voix. « Monsieur n’est pas lui-même, ces jours-ci. Un homme est venu deux fois à la maison, cette semaine. Il voulait voir les collections. Il n’a pas laissé de carte. »', humeur: 1, theme: 'l’homme sans carte', suite: hommeSansCarte() },
      ko: { r: '« Je ne bois jamais en service, {m}. » Un silence poli, glacé.', humeur: -1 } },
    { id: 'm_medecin', cond: institut, metier: 'medecin', dit: '« Vous ne dormez pas assez, Beddows. Ni lui. »',
      r: '« Monsieur travaille la nuit, docteur. Alors je veille. » Il dit cela sans plainte, comme on donne l’heure.' },
    { id: 'm_journaliste', cond: institut, metier: 'journaliste', dit: '« Trente ans au service d’un homme célèbre, Beddows : vous en auriez, des choses à raconter. »',
      r: '« Assurément, {m}. Et je les emporterai avec moi. » Il incline la tête, parfaitement aimable, parfaitement fermé.' },
    { id: 'm_antiquaire', cond: institut, metier: 'antiquaire', dit: '« Ces collections dont on parle tant, vous les époussetez vous-même ? »',
      r: '« Tous les matins, {m}. Sauf ce que Monsieur garde sous clé. Ça, il ne veut pas que j’y touche. Il dit que ça ne se nettoie pas. »', theme: 'les collections', suite: [
        { id: 'souscle', ton: 'relancer', dit: '« Qu’est-ce qu’il garde sous clé ? »',
          r: '« Je ne sais pas, {m}, et je n’ai jamais voulu le savoir. Une boîte de cuir, venue de l’étranger, cet hiver. Monsieur a payé le transporteur en or. »',
          voix: [{ comp: 'Évaluation', seuil: 55, dit: 'Payer un transporteur en or, en 1922, c’est le payer pour qu’il oublie. Ces choses-là ne s’achètent pas chez Sotheby’s.' }] },
        { id: 'netoie', ton: 'humour', dit: '« Ça ne se nettoie pas ? Il a peur que vous l’abîmiez, ou que ça vous abîme ? »',
          r: 'Beddows ne sourit pas. « Les deux, je crois, {m}. »' }
      ] },
    { id: 'ombre', cond: institut, ton: 'conflit', humeur: -1,
      dit: '« Vous ne le quittez pas d’une semelle. Il vous paie pour ça, ou vous avez peur qu’il s’envole ? »',
      r: '« Je fais mon travail, {m}. » Il ne vous regarde plus.', ferme: ['complice', 'souci'] },
    { id: 'rentrer', cond: function (api) { return institut(api) && apres(api); }, dit: '« Vous le ramenez tôt, ce soir ? »',
      r: '« Dès que Monsieur aura fini de serrer des mains, {m}. Le fiacre attend. Il a besoin de dormir, même s’il ne le sait pas. »' }
  ];

  // ================================================================ l'inspecteur Fleming, à Scotland Yard
  var rendreCle = function (api) { (api.s.inv || []).filter(function (x) { return /Chelsea Arms, 14/.test(x); }).forEach(function (x) { api.drop(x); }); api.flag('cleRendue', true); };
  var rendreR = 'Fleming regarde la plaque de cuivre sans y toucher, puis vous, très longtemps. « Où ? » Vous lui racontez le brouillard, l’homme à la moustache, la plaque sur le pavé. Il note tout, d’une écriture minuscule. « Vous venez de vous rendre utile, {m}. Ne vous y habituez pas. » La clé disparaît dans un tiroir.';
  // la porte refermée : ce que Fleming finit par dire (après Psychologie, ou s'il est bousculé)
  function laPorte() {
    return [
      { id: 'porte', ton: 'relancer', theme: 'la clé de la 14', dit: '« Refermée ? Avec la clé de la chambre ? »',
        r: function (api) {
          return aCle(api) ? '« La clé n’a jamais été retrouvée. » Il plisse les yeux. « Pourquoi cette question, {m} ? »'
            : '« Jamais retrouvée. Le locataire l’a emportée, ou l’assassin. Ou les deux, s’ils ne font qu’un. »';
        }, exclusif: true, suite: [
          { id: 'rendre', cond: aCle, ton: 'geste', dit: '« Je crois que je l’ai. » (Poser la clé de la chambre 14 sur son bureau.)', r: rendreR, humeur: 2, ouvre: ['corps'], fait: rendreCle },
          { id: 'taire', cond: aCle, ton: 'silence', dit: '(Ne rien dire de la plaque de cuivre, dans votre poche.)',
            recit: 'La plaque pèse soudain très lourd au fond de votre poche. Fleming attend, puis retourne à son dossier.',
            voix: [{ comp: 'Psychologie', seuil: 55, dit: 'Il a vu votre main se poser sur votre poche. Il ne dira rien. Il attend que vous reveniez de vous-même : c’est sa méthode.' }] },
          { id: 'assassin', ton: 'douter', cond: function (api) { return !aCle(api); }, dit: '« Alors l’assassin a la clé. »',
            r: '« Ou il n’en avait pas besoin. » Il dit cela d’un ton neutre, et vous laisse y penser.' }
        ] },
      { id: 'pourquoi', ton: 'douter', dit: '« Pourquoi me dire ça, à moi ? »',
        r: '« Parce que vous êtes le premier, cette semaine, à me poser une question sans me demander de signer un communiqué. »', humeur: 1 }
    ];
  }
  L.npcs.fleming.adieu = '« Je vous laisse travailler, inspecteur. »';
  L.npcs.fleming.voix = [
    { comp: 'Psychologie', seuil: 50, dit: 'Trois jours sans dormir, et il range ses crayons par taille. Un homme qui garde le contrôle de ce qu’il peut encore contrôler.' },
    { comp: 'Trouver Objet Caché', seuil: 55, sait: ['MEURTRES'], dit: 'Sous le buvard, le coin d’un rapport : trois feuillets, une signature de légiste, et une ligne soulignée deux fois, à l’encre rouge.' }
  ];
  L.npcs.fleming.dialogue = [
    { id: 'quoi', sauf: 'meurtres', cond: function (api) { return !api.sait('MEURTRES'); }, dit: '« Sur quoi travaillez-vous, inspecteur ? »',
      r: '« Sur des choses qui ne vous regardent pas, {m}. Les journaux en parleront bien assez tôt. »' },
    { id: 'meurtres', sait: ['MEURTRES'], dit: '« C’est vous qui avez l’affaire du Chelsea Arms ? »', sujet: 'meurtres', theme: 'le Chelsea Arms', suite: [
      { id: 'nom', ton: 'relancer', theme: 'les passeports', dit: '« Les trois portaient vraiment le même nom ? »',
        r: '« Mehmet Makryat, sur les trois passeports. Même photographie floue, même tampon de Constantinople. L’ambassade jure que ce sont des faux. » Il hausse les épaules. « Les Turcs jurent beaucoup, cette semaine. »', suite: [
          { id: 'turcs', ton: 'douter', dit: '« Et vous croyez l’ambassade ? »',
            r: '« Je ne crois personne, {m}. C’est mon métier. » Il croise les mains. « Mais un attaché m’a dit, sans que je lui demande rien, que ce nom-là ne lui plaisait pas. Pas le nom d’un homme. Le nom d’une vieille histoire. »' },
          { id: 'photos', ton: 'relancer', dit: '« Je peux voir ces passeports ? »',
            r: '« Non. » Un temps. « Mais je peux vous dire que les trois photographies se ressemblent comme des frères. Le même nez, la même bouche, le même regard de travers. »',
            voix: [{ comp: 'Psychologie', seuil: 50, dit: 'Il n’aurait pas dû vous dire cela. Il l’a dit exprès : il veut voir ce que vous en ferez.' }] },
          { id: 'confrere', metier: 'antiquaire', dit: '« Makryat… Un antiquaire porte ce nom, à Islington. Un confrère. »',
            r: '« Vous le connaissez ? » Il note quelque chose. « Brophy Lane. Nous y sommes allés : boutique fermée, personne. Si vous apprenez quoi que ce soit sur votre confrère, c’est à moi que vous le dites. »',
            fait: function (api) { if (!api.has('ADRESSE')) api.clue('ADRESSE'); if (H.learn) H.learn(api, 'islington'); } }
        ] },
      { id: 'vendetta', comp: 'Psychologie', pourquoi: 'deviner ce que pense vraiment Fleming', dit: '« Vous ne croyez pas vous-même à cette vendetta. »',
        redit: '« Cette vendetta, inspecteur. Vous n’y croyez toujours pas. »',
        ok: { r: 'Il vous fixe un long moment. « Non. Une vendetta, ça crie, ça se vante. Là, rien. Trois hommes tués proprement, sans un bruit, et l’assassin sorti par une porte qu’on a refermée derrière lui. » Il pose la main sur le dossier. « Ça, ce n’est pas dans le Times. »', humeur: 1, theme: 'la porte refermée', suite: laPorte() },
        ko: { r: '« Ce que je crois ne vous regarde pas, {m}. » Il retourne à ses papiers.', humeur: -1 } },
      { id: 'temoins', ton: 'relancer', dit: '« Personne n’a rien entendu ? Dans un hôtel ? »',
        r: '« Personne. Ni le voisin de palier, ni le veilleur, ni le réceptionniste, qui me le répète avec une constance admirable. » Il tapote son crayon. « Trois hommes ne meurent pas en silence, {m}. Pas d’habitude. »' }
    ] },
    { id: 'rendre_tard', cond: et(aCle, dejaDit('fleming', ['vendetta.ok.porte', 'presser.ok.porte'])), sauf: ['vendetta.ok.porte.rendre', 'presser.ok.porte.rendre'], ton: 'geste',
      dit: '« La clé de la chambre 14, inspecteur. Je crois que je l’ai. » (La poser sur son bureau.)', r: rendreR, humeur: 2, ouvre: ['corps'], fait: rendreCle },
    // le métier ouvre des portes que la politesse n'ouvre pas
    { id: 'corps', sait: ['MEURTRES'], apres: 'meurtres', metier: 'medecin', comp: 'Crédit', pourquoi: 'qu’un médecin de Harley Street se fasse ouvrir le dossier',
      dit: '« Montrez-moi le rapport du légiste. Je vous dirai ce qu’il ne dit pas. »',
      ok: { r: 'Fleming hésite, puis pousse trois feuillets vers vous. « Lisez. Ici. Vous n’avez rien vu. » Trois coups au cœur, nets, d’une lame fine. Et au bas de chaque page, une ligne que le légiste a soulignée deux fois : la peau manquait. Le torse chez le premier, les bras chez le deuxième, les jambes chez le dernier. Prélevée avec soin.',
        fait: function (api) { if (!api.has('ECORCHES')) api.clue('ECORCHES'); }, theme: 'le rapport du légiste', suite: [
          { id: 'soin', ton: 'relancer', dit: '« Avec soin… Un chirurgien ? »',
            r: '« Le légiste dit : un boucher qui aurait appris la chirurgie. Ou l’inverse. » Fleming reprend les feuillets. « Il a passé la nuit à vomir, {m}. Ça ne lui était pas arrivé depuis la Somme. »' },
          { id: 'trophee', ton: 'douter', dit: '« Un trophée. Ou une collection. »',
            r: '« C’est ce que je crains. » Il range le rapport sous clé. « Et quand on collectionne, on n’en reste pas à trois. »',
            voix: [{ comp: 'Médecine', seuil: 60, dit: 'Le torse, les bras, les jambes. Trois pièces, trois hommes. Il manque la tête et les mains. Quelqu’un assemble quelque chose.' }] }
        ] },
      ko: { r: '« Vous êtes médecin, pas policier, {m}. Le légiste a fait son travail. »', humeur: -1 },
      rouvre: function (api) { return !!api.flag('cleRendue'); } },
    { id: 'courier', sait: ['MEURTRES'], apres: 'meurtres', metier: 'journaliste', comp: 'Baratin', pourquoi: 'faire parler un policier qui se méfie de la presse',
      dit: '« Le Courier publiera ce que vous voudrez bien me dire, inspecteur. Ou ce que je trouverai seul{e}. »',
      ok: { r: 'Il soupire. « Écrivez plutôt ceci, et rien d’autre : chacun des trois avait en poche le même télégramme. “Venez à Londres immédiatement. Urgent.” Signé d’une seule lettre, M. » Il vous désigne la porte. « Si vous l’imprimez avant que je vous le dise, je vous fais arrêter pour obstruction. »',
        fait: function (api) { if (!api.has('TELEGRAMME')) api.clue('TELEGRAMME'); } },
      ko: { r: '« Écrivez ce que vous voulez. Et sortez. » Le planton vous raccompagne jusqu’au trottoir.', fin: 'muet', boude: 180 } },
    { id: 'smith', dit: '« Vous connaissez le professeur Smith ? »', sujet: 'smith', theme: 'le professeur Smith', suite: [
      { id: 'rigby', ton: 'relancer', sait: ['INCENDIE'], dit: '« Le sergent Rigby, aux incendies ? »',
        r: '« Deuxième étage, au fond du couloir. Un brave homme. Il croit aux feux de cheminée comme d’autres croient au Père Noël. »' },
      { id: 'ami', ton: 'confier', sait: ['INCENDIE'], dit: '« Smith est un ami. Un vieil ami. »',
        r: '« Alors je suis désolé pour vous, {m}. » Il le dit sans ironie. « Si vous apprenez où il est, dites-le-moi. Pas pour l’arrêter. Pour qu’il reste en vie. »', humeur: 1 }
    ] },
    { id: 'aide', dit: '« Je pourrais peut-être vous aider. »', sujet: 'aide', theme: 'un fait', suite: [
      { id: 'moustache', ton: 'affirmer', cond: function (api) { return api.has('OBSERVATEUR'); }, dit: '« Un homme brun, moustachu, surveillait le professeur Smith vendredi soir, à l’Institut impérial. »',
        r: 'Fleming note, sans lever les yeux. « Brun, moustachu. Comme la moitié de Londres, {m}. » Puis il souligne. « Mais je le note. »' },
      { id: 'rien', ton: 'avouer', dit: '« Je n’ai pas encore de fait. Juste une impression. »',
        r: '« Alors revenez quand elle aura grandi. » Il ne vous chasse pas, pourtant. Il attend, au cas où elle grandirait tout de suite.' }
    ] },
    { id: 'presser', sait: ['MEURTRES'], apres: 'meurtres', comp: 'Intimidation', ton: 'conflit', rouge: true, pourquoi: 'bousculer un inspecteur sous pression',
      dit: '« Trois morts et pas un suspect. Vos supérieurs doivent commencer à s’impatienter. »',
      ok: { r: 'Sa mâchoire se crispe. « Mes supérieurs veulent un Turc, {m}. N’importe lequel. Moi, je veux le bon. » Il se penche par-dessus son bureau. « Si vous avez quelque chose, c’est maintenant ou jamais. »', theme: 'la porte refermée', suite: laPorte() },
      ko: { r: '« Sortez. » Il ne lève même pas les yeux. « Le planton vous raccompagne. Et ne revenez pas aujourd’hui. »', fin: 'muet', boude: 240, humeur: -1 } }
  ];

  // ================================================================ le réceptionniste du Chelsea Arms
  L.npcs.chelseaclerk.adieu = '« Merci. Je ne vous retiens pas. »';
  L.npcs.chelseaclerk.voix = [
    { comp: 'Psychologie', seuil: 40, sait: ['MEURTRES'], dit: 'Il a raconté la même histoire vingt fois. Les phrases sortent toutes seules, polies comme des galets. Pour en avoir une neuve, il faudra le sortir de son récit.' }
  ];
  L.npcs.chelseaclerk.dialogue = [
    { id: 'quoi', cond: function (api) { return !api.sait('MEURTRES'); }, dit: '« Que s’est-il passé, ici ? »', sujet: 'quoi' },
    { id: 'chambre', sait: ['MEURTRES'], dit: '« La chambre 14, c’est là qu’on les a trouvés ? »', sujet: 'meurtres', theme: 'la chambre 14', suite: [
      { id: 'entendu', ton: 'douter', dit: '« Rien entendu ? Trois hommes, dans une seule chambre ? »',
        r: '« Rien, {m}. Ni cri, ni dispute. Les cloisons sont minces, ici : Mr Hobbs, à la 15, ronfle, et on l’entend depuis l’escalier. Cette nuit-là, il n’a rien entendu non plus. »',
        voix: [{ comp: 'Écouter', seuil: 45, dit: 'Des cloisons où l’on entend ronfler, et pas un bruit cette nuit-là. Ils ne se sont pas battus. Ils ne se sont pas méfiés. Ils connaissaient leur visiteur.' }] },
      { id: 'arrivees', ton: 'relancer', dit: '« Ils sont arrivés ensemble ? »',
        r: '« Séparément, {m}. Un le jeudi, un le vendredi, le dernier le samedi soir. Chacun a demandé le locataire de la 14. Chacun est monté. Aucun n’est redescendu. »', reste: true },
      { id: 'agent', ton: 'relancer', dit: '« Et l’agent, au pied de l’escalier ? »',
        r: '« Il est là depuis lundi, {m}. Il ne laisse monter personne, pas même les femmes de chambre. Moi, je trouve qu’il garde surtout la cuisine. » Un sourire las.' }
    ] },
    { id: 'locataire', sait: ['MEURTRES'], dit: '« Qui avait loué la 14 ? »',
      r: '« Un M. Makryat, {m}. Un vieux monsieur, très courtois, qui payait d’avance et ne recevait personne. On ne l’a jamais revu. »', theme: 'le locataire', suite: [
        { id: 'vieux', ton: 'relancer', dit: '« Vieux comment ? »',
          r: '« Soixante-dix ans, au bas mot. Le dos voûté, des gants en plein mois de janvier, même pour signer le registre. » Il hésite. « Et une voix de jeune homme. Ça m’avait frappé. »',
          voix: [{ comp: 'Psychologie', seuil: 50, dit: 'Il frissonne en disant « une voix de jeune homme ». Ce détail-là, il ne l’a pas raconté à la police. Il croyait l’avoir inventé.' }] },
        { id: 'sorties', ton: 'relancer', dit: '« Il sortait souvent ? »',
          r: '« La nuit, {m}. Il rentrait au matin, des paquets sous le bras, enveloppés de papier brun. On n’a jamais su ce qu’il y avait dedans. On n’a jamais voulu savoir. »' }
      ] },
    { id: 'mary', sait: ['MEURTRES'], comp: 'Charme', ton: 'charme', pourquoi: 'mettre en confiance un homme à bout de nerfs',
      dit: '« Vous devez être épuisé. Ce n’est pas vous qui les avez trouvés, j’espère ? »',
      ok: { sujet: 'femme', theme: 'la petite Mary', suite: [
          { id: 'boucherie', ton: 'relancer', dit: '« La boucherie ? Que voulait-elle dire ? »',
            r: '« Elle a grandi derrière l’étal de son père, à Smithfield, {m}. Elle sait ce que ça sent, une viande qu’on vient de travailler. » Il pâlit. « Je n’en sais pas plus, et je ne veux pas en savoir plus. »' },
          { id: 'voir', ton: 'affirmer', dit: '« J’aimerais lui parler. »',
            r: '« Elle est rentrée chez sa mère, à Bermondsey, {m}. Laissez-la tranquille, je vous en prie. Elle a dix-sept ans. »' }
        ] },
      ko: { r: '« Je ne suis pas payé pour bavarder, {m}. » Il essuie son comptoir, qui n’en a pas besoin.', ouvre: ['piece'] } },
    { id: 'piece', cache: true, ton: 'geste', dit: '(Glisser une demi-couronne sur le comptoir.) « Pour votre peine. »',
      cond: function (api) { return (api.s.money || 0) >= 0.125; },
      r: 'La pièce disparaît sous sa main. Il regarde l’agent, au pied de l’escalier, puis se penche.',
      fait: function (api) { api.pay && api.pay(0.125); api.topic('chelseaclerk', 'femme'); } },
    { id: 'fleming', sait: ['MEURTRES'], comp: 'Baratin', diff: 'difficile', ton: 'ruse', pourquoi: 'se faire passer pour un envoyé de Scotland Yard',
      dit: '« Je viens de la part de l’inspecteur Fleming. Il voudrait la fiche du locataire. »',
      ok: { r: 'Il blêmit, sort le grand registre et le tourne vers vous. D’une écriture penchée, à l’encre violette : « M. Makryat, antiquaire, 3, Brophy Lane, Islington. » « L’inspecteur l’a déjà recopiée deux fois, {m}. »',
        fait: function (api) { if (!api.has('ADRESSE')) api.clue('ADRESSE'); if (H.learn) H.learn(api, 'islington'); } },
      ko: { r: '« De la part de l’inspecteur ? » Il lève la voix vers l’escalier. « Agent ! Monsieur vient de la part de l’inspecteur Fleming ! » L’agent se retourne. Vous jugez plus prudent d’être déjà dans la rue quand il arrivera au comptoir.', fin: 'muet', boude: 120 } },
    { id: 'cle', cond: aCle, ton: 'geste', dit: '(Poser la clé de la chambre 14 sur le comptoir.)', sujet: 'cle', theme: 'la clé', suite: [
      { id: 'trottoir', ton: 'confier', dit: '« Ramassée sur un trottoir, à Kensington. »',
        r: '« Sur un trottoir ? » Il réfléchit. « Alors quelqu’un l’a perdue en courant, {m}. Personne ne perd une plaque pareille en marchant : elle pèse une livre. »' },
      { id: 'police', ton: 'affirmer', dit: '« Je devrais la remettre à la police. »',
        r: '« À l’inspecteur Fleming, {m}. Pas à l’agent. L’agent la perdrait, ou il la vendrait aux journaux. »' }
    ] },
    { id: 'reproche', sait: ['MEURTRES'], ton: 'conflit', humeur: -1, dit: '« Trois morts sous votre toit, et personne n’a rien entendu ? »',
      r: '« Rien, {m}. Et je l’ai déjà dit trois fois à la police. » Il se ferme comme un tiroir.', ferme: ['mary'] }
  ];

  // ================================================================ Mr Pratt, le concierge de votre hôtel
  var pasEncore = function (flag) { return function (api) { return !api.flag(flag); }; };
  var telParis = et(function (api) { return api.sait('TELEGRAMME'); }, pasEncore('telParis'));
  var telStamboul = et(function (api) { return api.has('QUETE'); }, pasEncore('telStamboul'));
  var telAmi = pasEncore('telAmi');
  var adMak = et(function (api) { return api.has('MEURTRES'); }, pasEncore('adMak'));
  var adTrain = et(function (api) { return api.has('TRAIN') || api.has('STANLEY') || api.has('MEURTRES'); }, pasEncore('adTrain'));
  var adSmith = pasEncore('adSmith');
  var avantMeurtres = function (api) { return jour(api) < 3; };
  L.npcs.concierge.adieu = '« Merci, Mr Pratt. »';
  L.npcs.concierge.voix = [
    { comp: 'Psychologie', seuil: 40, dit: 'Un sourire de comptoir, poli au millimètre. Mais ses yeux font l’inventaire : vos chaussures, votre col, votre portefeuille. Mr Pratt sait toujours ce que vaut un client, et ce qu’il vaut pour un client.', ouvre: ['pourboire'] }
  ];
  L.npcs.concierge.dialogue = [
    { id: 'courrier', toujours: true, dit: '« Du courrier pour moi ? »', sujet: 'courrier' },
    { id: 'telegramme', toujours: true, cond: function (api) { return telParis(api) || telStamboul(api) || telAmi(api); }, dit: '« J’aurais un télégramme à envoyer. »',
      r: '« Un télégramme, {m} ? Le bureau de Southampton Row est à deux pas, mais je m’en charge. Pour où ? »', theme: 'le télégramme',
      voix: [{ comp: 'Psychologie', seuil: 45, dit: 'Il lira chaque mot avant de le transmettre. Il les lit tous. Un homme qui sait beaucoup de choses, et qui aimerait qu’on le sache.', ouvre: ['pourboire'] }],
      suite: [
        { id: 'paris', cond: telParis, toujours: true, dit: '« À la Sûreté générale, à Paris. Sur ces télégrammes signés « M. ». »', sujet: 'telParis' },
        { id: 'stamboul', cond: telStamboul, toujours: true, dit: '« Au musée de Topkapı, à Constantinople. »', sujet: 'telStamboul' },
        { id: 'ami', cond: telAmi, toujours: true, ton: 'confier', dit: '« À un ami. Qu’il s’inquiète, si je disparais. »', sujet: 'telAmi' }
      ] },
    { id: 'annonce', toujours: true, cond: function (api) { return adSmith(api) || adMak(api) || adTrain(api); }, dit: '« Je voudrais passer une petite annonce. »',
      r: '« Une annonce dans le Times ? Rien de plus simple, {m} : je la dépose avant midi, elle paraît demain. Que doit-elle chercher ? »', theme: 'l’annonce', suite: [
        { id: 'smith', cond: adSmith, toujours: true, dit: '« Des nouvelles du professeur Smith. »', sujet: 'adSmith' },
        { id: 'mak', cond: adMak, toujours: true, dit: '« Quiconque a connu Mehmet Makryat. »', sujet: 'adMak' },
        { id: 'train', cond: adTrain, toujours: true, dit: '« Un train miniature, vendu à Islington. »', sujet: 'adTrain' }
      ] },
    { id: 'lieux', toujours: true, dit: '« Où pourrais-je trouver des renseignements ? »', sujet: 'lieux' },
    { id: 'billets', cond: function (api) { return api.has('QUETE') && !api.item(H.BILLETS); }, dit: '« Pouvez-vous me réserver des billets pour le continent ? »', sujet: 'billets' },
    { id: 'smith', dit: '« Vous connaissez le professeur Smith ? »', sujet: 'smith', theme: 'le professeur Smith', suite: [
      { id: 'ashworth', ton: 'relancer', cond: function (api) { return !api.sait('INCENDIE'); }, dit: '« La voyante de Lady Ashworth ? »', sujet: 'vane' },
      { id: 'domestique', ton: 'douter', sait: ['INCENDIE'], dit: '« Le domestique, filer ? Beddows ? Ça m’étonnerait. »',
        r: '« On ne connaît jamais les domestiques, {m}. Eux nous connaissent. C’est toute la différence. » Il redresse un porte-plume qui n’en avait pas besoin.' },
      { id: 'cuisines', ton: 'relancer', sait: ['INCENDIE'], dit: '« Que dit-on d’autre, dans les cuisines ? »',
        r: '« Que ça sentait l’essence jusqu’à Abbey Road, {m}. Et que le feu est parti du bureau du professeur. Pas de la cuisine, pas de la cave : du bureau. » Il baisse la voix. « Les feux de cheminée ne commencent pas dans les bureaux. »' }
    ] },
    { id: 'ragots', dit: '« Quelles nouvelles, dans le quartier ? »', sujet: 'ragots', theme: 'les nouvelles', suite: [
      { id: 'pas', ton: 'relancer', cond: avantMeurtres, theme: 'les pas au plafond', dit: '« Des pas au plafond ? »', sujet: 'dame', suite: [
        { id: 'medium', ton: 'relancer', dit: '« Elle a consulté quelqu’un, pour ces pas ? »', sujet: 'vane' },
        { id: 'monter', ton: 'humour', dit: '« Vous êtes monté voir, Mr Pratt ? »',
          r: '« Moi ? » Il rit, un peu jaune. « Je suis concierge, {m}, pas exorciste. Et le grenier est condamné. On ne condamne pas un grenier sans raison. »' }
      ] },
      { id: 'collegue', ton: 'relancer', cond: function (api) { return !avantMeurtres(api); }, sait: ['MEURTRES'], dit: '« Votre collègue du Chelsea Arms, il vous a dit autre chose ? »',
        r: '« Que la petite femme de chambre ne remonte plus les étages, {m}. Et que l’agent, devant l’escalier, a demandé à être relevé. Deux fois. » Il range son registre. « Un agent de police qui a peur d’un escalier. On aura tout vu. »' }
    ] },
    { id: 'medium', sait: ['HANTISES'], cond: function (api) { return !api.has('VANE'); }, dit: '« Y a-t-il une médium, dans le quartier ? »', sujet: 'vane' },
    { id: 'pourboire', cache: true, ton: 'geste', cond: function (api) { return (api.s.money || 0) >= 0.05; },
      dit: '(Glisser un shilling sur le comptoir.) « Pour vos bons offices, Mr Pratt. »',
      r: 'Le shilling disparaît comme par enchantement. Mr Pratt se penche d’un millimètre de plus. « Si je puis me permettre, {m}… »', humeur: 1,
      // ce que vaut un shilling : la nouvelle du jour que vous n'avez pas encore
      fait: function (api) {
        if (api.pay) api.pay(0.05);
        if (api.s.min >= 1440 + 23 * 60 && !api.sait('INCENDIE')) api.topic('concierge', 'smith');
        else if (jour(api) >= 3 && !api.sait('MEURTRES')) api.topic('concierge', 'ragots');
        else if (!api.has('VANE')) api.topic('concierge', 'vane');
        else api.npc('concierge', '« Rien de neuf aujourd’hui, {m}. Mais j’aurai l’oreille qui traîne, je vous le promets. »');
      } },
    { id: 'radiateur', ton: 'humour', dit: '« Votre radiateur m’a réveillé trois fois cette nuit. »',
      r: '« Le chauffagiste vient jeudi, {m}. » Une pause. « Il vient jeudi depuis novembre. »' },
    { id: 'm_medecin', metier: 'medecin', dit: '« Vous toussez, Mr Pratt. Ce brouillard ne vous vaut rien. »',
      r: '« Trente ans de brouillard, docteur. Je suis vacciné. » Il tousse encore, et rosit de plaisir qu’un médecin de Harley Street s’intéresse à ses bronches.', humeur: 1 },
    { id: 'm_journaliste', metier: 'journaliste', ton: 'conflit', dit: '« Vous lisez les télégrammes avant de les envoyer, Mr Pratt ? »',
      r: '« Jamais, {m} ! » Il rougit jusqu’aux oreilles. « Enfin, pas en entier. »' },
    { id: 'm_antiquaire', metier: 'antiquaire', ton: 'flatter', dit: '« Ce comptoir, c’est de l’acajou de Cuba, n’est-ce pas ? »',
      r: '« Vous avez l’œil, {m} ! Personne ne le remarque jamais. » Il le caresse du plat de la main, comme un chat.', humeur: 1 }
  ];

  // ================================================================ le reste de Londres
  var sait = function (k) { return function (api) { return api.sait(k); }; };
  var pasSu = function (k) { return function (api) { return !api.sait(k); }; };

  // ---------------------------------------------------------------- le sergent Rigby, brigade des incendies
  L.npcs.rigby.adieu = '« Merci, sergent. »';
  L.npcs.rigby.dialogue = [
    { id: 'incendie', garde: true, sujet: 'incendie', theme: 'l’incendie', suite: [
      { id: 'essence', ton: 'relancer', dit: '« De l’essence ? Dans une bibliothèque ? »',
        r: '« Des bidons entiers, {m}. On l’a versée sur les rayonnages, rangée par rangée, comme on arrose un jardin. Celui qui a fait ça avait tout son temps, et il savait ce qu’il voulait voir brûler. »',
        voix: [{ comp: 'Psychologie', seuil: 50, dit: 'Il dit « celui qui a fait ça » avec une sorte de respect. Le respect d’un artisan pour un autre.' }] },
      { id: 'corps', ton: 'douter', dit: '« Pas de corps… Vous en êtes sûr ? »',
        r: '« Les cendres ne mentent pas, {m}. Un homme qui brûle laisse des os, des dents, une alliance. Là, rien. Le professeur n’était pas dans la maison quand elle a pris feu. » Il hésite. « Ou alors on l’avait emporté avant. »' },
      { id: 'ouvriers', ton: 'relancer', dit: '« Et les ouvriers, sur l’échafaudage ? »', sujet: 'incendie' }
    ] },
    { id: 'beddows', garde: true, sujet: 'beddows', theme: 'le domestique', suite: [
      { id: 'moitie', ton: 'douter', dit: '« Vous n’y croyez qu’à moitié. Pourquoi ? »',
        r: '« Trente et un ans de service, {m}. Un domestique qui veut voler son maître le fait la première année, pas la trente et unième. Et on ne met pas le feu à une maison qu’on a cirée pendant trente ans. » Il tapote son crayon. « Mais un témoin est un témoin. »' },
      { id: 'trouver', ton: 'affirmer', dit: '« Je le connais. Je peux vous aider à le retrouver. »',
        r: '« Alors trouvez-le avant les autres, {m}. Les autres ne lui laisseront pas le temps de s’expliquer. »', humeur: 1 }
    ] },
    { id: 'cocher', garde: true, sujet: 'cocher' },
    { id: 'chelsea', sait: ['MEURTRES', 'INCENDIE'], dit: '« Les trois morts du Chelsea Arms, et maintenant cet incendie. Vous ne voyez pas de lien ? »', sujet: 'makryat' },
    { id: 'm_medecin', metier: 'medecin', dit: '« Vous toussez comme un mineur, sergent. »',
      r: '« Vingt-cinq ans de fumée, docteur. Mes poumons ont la couleur de ma moustache. » Il tousse encore, ravi qu’on s’en soucie.', humeur: 1 },
    { id: 'm_journaliste', metier: 'journaliste', sait: ['INCENDIE'], ton: 'ruse', dit: '« Le Courier aimerait votre avis sur l’incendie, sergent. Officieusement. »',
      r: '« Officieusement ? Écrivez « feu de cheminée, enquête en cours ». Et si je lis « essence » dans votre canard, je saurai d’où ça vient. »' },
    { id: 'm_antiquaire', metier: 'antiquaire', sait: ['INCENDIE'], dit: '« Il y avait des pièces de grande valeur, dans cette bibliothèque. »',
      r: '« Il y en avait. Il n’y en a plus. » Il réfléchit. « Drôle de chose : les vitrines étaient fermées à clé, et les clés n’étaient pas dans les serrures. Le domestique savait ce qu’elles contenaient. Lui seul. »',
      voix: [{ comp: 'Évaluation', seuil: 50, dit: 'Des vitrines fermées, les clés envolées. On emporte d’abord ce qui compte ; on brûle ensuite le reste, pour qu’on ne sache jamais ce qui manque.' }] },
    { id: 'piquer', ton: 'conflit', humeur: -1, sait: ['INCENDIE'], dit: '« Trois jours, et toujours pas de coupable, sergent ? »',
      r: '« J’ai un coupable, {m} : le feu. Pour le reste, je préfère un innocent libre qu’un domestique pendu à tort. » Il retourne à ses rapports.' }
  ];

  // ---------------------------------------------------------------- Mustapha Köprülü, à l'ambassade
  L.npcs.mustapha.adieu = '« Merci de m’avoir reçu{e}. »';
  L.npcs.mustapha.dialogue = [
    { id: 'makryat', garde: true, toujours: true, jet: 'persuasion_mustapha', ton: 'question',
      cond: function (api) { return !api.has('AGE') && api.flag('persMus') !== jour(api); },
      dit: '« Le dossier Makryat, monsieur l’attaché. J’ai besoin de savoir qui il est vraiment. »', redit: '« Le dossier Makryat. Je reviens vous le demander, monsieur l’attaché. »', sujet: 'makryat' },
    { id: 'cafe', garde: true, sait: ['MAKRYAT'], jet: 'charme_mustapha', ton: 'charme', cond: function (api) { return !api.flag('charmeMus'); },
      dit: '« Constantinople me manque, vous savez. Le Bosphore, le soir, et ce café qu’on boit debout. »', sujet: 'cafe' },
    { id: 'presse', dit: '« Nos journaux ne vous ménagent pas, cette semaine. »', sujet: 'presse', theme: 'les journaux', suite: [
      { id: 'republique', ton: 'relancer', dit: '« On se bat chez vous, dites-vous ? »',
        r: '« Un général d’Ankara a chassé le sultan, {m}. Nous aurons une république avant l’été. Vos journaux préfèrent parler de passeports. C’est plus facile à comprendre. »' },
      { id: 'excuser', ton: 'compatir', dit: '« Je suis désolé{e} pour ce qu’ils écrivent. Ils ne savent rien. »',
        r: 'Il incline la tête, surpris. « Vous êtes le premier Anglais à me dire cela, cette semaine. » Un temps. « Le premier Anglais tout court. »', humeur: 1 }
    ] },
    { id: 'mosquee', sait: ['MOSQUEE'], dit: '« Que savez-vous de la Mosquée Maudite ? »', sujet: 'mosquee', theme: 'la Mosquée Maudite', suite: [
      { id: 'chiens', ton: 'relancer', dit: '« Les chiens n’y entrent pas ? »',
        r: '« Les chiens de Stamboul entrent partout, {m}, même dans les cafés. Pas là. Ils s’arrêtent au coin de la rue, et ils grondent. C’est une histoire, je vous dis. » Il ne sourit plus du tout.' }
    ] },
    { id: 'deuil', ton: 'compatir', cond: function (api) { return api.has('AGE') || api.has('DOSSIERS'); }, dit: '« Cette affaire vous touche plus que vous ne le dites. »',
      r: 'Il regarde la fenêtre, la pluie, longtemps. « Mon frère est mort à Gallipoli, {m}, en tirant sur des Anglais qui tiraient sur lui. Ici, je souris à des Anglais toute la journée. Il faut bien que quelque chose me touche. »' },
    { id: 'm_journaliste', metier: 'journaliste', ton: 'conflit', humeur: -1, dit: '« Le Courier se demande si la Turquie vend vraiment ses passeports. »',
      r: '« Le Courier peut se le demander longtemps. » Sa politesse se referme comme un éventail. « Je vous raccompagne ? »' },
    { id: 'm_antiquaire', metier: 'antiquaire', dit: '« Un antiquaire de Constantinople, établi à Islington… Le métier voyage bien. »',
      r: '« Les antiquités voyagent, {m}. Les antiquaires suivent. » Il esquisse un sourire. « Chez nous, on dit qu’un bon antiquaire vend le passé, et qu’un mauvais le rachète. »' },
    { id: 'm_medecin', metier: 'medecin', dit: '« Vous dormez mal, monsieur Köprülü. Ça se voit. »',
      r: '« Le brouillard, docteur. Et le café. » Il repose sa tasse. « Et les lettres de mon ministère, qui me demandent chaque matin pourquoi un nom turc est en première page du Times. »' }
  ];

  // ---------------------------------------------------------------- le buraliste d'Islington
  L.npcs.voisin.adieu = '« Merci, monsieur. »';
  L.npcs.voisin.dialogue = [
    { id: 'police', ton: 'reagir', dit: '« Non, je ne suis pas de la police. Rassurez-vous. »',
      r: '« Tant mieux. Ils sont venus trois fois, ils ont acheté deux paquets de Woodbine en tout. » Il s’essuie les mains sur son gilet. « Alors, qu’est-ce qu’on vous sert ? »', humeur: 1 },
    { id: 'vieux', garde: true, sujet: 'vieux', theme: 'le vieux Turc', suite: [
      { id: 'encore', ton: 'relancer', dit: '« Et avant qu’il ferme ? Quelque chose d’inhabituel ? »', sujet: 'vieux' },
      { id: 'photos', ton: 'douter', sait: ['MEURTRES'], dit: '« Les trois morts des journaux, ce n’était pas lui ? »', sujet: 'photos' },
      { id: 'cle', ton: 'relancer', dit: '« Il vous laissait sa clé, quand il partait ? »', sujet: 'cle' }
    ] },
    { id: 'client', garde: true, sujet: 'client' },
    { id: 'tabac', ton: 'geste', cond: function (api) { return (api.s.money || 0) >= 0.05 && !api.flag('tabacVoisin'); },
      dit: '(Acheter un paquet de tabac, et laisser la monnaie.) « Gardez tout. »',
      r: 'Il empoche la monnaie sans compter. « Vous êtes un vrai client, vous. Pas comme les autres. »', humeur: 1,
      fait: function (api) { if (api.pay) api.pay(0.05); api.flag('tabacVoisin', true); api.topic('voisin', 'client'); } },
    { id: 'm_antiquaire', metier: 'antiquaire', dit: '« J’ai connu sa boutique. De belles pièces, pour un quartier pareil. »',
      r: '« De belles pièces, et jamais un client. Je me suis toujours demandé comment il payait son loyer. » Il baisse la voix. « Il payait en or. Des souverains de la reine Victoria, tout neufs. »',
      voix: [{ comp: 'Évaluation', seuil: 55, dit: 'Des souverains de Victoria, tout neufs, en 1923 : des pièces gardées dans un coffre depuis trente ans. Ou rapportées d’un endroit où le temps ne les a pas touchées.' }] }
  ];

  // ---------------------------------------------------------------- Mrs Atkins, la logeuse de Stoke Newington
  L.npcs.atkins.adieu = '« Merci, Mrs Atkins. »';
  L.npcs.atkins.dialogue = [
    { id: 'payer', garde: true, sujet: 'payer', ton: 'geste', dit: '(Lui donner six pence.) « Pour voir la chambre. »' },
    { id: 'soir', garde: true, sujet: 'soir', theme: 'le soir de la disparition', suite: [
      { id: 'bruit', ton: 'relancer', dit: '« Vous n’avez rien entendu ? Pas un bruit ? »', sujet: 'soir' },
      { id: 'peur', ton: 'compatir', dit: '« Vous dormez encore, la nuit ? »',
        r: 'Elle cesse de sourire. « Pas beaucoup, mon chou. Des fois, j’entends un train. Un petit train, là-haut, qui tourne. Et il n’y a plus de train là-haut. La police l’a emporté. »',
        voix: [{ comp: 'Psychologie', seuil: 45, dit: 'Pour la première fois, elle ne joue pas. Elle a peur, et elle a honte d’avoir peur.' }] }
    ] },
    { id: 'lui', dit: '« Comment était-il, Mr Stanley ? »', sujet: 'lui', theme: 'Mr Stanley', suite: [
      { id: 'photo', ton: 'geste', dit: '(Lui demander si vous pouvez garder la photographie.)',
        r: '« Gardez-la, mon chou. J’en ai une autre. Si vous le retrouvez, dites-lui que sa chambre l’attend. Payée jusqu’à la fin du mois. »' }
    ] },
    { id: 'maquette', garde: true, sujet: 'maquette' },
    { id: 'police', garde: true, sujet: 'police', theme: 'la police', suite: [
      { id: 'poste', ton: 'relancer', dit: '« Le poste est loin ? »',
        r: '« Au coin de Church Street, mon chou. Demandez le sergent, il est gentil. Bête, mais gentil. »' }
    ] },
    { id: 'vane', garde: true, sujet: 'vane', theme: 'la médium', suite: [
      { id: 'wagon', ton: 'relancer', dit: '« Un de ses petits wagons ? »',
        r: '« Un petit wagon de troisième classe, peint à la main. Elle l’a posé sur sa table, et elle a dit qu’il tremblait. Il tremblait, mon chou. Je l’ai vu. »' },
      { id: 'escroc', ton: 'douter', dit: '« Une guinée pour ça ? Elle vous a roulée, Mrs Atkins. »',
        r: '« Peut-être bien. » Elle hausse les épaules. « Mais elle a dit qu’il était heureux. Personne d’autre ne me l’a dit. »' }
    ] },
    { id: 'm_journaliste', metier: 'journaliste', ton: 'flatter', dit: '« Une photo de vous devant la chambre, pour le Courier ? »',
      r: 'Elle se recoiffe aussitôt, bigoudis compris. « Mon profil gauche, mon chou. Et écrivez bien Atkins avec un s. Les gens viendront de Brighton. »', humeur: 1 }
  ];

  // ---------------------------------------------------------------- le sergent de Stoke Newington
  L.npcs.sergent.adieu = '« Merci, sergent Hobbs. »';
  L.npcs.sergent.dialogue = [
    { id: 'stanley', garde: true, sujet: 'stanley', theme: 'Henry Stanley', suite: [
      { id: 'fenetre', ton: 'douter', dit: '« Par la fenêtre ? Au deuxième étage, en pleine nuit ? »',
        r: '« Les gens font des choses étonnantes quand ils ont des dettes, {m}. » Il ne vous regarde pas. « J’ai vu un homme sortir par une lucarne pour échapper à sa belle-mère. »',
        voix: [{ comp: 'Psychologie', seuil: 45, dit: 'Il sait que c’est absurde. Mais l’autre explication, il ne veut même pas la regarder en face.' }] },
      { id: 'suie', ton: 'relancer', dit: '« Et la suie, au plafond ? »',
        r: '« Un réchaud, sans doute. Ou le train électrique. » Il tire sur sa moustache. « Le rapport dit « court-circuit ». Le rapport, c’est moi qui l’ai écrit. »' }
    ] },
    { id: 'credit', garde: true, sujet: 'credit', jet: 'credit_sergent', dit: '« Sergent, entre gens sérieux : le train, et ce qu’on a trouvé dans la chambre. »' },
    { id: 'm_medecin', metier: 'medecin', dit: '« Vous avez vu des restes, sergent ? En tant que médecin, ça m’intéresserait. »',
      r: '« Des restes ? » Il blêmit. « Un peu de cendre grasse sur le tapis, docteur, et une odeur de rôti. Je ne mange plus de rôti. »' }
  ];

  // ---------------------------------------------------------------- Arthur Butter, de l'Association des amis du rail
  L.npcs.butter.adieu = '« Merci de votre accueil, Mr Butter. »';
  L.npcs.butter.dialogue = [
    { id: 'stanley', garde: true, sujet: 'stanley', theme: 'Henry Stanley', suite: [
      { id: 'histoire', ton: 'relancer', dit: '« Pas beaucoup de mémoire pour l’histoire ? »',
        r: '« Il achetait ce qui était beau, {m}, sans demander d’où ça venait. Un collectionneur doit toujours demander d’où ça vient. Toujours. »' }
    ] },
    { id: 'maquette', garde: true, sujet: 'maquette', theme: 'la maquette', suite: [
      { id: 'quatrevingtdixsept', ton: 'relancer', dit: '« L’express de 97 ? Racontez-moi. »', sujet: 'maquette' },
      { id: 'debarrasser', ton: 'douter', dit: '« Vous avez hâte de vous en débarrasser, on dirait. »',
        r: 'Il rit, un peu trop fort. « Moi ? Pas du tout. » Puis, plus bas : « La nuit, à la cave, on l’entend. Un petit roulement, comme un train au loin. Ma femme dit que ce sont les canalisations. »',
        voix: [{ comp: 'Écouter', seuil: 45, dit: 'Là, sous vos pieds. Très faible. Un roulement régulier, ta-tam, ta-tam, qui s’arrête dès que vous retenez votre souffle.' }] }
    ] },
    { id: 'emprunt', garde: true, sujet: 'emprunt', jet: 'credit_butter', dit: '« Vous me la prêteriez, cette maquette ? J’en prendrai le plus grand soin. »' },
    { id: 'voyage', garde: true, sujet: 'voyage' },
    { id: 'diner', garde: true, sujet: 'diner', theme: 'le dîner', suite: [
      { id: 'exception', ton: 'relancer', dit: '« Une circonstance exceptionnelle ? »',
        r: '« Rapportez-moi des nouvelles de Stanley, {m}, et vous dînerez à ma droite. C’est le mieux que je puisse offrir. »' }
    ] },
    { id: 'gravures', ton: 'flatter', dit: '« Quelle collection de gravures ! C’est une Stephenson, là, au-dessus de la cheminée ? »',
      r: '« La Rocket de 1829 ! » Il rayonne. « Vous êtes le premier visiteur en dix ans à la reconnaître. Asseyez-vous, je vous en prie. Un sherry ? »', humeur: 1 },
    { id: 'm_antiquaire', metier: 'antiquaire', dit: '« Une livre pour une telle pièce ? Vous avez fait une affaire, ou on vous l’a refilée. »',
      r: '« On me l’a refilée, {m}, vous avez l’œil. » Il soupire. « Stanley l’avait payée une livre à un antiquaire d’Islington, qui avait l’air pressé qu’elle s’en aille. Personne ne vend une pièce pareille une livre. Personne d’honnête. »' }
  ];

  // ---------------------------------------------------------------- Randolph Alexis, dans le train de 1897
  L.npcs.alexis.adieu = '« Excusez-moi. »';
  L.npcs.alexis.dialogue = [
    { id: 'lui', garde: true, sujet: 'lui', theme: 'son histoire', suite: [
      { id: 'ennemis', ton: 'relancer', dit: '« Fuir vos ennemis ? Quels ennemis ? »',
        r: '« Des hommes qui voulaient ce que j’avais trouvé. Ils doivent être morts, depuis. Tout le monde meurt, dehors. Ici, c’est plus économique. »' },
      { id: 'porte', ton: 'relancer', dit: '« Une porte dans la cloison ? Comment ? »', sujet: 'lui' },
      { id: 'mentir', ton: 'douter', dit: '« Vous mentez, Alexis. Pas tout le temps, mais vous mentez. »',
        r: 'Il sourit, de toutes ses dents. « Tout le monde ment, très cher. Moi, j’ai eu vingt-cinq ans pour m’entraîner. »', humeur: -1 }
    ] },
    { id: 'temps', dit: '« Depuis combien de temps êtes-vous ici ? »', sujet: 'temps', theme: 'le temps', suite: [
      { id: 'corriger', ton: 'affirmer', dit: '« Nous sommes en 1923, Alexis. »',
        r: 'Il cesse de sourire. Il regarde les traits du plafond, longtemps. « Alors j’ai mal compté. » Sa voix est très calme. « Alors j’ai beaucoup dormi. »',
        voix: [{ comp: 'Psychologie', seuil: 50, dit: 'Il le savait. Il voulait seulement vous l’entendre dire.' }] },
      { id: 'taire', ton: 'silence', dit: '(Ne pas le corriger.)', recit: 'Vous laissez l’année 1911 flotter dans le wagon, avec la poussière.' }
    ] },
    { id: 'plan', garde: true, sujet: 'plan' },
    { id: 'morts', dit: '« Et ces… choses, dehors ? »', sujet: 'morts', theme: 'les morts', suite: [
      { id: 'vouloir', ton: 'relancer', dit: '« Ce que j’ai ? »',
        r: '« Votre chaleur, votre poids, votre place dans le monde. Ils sont partis sans bagages, voyez-vous. Ils voudraient bien les vôtres. »' }
    ] },
    { id: 'albert', ton: 'douter', dit: '« D’autres voyageurs sont passés par ici ? »', sujet: 'albert' },
    { id: 'psy', garde: true, sujet: 'psy', jet: 'psy_alexis', ton: 'silence', dit: '(L’observer, sans rien dire.)' }
  ];

  // ---------------------------------------------------------------- Henry Stanley, dans le train de 1897
  L.npcs.stanley.adieu = '« Je reviens, Henry. Je vous le promets. »';
  L.npcs.stanley.dialogue = [
    { id: 'histoire', garde: true, sujet: 'histoire', theme: 'ce qui lui est arrivé', suite: [
      { id: 'calmer', ton: 'compatir', dit: '« Calmez-vous, Henry. Vous êtes vivant. Nous allons sortir d’ici. »',
        r: 'Il serre vos mains si fort qu’elles vous font mal. « Vous promettez ? Personne ne sort d’ici. Personne. Les autres disaient ça aussi, au début. »', humeur: 1 },
      { id: 'butter', ton: 'relancer', dit: '« Mr Butter s’inquiète pour vous. Mrs Atkins aussi. »',
        r: '« Arthur ? » Il rit, en pleurant. « Le brave Arthur. Il m’avait dit de me méfier des affaires trop belles. Une livre, pour une merveille pareille ! Dites-lui qu’il avait raison. Dites-lui que ce n’est pas sa faute. »' }
    ] },
    { id: 'alexis', dit: '« Et Alexis ? Vous lui faites confiance ? »', sujet: 'alexis', theme: 'Alexis', suite: [
      { id: 'gigot', ton: 'relancer', dit: '« Comme un gigot ? »',
        r: '« Il compte, la nuit. Les passagers, les places, les rations. Il dit qu’il faut toujours prévoir. » Il frissonne. « Prévoir quoi ? »' }
    ] },
    { id: 'trains', ton: 'humour', dit: '« Vous aimez toujours les trains, Henry ? »', sujet: 'trains' }
  ];

  // ---------------------------------------------------------------- le conservateur du British Museum
  L.npcs.bibliothecaire.adieu = '« Merci. Je vous laisse à vos livres. »';
  L.npcs.bibliothecaire.dialogue = [
    { id: 'carte', garde: true, sujet: 'carte' },
    { id: 'chut', ton: 'humour', dit: '(À voix très basse.) « Pardon. On m’a dit que les livres ici écoutent aux portes. »',
      r: 'Le lorgnon tremble. Est-ce un sourire ? « Les livres, non. Moi, oui. » Il vous fait signe d’approcher.', humeur: 1 },
    { id: 'smith', dit: '« Le professeur Smith venait souvent travailler ici ? »',
      r: '« Le mardi et le jeudi, place 14, toujours la même. Il rendait ses livres à l’heure et ne cornait jamais les pages. » Une pause. « Ces derniers mois, il demandait des ouvrages en turc ancien. Et il prenait des notes dans un petit carnet noir, qu’il ne quittait pas. »' },
    { id: 'm_professeur', metier: ['professeur', 'archeologue', 'antiquaire'], dit: '« Je suis un habitué de la salle de lecture, vous savez. »',
      r: 'Il vous détaille, puis consulte son registre. « En effet. » Le ton se réchauffe d’un degré. « Vous connaissez donc le règlement. Et le règlement vous connaît. »', humeur: 1 }
  ];

  // ---------------------------------------------------------------- l'agent de faction et le laitier, à St John's Wood
  L.npcs.agentsj.adieu = '« Bon courage, agent. »';
  L.npcs.agentsj.dialogue = [
    { id: 'proprio', ton: 'confier', dit: '« Je connaissais le propriétaire. C’est un ami. »',
      r: '« Ah. » Il ôte son casque, gêné, le remet. « Désolé, {m}. Vraiment. On espère tous qu’il est quelque part, au chaud. »', humeur: 1 },
    { id: 'feu', garde: true, sujet: 'feu', theme: 'l’incendie', suite: [
      { id: 'rigby', ton: 'relancer', dit: '« Qui s’occupe de l’enquête ? »', sujet: 'feu' }
    ] },
    { id: 'beddows', garde: true, sujet: 'beddows', theme: 'le domestique', suite: [
      { id: 'traces', ton: 'relancer', dit: '« Et ce laitier dont on parle ? »', sujet: 'beddows' }
    ] },
    { id: 'fouiller', garde: true, sujet: 'fouiller', ton: 'question', dit: '« Je pourrais jeter un œil aux ruines ? Deux minutes. »' },
    { id: 'the', ton: 'geste', cond: function (api) { return !api.flag('agentLaisse') && (api.s.money || 0) >= 0.05; },
      dit: '(Lui rapporter un thé brûlant de la cabane du cocher, au coin de la rue.)',
      r: 'Il prend le gobelet à deux mains, comme une relique. « Vous êtes un saint, {m}. » Il regarde à droite, à gauche. « Deux minutes, alors. Je n’ai rien vu. »',
      fait: function (api) { if (api.pay) api.pay(0.05); api.flag('agentLaisse', true); } }
  ];
  L.npcs.laitier.adieu = '« Merci. Bonne tournée. »';
  L.npcs.laitier.dialogue = [
    { id: 'vu', garde: true, sujet: 'vu', theme: 'cette nuit-là', suite: [
      { id: 'ensuite', ton: 'relancer', dit: '« Et ensuite ? »', sujet: 'vu' },
      { id: 'visage', ton: 'relancer', dit: '« Vous avez vu son visage ? »', sujet: 'visage',
        voix: [{ comp: 'Psychologie', seuil: 45, dit: '« Les souliers d’un autre. » Il ne cherche pas l’effet. Il a vraiment vu un homme mal à l’aise dans son propre corps.' }] },
      { id: 'cocher', ton: 'relancer', dit: '« Le cocher, vous le reconnaîtriez ? »', sujet: 'vu' }
    ] },
    { id: 'pinte', ton: 'geste', sait: ['FUYARD'], cond: function (api) { return (api.s.money || 0) >= 0.05 && !api.flag('pinteLaitier'); },
      dit: '(Lui offrir de quoi se payer une pinte.) « Pour la peine. »',
      r: '« Ça, c’est parlé. » Il empoche la pièce. « Vous savez quoi ? Le fardeau, sur son épaule… ça bougeait. Un peu. Je l’ai dit à personne, on m’aurait pris pour un ivrogne. »',
      fait: function (api) { if (api.pay) api.pay(0.05); api.flag('pinteLaitier', true); } }
  ];

  // ---------------------------------------------------------------- Mrs Pike, à la morgue du Daily Courier
  L.npcs.pike.adieu = '« Merci, Mrs Pike. »';
  L.npcs.pike.dialogue = [
    { id: 'admirer', ton: 'flatter', dit: '« Quel ordre, Mrs Pike. On pourrait retrouver une virgule de 1850, ici. »',
      r: '« De 1832, {m}. Avant, c’était un capharnaüm. » Elle se redresse d’un centimètre. « Que cherchez-vous ? Je vous le trouve en dix minutes. »', humeur: 1 },
    { id: 'aide', dit: '« Comment marche votre classement ? »', sujet: 'aide' },
    { id: 'alexis', garde: true, sujet: 'alexis' },
    { id: 'makryat', garde: true, sujet: 'makryat' },
    { id: 'stanley', garde: true, sujet: 'stanley' },
    { id: 'smith', garde: true, sujet: 'smith', theme: 'le professeur Smith', suite: [
      { id: 'vane', ton: 'relancer', dit: '« Les médiums qu’il a démasqués, vous avez leurs dossiers ? »', sujet: 'vane' }
    ] },
    { id: 'm_journaliste', metier: 'journaliste', ton: 'humour', dit: '« Promis, Mrs Pike, cette fois je ne corne aucune page. »',
      r: '« C’est ce que vous disiez la dernière fois, Miss Doyle. Et la fois d’avant. » Elle vous tend pourtant les gants de coton blanc. « Mettez ça. »' }
  ];

  // ---------------------------------------------------------------- Mrs Hortense Vane, médium
  L.npcs.vane.adieu = '« Je vous laisse, Mrs Vane. »';
  L.npcs.vane.dialogue = [
    { id: 'seance', garde: true, sujet: 'seance' },
    { id: 'smith', garde: true, sujet: 'smith', theme: 'le professeur Smith', suite: [
      { id: 'gaze', ton: 'relancer', dit: '« Il a tiré sur votre gaze ? »',
        r: '« De la mousseline de Lyon, très {cher}, la plus fine. Il l’a brandie comme un drapeau. Les gens ont ri. Les gens rient toujours, quand on leur retire ce qu’ils aimaient. »' },
      { id: 'rancune', ton: 'douter', dit: '« Vous lui en voulez encore. »',
        r: '« Lui en vouloir ? » Elle rit, sans joie. « Il avait raison, très {cher}. C’est ce qu’on ne pardonne pas. »' }
    ] },
    { id: 'trucs', garde: true, sujet: 'trucs', ton: 'conflit', dit: '« Montrez-moi vos trucs, Mrs Vane. Les fils, les pédales, la gaze. »' },
    { id: 'albert', garde: true, sujet: 'albert', theme: 'Albert', suite: [
      { id: 'somme', ton: 'relancer', dit: '« Trois Albert, tombés à la Somme ? »',
        r: '« Les veuves veulent des fils qui pardonnent, très {cher}. Je leur en donne. C’est un service, pas une escroquerie. Enfin, pas seulement. »' }
    ] },
    { id: 'atkins', garde: true, sujet: 'atkins' },
    { id: 'm_parapsychologue', metier: ['parapsychologue', 'medecin'], dit: '« Vous avez l’air d’avoir vu quelque chose de vrai, Mrs Vane. Pour une fois. »', cond: function (api) { return !!api.flag('seanceFaite'); },
      r: 'Elle serre son châle. « Trente ans de faux, et le seul vrai m’arrive maintenant, quand je n’y crois plus. » Elle vous regarde enfin. « Vous savez ce que ça fait, très {cher} ? Ça fait peur. »' }
  ];

  // ---------------------------------------------------------------- Barnaby Rudd, au Museum Tavern
  L.npcs.patron.adieu = '« Bonne soirée, Barnaby. »';
  L.npcs.patron.dialogue = [
    { id: 'pinte', ton: 'geste', cond: function (api) { return (api.s.money || 0) >= 0.03 && !api.flag('pintePub'); },
      dit: '(Commander une pinte.) « Une bitter, s’il vous plaît. »',
      r: 'Il tire la pinte avec lenteur, en artiste. « Voilà qui est mieux. Maintenant, la question. »', humeur: 1,
      fait: function (api) { if (api.pay) api.pay(0.03); api.flag('pintePub', true); } },
    { id: 'ragots', garde: true, sujet: 'ragots' },
    { id: 'smith', garde: true, sujet: 'smith', theme: 'le professeur', suite: [
      { id: 'double', ton: 'reagir', dit: '« Un double, alors. Comme lui. »',
        r: '« Un double, comme le professeur ? » Il vous sert sans vous quitter des yeux. « C’est pour la maison, {m}. Ce soir, je n’ai pas le cœur à compter. »' },
      { id: 'mois', ton: 'relancer', dit: '« Depuis un mois, il ne venait plus ? »',
        r: '« Plus une fois. La dernière, il est resté au comptoir sans toucher à sa demi-pinte. Il regardait la porte. Chaque fois qu’elle s’ouvrait, il sursautait. Le professeur Smith, qui sursaute ! »' }
    ] }
  ];

  // ---------------------------------------------------------------- le révérend Hollis
  L.npcs.hollis.adieu = '« Merci, mon père. »';
  L.npcs.hollis.dialogue = [
    { id: 'smith', garde: true, sujet: 'smith', theme: 'Julius Smith', suite: [
      { id: 'orgue', ton: 'relancer', dit: '« Il venait écouter l’orgue ? »',
        r: '« Je répète Bach le mercredi soir. Il s’asseyait au troisième rang et il fermait les yeux. Il disait que c’était la seule preuve de Dieu qu’il acceptait. »' },
      { id: 'dernier', ton: 'compatir', dit: '« Et le dernier mercredi ? »',
        r: '« Il n’est pas venu. » Il pose les cantiques. « C’était la première fois en vingt ans. J’ai joué quand même. Pour personne, ou pour lui. »' }
    ] },
    { id: 'mal', garde: true, sujet: 'mal', theme: 'le mal', suite: [
      { id: 'emprunter', ton: 'relancer', dit: '« En nous empruntant ? »',
        r: '« Un visage qu’on porte, une main qu’on dirige. Les vieux exorcistes disaient : le diable n’a pas de peau, il faut qu’il en trouve une. » Il vous regarde. « Je n’aime pas cette idée. Elle me revient souvent, ces jours-ci. »' },
      { id: 'croire', ton: 'confier', dit: '« Je ne sais plus ce que je crois, mon père. »',
        r: '« C’est le début de la foi, ou de la sagesse. Les deux se ressemblent beaucoup, au commencement. » Il sourit. « Revenez quand vous voudrez. L’église ne ferme jamais tout à fait. »', humeur: 1 }
    ] },
    { id: 'vane', garde: true, sujet: 'vane', theme: 'Mrs Vane', suite: [
      { id: 'pleure', ton: 'relancer', dit: '« Elle a pleuré ? Pourquoi ? »',
        r: '« Je ne sais pas, et je ne le lui ai pas demandé. On ne demande pas pourquoi aux gens qui pleurent dans une église. Ils le savent, ou ils viennent pour l’apprendre. »' }
    ] }
  ];

  // ================================================================ ce que disent les compétences après un jet
  // (vu : la réussite ; leurre : l'échec, une fausse piste dite du même ton)
  function voixJet(npcId, id, vu, leurre) {
    var n = L.npcs[npcId]; if (!n || !n.dialogue) return;
    (function chercher(liste) { (liste || []).forEach(function (x) {
      if ((x._loc || x.id) === id && x.comp) { if (vu) x.vu = vu; if (leurre) x.leurre = leurre; }
      chercher(x.suite); ['ok', 'ko', 'extreme', 'fumble'].forEach(function (k) { if (x[k] && typeof x[k] === 'object') chercher(x[k].suite); });
    }); })(n.dialogue);
  }
  voixJet('smith', 'secret', 'Il en meurt d’envie. Un homme qui veut vraiment garder un secret ne le tapote pas sur son nez.', 'Il n’a rien à dire, en vérité. Tout ce mystère, c’est du théâtre, pour faire salle comble.');
  voixJet('smith', 'nerveux', 'Ses doigts pianotent sur la nappe, son regard revient sans cesse à la porte. Ce n’est pas du trac : il a peur.', 'Le trac, simplement. Trente ans d’estrade, et toujours ce petit pincement. C’en est presque attendrissant.');
  voixJet('smith', 'prix', 'Il a pâli en parlant du vendeur. On ne pâlit pas pour une facture.', 'Des achats de vieux garçon, rien de plus : il s’ennuie, il collectionne, il en parle trop.');
  voixJet('smith', 'passer', 'Il n’a pas dit « croire ». Il a dit « travailler ». Derrière ce mot, il y a des livres, des noms, des objets.', 'Une image de conférencier. Il parle de passer comme on parle de l’au-delà à un enterrement.');
  voixJet('smith', 'peur', 'Le sourire s’est figé une seconde de trop. Il connaît cet homme, et il en a peur.', 'Un admirateur, sans doute. Smith en a des dizaines, et il les supporte avec la patience d’un vieux lion.');
  voixJet('beddows', 'souci', 'Il redresse un couvert déjà droit. Un domestique parfait ne trahit jamais rien, sauf quand quelque chose l’a vraiment ébranlé.', 'Un domestique stylé, voilà tout. Ses soucis, ce sont le champagne trop tiède et les invités qui traînent.');
  voixJet('fleming', 'vendetta', 'Il a souligné deux fois la même ligne de son dossier. Il ne croit pas un mot de ce que dit le Times, et il en souffre.', 'Il y croit, à sa vendetta. Un policier pressé, qui tient une histoire commode et ne la lâchera pas.');
  voixJet('fleming', 'presser', 'Sa mâchoire s’est crispée. Ce n’est pas vous qui lui faites peur : ce sont ses supérieurs.', 'Un mur. Rien ne l’atteint, ni la menace ni la flatterie. Un vrai policier anglais.');
  voixJet('chelseaclerk', 'mary', 'Ses épaules se sont relâchées d’un coup. Cet homme n’attendait qu’une chose : que quelqu’un lui demande comment il va.', 'Un homme sec, que rien ne touche. Il a déjà oublié les trois morts du deuxième étage.');
  voixJet('chelseaclerk', 'fleming', 'Il a blêmi au nom de l’inspecteur. Il a peur de la police, plus que de l’assassin.', 'Il n’a pas cru un mot de votre histoire. Il ne croit jamais personne, c’est son métier.');
  // les jets lancés par un sujet
  var J = L.checks || {};
  if (J.persuasion_mustapha) J.persuasion_mustapha.leurre = 'Il a failli céder : vous l’avez vu hésiter, la main posée sur le dossier. Une autre fois, peut-être.';
  if (J.psy_alexis) { J.psy_alexis.leurre = 'Un vieil original, un peu fou, enfermé trop longtemps. Rien de plus inquiétant que cela.'; }

})(typeof window !== 'undefined' ? window : globalThis);
