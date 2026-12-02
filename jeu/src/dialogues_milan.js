/* Les répliques de Milan (format : engine.js, « les répliques » ; exemples : dialogues_londres.js).
   Les sujets à bouton deviennent des répliques d'eux-mêmes ; on écrit ici les fils, les jets et leurs voix,
   les métiers, et ce que chacun répond quand on ne pose pas une question. */
(function (G) {
  'use strict';
  var C = G.CHAPTERS && G.CHAPTERS.milan; if (!C) return;
  var M = C._h;
  var argent = function (n) { return function (api) { return (api.s.money || 0) >= n; }; };
  var demande = function (npc, t) { return function (api) { var st = api.npcs(npc); return !!(st && st.asked && st.asked[t]); }; };
  var sait = function (k) { return function (api) { return api.sait(k); }; };
  var fl = function (k) { return function (api) { return !!api.flag(k); }; };
  var pas = function (k) { return function (api) { return !api.flag(k); }; };
  var et = function () { var f = [].slice.call(arguments); return function (api) { return f.every(function (g) { return g(api); }); }; };
  function P(id, f) { if (C.npcs[id]) f(C.npcs[id]); }
  function psy(id, t) { if (C.fiches[id]) C.fiches[id].psy = t; }

  // ce que l'œil exercé lit sur eux, quand on prend le temps de les observer
  psy('tonio', 'Il parle fort, il rit fort, et il regarde le quai chaque fois qu’il prononce le mot « milice ». Son fils en est. Il en a honte, et peur.');
  psy('ottone', 'Il tient le registre comme on tient une bible. Mais depuis qu’il a parlé de la signora, ses mains tremblent. Il s’en veut de l’avoir laissée sortir.');
  psy('marco', 'Il a vu quelque chose, et on lui a fait comprendre de l’oublier. Il n’a pas oublié. Il attend qu’on le lui demande assez bien pour avoir le droit de le dire.');
  psy('rischonti', 'Débordé, oui, mais pas idiot : il a remarqué que les accidents tombent toujours au même endroit, à la même heure. Il préfère ne pas savoir pourquoi.');
  psy('ornella', 'Elle a peur de chanter, mais elle a plus peur encore d’autre chose, quelque chose qu’elle a vu dans la salle et qu’elle n’ose pas dire, de peur qu’on la croie folle.');
  psy('bassi', 'Il ne regarde jamais le septième mannequin en face. Il le surveille du coin de l’œil, comme on surveille une bête. Il voudrait qu’on l’en débarrasse.');
  psy('faccia', 'Tout chez lui est retenu : les gestes, les mots, la faim. Il s’amuse de vous, mais il vous jauge aussi, comme un tailleur jauge une étoffe.');
  psy('benito', 'Une loyauté de chien, absolue, sans question. Et sous la loyauté, très loin, quelque chose qui ressemble à du remords quand on prononce le nom de la signora.');
  psy('rinaldi', 'Il ne veut pas d’ennuis avec les gens importants. Le nom du commendatore le gêne : il sait des choses qu’il préfère ne pas écrire.');
  psy('valli', 'Une curiosité vive, bien rangée. Elle a remarqué l’étrangeté de certains lecteurs, et elle en garde la liste dans sa tête.');
  psy('maria', 'Un chagrin vrai, et sous le chagrin une peur, d’un homme ou d’un mariage, qu’elle ne dira pas à un inconnu.');
  psy('fausse', 'Les yeux ne suivent pas le visage. Le sourire arrive une demi-seconde après la pensée, comme un costume enfilé à la hâte.');

  // ---------------------------------------------------------------- Tonio, porteur
  P('tonio', function (n) {
    n.adieu = '« Merci, Tonio. »';
    n.dialogue = [
      { id: 'pourboire', ton: 'geste', cond: argent(0.03), toujours: true, dit: '(Lui glisser un billet.) « Pour la valise, Tonio. »', sujet: 'pourboire' },
      { id: 'hotel', dit: '« Un hôtel, dans la Galleria ? »', sujet: 'hotel' },
      { id: 'chemises', ton: 'douter', dit: '« Ces jeunes gens en chemise noire, sur le quai… qui sont-ils ? »', sujet: 'chemises', theme: 'les chemises noires', suite: [
        { id: 'fils', ton: 'compatir', dit: '« Votre fils en est, vous disiez ? »', apres: ['chemises'],
          r: 'Il cesse de sourire. « Il avait seize ans à Caporetto, et rien à manger après. Ils lui ont donné une chemise, une matraque et des amis. » Il reprend votre valise. « On ne choisit pas ses enfants, signore. On choisit encore moins ce qu’on leur donne à manger. »', humeur: 1 },
        { id: 'aimer', ton: 'humour', dit: '« Vous les aimez beaucoup, avez-vous dit. Je l’écrirai. »',
          r: 'Il éclate de rire, trop fort, en regardant le quai. « Écrivez, écrivez ! Tonio aime tout le monde. Surtout ceux qui ont des matraques. »' }
      ] },
      { id: 'cavollaro', dit: '« La Cavollaro… vous l’avez vue arriver ? »', sujet: 'cavollaro' },
      { id: 'm_journaliste', metier: 'journaliste', dit: '« Un porteur voit passer toute l’Europe. Vous ne m’auriez rien remarqué de bizarre, ces jours-ci ? »',
        r: '« Bizarre ? » Il réfléchit. « Un vieux monsieur, tous les matins depuis une semaine, qui regarde descendre les voyageurs du Simplon, un par un, sans attendre personne. Avec une bête verte sur l’épaule. Il ne prend jamais le train. Les autres porteurs disent que c’est un original. Moi, je dis qu’il cherche quelqu’un. »', fait: function (api) { api.flag('cameleonVu', true); } },
      { id: 'lui', ton: 'compatir', dit: '« Trente ans de gare… On doit en voir, des choses. »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Ottone, concierge
  P('ottone', function (n) {
    n.adieu = '« Merci, Ottone. »';
    n.voix = [{ comp: 'Psychologie', seuil: 45, cond: sait('DISPARUE'), dit: 'Il se reproche de l’avoir laissée sortir. Il se le reprochera longtemps. Un homme qui se sent coupable parle volontiers à qui l’écoute.' }];
    n.dialogue = [
      { id: 'cavollaro', dit: '« Caterina Cavollaro devait nous attendre ici. Où est-elle ? »', sujet: 'cavollaro', theme: 'la signora', suite: [
        { id: 'heureuse', ton: 'relancer', dit: '« Heureuse, disiez-vous ? Comme avant une bêtise ? »',
          r: '« Comme une jeune fille qui va retrouver un amoureux. Elle avait mis du parfum. Beaucoup. » Il hésite. « Les dames qui vont prendre l’air, à onze heures du soir, ne mettent pas autant de parfum. »' },
        { id: 'police', ton: 'douter', dit: '« Et la police ? Elle cherche, au moins ? »',
          r: '« La questure a envoyé un jeune homme qui a pris des notes et mangé nos biscuits. » Il baisse la voix. « Ils ont d’autres soucis, depuis l’automne. Une chanteuse qui disparaît, pour eux, c’est une chanteuse qui fait parler d’elle. »' },
        { id: 'roses', ton: 'relancer', dit: '« Ces roses sans carte… qui les envoyait ? »', sujet: 'roses' }
      ] },
      { id: 'suite', ton: 'affirmer', cond: et(sait('DISPARUE'), pas('suitePermise')), dit: '« Laissez-moi voir sa suite, Ottone. Elle était notre amie. »', sujet: 'suite' },
      { id: 'charme_suite', comp: 'Charme', ton: 'charme', cond: et(sait('DISPARUE'), pas('suitePermise'), function (api) { return !M.amis(api); }), pourquoi: 'obtenir la clé de la suite',
        dit: '« Je cherche à l’aider, Ottone. Vous aussi. À deux, nous irions plus vite. »', redit: '« Cette clé, Ottone… j’y repense. »',
        ok: { r: 'Il vous regarde longtemps, puis décroche la clé, et la pose sur le comptoir sans la lâcher tout à fait. « Vous ne touchez à rien. Et vous me dites, si vous trouvez. »', fait: function (api) { api.flag('suitePermise', true); } },
        ko: { r: '« La police a demandé qu’on n’y entre pas, signore. » Il range la clé dans un tiroir, qu’il ferme.' },
        vu: 'Il en meurt d’envie. Il attend seulement qu’on lui donne une bonne raison de désobéir.' },
      { id: 'voix', ton: 'douter', dit: '« Ottone… est-ce que quelqu’un chante, la nuit, dans la Galleria ? »', sujet: 'voix' },
      { id: 'premiere', dit: '« La première, jeudi. On a encore des places ? »', sujet: 'premiere' },
      { id: 'journal', ton: 'question', dit: '« Le Corriere du jour, je vous prie. »', sujet: 'journal' },
      { id: 'lieux', dit: '« Pour une bibliothèque, ou la police, où dois-je aller ? »', sujet: 'lieux' },
      { id: 'm_medecin', metier: 'medecin', cond: sait('DISPARUE'), dit: '« Elle prenait quelque chose ? Pour dormir, pour la voix ? »',
        r: '« Du miel, du citron, et un sirop qu’un médecin de Paris lui avait donné. Et du champagne. » Il réfléchit. « Le dernier soir, elle n’a rien pris. Elle a dit qu’elle voulait avoir la voix claire. Pour quelqu’un. »' },
      { id: 'lui', ton: 'relancer', dit: '« Vous êtes ici depuis longtemps, Ottone ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Marco, portier de la Scala
  function revele(api) { if (C.marcoParle) C.marcoParle(api); }
  P('marco', function (n) {
    n.adieu = '« Merci, Marco. Et bonjour au chat. »';
    n.voix = [{ comp: 'Psychologie', seuil: 45, cond: et(sait('DISPARUE'), pas('marcoParle')), dit: 'Quand vous dites son nom, il regarde la place, vers la Galleria. Pas la rue. La place. Comme s’il revoyait quelqu’un partir par là.' }];
    n.dialogue = [
      { id: 'entrer', ton: 'question', dit: '« Je voudrais entrer. Voir le régisseur. »', sujet: 'entrer' },
      { id: 'cavollaro0', cond: function (api) { return !api.sait('DISPARUE'); }, dit: '« La signora Cavollaro répète ici, n’est-ce pas ? Nous sommes de ses amis. »', sujet: 'cavollaro' },
      { id: 'cavollaro', cond: sait('DISPARUE'), dit: '« Vous avez vu la signora Cavollaro, le soir où elle a disparu ? »', sujet: 'cavollaro', theme: 'le dernier soir', suite: [
        { id: 'persuader', comp: 'Persuasion', ton: 'affirmer', cond: pas('marcoParle'), pourquoi: 'qu’il dise ce qu’il a vu',
          dit: '« Elle est en danger, Marco. Ce que vous avez vu peut la sauver. Personne ne saura que c’est vous. »', redit: '« Ce soir-là, Marco. Repensez-y. Pour elle. »',
          ok: { recit: 'Il caresse le chat, longtemps. Puis il pose la main à plat sur le guichet.', fait: revele },
          ko: { r: '« Je n’ai rien vu, signore. Je suis vieux, je vois mal, je dors beaucoup. » Il remonte ses lunettes. « Le chat, lui, a tout vu. Demandez au chat. »' },
          vu: 'Il a peur. Pas de vous. De quelqu’un qui a de grosses mains, et qui revient tous les jours.', leurre: 'Il ne sait rien. Un vieux portier qui se fait important en se taisant.' },
        { id: 'baratin', comp: 'Baratin', ton: 'ruse', cond: pas('marcoParle'), pourquoi: 'lui faire croire que vous savez déjà',
          dit: '« Le commendatore m’a tout raconté, vous savez. Je veux juste vérifier l’heure. »', redit: '« Juste l’heure, Marco. Pour mes notes. »',
          ok: { r: '« Il vous a raconté ? » Il blêmit, puis se détend, soulagé d’un poids. « Alors vous savez déjà. »', fait: revele },
          ko: { r: 'Il vous regarde par-dessus ses lunettes, sans rien dire, très longtemps. « Quel commendatore, signore ? » Le chat descend de ses genoux et s’en va.', humeur: -1 } },
        { id: 'intimider', comp: 'Intimidation', ton: 'menacer', cond: pas('marcoParle'), rouge: true, pourquoi: 'lui faire plus peur que celui qui l’a menacé',
          dit: '« Si elle meurt, Marco, et qu’on apprend que vous saviez… »',
          ok: { r: 'Il se tasse sur son tabouret. « Je ne voulais pas… Il m’a dit… » Il regarde la rue, à gauche, à droite.', fait: revele },
          ko: { r: '« Menacez-moi, signore. On m’a déjà menacé, cette semaine, et mieux que vous. » Il ferme le guichet.', boude: 240 } },
        { id: 'chat', ton: 'humour', cond: pas('marcoParle'), dit: '« Alors je vais demander au chat. Il accepte les chocolats ? »',
          r: 'Un sourire, sous la moustache, malgré lui. « Elle lui en donnait, la signora. Des pralines. Il l’attend encore, le soir, sur le seuil. » Il caresse le chat. « Les bêtes, ça ne comprend pas qu’on ne revienne pas. »', humeur: 1 }
      ] },
      { id: 'pourboire', ton: 'geste', cond: argent(0.1), toujours: true, dit: '(Glisser un billet sous le guichet.) « Pour le chat. »', sujet: 'pourboire' },
      { id: 'accidents', dit: '« On parle d’une malédiction, dans les journaux. »', sujet: 'accidents' },
      { id: 'm_journaliste', metier: 'journaliste', cond: et(sait('DISPARUE'), pas('marcoParle')), comp: 'Charme', ton: 'charme', pourquoi: 'lui promettre l’anonymat d’un vrai journaliste',
        dit: '« Je suis journaliste. Je ne cite jamais mes sources, Marco. Jamais. C’est la seule règle du métier. »', redit: '« Ma source anonyme, Marco. J’y tiens toujours. »',
        ok: { recit: 'Il hésite, regarde le carnet que vous tenez, puis la rue. « Vous ne mettrez pas mon nom. Ni celui du chat. »', fait: revele },
        ko: { r: '« Les journalistes, signore, ils ont écrit que la signora s’était enfuie avec un ténor. » Il ricane. « Je n’aime pas les journalistes. »' } },
      { id: 'faccia', dit: '« Le commendatore Faccia, il vient souvent ? »', sujet: 'faccia' },
      { id: 'benito', dit: '« Ce chauffeur, le colosse… qui est-ce ? »', sujet: 'benito' },
      { id: 'lui', ton: 'compatir', dit: '« Quarante ans à cette porte… »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Paolo Rischonti, régisseur
  function passe(api) { api.flag('rischontiConvaincu', true); if (C.donnerPasse) C.donnerPasse(api); }
  P('rischonti', function (n) {
    n.adieu = '« Je vous laisse travailler, signor Rischonti. »';
    n.dialogue = [
      { id: 'cavollaro', dit: '« Caterina Cavollaro devait nous recevoir à Milan. Où est-elle ? »', sujet: 'cavollaro' },
      { id: 'visiter', ton: 'question', dit: '« Pourrais-je visiter les coulisses ? »', sujet: 'visiter' },
      { id: 'raison', cond: et(fl('rischontiDoute'), pas('rischontiConvaincu')), theme: 'une raison', dit: '« Une raison ? Je vais vous en donner une. »',
        r: 'Il croise les bras, le crayon toujours entre les dents. « J’écoute. Vite. »', suite: [
          { id: 'credit', comp: 'Crédit', ton: 'affirmer', pourquoi: 'qu’il vous prenne au sérieux', dit: '« Je suis ici pour la Compagnie des Wagons-Lits, et pour des amis de la signora à Paris. On m’a demandé de voir où elle répétait. »',
            ok: { r: 'Il retire le crayon de sa bouche. « La Compagnie ? Paris ? » Il soupire, comme un homme qui n’a pas le temps de vérifier.', fait: passe }, ko: { r: '« La Compagnie des Wagons-Lits n’a rien à faire dans mes coulisses. Allez, allez. »' } },
          { id: 'persuasion', comp: 'Persuasion', ton: 'affirmer', pourquoi: 'le convaincre que vous pouvez aider', dit: '« Ces accidents ne sont pas des accidents, et vous le savez. Laissez-moi regarder. Je ne vous demande rien d’autre. »',
            ok: { r: 'Il vous regarde, enfin. « Vous aussi, vous l’avez remarqué ? » Il baisse la voix. « Regardez, alors. Mais je ne vous ai rien dit. »', fait: passe },
            ko: { r: '« Ce ne sont pas des accidents, c’est une maison mal entretenue. » Il se détourne. « Si vous voulez vous rendre utile, priez pour ma doublure. »' },
            vu: 'Il le sait. Il attendait que quelqu’un d’autre le dise à voix haute.' },
          { id: 'm_journaliste', metier: 'journaliste', ton: 'ruse', dit: '« Ou je raconte au Corriere que la Scala laisse tomber des sacs de sable sur ses chanteurs. »',
            r: 'Il blêmit. « Vous ne feriez pas ça. » Il vous regarde, voit que si. « Bon. Bon. Un laissez-passer, et vous écrivez que la Scala est une maison exemplaire. »', fait: passe, humeur: -1 },
          { id: 'm_medecin', metier: 'medecin', ton: 'affirmer', dit: '« Je suis médecin. Votre doublure vomit entre chaque acte, avez-vous dit. Je peux la voir. »',
            r: '« Un médecin ! Le ciel vous envoie. » Il vous pousse vers l’escalier. « Laissez-passer, laissez-passer, tout ce que vous voulez. Elle est sur le plateau. Faites-lui avaler quelque chose qui la tienne debout jusqu’à jeudi. »', fait: passe, humeur: 1 }
        ] },
      { id: 'mecene', ton: 'relancer', dit: '« Une production pareille doit coûter une fortune. Qui paie ? »', sujet: 'mecene' },
      { id: 'faccia', dit: '« Le commendatore Faccia, qu’est-ce qu’il veut, au juste ? »', sujet: 'faccia', theme: 'le commendatore', suite: [
        { id: 'mannequins', ton: 'relancer', dit: '« Pourquoi tient-il tant à ces mannequins ? »',
          r: '« Il dit qu’ils portent chance. Il les a vus à l’atelier, il y a un an, avant même de nous proposer son argent. » Il se gratte la tête avec son crayon. « D’abord les mannequins, ensuite l’argent. Dans cet ordre. Ça m’a frappé, sur le moment. »' }
      ] },
      { id: 'accidents', ton: 'douter', dit: '« Ces accidents, signor Rischonti. Vous y croyez, vous, à la malédiction ? »', sujet: 'accidents' },
      { id: 'premiere', dit: '« Et la première, jeudi ? »', sujet: 'premiere' },
      { id: 'doublure', dit: '« Et la doublure ? Elle tiendra ? »', sujet: 'doublure' },
      { id: 'lui', ton: 'compatir', dit: '« Vous avez l’air épuisé. »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Ornella Sarti, la doublure
  P('ornella', function (n) {
    n.adieu = '« Courage, Ornella. »';
    n.dialogue = [
      { id: 'peur', ton: 'compatir', dit: '« Vous avez peur de jeudi ? »', sujet: 'peur', theme: 'jeudi', suite: [
        { id: 'rassurer', ton: 'compatir', dit: '« Vous avez la voix. Le reste viendra en chantant. »',
          r: 'Elle renifle, sourit. « Caterina m’a dit exactement la même chose. Avec les mêmes mots. » Elle vous regarde mieux. « Vous la connaissiez ? »', humeur: 1 },
        { id: 'charme', comp: 'Charme', ton: 'charme', pourquoi: 'qu’elle vous confie ce qui la terrifie vraiment', dit: '« Ce n’est pas seulement le trac, n’est-ce pas ? Dites-moi. »', redit: '« Ce qui vous fait peur, Ornella… vous voulez bien m’en parler ? »',
          ok: { sujet: 'voix' }, ko: { r: '« C’est le trac. Seulement le trac. » Elle serre sa partition contre elle. « Tout le monde a le trac. »' },
          vu: 'Elle a vu quelque chose dans la salle, la nuit. Elle a peur qu’on la croie folle, plus encore que de chanter.' }
      ] },
      { id: 'caterina', dit: '« Vous connaissez bien Caterina Cavollaro ? »', sujet: 'caterina' },
      { id: 'voix', ton: 'relancer', dit: '« Il s’est passé quelque chose d’étrange, ici, ces jours-ci ? »', sujet: 'voix' },
      { id: 'accidents', ton: 'douter', dit: '« Et ces accidents, sur le plateau ? »', sujet: 'accidents' },
      { id: 'm_medecin', metier: 'medecin', ton: 'compatir', dit: '« Montrez-moi votre gorge. Je suis médecin. »',
        r: 'Elle ouvre la bouche, docile, comme une enfant. La gorge est saine, rouge d’avoir trop chanté. « Elle m’avait prêté son écharpe, Caterina. Je la porte tout le temps. Elle sent son parfum. » Elle rougit. « C’est bête. »' },
      { id: 'lui', ton: 'relancer', dit: '« D’où venez-vous, Ornella ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Ercole Bassi, chef des costumes
  P('bassi', function (n) {
    n.adieu = '« Merci, signor Bassi. »';
    n.voix = [{ comp: 'Écouter', seuil: 45, cond: sait('MANNEQUINS'), dit: 'Quand une couturière passe près du septième mannequin, Bassi cesse de coudre. Il reprend quand elle s’en est éloignée. Il ne s’en rend pas compte.' }];
    n.dialogue = [
      { id: 'mannequins', dit: '« Ces sept mannequins, au fond, d’où viennent-ils ? »', sujet: 'mannequins' },
      { id: 'lourd', ton: 'relancer', dit: '« Et le septième ? Pourquoi si lourd ? »', sujet: 'lourd' },
      { id: 'fumagalli', ton: 'compatir', dit: '« Fumagalli… c’était votre maître ? »', sujet: 'fumagalli' },
      { id: 'allie', cond: et(sait('MANNEQUINS'), demande('bassi', 'fumagalli'), pas('bassiAllie')), theme: 'le septième', ton: 'affirmer', dit: '« Ce mannequin a tué Fumagalli. Il en tuera d’autres. Il faut le sortir d’ici. »',
        r: 'Il pose ses ciseaux. « Vous croyez que je ne le sais pas ? » Il regarde le fond de l’atelier. « Mais le commendatore… »', suite: [
          { id: 'convaincre', comp: 'Persuasion', ton: 'affirmer', pourquoi: 'convaincre Bassi de vous aider à l’emporter', dit: '« Le commendatore le veut pour lui. Pas pour le théâtre. Le soir de la première, aidez-moi, et il sortira d’ici pour toujours. »', redit: '« Le septième, signor Bassi. Le soir de la première. Vous y avez réfléchi ? »',
            ok: { fait: function (api) { api.check('persuasion_bassi'); } }, ko: { r: '« Vous parlez comme Fumagalli à la fin. » Il reprend ses ciseaux. « Et regardez où il est. »' },
            vu: 'Il en rêve. Il n’ose pas le faire seul. Il lui faut seulement quelqu’un pour porter l’autre bout.' },
          { id: 'brule', ton: 'conflit', rouge: true, dit: '« Brûlons-le. Cette nuit. Vous et moi. »',
            r: 'Il blêmit. « Brûler la Scala ? Avec mille costumes dedans, et ma mère qui a cousu la moitié ? » Il secoue la tête. « Non. Jamais. Sortez d’ici. »', humeur: -2, boude: 240 }
        ] },
      { id: 'faccia', dit: '« Le commendatore Faccia est venu voir ces mannequins, n’est-ce pas ? »', sujet: 'faccia' },
      { id: 'armure', dit: '« Cette armure dorée, sur le septième ? »', sujet: 'armure' },
      { id: 'm_antiquaire', metier: ['antiquaire', 'archeologue'], cond: sait('MANNEQUINS'), comp: 'Évaluation', ton: 'question', pourquoi: 'juger ce qu’il y a sous la toile',
        dit: '« Puis-je regarder la toile de près ? C’est mon métier. »', redit: '« La toile du septième. Je voudrais la revoir. »',
        ok: { r: 'Il hausse les épaules. Vous regardez. La toile n’est pas de la toile : c’est une soie écrue, tissée si serré qu’on dirait une peau, et vieille de plusieurs siècles, pas de vingt ans. Quant à ce qu’elle recouvre, ça n’a ni le grain de l’osier, ni celui du plâtre. Plutôt celui d’un marbre très fin, poli par des mains pendant très longtemps.' },
        ko: { r: 'Une toile écrue, un peu rose, très serrée. Un travail de couturière parisienne, soigné, rien de plus. Ce qu’il y a dessous, vous ne sauriez dire.' },
        leurre: 'Du plâtre, sans doute, coulé dans l’osier pour lester un mannequin de vitrine. Les Parisiennes faisaient ça, avant la guerre.' },
      { id: 'lui', ton: 'relancer', dit: '« Vous êtes né dans ce théâtre, presque ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Arturo Faccia, sur les toits du Duomo
  P('faccia', function (n) {
    n.adieu = '« Bonsoir, monsieur. »';
    n.voix = [
      { comp: 'Médecine', seuil: 50, dit: 'Pas de pouls visible au cou, pas de buée quand il parle dans l’air froid. Et pourtant il parle. Ses dents sont trop blanches, trop jeunes, pour la bouche qui les porte.' },
      { comp: 'Occultisme', seuil: 45, dit: 'La bague à son petit doigt : un serpent qui sort de sa propre peau, à moitié dévêtu. Vous avez vu ce motif dans des grimoires que vous n’auriez pas dû ouvrir.' }
    ];
    n.dialogue = [
      { id: 'lui', ton: 'question', dit: '« Puis-je savoir à qui j’ai l’honneur ? »', sujet: 'lui' },
      { id: 'cameleon', ton: 'relancer', dit: '« Votre compagnon a l’air de m’étudier. »', sujet: 'cameleon' },
      { id: 'cavollaro', ton: 'douter', dit: '« Vous connaissez Caterina Cavollaro ? »', sujet: 'cavollaro', theme: 'Caterina', suite: [
        { id: 'chantera', ton: 'conflit', dit: '« Elle chantera jeudi, dites-vous. Comment le savez-vous ? »',
          r: 'Il sourit, sans regarder la ville. « Je le sais comme je sais que le soleil se lève, signore : par habitude, et par confiance. » Il caresse le caméléon. « Vous verrez. Venez au troisième acte. »',
          voix: [{ comp: 'Psychologie', seuil: 40, dit: 'Il ne ment pas. C’est le pire. Il est certain qu’elle chantera, comme on est certain de quelque chose qu’on a dans sa poche.' }] },
        { id: 'galleria', ton: 'affirmer', cond: fl('voixEntendue'), dit: '« C’était vous, sous la coupole. C’était sa voix. »',
          r: 'Il ne nie pas. Il ne confirme pas. Il ouvre la bouche, très légèrement, et il en sort deux notes, à peine, d’une voix de femme, souple, immense, qui vous traverse. Puis il la referme. « Quelle voix ? » demande-t-il, de sa voix sèche de vieillard.',
          fait: function (api) { if (!api.flag('sanVoix2')) { api.flag('sanVoix2', true); api.lose(1); } } },
        { id: 'menacer', ton: 'menacer', rouge: true, dit: '« Si vous lui avez fait du mal, je vous retrouverai. »',
          r: 'Il rit, d’un petit rire sec, comme des feuilles mortes. « Me retrouver ? Je suis ici tous les soirs, signore, au coucher du soleil, depuis quarante ans. Je suis très facile à retrouver. » Le caméléon a viré au noir.', humeur: -1 }
      ] },
      { id: 'peau', ton: 'relancer', dit: '« Vous regardez vos mains comme on regarde un vieux manteau. »', sujet: 'peau', theme: 'la peau', suite: [
        { id: 'demenager', ton: 'douter', dit: '« Déménager ? De sa peau ? Vous plaisantez. »',
          r: '« Je ne plaisante jamais après le coucher du soleil. » Il regarde le Duomo, sous ses pieds. « Six cents ans qu’on construit cette église, et elle n’est pas finie. Six cents ans, et personne ne s’étonne. Pourquoi un homme ne pourrait-il pas durer autant que ses pierres ? »' },
        { id: 'barthelemy', ton: 'relancer', dit: '« Vous parlez comme le saint Barthélemy, en bas. »', sujet: 'barthelemy' }
      ] },
      { id: 'bras', ton: 'douter', cond: function (api) { return api.item(M.BRAS) || api.flag('brasPris'); }, dit: '« Vous me regardez comme si vous saviez quelque chose de moi. »', sujet: 'bras' },
      { id: 'observer', comp: 'Psychologie', ton: 'question', pourquoi: 'deviner ce que veut ce vieil homme', dit: '(Le regarder parler, longuement, sans rien dire.)', redit: '(L’observer encore.)',
        ok: { r: 'Il s’interrompt, sent votre regard, et vous rend le vôtre. « Vous regardez bien, signore. Les gens qui regardent bien vivent rarement vieux. » Il sourit. « Sauf moi. »' }, ko: { r: 'Il continue de parler du coucher de soleil, des saints, de la ville, aimable, intarissable.' },
        vu: 'Il vous regarde comme un tailleur regarde une étoffe : la coupe, le grain, ce qu’on pourrait en faire. Et sous sa politesse, une faim très ancienne.', leurre: 'Un vieil original, poli, un peu précieux, qui aime qu’on l’écoute. Vous n’en tirez rien de plus.' },
      { id: 'premiere', dit: '« Vous serez à la première ? »', sujet: 'premiere' },
      { id: 'milan', ton: 'relancer', dit: '« La ville est belle, d’ici. »', sujet: 'milan' }
    ];
  });

  // ---------------------------------------------------------------- Benito, le chauffeur
  P('benito', function (n) {
    n.adieu = '« Bonsoir. »';
    n.dialogue = [
      { id: 'lui', ton: 'question', dit: '« Vous travaillez pour qui ? »', sujet: 'lui' },
      { id: 'commendatore', ton: 'relancer', dit: '« Le commendatore a de la chance d’avoir un homme comme vous. »', sujet: 'commendatore' },
      { id: 'guerre', ton: 'compatir', dit: '« Vous avez fait la guerre, ça se voit. »', sujet: 'guerre' },
      { id: 'cavollaro', ton: 'douter', cond: function (api) { return api.has('NUIT') || !!api.flag('voitureVue'); }, dit: '« La signora Cavollaro… vous l’avez conduite, ce soir-là ? »', sujet: 'cavollaro', theme: 'la signora', suite: [
        { id: 'remords', comp: 'Persuasion', ton: 'compatir', pourquoi: 'toucher ce qui reste d’homme en lui', dit: '« Elle chantait bien, vous avez dit. Vous savez ce qu’on lui a fait, Benito. »', redit: '« La signora, Benito. Vous y pensez encore ? »',
          ok: { r: 'Il se tait si longtemps que vous croyez qu’il ne répondra pas. « Elle me donnait des chocolats pour le voyage. Comme à un enfant. » Ses mains énormes se ferment. « Je conduis. Je pose pas de questions. Je pose pas de questions. » Il le répète comme une prière qui ne marche plus.', humeur: 1, fait: function (api) { api.flag('benitoDoute', true); } },
          ko: { r: '« Je sais rien. » Il ouvre la portière de la voiture, ou la porte de la loge, et se met devant. « Va-t’en. »' },
          vu: 'Il sait. Pas tout, mais assez pour ne plus dormir. Il ne trahira pas son maître. Mais il n’aime pas ce qu’il garde.' },
        { id: 'menace', ton: 'menacer', rouge: true, dit: '« Si elle meurt, Benito, tu iras en prison avec ton maître. »',
          r: 'Il fait un pas vers vous, un seul, et vous reculez de trois. « Le commendatore va jamais en prison. » Il sourit, pour la première fois, avec des dents cassées. « Moi, j’y suis déjà allé. C’est pas si terrible. »', humeur: -2 }
      ] },
      { id: 'voir', ton: 'affirmer', cond: function (api) { return api.s.loc === 'mi_loge' && C.benitoGarde && C.benitoGarde(api); }, dit: '« Laissez-moi voir la vieille dame de la loge. Juste la voir. »', theme: 'la loge',
        r: '« Personne entre. Le commendatore a dit. » Il ne bouge pas, mais il regarde, une seconde, la porte derrière lui.', suite: [
          { id: 'doute', comp: 'Persuasion', ton: 'compatir', cond: function (api) { return !!(api.flag('benitoDoute') || api.flag('fausseDemasquee')); }, rouge: true, pourquoi: 'qu’il vous laisse passer', dit: '« C’est elle, Benito. La signora. Celle qui chante sur la scène a les mains d’un vieillard. Regardez ses yeux, à celle-ci. »',
            ok: { r: 'Il se retourne. Il regarde, par la porte entrouverte, la vieille femme au châle qui fixe la scène, et qui fredonne sans voix. Il la regarde longtemps. Puis il s’écarte, lentement, et va s’asseoir sur la banquette du couloir, la tête dans ses mains énormes. « Emmenez-la. Je vous ai pas vu. »', fait: function (api) { api.flag('logeLibre', true); api.endTalk(false); } },
            ko: { r: '« Non. » C’est tout. Mais sa voix tremble, un peu.' } },
          { id: 'force', ton: 'menacer', dit: '(Le repousser.)', r: 'Il ne bouge pas d’un millimètre.', fin: true, fait: function (api) { api.check('cac_benito'); } }
        ] },
      { id: 'mannequin', ton: 'douter', cond: sait('MANNEQUINS'), dit: '« Pourquoi le commendatore tient-il tant à ce mannequin ? »', sujet: 'mannequin' }
    ];
  });

  // ---------------------------------------------------------------- Caterina, vieillie, puis rendue à elle-même
  P('caterina', function (n) {
    n.adieu = '« Reposez-vous, Caterina. »';
    var vieille = function (api) { return !api.flag('caterinaRendue'); }, rendue = fl('caterinaRendue');
    n.voix = [{ metier: 'medecin', cond: vieille, dit: 'Peau fripée, cheveux blancs, mains tachées. Mais un pouls de jeune femme, régulier, fort ; des dents, des gencives, des ongles de trente ans. Ce corps n’a pas vieilli. On l’a recouvert.' }];
    n.dialogue = [
      { id: 'nom', ton: 'compatir', cond: vieille, dit: '« Vous savez qui vous êtes ? »', sujet: 'nom' },
      { id: 'chanson', ton: 'relancer', cond: vieille, dit: '« Cet air que vous fredonnez… »', sujet: 'chanson' },
      { id: 'vieil', ton: 'douter', cond: vieille, dit: '« Qui vous a fait ça ? »', sujet: 'vieil' },
      { id: 'train', ton: 'relancer', dit: '« Vous vous souvenez du train de Paris ? Du salon ? »', sujet: 'train' },
      { id: 'gorge', ton: 'question', cond: et(vieille, fl('caterinaParle')), dit: '« Votre voix, Caterina. Comment la reprendre ? »', sujet: 'gorge' },
      { id: 'chanter', ton: 'compatir', cond: vieille, dit: '(Fredonner avec elle, doucement, l’air du Nil.)',
        r: 'Elle vous regarde, surprise. Puis elle sourit, et elle fredonne avec vous, sans voix, en battant la mesure du bout des doigts. Pendant une minute, elle a l’air presque heureuse.', humeur: 1 },
      // une fois rendue à elle-même
      { id: 'merci', ton: 'compatir', cond: rendue, dit: '« Comment vous sentez-vous ? »',
        r: '« Vivante. Jeune. Furieuse. » Elle rit, et c’est son rire de la voiture-salon, trop fort pour la pièce. « Et j’ai faim. Une diva qui a faim, c’est une diva qui guérit. » Elle vous prend les mains. « Je vous dois tout, caro. Tout. Ma voix, ma figure, ma vie. Je ne sais pas comment on rembourse ça. »', humeur: 1 },
      { id: 'faccia_r', ton: 'douter', cond: rendue, dit: '« Et lui ? Faccia ? »', sujet: 'vieil' },
      { id: 'venise', ton: 'relancer', cond: rendue, dit: '« Et maintenant ? Vous allez chanter ? »',
        r: '« La Scala me supplie de chanter Aïda samedi, pour effacer le scandale. Je chanterai. » Elle hésite. « Après, je partirai pour Venise. La Fenice m’attend en février. » Elle vous regarde. « Vous allez à Venise aussi, n’est-ce pas ? Alors nous nous reverrons. Et cette fois, c’est moi qui vous sauverai. »' },
      { id: 'voix_r', ton: 'question', cond: rendue, dit: '« Chantez-moi quelque chose. »', sujet: 'chanson' }
    ];
  });

  // ---------------------------------------------------------------- le commissaire Rinaldi
  P('rinaldi', function (n) {
    n.adieu = '« Merci, commissaire. »';
    n.dialogue = [
      { id: 'cavollaro', cond: sait('DISPARUE'), dit: '« Caterina Cavollaro a disparu. Que fait la police ? »', sujet: 'cavollaro', theme: 'la signora', suite: [
        { id: 'insister', comp: 'Persuasion', ton: 'affirmer', cond: sait('FACCIA'), pourquoi: 'qu’il prenne l’affaire au sérieux',
          dit: '« Elle est sortie au bras du commendatore Faccia, et personne ne l’a revue. Ça ne vous intéresse pas ? »', redit: '« Le commendatore Faccia, commissaire. J’insiste. »',
          ok: { sujet: 'faccia' }, ko: { r: '« Vous accusez un bienfaiteur de la ville, un ami de la milice, sur la parole d’un portier ? » Il se lève. « Sortez, signore, avant que je ne m’intéresse à vous. »', fin: true } },
        { id: 'credit', comp: 'Crédit', ton: 'affirmer', pourquoi: 'qu’un étranger de qualité soit écouté', dit: '« Je suis sujet britannique. Mon consul sera très intéressé par la façon dont Milan protège ses invités. »',
          ok: { r: 'Il soupire, longuement. « Le consul. Évidemment. » Il ouvre un dossier mince. « La questure la cherche. Les hôpitaux, les gares, les pensions. Rien. Si vous savez quelque chose, dites-le. Sinon, laissez-nous travailler. »', humeur: 1 },
          ko: { r: '« Votre consul, signore, a lui aussi beaucoup de travail. » Il referme le dossier sans l’avoir ouvert.' } }
      ] },
      { id: 'faccia', dit: '« Que savez-vous du commendatore Faccia ? »', sujet: 'faccia' },
      { id: 'benito', dit: '« Son chauffeur, Andriani… il a un casier ? »', sujet: 'benito' },
      { id: 'arme', ton: 'question', dit: '« Pour les armes, quelles sont les règles ? »', sujet: 'arme' },
      { id: 'chemises', ton: 'douter', dit: '« Ces chemises noires, dans votre couloir… »', sujet: 'chemises' },
      { id: 'lui', ton: 'relancer', dit: '« Vous êtes dans la police depuis longtemps ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- le sacristain du Duomo
  P('sacristain', function (n) {
    n.adieu = '« Merci, mon père. » Il ne vous corrige pas.';
    n.dialogue = [
      { id: 'toits', dit: '« On peut monter sur les toits ? »', sujet: 'toits' },
      { id: 'vieil', ton: 'relancer', dit: '« Il y a des habitués, là-haut ? »', sujet: 'vieil' },
      { id: 'barthelemy', ton: 'douter', dit: '« Cette statue d’écorché, dans le transept… »', sujet: 'barthelemy' },
      { id: 'pourboire', ton: 'geste', cond: argent(0.02), toujours: true, dit: '(Glisser un billet dans le tronc.) « Pour les pauvres. »', sujet: 'pourboire' },
      { id: 'lui', ton: 'compatir', dit: '« Vous connaissez chaque statue, j’imagine. »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Mlle Valli, bibliothécaire
  P('valli', function (n) {
    n.adieu = '« Merci, mademoiselle. »';
    n.dialogue = [
      { id: 'journaux', dit: '« Je voudrais consulter les journaux des derniers mois. »', sujet: 'journaux' },
      { id: 'faccia', dit: '« La famille Faccia, des filateurs… vous auriez quelque chose ? »', sujet: 'faccia' },
      { id: 'couturiere', ton: 'relancer', dit: '« Une couturière de la rue de la Paix, qui aurait fermé après la guerre ? »', sujet: 'couturiere' },
      { id: 'cameleon', ton: 'question', dit: '« Que savez-vous des caméléons ? »', sujet: 'cameleon' },
      { id: 'm_professeur', metier: ['professeur', 'archeologue', 'antiquaire', 'ecrivain', 'medecin'], cond: sait('FACCIA'), dit: '« Ce traité en latin, sur la peau, que le commendatore cherchait… vous en avez le titre ? »',
        r: 'Elle feuillette un registre, s’arrête, le tourne vers vous. Une écriture fine, penchée, très ancienne, demande « De pelle humana mutanda », sans nom d’auteur. « Il a dit qu’il en avait possédé un exemplaire, autrefois, et qu’on le lui avait volé à Paris. » Elle referme le registre. « Il a dit autrefois comme on dit l’an dernier. Et il avait l’air de parler d’un autre siècle. »' },
      { id: 'lui', ton: 'relancer', dit: '« Vous aimez votre métier ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Maria Stagliani
  P('maria', function (n) {
    n.adieu = '« À tout à l’heure, mademoiselle. »';
    n.dialogue = [
      { id: 'lui', ton: 'compatir', dit: '« Je suis désolé{e} pour votre père. »', sujet: 'lui', theme: 'son père', suite: [
        { id: 'peur', comp: 'Psychologie', ton: 'question', pourquoi: 'deviner ce qui l’inquiète, sous le chagrin', dit: '« Il n’y a pas que le chagrin, n’est-ce pas ? »', redit: '(La regarder, quand elle croit qu’on ne la voit pas.)',
          ok: { r: 'Elle baisse les yeux. « Mon père avait promis ma main. À un homme de Venise, un homme important, qui porte la chemise noire. Maintenant que mon père est mort, il dit que la promesse tient. » Elle serre son livre de prières. « Je ne veux pas de lui. Il y en a un autre. Mais ce n’est pas une histoire pour un train. »' },
          ko: { r: '« Le chagrin suffit, je crois. » Elle tourne une page de son livre de prières, sans la lire.' },
          vu: 'Elle a peur de rentrer. Pas de l’enterrement : de ce qui l’attend après.' }
      ] },
      { id: 'venise', ton: 'relancer', dit: '« Parlez-moi de Venise. »', sujet: 'venise' },
      { id: 'voyage', dit: '« Nous voyagerons ensemble, si vous le voulez bien. »', sujet: 'voyage' },
      { id: 'deuil', ton: 'compatir', dit: '« On n’est jamais préparé, non. »', sujet: 'deuil' }
    ];
  });

  // ---------------------------------------------------------------- la Cavollaro revenue (le jour de la première)
  P('fausse', function (n) {
    n.adieu = '(Refermer la porte.)';
    n.dialogue = [
      { id: 'train', ton: 'relancer', dit: '« Vous vous souvenez de nous ? Le salon du Simplon, entre Paris et Lausanne ? »', sujet: 'train' },
      { id: 'ou', ton: 'douter', dit: '« Où étiez-vous, ces trois jours ? Tout Milan vous cherchait. »', sujet: 'ou' },
      { id: 'aria', ton: 'question', dit: '« Chantez-moi quelque chose. Juste une phrase. »', sujet: 'aria' },
      { id: 'observer', comp: 'Psychologie', ton: 'question', pourquoi: 'savoir ce qui cloche', dit: '(La regarder dans la glace, longuement.)', redit: '(La regarder encore.)',
        ok: { r: 'Elle sent votre regard. Elle cesse de se poudrer. Dans la glace, ses yeux vous évaluent, très calmes, très vieux. « Vous regardez trop, caro. »', fait: function (api) { api.flag('fausseDemasquee', true); } },
        ko: { r: 'Elle se poudre, elle se regarde, elle ne vous regarde pas. Une diva le jour d’une première. Rien de plus.' },
        vu: 'Ce n’est pas elle. Caterina parle avec les mains, toujours ; celle-ci les garde croisées comme un vieux notaire. Il y a quelqu’un d’autre derrière ces yeux, quelqu’un de très vieux, de très patient.', leurre: 'Elle a changé. Les nerfs, la peur de ce soir. Vous ne savez pas ce qui vous gêne.' },
      { id: 'gants', comp: 'Trouver Objet Caché', ton: 'question', pourquoi: 'regarder ses mains', dit: '(Regarder ses poignets, là où finissent les gants.)', redit: '(Regarder encore ses poignets.)',
        ok: { r: 'Elle s’en aperçoit, et tire sur son gant, très vite. Trop tard : entre le bord de la soie noire et le bracelet d’or, vous avez vu un centimètre de peau. Sèche, tavelée de brun, plissée comme du papier. Une peau de vieillard.', fait: function (api) { api.flag('fausseDemasquee', true); api.lose(1); } },
        ko: { r: 'Des gants de soie noire, très longs, sans un pli. Rien de plus.' } },
      { id: 'accuser', ton: 'conflit', rouge: true, cond: fl('fausseDemasquee'), dit: '« Ce n’est pas votre visage. Ce n’est pas votre voix. Rendez-les-lui. »',
        r: 'Elle se retourne, enfin. Elle vous regarde en face, avec le visage de Caterina, et elle sourit, d’un sourire qui n’est pas le sien. « Ce soir, caro, ils seront à moi pour toujours. Venez au troisième acte. Vous verrez comme ils me vont bien. » Elle agite une clochette. Une habilleuse entre, et un pompier derrière elle.',
        fin: true, fait: function (api) { api.flag('fausseChasse', true); api.say('On vous raccompagne au bout du couloir, poliment, fermement. Derrière la porte, la voix de Caterina reprend ses vocalises, parfaites.'); } }
    ];
  });
})(typeof window !== 'undefined' ? window : globalThis);
