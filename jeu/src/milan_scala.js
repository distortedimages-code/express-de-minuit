/* Chapitre 4 — Milan : la Scala (l'entrée des artistes, les coulisses, l'atelier, la salle, la loge quatorze),
   la filature de Greco, Caterina, la première d'Aïda acte par acte, la fuite avec le Torse, la mort de Faccia,
   la douane, Maria Stagliani et le départ pour Venise. */
(function (G) {
  'use strict';
  var P = G.CHAPTERS && G.CHAPTERS.milan, L = G.CHAPTERS && G.CHAPTERS.londres;
  if (!P || !L || !L._h) return;
  var H = L._h, T = H.T, M = P._h, D = 1440;
  var day = M.day, hour = M.hour, jr = M.jr, tAt = M.tAt, mn = M.mn, nuit = M.nuit, connu = M.connu, apprendre = M.apprendre, amis = M.amis, lookAct = M.lookAct;
  var BRAS = M.BRAS, BILLETS = M.BILLETS, TORSE = M.TORSE, MANNEQUIN = M.MANNEQUIN, PASSE = M.PASSE, LETTREF = M.LETTREF, MALLE = M.MALLE;
  function f(api, k) { return api.flag(k); }
  function auj(api, k) { return api.flag(k) === day(api.s.min); }
  function aujF(api, k) { api.flag(k, day(api.s.min)); }
  function dansLaScala(api) { return /^mi_(coulisses|atelier|plateau|salle|loge)$/.test(api.s.loc); }
  function premiereJour(api) { return jr(api) === 2; }
  // la première : ses actes, à l'horloge du théâtre
  var ACTES = [
    { k: 'a1', d: 20 * 60, f: 20 * 60 + 40 }, { k: 'e1', d: 20 * 60 + 40, f: 20 * 60 + 55 }, { k: 'a2', d: 20 * 60 + 55, f: 21 * 60 + 45 },
    { k: 'e2', d: 21 * 60 + 45, f: 22 * 60 + 5 }, { k: 'a3', d: 22 * 60 + 5, f: 22 * 60 + 45 }, { k: 'e3', d: 22 * 60 + 45, f: 22 * 60 + 55 },
    { k: 'a4', d: 22 * 60 + 55, f: 23 * 60 + 40 }
  ];
  var RITE = 22 * 60 + 20, TRIOMPHE = 21 * 60 + 10, TRIOMPHE_FIN = 21 * 60 + 35;
  function acte(api) {
    if (!premiereJour(api)) return null;
    var m = mn(api);
    for (var i = 0; i < ACTES.length; i++) if (m >= ACTES[i].d && m < ACTES[i].f) return ACTES[i].k;
    if (m >= 23 * 60 + 40) return 'fin';
    if (m >= 19 * 60 + 15) return 'avant';
    return null;
  }
  P._acte = acte;
  function chaos(api) { return !!f(api, 'chaos'); }
  // où est le mannequin : l'atelier, les coulisses (dès sept heures le soir de la première), la scène (le triomphe), Greco, ou nous
  function mannequinOu(api) {
    if (api.item(MANNEQUIN) || api.item(TORSE) || f(api, 'torsePris')) return 'nous';
    if (f(api, 'mannequinGreco')) return 'greco';
    if (premiereJour(api)) { var m = mn(api); if (m >= TRIOMPHE && m < TRIOMPHE_FIN && !chaos(api)) return 'scene'; if (m >= 19 * 60) return 'coulisses'; }
    return 'atelier';
  }
  P._mannequinOu = mannequinOu;
  // où est Caterina : la filature, la loge quatorze, avec nous, à l'hôtel, morte, rendue à elle-même
  function caterinaOu(api) {
    if (f(api, 'caterinaMorte')) return 'morte';
    if (f(api, 'caterinaAvec')) return 'nous';
    if (f(api, 'caterinaHotel')) return 'hotel';
    if (f(api, 'caterinaTrouvee')) return 'nous';
    if (premiereJour(api) && mn(api) >= 18 * 60 || jr(api) >= 3) return f(api, 'caterinaHopital') ? 'hopital' : 'loge';
    return 'greco';
  }
  P._caterinaOu = caterinaOu;

  // ================================================================ l'entrée des artistes
  P.locations.mi_scala = { name: 'L’entrée des artistes de la Scala', art: 'mi_scala',
    enter: function (api, first) {
      if (first) { api.say('La Scala, de face, n’a l’air de rien : une façade néoclassique, sobre, presque austère, sur une place où des fiacres attendent. Tout est dedans. L’entrée des artistes est derrière, dans une rue étroite : une porte vitrée, un guichet, et derrière le guichet un vieux portier en casquette galonnée, un chat roux sur les genoux. Des choristes entrent en riant, des machinistes en bleu de travail, une couturière avec un carton à chapeau.'); }
      else api.say(api.fresh('scR', nuit(api) ? ['L’entrée des artistes, sous son unique lampe. Marco somnole, le chat veille.'] : ['L’entrée des artistes, ses allées et venues, Marco derrière son guichet.', 'Une odeur de colle, de poussière chaude et de fard s’échappe chaque fois que la porte s’ouvre.']));
      if (premiereJour(api) && mn(api) >= 18 * 60 && !f(api, 'premiereFinie')) api.say('Sur la place, devant la façade, une foule en habit et en fourrures descend des voitures sous les parapluies. Ce soir, c’est la première.');
    },
    things: [{ label: 'Marco, le portier', ids: ['MARCO', 'QUELQUUN'] }, { label: 'la porte des coulisses', ids: ['PORTE', 'COULISSES'] }, { label: 'le guichet du poulailler', ids: ['BILLETS', 'PREMIERE'] }, { label: null, ids: ['SALLE', 'SCALA', 'BENITO'] }],
    ambient: ['Une harpe passe la porte en pièces détachées, portée par trois hommes et un enfant.', 'Par la porte entrouverte, un chœur répète, s’interrompt, recommence.', 'Une couturière court, des épingles dans la bouche, une robe de pharaonne sur le bras.'],
    actions: [
      lookAct('ms_look', ['Au mur, derrière Marco, un tableau de service, des clés numérotées, une photographie jaunie de Verdi, et un crucifix. Au-dessus du guichet, un écriteau : « Défense absolue d’entrer sans autorisation ». Quelqu’un a ajouté au crayon : « et de sortir sans regret ».', 'Dans la rue, devant la porte, des traces de pneus fraîches dans la boue. Une voiture lourde stationne ici souvent.']),
      { id: 'ms_marco', label: 'Parler au portier', ideaAnon: 'Parler au portier', idea: true, talkTo: 'marco', verbs: ['PARLER', 'POLI', 'DONNER', 'PERSUADER'], nouns: ['MARCO', 'QUELQUUN'],
        extra: ['CAVOLLARO', 'ACCIDENTS', 'COULISSES', 'BENITO', 'FACCIA', 'RISCHONTI'], run: function (api, p) { api.talk('marco', p); } },
      { id: 'ms_entrer', label: 'Entrer dans les coulisses', idea: true, ideaCond: function (api) { return api.item(PASSE) && !premiereJour(api); }, verbs: ['ALLER', 'VISITER', 'OUVRIR'], nouns: ['COULISSES', 'PORTE', 'SCALA'], bare: true, repeatable: true,
        run: function (api) { P.entrerScala(api); } },
      { id: 'ms_attendre', label: 'Attendre le chauffeur devant la porte', idea: true, ideaCond: function (api) { return api.sait('BENITO') && !connu(api, 'mi_greco') && jr(api) <= 1 && mn(api) < 19 * 60; }, verbs: ['ATTENDRE', 'GUETTER', 'CACHER'], nouns: ['BENITO', 'PORTE', 'QUELQUUN'], repeatable: true,
        cond: function (api) { return jr(api) <= 1 && mn(api) >= 14 * 60 && mn(api) < 19 * 60 + 30; },
        run: function (api) { P.guetterBenito(api); } },
      { id: 'ms_suivre', label: 'Suivre la voiture noire', verbs: ['SUIVRE', 'PRENDRE'], nouns: ['BENITO', 'TAXI', 'QUELQUUN'], repeatable: true,
        cond: function (api) { return auj(api, 'benitoPart') && !auj(api, 'benitoSuivi'); },
        run: function (api) { aujF(api, 'benitoSuivi'); api.say('Un fiacre attend au coin de la rue, le cocher endormi sous sa couverture. Vous sautez dedans, vous lui mettez un billet dans la main et vous montrez les feux rouges de la voiture noire qui s’éloigne. « Suivez-la. »'); api.check('chance_fiacre'); } },
      { id: 'ms_poulailler', label: 'Acheter une place debout au poulailler', idea: true, ideaCond: function (api) { return premiereJour(api) && !api.item(BILLETS) && !f(api, 'poulailler'); }, verbs: ['PRENDRE', 'COMMANDER', 'DONNER'], nouns: ['BILLETS', 'PREMIERE'], bare: true,
        cond: function (api) { return premiereJour(api) && mn(api) >= 17 * 60 && mn(api) < 20 * 60 + 30 && !api.item(BILLETS) && !f(api, 'poulailler'); },
        run: function (api) { if (!api.pay(0.15)) { api.say('Une place debout coûte quinze lires. Vous ne les avez pas.'); return; } api.flag('poulailler', true); api.time(30); api.say('Une demi-heure de queue au guichet du poulailler, entre des étudiants qui ont dormi sur le trottoir et des ouvriers en veste du dimanche qui connaissent la partition par cœur. Un billet jaune, une place debout, tout en haut, au sixième rang de loges. « Là-haut, signore, c’est nous qui décidons si c’est un triomphe. »'); } },
      { id: 'ms_salle', label: 'Entrer dans la salle pour la première', idea: true, ideaCond: function (api) { return premiereJour(api) && mn(api) >= 19 * 60 + 15 && !f(api, 'premiereFinie') && (api.item(BILLETS) || f(api, 'poulailler')); }, verbs: ['ALLER', 'ASSEOIR', 'VISITER'], nouns: ['SALLE', 'PREMIERE', 'SCALA', 'BILLETS'], bare: true, repeatable: true,
        cond: function (api) { return premiereJour(api) && mn(api) >= 19 * 60 + 15 && mn(api) < 23 * 60 + 40 && !f(api, 'premiereFinie') && !f(api, 'expulseScala') && (api.item(BILLETS) || f(api, 'poulailler')); },
        run: function (api) { P.entrerSalle(api); } }
    ] };
  P.checks.chance_fiacre = { skill: 'CHANCE', why: 'ne pas perdre la voiture dans le brouillard',
    resolve: function (api, r) { P.suivreBenito(api, r.success); } };

  P.entrerScala = function (api) {
    if (api.s.talk) api.endTalk(false);
    if (premiereJour(api) && mn(api) >= 19 * 60 && !api.item(PASSE)) { api.say('« Ce soir, personne n’entre par ici sans un laissez-passer du régisseur, signore. Pas même le pape. » Marco montre la place. « Le public, c’est par-devant. »'); return; }
    if (api.item(PASSE)) { api.say(api.fresh('entrerS', ['Marco regarde votre laissez-passer, le chat aussi. La barrière se lève.', 'Vous montrez votre laissez-passer. Marco vous fait signe d’entrer, sans lever les yeux de son journal.'])); api.time(3); api.go('mi_coulisses'); return; }
    if (amis(api) || api.flag('rischontiAppele')) {
      api.npc('marco', amis(api) && !api.flag('rischontiAppele') ? '« Les amis de la signora ? » Il vous regarde autrement. « Elle a parlé de vous. Des Anglais du train, qui n’avaient pas pleuré. » Il décroche un téléphone mural, crie deux mots, raccroche. « Le régisseur va vous recevoir. Deuxième couloir, à gauche, suivez le bruit. »' : '« Le régisseur vous attend. Deuxième couloir, à gauche. »');
      api.flag('rischontiAppele', true); api.time(5); api.go('mi_coulisses'); return;
    }
    api.npc('marco', '« Pas sans autorisation, signore. Si vous avez affaire à quelqu’un, dites qui, et je fais monter un mot. Le régisseur reçoit quand il a le temps. Il n’a jamais le temps. »');
    api.chips([{ label: 'Faire monter un mot au régisseur', action: 'ms_mot' }]);
  };
  P.locations.mi_scala.actions.push({ id: 'ms_mot', label: 'Faire monter un mot au régisseur', verbs: ['DONNER', 'ECRIRE', 'PARLER'], nouns: ['RISCHONTI', 'NOTE'], repeatable: true,
    cond: function (api) { return !api.item(PASSE) && !api.flag('rischontiAppele') && !(premiereJour(api) && mn(api) >= 19 * 60); },
    run: function (api) {
      api.say('Vous griffonnez quelques lignes sur une page de votre carnet : votre nom, Caterina, Paris, le train. Marco plie le papier en quatre et le confie à un gamin qui disparaît dans l’escalier.');
      api.time(20);
      if (api.sait('DISPARUE')) { api.say('Vingt minutes plus tard, le gamin redescend, essoufflé. « Le signor Rischonti dit : montez, mais vite. »'); api.flag('rischontiAppele', true); api.go('mi_coulisses'); return; }
      api.say('Vingt minutes plus tard, le gamin redescend. « Le signor Rischonti dit qu’il ne connaît pas ce nom, et qu’il a un opéra sur les bras. » Marco hausse les épaules, désolé, très légèrement.');
    } });
  P.pourboireMarco = function (api) {
    if (!api.pay(0.1)) { api.npc('marco', '« Gardez votre argent, signore. Le chat est au régime. »'); return; }
    api.calm('marco', 2);
    if (api.sait('DISPARUE') && !api.flag('marcoParle')) {
      api.npc('marco', 'Le billet disparaît sous le chat. Marco regarde la rue, à gauche, à droite. Puis il se penche vers le guichet.');
      P.marcoParle(api); return;
    }
    api.npc('marco', '« Pour le chat. Merci, signore. » Le chat vous regarde avec une gratitude mesurée.');
  };
  P.marcoParle = function (api) {
    if (api.flag('marcoParle')) return;
    api.flag('marcoParle', true); api.flag('facciaNom', true); api.flag('benitoNom', true);
    api.npc('marco', '« Avant-hier soir, après la répétition, à onze heures passées. Elle est sortie par ici, dans sa robe de répétition, sans manteau, au bras du commendatore. Le commendatore Faccia, notre mécène. Un vieux monsieur, tout sec, avec une bête sur l’épaule. Elle riait. Elle disait : « Sous la coupole, Arturo, comme vous l’avez promis. » Ils sont partis vers la Galleria, à pied. La voiture a suivi, au pas. Benito au volant. Le chauffeur. » Il se tait. « Le lendemain, Benito m’a donné un paquet de cigarettes, et il m’a dit que je n’avais rien vu. Il me l’a dit très gentiment. Il a de grosses mains, Benito. »');
    api.clue('NUIT');
    if (!api.flag('cameleonVu') && !api.has('CAMELEON')) api.flag('cameleonVu', true);
  };
  P.guetterBenito = function (api) {
    var m = mn(api), j = jr(api);
    if (m < 17 * 60) { api.say('Vous faites le pied de grue dans la rue étroite, entre les poubelles du théâtre et un mur couvert d’affiches. Les heures passent. Vers cinq heures, la nuit est tombée.'); api.s.min = day(api.s.min) * D + 17 * 60 + 5; api.s.tick = 0; P.benitoArrive(api); return; }
    if (m < 19 * 60) { if (!auj(api, 'benitoIci')) { P.benitoArrive(api); return; } api.say('Vous attendez, dans l’ombre d’une porte cochère, les yeux sur la voiture noire. Sept heures sonnent.'); api.s.min = day(api.s.min) * D + 19 * 60; api.s.tick = 0; P.benitoPart(api); return; }
    if (!auj(api, 'benitoPart')) P.benitoPart(api); else api.say('La rue est vide. La voiture est partie.');
  };
  P.benitoArrive = function (api) {
    if (auj(api, 'benitoIci')) return;
    aujF(api, 'benitoIci'); api.flag('benitoVu', true);
    api.say('Une voiture noire, longue, aux chromes ternis, se gare devant l’entrée des artistes. Un colosse en manteau de cuir en descend, une casquette de chauffeur sur un visage de boxeur. Il salue Marco d’un doigt, et Marco baisse les yeux. Il entre sans montrer de laissez-passer.');
    api.arrive('benito');
  };
  P.benitoPart = function (api) {
    if (auj(api, 'benitoPart')) return;
    aujF(api, 'benitoPart'); api.flag('benitoVu', true);
    api.say('À sept heures, le colosse ressort, allume une cigarette, monte dans la voiture noire. Le moteur tousse, puis ronfle. La voiture s’éloigne vers le nord, dans le brouillard qui monte.');
    api.chips([{ label: 'Suivre la voiture noire', action: 'ms_suivre' }]);
  };
  P.suivreBenito = function (api, ok) {
    if (!ok) { api.say(api.fresh('fiacreRate', ['Le cheval fait de son mieux. La voiture, elle, a un moteur. Au troisième carrefour, il n’y a plus devant vous que du brouillard, et un tramway. Le cocher hausse les épaules et vous ramène dans la Galleria.', 'Un tramway vous coupe la route, interminable. Quand il est passé, la voiture n’est plus là. Le cocher vous ramène, en grommelant.'])); api.time(30); api.go('mi_galleria', true); return; }
    api.say('Le cocher fouette, jure, fouette encore. La voiture noire roule sans se presser, comme quelqu’un qui ne se croit pas suivi : le corso, les faubourgs, les usines, un passage à niveau, des champs. À Greco, au bout d’un chemin de terre entre les voies ferrées et les mûriers, elle entre dans la cour d’une longue bâtisse de brique, aux fenêtres murées. Une seule lumière s’allume, au deuxième étage.');
    api.say('Le cocher refuse d’attendre. « Greco, la nuit ? Non, signore. » Vous voilà seul{e} dans le froid, au bord d’un chemin, devant une filature morte.');
    apprendre(api, 'mi_greco'); api.clue('ENTREPOT'); api.flag('benitoSuivi', true);
    api.time(35); api.go('mi_greco', true);
  };
  P.locations.mi_scala.actions.push({ id: 'ms_benito', label: 'Aborder le chauffeur', verbs: ['PARLER', 'APPROCHER', 'POLI', 'MENACER'], nouns: ['BENITO', 'QUELQUUN'], talkTo: 'benito',
    cond: function (api) { return auj(api, 'benitoIci') && !auj(api, 'benitoPart') && mn(api) >= 18 * 60 + 30; },
    extra: ['FACCIA', 'CAVOLLARO', 'MANNEQUIN', 'GUERRE', 'TOIMEME'], run: function (api, p) { api.talk('benito', p); } });

  // ================================================================ les coulisses
  P.locations.mi_coulisses = { name: 'Les coulisses de la Scala', art: 'mi_coulisses',
    enter: function (api, first) {
      api.flag('scalaVue', true);
      if (first) { api.say('Derrière la porte, un autre monde, plus grand que la salle : des couloirs qui montent et descendent sans raison, des escaliers de fer, des cordes qui pendent de trente mètres, et partout des décors entassés, des toiles peintes roulées, des temples égyptiens en contreplaqué, des sphinx de carton, des palmiers de papier. Des machinistes crient en dialecte, très haut, dans les cintres. Ça sent la colle de peau, la poussière chaude, le fard et la sueur.'); }
      else api.say(api.fresh('couR', ['Les coulisses, leurs cordes, leurs escaliers de fer, leurs sphinx de carton.', 'Un machiniste vous bouscule sans s’excuser, une colonne de temple sur l’épaule.']));
      if (api.flag('rischontiAppele') && !api.npcs('rischonti').met && !(premiereJour(api) && mn(api) >= 19 * 60)) api.chips([{ label: 'Parler au régisseur', action: 'mc_rischonti' }]);
    },
    things: [{ label: 'Rischonti, le régisseur', ids: ['RISCHONTI', 'QUELQUUN'] }, { label: 'les décors entassés', ids: ['COULISSES', 'DECOR'] }, { label: 'l’atelier des costumes', ids: ['COSTUMES', 'MANNEQUIN', 'BASSI'] }, { label: 'le plateau', ids: ['SCENE', 'ORNELLA'] }, { label: null, ids: ['SALLE', 'ESCALIER', 'PORTE', 'LAMPE'] }],
    ambient: ['Très haut, dans les cintres, quelqu’un siffle un air de Verdi, faux.', 'Une toile peinte descend lentement, un ciel d’Égypte au crépuscule, puis remonte.', 'Une sonnerie électrique, trois coups. Quelque part, un chœur se tait.'],
    actions: [
      lookAct('mc_look', function (api) { return premiereJour(api) && mn(api) >= 19 * 60 ? ['Les coulisses grouillent : des prêtres d’Isis en sandales qui fument en cachette, des esclaves éthiopiens peints au bouchon brûlé, des trompettes droites comme des lances, des pompiers en casque de cuivre. Côté jardin, sous une lampe bleue, le char doré du triomphe attend, et debout dessus, en armure de cuivre, une silhouette sans visage.'] : ['Un dédale de toiles et de châssis. Vous lisez sur les dos des décors des mots peints à la hâte : « Aida I », « Aida II – Tebe », « Rigoletto – ne pas jeter », « Tosca ? ». Plus loin, des décors plus anciens, empilés depuis des saisons, que plus personne ne déplace.', 'Au-dessus de vous, les cintres : des dizaines de cordes, de poulies, de sacs de sable pendus comme des fruits. Un seul sac qui tombe, de cette hauteur, et c’est un homme de moins.']; }),
      { id: 'mc_rischonti', label: 'Parler au régisseur', idea: true, talkTo: 'rischonti', verbs: ['PARLER', 'POLI', 'PERSUADER'], nouns: ['RISCHONTI', 'QUELQUUN'],
        cond: function (api) { return P.rischontiLa(api); },
        extra: ['CAVOLLARO', 'PREMIERE', 'ACCIDENTS', 'ORNELLA', 'FACCIA', 'COULISSES', 'ARGENT'], run: function (api, p) { api.talk('rischonti', p); } },
      { id: 'mc_atelier', label: 'Aller à l’atelier des costumes', idea: true, ideaCond: function (api) { return !api.s.visited.mi_atelier; }, verbs: ['ALLER', 'VISITER'], nouns: ['COSTUMES', 'MANNEQUIN', 'BASSI'], bare: true, repeatable: true,
        run: function (api) { api.say(api.fresh('versAt', ['Deux escaliers de fer, un couloir où pendent des robes sous housse, une porte à double battant : l’atelier.', 'Vous suivez une couturière chargée de voiles jusqu’à l’atelier.'])); api.time(3); api.go('mi_atelier'); } },
      { id: 'mc_plateau', label: 'Monter sur le plateau', idea: true, ideaCond: function (api) { return !api.s.visited.mi_plateau && !premiereJour(api); }, verbs: ['ALLER', 'MONTER', 'VISITER'], nouns: ['SCENE', 'ORNELLA'], bare: true, repeatable: true,
        cond: function (api) { return !(premiereJour(api) && acte(api) && acte(api) !== 'avant' && !chaos(api)); },
        run: function (api) { api.time(2); api.go('mi_plateau'); } },
      { id: 'mc_decors', label: 'S’aventurer parmi les vieux décors', idea: 'S’aventurer parmi les vieux décors entassés', ideaKind: 'risque', ideaCond: function (api) { return !api.flag('decorsVus'); }, verbs: ['FOUILLER', 'EXAMINER', 'ALLER', 'VISITER'], nouns: ['COULISSES', 'DECOR'], repeatable: true,
        cond: function (api) { return !premiereJour(api) || mn(api) < 19 * 60; },
        run: function (api) { api.flag('decorsVus', true); api.say('Vous vous glissez entre deux châssis, puis entre deux autres. Les décors des saisons passées s’empilent ici comme les couches d’une ville morte : un Nil peint, une forêt de Bohême, une place de Séville, des escaliers qui ne mènent nulle part. Les bruits du théâtre s’éloignent. La lumière aussi.'); api.time(15); api.check('pou_decors'); } },
      { id: 'mc_loges', label: 'Frapper à la loge de la Cavollaro', idea: true, ideaCond: function (api) { return f(api, 'fausseAnnoncee') && !f(api, 'fausseVue') && premiereJour(api); }, verbs: ['FRAPPER', 'ALLER', 'VISITER', 'PARLER'], nouns: ['CAVOLLARO', 'LOGE', 'PORTE'], repeatable: true,
        cond: function (api) { return premiereJour(api) && f(api, 'fausseAnnoncee') && mn(api) >= 13 * 60 && mn(api) < 19 * 60 + 45 && !chaos(api); },
        run: function (api) { P.logeFausse(api); } },
      { id: 'mc_cour', label: 'Aller dans la salle par la petite porte de fer', verbs: ['ALLER', 'OUVRIR'], nouns: ['SALLE', 'PORTE', 'LOGE'], repeatable: true,
        cond: function (api) { return premiereJour(api) && mn(api) >= 19 * 60 + 15 && !f(api, 'premiereFinie') && !chaos(api); },
        run: function (api) { api.say('Au bout d’un couloir de service, une petite porte de fer donne sur le couloir des loges du premier rang. Un pompier somnole à côté, sur un tabouret. Il vous regarde passer sans rien dire : ce soir, tout le monde court.'); api.time(3); api.go('mi_loge'); } },
      { id: 'mc_sortir', label: 'Ressortir par l’entrée des artistes', verbs: ['ALLER'], nouns: ['PORTE', 'SCALA'], bare: true, repeatable: true,
        cond: function (api) { return !f(api, 'fuite'); },
        run: function (api) { if (api.s.talk) api.endTalk(false); api.say('Vous redescendez vers l’entrée des artistes.'); api.time(3); api.go('mi_scala', true); } }
    ] };
  P.checks.pou_decors = { skill: 'POU', why: 'retrouver votre chemin parmi les décors',
    resolve: function (api, r) {
      if (r.success) { api.say('Au fond, derrière un temple d’Isis aux colonnes écaillées, vous tombez sur un vieux décor que personne n’a rangé : une salle de bal en trompe-l’œil, avec des danseurs peints grandeur nature. Ils n’ont pas de visage, seulement des ovales de toile nue. Vous rebroussez chemin, en comptant vos pas, et la lumière revient.'); api.time(10); return; }
      api.say('Vous tournez à gauche, puis à droite, puis vous ne savez plus. Les châssis se ressemblent tous, et derrière chacun il y a un autre châssis. Une fois, vous entendez chanter, très loin, une voix de femme. Une fois, vous voyez bouger quelque chose entre deux toiles, à hauteur d’homme, et c’est un décor, une silhouette peinte, un soldat égyptien au visage gratté jusqu’à la trame. Vous mettez une heure à retrouver un couloir, et vous ne savez plus si une heure, c’est long.');
      api.time(55); api.check('san_decors');
    } };
  P.checks.san_decors = { skill: 'SAN', label: 'Santé mentale', loss: ['0', '1d3'], why: 'ressortir du dédale',
    resolve: function (api, r) { api.say(r.success ? 'Un machiniste vous trouve, vous regarde comme un fou, et vous reconduit au plateau en riant. Vous riez aussi, un peu trop.' : 'Quand un machiniste vous trouve enfin, vous êtes assis{e} par terre, le dos contre un châssis, et vous lui demandez son nom deux fois, pour être sûr{e} qu’il en a un.'); } };
  P.rischontiLa = function (api) {
    var m = mn(api), j = jr(api);
    if (dansLaScala(api) === false && api.s.loc !== 'mi_coulisses') return false;
    if (j === 2 && m >= 19 * 60 && !chaos(api)) return false;
    return m >= 10 * 60 && m < 23 * 60 && j <= 2;
  };
  P.donnerPasse = function (api) {
    if (api.item(PASSE)) { api.npc('rischonti', '« Vous l’avez déjà, votre papier ! Allez, allez. »'); return; }
    if (amis(api) || api.flag('rischontiConvaincu')) {
      api.npc('rischonti', '« Les amis de la signora. » Il griffonne quelque chose sur un carton, le signe d’un paraphe, vous le tend. « Laissez-passer. Ne touchez à rien, ne parlez pas aux chanteurs pendant qu’ils chantent, et si quelque chose tombe des cintres, criez « attenti ! » et sautez. Marco vous laissera entrer, jusqu’à la première. Pas ce soir-là : ce soir-là, même Dieu fait la queue. »');
      api.take(PASSE); api.flag('passeObtenu', true); return;
    }
    api.npc('rischonti', '« Visiter ? Ce n’est pas un musée, ici, c’est une usine à pleurer. » Il vous regarde de la tête aux pieds. « Qui êtes-vous, d’abord ? Donnez-moi une raison, une seule, de vous laisser traîner dans mes jambes. »');
    api.flag('rischontiDoute', true);
  };

  // ================================================================ l'atelier des costumes
  P.locations.mi_atelier = { name: 'L’atelier des costumes', art: 'mi_atelier',
    enter: function (api, first) {
      if (first) { api.say('Une salle immense sous les toits, éclairée par une verrière et des ampoules nues : des machines à coudre en rang, des tables de coupe, des rouleaux de soie, des casques à plumes alignés sur des têtes de bois, des perruques, des robes de pharaonne sur des cintres. Au fond, contre le mur, sept mannequins d’osier et de toile, sans tête, alignés comme des fiancées qui attendent. Le septième porte une armure de cuivre doré.'); return; }
      api.say(api.fresh('atR', ['L’atelier, ses machines à coudre, ses perruques, ses sept mannequins au fond.', 'L’odeur de l’atelier : l’amidon, la poussière de soie, la colle chaude.']));
      if (premiereJour(api) && mn(api) >= 19 * 60 && mannequinOu(api) !== 'atelier') api.say('Au fond, contre le mur, six mannequins seulement. La place du septième est vide : on l’a descendu en coulisses pour le triomphe.');
    },
    things: [{ label: 'Bassi, le chef des costumes', ids: ['BASSI', 'QUELQUUN'] }, { label: 'les sept mannequins', ids: ['MANNEQUIN', 'ARMURE'] }, { label: 'les costumes', ids: ['COSTUMES'] }, { label: null, ids: ['SALLE', 'TABLE', 'LAMPE', 'FENETRE'] }],
    ambient: ['Une machine à coudre s’emballe, puis s’arrête net.', 'Une couturière chante à mi-voix, et s’interrompt quand vous passez.', 'Un courant d’air fait bouger les robes sur leurs cintres, toutes ensemble.'],
    actions: [
      lookAct('ma_look', ['Des centaines de costumes, des milliers d’épingles. Sur une table, la maquette d’un costume d’Aïda, à l’aquarelle, signée d’un peintre célèbre, et à côté, la même robe, en vrai, à moitié cousue. Les couturières travaillent en silence. Aucune ne s’assied près des mannequins du fond.', 'Les sept mannequins du fond. Six sont d’osier tressé sous une toile écrue, fins, cambrés, des tailles de guêpe. Le septième est plus large, plus droit, une poitrine d’homme sous la toile. Il porte l’armure de Radamès, cuirasse de cuivre doré, épaulières à têtes de faucon. Il n’a pas de tête. L’armure non plus.']),
      { id: 'ma_bassi', label: 'Parler au chef des costumes', ideaAnon: 'Parler au chef des costumes', idea: true, talkTo: 'bassi', verbs: ['PARLER', 'POLI', 'PERSUADER'], nouns: ['BASSI', 'QUELQUUN'],
        cond: function (api) { return P.bassiLa(api); },
        extra: ['MANNEQUIN', 'ARMURE', 'ACCIDENTS', 'COSTUMES', 'FACCIA'], run: function (api, p) { api.talk('bassi', p); } },
      { id: 'ma_mannequins', label: 'Examiner les mannequins', idea: true, ideaCond: function (api) { return !api.sait('MANNEQUINS') && mannequinOu(api) === 'atelier'; }, verbs: ['EXAMINER', 'FOUILLER'], nouns: ['MANNEQUIN', 'COSTUMES'], repeatable: true,
        cond: function (api) { return mannequinOu(api) === 'atelier' || mannequinOu(api) === 'coulisses'; },
        run: function (api) {
          if (!api.sait('MANNEQUINS')) { api.say('Sur le socle de chacun, une petite plaque de laiton gravée : « Maison Mirail · Paris ». Six sont légers, vous en soulevez un d’une main. Le septième ne bouge pas quand vous le poussez. Une couturière vous regarde faire, blême, et se signe.'); api.flag('mannequinsSus', true); api.clue('MANNEQUINS'); return; }
          P.septieme(api);
        } },
      { id: 'ma_septieme', label: 'Examiner le septième mannequin', idea: true, ideaCond: function (api) { return api.sait('MANNEQUINS') && !api.has('LOURD') && mannequinOu(api) === 'atelier'; }, verbs: ['EXAMINER', 'FOUILLER', 'SENTIR'], nouns: ['MANNEQUIN', 'ARMURE', 'TORSEM'], repeatable: true,
        cond: function (api) { return api.sait('MANNEQUINS') && mannequinOu(api) === 'atelier'; },
        run: function (api) { P.septieme(api); } },
      { id: 'ma_retour', label: 'Redescendre en coulisses', verbs: ['ALLER', 'DESCENDRE'], nouns: ['COULISSES', 'PORTE'], bare: true, repeatable: true,
        run: function (api) { if (api.s.talk) api.endTalk(false); api.time(3); api.go('mi_coulisses', true); } },
      { id: 'ma_sortir', label: 'Ressortir par l’entrée des artistes', verbs: ['ALLER'], nouns: ['SCALA'], repeatable: true,
        run: function (api) { if (api.s.talk) api.endTalk(false); api.say('Deux escaliers de fer, un couloir, l’entrée des artistes.'); api.time(5); api.go('mi_scala', true); } },
      { id: 'ma_soulever', label: 'Essayer de soulever le septième', verbs: ['SOULEVER', 'PRENDRE', 'POUSSER'], nouns: ['MANNEQUIN'], repeatable: true,
        cond: function (api) { return api.sait('MANNEQUINS') && mannequinOu(api) === 'atelier'; },
        run: function (api) { if (P.bassiLa(api)) { api.npc('bassi', '« Posez ça. » Il ne crie pas. « Le commendatore ne veut pas qu’on y touche, et moi non plus. Il est enchaîné au mur, de toute façon, depuis que quelqu’un a essayé de l’emporter, la semaine dernière. » Vous voyez la chaîne, sous l’armure, et le cadenas.'); api.flag('curieux', true); return; } api.say('Une chaîne, sous l’armure, le relie à un anneau scellé dans le mur, fermée d’un gros cadenas neuf. Vous tirez quand même : le mannequin ne bouge pas d’un pouce. Il pèse le poids d’un homme, et on dirait qu’il le fait exprès.'); api.flag('curieux', true); } }
    ] };
  P.bassiLa = function (api) { var m = mn(api), j = jr(api); if (j > 2) return false; if (j === 2 && m >= 19 * 60) return api.s.loc === 'mi_coulisses' && !f(api, 'torsePris'); return m >= 9 * 60 && m < 19 * 60; };
  P.septieme = function (api) {
    api.flag('curieux', true);
    if (api.has('LOURD')) { api.say('Le septième mannequin. Vous savez ce qu’il y a sous la toile. Vous n’avez pas envie de le toucher une seconde fois.'); return; }
    api.say('De près, la toile du septième est plus fine que celle des autres, plus serrée, d’un écru presque rose. Elle a été cousue directement sur ce qu’elle recouvre, à points minuscules, sans une seule couture visible sur le devant. Sous l’armure, à l’endroit du cœur, la toile est tendue sur une forme dure, bombée, parfaite.');
    api.chips([{ label: 'Poser la main sur la toile', action: 'ma_toucher' }, { label: 'Ne pas y toucher', action: 'ma_renoncer' }]);
  };
  P.locations.mi_atelier.actions.push(
    { id: 'ma_toucher', label: 'Poser la main sur le septième mannequin', verbs: ['TOUCHER', 'EXAMINER', 'FOUILLER'], nouns: ['MANNEQUIN', 'TORSEM'], repeatable: true,
      cond: function (api) { return api.sait('MANNEQUINS') && !api.has('LOURD') && mannequinOu(api) === 'atelier'; },
      run: function (api) {
        api.flag('toucheTorse', day(api.s.min)); api.clue('LOURD');
        api.say('Vous glissez la main sous l’épaulière de cuivre et vous la posez à plat sur la toile. Dessous, c’est dur, lisse, froid comme une pierre de rivière. Puis ce n’est plus froid : la chose prend la chaleur de votre main, toute, d’un coup, et ne la rend pas. Vous avez l’impression, une seconde, que la toile se soulève sous votre paume. Une respiration. Une seule.');
        api.check('san_toucher');
      } },
    { id: 'ma_renoncer', label: 'Ne pas toucher au mannequin', verbs: ['ATTENDRE'], nouns: ['MANNEQUIN'], repeatable: true,
      cond: function (api) { return api.sait('MANNEQUINS') && !api.has('LOURD') && mannequinOu(api) === 'atelier'; },
      run: function (api) { api.say('Vous gardez les mains dans vos poches. Derrière vous, Bassi, ou une couturière, respire de nouveau.'); } }
  );
  P.checks.san_toucher = { skill: 'SAN', label: 'Santé mentale', loss: ['1', '1d4'], why: 'retirer votre main',
    resolve: function (api, r) { api.say(r.success ? 'Vous retirez votre main. Vos doigts sont blancs, gourds, comme si vous les aviez plongés dans la neige. Ils mettent longtemps à se réchauffer.' : 'Vous ne retirez pas votre main. Vous ne pouvez pas. Il faut que Bassi vous prenne par le poignet et tire, et vous entendez un petit bruit de succion quand votre paume se décolle de la toile.'); api.mythos(1); } };

  // ---------------------------------------------------------------- le plateau
  P.locations.mi_plateau = { name: 'Le plateau de la Scala', art: 'mi_plateau',
    enter: function (api, first) {
      if (first) api.say('Le plateau : une pente de planches grises, immense, qui descend vers une salle noire où l’on devine, en hauteur, six rangs de loges dorées et un lustre éteint gros comme un fiacre. Sur la scène, un temple égyptien à moitié monté, des machinistes, et seule au milieu, sous une lampe de service, une jeune femme en robe de répétition, une partition à la main.');
      else api.say(api.fresh('plR', ['Le plateau, sa pente, la salle noire en face.', 'Les planches craquent sous vos pas. Face à vous, deux mille fauteuils vides vous regardent.']));
    },
    things: [{ label: 'Ornella, la doublure', ids: ['ORNELLA', 'QUELQUUN'] }, { label: 'la salle, en face', ids: ['SALLE', 'LOGE'] }, { label: null, ids: ['SCENE', 'DECOR', 'LAMPE', 'COULISSES'] }],
    ambient: ['Quelqu’un, dans la salle noire, tousse. Il n’y a personne dans la salle noire.', 'Un projecteur s’allume, vous éblouit, s’éteint.', 'Le lustre de la salle oscille, très doucement, dans un courant d’air.'],
    actions: [
      lookAct('mp_look', ['La salle, vue d’ici : un fer à cheval de loges rouges et or, six étages, des centaines de petites boîtes obscures. Au deuxième rang, à droite, la quatorzième loge a ses rideaux tirés. Les autres sont ouverts.', 'Sous vos pieds, les trappes du plateau, leurs rainures, leurs verrous. Par l’une d’elles, entrouverte, monte l’odeur froide des dessous.']),
      { id: 'mp_ornella', label: 'Parler à la doublure', idea: true, talkTo: 'ornella', verbs: ['PARLER', 'POLI', 'PERSUADER'], nouns: ['ORNELLA', 'QUELQUUN'],
        cond: function (api) { return P.ornellaLa(api); },
        extra: ['PREMIERE', 'CAVOLLARO', 'ARIA', 'LOGE', 'ACCIDENTS', 'CAMELEON'], run: function (api, p) { api.talk('ornella', p); } },
      { id: 'mp_loge', label: 'Regarder la loge quatorze', verbs: ['EXAMINER', 'ECOUTER'], nouns: ['LOGE', 'SALLE'],
        run: function (api) { api.say(api.sait('FACCIA') ? 'La loge du commendatore. Rideaux tirés. Une fente de noir entre les deux pans de velours. Vous avez l’impression, très nette, que la fente vous regarde.' : 'Une loge au deuxième rang, rideaux tirés. Une fente de noir entre les deux pans de velours. Vous avez l’impression que quelqu’un vous regarde depuis ce noir. Il n’y a personne, sans doute.'); } },
      { id: 'mp_retour', label: 'Retourner en coulisses', verbs: ['ALLER', 'DESCENDRE'], nouns: ['COULISSES'], bare: true, repeatable: true,
        run: function (api) { api.go('mi_coulisses', true); } }
    ] };
  P.ornellaLa = function (api) { var m = mn(api), j = jr(api); return j <= 1 && m >= 14 * 60 && m < 22 * 60 && api.s.loc === 'mi_plateau'; };

  // ---------------------------------------------------------------- les sacs de sable : les « accidents » de Benito
  P.accident = function (api) {
    if (f(api, 'sacTombe') || !auj(api, 'benitoIci') || auj(api, 'benitoPart') || !f(api, 'curieux')) return false;
    if (!/^mi_(coulisses|atelier|plateau)$/.test(api.s.loc) || api.s.talk) return false;
    api.flag('sacTombe', true); api.flag('benitoVu', true);
    api.say('Un sifflement, au-dessus de vous, très bref, comme un oiseau qui plonge. Quelqu’un crie « Attenti ! ».');
    api.check('esq_sac');
    return true;
  };
  P.checks.esq_sac = { skill: 'Esquive', why: 'éviter ce qui tombe',
    resolve: function (api, r) {
      if (r.success) api.say('Vous vous jetez de côté. Un sac de sable de cinquante kilos s’écrase à l’endroit exact où vous vous teniez, et crève, et le sable fait une petite dune sur les planches. Tout le monde s’est arrêté. Très haut, dans les cintres, une silhouette massive s’éloigne sur une passerelle, sans courir.');
      else { api.say('Quelque chose vous frappe à l’épaule, vous fait tourner sur vous-même et vous jette à terre. Un sac de sable, crevé à côté de vous. Une demi-seconde plus tôt, il vous prenait la tête. Très haut, dans les cintres, une silhouette massive s’éloigne sur une passerelle, sans courir.'); api.hp(-(1 + Math.floor(api.rand() * 3))); }
      api.say('Un machiniste ramasse le bout de la corde et vous le montre, sans un mot : coupée net, au couteau.');
    } };

  // ================================================================ la loge de la fausse Caterina (le jour de la première)
  P.npcs.fausse = H.npc({ id: 'fausse', name: 'La Cavollaro', short: 'La Cavollaro', patience: 4, cooldown: 60, selfKeys: ['CAVOLLARO'],
    greet: function (api, first) { api.npc('fausse', first ? 'Elle est assise devant son miroir, déjà en Aïda, la peau brunie de fard, une perruque noire tressée d’or. Caterina. Son visage, sa bouche, ses yeux. Elle vous regarde dans la glace, sans se retourner. « Qui vous a laissé entrer ? »' : '« Encore ? »'); },
    bye: '« Fermez la porte en sortant. »',
    deflect: ['Elle se regarde dans la glace.', '« Je ne comprends pas ce que vous voulez. »', 'Elle ne répond pas.'],
    repeat: [['« Je vous ai répondu. »'], ['Elle ne vous regarde plus.'], ['« Sortez. »']],
    topics: [
      T('train', ['TRAIN', 'VOYAGE', 'TOIMEME', 'PARIS'], function (api) { api.npc('fausse', '« Le train ? » Un temps, trop long. « Je prends beaucoup de trains. Je rencontre beaucoup de gens. Je ne me souviens pas de vous. » Elle sourit, de la bouche seulement. « Vous ne devez pas être très mémorable. »'); api.flag('fausseDoute', true); }, { chip: 'Le train de Paris' }),
      T('ou', ['CAVOLLARO', 'NUIT'], ['« Où j’étais ? Je me reposais. Les nerfs. Tout le monde a des nerfs. » Elle ajuste un bracelet d’or sur son poignet ganté. « Ce soir, je chanterai comme jamais. Vous verrez. »'], { chip: 'Où étiez-vous ?' }),
      T('gants', ['MAINS', 'EXAMINER'], ['Elle croise les mains sur ses genoux, l’une sur l’autre, longs gants de soie noire jusqu’au coude. « Mes mains ne regardent que moi. »'], { chip: 'Vos gants' }),
      T('aria', ['ARIA', 'PREMIERE', 'CHANTER'], function (api) { api.npc('fausse', 'Elle ferme les yeux, et elle chante, juste une phrase, à mi-voix : « O patria mia… » C’est la voix de Caterina. Parfaite. Et pourtant vous avez froid, parce qu’il manque quelque chose que vous ne savez pas nommer. La voix est là ; ce qui la portait n’y est pas.'); }, { chip: 'Chantez-moi quelque chose' })
    ] });
  P.fiches.fausse = { groupe: 'occultiste', reg: 'soutenu', tics: [], dada: ['« Ce soir, Milan se souviendra. »'], moi: { nom: '« Caterina Cavollaro. Qui d’autre ? »', age: '« L’âge de ma voix. »', origine: '« Peu importe. »', famille: '« Personne. »', metier: '« Je chante. »', loisirs: '« Je chante. »' } };
  P.people.fausse = 'La Cavollaro, revenue le jour de la première';
  if (G.RPG.Humeur && G.RPG.Humeur.T) G.RPG.Humeur.T.fausse = { kind: 'froid', vite: 'calme', f: true };
  Object.assign(P.declarations, { 'fausse/train': 'libre', 'fausse/ou': 'libre', 'fausse/gants': 'libre', 'fausse/aria': 'libre' });
  P.logeFausse = function (api) {
    if (f(api, 'fausseChasse')) { api.say('Une habilleuse vous barre le passage. « La signora ne reçoit personne. Elle l’a dit très clairement. » Derrière la porte, une voix de femme fait des vocalises, parfaites.'); return; }
    api.flag('fausseVue', true); api.clue('FAUSSE');
    api.say('Le couloir des loges d’artistes, ses portes numérotées, ses étoiles de papier doré. Sur l’une d’elles, une carte : « Signora Cavollaro ». Des voix, derrière, puis le silence. Vous frappez. On dit « Avanti », d’une voix que vous connaissez.');
    if (f(api, 'caterinaTrouvee')) api.say('Vous savez où est Caterina, la vraie. Et pourtant, c’est sa voix.');
    api.say('Sur la coiffeuse, au milieu des fards, une boîte à chapeau ronde est posée, le couvercle entrouvert. Quelque chose de vert remue dedans.');
    api.talk('fausse');
  };
  P.locations.mi_coulisses.actions.push({ id: 'mc_fausse', label: 'Parler à la Cavollaro', talkTo: 'fausse', verbs: ['PARLER', 'POLI'], nouns: ['CAVOLLARO'],
    cond: function (api) { return f(api, 'fausseVue') && !f(api, 'fausseChasse') && premiereJour(api) && mn(api) < 19 * 60 + 45 && !chaos(api) && api.s.talk !== 'fausse'; },
    run: function (api, p) { api.talk('fausse', p); } });
  P.checks.psy_fausse = { skill: 'Psychologie', why: 'savoir ce qui cloche',
    resolve: function (api, r) { api.say(r.success ? 'Ce n’est pas elle. Le visage est le sien, la voix aussi. Mais Caterina parle avec les mains, toujours, et celle-ci les garde croisées comme un vieux notaire. Caterina regarde les gens. Celle-ci les évalue. Il y a quelqu’un d’autre derrière ces yeux, quelqu’un de très vieux et de très patient.' : 'Elle a changé. Les nerfs, la fatigue, la peur de ce soir. Vous ne savez pas ce qui vous gêne.'); if (r.success) api.flag('fausseDemasquee', true); } };
  P.checks.toc_gants = { skill: 'Trouver Objet Caché', why: 'regarder ses mains',
    resolve: function (api, r) {
      if (!r.success) { api.say('Des gants de soie noire, très longs, sans un pli. Rien de plus.'); return; }
      api.say('Entre le bord du gant et le bracelet d’or, au poignet, un centimètre de peau nue. Une peau de vieillard : sèche, tavelée de brun, plissée comme du papier. Elle s’en aperçoit, et tire sur le gant, très vite.');
      api.flag('fausseDemasquee', true); api.check('san_gants');
    } };
  P.checks.san_gants = { skill: 'SAN', label: 'Santé mentale', loss: ['0', '1d3'], why: 'regarder ce poignet', resolve: function (api, r) { api.say(r.success ? 'Vous détournez les yeux, comme d’une indiscrétion.' : 'Vous ne pouvez plus regarder que ce poignet, et le visage de Caterina, au-dessus, qui vous sourit dans la glace.'); } };

  // ================================================================ la filature de Greco
  P.grecoDehors = function (api, first) {
    var m = mn(api), soir = m >= 19 * 60 + 30 || m < 8 * 60, j = jr(api);
    if (first) api.say('La filature de Greco : une longue bâtisse de brique noircie, trois étages de fenêtres hautes et étroites, la moitié murées, une cheminée carrée éteinte. Sur le pignon, une enseigne peinte à demi effacée : « FILANDA FACCIA · SETE ». Autour, des mûriers taillés court, des champs nus, et le remblai du chemin de fer. Pas une maison à moins de cinq cents mètres.');
    else api.say(api.fresh('grecoR', ['La filature, sa cour boueuse, ses fenêtres murées.', 'Greco. Le vent, les mûriers, la brique noire.']));
    if (f(api, 'facciaMort')) { api.say('La porte est entrouverte. Dans la cour, la voiture noire n’est plus là, mais ses traces sont fraîches, et désordonnées, comme celles d’un chauffeur qui a démarré trop vite.'); return; }
    if (soir && !(j === 2 && m >= 18 * 60 && m < 24 * 60) && !f(api, 'benitoParti')) api.say('Dans la cour, la voiture noire. Au deuxième étage, une fenêtre éclairée. Une ombre passe derrière, énorme, et repasse.');
    else api.say('La cour est vide. Pas de voiture. Les fenêtres sont noires.');
  };
  // le chauffeur dort à la filature ; à minuit, il va chercher son maître pour la Galleria, et revient vers une heure et demie
  function benitoGreco(api) { var m = mn(api), j = jr(api); if (f(api, 'facciaMort') || f(api, 'benitoParti')) return false; if (j === 2 && m >= 18 * 60) return false; if (m >= 23 * 60 + 50 || m < 90) return false; return m >= 19 * 60 + 30 || m < 8 * 60; }
  P._benitoGreco = benitoGreco;
  P.locations.mi_greco.actions.push(
    { id: 'gr_entrer', label: 'Entrer dans la filature', idea: true, ideaCond: function (api) { return !f(api, 'grecoDedans') && !f(api, 'caterinaTrouvee'); }, verbs: ['ALLER', 'OUVRIR', 'VISITER'], nouns: ['ENTREPOT', 'PORTE'], bare: true, repeatable: true,
      run: function (api) { P.entrerGreco(api); } },
    { id: 'gr_forcer', label: 'Forcer la porte', verbs: ['OUVRIR', 'CASSER', 'FRAPPER'], nouns: ['PORTE', 'ENTREPOT'], repeatable: true,
      cond: function (api) { return f(api, 'grecoFerme') && !f(api, 'grecoOuvert'); },
      run: function (api) { if (benitoGreco(api)) { api.say('Avec le chauffeur à l’étage ? Il vous entendrait au premier coup.'); return; } api.check('for_greco'); } },
    { id: 'gr_crocheter', label: 'Crocheter la serrure', verbs: ['OUVRIR', 'UTILISER'], nouns: ['PORTE', 'ENTREPOT'], repeatable: true,
      cond: function (api) { return f(api, 'grecoFerme') && !f(api, 'grecoOuvert'); },
      run: function (api) { api.check('crochet_greco'); } },
    { id: 'gr_fenetre', label: 'Passer par une fenêtre du rez-de-chaussée', verbs: ['ALLER', 'OUVRIR', 'MONTER', 'CASSER'], nouns: ['FENETRE'], repeatable: true,
      cond: function (api) { return f(api, 'grecoFerme') && !f(api, 'grecoOuvert'); },
      run: function (api) { api.check('dex_greco'); } },
    { id: 'gr_guetter', label: 'Guetter la filature', verbs: ['ATTENDRE', 'GUETTER', 'CACHER'], nouns: ['ENTREPOT', 'BENITO', 'FENETRE'], repeatable: true,
      run: function (api) { P.guetterGreco(api); } },
    { id: 'gr_partir', label: 'Rentrer en ville', verbs: ['ALLER', 'FUIR'], nouns: ['MILAN', 'GALLERIA'], repeatable: true,
      run: function (api) { api.say(nuit(api) ? 'Vous marchez jusqu’à la gare de Greco, une heure dans le noir, entre les champs et les voies. Un train de banlieue, enfin, vous ramène vers les lumières.' : 'Un tramway de banlieue, plein d’ouvrières et de paniers, vous ramène vers le centre.'); api.time(45); api.go('mi_galleria', true); } }
  );
  P.entrerGreco = function (api) {
    if (f(api, 'grecoOuvert') || f(api, 'facciaMort')) { api.go('mi_filature'); return; }
    api.flag('grecoFerme', true);
    api.say(benitoGreco(api) ? 'La grande porte de la cour est fermée de l’intérieur. Au-dessus, la fenêtre éclairée. Il faudrait entrer sans bruit, ou attendre que la lumière s’éteigne.' : 'La grande porte est fermée, une serrure ancienne, solide, et un cadenas neuf. Les fenêtres du rez-de-chaussée sont murées, sauf une, au fond, dont les carreaux sont noirs de poussière.');
    api.chips([{ label: 'Crocheter la serrure', action: 'gr_crocheter' }, { label: 'Forcer la porte', action: 'gr_forcer' }, { label: 'Passer par la fenêtre du fond', action: 'gr_fenetre' }]);
  };
  function dedansGreco(api, txt) { api.flag('grecoOuvert', true); api.say(txt); api.time(5); if (benitoGreco(api)) api.flag('grecoNuit', true); api.go('mi_filature'); }
  P.checks.for_greco = { skill: 'FOR', why: 'enfoncer la porte', resolve: function (api, r) { if (r.success) dedansGreco(api, 'Au troisième coup d’épaule, le bois pourri autour de la serrure cède. Le cadenas reste accroché, absurde, à un morceau de porte qui ne ferme plus rien.'); else { api.say('La porte tremble, gronde, et ne cède pas. Votre épaule, si.'); api.hp(-1); } } };
  P.checks.crochet_greco = { skill: 'Crochetage', why: 'ouvrir la serrure', resolve: function (api, r) { if (r.success) dedansGreco(api, 'La serrure ancienne cède sans difficulté ; le cadenas neuf vous prend dix minutes et une épingle. Vous poussez la porte. Elle ne grince pas : on l’a huilée.'); else { api.say('Le cadenas ne veut rien savoir. Vos doigts s’engourdissent dans le froid.'); api.time(10); } } };
  P.checks.dex_greco = { skill: 'DEX', why: 'passer par la fenêtre sans vous couper', resolve: function (api, r) { if (r.success) dedansGreco(api, 'Le carreau cède sous votre coude enveloppé dans votre manteau, avec un bruit mat. Vous passez le bras, l’espagnolette tourne, et vous vous glissez à l’intérieur, dans une odeur de poussière et de cocons morts.'); else { api.say('Le carreau cède, et votre main avec. Une coupure, pas profonde, qui saigne beaucoup. Vous entrez quand même.'); api.hp(-1); dedansGreco(api, 'Vous vous glissez à l’intérieur, la main serrée dans votre mouchoir.'); } } };
  P.guetterGreco = function (api) {
    var m = mn(api);
    if (benitoGreco(api)) {
      if (m >= 19 * 60 + 30) { api.say('Vous attendez, accroupi{e} derrière un mûrier, les pieds dans la boue gelée. À dix heures, la fenêtre s’éteint. À minuit, la porte s’ouvre : le colosse sort, monte dans la voiture, et s’en va vers la ville. Il revient à une heure et demie, seul, et la fenêtre se rallume.'); api.s.min = Math.max(api.s.min, day(api.s.min) * D + 23 * 60 + 50); api.s.tick = 0; api.flag('grecoRythme', true); return; }
      api.say('Vous attendez, transi{e}. Vers huit heures du matin, la porte s’ouvre : le colosse sort, rasé, en casquette, et la voiture s’en va vers la ville. La filature reste seule.'); api.s.min = day(api.s.min) * D + 8 * 60 + 5; api.s.tick = 0; return;
    }
    api.say('Rien ne bouge. Le vent, un train au loin, un corbeau sur la cheminée. La filature a l’air abandonnée. Elle n’a pas l’air vide.'); api.time(30);
  };
  P.locations.mi_filature = { name: 'Dans la filature', art: 'mi_filature',
    enter: function (api, first) {
      if (first) api.say('Une salle immense, basse de plafond, où des rangées de bassines de cuivre et de dévidoirs rouillés s’alignent sous la poussière comme des bancs d’église. Une odeur douceâtre, tenace, celle des cocons ébouillantés, imprégnée dans la brique depuis un siècle. Au fond, un escalier de bois monte vers les étages. Une lampe à pétrole est posée sur la première marche. Elle est chaude.');
      else api.say(api.fresh('filR', ['La salle des bassines, sa poussière, son odeur de cocons morts.', 'Les dévidoirs rouillés, alignés dans le noir.']));
      if (f(api, 'facciaMort') && !f(api, 'corpsFaccia')) P.corpsFaccia(api);
    },
    things: [{ label: 'l’escalier', ids: ['ESCALIER'] }, { label: 'les bassines et les dévidoirs', ids: ['ENTREPOT', 'SALLE'] }, { label: null, ids: ['LAMPE', 'PORTE', 'FENETRE', 'CAVOLLARO', 'MANNEQUIN', 'NOTE'] }],
    ambient: ['Quelque chose craque, à l’étage. La brique, le bois, le froid.', 'Un rat traverse la salle, s’arrête, vous regarde, repart.', 'Le vent siffle par un carreau cassé, une seule note, longue.'],
    actions: [
      lookAct('fi_look', ['Sous la poussière des bassines, des cocons secs, par milliers, gris, légers, vides. Les vers sont morts dedans il y a des années. Vous en écrasez sans le vouloir à chaque pas.', 'Contre un mur, des balles de soie grège, jaunies, ficelées, oubliées. Quelqu’un a dormi dessus, récemment : la forme d’un grand corps y est encore.']),
      { id: 'fi_monter', label: 'Monter à l’étage', idea: true, ideaCond: function (api) { return !f(api, 'patronsVus'); }, verbs: ['ALLER', 'MONTER', 'VISITER'], nouns: ['ESCALIER'], bare: true, repeatable: true,
        run: function (api) { P.etageGreco(api); } },
      { id: 'fi_lettre', label: 'Lire les papiers du bureau', verbs: ['LIREL', 'FOUILLER', 'EXAMINER', 'PRENDRE'], nouns: ['NOTE', 'TABLE', 'LIVRE'], repeatable: true,
        cond: function (api) { return !!f(api, 'patronsVus') && !api.item(LETTREF); },
        run: function (api) { P.lettreFreres(api); } },
      { id: 'fi_caterina', label: 'Ouvrir la porte du fond', idea: true, ideaCond: function (api) { return !!f(api, 'patronsVus') && !f(api, 'caterinaTrouvee') && caterinaOu(api) === 'greco'; }, verbs: ['OUVRIR', 'ALLER', 'FOUILLER'], nouns: ['PORTE', 'CAVOLLARO', 'CHAMBRE'], repeatable: true,
        cond: function (api) { return !!f(api, 'patronsVus') && !f(api, 'caterinaTrouvee'); },
        run: function (api) { P.trouverCaterina(api); } },
      { id: 'fi_mannequin', label: 'Emporter le mannequin', idea: true, ideaCond: function (api) { return mannequinOu(api) === 'greco' && f(api, 'facciaMort'); }, verbs: ['SOULEVER', 'PRENDRE', 'TIRER'], nouns: ['MANNEQUIN', 'ARMURE'], repeatable: true,
        cond: function (api) { return mannequinOu(api) === 'greco' && (f(api, 'facciaMort') || !benitoGreco(api)); },
        run: function (api) { api.check('for_mannequin_greco'); } },
      { id: 'fi_sortir', label: 'Ressortir dans la cour', verbs: ['ALLER', 'FUIR'], nouns: ['PORTE'], bare: true, repeatable: true,
        run: function (api) { if (api.s.talk) api.endTalk(false); P.sortirGreco(api); } }
    ] };
  P.etageGreco = function (api) {
    if (f(api, 'grecoNuit') && benitoGreco(api) && !f(api, 'benitoEvite')) { api.say('L’escalier de bois. À chaque marche, il geint. Au-dessus, une porte entrouverte, de la lumière, et une respiration lourde, régulière : un homme qui dort assis, ou qui fait semblant.'); api.check('disc_greco'); return; }
    if (f(api, 'patronsVus')) { api.say('L’étage, les cadres, les patrons de parchemin. Vous ne les regardez pas plus qu’il ne faut.'); return; }
    api.flag('patronsVus', true);
    api.say('L’étage était l’atelier des contremaîtres. Au milieu, un grand bureau de chêne, des registres, une lampe. Et tout autour, aux murs, sur des cadres de bois comme ceux où l’on tend la soie pour la sécher, des patrons de couturière : des formes humaines découpées à plat, un dos, un buste, une paire de bras, un visage. Ils sont en parchemin, d’un parchemin très fin, presque transparent, d’un beige rosé.');
    api.say('Vous vous approchez. Il y a des pores. Il y a, sur un dos, un grain de beauté. Il y a, sur un visage tendu comme une peau de tambour, deux petits trous ronds bordés de cils.');
    api.check('san_patrons'); api.mythos(1);
  };
  P.checks.disc_greco = { skill: 'Discrétion', why: 'passer devant la porte sans le réveiller',
    resolve: function (api, r) {
      if (r.success) { api.flag('benitoEvite', true); api.say('Vous passez devant la porte entrouverte en retenant votre souffle. Le colosse dort sur une chaise, la tête contre le mur, la bouche ouverte, un couteau de tranchée sur les genoux. Il ne bouge pas.'); P.etageGreco(api); return; }
      api.say('Une marche craque, plus fort que les autres. La respiration s’arrête. Une chaise racle. Une voix grave : « Chi è ? » Puis des pas, lourds, vers la porte.');
      api.chips([{ label: 'Fuir par l’escalier', action: 'gr_fuir' }, { label: 'Vous cacher derrière les balles de soie', action: 'gr_cacher' }]);
      api.flag('benitoAlerte', true);
    } };
  P.locations.mi_filature.actions.push(
    { id: 'gr_fuir', label: 'Fuir par l’escalier', verbs: ['FUIR', 'ALLER'], nouns: ['ESCALIER', 'PORTE'], repeatable: true, cond: function (api) { return !!f(api, 'benitoAlerte'); },
      run: function (api) { api.flag('benitoAlerte', false); api.say('Vous dévalez l’escalier, traversez la salle des bassines en renversant un dévidoir, et vous jaillissez dans la cour. Derrière vous, une porte claque, une lampe s’allume, une voix crie un nom qui n’est pas le vôtre. Vous courez jusqu’au remblai, jusqu’aux voies, jusqu’à ne plus entendre que votre souffle.'); api.flag('grecoAlerte', day(api.s.min)); api.time(30); api.go('mi_greco', true); } },
    { id: 'gr_cacher', label: 'Vous cacher derrière les balles de soie', verbs: ['CACHER', 'ATTENDRE'], nouns: ['SALLE'], repeatable: true, cond: function (api) { return !!f(api, 'benitoAlerte'); },
      run: function (api) { api.flag('benitoAlerte', false); api.check('chance_cacher'); } }
  );
  P.checks.chance_cacher = { skill: 'CHANCE', why: 'qu’il ne vous trouve pas',
    resolve: function (api, r) {
      if (r.success) { api.flag('benitoEvite', true); api.say('Les pas descendent, s’arrêtent au milieu de la salle. Une lampe balaie les bassines, passe sur les balles de soie, à un mètre de vous, revient, repart. Un juron. Les pas remontent. Au bout d’un quart d’heure, la respiration lourde reprend, là-haut.'); api.time(20); return; }
      api.say('La lampe s’arrête sur vous. Le colosse vous regarde, sans surprise, un couteau de tranchée dans la main. « Toi. » Il ne crie pas. Il avance.');
      api.check('esq_benito');
    } };
  P.checks.esq_benito = { skill: 'Esquive', why: 'lui échapper',
    resolve: function (api, r) {
      if (r.success) { api.say('Le couteau passe là où était votre ventre. Vous renversez une bassine de cuivre entre vous et lui, un vacarme de cloche, et vous fuyez par la fenêtre du fond, la tête la première, dans la boue de la cour. Il ne vous suit pas dehors. Il reste sur le seuil, à vous regarder partir.'); api.flag('grecoAlerte', day(api.s.min)); api.time(25); api.go('mi_greco', true); return; }
      api.say('Le couteau vous ouvre le bras, de l’épaule au coude. Vous criez, vous frappez au hasard, vous fuyez, et vous ne savez pas comment vous vous retrouvez dans la cour, puis sur le remblai, le bras serré contre vous, le sang chaud dans votre manche.'); api.hp(-(2 + Math.floor(api.rand() * 4))); api.flag('grecoAlerte', day(api.s.min)); api.time(30); api.go('mi_greco', true);
    } };
  P.checks.san_patrons = { skill: 'SAN', label: 'Santé mentale', loss: ['1', '1d6'], why: 'regarder les patrons',
    resolve: function (api, r) { api.say(r.success ? 'Vous vous forcez à respirer. Du parchemin, se répète une voix en vous. Du vélin. On en fait avec des veaux. Avec des veaux.' : 'Vous reculez jusqu’au mur, et le mur aussi est couvert de patrons, et l’un d’eux touche votre nuque, doux, sec, tiède. Vous vous entendez gémir. Il vous faut longtemps pour pouvoir lever les yeux de nouveau.'); } };
  P.lettreFreres = function (api) {
    api.flag('freresNom', true); api.flag('torseSu', true); api.take(LETTREF); api.clue('FRERES'); api.time(15);
    api.say('Sur le bureau, sous un presse-papiers de cristal où dort un scarabée, une liasse de lettres, en italien, d’écritures différentes. Vous en déchiffrez une, la plus récente, datée de Trieste.');
    api.doc('« Frère Arturo. Nous avons appris avec joie que tu tenais enfin le Torse sous ton regard, et qu’il entrerait en scène le soir que tu as choisi. Nous ne discuterons pas tes méthodes, quoique les plus anciens d’entre nous les trouvent théâtrales. Souviens-toi seulement que la pièce n’appartient pas à un seul d’entre nous, mais à la Peau tout entière. Après ta nuit de gloire, tu la remettras à nos frères de Venise, qui la porteront plus loin. Ne fais pas comme Fumagalli : ne l’ouvre pas. Que ta peau soit neuve. — I Fratelli della Pelle. »', 'Une lettre de Trieste');
    api.say('Les Frères de la Peau. Ils sont plusieurs. Ils sont à Venise, à Trieste. Et ils attendent ce que vous cherchez.');
  };
  P.trouverCaterina = function (api) {
    if (caterinaOu(api) !== 'greco') { api.say('Une petite chambre au fond de l’étage : un lit de fer défait, un fauteuil, une coiffeuse sans miroir, une robe de répétition jetée sur une chaise. Les draps sont froids. On l’a emmenée.'); return; }
    api.flag('caterinaTrouvee', true); api.flag('caterinaAvec', true); api.clue('CATVIEILLE');
    api.say('Une petite chambre, au fond de l’étage : un lit de fer, un fauteuil, une coiffeuse dont on a ôté le miroir. Sur le lit, assise, les mains sur les genoux, une vieille femme vous regarde entrer. Des cheveux blancs défaits, un visage creusé de rides profondes, une robe de répétition de soie rouge, trop jeune pour elle, tachée. Elle fredonne. Il ne sort de sa bouche qu’un souffle, sans voix, mais vous reconnaissez l’air : « O patria mia ».');
    api.say('Vous vous approchez. Les yeux, sous les paupières fripées, sont d’un noir brillant, très jeunes. Les dents sont blanches et parfaites. Les ongles sont faits, laqués de rouge. Une femme de trente ans dans un corps de quatre-vingts.');
    if (amis(api)) api.say('Et vous la reconnaissez, malgré tout. Le geste de la main vers sa gorge, que vous avez vu dans le salon du train de nuit, entre deux airs. Caterina.');
    else api.say('Sur la chaise, un sac du soir brodé de perles, une carte de visite qui en dépasse : « Caterina Cavollaro ».');
    api.check('san_caterina');
    api.arrive('caterina');
  };
  P.checks.san_caterina = { skill: 'SAN', label: 'Santé mentale', loss: ['1', '1d4'], why: 'la regarder en face',
    resolve: function (api, r) { api.say(r.success ? 'Vous vous agenouillez devant elle, et vous lui prenez les mains. Elles sont tièdes. Elle vous laisse faire.' : 'Vous restez sur le seuil. Vous ne pouvez pas faire un pas de plus. C’est elle qui se lève, péniblement, et qui vient vers vous, en souriant comme on sourit à un inconnu dans un rêve.'); } };
  P.sortirGreco = function (api) {
    if (f(api, 'caterinaAvec') && !f(api, 'caterinaSortie')) {
      api.flag('caterinaSortie', true);
      if (benitoGreco(api) && !f(api, 'benitoEvite')) {
        api.say('Vous descendez l’escalier en soutenant Caterina, marche par marche. Elle est légère comme un paquet de linge. À la dernière marche, elle trébuche, et sa main se raccroche à un dévidoir, qui grince, longuement.');
        api.check('disc_sortie'); return;
      }
      api.say('Vous la faites descendre, marche par marche, en la soutenant. Dans la cour, le froid la fait frissonner ; vous lui mettez votre manteau sur les épaules. Elle se laisse faire, docile, et fredonne toujours, sans voix.');
      api.say('Il faut une heure, un chemin de terre, un charretier compatissant et un tramway de banlieue où personne ne la regarde, pour la ramener jusqu’à la Galleria. À l’hôtel, Ottone pâlit en voyant la robe rouge, et ne dit rien. Il fait monter du bouillon et des couvertures.');
      api.time(60); api.go('mi_hotel', true); api.flag('caterinaHotel', false);
      return;
    }
    api.say('Vous ressortez dans la cour.'); api.go('mi_greco', true);
  };
  P.checks.disc_sortie = { skill: 'Discrétion', why: 'sortir avec elle sans réveiller le chauffeur',
    resolve: function (api, r) {
      if (r.success) { api.say('Là-haut, la respiration lourde marque un temps, puis reprend. Vous traversez la salle des bassines, la porte, la cour. Dehors, Caterina lève la tête vers les étoiles, et sourit.'); }
      else { api.say('Là-haut, une chaise racle. « Chi è ? » Vous ne répondez pas. Vous traînez Caterina à travers la cour, jusqu’au chemin, jusqu’aux mûriers. Derrière vous, la porte s’ouvre, une lampe balaie la cour, puis s’éteint. Le colosse ne vous a pas vus. Il saura, demain matin, que quelqu’un est venu.'); api.flag('benitoSait', true); }
      api.say('Il faut une heure, un chemin de terre, un charretier compatissant et un tramway de nuit presque vide pour la ramener jusqu’à la Galleria. À l’hôtel, le portier de nuit ouvre de grands yeux sur la robe rouge, et ne dit rien.');
      api.time(60); api.go('mi_hotel', true);
    } };
  P.checks.for_mannequin_greco = { skill: 'FOR', why: 'traîner le mannequin jusqu’à la route',
    resolve: function (api, r) {
      if (!r.success) { api.say('Le mannequin pèse le poids d’un homme, et un homme qui ne veut pas venir. Vous le traînez sur trois mètres, et il faut vous asseoir, le cœur battant. Encore un effort.'); api.time(15); return; }
      api.take(MANNEQUIN); api.flag('mannequinGreco', false); api.flag('torsePris', true);
      api.say('Vous le traînez à travers la salle des bassines, dans la cour, jusqu’au chemin. Une charrette de maraîcher passe, qui va en ville ; pour quelques lires, le maraîcher le charge entre ses choux sans poser de question. « Un mannequin, hein ? Il est lourd, votre mannequin. » À l’hôtel, deux grooms le montent dans votre chambre en ahanant.');
      api.time(70); api.go('mi_hotel', true);
    } };

  // ================================================================ Caterina, vieillie, puis rendue à elle-même
  P.greetCaterina = function (api, first) {
    if (f(api, 'caterinaRendue')) { api.npc('caterina', first ? '« Caro ! »' : api.fresh('caRG', ['« Caro. »', 'Caterina vous prend les deux mains.', '« Vous êtes là. »'])); return; }
    api.npc('caterina', api.fresh('caVG', ['Elle vous regarde, et sourit, comme on sourit à un inconnu gentil.', 'Elle lève la tête. Ses lèvres bougent, sans un son.', 'Elle fredonne, sans voix, et s’interrompt pour vous écouter.']));
  };
  P.caterinaNom = function (api) {
    if (f(api, 'caterinaRendue')) { api.npc('caterina', '« Caterina Cavollaro, soprano, de Naples, et de nulle part depuis. » Elle rit. « Et vivante. Grâce à vous. »'); return; }
    api.npc('caterina', 'Elle réfléchit longtemps, les yeux dans le vague. Sa voix n’est qu’un murmure râpeux, une voix de vieille femme. « Je ne sais pas. Il faisait si chaud sous la verrière. Il y avait une lampe, et quelqu’un qui m’a demandé de chanter. » Elle touche sa gorge. « Après, je ne sais plus. »');
  };
  P.caterinaChanson = function (api) {
    if (f(api, 'caterinaRendue')) { api.npc('caterina', 'Elle chante, à mi-voix, juste quelques mesures, pour vous seul{e}. La voix est revenue, intacte, et peut-être plus belle encore, avec quelque chose de brisé dedans qui n’y était pas avant. « Elle est à moi. Je ne la prêterai plus. »'); return; }
    api.npc('caterina', 'Elle fredonne l’air, sans voix, un souffle. Puis elle s’arrête, et ses yeux s’emplissent de larmes. « Il chante avec. Je l’entends, la nuit. Il chante avec, et ça me fait mal ici. » Elle pose deux doigts sur sa gorge, à l’endroit où bat le pouls.');
    api.flag('caterinaChante', true); if (f(api, 'caterinaPeur')) api.flag('caterinaParle', true);
  };
  P.caterinaFaccia = function (api) {
    if (f(api, 'caterinaRendue')) { api.npc('caterina', 'Elle se tait longtemps. « Il m’envoyait des roses. Il m’a dit que j’avais la plus belle voix d’Italie, et qu’il voulait l’entendre une fois, seul, sous la coupole, à minuit. J’ai trouvé ça romantique. » Elle rit, d’un rire qui n’en est pas un. « J’ai trouvé ça romantique. »'); return; }
    api.npc('caterina', 'Elle se recroqueville. « Le vieux monsieur. Avec la petite bête. Il m’a embrassée là. » Ses doigts sur sa gorge. « Pas comme on embrasse. Comme on boit. » Elle vous agrippe la manche. « Il a pris. Il a pris et il garde. »');
    api.flag('caterinaPeur', true); if (f(api, 'caterinaChante')) api.flag('caterinaParle', true);
  };
  P.caterinaTrain = function (api) {
    if (f(api, 'caterinaRendue')) { api.npc('caterina', '« Le salon du Simplon ! Vous étiez les seuls à ne pas pleurer. Ce soir, je vous ai vus pleurer. Je suis vengée. »'); return; }
    api.npc('caterina', amis(api) ? 'Elle fronce les sourcils, comme quelqu’un qui cherche un mot. « Un train. Il y avait un salon, des gens en habit, du champagne. Vous étiez là. Vous n’avez pas pleuré. » Un sourire, très bref, le sien. Puis il s’en va.' : 'Elle secoue la tête, lentement. « Un train ? Je ne sais pas. Peut-être. Il y a toujours des trains. »');
  };
  P.caterinaGorge = function (api) {
    if (f(api, 'caterinaRendue')) { api.npc('caterina', '« Quand je l’ai tenu à la gorge, sur la scène, elle est revenue. Elle est rentrée en moi comme de l’eau dans une bouteille. Et lui… » Elle frissonne. « Lui, il est devenu ce qu’il était. Un vieil homme. Très, très vieil. »'); return; }
    api.flag('caterinaGorgeDite', true);
    api.npc('caterina', 'Elle vous regarde, et pour la première fois, ses yeux noirs sont tout à fait présents. Sa voix de vieille femme se fait pressante. « La gorge. Là où il l’a prise. Il faut que je le touche là, pendant qu’il chante avec. Pendant qu’elle est dehors. » Elle vous serre le poignet, très fort. « Il va chanter. Je le sens. Sur la grande scène. Il faut que vous m’y emmeniez. »');
  };
  P.pnjIci = function (api, id) {
    if (id === 'caterina') return f(api, 'caterinaAvec') || (f(api, 'caterinaHotel') && api.s.loc === 'mi_hotel') || (f(api, 'caterinaRendue') && f(api, 'caterinaAdieu') !== true && api.s.loc === 'mi_hotel');
    if (id === 'benito') return (auj(api, 'benitoIci') && !auj(api, 'benitoPart') && api.s.loc === 'mi_scala' && mn(api) >= 18 * 60 + 30) || (api.s.loc === 'mi_loge' && P.benitoGarde(api));
    if (id === 'faccia') return api.s.loc === 'mi_toits' && !!(P.facciaSurLeToit && P.facciaSurLeToit(api));
    if (id === 'rischonti') return api.s.loc === 'mi_coulisses' && P.rischontiLa(api);
    if (id === 'bassi') return (api.s.loc === 'mi_atelier' || api.s.loc === 'mi_coulisses') && P.bassiLa(api);
    if (id === 'ornella') return P.ornellaLa(api);
    if (id === 'maria') return f(api, 'mariaVue') && (api.s.loc === 'mi_gare' || /^tr_/.test(api.s.loc));
    if (id === 'fausse') return api.s.talk === 'fausse';
    return false;
  };
  P.globalActions.push(
    { id: 'ca_parler', label: 'Parler à Caterina', idea: true, talkTo: 'caterina', verbs: ['PARLER', 'POLI', 'AIDER'], nouns: ['CAVOLLARO', 'QUELQUUN'],
      cond: function (api) { return P.pnjIci(api, 'caterina') && !f(api, 'caterinaMorte'); },
      extra: ['TOIMEME', 'ARIA', 'CHANTER', 'FACCIA', 'CAMELEON', 'TRAIN', 'VOIX', 'PREMIERE'], run: function (api, p) { api.talk('caterina', p); } },
    { id: 'ca_laisser', label: 'Laisser Caterina à l’hôtel', verbs: ['ATTENDRE', 'DEPOSER'], nouns: ['CAVOLLARO', 'CHAMBRE'], repeatable: true,
      cond: function (api) { return api.s.loc === 'mi_hotel' && f(api, 'caterinaAvec') && !f(api, 'caterinaRendue'); },
      run: function (api) { api.flag('caterinaAvec', false); api.flag('caterinaHotel', true); api.say('Vous l’installez dans votre chambre, sous trois couvertures, une tasse de bouillon entre les mains. Ottone promet de faire monter une femme de chambre toutes les heures. Caterina vous regarde partir sans rien dire, et recommence à fredonner, sans voix.'); } },
    { id: 'ca_emmener', label: 'Emmener Caterina avec vous', verbs: ['LIBERER', 'ACCOMPAGNER', 'PRENDRE'], nouns: ['CAVOLLARO'], repeatable: true,
      cond: function (api) { return api.s.loc === 'mi_hotel' && f(api, 'caterinaHotel') && !f(api, 'caterinaRendue'); },
      run: function (api) { api.flag('caterinaHotel', false); api.flag('caterinaAvec', true); api.say('Elle se lève dès que vous lui tendez la main, comme si elle n’attendait que ça. Ottone lui trouve un manteau de fourrure oublié par une cliente, et un chapeau à voilette qui cache ses cheveux blancs.'); } }
  );

  // ================================================================ la suite de Caterina, à l'hôtel
  P.suite = function (api) {
    if (!api.flag('suitePermise')) { api.say('La suite de la signora est au premier, au bout du couloir, fermée à clé. Il faudrait demander à Ottone.'); api.chips([{ label: 'Parler au concierge', action: 'mh_ottone' }]); return; }
    var premiere = !api.flag('suiteVue'); api.flag('suiteVue', true);
    if (!premiere) { api.say('La suite, ses roses fanées, ses malles ouvertes, son manteau sur la chaise. Vous y avez vu ce qu’il y avait à voir.'); return; }
    api.time(15);
    api.say('Trois pièces tendues de soie verte, qui sentent la poudre de riz et la rose pourrissante. Partout, des roses : dans des vases, dans des seaux à champagne, dans la baignoire, trois douzaines par jour depuis trois jours, rouge sombre, la tête basse. Les dix-sept malles sont ouvertes, à moitié vidées. Sur une chaise, son manteau de zibeline et un chapeau à aigrette : elle est sortie sans eux, en janvier.');
    api.say('Sur le piano, la partition d’Aïda, annotée de sa main, à l’encre violette. Au troisième acte, au-dessus de l’air du Nil, elle a écrit en grosses lettres : « Pour lui. Sous la coupole. Minuit. »');
    api.check('toc_suite');
  };
  P.checks.toc_suite = { skill: 'Trouver Objet Caché', why: 'trouver ce que la police n’a pas vu',
    resolve: function (api, r) {
      if (!r.success) { api.say('Des fards, des gants, des lettres d’admirateurs, des programmes. Rien que la police n’ait déjà remué.'); return; }
      api.say('Derrière la console, coincée entre le mur et le marbre, une petite carte de bristol, tombée d’un bouquet. Une écriture fine, penchée, très ancienne : « À la plus belle voix d’Italie, qui sera bientôt éternelle. A. F. »');
      api.say('Sur la console même, le programme de la première. En page deux, en lettres dorées : « Avec le généreux concours du commendatore Arturo Faccia. » A. F.');
      api.flag('facciaNom', true); api.clue('FACCIA');
    } };

  // ================================================================ sur les toits du Duomo : le vieil homme
  P.facciaSurLeToit = function (api) { var m = mn(api), j = jr(api); return j <= 1 && m >= 16 * 60 + 20 && m < 17 * 60 + 25 && !f(api, 'facciaParti' + j); };
  P.monterToits = function (api) {
    var m = mn(api);
    if (m < 9 * 60 || m >= 17 * 60 + 30) { api.say('L’escalier des terrasses est fermé par une grille. « Neuf heures, cinq heures et demie », dit l’écriteau.'); return; }
    if (!api.pay(0.01)) { api.say('Une lire pour monter. Vous ne l’avez pas.'); return; }
    api.say('Deux cents marches de pierre, en spirale, dans l’épaisseur d’un pilier, puis une porte basse, et le vent.'); api.time(10); api.go('mi_toits');
  };
  P.toits = function (api, first) {
    var m = mn(api);
    if (first) api.say('Vous débouchez sur les toits du Duomo. Une forêt de marbre blanc, de flèches, de pinacles ajourés, de balustrades fines comme de la dentelle, et sur chaque pointe une statue. On marche entre elles comme dans un jardin de pierre. En bas, les toits de Milan à perte de vue, les cheminées des usines, et au nord, très loin, la ligne blanche des Alpes. Au sommet de tout, minuscule et dorée, la Madonnina.');
    else api.say(api.fresh('toitsR', ['Les toits du Duomo, leurs flèches, leurs saints, le vent.', 'La forêt de marbre, et la ville en bas.']));
    if (m >= 16 * 60 && m < 17 * 60 + 30) api.say('Le soleil descend vers l’ouest, rouge dans la brume, et toutes les statues prennent la couleur du cuivre.');
    if (P.facciaSurLeToit(api)) {
      api.flag('cameleonVu', true);
      api.say('Au bout de la terrasse, près d’un pinacle, un vieil homme est assis sur la balustrade, très droit, en pardessus noir, son chapeau sur les genoux. Il regarde le soleil se coucher. Sur son épaule, une petite bête verte, crénelée, tourne vers vous un œil, puis l’autre.');
      api.chips([{ label: 'Aborder le vieil homme', action: 'mt_faccia' }]);
    }
  };
  P.greetFaccia = function (api, first) {
    api.flag('facciaParle' + jr(api), true);
    if (first) {
      api.flag('facciaVu', true); api.flag('cameleonVu', true);
      api.npc('faccia', api.flag('voixEntendue') ? 'Il ne se retourne pas. « Ah. L’amateur de la Galleria. Je savais que vous monteriez. » Il vous montre la balustrade à côté de lui, comme on offre une chaise. « Asseyez-vous. Le soleil ne se couche qu’une fois par jour, à Milan, et pas tous les jours. »' : 'Il tourne la tête vers vous, sans hâte. Un visage maigre, rasé de près, des yeux pâles et très vifs, des dents trop blanches pour son âge. « Vous aussi, vous montez voir le soleil mourir ? » Il vous montre la balustrade à côté de lui. « Asseyez-vous. Tito ne mord pas. Pas les étrangers. »');
      return;
    }
    api.npc('faccia', api.fresh('faG2', ['« Signore. »', 'Le caméléon tourne un œil vers vous.', 'Le vieil homme incline la tête, sans quitter le soleil des yeux.']));
  };
  P.facciaBras = function (api) {
    api.flag('freresNom', true); api.clue('FRERES');
    api.npc('faccia', 'Il se penche vers vous, et il respire, longuement, par le nez, comme on respire un bouquet. « Vous la portez sur vous, ou dans vos bagages, ce qui revient au même. Une pièce. Je la sens depuis la Galleria. Elle a une odeur de cave et de roses. » Il sourit. « Poissy ? »');
    api.npc('faccia', '« Nous sommes quelques-uns, signore, à chercher ce que vous cherchez. Depuis plus longtemps que vous. Nous nous appelons entre nous les Frères. I Fratelli della Pelle : les Frères de la Peau. » Il remet son chapeau. « Vous en rencontrerez d’autres, à Venise, à Trieste, plus loin. Ils seront moins patients que moi. Moi, je suis vieux. J’ai appris à attendre. »');
    api.say('Le caméléon a viré au noir, d’un coup, du bout du museau au bout de la queue.');
  };
  P.locations.mi_toits.actions.push({ id: 'mt_psy', label: 'Observer le vieil homme', verbs: ['EXAMINER', 'PSY'], nouns: ['FACCIA', 'QUELQUUN'], repeatable: true,
    cond: function (api) { return P.facciaSurLeToit(api) && !auj(api, 'psyFaccia'); },
    run: function (api) { aujF(api, 'psyFaccia'); api.say('Vous le regardez parler. Ses mains, tavelées, sèches, ne bougent jamais. Sa gorge, si : sous la peau fripée du cou, quelque chose palpite, à contretemps de son pouls, comme un oiseau dans un sac.'); api.check('psy_faccia'); } });
  // quand on le quitte, ou au bout d'un moment, le chauffeur vient le chercher
  P.departFaccia = function (api) {
    var j = jr(api); if (f(api, 'facciaParti' + j)) return;
    api.flag('facciaParti' + j, true); api.flag('benitoVu', true); api.flag('benitoNom', true);
    if (api.s.talk) api.endTalk(false);
    api.say('Un pas lourd sur les dalles : un colosse en manteau de cuir, une casquette de chauffeur à la main, s’arrête à distance respectueuse. « Commendatore. La voiture. » Le vieil homme se lève, s’appuie sur son bras énorme, et vous salue d’un mouvement de chapeau. « À jeudi, signore. Ne manquez pas le troisième acte. Andiamo, Benito. »');
    api.say('Ils s’en vont vers l’escalier. Le soleil a disparu. Les statues sont grises, d’un coup, et le vent se lève.');
  };

  // ================================================================ le réveil : l'éruption, les nouvelles
  P.auReveil = function (api) {
    var j = jr(api);
    P.rattraper(api);
    if (typeof f(api, 'toucheTorse') === 'number' && !f(api, 'damier') && day(api.s.min) > f(api, 'toucheTorse')) {
      api.flag('damier', true); api.clue('DAMIER');
      api.say('Au réveil, une démangeaison vous tire du sommeil. Vous ouvrez votre chemise devant le miroir du lavabo. Sur votre ventre, et en tournant la tête, sur votre dos : une éruption de petits carrés rouges, en relief, réguliers, alignés, comme un damier. Comme la trame d’une toile, vue de très près.');
      if (api.pc.profession === 'medecin' || api.pc.key === 'pemberton') api.say('Vous l’examinez en médecin. Ce n’est ni la rougeole, ni l’urticaire, ni aucune dermatose que vous ayez vue. Les carrés ont tous exactement la même taille. La peau n’a pas de raison de faire cela.');
      api.check('san_damier');
    }
    if (j === 2 && !f(api, 'fausseAnnoncee')) P.annonceRetour(api);
    if (j >= 3 && f(api, 'premiereFinie') && !f(api, 'nouvellesDepart')) P.journalDepart(api);
  };
  P.checks.san_damier = { skill: 'SAN', label: 'Santé mentale', loss: ['0', '1d2'], why: 'regarder votre peau', resolve: function (api, r) { api.say(r.success ? 'Ça gratte. Ça passera. Vous reboutonnez votre chemise.' : 'Vous grattez, et vous grattez encore, jusqu’à ce que les carrés saignent, comme pour vérifier que c’est bien votre peau qui est dessous.'); } };
  P.annonceRetour = function (api) {
    api.flag('fausseAnnoncee', true);
    if (f(api, 'caterinaRendue')) return;
    api.say('On frappe. Ottone, en personne, rouge d’émotion, un journal à la main. « Signore ! La signora ! Elle est revenue ! Elle est arrivée à la Scala ce matin à sept heures, en fiacre, elle a dit qu’elle avait eu une crise de nerfs, qu’elle s’était reposée chez des amis, et qu’elle chanterait ce soir ! » Il vous tend le Corriere : « LA CAVOLLARO RITROVATA ! STASERA CANTERÀ ».');
    if (f(api, 'caterinaTrouvee')) {
      api.say('Vous regardez Ottone. Puis vous regardez, derrière vous, la vieille femme aux cheveux blancs qui dort dans votre lit, ou qui fait semblant. Elle a ouvert les yeux. Elle a entendu.');
      if (caterinaOu(api) !== 'morte') api.npc('caterina', 'Elle se redresse sur un coude. Sa voix de vieille femme n’est qu’un souffle, mais vous l’entendez très bien. « Il a mis ma figure. Pour chanter avec. » Elle porte la main à son visage, à ses rides. « Ce soir. Il faut que vous m’emmeniez, ce soir. »');
      api.flag('caterinaParle', true); api.flag('caterinaGorgeDite', true);
    } else api.say('Vous pensez au vieil homme de la Galleria, à sa voix de femme, et vous ne partagez pas tout à fait la joie d’Ottone.');
  };
  P.journalPremiere = function (api) { api.say(f(api, 'premiereFinie') ? 'Le journal du soir n’a pas encore parlé de la première. Il en parlera demain.' : 'Le Corriere du jour : « LA CAVOLLARO RITROVATA ! » Une photographie d’archive, la diva souriante. Ce soir, la première d’Aïda, à vingt heures. Toute la ville y sera.'); if (!f(api, 'fausseAnnoncee')) P.annonceRetour(api); };
  P.journalDepart = function (api) {
    if (f(api, 'nouvellesDepart')) { api.say('Le Corriere du matin, que vous avez déjà lu. Vous le relisez quand même.'); return; }
    api.flag('nouvellesDepart', true); api.flag('facciaMort', true); api.clue('FIN_FACCIA'); apprendre(api, 'mi_greco');
    var t = 'Le Corriere du matin, à la une : ';
    if (f(api, 'caterinaRendue')) t += '« SCANDALE À LA SCALA ». Une femme âgée a envahi la scène au troisième acte et s’est jetée à la gorge de la Cavollaro ; dans la panique, on a cru voir la diva vieillir de cinquante ans sous les projecteurs, illusion d’optique due à l’éclairage, assure la direction. La Cavollaro, remise, a terminé l’air elle-même, devant une salle debout. ';
    else if (f(api, 'riteBrise')) t += '« SCANDALE À LA SCALA ». Au troisième acte, la Cavollaro s’est interrompue au milieu de l’air du Nil, a porté les mains à son visage, et s’est enfuie en hurlant ; certains spectateurs affirment avoir vu un vieillard sous sa perruque. La direction parle d’un malaise. ';
    else if (f(api, 'caterinaMorte')) t += '« TRIOMPHE DE LA CAVOLLARO ». Jamais on n’avait entendu pareil air du Nil ; la salle a rappelé la diva vingt-deux fois. En petits caractères, plus bas : une vieille dame inconnue, invitée du commendatore Faccia, a été retrouvée morte dans sa loge à la fin du spectacle. Le cœur. ';
    else t += '« LA PREMIÈRE D’AÏDA ». La critique est partagée. ';
    t += 'Et en page trois : le commendatore Arturo Faccia, mécène de la Scala, a été retrouvé mort à l’aube dans sa filature de Greco. Le médecin légiste parle d’une hémorragie. Il n’a trouvé de sang nulle part, ni dans le corps, ni autour. Deux petites plaies au cou. Son chauffeur a disparu.';
    api.say(t);
    if ((((api.pc && api.pc.passe) || {}).paris || {}).indices && api.pc.passe.paris.indices.indexOf('BRAS') >= 0 || api.item(BRAS)) api.say('Deux petites plaies au cou, pas de sang. Vous pensez à Poissy, à une cave, à quelqu’un qui vous suit depuis Paris et qui, pour une raison que vous préférez ne pas connaître, vous laisse faire.');
    if (f(api, 'caterinaHopital') && !f(api, 'caterinaRendue')) { api.flag('caterinaSauvee', true); api.say('Un entrefilet, plus bas : à l’hôpital Maggiore, une vieille dame recueillie la veille au soir à la Scala s’est réveillée ce matin sous les traits d’une femme de trente ans, et a demandé du champagne. Les médecins refusent de commenter.'); }
    else if (f(api, 'caterinaHotel') && !f(api, 'caterinaRendue') && !f(api, 'caterinaMorte')) { api.flag('caterinaSauvee', true); api.say('Dans votre chambre, Caterina s’est réveillée avant vous. Elle se tient devant le miroir du lavabo, et elle se regarde. Son visage est revenu. Ses cheveux sont noirs. Elle ouvre la bouche, et une note en sort, une seule, fragile, la sienne. Elle se met à pleurer.'); }
  };

  // ================================================================ la première
  P.entrerSalle = function (api) {
    if (api.s.talk) api.endTalk(false);
    api.flag('dansLaSalle', true);
    var avec = caterinaOu(api) === 'nous';
    api.say(api.item(BILLETS) ? 'Un huissier en culotte courte prend vos billets, s’incline, et vous conduit au premier rang de l’orchestre, au milieu des fourrures et des plastrons. ' + (avec ? 'Caterina, sous sa voilette, s’assied à côté de vous, et pose ses mains ridées sur ses genoux. Personne ne la regarde. ' : '') + 'Devant vous, la fosse, l’orchestre qui s’accorde, et le grand rideau rouge et or.' : 'Six étages d’escaliers, et c’est le poulailler : une galerie sous le plafond, bondée, surchauffée, où l’on se tient debout serrés comme au tramway. ' + (avec ? 'Caterina s’appuie à votre bras, essoufflée. ' : '') + 'En bas, très loin, le rideau rouge, la fosse, et la salle comme un écrin de bijoux ouvert.');
    api.time(5); api.go('mi_salle');
  };
  P.locations.mi_salle = { name: 'La salle de la Scala', art: 'mi_salle',
    enter: function (api, first) {
      if (first) api.say('La salle : un fer à cheval rouge et or, six rangs de loges jusqu’au plafond peint, et au centre le lustre, immense, une montagne de cristal qui baisse lentement sa lumière. Deux mille personnes se taisent ensemble. Au deuxième rang, à droite, la loge quatorze a ses rideaux ouverts, pour une fois. Dans l’ombre, une silhouette assise, immobile.');
      else api.say(api.fresh('salR', ['La salle, son or, son rouge, son silence de deux mille personnes.', 'Vous reprenez votre place dans le noir.']));
    },
    things: [{ label: 'la scène', ids: ['SCENE', 'PREMIERE', 'ARIA'] }, { label: 'la loge quatorze', ids: ['LOGE', 'FACCIA'] }, { label: null, ids: ['SALLE', 'QUELQUUN', 'CAVOLLARO'] }],
    ambient: ['Quelqu’un tousse, et cent personnes le foudroient du regard.', 'Un éventail bat, quelque part, comme une aile.', 'Au poulailler, quelqu’un fredonne avec l’orchestre, et se fait taire.'],
    actions: [
      lookAct('sa_look', function (api) { var a = acte(api); return a === 'a2' ? ['Le triomphe : des trompettes, des étendards, des esclaves, des danseuses, et sur un char doré tiré par quatre figurants en chevaux, une statue de Radamès en armure de cuivre, debout, sans tête sous son casque. Elle ne bouge pas. Elle ne respire pas. Elle est le seul figurant de la scène qu’on ne paie pas.'] : a === 'a3' ? ['Les bords du Nil, la nuit, un temple au clair de lune. Aïda attend Radamès. Aïda, c’est elle : la Cavollaro, revenue, parfaite. Le public retient son souffle.'] : ['Les loges, rang sur rang, les bijoux qui brillent dans le noir, les jumelles de nacre. Au deuxième rang, la loge quatorze : une silhouette immobile, un châle sur les épaules, et derrière elle, debout, une ombre énorme.']; }),
      { id: 'sa_attendre', label: 'Regarder la suite du spectacle', idea: true, verbs: ['ATTENDRE', 'EXAMINER', 'ECOUTER'], nouns: ['SCENE', 'PREMIERE', 'ARIA'], repeatable: true,
        cond: function (api) { return !chaos(api) && !f(api, 'premiereFinie'); },
        run: function (api) { P.avancerSpectacle(api); } },
      { id: 'sa_loges', label: 'Quitter votre place pour le couloir des loges', idea: true, ideaCond: function (api) { return caterinaOu(api) === 'loge' && !f(api, 'logeLibre'); }, verbs: ['ALLER', 'VISITER'], nouns: ['LOGE', 'FACCIA', 'PORTE'], repeatable: true,
        cond: function (api) { return !chaos(api) && !f(api, 'premiereFinie'); },
        run: function (api) { api.say('Vous vous levez, sous les chuchotements furieux de votre rang, et vous gagnez le couloir. Des escaliers de velours rouge, des portes numérotées, des ouvreuses en noir qui vous regardent passer.'); api.time(3); api.go('mi_loge'); } },
      { id: 'sa_coulisses', label: 'Gagner les coulisses', idea: true, ideaCond: function (api) { return caterinaOu(api) === 'nous' && f(api, 'caterinaGorgeDite') && !f(api, 'caterinaRendue'); }, verbs: ['ALLER'], nouns: ['COULISSES', 'SCENE'], repeatable: true,
        cond: function (api) { return !f(api, 'premiereFinie') && !f(api, 'fuite'); },
        run: function (api) { if (!api.item(PASSE) && !chaos(api)) { api.say('La petite porte de fer qui mène de la salle aux coulisses est gardée, ce soir, par un pompier qui ne dort pas. « Vous avez un laissez-passer ? »'); api.check('baratin_pompier'); return; } P.versCoulisses(api); } },
      { id: 'sa_rampe', label: 'Monter sur la scène par la fosse', verbs: ['MONTER', 'ALLER', 'SAUTER'], nouns: ['SCENE'], repeatable: true,
        cond: function (api) { return acte(api) === 'a3' && caterinaOu(api) === 'nous' && !f(api, 'caterinaRendue') && api.item(BILLETS); },
        run: function (api) { P.climax(api, 'fosse'); } }
    ] };
  P.checks.baratin_pompier = { skill: 'Baratin', why: 'passer la petite porte de fer',
    resolve: function (api, r) { if (r.success) { api.say('« Le régisseur m’attend, c’est pour le troisième acte, la signora a oublié son châle. » Le pompier hésite, regarde la vieille dame, ou votre air pressé, et s’écarte.'); P.versCoulisses(api); return; } api.say('« Pas de laissez-passer, pas de coulisses. » Il croise les bras. Il faudra trouver un autre chemin, ou une autre histoire.'); api.flag('pompierNon', true); } };
  P.versCoulisses = function (api) { api.say('Un couloir de service, une petite porte de fer, et vous voilà de l’autre côté, dans le vacarme feutré des coulisses en plein spectacle.'); api.time(3); api.go('mi_coulisses'); };
  // regarder le spectacle : on avance jusqu'au prochain moment qui compte
  var MOMENTS = [19 * 60 + 55, 20 * 60, 20 * 60 + 40, 20 * 60 + 55, TRIOMPHE, 21 * 60 + 45, 22 * 60 + 5, RITE, 22 * 60 + 45, 22 * 60 + 55, 23 * 60 + 40];
  P.avancerSpectacle = function (api) {
    var m = mn(api), cible = MOMENTS.filter(function (x) { return x > m; })[0];
    if (cible === undefined) { P.finSpectacle(api); return; }
    api.s.min = day(api.s.min) * D + cible; api.s.tick = 0;
  };
  // ---------------------------------------------------------------- la loge quatorze et son gardien
  P.benitoGarde = function (api) { return premiereJour(api) && mn(api) >= 19 * 60 && caterinaOu(api) === 'loge' && !f(api, 'logeLibre') && !f(api, 'premiereFinie') && !chaos(api); };
  P.locations.mi_loge = { name: 'Le couloir des loges', art: 'mi_loge',
    enter: function (api, first) {
      if (first) api.say('Le couloir du deuxième rang : un velours rouge usé par un siècle d’épaules, des portes de loges numérotées, des patères, des miroirs. Au bout, la porte quatorze.');
      if (P.benitoGarde(api)) api.say('Devant la porte quatorze, debout, les bras croisés, le colosse du commendatore, en smoking trop étroit. Il vous voit arriver. Il ne bouge pas.');
      else if (f(api, 'logeLibre') && caterinaOu(api) !== 'nous') api.say('La porte quatorze est entrouverte. Personne devant.');
    },
    things: [{ label: 'la porte quatorze', ids: ['LOGE', 'PORTE', 'FACCIA'] }, { label: null, ids: ['SALLE', 'QUELQUUN', 'BENITO'] }],
    ambient: ['À travers les portes, la musique arrive étouffée, comme à travers de l’eau.', 'Une ouvreuse passe avec un plateau de jumelles.', 'Un rire de femme, derrière une porte, vite étouffé.'],
    actions: [
      lookAct('lo_look', ['Les portes des loges, leurs plaques de cuivre, leurs judas de verre. Par celui de la treize, vous voyez des dos nus, des diamants, une main d’homme sur une épaule. Par celui de la quatorze, rien : on l’a masqué de l’intérieur.']),
      { id: 'lo_benito', label: 'Parler au chauffeur', talkTo: 'benito', idea: true, verbs: ['PARLER', 'APPROCHER', 'POLI', 'MENACER', 'PERSUADER'], nouns: ['BENITO', 'QUELQUUN'],
        cond: function (api) { return P.benitoGarde(api); },
        extra: ['FACCIA', 'CAVOLLARO', 'TOIMEME', 'GUERRE', 'LOGE'], run: function (api, p) { api.talk('benito', p); } },
      { id: 'lo_ruse', label: 'Lui dire que le commendatore le demande en coulisses', idea: true, verbs: ['PARLER', 'BARATIN', 'PERSUADER'], nouns: ['BENITO', 'FACCIA'], repeatable: true,
        cond: function (api) { return P.benitoGarde(api) && !f(api, 'ruseTentee'); },
        run: function (api) { api.flag('ruseTentee', true); api.check('baratin_benito'); } },
      { id: 'lo_triomphe', label: 'Attendre qu’il regarde le triomphe', verbs: ['ATTENDRE', 'GUETTER', 'CACHER'], nouns: ['BENITO', 'LOGE'], repeatable: true,
        cond: function (api) { return P.benitoGarde(api) && mn(api) < TRIOMPHE_FIN && !f(api, 'triompheTente'); },
        run: function (api) { api.flag('triompheTente', true); if (mn(api) < TRIOMPHE) { api.s.min = day(api.s.min) * D + TRIOMPHE + 5; api.s.tick = 0; } api.say('Les trompettes du triomphe éclatent, et la salle entière se lève à moitié pour voir entrer le char doré. Le colosse aussi : il entrouvre la porte de la loge, et il regarde, par-dessus l’épaule de la vieille dame, la statue en armure qui passe sur la scène. Il ne regarde plus le couloir.'); api.check('disc_loge'); } },
      { id: 'lo_ouvreuse', label: 'Faire porter un message au chauffeur par une ouvreuse', idea: true, verbs: ['DONNER', 'PARLER', 'PERSUADER'], nouns: ['BENITO', 'NOTE', 'QUELQUUN'], repeatable: true,
        cond: function (api) { return P.benitoGarde(api) && !f(api, 'ouvreuseTentee'); },
        run: function (api) { api.flag('ouvreuseTentee', true); if (!api.pay(Math.min(0.1, api.s.money))) { api.say('Une ouvreuse en noir passe. Vous n’avez rien à lui glisser dans la main.'); return; } api.say('Vous arrêtez une ouvreuse, une vieille femme en noir aux yeux vifs, vous lui glissez un billet et quelques mots à l’oreille : un message urgent pour le chauffeur du commendatore, de la part du commendatore, à l’entrée des artistes.'); api.check(api.skill('Crédit') > api.skill('Charme') ? 'credit_ouvreuse' : 'charme_ouvreuse'); } },
      { id: 'lo_forcer', label: 'Forcer le passage', verbs: ['FRAPPER', 'MENACER', 'POUSSER'], nouns: ['BENITO', 'PORTE'], repeatable: true,
        cond: function (api) { return P.benitoGarde(api); },
        run: function (api) { if (api.s.talk) api.endTalk(false); api.say('Vous foncez sur lui. C’est comme foncer sur une porte de cathédrale.'); api.check('cac_benito'); } },
      { id: 'lo_entrer', label: 'Entrer dans la loge quatorze', idea: true, verbs: ['ALLER', 'OUVRIR', 'LIBERER'], nouns: ['LOGE', 'PORTE', 'CAVOLLARO'], repeatable: true,
        cond: function (api) { return f(api, 'logeLibre') && caterinaOu(api) === 'loge' && !f(api, 'premiereFinie'); },
        run: function (api) { P.dansLaLoge(api); } },
      { id: 'lo_salle', label: 'Retourner à votre place', verbs: ['ALLER', 'ASSEOIR'], nouns: ['SALLE'], repeatable: true,
        cond: function (api) { return f(api, 'dansLaSalle') && !f(api, 'premiereFinie') && !chaos(api); },
        run: function (api) { if (api.s.talk) api.endTalk(false); api.time(3); api.go('mi_salle', true); } },
      { id: 'lo_coulisses', label: 'Gagner les coulisses par la petite porte de fer', verbs: ['ALLER'], nouns: ['COULISSES', 'PORTE'], repeatable: true,
        cond: function (api) { return !f(api, 'premiereFinie') && !f(api, 'fuite'); },
        run: function (api) { if (api.s.talk) api.endTalk(false); if (!api.item(PASSE) && !chaos(api) && !f(api, 'pompierOui')) { api.say('Au bout du couloir du premier rang, la petite porte de fer. Un pompier, devant, qui ne dort pas. « Vous avez un laissez-passer ? »'); api.check('baratin_pompier'); return; } P.versCoulisses(api); } }
    ] };
  P.checks.baratin_benito = { skill: 'Baratin', why: 'l’éloigner de la porte',
    resolve: function (api, r) {
      if (r.success) { api.flag('logeLibre', true); api.say('« Le commendatore vous demande en coulisses, tout de suite. Quelqu’un a touché au mannequin. » Le colosse vous dévisage, deux secondes de trop. Puis le mot « mannequin » fait son effet : il vous écarte d’un revers de main et dévale l’escalier, plus vite qu’on ne le croirait. La porte quatorze est sans gardien.'); if (api.s.talk) api.endTalk(false); return; }
      api.say('« Le commendatore ne demande jamais rien en coulisses. » Il décroise les bras, lentement. « Va-t’en. »');
    } };
  function ouvreuse(api, ok) {
    if (ok) { api.flag('logeLibre', true); api.say('L’ouvreuse trottine jusqu’au colosse, lui parle à l’oreille, tire sur sa manche. Il hésite, regarde la porte, regarde l’escalier. « De la part du commendatore, je vous dis. Tout de suite. » Il jure entre ses dents et descend l’escalier quatre à quatre. La porte quatorze est sans gardien.'); return; }
    api.say('L’ouvreuse va jusqu’au colosse, lui parle. Il l’écoute sans la regarder, puis secoue la tête. « Le commendatore est sur la scène, grand-mère. » Elle revient vers vous, vous rend votre billet à moitié, et s’en va, vexée.');
  }
  P.checks.credit_ouvreuse = { skill: 'Crédit', why: 'qu’elle vous croie, et lui aussi', resolve: function (api, r) { ouvreuse(api, r.success); } };
  P.checks.charme_ouvreuse = { skill: 'Charme', why: 'qu’elle vous croie, et lui aussi', resolve: function (api, r) { ouvreuse(api, r.success); } };
  P.checks.disc_loge = { skill: 'Discrétion', why: 'vous glisser dans la loge pendant qu’il regarde la scène',
    resolve: function (api, r) {
      if (r.success) { api.flag('logeLibre', true); api.say('Il a les yeux sur le char doré, et sur la statue en armure, comme un enfant devant une vitrine de Noël. Vous passez sous son bras, dans la loge, derrière le fauteuil. Il ne vous voit pas. Quand il se retourne, le triomphe fini, vous êtes déjà dans l’ombre du rideau.'); P.dansLaLoge(api); return; }
      api.say('Il se retourne au moment où vous approchez, comme s’il avait des yeux dans le dos. Il referme la porte de la loge, doucement, et s’y adosse. « Non. »');
    } };
  P.checks.cac_benito = { skill: 'Corps à corps', why: 'passer malgré lui',
    resolve: function (api, r) {
      if (r.level >= 4) { api.flag('logeLibre', true); api.flag('benitoAssomme', true); api.say('Votre genou, puis votre coude, puis le chambranle de la porte contre sa tempe : le colosse tombe sur les genoux, étonné, puis sur le côté. Il ne bouge plus. Des ouvreuses crient au bout du couloir ; dans la salle, l’orchestre couvre tout.'); return; }
      if (r.success) { api.say('Vous le faites reculer d’un pas, d’un seul. Il vous regarde, presque admiratif. Puis il vous prend par le col, vous soulève, et vous jette contre le mur d’en face. « Encore une fois, et je te casse. »'); api.hp(-1); return; }
      api.hp(-(1 + Math.floor(api.rand() * 3)));
      if (f(api, 'chasseDesLoges')) { api.say('Cette fois, il ne vous lâche pas. Deux pompiers en casque de cuivre arrivent en courant, et c’est à eux qu’il vous remet, comme on remet un paquet. On vous traîne dans l’escalier de service, on vous jette dans la neige de la rue, et la porte se referme. Pour la Scala, ce soir, vous n’existez plus.'); api.flag('expulseScala', true); api.go('mi_scala', true); return; }
      api.say('Il vous attrape le poignet au vol, le tord, et vous vous retrouvez à genoux sur le velours, le bras dans le dos, la joue contre le parquet. Il se penche. « Le commendatore a dit : pas de bruit ce soir. Alors pas de bruit. » Il vous relâche, et vous jette dans l’escalier. Une ouvreuse appelle les pompiers.'); api.flag('chasseDesLoges', true); api.go('mi_salle', true);
    } };
  P.dansLaLoge = function (api) {
    api.flag('caterinaTrouvee', true); api.flag('caterinaAvec', true); api.clue('CATVIEILLE');
    api.say('Dans la loge, une vieille femme est assise au bord du fauteuil, un châle de cachemire sur les épaules, les mains croisées sur ses genoux. Des cheveux blancs relevés en chignon sous une résille de perles. Elle regarde la scène, fixement, et ses lèvres bougent avec les paroles, sans un son. Quand vous lui touchez l’épaule, elle tourne vers vous des yeux noirs, brillants, beaucoup trop jeunes.');
    if (amis(api)) api.say('Caterina. Malgré les rides, malgré les cheveux blancs, vous la reconnaissez, au geste de sa main vers sa gorge.');
    api.npc('caterina', 'Elle vous prend la main, très fort, et sa voix de vieille femme n’est qu’un souffle. « Il va chanter avec. Là-bas. » Elle montre la scène. « Il faut que je le touche. La gorge. Là où il l’a prise. Emmenez-moi. »');
    api.flag('caterinaParle', true); api.flag('caterinaGorgeDite', true);
    if (!f(api, 'sanCaterinaVue')) { api.flag('sanCaterinaVue', true); api.check('san_caterina'); }
  };

  // ---------------------------------------------------------------- les coulisses pendant le spectacle : le mannequin, Caterina, la scène
  P.locations.mi_coulisses.actions.push(
    { id: 'sc_scene', label: 'Conduire Caterina vers la scène', idea: true, verbs: ['ACCOMPAGNER', 'ALLER', 'LIBERER', 'POUSSER'], nouns: ['CAVOLLARO', 'SCENE'], repeatable: true,
      cond: function (api) { return premiereJour(api) && acte(api) === 'a3' && caterinaOu(api) === 'nous' && !f(api, 'caterinaRendue') && !chaos(api); },
      run: function (api) { P.climax(api, 'coulisses'); } },
    { id: 'sc_mannequin', label: 'Emporter le mannequin', idea: true, ideaCond: function (api) { return mannequinOu(api) === 'coulisses' && (chaos(api) || f(api, 'bassiAllie')); }, verbs: ['SOULEVER', 'PRENDRE', 'TIRER'], nouns: ['MANNEQUIN', 'ARMURE'], repeatable: true,
      cond: function (api) { return premiereJour(api) && mannequinOu(api) === 'coulisses' && mn(api) >= 19 * 60; },
      run: function (api) { P.prendreMannequin(api); } },
    { id: 'sc_feu', label: 'Crier au feu dans les coulisses', ideaKind: 'risque', idea: 'Crier au feu, pour que tout le monde s’enfuie', verbs: ['CRIER', 'APPELER'], nouns: ['COULISSES', 'MANNEQUIN'], repeatable: true,
      ideaCond: function (api) { return premiereJour(api) && mannequinOu(api) === 'coulisses' && !f(api, 'bassiAllie') && !f(api, 'caterinaAvec'); },
      cond: function (api) { return premiereJour(api) && mn(api) >= 20 * 60 && mn(api) < RITE && !chaos(api) && !f(api, 'feuCrie') && mannequinOu(api) === 'coulisses'; },
      run: function (api) { api.flag('feuCrie', true); api.say('Vous prenez votre souffle, et vous criez, de toutes vos forces, le seul mot qui fasse peur dans un théâtre : « Al fuoco ! Au feu ! » Un machiniste reprend le cri. Puis un autre. Quelqu’un tire une sonnette d’alarme, et la sonnerie couvre l’orchestre.'); api.check('disc_feu'); } },
    { id: 'sc_char', label: 'Regarder le char du triomphe', verbs: ['EXAMINER'], nouns: ['MANNEQUIN', 'ARMURE', 'DECOR'],
      cond: function (api) { return premiereJour(api) && mannequinOu(api) === 'coulisses' && mn(api) >= 19 * 60; },
      run: function (api) { api.say('Le char doré attend côté jardin, sous une lampe bleue, ses roues calées. Dessus, debout, sanglé à un poteau, ' + (api.sait('MANNEQUINS') ? 'le septième mannequin' : 'un mannequin d’osier et de toile') + ' dans son armure de cuivre, le casque à plumes posé sur le col vide. Bassi tourne autour, une burette d’huile à la main, comme une mère autour d’un enfant malade. Il ne le quitte pas des yeux.'); } },
    { id: 'sc_attendre', label: 'Attendre en coulisses', verbs: ['ATTENDRE', 'GUETTER', 'CACHER'], nouns: ['COULISSES', 'SCENE'], repeatable: true,
      cond: function (api) { return premiereJour(api) && mn(api) >= 19 * 60 && !f(api, 'premiereFinie') && !chaos(api); },
      run: function (api) { api.say(api.fresh('attCou', ['Vous vous faites tout petit{e} dans l’ombre d’un châssis. Devant vous, la scène, la lumière, la musique ; derrière, la nuit des coulisses, ses choristes qui attendent, ses machinistes accrochés aux cordes.', 'Les coulisses respirent au rythme de la musique : des sonneries, des chuchotements, des courses sur la pointe des pieds.'])); P.avancerSpectacle(api); } }
  );
  P.checks.disc_feu = { skill: 'Discrétion', why: 'qu’on ne sache pas qui a crié',
    resolve: function (api, r) {
      api.flag('chaos', true); api.flag('feuChaos', true);
      api.say('En une minute, c’est la débandade : choristes, figurants, danseuses, tout le monde court vers les sorties de secours, et dans la salle, deux mille personnes se lèvent à la fois. Les pompiers cherchent les flammes. Bassi, la burette à la main, hésite, regarde le char, regarde la sortie, et s’enfuit avec les autres. Le mannequin est seul, debout sur son char, sous la lampe bleue.');
      if (!r.success) { api.say('Un pompier vous a vu{e} crier. Il vous désigne du doigt, en hurlant. Il faudra faire vite, et ne pas revenir.'); api.flag('feuReconnu', true); }
    } };
  P.prendreMannequin = function (api) {
    if (!chaos(api) && P.bassiLa(api) && !f(api, 'bassiAllie')) { api.npc('bassi', 'Bassi s’interpose, la burette à la main. « Pas ce soir. Pas ce soir, je vous en prie. Le commendatore… » Il regarde vers la loge quatorze, dans la salle, et ne finit pas. « Après, peut-être. Quand il sera loin. »'); api.flag('curieux', true); return; }
    if (mannequinOu(api) === 'scene') { api.say('Il est sur la scène, debout sur son char, sous mille regards. Pas maintenant.'); return; }
    if (f(api, 'bassiAllie') && !chaos(api)) api.say('Bassi vous regarde, longuement, puis il sort une pince de sa poche et coupe la sangle qui retient le mannequin au poteau du char. « Prenez-le. Qu’il sorte de cette maison. Fumagalli serait content. »');
    api.check('for_mannequin');
  };
  P.checks.for_mannequin = { skill: 'FOR', why: 'emporter le mannequin',
    resolve: function (api, r) {
      if (!r.success && !f(api, 'bassiAllie') && !(f(api, 'caterinaRendue') && chaos(api))) { api.say('Vous l’arrachez au char, il bascule contre vous, et vous manquez tomber sous son poids. L’armure de cuivre sonne contre les planches. Vous le redressez. Encore un effort.'); api.time(3); return; }
      if (!r.success) api.say(f(api, 'bassiAllie') ? 'Il est trop lourd pour vous seul{e}. Bassi l’empoigne par l’autre côté, en grognant, et à deux, vous le soulevez.' : 'Il est trop lourd pour vous seul{e}. Caterina l’empoigne par l’autre côté, avec une force qu’elle n’avait pas une heure plus tôt, et à deux, vous le soulevez.');
      api.take(MANNEQUIN); api.flag('torsePris', true); api.flag('fuite', true);
      api.say('Vous défaites les sangles, vous ôtez le casque et la cuirasse, qui tombent avec un bruit de casseroles, et vous chargez le mannequin sur votre épaule. Il est froid à travers la toile. Il pèse le poids d’un homme. Il faut sortir, maintenant, par les couloirs, avant que quelqu’un ne pense à vous arrêter.');
    } };
  // ---------------------------------------------------------------- la fuite par les coulisses
  P.locations.mi_coulisses.actions.push({ id: 'fu_sortir', label: 'Fuir par les coulisses avec le mannequin', idea: true, verbs: ['FUIR', 'ALLER', 'SOULEVER'], nouns: ['PORTE', 'COULISSES', 'MANNEQUIN'], repeatable: true,
    cond: function (api) { return !!f(api, 'fuite'); },
    run: function (api) { if (f(api, 'caterinaRendue') && caterinaOu(api) === 'nous') { P.sortieFuite(api, 'Caterina vous prend par la manche. « Par ici. Je connais cette maison mieux que ma propre loge. » Elle vous guide, sans hésiter, par un escalier de service, un couloir de décors, une porte de fer : la rue.'); return; } api.check('orient_fuite'); } });
  P.checks.orient_fuite = { skill: 'Orientation', why: 'retrouver la sortie dans le dédale',
    resolve: function (api, r) {
      if (r.success || f(api, 'fuiteEssai')) { P.sortieFuite(api, r.success ? 'À gauche, un escalier de fer, un couloir de toiles roulées, une porte qui donne sur la cour des décors, et la rue. L’air glacé vous frappe au visage.' : 'Vous tournez en rond, puis un machiniste, sans rien demander, vous montre une porte du menton. La rue, l’air glacé.'); return; }
      api.flag('fuiteEssai', true);
      api.say('Les couloirs se ressemblent tous. Vous prenez un escalier qui descend dans les dessous de la scène, parmi les machines, les treuils, les trappes. Le mannequin cogne contre les poutres. Au-dessus de vous, des pas, des cris, un nom qu’on appelle : le vôtre, peut-être. Il faut remonter.');
      api.time(10);
    } };
  P.sortieFuite = function (api, txt) {
    api.flag('fuite', false); api.say(txt);
    if (f(api, 'caterinaRendue')) api.flag('caterinaAvec', false);
    api.say('Il neige, à gros flocons, sur la rue des Filodrammatici. Un fiacre passe ; le cocher regarde votre fardeau, puis votre visage, puis le billet que vous lui tendez, et vous fait monter sans un mot. ' + (caterinaOu(api) === 'nous' ? 'Caterina monte à côté de vous, dans son costume de scène, les joues mouillées de neige. ' : '') + 'La Galleria. L’hôtel. Le portier de nuit qui ne pose pas de question.');
    api.time(15); api.go('mi_hotel', true);
    if (f(api, 'premiereFinie') !== true) api.flag('premiereFinie', true);
  };

  // ---------------------------------------------------------------- le rite, et sa défaite
  P.climax = function (api, d) {
    if (api.s.talk) api.endTalk(false);
    api.flag('chaos', true); api.flag('caterinaRendue', true); api.flag('caterinaSauvee', true); api.flag('facciaChute', true);
    var m = mn(api); if (m < RITE - 5) { api.s.min = day(api.s.min) * D + RITE - 5; api.s.tick = 0; }
    api.go(d === 'fosse' ? 'mi_salle' : 'mi_plateau', true);
    api.say('Sur la scène, au clair de lune peint, la Cavollaro attaque l’air du Nil. « O patria mia… » La voix monte, immense, parfaite, et deux mille personnes cessent de respirer.');
    api.say(d === 'fosse' ? 'Caterina se lève de son fauteuil. Elle enjambe la balustrade de la fosse, marche sur le pupitre d’un violoncelliste qui crie, et monte sur la scène par l’escalier des chefs de chœur, dans son châle, avec ses cheveux blancs, très droite. Personne ne l’arrête : personne ne comprend.' : 'Caterina lâche votre main. Elle sort de l’ombre des coulisses et entre dans la lumière, avec ses cheveux blancs, sa robe tachée, très droite. Un machiniste tend le bras pour la retenir, et ne la retient pas.');
    api.say('La diva la voit venir. Pour la première fois, la voix tremble. La vieille femme pose ses deux mains autour de la gorge de la diva, doucement, comme on prend un oiseau, et serre.');
    api.say('La note se brise. Quelque chose passe, d’une gorge à l’autre : vous le voyez, ou vous croyez le voir, un frisson dans l’air, comme la chaleur au-dessus d’une route d’été. La vieille femme se redresse, et ses cheveux noircissent, et ses rides s’effacent comme une buée sur une vitre. Sous la perruque d’Aïda, le visage de la diva glisse, se fripe, se creuse. Il reste un vieillard maigre, bouche ouverte, dans une robe de princesse éthiopienne, qui porte les mains à sa gorge et n’en fait sortir qu’un sifflement.');
    api.say('Caterina, jeune, vivante, se tourne vers la salle. Et elle chante. Elle reprend l’air du Nil là où il s’était brisé, de sa propre voix, et elle le chante jusqu’au bout, tandis que la salle hurle, se lève, s’enfuit, applaudit, tout à la fois.');
    api.check('san_visage');
    api.mythos(1);
    if (mannequinOu(api) === 'coulisses') api.chips([{ label: 'Emporter le mannequin dans la confusion', action: 'sc_mannequin' }]);
  };
  P.checks.san_visage = { skill: 'SAN', label: 'Santé mentale', loss: ['1', '1d6'], why: 'voir ce visage glisser',
    resolve: function (api, r) {
      api.say(r.success ? 'Vous tenez debout. Autour de vous, des gens s’évanouissent, d’autres rient, d’autres prient. Vous, vous regardez le vieillard en robe de princesse que deux pompiers traînent vers les coulisses, et que le colosse arrache à leurs mains pour l’emporter dans ses bras comme un enfant.' : 'Vous ne savez plus si vous criez ou si vous applaudissez. Le visage qui glisse, encore et encore, derrière vos paupières. Le colosse traverse la scène, arrache le vieillard aux pompiers, l’emporte dans ses bras comme un enfant, et vous le regardez faire sans pouvoir bouger.');
      api.say('Le rideau tombe, trop tôt, de travers. Quelqu’un crie qu’il faut évacuer. Dans les coulisses, c’est la débandade.');
      if (api.s.loc !== 'mi_coulisses') api.go('mi_coulisses', true);
    } };
  P.riteBriseRecit = function (api) {
    api.say('Sur la scène, la Cavollaro attaque l’air du Nil. À la troisième mesure, la voix se fêle, comme un verre. La diva porte la main à sa gorge, à son visage. Sa perruque glisse, et dessous, un instant, sous les projecteurs, deux mille personnes voient la tête d’un vieillard. Puis elle s’enfuit dans les coulisses, en hurlant d’une voix d’homme. La salle se lève, crie, rit, s’enfuit.');
    if (caterinaOu(api) === 'loge' || f(api, 'caterinaHopital')) api.say('Dans la loge quatorze, la vieille femme au châle s’est levée. Elle regarde la scène, les mains sur la gorge. Le colosse l’a abandonnée pour courir vers les coulisses. Des ouvreuses l’entourent, l’assoient, appellent un médecin.');
  };
  P.riteAccompli = function (api) {
    if (f(api, 'riteFait')) return;
    api.flag('riteFait', true);
    var ou = caterinaOu(api), present = dansLaScala(api);
    // le Torse n'est plus dans la maison : le rite n'a rien à quoi s'accrocher
    if (f(api, 'torsePris') || api.item(MANNEQUIN)) {
      api.flag('riteBrise', true); api.flag('chaos', true);
      if (ou === 'loge') { api.flag('caterinaHopital', true); api.flag('caterinaSauvee', true); }
      else if (ou === 'hotel' || ou === 'nous') api.flag('caterinaSauvee', true);
      if (present) P.riteBriseRecit(api);
      return;
    }
    if (ou === 'loge') {
      api.flag('caterinaMorte', true);
      if (present) {
        api.say('Sur la scène, la Cavollaro chante l’air du Nil, et jamais vous n’avez entendu une voix pareille. Elle monte, elle monte, elle ne redescend pas. Au dernier contre-ut, elle tient la note, longtemps, plus longtemps qu’un souffle humain, et le lustre tinte.');
        api.say('Au deuxième rang, dans la loge quatorze, la vieille femme au châle s’affaisse doucement contre l’accoudoir, comme quelqu’un qui s’endort à l’opéra. Personne ne la regarde. Toute la salle est debout, et hurle de bonheur.');
        api.check('san_mort');
      }
    } else if (ou === 'hotel' || ou === 'nous') {
      api.flag('riteBrise', true); api.flag('chaos', true); api.flag('caterinaSauvee', true);
      if (present) api.say('Sur la scène, la Cavollaro attaque l’air du Nil. À la troisième mesure, la voix se fêle, comme un verre. La diva porte la main à sa gorge, à son visage. Sa perruque glisse, et dessous, un instant, sous les projecteurs, deux mille personnes voient la tête d’un vieillard. Puis elle s’enfuit dans les coulisses, en hurlant d’une voix d’homme. La salle se lève, crie, rit, s’enfuit.');
    }
    if (!present) api.flag('premiereRatee', true);
  };
  P.checks.san_mort = { skill: 'SAN', label: 'Santé mentale', loss: ['1', '1d6'], why: 'voir mourir Caterina sous les applaudissements', resolve: function (api, r) { api.say(r.success ? 'Vous serrez les poings jusqu’à vous faire mal. Vous n’étiez pas là où il fallait. Vous le saurez toute votre vie.' : 'Vous applaudissez. Vous ne savez pas pourquoi vous applaudissez. Vos mains le font toutes seules, avec deux mille autres, et vous pleurez.'); } };
  P.finSpectacle = function (api) {
    if (f(api, 'premiereFinie')) return;
    api.flag('premiereFinie', true);
    if (f(api, 'caterinaRendue')) { api.flag('caterinaAvec', false); api.flag('caterinaHotel', false); }
    if (mannequinOu(api) === 'coulisses' || mannequinOu(api) === 'atelier') api.flag('mannequinGreco', true);
    if (!dansLaScala(api)) return;
    if (chaos(api)) { api.say('La Scala se vide dans la confusion, sous la neige. Des pompiers, des carabiniers, des journalistes qui courent. Personne ne fait attention à vous.'); }
    else { api.say('Le rideau tombe sur le tombeau de Radamès et d’Aïda. Vingt-deux rappels. Des fleurs sur la scène, par brassées. La Cavollaro salue, droite, gantée de noir, et sourit.'); api.say('À la sortie des artistes, dans la neige, vous voyez le colosse charger ' + (api.sait('MANNEQUINS') ? 'le septième mannequin' : 'la statue du triomphe, le mannequin en armure,') + ' dans la voiture noire, couché sur la banquette arrière comme un homme ivre. La voiture s’en va vers le nord.'); }
    api.time(10); api.go('mi_scala', true);
  };

  // ---------------------------------------------------------------- Bassi, allié
  P.checks.persuasion_bassi = { skill: 'Persuasion', why: 'convaincre Bassi de vous laisser emporter le mannequin',
    resolve: function (api, r) { if (r.success) { api.flag('bassiAllie', true); api.npc('bassi', 'Il ôte ses lunettes, les essuie longuement. « Fumagalli disait la même chose, à la fin. Qu’il fallait le sortir de la maison, le jeter dans le lac, le brûler. Personne ne l’a cru. » Il remet ses lunettes. « Le soir de la première, quand il redescendra du char. Je regarderai ailleurs. Et je vous aiderai à le porter. »'); return; } api.npc('bassi', '« Vous êtes fou, ou vous êtes du commendatore. Dans les deux cas, ne touchez pas à mes mannequins. »'); } };

  // ================================================================ l'horloge de la Scala, de Greco et de la première
  // la première se joue même quand on n'y est pas : au réveil, ou ailleurs en ville, on rattrape ce qui s'est passé
  P.rattraper = function (api) {
    var m = mn(api), j = jr(api);
    if ((j >= 3 || (j === 2 && m >= RITE)) && !f(api, 'riteFait') && !f(api, 'caterinaRendue') && !dansLaScala(api)) P.riteAccompli(api);
    if ((j >= 3 || (j === 2 && m >= 23 * 60 + 40)) && !f(api, 'premiereFinie') && !dansLaScala(api)) P.finSpectacle(api);
    if (j >= 3 && f(api, 'premiereFinie') && !f(api, 'facciaMort')) { api.flag('facciaMort', true); if (f(api, 'mannequinGreco')) apprendre(api, 'mi_greco'); }
  };
  P.tourScala = function (api) {
    var m = mn(api), j = jr(api), loc = api.s.loc;
    P.rattraper(api);
    if (loc === 'mi_gare' && j === 3 && m < 13 * 60 + 45 && !f(api, 'retardAnnonce')) { api.flag('retardAnnonce', true); api.say('Au tableau des départs, un employé en casquette écrit à la craie, sous « Simplon-Orient-Express · Venezia · 9 h 15 » : « Ritardo 5 ore. Neve al Sempione. » Cinq heures de retard. La neige du Simplon.'); return true; }
    if (loc === 'mi_gare' && j === 3 && m >= 12 * 60 && !f(api, 'mariaVue')) { P.maria(api); return true; }
    // le chauffeur, chaque fin d'après-midi, à l'entrée des artistes
    if (j <= 1 && m >= 17 * 60 && m < 19 * 60 && !auj(api, 'benitoIci')) { if (loc === 'mi_scala') { P.benitoArrive(api); return true; } aujF(api, 'benitoIci'); }
    if (j <= 1 && m >= 19 * 60 && m < 19 * 60 + 40 && auj(api, 'benitoIci') && !auj(api, 'benitoPart') && loc === 'mi_scala' && !api.s.talk) { P.benitoPart(api); return true; }
    if (j <= 1 && m >= 19 * 60 + 40 && !auj(api, 'benitoPart')) aujF(api, 'benitoPart');
    if (P.accident(api)) return true;
    // le vieil homme quitte le toit, avec son chauffeur
    if (loc === 'mi_toits' && j <= 1 && !api.s.talk && !f(api, 'facciaParti' + j) && (f(api, 'facciaParle' + j) || m >= 17 * 60 + 20 && P.facciaSurLeToit(api))) { P.departFaccia(api); return true; }
    // le jour de la première : la nouvelle, au premier lieu public
    if (j === 2 && m >= 8 * 60 && !f(api, 'fausseAnnoncee') && M.enVille(api)) { P.annonceRetour(api); return true; }
    if (j === 2) {
      // la première, vue de la salle, de la loge ou des coulisses
      var present = dansLaScala(api);
      if (m >= RITE && !f(api, 'riteFait') && !f(api, 'caterinaRendue')) { P.riteAccompli(api); if (present) return true; }
      if (present && !f(api, 'premiereFinie')) {
        var a = acte(api);
        if (a && !f(api, 'vu:' + a)) {
          api.flag('vu:' + a, true);
          var T2 = {
            avant: 'Le lustre baisse. L’orchestre se tait. Dans la fosse, le chef lève sa baguette, et le silence de deux mille personnes est le plus grand bruit que vous ayez jamais entendu.',
            a1: 'Le prélude : des violons très doux, très haut, comme une plainte. Puis le rideau se lève sur Memphis. Le grand prêtre, Radamès, le roi. Puis Aïda paraît, et la salle frémit : c’est la Cavollaro, revenue, en esclave éthiopienne, et quand elle chante, c’est sa voix.',
            e1: 'Premier entracte. Les lumières reviennent. Dans les couloirs, on ne parle que d’elle : jamais elle n’a si bien chanté, dit-on, jamais si froidement, dit quelqu’un d’autre.',
            a2: 'Deuxième acte. Les trompettes du triomphe, droites comme des lances. Des étendards, des prisonniers, des danseuses, et bientôt le char doré, avec la statue en armure.',
            e2: 'Deuxième entracte. Le char doré redescend en coulisses. Dans la loge quatorze, la silhouette au châle n’a pas bougé de tout l’acte.',
            a3: 'Troisième acte. Les bords du Nil, la nuit, un temple au clair de lune. Les violons font un bruit d’eau. Aïda entre, seule, et s’avance vers la rampe. Dans quelques minutes, l’air du Nil.',
            e3: 'Troisième entracte.',
            a4: 'Quatrième acte. Le tombeau. Radamès et Aïda enterrés vivants sous le temple, et au-dessus d’eux, Amneris qui prie.'
          };
          if (T2[a] && (a !== 'e3' || !chaos(api))) { api.say(T2[a]); if (a === 'a2' && loc === 'mi_salle') api.say('Le char doré entre, tiré par quatre figurants en chevaux. Debout dessus, la statue de Radamès en armure de cuivre. Le public applaudit. Au deuxième rang, dans la loge quatorze, vous voyez une ombre énorme se pencher en avant, pour mieux voir.'); return true; }
        }
        if (a === 'fin') { P.finSpectacle(api); return true; }
      }
      if (!present && m >= 23 * 60 + 40 && !f(api, 'premiereFinie')) { P.finSpectacle(api); }
    }
    // la nuit d'après : quelqu'un passe sur la verrière ; et au matin, Faccia est mort
    if (j === 2 && m >= 23 * 60 + 50 && f(api, 'premiereFinie') && loc === 'mi_hotel' && !f(api, 'fenalikPasse')) {
      api.flag('fenalikPasse', true);
      api.say('Plus tard, beaucoup plus tard, un bruit vous fait lever les yeux vers la fenêtre : un pas, sur la verrière de la Galleria, au-dessus des arcades. Un pas lent, assuré, qui ne glisse pas sur le verre mouillé. Une silhouette haute, un manteau, qui s’arrête juste au-dessus de votre fenêtre. Puis elle s’en va vers le nord, de toit en toit, et la neige recouvre ses traces.');
      api.check('san_fenalik');
      return true;
    }
    return false;
  };
  P.checks.san_fenalik = { skill: 'SAN', label: 'Santé mentale', loss: ['0', '1d2'], why: 'regarder la verrière', resolve: function (api, r) { api.say(r.success ? 'Un couvreur, un voleur, un fou. Vous tirez les rideaux.' : 'Vous restez longtemps à regarder la verrière, la neige qui tombe, les traces qui s’effacent. Vous savez qui c’est. Vous ne voulez pas le savoir.'); } };
  P.corpsFaccia = function (api) {
    api.flag('corpsFaccia', true);
    api.say('Au pied de l’escalier, sur les dalles, le commendatore est étendu sur le dos, dans un pardessus noir jeté sur une robe de soie rouge. Il a l’air d’un sac de feuilles mortes. Sa peau est grise, sèche, collée aux os comme un parchemin sur un cadre. Au cou, deux petites plaies nettes. Pas une goutte de sang, nulle part. Dans sa main ouverte, un caméléon mort, noir de la tête à la queue.');
    api.check('san_faccia');
  };
  P.checks.san_faccia = { skill: 'SAN', label: 'Santé mentale', loss: ['0', '1d3'], why: 'regarder ce qui reste de lui', resolve: function (api, r) { api.say(r.success ? 'Il a voulu une peau neuve. On lui a pris le reste.' : 'Vous le regardez trop longtemps. Sous la peau grise, quelque chose a bougé. Rien n’a bougé. Rien n’a bougé.'); } };

  // ================================================================ ouvrir le mannequin
  P.globalActions.push({ id: 'mo_ouvrir', label: 'Ouvrir le mannequin', idea: true, verbs: ['OUVRIR', 'COUPER', 'FOUILLER', 'EXAMINER'], nouns: ['MANNEQUIN', 'TORSEM'], repeatable: true,
    cond: function (api) { return api.item(MANNEQUIN) && api.s.loc === 'mi_hotel'; },
    run: function (api) {
      api.say('Vous fermez la porte à clé. Vous tirez les rideaux. Vous prenez le canif de votre trousse, et vous cherchez la couture. Elle est dans le dos, invisible, à points minuscules. La lame entre dans la toile avec un bruit de soie qu’on déchire, mais plus mou. L’osier, dessous, cède sous vos doigts comme des côtes.');
      api.say('Dedans, couchée dans l’osier comme dans un berceau : une poitrine d’homme, sans tête, sans bras, sans jambes, coupée net aux épaules et à la taille. Lisse, pâle, d’un blanc de nacre veiné de rose, froide comme une pierre de rivière. Elle pèse plus lourd que la pierre. Sous votre main, vous croyez sentir, très loin, très lentement, un cœur qui ne bat pas.');
      api.drop(MANNEQUIN); api.piece('torse', TORSE); api.clue('TORSE'); api.flag('torseOuvert', true); api.flag('torseSu', true); api.flag('torsePris', true);
      api.mythos(1); api.check('san_torse');
    } });
  P.checks.san_torse = { skill: 'SAN', label: 'Santé mentale', loss: ['1', '1d6'], why: 'tenir le Torse entre vos mains',
    resolve: function (api, r) {
      api.say(r.success ? 'Vous la recouvrez de votre manteau. Deux pièces. Le bras de Poissy, dans votre valise, et maintenant ceci. Quelque part, très loin, quelque chose a compté jusqu’à deux.' : 'Vous ne pouvez pas la lâcher. Vos mains glissent sur sa surface, lentement, comme on caresse un animal endormi, et vous ne savez plus depuis combien de temps vous êtes là, à genoux, dans le noir.');
      if (api.flag('damier')) api.say('L’éruption de votre ventre a cessé de vous démanger. Les petits carrés pâlissent déjà. Comme si la chose était contente que vous l’ayez enfin prise.');
    } };

  // ================================================================ le départ : le train, la douane, Maria
  P.trainRetard = function (api) { return jr(api) === 3 && mn(api) < 14 * 60 + 15 && api.s.loc === 'mi_gare'; };
  P.trainPossible = function (api) { var j = jr(api), m = mn(api); if (api.s.loc !== 'mi_gare') return false; if (j === 3) return m >= 13 * 60 + 45 && m < 15 * 60; return j >= 1 && m >= 8 * 60 + 45 && m < 9 * 60 + 40; };
  P.attendreTrain = function (api) {
    if (!f(api, 'retardAnnonce')) { api.flag('retardAnnonce', true); api.say('Au tableau des départs, un employé en casquette écrit à la craie, sous « Simplon-Orient-Express · Venezia · 9 h 15 » : « Ritardo 5 ore. Neve al Sempione. » Cinq heures de retard. La neige du Simplon.'); }
    api.say('Le buffet de la gare : du café, des petits pains, des voyageurs qui attendent le même train que vous, en se plaignant dans toutes les langues. Les heures passent, lentes, dans l’odeur de vapeur et de charbon.');
    api.s.min = day(api.s.min) * D + 13 * 60 + 45; api.s.tick = 0;
    P.maria(api);
  };
  P.maria = function (api) {
    if (f(api, 'mariaVue')) return;
    api.flag('mariaVue', true);
    api.say('Sur le quai, près de la voiture de tête, une jeune femme en grand deuil attend seule, assise sur une malle, un livre de prières sur les genoux. Le voile noir relevé, un visage très pâle, très jeune. Elle vous regarde approcher, hésite, puis se lève.');
    api.arrive('maria');
    api.chips([{ label: 'Parler à la jeune femme en deuil', action: 'mg_maria' }]);
  };
  P.locations.mi_gare.actions.push({ id: 'mg_maria', label: 'Parler à la jeune femme en deuil', talkTo: 'maria', verbs: ['PARLER', 'POLI', 'APPROCHER'], nouns: ['STAGLIANI', 'QUELQUUN'],
    cond: function (api) { return !!f(api, 'mariaVue') && api.s.loc === 'mi_gare'; },
    extra: ['TOIMEME', 'VENISE', 'TRAIN', 'VOYAGE'], run: function (api, p) { api.talk('maria', p); } });
  P.locations.mi_gare.actions.push({ id: 'mg_malle', label: 'Faire trouver une malle par Tonio', verbs: ['PRENDRE', 'COMMANDER', 'DONNER'], nouns: ['MALLEM', 'TONIO'], bare: true,
    cond: function (api) { return (api.item(MANNEQUIN) || api.item(TORSE)) && !api.item(MALLE); },
    run: function (api) { if (!api.pay(0.35)) { api.say('Tonio a une malle, une vieille malle de comédien, solide. Elle coûte plus que vous n’avez.'); return; } api.take(MALLE); api.say('Tonio disparaît, revient avec une malle de comédien cabossée, cerclée de fer, qui sent la naphtaline. « Pour ce que vous voulez dedans, signore. Je ne veux pas savoir. » Il cligne de l’œil.'); } });
  P.monter = function (api) {
    if (api.s.talk) api.endTalk(false);
    if (api.item(MANNEQUIN)) { api.say('Vous ne pouvez pas monter dans le Simplon-Orient avec un mannequin de couturière sur l’épaule. Le conducteur vous regarde, la bouche ouverte. Il faudrait au moins l’ouvrir, et mettre ce qu’il cache dans une malle.'); return; }
    if (api.item(TORSE) && !api.item(MALLE)) { api.say('Vous ne pouvez pas passer la douane avec une poitrine de nacre sous le bras, enveloppée dans un drap d’hôtel. Il vous faut une malle. Tonio en a peut-être une.'); api.chips([{ label: 'Faire trouver une malle par Tonio', action: 'mg_malle' }]); return; }
    if (jr(api) < 3 && !f(api, 'partirTot')) { api.flag('partirTot', true); api.say('Votre billet vaut pour le train de ' + (jr(api) === 2 ? 'demain' : 'après-demain') + '. Le contrôleur accepte de vous faire monter aujourd’hui, contre un supplément. Vous partiriez sans avoir fini ce que vous êtes venu{e} faire à Milan. Si c’est vraiment ce que vous voulez, montez.'); return; }
    if (api.item(TORSE) && !f(api, 'douane')) { api.say('Au bout du quai, avant les voitures-lits, une table de bois, deux douaniers en capote grise et un jeune homme en chemise noire. On ouvre les malles des voyageurs qui quittent le royaume. Les œuvres d’art qui sortent d’Italie doivent être déclarées. Votre tour arrive.'); api.check(api.skill('Évaluation') > api.skill('Baratin') ? 'eval_douane' : 'baratin_douane'); return; }
    P.depart(api);
  };
  function douane(api, ok) {
    api.flag('douane', true);
    if (ok) api.say('Le douanier soulève le couvercle de la malle, regarde la chose blanche couchée dans la paille, et lève un sourcil. « Une pièce de décor, dites-vous ? Du plâtre ? » Il frappe dessus du bout de l’index. Elle ne sonne pas comme du plâtre. Il ne le remarque pas, ou il ne veut pas le remarquer. Un coup de tampon. « Buon viaggio. »');
    else { api.say('Le douanier soulève le couvercle, regarde, et appelle son chef. Le chef appelle le jeune homme en chemise noire. On parle d’antiquités, de patrimoine national, d’amende, de confiscation. À la fin, une liasse de lires change de main sous la table, et le chef tamponne le formulaire sans le lire. « Buon viaggio, signore. Ne revenez pas trop vite. »'); api.pay(Math.min(0.6, api.s.money)); }
    P.depart(api);
  }
  P.checks.eval_douane = { skill: 'Évaluation', why: 'convaincre la douane que ce n’est rien', resolve: function (api, r) { douane(api, r.success); } };
  P.checks.baratin_douane = { skill: 'Baratin', why: 'convaincre la douane que ce n’est rien', resolve: function (api, r) { douane(api, r.success); } };
  P.depart = function (api) {
    if (f(api, 'depart')) return;
    api.flag('depart', true);
    api.go('tr_venise', true);
    if (f(api, 'caterinaRendue') || f(api, 'caterinaSauvee') && !f(api, 'caterinaMorte')) api.say('Au moment où le train s’ébranle, une silhouette court sur le quai, dans un manteau de zibeline : Caterina, les cheveux noirs au vent, une boîte de chocolats à la main. Elle la lance par la fenêtre du compartiment, et vous crie quelque chose que le sifflet couvre. Vous croyez comprendre : « Je chanterai pour vous à Venise ! » Ou peut-être : « Ne revenez jamais ! » Elle rit.');
    api.say('Le Simplon-Orient quitte Milan sous un ciel bas, par la plaine lombarde, ses peupliers, ses rizières gelées, ses fermes perdues dans le brouillard. ' + (f(api, 'mariaVue') ? 'En face de vous, Maria Stagliani a rabattu son voile. Elle lit son livre de prières, et ne tourne jamais la page.' : 'Le compartiment est vide. Vous regardez la plaine.'));
    if (api.item(TORSE)) { var g = G.RPG.rollExpr('1d6', api.rand); api.gain(g); api.say('Dans le filet, au-dessus de votre tête, la malle cerclée de fer. Vous l’avez arrachée à Faccia et à ses Frères. Quelque chose, en vous, se remet d’aplomb.'); }
    if (f(api, 'caterinaRendue') || f(api, 'caterinaSauvee') && !f(api, 'caterinaMorte')) { var g2 = G.RPG.rollExpr('1d4', api.rand); api.gain(g2); }
    api.end();
  };
  P.locations.tr_venise = { name: 'Le Simplon-Orient, vers Venise', art: 'tr_venise',
    enter: function () {}, things: [{ label: null, ids: ['SALLE', 'TRAIN', 'FENETRE'] }], ambient: ['Le train roule. La plaine défile.'], actions: [] };

  // ================================================================ ce que Lausanne a laissé : la fin du chapitre
  var avantFin = P.endingFor;
  P.endingFor = function (s) {
    var fl = s.flags || {};
    if (fl.fin === 'expulse') return { title: 'Fin : expulsé d’Italie', text: 'Deux carabiniers vous ont reconduit à la frontière suisse, à Domodossola, par le premier train, avec un tampon rouge sur votre passeport. L’Italie nouvelle n’aime pas les étrangers qui se font remarquer. Le Simplon-Orient ira à Venise sans vous.' };
    if (fl.fin === 'prison') return { title: 'Fin : les prisons de Milan', text: 'On vous a gardé à la questure, puis à San Vittore, en attendant un juge qui ne vient pas. Le Simplon-Orient est passé, et repassé. Ce que vous cherchiez est parti sans vous.' };
    if (avantFin) { var x = avantFin(s); if (x) return x; }
    if (!fl.depart) return null;
    var inv = s.inv || [], torse = inv.indexOf(TORSE) >= 0, t = 'Le Simplon-Orient roule vers Venise. ';
    t += torse ? 'Dans la malle, au-dessus de votre tête, le Torse du Simulacre. Avec le Bras de Poissy, deux pièces : vous le sentez dans vos rêves, et dans vos calculs, qui se trompent un peu plus souvent. ' : fl.torseSu ? 'Le Torse est resté à Milan. D’autres sauront le retrouver. ' : 'Ce que Smith cherchait à Milan y est resté, quelque part. ';
    if (fl.caterinaRendue) t += 'Caterina Cavollaro a repris sa voix sur la scène de la Scala, devant deux mille témoins qui ne croiront jamais ce qu’ils ont vu. ';
    else if (fl.caterinaSauvee) t += 'Caterina Cavollaro a retrouvé son visage au matin de la mort de Faccia. Sa voix reviendra, disent les médecins, peut-être. ';
    else if (fl.caterinaMorte) t += 'Caterina Cavollaro est morte dans la loge quatorze, sous les applaudissements, et personne à Milan ne le sait. ';
    if (fl.facciaMort) t += 'Le commendatore Faccia a été retrouvé à Greco, vidé de son sang. Quelqu’un veille sur vous, depuis Paris. ';
    if (fl.freresNom) t += 'Et vous savez maintenant le nom de ceux qui cherchent avec vous : les Frères de la Peau. ';
    if (fl.mariaVue) t += 'En face de vous, une jeune femme en deuil rentre à Venise enterrer son père. ';
    return { title: 'Fin du chapitre 4 : Milan', text: t + 'Le chapitre 5, Venise, arrive bientôt.' };
  };

  // ================================================================ ce que le joueur dit ou fait d'inattendu
  P.interceptScala = function (api, p, raw) {
    if (api.s.talk === 'benito' && api.s.loc === 'mi_loge') {
      var t = ' ' + G.RPG.normalize(raw) + ' ';
      if (/\b(frappe|cogne|pousse|bouscule|assomme|tape|force le passage)\b/.test(t)) { api.endTalk(false); api.check('cac_benito'); return true; }
    }
    return false;
  };
  P.improviseScala = function (api, p) {
    var t = ' ' + G.RPG.normalize(p.raw || '') + ' ';
    if (api.s.loc === 'mi_galleria' && /\b(je tourne|tourner) sur (le )?taureau\b|\bje marche sur (les )?(parties|couilles) du taureau\b/.test(t)) { api.say('Vous posez le talon sur le petit taureau de la mosaïque, là où des milliers de talons ont creusé un trou, et vous faites un tour complet. Un étudiant applaudit. Pour la chance. Vous en aurez besoin.'); return true; }
    return false;
  };

  // ================================================================ ce que chaque sujet exige : les lieux de la Scala
  Object.assign(P.declarations, { 'lieu:mi_greco': { apprend: ['ENTREPOT'] } });
  P._h.acte = acte; P._h.mannequinOu = mannequinOu; P._h.caterinaOu = caterinaOu; P._h.premiereJour = premiereJour; P._h.dansLaScala = dansLaScala;
})(typeof window !== 'undefined' ? window : globalThis);
