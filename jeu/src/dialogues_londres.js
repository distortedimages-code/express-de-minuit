/* Les répliques de Londres : on parle aux personnages en choisissant ce que dit son investigateur.
   Prototype sur le début du chapitre : Smith et Beddows au banquet, l'inspecteur Fleming, le réceptionniste du
   Chelsea Arms. Chaque réplique porte son étiquette (question, compétence et sa chance, métier, conflit, charme).
   Un jet réussi ouvre des répliques ; un jet raté en ferme, en propose d'autres qui suivent l'échec, et rien n'est
   perdu pour toujours : ce qu'un échec a fermé peut se rouvrir plus tard (rouvre). Les réponses déjà écrites des
   sujets sont reprises (sujet), avec leurs effets. Le format est décrit dans engine.js (« les répliques »). */
(function (G) {
  'use strict';
  var L = G.CHAPTERS && G.CHAPTERS.londres; if (!L) return;
  var H = L._h || {};
  var avant = function (api) { return !api.flag('conference'); }, apres = function (api) { return !!api.flag('conference'); };
  var aCle = function (api) { return (api.s.inv || []).some(function (x) { return /Chelsea Arms, 14/.test(x); }); };
  var lieu = function (id) { return function (api) { return api.s.loc === id; }; };

  // ---------------------------------------------------------------- Smith, au banquet
  L.npcs.smith.adieu = '« Je vous laisse à vos notes, Julius. Bonne chance. »';
  L.npcs.smith.dialogue = [
    // avant la conférence
    { id: 'sujet', cond: avant, dit: '« Alors, ce fameux sujet ? Vous ne m’en direz vraiment rien ? »', sujet: 'sujet' },
    { id: 'secret', cond: avant, apres: 'sujet', comp: 'Charme', ton: 'charme', pourquoi: 'arracher un mot à Smith avant sa conférence',
      dit: '« Allons, Julius. À un vieil ami, un mot. Un seul. »',
      ok: { r: 'Il rit, ravi d’être assiégé. « Un seul, alors : retour. » Il se tapote le nez. « Gardez-le pour vous jusqu’à dix heures. »', humeur: 1 },
      ko: { r: '« Ah non ! Vous ne m’aurez pas avec ces yeux-là. » Il glisse ses notes sous son assiette, et les y laisse.' } },
    { id: 'nerveux', cond: avant, comp: 'Psychologie', pourquoi: 'lire ce qui inquiète Smith',
      dit: '« Vous avez l’air nerveux, Julius. Ce n’est pas que le trac. »',
      ok: { r: 'Il hésite, puis baisse la voix. « Le trac, et autre chose. Depuis une semaine, j’ai l’impression d’être suivi. Dans la rue, au club, jusque devant chez moi. » Il rit, un peu trop vite. « Beddows dit que je vieillis. »', ouvre: ['suivi'] },
      ko: { r: '« Nerveux, moi ? J’ai démasqué des médiums armés de revolvers, mon {ami}. » Il vous tapote l’épaule, et la conversation vous glisse entre les doigts.' } },
    { id: 'suivi', cache: true, dit: '« Suivi ? Par qui ? »',
      r: '« Des sceptiques, des admirateurs, des fous : j’en ai une collection. » Son regard passe par-dessus votre épaule et fait le tour de la salle. « Ne parlons pas de ça ce soir. Ce soir, je parle aux vivants. »' },
    { id: 'm_medecin', cond: avant, metier: 'medecin', dit: '« Votre main tremble, Julius. Depuis quand dormez-vous mal ? »',
      r: '« Depuis que j’ai l’âge de lire, docteur. » Il pose la main à plat sur la nappe, pour qu’elle se tienne tranquille. « Trois mois sur ces plaques. Ça passera. »' },
    { id: 'm_journaliste', cond: avant, metier: 'journaliste', dit: '« Le Courier aimerait un mot avant la conférence, professeur. Un seul. »',
      r: '« Pas un, pas même pour le Courier ! » Il rit. « Mais après, je vous donne l’exclusivité de mes moustaches, et vous en ferez ce que vous voudrez. »' },
    { id: 'm_antiquaire', cond: avant, metier: 'antiquaire', dit: '« On dit dans Museum Street que vous avez acheté des pièces bien étranges, cet hiver. »',
      r: '« Étranges ? Anciennes, mon {ami}. Quand vous verrez ma bibliothèque refaite, vous en pleurerez de jalousie. » Il change de sujet un peu trop vite.' },
    { id: 'm_archeologue', cond: avant, metier: 'archeologue', dit: '« Vos photographies, Julius, elles ont des couches, comme un terrain de fouille ? »',
      r: '« Des couches ! » Il vous montre du doigt, enchanté. « C’est exactement cela, et personne ici ne le comprendra. Vous verrez tout à l’heure. »' },
    { id: 'm_avocat', cond: avant, metier: 'avocat', dit: '« Vous savez que la moitié de cette salle rêve de vous voir trébucher, Julius ? »',
      r: '« La moitié ? Vous êtes généreux. » Il lisse ses moustaches. « Plaidez pour moi s’ils me lapident, mon {ami}. Ce sera votre plus belle affaire. »' },
    { id: 'm_detective', cond: avant, metier: 'detective', dit: '« Trois hommes vous regardent depuis tout à l’heure. Vous les connaissez ? »',
      r: '« Trois ? Moi qui croyais en avoir quarante. » Il ne se retourne pas, et c’est peut-être ce qui vous frappe le plus.' },
    { id: 'm_dilettante', cond: avant, metier: 'dilettante', dit: '« Si vous m’ennuyez ce soir, Julius, je vous le ferai payer en champagne. »',
      r: '« M’ennuyer ? Ce soir, on va s’accrocher aux nappes. » Il vous fait signe de vous pencher. « Asseyez-vous près de la porte, au cas où il faudrait fuir. »' },
    { id: 'm_ecrivain', cond: avant, metier: 'ecrivain', dit: '« Vous me donnerez de quoi écrire, ce soir ? »',
      r: '« De quoi écrire ? De quoi ne plus dormir, mon {ami}. Les deux vont ensemble, chez les gens de votre métier. »' },
    { id: 'm_parapsychologue', cond: avant, metier: 'parapsychologue', dit: '« Entre nous, Julius : ce soir, vous croyez ou vous démasquez ? »',
      r: 'Il vous regarde longuement, sans rire, pour une fois. « Ce soir, je doute à voix haute. Vous serez le seul ici à savoir que c’est pire. »' },
    { id: 'm_professeur', cond: avant, metier: 'professeur', dit: '« Ces messieurs de l’Institut ont lu votre résumé ? »',
      r: '« Il n’y a pas de résumé, cher collègue. Il n’y a qu’une bombe et une mèche. » Il tapote la poche où dorment ses notes.' },
    { id: 'beddows', dit: '« Beddows veille sur vous comme une mère. »', sujet: 'beddows' },
    { id: 'maison', cond: avant, dit: '« Pourquoi m’avoir logé à l’hôtel, au fait ? »', sujet: 'maison' },
    { id: 'visite', dit: '« Je peux passer vous voir, ce week-end ? »', sujet: 'visite' },
    { id: 'raille', cond: avant, ton: 'conflit', dit: '« Encore une soirée à démasquer des voyantes de foire ? »', humeur: -1,
      r: '« Des voyantes de foire ? » Ses moustaches retombent. « Ce soir, mon {ami}, je ne démasque personne. Vous verrez. » Il se tourne vers la duchesse, et ne revient plus tout à fait vers vous.',
      ferme: ['secret'] },
    // après la conférence
    { id: 'bravo', cond: apres, dit: '« Vous les avez secoués, Julius. »',
      r: '« Secoués ? Ils dormiront avec la lumière, cette nuit ! » Il rayonne comme un collégien. « Vous avez vu la tête de l’amiral ? »', humeur: 1 },
    { id: 'theorie', cond: apres, dit: '« Ces retours dont vous parlez, vous y croyez vraiment ? »',
      r: '« Croire ? Je mesure, mon {ami}. Des choses, des gens, des lieux ont été retirés de notre monde, et ils essaient d’y revenir à travers ce que j’appelle les rideaux de la perception. La plupart échouent. Ce sont nos hantises. »' },
    { id: 'plusloin', cond: apres, apres: 'theorie', dit: '« Et s’ils réussissaient, un jour ? »',
      r: '« Alors nous apprendrions à passer de l’autre côté. Ou à en faire revenir quelque chose. » Il tourne sa coupe entre ses doigts. « La question, voyez-vous, est de savoir quoi. »' },
    { id: 'hantises', cond: apres, sait: ['HANTISES'], dit: '« Ces photographies, d’où viennent-elles ? »', sujet: 'hantises' },
    { id: 'passer', cond: apres, apres: 'theorie', comp: 'Occultisme', pourquoi: 'deviner où mènent les recherches de Smith',
      dit: '« Si l’on peut revenir, on peut aussi passer de l’autre côté. Vous y avez pensé. »',
      ok: { r: 'Il baisse la voix. « Pensé ? J’y travaille, mon {ami}. Il existe des objets, des choses très anciennes, qui… » Une main se pose sur son épaule : Beddows. « Monsieur. » Smith se tait aussitôt.', ouvre: ['objets'] },
      ko: { r: '« Passer ? Je suis physicien, pas portier. » Il rit, et le sujet se referme derrière lui comme une porte.' } },
    { id: 'objets', cache: true, dit: '« Quels objets, Julius ? »',
      r: '« Plus tard. » Il a soudain l’air très fatigué. « Je vous écrirai. C’est promis, cette fois. »' },
    { id: 'moustachu', cond: function (api) { return apres(api) && api.has('OBSERVATEUR'); }, dit: '« Un homme brun, moustachu, ne vous a pas quitté des yeux pendant la conférence. »', sujet: 'moustachu' },
    { id: 'peur', apres: 'moustachu', comp: 'Psychologie', pourquoi: 'voir si Smith connaît cet homme',
      dit: '« Cet homme vous inquiète plus que vous ne le dites. »',
      ok: { r: 'Le sourire de Smith se fige une seconde. « Je l’ai déjà vu. Devant chez moi, mardi. Et jeudi, à la porte de mon club. » Il vide sa coupe d’un trait. « Un admirateur très assidu. N’en parlons plus. »' },
      ko: { r: '« Un admirateur, vous dis-je. Ou un sceptique. » Il hèle un serveur, et vous perdez son attention.' } },
    { id: 'm_medecin2', cond: apres, metier: 'medecin', dit: '« Rentrez vous coucher, Julius. Ordre du médecin. »',
      r: '« Oui, docteur. Dans une heure, docteur. » Il lève sa coupe vers vous. « Beddows vous obéira mieux que moi. Il n’attendait que ça. »' },
    { id: 'adieu2', cond: apres, ton: 'partir', dit: '« Bonne nuit, Julius. Et écrivez-moi. »', fin: true }
  ];

  // ---------------------------------------------------------------- Beddows, au banquet
  L.npcs.beddows.adieu = '« Je vous laisse, Beddows. »';
  L.npcs.beddows.dialogue = [
    { id: 'maitre', cond: lieu('institut'), dit: '« Le professeur a l’air épuisé. »', sujet: 'maitre' },
    { id: 'lui', cond: lieu('institut'), dit: '« Depuis combien de temps êtes-vous à son service ? »', sujet: 'lui' },
    { id: 'souci', cond: lieu('institut'), sauf: 'complice:ok', comp: 'Psychologie', pourquoi: 'lire ce qui tracasse Beddows',
      dit: '« Quelque chose vous tracasse, Beddows. »',
      ok: { r: 'Il hésite, jette un regard vers la table d’honneur. « Un homme est venu deux fois à St John’s Wood, cette semaine, {m}. Il voulait voir les collections de Monsieur. Il n’a pas laissé de carte. » Il se redresse aussitôt. « Je n’aurais pas dû vous le dire. »', ouvre: ['homme'] },
      ko: { r: '« Rien du tout, {m}. Un domestique n’a pas de soucis : il n’a que des devoirs. »' } },
    { id: 'complice', cond: lieu('institut'), sauf: 'souci:ok', comp: 'Charme', ton: 'charme', pourquoi: 'dérider un domestique en service',
      dit: '« Une coupe, Beddows ? Le professeur ne vous verra pas. »',
      ok: { r: 'Le coin de sa bouche frémit. « Pas en service, {m}. Mais c’est aimable. » Il se détend d’un cran, et baisse la voix. « Monsieur n’est pas lui-même, ces jours-ci. Un homme est venu deux fois à la maison, cette semaine. Il voulait voir les collections. Il n’a pas laissé de carte. »', humeur: 1, ouvre: ['homme'] },
      ko: { r: '« Je ne bois jamais en service, {m}. » Un silence poli, glacé.', humeur: -1 } },
    { id: 'homme', cache: true, dit: '« À quoi ressemblait cet homme ? »',
      r: function (api) { return '« Brun, {m}. Une moustache. Très poli. Trop poli. »' + (api.has('OBSERVATEUR') ? ' Il suit votre regard vers la salle, et pâlit légèrement.' : ''); } },
    { id: 'm_medecin', cond: lieu('institut'), metier: 'medecin', dit: '« Vous ne dormez pas assez, Beddows. Ni lui. »',
      r: '« Monsieur travaille la nuit, docteur. Alors je veille. » Il dit cela sans plainte, comme on donne l’heure.' },
    { id: 'm_journaliste', cond: lieu('institut'), metier: 'journaliste', dit: '« Trente ans au service d’un homme célèbre, Beddows : vous en auriez, des choses à raconter. »',
      r: '« Assurément, {m}. Et je les emporterai avec moi. » Il incline la tête, parfaitement aimable, parfaitement fermé.' },
    { id: 'm_antiquaire', cond: lieu('institut'), metier: 'antiquaire', dit: '« Ces collections dont on parle tant, vous les époussetez vous-même ? »',
      r: '« Tous les matins, {m}. Sauf ce que Monsieur garde sous clé. Ça, il ne veut pas que j’y touche. Il dit que ça ne se nettoie pas. »' },
    { id: 'ombre', cond: lieu('institut'), ton: 'conflit', humeur: -1,
      dit: '« Vous ne le quittez pas d’une semelle. Il vous paie pour ça, ou vous avez peur qu’il s’envole ? »',
      r: '« Je fais mon travail, {m}. » Il ne vous regarde plus.', ferme: ['complice', 'souci'] },
    { id: 'rentrer', cond: function (api) { return lieu('institut')(api) && apres(api); }, dit: '« Vous le ramenez tôt, ce soir ? »',
      r: '« Dès que Monsieur aura fini de serrer des mains, {m}. Le fiacre attend. Il a besoin de dormir, même s’il ne le sait pas. »' }
  ];

  // ---------------------------------------------------------------- l'inspecteur Fleming, à Scotland Yard
  L.npcs.fleming.adieu = '« Je vous laisse travailler, inspecteur. »';
  L.npcs.fleming.dialogue = [
    { id: 'quoi', sauf: 'meurtres', cond: function (api) { return !api.sait('MEURTRES'); }, dit: '« Sur quoi travaillez-vous, inspecteur ? »',
      r: '« Sur des choses qui ne vous regardent pas, {m}. Les journaux en parleront bien assez tôt. »' },
    { id: 'meurtres', sait: ['MEURTRES'], dit: '« C’est vous qui avez l’affaire du Chelsea Arms ? »', sujet: 'meurtres' },
    { id: 'nom', sait: ['MEURTRES'], apres: 'meurtres', dit: '« Les trois portaient vraiment le même nom ? »',
      r: '« Mehmet Makryat, sur les trois passeports. Même photographie floue, même tampon de Constantinople. L’ambassade jure que ce sont des faux. » Il hausse les épaules. « Les Turcs jurent beaucoup, cette semaine. »' },
    { id: 'vendetta', sait: ['MEURTRES'], apres: 'meurtres', comp: 'Psychologie', pourquoi: 'deviner ce que pense vraiment Fleming',
      dit: '« Vous ne croyez pas vous-même à cette vendetta. »',
      ok: { r: 'Il vous fixe un long moment. « Non. Une vendetta, ça crie, ça se vante. Là, rien. Trois hommes tués proprement, sans un bruit, et l’assassin sorti par une porte qu’on a refermée derrière lui. » Il pose la main sur le dossier. « Ça, ce n’est pas dans le Times. »', ouvre: ['porte'], humeur: 1 },
      ko: { r: '« Ce que je crois ne vous regarde pas, {m}. » Il retourne à ses papiers.', humeur: -1 } },
    { id: 'porte', cache: true, dit: '« Refermée ? Avec la clé de la chambre ? »',
      r: function (api) {
        return aCle(api) ? '« La clé n’a jamais été retrouvée. » Il plisse les yeux. « Pourquoi cette question, {m} ? »'
          : '« Jamais retrouvée. Le locataire l’a emportée, ou l’assassin. Ou les deux, s’ils ne font qu’un. »';
      } },
    { id: 'rendre', apres: 'porte', cond: aCle, ton: 'geste', dit: '« Je crois que je l’ai. » (Poser la clé de la chambre 14 sur son bureau.)',
      r: 'Fleming regarde la plaque de cuivre sans y toucher, puis vous, très longtemps. « Où ? » Vous lui racontez le brouillard, l’homme à la moustache, la plaque sur le pavé. Il note tout, d’une écriture minuscule. « Vous venez de vous rendre utile, {m}. Ne vous y habituez pas. » La clé disparaît dans un tiroir.',
      humeur: 2, ouvre: ['corps'],
      fait: function (api) { (api.s.inv || []).filter(function (x) { return /Chelsea Arms, 14/.test(x); }).forEach(function (x) { api.drop(x); }); api.flag('cleRendue', true); } },
    // le métier ouvre des portes que la politesse n'ouvre pas
    { id: 'corps', sait: ['MEURTRES'], apres: 'meurtres', metier: 'medecin', comp: 'Crédit', pourquoi: 'qu’un médecin de Harley Street se fasse ouvrir le dossier',
      dit: '« Montrez-moi le rapport du légiste. Je vous dirai ce qu’il ne dit pas. »',
      ok: { r: 'Fleming hésite, puis pousse trois feuillets vers vous. « Lisez. Ici. Vous n’avez rien vu. » Trois coups au cœur, nets, d’une lame fine. Et au bas de chaque page, une ligne que le légiste a soulignée deux fois : la peau manquait. Le torse chez le premier, les bras chez le deuxième, les jambes chez le dernier. Prélevée avec soin.',
        fait: function (api) { if (!api.has('ECORCHES')) api.clue('ECORCHES'); } },
      ko: { r: '« Vous êtes médecin, pas policier, {m}. Le légiste a fait son travail. »', humeur: -1 },
      rouvre: function (api) { return !!api.flag('cleRendue'); } },
    { id: 'courier', sait: ['MEURTRES'], apres: 'meurtres', metier: 'journaliste', comp: 'Baratin', pourquoi: 'faire parler un policier qui se méfie de la presse',
      dit: '« Le Courier publiera ce que vous voudrez bien me dire, inspecteur. Ou ce que je trouverai seul{e}. »',
      ok: { r: 'Il soupire. « Écrivez plutôt ceci, et rien d’autre : chacun des trois avait en poche le même télégramme. “Venez à Londres immédiatement. Urgent.” Signé d’une seule lettre, M. » Il vous désigne la porte. « Si vous l’imprimez avant que je vous le dise, je vous fais arrêter pour obstruction. »',
        fait: function (api) { if (!api.has('TELEGRAMME')) api.clue('TELEGRAMME'); } },
      ko: { r: '« Écrivez ce que vous voulez. Et sortez. » Le planton vous raccompagne jusqu’au trottoir.', fin: 'muet', boude: 180 } },
    { id: 'confrere', sait: ['MEURTRES'], apres: 'nom', metier: 'antiquaire', dit: '« Makryat… Un antiquaire porte ce nom, à Islington. Un confrère. »',
      r: '« Vous le connaissez ? » Il note quelque chose. « Brophy Lane. Nous y sommes allés : boutique fermée, personne. Si vous apprenez quoi que ce soit sur votre confrère, c’est à moi que vous le dites. »',
      fait: function (api) { if (!api.has('ADRESSE')) api.clue('ADRESSE'); if (H.learn) H.learn(api, 'islington'); } },
    { id: 'smith', dit: '« Vous connaissez le professeur Smith ? »', sujet: 'smith' },
    { id: 'aide', dit: '« Je pourrais peut-être vous aider. »', sujet: 'aide' },
    { id: 'presser', sait: ['MEURTRES'], apres: 'meurtres', comp: 'Intimidation', ton: 'conflit', pourquoi: 'bousculer un inspecteur sous pression',
      dit: '« Trois morts et pas un suspect. Vos supérieurs doivent commencer à s’impatienter. »',
      ok: { r: 'Sa mâchoire se crispe. « Mes supérieurs veulent un Turc, {m}. N’importe lequel. Moi, je veux le bon. » Il se penche par-dessus son bureau. « Si vous avez quelque chose, c’est maintenant ou jamais. »', ouvre: ['porte'] },
      ko: { r: '« Sortez. » Il ne lève même pas les yeux. « Le planton vous raccompagne. Et ne revenez pas aujourd’hui. »', fin: 'muet', boude: 240, humeur: -1 } }
  ];

  // ---------------------------------------------------------------- le réceptionniste du Chelsea Arms
  L.npcs.chelseaclerk.adieu = '« Merci. Je ne vous retiens pas. »';
  L.npcs.chelseaclerk.dialogue = [
    { id: 'quoi', cond: function (api) { return !api.sait('MEURTRES'); }, dit: '« Que s’est-il passé, ici ? »', sujet: 'quoi' },
    { id: 'chambre', sait: ['MEURTRES'], dit: '« La chambre 14, c’est là qu’on les a trouvés ? »', sujet: 'meurtres' },
    { id: 'locataire', sait: ['MEURTRES'], dit: '« Qui avait loué la 14 ? »',
      r: '« Un M. Makryat, {m}. Un vieux monsieur, très courtois, qui payait d’avance et ne recevait personne. On ne l’a jamais revu. »' },
    { id: 'mary', sait: ['MEURTRES'], comp: 'Charme', ton: 'charme', pourquoi: 'mettre en confiance un homme à bout de nerfs',
      dit: '« Vous devez être épuisé. Ce n’est pas vous qui les avez trouvés, j’espère ? »',
      ok: { sujet: 'femme' },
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
    { id: 'cle', cond: aCle, ton: 'geste', dit: '(Poser la clé de la chambre 14 sur le comptoir.)', sujet: 'cle' },
    { id: 'reproche', sait: ['MEURTRES'], ton: 'conflit', humeur: -1, dit: '« Trois morts sous votre toit, et personne n’a rien entendu ? »',
      r: '« Rien, {m}. Et je l’ai déjà dit trois fois à la police. » Il se ferme comme un tiroir.', ferme: ['mary'] }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
