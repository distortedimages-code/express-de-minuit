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
    { id: 'm_detective', cond: avant, metier: 'detective', dit: '« Trois messieurs vous regardent depuis tout à l’heure. Vous les connaissez ? »',
      r: '« Trois ? Moi qui croyais en avoir quarante. » Il ne se retourne pas, et c’est peut-être ce qui vous frappe le plus.' },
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
})(typeof window !== 'undefined' ? window : globalThis);
