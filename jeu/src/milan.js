/* Chapitre 4 — Milan : la voix volée de Caterina Cavollaro, le vieil homme au caméléon, et le Torse de la Scala.
   D'après la trame de la campagne (la cantatrice disparue, la Galleria à minuit, les mannequins de la couturière,
   la première d'Aïda), entièrement réécrit pour ce jeu. L'air d'Aïda (Verdi, 1871) est libre de droits.
   Les personnages sont dans milan_pnj.js ; la Scala, la filature de Greco, la première et le départ dans milan_scala.js. */
(function (G) {
  'use strict';
  var L = G.CHAPTERS && G.CHAPTERS.londres, PA = G.CHAPTERS && G.CHAPTERS.paris, LA = G.CHAPTERS && G.CHAPTERS.lausanne;
  if (!L || !L._h || !PA || !PA._h || !LA || !LA._h) return;
  var X = PA._h, Y = LA._h, D = 1440;
  var at = X.at, day = X.day, hour = X.hour, JOURS = X.JOURS;
  function mn(api) { return api.s.min % D; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function jour(api) { return JOURS[(4 + day(api.s.min)) % 7]; }
  function nuit(api) { var h = hour(api.s.min); return h >= 19 || h < 7; }
  // le jour de l'arrivée, puis les suivants : 0 l'arrivée, 1 le lendemain, 2 la première, 3 le départ
  function j0(api) { var j = api.flag('j0'); return typeof j === 'number' ? j : day(api.s.min); }
  function jr(api) { return day(api.s.min) - j0(api); }
  function tAt(api, j, h, m) { return (j0(api) + j) * D + h * 60 + (m || 0); }

  var BRAS = Y.BRAS, ROULEAU = Y.ROULEAU, TRAD = Y.TRAD;
  var BILLETS = 'Deux places pour Aïda, à la Scala';
  var TORSE = 'Le Torse du Simulacre';
  var MANNEQUIN = 'Un mannequin de couturière, beaucoup trop lourd';
  var PASSE = 'Un laissez-passer des coulisses de la Scala';
  var LETTREF = 'Une lettre signée « I Fratelli della Pelle »';
  var MALLE = 'Une malle cerclée de fer';

  // ================================================================ les lieux de Milan
  var PL = {
    mi_gare: { label: 'la gare centrale', concept: 'GAREMI', also: ['TONIO'], min: 20 },
    mi_galleria: { label: 'la Galleria', concept: 'GALLERIA', also: [], min: 10 },
    mi_hotel: { label: 'l’hôtel de l’Octogone', concept: 'HOTELMI', also: ['OTTONE'], min: 5 },
    mi_duomo: { label: 'le Duomo', concept: 'DUOMO', also: ['SACRISTAIN', 'TOITS'], min: 5, hours: [7, 19],
      closed: 'Le Duomo ouvre à sept heures et ferme à sept heures du soir.' },
    mi_scala: { label: 'l’entrée des artistes de la Scala', concept: 'SCALA', also: ['MARCO'], min: 5, hours: [9, 24],
      closed: 'L’entrée des artistes de la Scala ouvre à neuf heures et ferme à minuit.' },
    mi_brera: { label: 'la bibliothèque de Brera', concept: 'BRERA', also: ['VALLI'], min: 15, hours: [9, 17], jours: ['dimanche'],
      closed: 'La bibliothèque de Brera ouvre de 9 h à 17 h.', fermeJour: 'Le dimanche, la bibliothèque de Brera est fermée.' },
    mi_questura: { label: 'la questure', concept: 'QUESTURA', also: ['RINALDI'], min: 15 },
    mi_greco: { label: 'la filature de Greco', concept: 'ENTREPOT', also: [], min: 35 }
  };
  var TOUJOURS = { mi_gare: 1, mi_galleria: 1, mi_hotel: 1, mi_duomo: 1, mi_scala: 1, mi_questura: 1 };
  function connu(api, id) { return !!TOUJOURS[id] || !!api.flag('connu:' + id); }
  function apprendre(api, id) {
    if (connu(api, id)) return;
    api.flag('connu:' + id, true);
    api.sys('Nouveau lieu : ' + PL[id].label + '. Écrivez « aller à… » ou touchez « Où aller ? ».');
  }
  // en ville : les lieux de PL et le toit du Duomo ; pas la Scala de l'intérieur, ni la filature, ni le train
  function enVille(api) { return !!PL[api.s.loc] || api.s.loc === 'mi_toits'; }
  function dedans(api) { return /^mi_(coulisses|atelier|salle|loge|plateau)$/.test(api.s.loc); }
  function train(api) { return /^tr_/.test(api.s.loc); }
  function ici(api, id) { return api.s.loc === id || (id === 'mi_duomo' && api.s.loc === 'mi_toits'); }
  // ce que Caterina sait de nous : le salon du train de nuit, les places, les chambres
  function amis(api) { return !!(api.flag('billetsScala') || api.flag('caterinaVue') || api.flag('chambresMilan') || api.item(BILLETS) || api.has('CATERINA')); }
  var oui = function () { return true; }, a = function (c) { return function (api) { return api.has(c) || api.sait(c); }; };
  var POURQUOI = {
    mi_gare: [[function (api) { return jr(api) >= 3 || api.flag('torsePris'); }, 'Le Simplon-Orient, pour Venise.'], [oui, 'Les trains, la consigne, et les porteurs qui savent tout.']],
    mi_galleria: [[a('VOIX'), 'La voix de minuit, sous la verrière.'], [oui, 'Le cœur de Milan, sous sa verrière de fer et de verre.']],
    mi_hotel: [[amis, 'Les chambres que Caterina vous a retenues.'], [oui, 'Un hôtel de la Galleria, pour y dormir.']],
    mi_duomo: [[a('CAMELEON'), 'Le vieil homme au caméléon y monte au coucher du soleil.'], [oui, 'La cathédrale, sa forêt de marbre, et ses toits où l’on monte voir le soleil se coucher.']],
    mi_scala: [[a('DISPARUE'), 'Le théâtre où Caterina répétait : quelqu’un, là-bas, l’a vue la dernière.'], [function (api) { return api.item(BILLETS); }, 'Vos places pour la première d’Aïda.'], [oui, 'Le plus célèbre théâtre d’opéra du monde.']],
    mi_brera: [[oui, 'Une grande bibliothèque, pour vos recherches.']],
    mi_questura: [[a('DISPARUE'), 'La police, qui cherche Caterina, ou fait semblant.'], [oui, 'La police, si vous avez quelque chose à déclarer.']],
    mi_greco: [[a('CATVIEILLE'), 'La filature où l’on gardait Caterina.'], [a('ENTREPOT'), 'La filature de soie où le chauffeur conduit chaque soir la voiture.']]
  };
  function pourquoi(api, id) {
    var l = POURQUOI[id] || [];
    for (var i = 0; i < l.length; i++) { try { if (l[i][0](api)) return l[i][1]; } catch (e) { /* rien */ } }
    return null;
  }
  function destChips(api) {
    return Object.keys(PL).filter(function (k) { return !ici(api, k) && connu(api, k) && pourquoi(api, k); })
      .map(function (k) { return { label: 'Aller : ' + PL[k].label, action: 'go_' + k, pourquoi: pourquoi(api, k) }; });
  }
  // les chemises noires, la nuit : une rencontre, une seule, qui peut mal tourner
  function patrouille(api) {
    if (api.flag('patrouille') || !nuit(api) || hour(api.s.min) < 21 && hour(api.s.min) >= 7 || api.rand() > 0.35) return false;
    if (!/^mi_(galleria|duomo|scala|gare|questura)$/.test(api.s.loc)) return false;
    api.flag('patrouille', true); api.flag('patrouilleIci', api.s.loc);
    api.say('Au coin d’une rue, quatre jeunes gens en chemise noire, le fez sur l’oreille, une matraque à la ceinture, vous barrent le trottoir. L’un d’eux tend la main sans un mot. Vos papiers.');
    api.chips([{ label: 'Tendre votre passeport, poliment', action: 'cn_papiers' }, { label: 'Leur demander de vous laisser passer', action: 'cn_toiser' }]);
    return true;
  }
  function trajet(api, dest, minutes) {
    // une patrouille qu'on laisse en plan : ils vous laissent passer, en riant
    if (api.flag('patrouille') && !api.flag('patrouilleFinie')) { api.flag('patrouilleFinie', true); api.say('Vous passez votre chemin sans répondre. Derrière vous, ils rient, et l’un d’eux siffle, longuement. Ils ne vous suivent pas. Pas cette fois.'); }
    var lignes = nuit(api)
      ? ['Un tramway presque vide traverse la ville en grinçant ; dans la nuit, la neige fondue fait des halos autour des lampadaires.', 'Un fiacre vous emporte au trot dans des rues désertes. Sur un mur, une affiche fraîche : un faisceau, un aigle, un mot en capitales. Le cocher crache par terre en passant devant.', 'Vous marchez vite, le col relevé. Milan, la nuit, sent le charbon, le brouillard et le pain du lendemain.']
      : ['Un tramway jaune vous emporte, bondé d’employés en chapeau mou ; une affiche vante un apéritif amer, une autre la Scala.', 'Un fiacre vous mène au pas dans des rues pleines de charrettes, de bicyclettes et de vendeurs de marrons chauds.', 'Vous marchez. Des façades de pierre grise, des cours d’où montent des bruits d’ateliers, des cheminées d’usine au bout des avenues.'];
    api.say(api.fresh('trajetM', lignes));
    api.time(minutes || 15);
    api.go(dest);
    if (enVille(api)) patrouille(api);
  }
  function goM(id) {
    var p = PL[id];
    return { id: 'go_' + id, label: 'Aller : ' + p.label, repeatable: true, verbs: ['ALLER', 'VISITER'], nouns: [p.concept].concat(p.also), extraVerbs: ['PRENDRE', 'PARLER'], boost: 0.1,
      cond: function (api) { return (enVille(api) || dedans(api) || api.s.loc === 'mi_filature') && !ici(api, id) && !P.coince(api); },
      sait: function (api) { return connu(api, id); },
      pourquoi: function (api) { return pourquoi(api, id); }, ideaCond: function (api) { return !!pourquoi(api, id); },
      run: function (api) {
        if (!connu(api, id)) { api.say('Vous ne savez pas encore où c’est, ni ce que vous y feriez. Il vous faudrait d’abord une adresse, ou une raison.'); return; }
        var h = hour(api.s.min);
        if (p.jours && p.jours.indexOf(jour(api)) >= 0) { api.say(p.fermeJour); return; }
        if (p.hours && (h >= p.hours[1] || h < 5) && p.hours[1] < 24) { api.say(p.closed + (h < 5 ? ' Il faudra attendre le jour.' : ' Pas ce soir.')); return; }
        if (p.hours && h < 5 && p.hours[1] === 24) { api.say(p.closed + ' Il faudra attendre le jour.'); return; }
        if (p.hours && h < p.hours[0]) { api.say(api.fresh('attOuvM', ['Trop tôt. Vous tuez le temps dans un café, debout au comptoir, devant un espresso noir comme de l’encre et le journal de la veille.', 'Vous faites les cent pas sous les arcades, le temps que les portes s’ouvrent.'])); api.s.min = day(api.s.min) * D + p.hours[0] * 60 - 10; }
        if (dedans(api) || api.s.loc === 'mi_filature') api.say(api.s.loc === 'mi_filature' ? 'Vous ressortez de la filature.' : 'Vous ressortez de la Scala par l’entrée des artistes.');
        trajet(api, id, p.min);
      } };
  }

  // ================================================================ le chapitre
  var P = {
    id: 'milan',
    title: 'L’Express de minuit',
    chapter: 'Milan · La voix volée',
    short: 'Milan',
    tick: 5, talkTick: 2,
    sanLabels: L.sanLabels, perceive: L.perceive, money: L.money, onMadness: L.onMadness,
    // l'esprit qui s'égare (voir Londres) ; jamais au milieu de la première, ni dans une fuite
    beforeAction: function (api, a, p) { if (api.flag('fuite') || /^(sc_|pm_|fu_|gr_lib|cn_)/.test(a.id)) return false; return L.beforeAction ? L.beforeAction(api, a, p) : false; },
    // venu de Lausanne, on arrive le jour où Lausanne s'est fini, vers une heure et demie (voir P.intro)
    start: { loc: 'mi_gare', min: at(11, 13, 40), money: 40, inv: [] },
    investigator: null,
    clock: function (min) { var d = day(min), wd = JOURS[(4 + d) % 7]; return wd.charAt(0).toUpperCase() + wd.slice(1, 3) + ' ' + (5 + d) + ' · ' + pad(hour(min)) + ' h ' + pad(min % 60); },
    where: function (min, s) {
      var h = hour(min), mom = h < 6 ? 'nuit' : h < 12 ? 'matin' : h < 18 ? 'après-midi' : h < 22 ? 'soir' : 'nuit', l = (s && s.loc) || '';
      return (/^tr_/.test(l) ? 'Simplon-Orient-Express · ' : 'Milan · ') + (5 + day(min)) + ' janvier 1923 · ' + mom;
    },
    examples: '« je vais à la Scala », « je demande au concierge des nouvelles de Caterina », « je monte sur les toits du Duomo »',
    phrases: [
      [/\b(la )?galleria vittorio emanuele\b|\bla galerie (vittorio|victor) ?emmanuel\b|\bsous la verriere\b/g, ' galleria '],
      [/\b(le |la )?teatro alla scala\b|\b(le |au )?theatre de la scala\b|\bla scala\b/g, ' scala '],
      [/\bentree des artistes\b|\bporte des artistes\b|\bentree de service\b/g, ' scala '],
      [/\b(l |le )?hotel de l octogone\b|\b(l )?octogone\b|\bottagono\b/g, ' hotelmi '],
      [/\b(le )?dome de milan\b|\bcathedrale de milan\b|\bduomo\b/g, ' duomo '],
      [/\b(les )?toits du (duomo|dome)\b|\b(les )?terrasses du (duomo|dome)\b|\bsur les toits\b|\bla madonnina\b/g, ' toits '],
      [/\b(la )?bibliotheque (de )?brera\b|\b(la )?braidense\b|\bpalais de brera\b/g, ' brera '],
      [/\b(la )?questura\b|\b(la )?questure\b|\bcommissariat\b|\bposte de police\b|\bcarabiniers?\b/g, ' questura '],
      [/\b(la )?filature (de soie )?(de greco|faccia|du commendatore)\b|\b(l )?entrepot (de faccia|du commendatore)\b|\ba greco\b/g, ' entrepot '],
      [/\bchemises? noires?\b|\bsquadristes?\b|\bfascistes?\b|\bmiliciens?\b/g, ' chemises '],
      [/\b(le )?(vieil |vieux )?homme au cameleon\b|\b(le )?vieillard au lezard\b/g, ' cameleon '],
      [/\b(arturo )?faccia\b|\b(le )?commendatore\b/g, ' faccia '],
      [/\b(benito )?andriani\b|\b(le )?chauffeur\b|\b(le )?garde du corps\b/g, ' benito '],
      [/\b(paolo )?rischonti\b|\b(le )?regisseur\b/g, ' rischonti '],
      [/\b(la )?doublure\b|\bornella( sarti)?\b/g, ' ornella '],
      [/\b(le )?chef des accessoires\b|\bbassi\b|\b(le )?costumier\b/g, ' bassi '],
      [/\b(le )?portier\b|\bmarco\b/g, ' marco '],
      [/\bsept mannequins\b|\bmannequins? de (couturiere|couture|paris)\b|\b(le )?mannequin (trop )?lourd\b/g, ' mannequin '],
      [/\b(l )?armure de radames\b|\barmure de parade\b/g, ' armure '],
      [/\bo patria mia\b|\b(l )?air (d aida|du troisieme acte)\b/g, ' aria '],
      [/\b(les )?freres de la peau\b|\bfratelli della pelle\b/g, ' freres '],
      [/\b(le )?corriere( della sera)?\b/g, ' journal ']
    ].concat(LA.phrases || []),
    lexicon: function (Lx) {
      // les mots de Milan passent avant ceux de Lausanne, de Paris et de Londres
      Lx.add('GAREMI', 'n', 'gare, quai, quais, consigne, stazione, chantier, travaux', { label: 'la gare centrale' });
      Lx.add('GALLERIA', 'n', 'galleria, galerie, verriere, coupole, passage, mosaique, taureau', { label: 'la Galleria' });
      Lx.add('HOTELMI', 'n', 'hotelmi, albergo, octogone', { label: 'l’hôtel de l’Octogone' });
      Lx.add('SCALA', 'n', 'scala, theatre, opera, salle, loges, poulailler, loggione', { label: 'la Scala' });
      Lx.add('DUOMO', 'n', 'duomo, cathedrale, dome, nef, fleches, saints de marbre', { label: 'le Duomo' });
      Lx.add('TOITS', 'n', 'toits, toit, terrasses, terrasse, madonnina, pinacles, gargouilles', { label: 'les toits du Duomo' });
      Lx.add('BRERA', 'n', 'brera, braidense, bibliotheque', { label: 'la bibliothèque de Brera' });
      Lx.add('QUESTURA', 'n', 'questura, questure, commissaire, police, carabinier, carabiniers', { label: 'la questure' });
      Lx.add('ENTREPOT', 'n', 'entrepot, filature, greco, usine, hangar, metiers a tisser, soie', { label: 'la filature de Greco' });
      Lx.add('CHEMISES', 'x', 'chemises, fascistes, fascisme, faisceau, squadristes, milice, matraque, huile de ricin', { label: 'les chemises noires' });
      Lx.add('TONIO', 'n', 'tonio, facchino, porteur', { label: 'Tonio, le porteur', npc: true });
      Lx.add('OTTONE', 'n', 'ottone, concierge, portier de l hotel, receptionniste', { label: 'Ottone, le concierge', npc: true });
      Lx.add('MARCO', 'n', 'marco, portier, cerbere', { label: 'Marco, le portier', npc: true });
      Lx.add('RISCHONTI', 'n', 'rischonti, regisseur, directeur de scene', { label: 'Paolo Rischonti', npc: true });
      Lx.add('ORNELLA', 'n', 'ornella, sarti, doublure, remplacante', { label: 'Ornella Sarti', npc: true });
      Lx.add('BASSI', 'n', 'bassi, costumier, accessoiriste, chef des accessoires', { label: 'Ercole Bassi', npc: true });
      Lx.add('FACCIA', 'n', 'faccia, commendatore, arturo', { label: 'Arturo Faccia', npc: true });
      Lx.add('BENITO', 'n', 'benito, andriani, chauffeur, garde du corps, colosse', { label: 'Benito', npc: true });
      Lx.add('RINALDI', 'n', 'rinaldi', { label: 'le commissaire Rinaldi', npc: true });
      Lx.add('SACRISTAIN', 'n', 'sacristain, bedeau, gardien du duomo', { label: 'le sacristain', npc: true });
      Lx.add('VALLI', 'n', 'valli, bibliothecaire', { label: 'Mlle Valli', npc: true });
      Lx.add('STAGLIANI', 'n', 'stagliani, maria, jeune femme en deuil, voile noir', { label: 'Maria Stagliani', npc: true });
      Lx.add('CAMELEON', 'n', 'cameleon, lezard, reptile, tito', { label: 'le caméléon' });
      Lx.add('MANNEQUIN', 'n', 'mannequin, mannequins, buste, bustes, mannequin de couturiere', { label: 'les mannequins' });
      Lx.add('ARMURE', 'n', 'armure, cuirasse, casque, radames', { label: 'l’armure de Radamès' });
      Lx.add('COSTUMES', 'n', 'costumes, costume, robes, perruques, atelier des costumes, couturieres', { label: 'les costumes' });
      Lx.add('COULISSES', 'n', 'coulisses, decors, toiles peintes, cintres, plateau, scene, dessous, trappe, machinerie', { label: 'les coulisses' });
      Lx.add('LOGE', 'n', 'loge, loges, baignoire, quatorze', { label: 'la loge' });
      Lx.add('ARIA', 'x', 'aria, patria, o patria mia, air, chant, voix, chanter, chantait, cantatrice', { label: 'le chant' });
      Lx.add('PREMIERE', 'x', 'premiere, representation, aida, generale, repetition, repetitions, spectacle, rideau', { label: 'la première' });
      Lx.add('ACCIDENTS', 'x', 'accidents, accident, malediction, maudit, maudite, sacs de sable, sac de sable, chute', { label: 'les accidents' });
      Lx.add('DAMIER', 'n', 'damier, eruption, plaques rouges, demangeaisons, ventre, dos', { label: 'l’éruption' });
      Lx.add('FRERES', 'x', 'freres, fratelli, confrerie, secte, culte', { label: 'les Frères' });
      Lx.add('TORSEM', 'n', 'torse, poitrine de pierre, nacre', { label: 'le torse' });
      Lx.add('LIRES', 'x', 'lires, lire italienne, change, changer de l argent, monnaie', { label: 'les lires' });
      Lx.add('MALLEM', 'n', 'malle, caisse, coffre', { label: 'une malle' });
      Lx.add('PEAUM', 'n', 'peau, peaux, epiderme, chair, ecorche', { label: 'la peau' });
      Lx.add('MONTER', 'v', 'monter, monte, montez, montons, gravir', { label: 'monter' });
      Lx.add('GUETTER', 'v', 'guetter, guette, guettez, epier, surveiller', { label: 'guetter' });
      Lx.add('APPROCHER', 'v', 'approcher, approche, approchez, aborder, aborde, abordez', { label: 'aborder' });
      Lx.add('APPELER', 'v', 'interpeller, interpelle, interpellez, apostropher, heler', { label: 'interpeller' });
      Lx.add('LIBERER', 'v', 'liberer, libere, liberez, delivrer, delivre, delivrez, detacher, emmener', { label: 'libérer' });
      Lx.add('SOULEVER', 'v', 'soulever, souleve, soulevez, emporter, emporte, emportez, trainer, charger', { label: 'emporter' });
      LA.lexicon(Lx);
    },

    clues: {
      ARRIVEE: { title: 'Milan, sous la pluie', text: 'Le Simplon-Orient vous a laissé à Milan avec plus d’une heure de retard. Votre billet vaut pour le train qui repart dans trois jours. Smith avait noté : « Milan, un acheteur d’après-guerre. »' },
      DISPARUE: { title: 'La Cavollaro a disparu', text: 'Arrivée à Milan l’avant-veille de votre arrivée, Caterina Cavollaro est sortie de son hôtel vers onze heures du soir, sans manteau, et personne ne l’a revue. La Scala maintient la première d’Aïda : la doublure chantera.' },
      CORRIERE: { title: 'La malédiction du costumier', text: 'Le Corriere parle de la Cavollaro, puis des « accidents » de la Scala : un machiniste blessé par un contrepoids, une couturière qui ne dort plus, et le vieux costumier Fumagalli, mort à l’automne. Les machinistes parlent d’une malédiction venue de Paris avec un lot de costumes.' },
      VOIX: { title: 'La voix de minuit', text: 'À minuit, sous la verrière déserte de la Galleria, une voix de femme a chanté l’air du troisième acte d’Aïda. La voix de Caterina. Elle sortait de la bouche d’un vieil homme maigre, qui portait une bête sur l’épaule.' },
      CAMELEON: { title: 'Le vieil homme au caméléon', text: 'Un vieillard très maigre, très droit, élégant comme un notaire, avec un caméléon sur l’épaule. On le voit au coucher du soleil sur les toits du Duomo, et parfois la nuit.' },
      FACCIA: { title: 'Le commendatore Faccia', text: 'Arturo Faccia, filateur retiré, mécène de la Scala : il a payé la nouvelle Aïda et ne manque pas une répétition, depuis sa loge du deuxième rang. Un vieil homme poli, qui parle de la peau comme d’autres parlent du vin.' },
      NUIT: { title: 'Le soir de la disparition', text: 'Le portier de la Scala a vu Caterina quitter le théâtre le soir où elle a disparu, à onze heures passées, au bras du commendatore Faccia. Une voiture noire les attendait, conduite par son chauffeur, un colosse nommé Benito.' },
      MANNEQUINS: { title: 'Les sept mannequins de Paris', text: 'En 1920, la Scala a racheté le stock d’une couturière de la rue de la Paix qui fermait boutique : des robes, des toiles, et sept mannequins d’osier et de toile. Six sont légers. Le septième pèse le poids d’un homme, et personne n’a jamais pu l’ouvrir.' },
      LOURD: { title: 'Le septième mannequin', text: 'Sous la toile du septième mannequin, quelque chose de dur et de froid, lisse comme la nacre, qui prend la chaleur de la main et ne la rend pas. Il porte l’armure de parade de Radamès, et il entrera en scène au deuxième acte, le soir de la première.' },
      DAMIER: { title: 'Une éruption en damier', text: 'Le lendemain des coulisses, une éruption s’est levée sur votre ventre et votre dos : de petits carrés rouges, réguliers comme un damier, ou comme la trame d’une toile.' },
      ENTREPOT: { title: 'La filature de Greco', text: 'Une filature de soie fermée depuis la guerre, à Greco, au nord de la ville, entre les voies ferrées et les champs. Elle appartient au commendatore Faccia. Son chauffeur y conduit la voiture chaque soir.' },
      CATVIEILLE: { title: 'Caterina', text: 'Dans la filature de Greco, une vieille femme aux cheveux blancs, qui ne sait plus son nom et fredonne l’air d’Aïda sans voix. Ses yeux, ses dents, ses ongles sont ceux d’une femme de trente ans. C’est Caterina.' },
      FRERES: { title: 'Les Frères de la Peau', text: '« I Fratelli della Pelle. » Ils sont plusieurs, ils sont anciens, et ils cherchent eux aussi les morceaux de la statue. Faccia en est un. Il ne sera pas le dernier.' },
      FAUSSE: { title: 'Une Caterina de trop', text: 'La Scala annonce que la Cavollaro est revenue, et qu’elle chantera ce soir. Celle qu’on a vue aux répétitions porte des gants qu’elle n’enlève jamais, ne reconnaît personne, et répète l’air d’Aïda avec une perfection de mécanique.' },
      TORSE: { title: 'Le Torse du Simulacre', text: 'Sous la toile et l’osier du septième mannequin : une poitrine d’homme, sans tête ni membres, lisse et pâle comme la nacre, froide comme une pierre de rivière. Elle pèse plus lourd que la pierre. Deux pièces, maintenant.' },
      FIN_FACCIA: { title: 'La fin de Faccia', text: 'On a retrouvé le commendatore Faccia dans sa filature de Greco, au matin, vidé de son sang par deux petites plaies au cou. Quelqu’un veille sur vous depuis Paris. Il ne fait pas cela par bonté.' }
    },

    checks: {
      ecouter_voix: { skill: 'Écouter', why: 'reconnaître cette voix',
        resolve: function (api, r) { if (r.success || api.flag('ariaEntendue')) { api.say('Vous la connaissez. Vous l’avez entendue dans la voiture-salon du Simplon, une nuit, entre Paris et Lausanne : la voix de Caterina Cavollaro. Il n’y en a pas deux comme elle.'); api.flag('voixReconnue', true); } else api.say('Une voix de femme, immense, souple, qui monte sous la coupole comme une fumée. Vous ne savez pas à qui elle est. Vous savez seulement qu’elle n’a rien à faire là, à cette heure.'); } },
      disc_voix: { skill: 'Discrétion', why: 'suivre le vieil homme sans qu’il vous voie',
        resolve: function (api, r) { if (P.suivreVoix) P.suivreVoix(api, r.success); } },
      psy_tonio: { skill: 'Psychologie', why: 'lire ce que le porteur ne dit pas',
        resolve: function (api, r) { api.say(r.success ? 'Il a regardé par-dessus votre épaule, vers les chemises noires du quai, avant de répondre. Ici, on choisit ses mots devant témoins.' : 'Un porteur bavard, qui aime les pourboires. Rien de plus.'); } },
      biblio_corriere: { skill: 'Bibliothèque', why: 'dépouiller les journaux des derniers mois',
        resolve: function (api, r) {
          if (!r.success) { api.say(api.fresh('corRate', ['Des colonnes de politique, des cours de la soie, des résultats de football. Les accidents de la Scala, s’ils y sont, se cachent bien.', 'Vous vous perdez dans les éditions du soir et du matin, les suppléments, les rectificatifs. Vous ressortez les doigts noirs d’encre.'])); return; }
          api.say('Les faits divers d’abord, puis les échos des théâtres. En octobre, le vieux Fumagalli, chef des costumes de la Scala depuis quarante ans, retrouvé mort dans son atelier, la poitrine griffée jusqu’au sang par ses propres ongles. En novembre, un machiniste blessé par un contrepoids tombé des cintres. En décembre, un incendie dans l’atelier des perruques, vite éteint. Chaque fois, un entrefilet, et le même mot entre guillemets : la « malédiction du costumier ».');
          api.say('Plus loin, dans le carnet mondain, une photographie floue : le commendatore Arturo Faccia remettant un chèque à la Scala « pour une Aïda digne de Verdi ». Un vieil homme maigre, très droit. Sur son épaule, une petite tache sombre que le photographe n’a pas su effacer.');
          api.clue('CORRIERE'); api.flag('facciaNom', true);
        } },
      biblio_faccia: { skill: 'Bibliothèque', why: 'retrouver l’histoire de la famille Faccia',
        resolve: function (api, r) {
          if (!r.success) { api.say('Des annuaires du commerce, des listes d’actionnaires, des généalogies de la noblesse lombarde où les Faccia, roturiers, n’ont pas leur place. Rien.'); return; }
          api.say('Un annuaire des soieries lombardes, réédité tous les dix ans. 1859 : « Filature Faccia, à Greco, fondée par Arturo Faccia. » 1889 : « Arturo Faccia, fils. » 1919 : « Arturo Faccia, fils. » Le même prénom, de père en fils, on le comprend. Ce qu’on comprend moins, ce sont les portraits gravés en tête de chaque notice : le même visage maigre, au même âge, à soixante ans de distance.');
          api.flag('facciaNom', true); apprendre(api, 'mi_greco'); api.clue('ENTREPOT'); api.mythos(1);
          api.check('san_portraits');
        } },
      san_portraits: { skill: 'SAN', label: 'Santé mentale', loss: ['0', '1d2'], why: 'refermer l’annuaire',
        resolve: function (api, r) { api.say(r.success ? 'Un air de famille, un graveur paresseux qui a recopié la même planche. C’est ce que vous vous dites.' : 'Vous refermez l’annuaire, et vous gardez la main posée sur la couverture, comme pour empêcher quelque chose d’en sortir.'); } },
      psy_faccia: { skill: 'Psychologie', why: 'deviner ce que veut ce vieil homme',
        resolve: function (api, r) { api.say(r.success ? 'Il ne vous regarde pas comme on regarde un inconnu. Il vous regarde comme un tailleur regarde une étoffe : la coupe, le grain, ce qu’on pourrait en faire. Et il a faim. Pas de pain.' : 'Un vieil original, poli, un peu précieux, qui aime parler. Vous n’en tirez rien de plus.'); } },
      eval_portraits: { skill: 'Évaluation', why: 'dater la photographie' },
      persuasion_rinaldi: { skill: 'Persuasion', why: 'obtenir que la police vous écoute',
        resolve: function (api, r) { if (P.rinaldiConvaincu) P.rinaldiConvaincu(api, r.success); } },
      credit_patrouille: { skill: 'Crédit', why: 'qu’on vous laisse passer',
        resolve: function (api, r) {
          if (r.success) { api.say('Le chef de bande lit votre nom, deux fois, vous rend le passeport avec une politesse exagérée. « Bonne nuit, signore. Les étrangers de qualité sont les bienvenus en Italie. » Ses camarades s’écartent.'); return; }
          api.say('Il feuillette votre passeport à l’envers, pour rire. Un autre vous prend votre chapeau, le fait tourner, vous le rend. Ils vous laissent passer au bout d’une longue minute, en riant, et vous sentez leurs yeux dans votre dos jusqu’au bout de la rue.'); api.lose(0);
        } },
      esq_patrouille: { skill: 'Esquive', why: 'éviter les coups',
        resolve: function (api, r) {
          if (r.success) { api.say('La matraque siffle là où était votre tête. Vous reculez, les mains ouvertes, et le chef rappelle ses hommes d’un claquement de langue. « Va bene. Une leçon suffit. » Ils s’éloignent en chantant.'); return; }
          api.say('Le premier coup vous prend à l’épaule, le second au flanc. Vous tombez à genoux dans la neige fondue. Ils s’éloignent en chantant, sans même vous fouiller.'); api.hp(-(1 + Math.floor(api.rand() * 3)));
        } }
    },

    ending: { title: 'Fin du chapitre 4 : Milan', text: 'Le Simplon-Orient repart vers Venise.' }
  };

  // ================================================================ les lieux de la ville
  function lookAct(id, texts) { return { id: id, label: 'Regarder autour de vous', idea: 'Regarder autour de vous', verbs: ['EXAMINER', 'FOUILLER'], nouns: ['SALLE'], bare: true, run: function (api) { api.say(api.fresh(id, typeof texts === 'function' ? texts(api) : texts)); } }; }
  P.locations = {
    mi_gare: { name: 'La gare centrale de Milan', art: 'mi_gare',
      enter: function (api, first) { if (!first) api.say(api.fresh('gareMR', ['La gare, sa grande halle de fer noircie, ses quais où l’on crie dans toutes les langues de l’Europe.', 'La gare. Derrière les voies, le chantier de la nouvelle, immobile sous la pluie.'])); },
      things: [{ label: 'Tonio, le porteur', ids: ['TONIO', 'QUELQUUN'] }, { label: 'le chantier de la nouvelle gare', ids: ['GAREMI'] }, { label: 'les chemises noires du quai', ids: ['CHEMISES', 'POLICE'] }, { label: null, ids: ['SALLE', 'TRAIN', 'BAGAGES', 'BOISSON'] }],
      ambient: ['Un train de troisième classe se vide d’un coup : des soldats, des paysannes, des cages à poules.', 'Un milicien en chemise noire arpente le quai, les pouces dans le ceinturon.', 'Un sifflet, un jet de vapeur, et une locomotive s’ébranle vers Venise.'],
      actions: [
        lookAct('mg_look', ['Une halle de fer et de verre noircie par trente ans de fumée, trop petite pour les trains d’aujourd’hui. Au-delà des voies, sur une immense place défoncée, se dresse le squelette de la nouvelle gare : des murs à moitié montés, des colonnes sans toit, des grues immobiles. On dit que ce sera la plus grande gare du monde. Pour l’instant, c’est le plus grand chantier du monde, et il ne bouge plus.', 'Sur le quai, deux carabiniers en bicorne et un jeune homme en chemise noire, un brassard au bras, regardent passer les voyageurs. Le jeune homme regarde surtout les bagages.']),
        { id: 'mg_tonio', label: 'Parler au porteur', ideaAnon: 'Parler au porteur', idea: true, talkTo: 'tonio', verbs: ['PARLER', 'VISITER', 'POLI', 'DONNER', 'COMMANDER'], nouns: ['TONIO', 'QUELQUUN'],
          cond: function (api) { var h = hour(api.s.min); return h >= 6 && h < 22; },
          extra: ['HOTEL', 'HOTELMI', 'GALLERIA', 'SCALA', 'DUOMO', 'DESTINATIONS', 'TAXI', 'CHEMISES', 'TRAIN', 'LIRES', 'CAVOLLARO'], run: function (api, p) { api.talk('tonio', p); } },
        { id: 'mg_change', label: 'Changer de l’argent en lires', idea: true, ideaCond: function (api) { return !api.flag('lires'); }, verbs: ['PRENDRE', 'COMMANDER', 'DONNER'], nouns: ['LIRES', 'ARGENT'], bare: true, time: 10,
          run: function (api) { if (api.flag('lires')) { api.say('Vous avez déjà des lires plein les poches. Elles valent un peu moins que ce matin.'); return; } api.flag('lires', true); api.say('Le changeur du hall compte vos livres deux fois, à la lumière, puis vous rend une épaisse liasse de billets de cent lires, sales et mous comme du linge. « La lire baisse tous les jours, signore. Dépensez-les vite. » Vous vous sentez riche, et vous ne l’êtes pas.'); } },
        { id: 'mg_fiacre', label: 'Prendre un fiacre pour la Galleria', idea: true, ideaCond: function (api) { return !api.s.visited.mi_hotel; }, verbs: ['ALLER', 'PRENDRE', 'COMMANDER'], nouns: ['TAXI', 'GALLERIA', 'HOTELMI', 'HOTEL'], bare: true,
          run: function (api) { api.say('Tonio charge vos bagages sur un fiacre et vous recommande au cocher comme on recommande un parent. Le cheval descend au pas des avenues bordées d’usines et de palais, sous une pluie fine qui hésite à devenir neige ; puis, d’un coup, la place du Duomo, la cathédrale toute blanche, et l’arche immense de la Galleria.'); api.pay(0.05); api.time(20); api.go('mi_galleria'); } },
        { id: 'mg_train', label: 'Monter dans le Simplon-Orient pour Venise', idea: true, ideaCond: function (api) { return P.trainPossible(api); }, verbs: ['PRENDRE', 'ALLER', 'MONTER'], nouns: ['TRAIN', 'VOYAGE', 'BILLETS'], needVerb: true, repeatable: true,
          cond: function (api) { return !!P.trainPossible && P.trainPossible(api); },
          run: function (api) { if (P.monter) P.monter(api); } },
        { id: 'mg_attendre', label: 'Attendre le train au buffet', verbs: ['ATTENDRE', 'BOIRE', 'ASSEOIR'], nouns: ['TRAIN', 'BOISSON', 'HEURE'], repeatable: true,
          cond: function (api) { return P.trainRetard && P.trainRetard(api); },
          run: function (api) { if (P.attendreTrain) P.attendreTrain(api); } }
      ] },
    mi_galleria: { name: 'La Galleria Vittorio Emanuele', art: 'mi_galleria',
      enter: function (api, first) {
        if (first) { api.say('La Galleria : une rue couverte d’une verrière immense, en croix, haute comme une nef, qui relie la place du Duomo à celle de la Scala. Des mosaïques au sol, des cafés aux lustres allumés en plein jour, des libraires, des chapeliers, et au centre, sous la coupole, un octogone où tout Milan se croise et se regarde. Sous les pieds, sur la mosaïque, un petit taureau dont les passants écrasent les parties en tournant sur un talon, pour la chance.'); return; }
        api.say(api.fresh('galR', nuit(api) && hour(api.s.min) >= 23 || hour(api.s.min) < 6 ? ['La Galleria déserte. Les cafés ont rentré leurs chaises ; seule une lampe brille encore sous la coupole, et votre pas résonne jusqu’aux verrières.'] : ['La Galleria, ses cafés, ses lustres, sa foule en chapeau.', 'Sous la verrière, la lumière tombe grise et égale, comme dans une serre.']));
      },
      things: [{ label: 'l’octogone, sous la coupole', ids: ['GALLERIA', 'SALLE'] }, { label: 'un café', ids: ['BOISSON', 'TABLE', 'JOURNAL'] }, { label: 'l’hôtel de l’Octogone', ids: ['HOTELMI', 'HOTEL'] }, { label: null, ids: ['QUELQUUN', 'CHEMISES'] }],
      ambient: ['Un vendeur de journaux crie le nom de la Cavollaro, puis celui de Mussolini, sur le même ton.', 'Des étudiants tournent sur le taureau de la mosaïque, en riant.', 'La pluie tambourine sur la verrière, très haut au-dessus de vous.'],
      actions: [
        lookAct('ga_look', function (api) { var h = hour(api.s.min); return h >= 23 || h < 6 ? ['Plus personne. La verrière est noire ; on devine la pluie dessus, et au-delà rien. Les vitrines éteintes vous renvoient votre reflet, en double, en triple, sous les arcades.'] : ['Sous la coupole, des messieurs en pardessus parlent affaires, des dames montrent leurs fourrures, des officiers montrent leurs médailles. Un groupe de jeunes gens en chemise noire passe en chantant, et les conversations baissent d’un ton, puis reprennent.', 'Au sol, dans la mosaïque, les armes des grandes villes d’Italie. Au-dessus, sur les lunettes de la coupole, l’Europe, l’Asie, l’Afrique, l’Amérique, peintes en grand. L’Afrique a les traits d’une reine égyptienne. La Scala n’est pas loin.']; }),
        { id: 'ga_cafe', label: 'Prendre un café sous la verrière', idea: true, ideaCond: function (api) { return !api.flag('cafeGal') && hour(api.s.min) >= 7 && hour(api.s.min) < 23; }, verbs: ['BOIRE', 'MANGER', 'COMMANDER', 'ASSEOIR'], nouns: ['BOISSON', 'TABLE', 'JOURNAL'], bare: true, repeatable: true, time: 25,
          cond: function (api) { var h = hour(api.s.min); return h >= 7 && h < 23; },
          run: function (api) {
            api.pay(0.04);
            if (!api.flag('cafeGal')) { api.flag('cafeGal', true); api.say('Un café sous la verrière : des banquettes de velours rouge, des miroirs, un garçon en veste blanche qui vous sert un espresso et un petit verre d’un apéritif rouge et amer que vous n’avez pas demandé. Aux tables voisines, on ne parle que de la Cavollaro.'); api.say('« Enlevée, dit une dame. Par un prince russe. » « Un prince russe, à Milan ? répond son mari. Par un ténor, plutôt. Ils sont tous jaloux d’elle. » Un vieux monsieur, à la table d’à côté, ne dit rien, et vous regarde.'); P.disparition(api); return; }
            api.say(api.fresh('cafeGalR', ['Un autre espresso. Le garçon vous reconnaît, et vous apporte le Corriere sans un mot.', 'Vous regardez passer la foule, de l’autre côté des miroirs.']));
          } },
        { id: 'ga_journal', label: 'Acheter le Corriere', idea: true, ideaCond: function (api) { return !api.flag('corriere'); }, verbs: ['PRENDRE', 'EXAMINER', 'LIREL', 'COMMANDER'], nouns: ['JOURNAL'], repeatable: true, time: 15,
          cond: function (api) { var h = hour(api.s.min); return h >= 6 && h < 22; },
          run: function (api) { api.pay(0.01); P.lireCorriere(api); } },
        { id: 'ga_hotel', label: 'Entrer à l’hôtel de l’Octogone', verbs: ['ALLER', 'VISITER'], nouns: ['HOTELMI', 'HOTEL', 'CHAMBRE'], bare: true, repeatable: true,
          run: function (api) { api.go('mi_hotel'); } },
        { id: 'ga_minuit', label: 'Attendre minuit sous la coupole', idea: 'Attendre minuit sous la coupole', ideaCond: function (api) { return (api.has('VOIX') || api.sait('VOIX')) && !api.flag('voixSuivie') && P.minuitPossible(api); }, verbs: ['ATTENDRE', 'GUETTER', 'CACHER'], nouns: ['ARIA', 'GALLERIA', 'HEURE'], repeatable: true,
          cond: function (api) { return P.minuitPossible(api) && (api.has('VOIX') || api.sait('VOIX')); },
          run: function (api) { api.say('Vous vous postez dans l’ombre d’une arcade, en face de l’octogone. Les cafés ferment un à un ; le dernier garçon éteint le dernier lustre. La pluie, sur la verrière. Les horloges de la ville sonnent minuit, l’une après l’autre, sans se mettre d’accord.'); api.s.min = Math.max(api.s.min, P.prochainMinuit(api)); api.s.tick = 0; P.voixMinuit(api, true); } }
      ] },
    mi_hotel: { name: 'L’hôtel de l’Octogone', art: 'mi_hotel',
      enter: function (api, first) {
        if (first) { P.arriveeHotel(api); return; }
        api.say(api.fresh('hotMR', ['Le hall de l’hôtel, ses colonnes de faux marbre, son portier en livrée prune.', 'Votre chambre donne sur la Galleria : on voit la verrière de l’intérieur, comme le ventre d’une baleine.', 'Ottone vous tend votre clé avant que vous l’ayez demandée.']));
      },
      things: [{ label: 'Ottone, le concierge', ids: ['OTTONE', 'RECEPTION', 'QUELQUUN'] }, { label: 'la suite de Caterina', ids: ['CAVOLLARO', 'CHAMBRE'] }, { label: 'la fenêtre sur la Galleria', ids: ['FENETRE', 'GALLERIA'] }, { label: null, ids: ['SALLE', 'LAMPE', 'PORTE', 'TABLE', 'HOTEL', 'HOTELMI', 'JOURNAL'] }],
      ambient: ['Un groom passe avec un bouquet de roses trop grand pour lui.', 'Au salon, un monsieur joue Verdi au piano, mal, avec ferveur.', 'L’ascenseur descend, s’ouvre sur personne, et remonte.'],
      actions: [
        lookAct('mh_look', ['Une chambre haute de plafond, tendue de soie jaune, avec un lit à baldaquin et un lavabo de marbre veiné. La fenêtre donne sur l’intérieur de la Galleria : en bas, la foule ; en face, d’autres fenêtres ; au-dessus, la verrière.', 'Le hall : des palmiers, des miroirs, une grande photographie de la Scala, et sous le comptoir de la réception, un gros registre où la police vient lire les noms chaque matin.']),
        { id: 'mh_ottone', label: 'Parler au concierge', ideaAnon: 'Parler au concierge', idea: true, talkTo: 'ottone', verbs: ['PARLER', 'VISITER', 'POLI', 'DONNER', 'COMMANDER'], nouns: ['OTTONE', 'RECEPTION', 'QUELQUUN'],
          extra: ['CHAMBRE', 'CAVOLLARO', 'JOURNAL', 'PREMIERE', 'SCALA', 'DESTINATIONS', 'TAXI', 'PASSEPORT', 'ARIA', 'BRERA', 'QUESTURA'], run: function (api, p) { api.talk('ottone', p); } },
        { id: 'mh_suite', label: 'Visiter la suite de Caterina', idea: true, ideaCond: function (api) { return api.sait('DISPARUE') && !api.flag('suiteVue'); }, verbs: ['EXAMINER', 'FOUILLER', 'VISITER', 'ALLER'], nouns: ['CAVOLLARO', 'CHAMBRE'], repeatable: true,
          cond: function (api) { return api.sait('DISPARUE'); },
          run: function (api) { if (P.suite) P.suite(api); } },
        { id: 'mh_fenetre', label: 'Regarder par la fenêtre', verbs: ['EXAMINER', 'OUVRIR'], nouns: ['FENETRE', 'GALLERIA'],
          run: function (api) { var h = hour(api.s.min); api.say(h >= 23 || h < 6 ? 'La Galleria, en bas, est vide. Une seule lampe brille sous la coupole, au-dessus de l’octogone, comme un projecteur sur une scène où personne n’est encore entré.' : nuit(api) ? 'En bas, les derniers promeneurs, les derniers fiacres devant l’arche. Les lustres des cafés s’éteignent un à un.' : 'En bas, la foule, les chapeaux, les parapluies qu’on referme en entrant sous la verrière. En face, à une fenêtre, une femme de chambre secoue un tapis.'); } },
        { id: 'mh_dormir', label: 'Dormir', idea: true, ideaCond: function (api) { var h = hour(api.s.min); return h >= 22 || h < 5; }, verbs: ['DORMIR', 'ATTENDRE'], nouns: ['CHAMBRE', 'HEURE'], bare: true, repeatable: true,
          run: function (api) { P.dormir(api); } },
        { id: 'mh_attendre', label: 'Attendre le soir', verbs: ['ATTENDRE'], nouns: ['HEURE'], repeatable: true,
          cond: function (api) { return hour(api.s.min) < 17; },
          run: function (api) { api.say(api.fresh('attSoirM', ['Vous écrivez des lettres que vous n’enverrez pas, vous relisez votre carnet, vous écoutez la Galleria monter jusqu’à votre fenêtre. Le jour baisse.', 'Une sieste sans sommeil, un thé au salon, le piano de Verdi. Puis le soir.'])); api.s.min = day(api.s.min) * D + 17 * 60 + 15; api.s.tick = 0; } },
        { id: 'mh_malle', label: 'Acheter une malle au concierge', verbs: ['PRENDRE', 'COMMANDER', 'DONNER'], nouns: ['MALLEM'], bare: true,
          cond: function (api) { return (api.item(MANNEQUIN) || api.item(TORSE)) && !api.item(MALLE); },
          run: function (api) { if (!api.pay(0.3)) { api.say('Ottone a une malle à vendre, cerclée de fer, solide. Elle coûte plus que vous n’avez.'); return; } api.take(MALLE); api.say('Ottone fait monter de la cave une malle cerclée de fer, aux coins de cuivre, qui a fait le tour du monde avec un ténor. Il ne vous demande pas ce que vous voulez y mettre. « Au départ, signore, la douane l’ouvrira. La douane ouvre tout ce qui sort d’Italie. »'); } }
      ] },
    mi_duomo: { name: 'Le Duomo', art: 'mi_duomo',
      enter: function (api, first) {
        if (first) { api.say('Le Duomo : une montagne de marbre blanc taillée en dentelle, hérissée de flèches, de pinacles, de statues par milliers. Dedans, la nuit en plein jour : des piliers comme des troncs, des vitraux sombres, l’odeur froide de l’encens et de la pierre mouillée. Quelques vieilles prient. Au fond, un escalier et un écriteau : « Ai terrazzi ». Les toits.'); return; }
        api.say(api.fresh('duoR', ['La nef du Duomo, ses piliers, sa pénombre.', 'Le Duomo. Vos pas s’y perdent avant d’arriver jusqu’à vous.']));
      },
      things: [{ label: 'le sacristain', ids: ['SACRISTAIN', 'QUELQUUN'] }, { label: 'l’escalier des toits', ids: ['TOITS', 'ESCALIER'] }, { label: null, ids: ['SALLE', 'DUOMO', 'EGLISE', 'LAMPE'] }],
      ambient: ['Une vieille femme allume un cierge, puis un deuxième, puis un troisième.', 'Très haut, sous les voûtes, un pigeon s’est égaré. On l’entend battre des ailes.', 'L’orgue s’essaie, une note, puis se tait.'],
      actions: [
        lookAct('md_look', ['Cinq nefs, cinquante-deux piliers, et sur chaque chapiteau des saints grandeur nature qui regardent en bas. Dans le transept, une statue d’écorché, saint Barthélemy, qui porte sa propre peau sur les épaules comme un châle. Les fidèles passent devant sans la regarder. Vous, vous la regardez.', 'Au-dessus du chœur, une petite lampe rouge signale un clou de la Croix, dit-on, qu’on descend une fois l’an. Le reste du temps, il veille.']),
        { id: 'md_sacristain', label: 'Parler au sacristain', ideaAnon: 'Parler au sacristain', idea: true, talkTo: 'sacristain', verbs: ['PARLER', 'POLI', 'DONNER'], nouns: ['SACRISTAIN', 'QUELQUUN'],
          extra: ['TOITS', 'DUOMO', 'CAMELEON', 'QUELQUUN'], run: function (api, p) { api.talk('sacristain', p); } },
        { id: 'md_barthelemy', label: 'Regarder la statue de l’écorché', verbs: ['EXAMINER'], nouns: ['DUOMO', 'TORSEM'],
          run: function (api) { api.say('Saint Barthélemy, apôtre, écorché vif. Le sculpteur l’a montré debout, tous ses muscles à nu, chaque tendon, chaque veine, et sa peau jetée sur l’épaule comme un vêtement qu’on vient d’enlever. Le visage de la peau pend dans son dos, vide, les yeux fermés. Il a l’air calme. Il a l’air d’attendre qu’on lui rende quelque chose.'); if (api.pieces().length && !api.flag('barthelemy')) { api.flag('barthelemy', true); api.say('Dans votre valise, à l’hôtel, la pièce que vous portez depuis Poissy. Vous y pensez, devant cette statue, sans savoir pourquoi.'); } } },
        { id: 'md_monter', label: 'Monter sur les toits', idea: true, ideaCond: function (api) { return !api.s.visited.mi_toits || (api.sait('CAMELEON') && !api.flag('facciaVu')); }, verbs: ['ALLER', 'MONTER', 'VISITER'], nouns: ['TOITS', 'ESCALIER'], bare: true, repeatable: true,
          run: function (api) { if (P.monterToits) P.monterToits(api); } }
      ] },
    mi_toits: { name: 'Sur les toits du Duomo', art: 'mi_toits',
      enter: function (api, first) { if (P.toits) P.toits(api, first); },
      things: [{ label: 'la forêt des flèches', ids: ['TOITS', 'DUOMO'] }, { label: 'la ville en bas', ids: ['FENETRE', 'DESTINATIONS'] }, { label: null, ids: ['SALLE', 'QUELQUUN', 'FACCIA', 'CAMELEON', 'BENITO'] }],
      ambient: ['Le vent passe entre les pinacles avec un bruit d’orgue lointain.', 'Un pigeon se pose sur l’épaule d’un saint, et repart.', 'En bas, un tramway sonne, minuscule.'],
      actions: [
        lookAct('mt_look', ['Une forêt de marbre : cent trente-cinq flèches, et sur chacune une statue, et au sommet de la plus haute, dorée, minuscule, la Madonnina qui regarde la ville. On marche sur les toits en pente douce, entre des balustrades ajourées comme des broderies. En bas, les toits rouges de Milan, les cheminées, et très loin au nord, quand le brouillard le permet, la ligne blanche des Alpes.', 'Toutes les statues regardent vers l’extérieur, vers la ville. Toutes, sauf une, sur un pinacle du côté nord, tournée vers l’intérieur du toit. Elle a les mains jointes, et pas de visage : le temps le lui a mangé.']),
        { id: 'mt_faccia', label: 'Aborder le vieil homme', idea: true, talkTo: 'faccia', verbs: ['PARLER', 'POLI', 'PSY', 'APPROCHER'], nouns: ['FACCIA', 'CAMELEON', 'QUELQUUN'],
          cond: function (api) { return P.facciaSurLeToit && P.facciaSurLeToit(api); },
          extra: ['CAMELEON', 'CAVOLLARO', 'ARIA', 'PREMIERE', 'TOIMEME', 'PEAUM', 'BRAS', 'SIMULACRE', 'DUOMO', 'MILAN'], run: function (api, p) { api.talk('faccia', p); } },
        { id: 'mt_descendre', label: 'Redescendre', verbs: ['ALLER', 'DESCENDRE'], nouns: ['ESCALIER', 'DUOMO'], bare: true, repeatable: true,
          run: function (api) { if (api.s.talk) api.endTalk(false); api.say('Vous redescendez les marches étroites, en spirale, dans la pierre froide.'); api.time(10); api.go('mi_duomo', true); } }
      ] },
    mi_brera: { name: 'La bibliothèque de Brera', art: 'mi_brera',
      enter: function (api, first) {
        if (first) { api.say('Le palais de Brera : une cour à arcades, deux étages de colonnes, et au centre, en bronze, un Napoléon nu qui tient une Victoire dans sa main comme on tient un oiseau. La bibliothèque est à l’étage : des salles boisées jusqu’au plafond, des échelles, des lecteurs en manteau, car on ne chauffe guère. Au bureau du prêt, une jeune femme à lunettes classe des fiches.'); return; }
        api.say(api.fresh('breR', ['Les salles boisées de Brera, leurs échelles, leurs lecteurs en manteau.', 'Mlle Valli lève les yeux de ses fiches et vous fait un petit signe.']));
      },
      things: [{ label: 'Mlle Valli, au bureau du prêt', ids: ['VALLI', 'QUELQUUN'] }, { label: 'les collections de journaux', ids: ['JOURNAL'] }, { label: null, ids: ['SALLE', 'LIVRE', 'TABLE', 'BRERA'] }],
      ambient: ['Une page qu’on tourne, quelque part, très lentement.', 'Un lecteur tousse, et dix autres le regardent.', 'Une échelle grince sur son rail.'],
      actions: [
        lookAct('mb_look', ['Des milliers de reliures de cuir, des globes, des pupitres. Au mur, sous verre, une carte de la Lombardie de 1700, où Milan est une étoile et Greco un hameau perdu dans les mûriers.', 'Des étudiants, des abbés, un vieil homme qui recopie un manuscrit à la loupe, une dame qui lit un roman français en cachette d’un dictionnaire.']),
        { id: 'mb_valli', label: 'Parler à la bibliothécaire', ideaAnon: 'Parler à la bibliothécaire', idea: true, talkTo: 'valli', verbs: ['PARLER', 'POLI', 'DONNER'], nouns: ['VALLI', 'QUELQUUN'],
          extra: ['JOURNAL', 'LIVRE', 'FACCIA', 'ACCIDENTS', 'SCALA', 'CAMELEON'], run: function (api, p) { api.talk('valli', p); } },
        { id: 'mb_journaux', label: 'Dépouiller les journaux des derniers mois', idea: true, ideaCond: function (api) { return !api.has('CORRIERE'); }, verbs: ['FOUILLER', 'LIREL', 'EXAMINER'], nouns: ['JOURNAL', 'ACCIDENTS', 'SCALA'], repeatable: true, time: 60,
          run: function (api) { if (api.has('CORRIERE')) { api.say('Vous avez déjà lu tout ce que les journaux disaient des accidents de la Scala.'); return; } api.check('biblio_corriere'); } },
        { id: 'mb_faccia', label: 'Chercher l’histoire de la famille Faccia', idea: true, ideaCond: function (api) { return api.sait('FACCIA') && !api.flag('portraitsVus'); }, verbs: ['FOUILLER', 'LIREL', 'EXAMINER'], nouns: ['FACCIA', 'LIVRE'], repeatable: true, time: 60,
          cond: function (api) { return api.sait('FACCIA'); },
          run: function (api) { if (api.flag('portraitsVus')) { api.say('Les portraits de l’annuaire. Vous n’avez pas envie de les revoir.'); return; } var n = api.count('fac'); if (n >= 3) { api.say('Vous avez retourné toutes les étagères du commerce lombard. Il faudrait une autre piste.'); return; } api.check('biblio_faccia'); } }
      ] },
    mi_questura: { name: 'La questure', art: 'mi_questura',
      enter: function (api, first) {
        if (first) { api.say('La questure, via Fatebenefratelli : une caserne grise, des escaliers usés, des bancs où l’on attend. Sur les murs, un crucifix, un portrait du roi, et depuis peu, sous le roi, un portrait plus grand d’un homme au menton carré. Dans le couloir, deux jeunes gens en chemise noire plaisantent avec les agents comme avec des collègues.'); return; }
        api.say(api.fresh('quesR', ['La questure, ses bancs, ses chemises noires dans le couloir.', 'Un planton vous reconnaît, et soupire.']));
      },
      things: [{ label: 'le commissaire Rinaldi', ids: ['RINALDI', 'POLICE', 'QUELQUUN'] }, { label: 'les chemises noires du couloir', ids: ['CHEMISES'] }, { label: null, ids: ['SALLE', 'PORTE', 'TABLE', 'PASSEPORT'] }],
      ambient: ['Une machine à écrire, quelque part, s’arrête et repart.', 'Un homme menotté traverse le couloir, la tête basse.', 'On rit, dans le couloir. Un rire de caserne.'],
      actions: [
        lookAct('mq_look', ['Un bureau encombré de dossiers ficelés, une carte de Milan piquée d’épingles, un poêle qui fume. Sur une chaise, un fez noir à gland oublié par un visiteur.', 'Au mur, une affiche : les armes à feu doivent être déclarées dans les quarante-huit heures. Les contrevenants seront punis. Le mot « punis » est souligné à la main.']),
        { id: 'mq_rinaldi', label: 'Demander à parler au commissaire', idea: true, talkTo: 'rinaldi', verbs: ['PARLER', 'POLI', 'DEPOSER', 'PERSUADER'], nouns: ['RINALDI', 'POLICE', 'QUELQUUN'],
          cond: function (api) { var h = hour(api.s.min); return h >= 8 && h < 20; },
          extra: ['CAVOLLARO', 'FACCIA', 'PASSEPORT', 'ARME', 'CHEMISES', 'ENTREPOT', 'BENITO'], run: function (api, p) { api.talk('rinaldi', p); } },
        { id: 'mq_declarer', label: 'Déclarer votre arme', verbs: ['DEPOSER', 'DONNER', 'UTILISER'], nouns: ['ARME'],
          cond: function (api) { return P.arme(api) && !api.flag('armeDeclaree'); },
          run: function (api) { api.flag('armeDeclaree', true); api.time(40); api.say('Un formulaire en trois exemplaires, un timbre fiscal, une heure d’attente, et un agent qui recopie le numéro de votre arme avec une lenteur de copiste. On vous rend un papier tamponné. « Gardez-le sur vous. Toujours. »'); } }
      ] },
    mi_greco: { name: 'La filature de Greco', art: 'mi_greco',
      enter: function (api, first) { if (P.grecoDehors) P.grecoDehors(api, first); },
      things: [{ label: 'la filature', ids: ['ENTREPOT', 'PORTE'] }, { label: 'les fenêtres', ids: ['FENETRE'] }, { label: null, ids: ['SALLE', 'QUELQUUN', 'BENITO'] }],
      ambient: ['Un train de marchandises passe sur le remblai, interminable.', 'Un chien aboie, loin, dans une ferme.', 'Le vent fait battre une tôle, quelque part sur le toit.'],
      actions: [
        lookAct('mgr_look', ['Une longue bâtisse de brique, à trois étages, aux fenêtres hautes et étroites dont la moitié sont murées. Une cheminée carrée, éteinte. Une enseigne peinte sur le pignon, à moitié effacée : « FILANDA FACCIA · SETE ». Entre la route et la porte, une cour boueuse où une voiture a laissé des traces fraîches.', 'Derrière la filature, des mûriers taillés court, des champs nus, et le remblai du chemin de fer. Aucune maison à moins de cinq cents mètres.'])
      ] }
  };

  // ================================================================ l'arrivée, l'hôtel, la disparition
  P.disparition = function (api) {
    if (api.flag('disparueSue')) return;
    api.flag('disparueSue', true); api.clue('DISPARUE');
  };
  P.arriveeHotel = function (api) {
    api.say('L’hôtel de l’Octogone occupe deux étages au-dessus des arcades, au cœur même de la Galleria. Un hall à colonnes de faux marbre, des palmiers, un portier en livrée prune, et derrière un comptoir d’acajou, un concierge à moustaches cirées qui vous regarde arriver comme on regarde arriver une mauvaise nouvelle.');
    if (amis(api)) {
      api.npc('ottone', 'Il lit votre nom sur le registre, deux fois, et pâlit. « Les amis de la signora Cavollaro. Elle a retenu vos chambres par télégramme, depuis Lausanne. Elle a tout payé d’avance. » Il pose les deux clés sur le comptoir, très doucement. « Vous ne savez pas ? Personne ne vous a dit ? »');
      api.flag('chambres', true);
    } else {
      api.npc('ottone', '« Une chambre, signore ? Avec la première d’Aïda, tout Milan est plein. » Il consulte son registre, longuement. « Il me reste une chambre sur la Galleria. Elle était retenue pour une dame, mais la dame… » Il hésite. « La dame ne viendra plus la prendre. »');
      api.pay(0.4); api.flag('chambres', true);
    }
    api.npc('ottone', 'Il baisse la voix, bien qu’il n’y ait personne. « La signora Cavollaro a disparu. Avant-hier soir. Elle est sortie vers onze heures, sans manteau, sans chapeau, en disant qu’elle allait prendre l’air dans la Galleria. On ne l’a pas revue. La police est venue, les journalistes sont venus. Sa suite est restée telle qu’elle l’a laissée. »');
    P.disparition(api);
    api.arrive('ottone');
  };
  P.lireCorriere = function (api) {
    if (!api.flag('corriere')) {
      api.flag('corriere', true); api.time(10);
      api.say('Le Corriere della Sera, à la une : « LA CAVOLLARO INTROUVABLE ». Vous déchiffrez l’essentiel avec votre italien de collège. Arrivée l’avant-veille, la soprano a quitté son hôtel de la Galleria vers vingt-trois heures et n’a plus été revue. La questure n’exclut ni la fugue ni l’enlèvement. La Scala maintient la première d’Aïda, après-demain soir ; sa doublure, la jeune Ornella Sarti, chantera le rôle.');
      api.say('Plus bas, un écho moqueur : la « malédiction du costumier » frappe encore la Scala. Depuis l’automne, un machiniste blessé, un atelier qui brûle, et la mort du vieux costumier Fumagalli. Les machinistes accusent un lot de costumes achetés à Paris, et refusent de travailler seuls la nuit.');
      P.disparition(api); api.flag('accidentsSus', true);
      return;
    }
    if (jr(api) >= 3 && P.journalDepart) { P.journalDepart(api); return; }
    if (jr(api) >= 2 && P.journalPremiere) { P.journalPremiere(api); return; }
    api.say(api.fresh('corR', ['Le Corriere du jour. La Cavollaro, toujours introuvable ; la première, toujours maintenue ; Mussolini, toujours en première page.', 'Vous relisez l’article sur la Scala. Il ne dit rien de plus que la première fois.']));
  };
  P.dormir = function (api) {
    var h = hour(api.s.min);
    if (api.flag('voixAttente')) { var mv = P.actionsVoix.filter(function (a) { return a.id === 'mv_dormir'; })[0]; mv.run(api); return; }
    if (h >= 7 && h < 21 && api.flag('dormiJ') === day(api.s.min)) { api.say('Vous vous allongez, tout habillé{e}, et vous regardez le plafond. Le sommeil ne vient pas en plein jour.'); api.time(30); return; }
    // la nuit : on dort jusqu'au matin, sauf si minuit nous réveille (la voix de la Galleria)
    var m = api.s.min, mi = P.prochainMinuit(api);
    if (mi > m && mi - m <= 4 * 60 && P.voixCetteNuit(api, mi)) {
      api.say('Vous vous couchez. Le lit est trop grand, trop mou, et la Galleria ne dort jamais tout à fait.');
      api.s.min = mi; api.s.tick = 0; P.voixMinuit(api, false); return;
    }
    api.flag('dormiJ', day(api.s.min));
    var reveil = (h >= 21 || h < 7) ? (h >= 21 ? day(m) + 1 : day(m)) * D + 7 * 60 + 30 : m + 120;
    api.say(api.fresh('dormirM', ['Vous dormez d’un sommeil épais, sans rêves, ou dont vous ne gardez rien.', 'Vous vous réveillez plusieurs fois, persuadé{e} d’avoir entendu chanter. Ce n’était que le vent sous la verrière.']));
    api.s.min = reveil; api.s.tick = 0;
    if (P.auReveil) P.auReveil(api);
  };

  // ================================================================ la voix de minuit
  // Chaque nuit, à minuit, le vieil homme vient chanter sous la coupole avec la voix qu'il a volée.
  // Deux nuits : celle de l'arrivée, et la suivante. La nuit de la première, il chante à la Scala.
  P.prochainMinuit = function (api) { return (day(api.s.min) + (mn(api) < 60 ? 0 : 1)) * D; };
  P.voixCetteNuit = function (api, mi) { var n = day(mi) - j0(api); return (n === 1 || n === 2) && !api.flag('voix' + n) && !api.flag('caterinaRendue'); };
  P.minuitPossible = function (api) { var m = mn(api), mi = P.prochainMinuit(api); return (m >= 21 * 60 || m < 40) && P.voixCetteNuit(api, mi); };
  P.voixMinuit = function (api, guet) {
    var n = day(api.s.min) - j0(api);
    api.flag('voix' + n, true);
    if (!guet) { api.say('Vous vous réveillez d’un coup, sans savoir pourquoi. La chambre est noire. Puis vous l’entendez : une voix de femme, en bas, sous la verrière. Elle chante.'); api.chips([{ label: 'Descendre dans la Galleria', action: 'mv_descendre' }, { label: 'Écouter depuis la fenêtre', action: 'mv_fenetre' }, { label: 'Vous rendormir', action: 'mv_dormir' }]); api.flag('voixAttente', true); return; }
    P.scenevoix(api);
  };
  P.scenevoix = function (api) {
    api.flag('voixAttente', false); api.flag('voixEntendue', true);
    api.go('mi_galleria', true);
    api.say('La Galleria est vide. La lampe de l’octogone éclaire la mosaïque, le taureau, les armes des villes. Et au centre, sous la coupole, un homme se tient debout, la tête un peu renversée.');
    api.say('C’est un vieillard, très maigre, très droit, en pardessus noir et chapeau de feutre. Il chante. « O patria mia, mai più ti rivedrò… » Une voix de femme, immense, souple, qui monte dans le noir de la verrière comme une fumée. Elle sort de sa bouche. Elle ne peut pas sortir de cette bouche.');
    api.say('Sur son épaule, quelque chose bouge : un petit animal vert, au dos crénelé, qui tourne vers vous un œil, puis l’autre, chacun de son côté.');
    if (!api.flag('voixReconnue')) api.check('ecouter_voix');
    api.flag('cameleonVu', true); api.clue('VOIX'); api.clue('CAMELEON');
    api.chips([{ label: 'Le suivre', action: 'mv_suivre' }, { label: 'L’interpeller', action: 'mv_appeler' }, { label: 'Rester dans l’ombre', action: 'mv_rester' }]);
    if (!api.flag('sanVoix')) { api.flag('sanVoix', true); api.check('san_voix'); }
  };
  P.checks.san_voix = { skill: 'SAN', label: 'Santé mentale', loss: ['0', '1d4'], why: 'entendre cette voix sortir de cette bouche',
    resolve: function (api, r) { api.say(r.success ? 'Un ventriloque. Un phonographe caché sous le manteau. Il y a une explication. Vous la trouverez demain.' : 'Vos genoux vous trahissent. Vous vous retenez à une colonne, et le marbre est froid comme une main.'); } };
  P.suivreVoix = function (api, ok) {
    api.flag('voixSuivie', true);
    api.say('Le chant s’arrête net, au milieu d’une phrase. Le vieil homme referme la bouche, ajuste son chapeau, et s’en va vers l’arche de la place de la Scala, sans se presser.');
    if (!ok) { api.say('Vous le suivez de loin. Il ne se retourne pas. Sous l’arche, il s’arrête, et sans tourner la tête, il soulève son chapeau, pour vous. Puis il sort sur la place, et quand vous y arrivez, il n’y a plus qu’une voiture noire qui s’éloigne sous la pluie, tous feux éteints.'); api.time(10); return; }
    api.say('Vous le suivez d’arcade en arcade. Sur la place de la Scala, une voiture noire attend, moteur tournant. Un colosse en casquette de chauffeur lui ouvre la portière ; le vieil homme lui caresse la joue, comme à un enfant. « Andiamo, Benito. » La voiture démarre, tourne au coin de la Scala, et prend vers le nord.');
    api.flag('benitoVu', true); api.flag('voitureVue', true); api.time(10);
  };
  P.actionsVoix = [
    { id: 'mv_descendre', label: 'Descendre dans la Galleria', verbs: ['ALLER', 'DESCENDRE'], nouns: ['GALLERIA', 'ARIA'], repeatable: true,
      cond: function (api) { return !!api.flag('voixAttente'); }, run: function (api) { api.say('Vous enfilez votre manteau sur vos vêtements de nuit, et vous descendez l’escalier de service, pieds nus dans vos chaussures. Le portier de nuit dort sur sa chaise. La voix monte toujours.'); P.scenevoix(api); } },
    { id: 'mv_fenetre', label: 'Écouter depuis la fenêtre', verbs: ['ECOUTER', 'EXAMINER', 'OUVRIR'], nouns: ['FENETRE', 'ARIA'], repeatable: true,
      cond: function (api) { return !!api.flag('voixAttente'); },
      run: function (api) {
        api.flag('voixAttente', false); api.flag('voixEntendue', true); api.flag('cameleonVu', true);
        api.say('Vous ouvrez la fenêtre. En bas, sous la lampe de l’octogone, un vieil homme maigre, seul, la tête renversée, chante d’une voix de femme : « O patria mia… » La voix monte jusqu’à vous, immense, et passe à travers vous. Sur son épaule, quelque chose de vert remue.');
        if (!api.flag('voixReconnue')) api.check('ecouter_voix');
        api.say('Le chant s’arrête net. Le vieil homme lève la tête vers les fenêtres de l’hôtel, vers la vôtre, et soulève son chapeau. Puis il s’en va.');
        api.clue('VOIX'); api.clue('CAMELEON');
        if (!api.flag('sanVoix')) { api.flag('sanVoix', true); api.check('san_voix'); }
      } },
    { id: 'mv_dormir', label: 'Vous rendormir', verbs: ['DORMIR'], nouns: ['CHAMBRE'], repeatable: true,
      cond: function (api) { return !!api.flag('voixAttente'); },
      run: function (api) { api.flag('voixAttente', false); api.flag('voixRumeur', true); api.say('Vous enfoncez la tête dans l’oreiller. La voix monte, monte, et s’arrête net, au milieu d’une phrase. Vous restez longtemps les yeux ouverts dans le noir, à attendre la suite. Elle ne vient pas.'); api.s.min = day(api.s.min) * D + 7 * 60 + 30; api.s.tick = 0; api.flag('dormiJ', day(api.s.min)); if (P.auReveil) P.auReveil(api); } },
    { id: 'mv_suivre', label: 'Suivre le vieil homme', verbs: ['SUIVRE'], nouns: ['QUELQUUN', 'CAMELEON', 'FACCIA'], repeatable: true,
      cond: function (api) { return !!api.flag('voixEntendue') && !api.flag('voixSuivie') && api.s.loc === 'mi_galleria' && mn(api) < 90; },
      run: function (api) { api.check('disc_voix'); } },
    { id: 'mv_appeler', label: 'Interpeller le vieil homme', verbs: ['PARLER', 'APPELER', 'CRIER'], nouns: ['QUELQUUN', 'CAMELEON', 'FACCIA'], repeatable: true,
      cond: function (api) { return !!api.flag('voixEntendue') && !api.flag('voixSuivie') && api.s.loc === 'mi_galleria' && mn(api) < 90; },
      run: function (api) { api.flag('voixSuivie', true); api.say('« Monsieur ! » Votre voix sonne petite, après l’autre. Le chant s’arrête. Le vieil homme se tourne vers vous, sans hâte, et sourit d’un sourire plein de dents très blanches. « Ah. Un amateur. » Il parle d’une voix d’homme, sèche, enrouée, une voix de vieillard. « Revenez à la première, signore. Ce sera bien mieux. » Il soulève son chapeau, et s’en va vers la place de la Scala. Vous ne le suivez pas. Vous ne savez pas pourquoi vous ne le suivez pas.'); api.time(5); } },
    { id: 'mv_rester', label: 'Rester dans l’ombre', verbs: ['ATTENDRE', 'CACHER'], nouns: ['GALLERIA'], repeatable: true,
      cond: function (api) { return !!api.flag('voixEntendue') && !api.flag('voixSuivie') && api.s.loc === 'mi_galleria' && mn(api) < 90; },
      run: function (api) { api.flag('voixSuivie', true); api.say('Vous ne bougez pas. Il chante l’air jusqu’au bout, jusqu’à la dernière note, qu’il tient longtemps, très longtemps, plus longtemps qu’un souffle humain. Puis il referme la bouche, ajuste son chapeau, et s’en va vers l’arche, sans un regard pour vous. Le silence, après, est pire.'); api.time(15); } }
  ];

  // ================================================================ actions communes
  P.globalActions = [goM('mi_gare'), goM('mi_galleria'), goM('mi_hotel'), goM('mi_duomo'), goM('mi_scala'), goM('mi_brera'), goM('mi_questura'), goM('mi_greco'),
    { id: 'm_lieux', label: 'Où aller ?', verbs: ['ALLER', 'EXAMINER', 'PRENDRE', 'COMMANDER'], nouns: ['DESTINATIONS', 'TAXI'], repeatable: true,
      cond: function (api) { return enVille(api); },
      run: function (api) { var c = destChips(api); if (!c.length) { api.say('Vous ne connaissez encore aucune autre adresse à Milan.'); return; } api.say('Vous pouvez vous rendre à : ' + c.map(function (x) { return x.label.replace('Aller : ', ''); }).join(', ') + '.'); api.chips(c); } },
    { id: 'cn_papiers', label: 'Tendre votre passeport, poliment', verbs: ['DONNER', 'UTILISER', 'POLI'], nouns: ['PASSEPORT', 'CHEMISES'], repeatable: true,
      cond: function (api) { return api.flag('patrouille') === true && !api.flag('patrouilleFinie') && api.s.loc === api.flag('patrouilleIci'); },
      run: function (api) { api.flag('patrouilleFinie', true); if (P.arme(api) && !api.flag('armeDeclaree')) { api.say('Le chef de bande vous fouille d’une main experte et trouve votre arme. Il siffle entre ses dents. « Pas de permis ? » Ses camarades vous prennent chacun par un bras.'); if (P.humeur) P.humeur.arreter(api, null); return; } api.check('credit_patrouille'); } },
    { id: 'cn_toiser', label: 'Leur demander de vous laisser passer', verbs: ['PARLER', 'MENACER', 'INSULTE'], nouns: ['CHEMISES'], repeatable: true,
      cond: function (api) { return api.flag('patrouille') === true && !api.flag('patrouilleFinie') && api.s.loc === api.flag('patrouilleIci'); },
      run: function (api) { api.flag('patrouilleFinie', true); api.say('« Laissez-moi passer, je vous prie. Je suis sujet britannique. » Ils se regardent. Le plus jeune éclate de rire. Le chef, lui, ne rit pas. Il sort sa matraque, lentement, pour que vous la voyiez bien.'); api.check('esq_patrouille'); } },
    { id: 'm_notes', label: 'Relire vos notes', obj: 'vos notes', verbs: ['EXAMINER', 'ATTENDRE'], nouns: ['PISTE', 'NOTE'], repeatable: true,
      run: function (api) { var s = P.notes(api); api.say(s.length ? 'Vous relisez votre carnet. ' + s.join(' ') : 'Vous relisez votre carnet. Il ne vous reste qu’à partir.'); } }
  ];
  (L.globalActions || []).forEach(function (a) { if (a.id === 'g_etat') P.globalActions.push(a); });
  P.actionsVoix.forEach(function (a) { P.globalActions.push(a); });
  P.arme = function (api) { return (api.s.inv || []).some(function (x) { return /revolver|pistolet|browning|webley/i.test(x); }); };
  P.coince = function (api) { return !!api.flag('fuite') || !!api.flag('voixAttente'); };

  P.notes = function (api) {
    var s = [], j = jr(api);
    if (train(api)) { s.push('Venise, ce soir.'); return s; }
    if (!api.sait('DISPARUE')) s.push('Smith avait noté : « Milan, un acheteur d’après-guerre. » Et Caterina vous attend dans la Galleria.');
    if (api.sait('DISPARUE') && !api.flag('marcoParle') && !api.has('NUIT')) s.push('Caterina a disparu après une répétition. Quelqu’un, à la Scala, l’a vue partir.');
    if (api.sait('VOIX') && !api.sait('FACCIA')) s.push('Le vieil homme de minuit, et sa bête verte sur l’épaule. Qui est-il ?');
    if (api.sait('CAMELEON') && !api.flag('facciaVu') && j <= 1) s.push('Le vieil homme au caméléon monte sur les toits du Duomo au coucher du soleil.');
    if (api.sait('MANNEQUINS') && !api.has('LOURD')) s.push('Le septième mannequin, celui qu’on ne peut pas soulever.');
    if (api.sait('BENITO') && !connu(api, 'mi_greco')) s.push('Le chauffeur, chaque soir, ramène la voiture quelque part. Il faudrait savoir où.');
    if (connu(api, 'mi_greco') && !api.flag('caterinaTrouvee') && j <= 2) s.push('La filature de Greco. Ce qu’on y cache, et qui.');
    if (api.flag('caterinaAvec') && !api.flag('caterinaRendue')) s.push('Caterina est avec vous, vieillie, sans voix. Elle répète : « La gorge. Là où il l’a prise. »');
    if (j === 2 && !api.flag('premiereFinie')) s.push('Ce soir, huit heures, la première d’Aïda.');
    if (api.item(MANNEQUIN)) s.push('Le mannequin, dans votre chambre. Ce qu’il cache sous sa toile.');
    if (j >= 3 || api.flag('premiereFinie')) s.push('Le Simplon-Orient repart pour Venise demain matin, ou aujourd’hui, avec du retard.');
    return s;
  };

  // ================================================================ l'horloge du chapitre
  var DEHORS = {
    mi_duomo: 'Le sacristain agite un trousseau de clés. On ferme.',
    mi_toits: 'Le gardien des terrasses fait sa ronde, une lanterne à la main. « Si chiude ! On ferme ! »',
    mi_brera: 'Une cloche grêle. Mlle Valli éteint les lampes, une à une.',
    mi_scala: 'Minuit. Marco tire la grille de l’entrée des artistes.'
  };
  P.everyTurn = function (api, fired) {
    if (api.s.ended || api.s.pending) return false;
    // la disparition apprise de la bouche de quelqu'un : elle entre au carnet
    if (api.sait('DISPARUE') && !api.flag('disparueSue')) P.disparition(api);
    // la voix qu'on n'a pas voulu suivre : passé minuit et demi, elle s'est tue
    if (api.flag('voixAttente') && mn(api) >= 30 && mn(api) < 6 * 60) { api.flag('voixAttente', false); api.flag('voixRumeur', true); }
    if (P.tourScala && P.tourScala(api)) return true;
    if (train(api)) return false;
    var m = api.s.min, h = hour(m);
    // minuit dans la Galleria
    if ((api.s.loc === 'mi_galleria' || api.s.loc === 'mi_hotel') && mn(api) < 30 && P.voixCetteNuit(api, day(m) * D) && !api.flag('voixAttente') && !api.s.talk) {
      if (api.s.loc === 'mi_hotel') { api.say('Minuit sonne aux horloges de la ville. Par la fenêtre, une voix de femme monte de la Galleria. Elle chante.'); api.flag('voix' + jr(api), true); api.flag('voixAttente', true); api.chips([{ label: 'Descendre dans la Galleria', action: 'mv_descendre' }, { label: 'Écouter depuis la fenêtre', action: 'mv_fenetre' }, { label: 'Vous rendormir', action: 'mv_dormir' }]); return true; }
      api.flag('voix' + jr(api), true); P.scenevoix(api); return true;
    }
    // les fermetures
    var p = PL[api.s.loc] || (api.s.loc === 'mi_toits' ? { hours: [9, 17.5] } : null);
    if (p && p.hours) {
      var fin = p.hours[1] * 60, debut = p.hours[0] * 60, x = mn(api);
      if (x >= fin || x < debut - 60) {
        if (api.s.talk) api.endTalk(false);
        api.say(DEHORS[api.s.loc] || 'On ferme.');
        api.time(3); api.go(api.s.loc === 'mi_toits' || api.s.loc === 'mi_duomo' ? 'mi_galleria' : api.s.loc === 'mi_scala' ? 'mi_galleria' : 'mi_galleria', true);
        api.say(nuit(api) ? 'Vous voilà dans la Galleria, presque déserte.' : 'Vous voilà dans la Galleria.');
        return true;
      }
    }
    return false;
  };

  // ================================================================ réponses générales, horaires, humeur
  P.generic = Object.assign({}, L.generic, {
    loop: ['Vous tournez en rond. Milan, elle, ne s’arrête pas pour vous attendre.', 'Il y a sûrement autre chose à tenter.', 'Il faudrait changer d’approche.'],
    lost: ['Vous hésitez. Caterina, la Scala, ce vieil homme : par quel bout reprendre ?', 'Vous consultez votre carnet. Le fil est là, quelque part entre deux pages.'],
    verbs: Object.assign({}, L.generic.verbs, {
      ALLER: function (api) { if (train(api)) return 'Le train vous emporte. Vous pouvez aller au wagon-restaurant, ou rester dans votre compartiment.'; if (dedans(api)) return 'Les coulisses de la Scala sont un labyrinthe. Pour sortir, l’entrée des artistes.'; var c = destChips(api); return c.length ? 'Pour aller où ? Vous connaissez : ' + c.map(function (x) { return x.label.replace('Aller : ', ''); }).join(', ') + '.' : 'Vous ne connaissez pas encore d’autre adresse à Milan.'; }
    })
  });
  var DISPO = {
    tonio: { f: function (api) { var h = hour(api.s.min); return h >= 6 && h < 22 ? null : 'Tonio a fini son service. Un autre porteur dort debout près de la consigne.'; } },
    valli: { h: [9, 17], x: 'La bibliothèque est fermée. Mlle Valli est rentrée chez elle.' },
    rinaldi: { h: [8, 20], x: 'Le commissaire Rinaldi est rentré chez lui. Revenez demain matin.' },
    sacristain: { h: [7, 19], x: 'Le Duomo est fermé. Le sacristain aussi.' }
  };
  P.dispo = DISPO;
  P.disponible = function (api, id) {
    var d = DISPO[id]; if (!d || (P.pnjIci && P.pnjIci(api, id))) return null;
    if (d.f) return d.f(api);
    var h = hour(api.s.min);
    if (jour(api) === 'dimanche' && id === 'valli') return 'Le dimanche, la bibliothèque est fermée.';
    return (h < d.h[0] || h >= d.h[1]) ? d.x : null;
  };
  P.boutiquesOuvertes = function (api) { var h = hour(api.s.min); return h >= 8 && h < 19 && jour(api) !== 'dimanche'; };
  P.humeur = {
    cd: { bz: 120, ins: 360 },
    plainte: function (api, id) { var p = api.flag('plainte') || { n: 0 }; p.n++; p.qui = id; p.depuis = api.s.min; p.traitee = false; api.flag('plainte', p); },
    arreter: function (api, id) {
      var n = (api.flag('arrestations') || 0) + 1; api.flag('arrestations', n);
      api.endTalk(false);
      if (train(api)) { api.say('À la gare suivante, deux carabiniers montent dans le train, et vous redescendez avec eux.'); api.flag('fin', 'prison'); api.end(); return; }
      api.vue('situations/04_questure-de-milan', 'La questure');
      if (n >= 2 || api.flag('fugitif') && n >= 1 && api.rand() < 0.3) { api.say('À la questure, on relève votre nom, on fouille vos bagages, on trouve ce qu’on ne comprend pas. Le commissaire Rinaldi signe un papier sans lever les yeux. « Expulsé. Vers la Suisse, par le premier train, et sous escorte. » L’Italie nouvelle n’aime pas les étrangers qui se font remarquer.'); api.flag('fin', 'expulse'); api.end(); return; }
      api.say('Deux carabiniers vous prennent chacun par un coude. Une nuit sur un banc de la questure, sous le portrait du roi et celui de l’autre ; au matin, le commissaire Rinaldi vous rend votre passeport. « Une fois, signore. Pas deux. »');
      api.s.min = (day(api.s.min) + (hour(api.s.min) >= 7 ? 1 : 0)) * D + 8 * 60; api.s.tick = 0;
      if (id && P.npcs[id]) api.npcs(id).closedUntil = api.s.min + 100000;
      api.go('mi_questura');
    }
  };
  var VIOLENCE = /\b(tue[rsz]?|abat\w*|frappe[rsz]?|cogne[rsz]?|etrangl\w*|poignard\w*|egorg\w*|assomm\w*|gifl\w*|tabass\w*|coups? de (poing|pied|tete|couteau)|tire[rsz]? sur|agress\w*|bouscul\w*|empoign\w*|saute[rsz]? (dessus|a la gorge))\b/;
  P.intercept = function (api, p, raw) {
    if (P.interceptScala && P.interceptScala(api, p, raw) === true) return true;
    if (G.RPG.recit(raw) || raw.indexOf('?') >= 0) return false;
    var t = ' ' + G.RPG.normalize(raw) + ' ';
    if (!VIOLENCE.test(' ' + t.trim().split(/\s+/).slice(0, 6).join(' ') + ' ') || /\b(porte|fenetre|mur|table|vitre|mannequin)\b/.test(t)) return false;
    var qui = api.s.talk;
    if (!qui) return false;
    if (qui === 'faccia') { api.say('Votre main part vers lui. Elle se referme sur la manche de son pardessus, et sous la manche, il n’y a presque rien : un bras sec comme un sarment. Il vous regarde, sans colère. « Pas ici, signore. Pas encore. » Le caméléon a viré au noir.'); api.lose(1); api.endTalk(false); return true; }
    if (qui === 'benito') { api.say('Benito attrape votre poing au vol, dans sa main énorme, et le serre, un peu, juste assez pour que vous tombiez à genoux. Puis il vous lâche. « Non. » C’est tout.'); api.hp(-1); api.endTalk(false); return true; }
    api.say('Votre geste part avant votre pensée. ' + (P.npcs[qui].short || 'On') + ' crie. Ici, on n’appelle pas la police : elle vient toute seule, et elle vient en chemise noire.');
    api.lose(1);
    P.humeur.arreter(api, qui);
    return true;
  };

  // ================================================================ ce que Lausanne a laissé
  function passe(api) { var p = (api.pc && api.pc.passe) || {}; return p.lausanne || null; }
  function souvenirs(api) {
    var p = (api.pc && api.pc.passe) || {}, f = {}, ind = [];
    ['paris', 'lausanne'].forEach(function (k) { var x = p[k]; if (!x) return; Object.assign(f, x.drapeaux || {}); ind = ind.concat(x.indices || []); });
    return { f: f, a: function (id) { return ind.indexOf(id) >= 0; } };
  }
  function dateLongue(min) { var d = day(min), wd = JOURS[(4 + d) % 7]; return wd.charAt(0).toUpperCase() + wd.slice(1) + ' ' + (5 + d) + ' janvier 1923'; }
  P.intro = function (api) {
    var la = passe(api), S = souvenirs(api), f = S.f;
    if (la && typeof la.min === 'number') { api.s.min = Math.max(la.min + 10, Math.floor(la.min / D) * D + 13 * 60 + 15); api.s.tick = 0; }
    api.flag('j0', day(api.s.min));
    ['fugitif', 'billetsScala', 'brasPris', 'gueris', 'lorienAmis', 'ariaEntendue', 'chambresMilan', 'caterinaVue', 'rouleau', 'edgarSauve', 'sauveW', 'chaise', 'lu'].forEach(function (k) { if (f[k]) api.flag(k, f[k]); });
    if (S.a('CATERINA')) api.flag('caterinaVue', true);
    api.title('L’Express de minuit', 'Milan · La voix volée');
    api.say(dateLongue(api.s.min) + '. La gare centrale de Milan, sous une pluie fine qui hésite à devenir neige. Le Simplon-Orient s’arrête dans un long soupir, et les porteurs se jettent sur les portières en criant. Vous descendez dans le vacarme, une main sur votre valise.');
    api.say('À la sortie du quai, deux carabiniers en bicorne et un jeune homme en chemise noire, un brassard au bras, contrôlent les passeports. Le jeune homme feuillette le vôtre, vous dévisage, regarde votre valise un long moment, puis vous fait signe de passer, d’un mouvement du menton, comme on chasse une mouche.');
    api.clue('ARRIVEE');
    if (api.item(BRAS)) api.say('Dans votre valise, entre deux chemises, le bras de pierre de Poissy. Le jeune homme a regardé la valise. Il n’a pas demandé à l’ouvrir. Vous respirez.');
    if (api.item(ROULEAU)) api.say('Et le rouleau de Lausanne, dans sa toile cirée, que vous n’avez pas quitté de la main depuis le Simplon.');
    if (amis(api)) api.say('Caterina Cavollaro vous a promis des chambres dans la Galleria, et deux places au premier rang pour la première d’Aïda. « Je vous attends à Milan », disait son mot parfumé. Vous la cherchez des yeux sur le quai, à demi : une diva ne vient pas chercher ses amis à la gare.');
    if (f.fugitif) api.say('À Londres, Scotland Yard a votre signalement. Ici, la police a d’autres soucis, et des chemises noires pour l’aider.');
    if (api.sanState() >= 2) api.say('Dans la foule du quai, vous croyez reconnaître un visage. Puis un autre. Ils ne vous reconnaissent pas. Vous n’êtes plus très sûr{e} qu’ils aient des visages.');
    api.say('Un porteur en blouse bleue, une plaque de cuivre à la casquette, vous arrache votre valise avec un grand sourire. « Facchino, signore ! Tonio ! Je porte tout, je sais tout ! »');
    api.sys('Vous incarnez ' + api.pc.name + (la ? ', tel' + (api.pc.sex === 'f' ? 'le' : '') + ' que Lausanne vous a laissé' + (api.pc.sex === 'f' ? 'e' : '') : '') + '. Écrivez ce que vous faites (« Agir ») ou ce que vous dites (« Dire »).');
    api.arrive('tonio');
  };
  P.help = function (api) { api.sys('Écrivez ce que fait votre investigateur : « je vais à la Scala », « je demande au concierge des nouvelles de Caterina », « je monte sur les toits du Duomo ». Pour vous déplacer : « aller à… », ou « où aller ? ».'); };
  P.people = { tonio: 'Tonio, porteur à la gare centrale de Milan', ottone: 'Ottone, concierge de l’hôtel de l’Octogone', marco: 'Marco, portier de l’entrée des artistes de la Scala', rischonti: 'Paolo Rischonti, régisseur de la Scala', ornella: 'Ornella Sarti, doublure de la Cavollaro', bassi: 'Ercole Bassi, chef des costumes de la Scala', faccia: 'Le commendatore Arturo Faccia', benito: 'Benito Andriani, chauffeur du commendatore', caterina: 'Caterina Cavollaro, cantatrice', rinaldi: 'Le commissaire Rinaldi, de la questure', sacristain: 'Le sacristain du Duomo', valli: 'Mlle Valli, bibliothécaire à Brera', maria: 'Maria Stagliani, en deuil, en route pour Venise' };
  P.timeEvents = [];
  P.pregens = L.pregens;
  P.investigator = L.pregens[0];
  P.improvise = function (api, p) {
    if (P.improviseScala && P.improviseScala(api, p)) return true;
    var t = ' ' + G.RPG.normalize(p.raw || '') + ' ';
    if (enVille(api) && !api.s.talk && /\b(me promener|promenade|flaner|faire un tour|visiter la ville|les navigli|le chateau|la cene|cenacolo)\b/.test(t)) {
      api.say(api.fresh('flanerM', ['Vous marchez jusqu’au château des Sforza, énorme et rouge, où des soldats font l’exercice dans la cour. Puis le long d’un canal où des péniches apportent du sable et du charbon au cœur de la ville. Milan est une ville qui travaille, et qui n’a pas le temps de vous regarder.', 'Vous allez voir la Cène, dans le réfectoire d’un couvent. On la restaure, on la protège, on la regarde s’effacer. Les apôtres n’ont presque plus de visage. Le Christ, lui, en a encore un, très las.']));
      api.time(90); return true;
    }
    return false;
  };
  if (G.RPG.Parole) P.converse = G.RPG.Parole.make(P);

  // ---------------------------------------------------------------- la culture de Milan, en janvier 1923
  P.culture = {
    brouillard: ['« La nebbia ! En hiver, à Milan, on ne voit pas le bout de sa rue. Les tramways sonnent pour se reconnaître, comme des vaches. »', '« Il pleut, il neige, il fait du brouillard. Les Milanais disent que c’est bon pour la soie. Ils disent ça de tout. »'],
    paris: ['« Milan ? On travaille, ici. Rome prie, Naples chante, Florence se regarde dans la glace, et Milan paie pour tout le monde. »', '« La Galleria, le Duomo, la Scala : le reste, c’est des usines. Mais les usines, c’est ce qui paie la Scala. »'],
    londres: ['« Les Anglais ? Ils viennent pour la Scala et pour la Cène, ils trouvent qu’il fait froid, et ils repartent pour Venise. Tout le monde repart pour Venise. »'],
    turquie: ['« Les Turcs ? On en a fait la guerre, en 1911, pour la Libye. Aujourd’hui, on fait la paix avec eux en Suisse. Mussolini veut sa part de tout. »'],
    gouvernement: ['« Depuis octobre, Mussolini est président du Conseil. Il a marché sur Rome, ou plutôt il a pris le train, et le roi lui a ouvert la porte. Les uns disent qu’il remet de l’ordre, les autres qu’il met des matraques. » Un regard autour de soi. « Moi, je ne dis rien. »', '« La politique ? Ici, depuis l’automne, il vaut mieux en parler à voix basse, ou en parler comme eux. »'],
    mussolini: ['« Il a été journaliste ici, à Milan. Socialiste, puis plus du tout. Maintenant il est à Rome, et ses chemises noires sont restées ici. »', '« On l’appelle le Duce. Les uns avec amour, les autres avec prudence. Personne sans rien. »'],
    ruhr: ['« Les Français vont entrer dans la Ruhr, dit le journal. Les Allemands n’ont plus de quoi payer. Nous non plus, mais on ne nous demande rien. »'],
    russie: ['« Les bolcheviks ? Ici, en 1920, les ouvriers ont occupé les usines. Les patrons ont eu peur. Ce sont eux qui ont payé les chemises noires, après. Ça, on ne l’écrit pas. »'],
    guerre: ['« Le Carso, le Piave, Caporetto. Six cent mille morts, et on nous a donné un bout de montagne. Les anciens combattants sont en colère, et la colère, ça se porte en chemise noire, maintenant. »', '« Mon frère est resté sur l’Isonzo. Ma mère met encore son couvert le dimanche. »'],
    argent: ['« La lire ? Elle perd tous les jours. Les Anglais sont riches, ici, sans le faire exprès. »', '« Tout augmente, sauf les salaires. Mais les trains vont arriver à l’heure, paraît-il. »'],
    train: ['« Le Simplon-Orient passe tous les jours, quand la neige du Simplon le veut bien. Pour Venise, quatre heures. Pour Constantinople, trois jours, et votre âme. »'],
    sommeil: ['« Vous avez mauvaise mine. Le brouillard, sans doute. Ou la Galleria : les étrangers disent qu’on y entend chanter la nuit. »'],
    table: ['« Le risotto au safran, la côtelette panée, le panettone si c’est encore Noël quelque part. Avec ça, un verre de rouge de la Valteline, et on peut mourir. »', '« À Milan, on mange vite et bien. Le soir, après la Scala, on soupe dans la Galleria jusqu’à deux heures. »'],
    boisson: ['« Un amer ? Rouge, sur glace, avec un zeste. Ça ouvre l’appétit et ça ferme les soucis. »', '« Le vin, c’est pour la table. L’amer, c’est pour la Galleria. Le café, c’est pour vivre. »'],
    tabac: ['« Des toscans ? Des petits cigares noirs, tordus comme des racines. Les ouvriers les fument, les comtes aussi, pour faire peuple. »'],
    cinema: ['« Le cinéma ? On en tourne ici, à Turin, à Rome. Des Romains en jupette, des lions, des chrétiens. Le public adore les lions. »'],
    soiree: ['« Le soir, c’est la Scala, et si on n’a pas de place, c’est la Galleria, pour regarder ceux qui en ont. »'],
    dieu: ['« Le Duomo, six siècles de travaux, et ce n’est pas fini. On dit à Milan d’une chose qui ne finit jamais : c’est la fabrique du Duomo. »', '« La Madonnina, là-haut, toute dorée. Elle veille sur la ville. Elle a fort à faire, ces temps-ci. »'],
    spiritisme: ['« Les esprits ? Il y a des comtesses qui en reçoivent le jeudi, via Manzoni. Les esprits parlent toujours de l’héritage. »', '« Ma grand-mère disait qu’il y a des morts qui ne savent pas qu’ils sont morts, et qui vont encore à l’opéra. Elle disait qu’on les reconnaît : ils n’applaudissent jamais. »'],
    voyages: ['« Voyager ? Je suis allé jusqu’au lac de Côme, une fois, en voyage de noces. Il a plu. On est rentrés. »'],
    sante: ['« La grippe espagnole, en 1918, nous a pris plus de monde que la guerre. Depuis, quand quelqu’un tousse à la Scala, toute la salle se retourne. »'],
    sport: ['« Le football ! L’Inter, le Milan, les deux clubs de la ville. Un dimanche on s’aime, un dimanche on se tape. » ', '« Le Giro, au printemps : des forçats à vélo sur des routes de poussière. Toute l’Italie au bord de la route. »'],
    musique: ['« Verdi ! Il est mort ici, à l’hôtel, il y a vingt ans. La rue était couverte de paille pour qu’il n’entende pas les fiacres. Toute la ville marchait sur la pointe des pieds. »', '« À la Scala, le poulailler siffle ou applaudit, et c’est lui qui a raison. Un ténor qui rate son contre-ut, à Milan, il change de nom et part en Amérique. »']
  };

  // ---------------------------------------------------------------- Réfléchir (le jet d'Idée) : une piste concrète, selon où l'on en est
  var CONSEILS_M = [
    { cond: function (api) { return !api.sait('DISPARUE'); }, x: 'Caterina vous a retenu des chambres dans la Galleria. L’hôtel, le journal du jour : c’est là qu’on saura où elle est.' },
    { cond: function (api) { return api.sait('DISPARUE') && !api.flag('suiteVue'); }, x: 'Sa suite est restée telle qu’elle l’a laissée. On ne sort pas sans manteau, en janvier, pour prendre l’air. Allez voir ce qu’elle a laissé.' },
    { cond: function (api) { return api.sait('DISPARUE') && !api.flag('marcoParle') && !api.flag('scalaVue'); }, x: 'Elle venait de la Scala, le soir où elle a disparu. Les portiers de théâtre voient tout le monde passer, et ne le disent qu’à ceux qui savent demander.' },
    { cond: function (api) { return api.flag('scalaVue') && !api.flag('marcoParle'); }, x: 'Le portier de la Scala a eu un geste vers la place quand vous avez parlé de Caterina. Il a vu quelque chose. Il a peur de quelqu’un. Une pièce, ou les bons mots, et il le dira.' },
    { cond: function (api) { return api.sait('CAMELEON') && !api.flag('facciaVu') && jr(api) <= 1; }, x: 'Le vieil homme au caméléon monte sur les toits du Duomo au coucher du soleil. Soyez-y avant lui, vers quatre heures et demie.' },
    { cond: function (api) { return api.sait('BENITO') && !connu(api, 'mi_greco'); }, x: 'Le chauffeur passe chaque fin d’après-midi à l’entrée des artistes, et repart vers sept heures. Un fiacre derrière une voiture, ça se fait, la nuit, dans le brouillard.' },
    { cond: function (api) { return api.sait('FACCIA') && !connu(api, 'mi_greco'); }, x: 'Un vieil industriel a forcément une usine quelque part. La bibliothèque de Brera, la questure, ou ceux qui travaillent pour lui le savent.' },
    { cond: function (api) { return connu(api, 'mi_greco') && !api.flag('caterinaTrouvee') && jr(api) <= 2; }, x: 'La filature de Greco. Le chauffeur y passe la nuit ; le jour, il conduit son maître en ville. Le jour, la filature est peut-être vide. Peut-être.' },
    { cond: function (api) { return api.sait('MANNEQUINS') && !api.has('LOURD'); }, x: 'Six mannequins légers, et un qui pèse le poids d’un homme. Ce qu’il y a sous sa toile, un morceau de la statue, peut-être, venu de Paris après la guerre.' },
    { cond: function (api) { return api.flag('caterinaAvec') && !api.flag('caterinaRendue') && jr(api) === 2; }, x: 'Caterina dit : « La gorge. Là où il l’a prise. » Si le vieil homme chante ce soir avec sa voix, c’est sur la scène qu’il faudra la lui reprendre. Il faut la faire entrer en coulisses.' },
    { cond: function (api) { return jr(api) === 2 && !api.flag('caterinaAvec') && api.flag('caterinaTrouvee') !== true && api.sait('FACCIA'); }, x: 'Ce soir, le commendatore aura sa loge, au deuxième rang, et son chauffeur à la porte. Ce qu’il garde dans sa loge, il ne le laisse jamais seul.' },
    { cond: function (api) { return api.item(MANNEQUIN); }, x: 'Le mannequin, dans votre chambre. Une lame, un peu de courage : ce qu’il cache est à vous, maintenant.' },
    { cond: function (api) { return api.item(TORSE) && !api.item(MALLE); }, x: 'On ne passe pas une frontière avec une poitrine de pierre sous le bras. Une malle, et une bonne histoire pour la douane.' },
    { cond: function (api) { return jr(api) >= 3 || api.flag('premiereFinie'); }, x: 'Le Simplon-Orient repart pour Venise. Il ne vous attendra pas, même en retard.' }
  ];
  if (L.jets) P.jets = Object.assign({}, L.jets, { lieux: {}, idee: function (api) { var c = CONSEILS_M.filter(function (k) { try { return k.cond(api); } catch (e) { return false; } })[0]; return c ? { x: c.x } : null; } });
  P._conseils = CONSEILS_M;

  // ================================================================ les images (REPLI : l'image voisine, si celle de Milan manque)
  var REPLI = {
    'milan/01_gare-centrale_chantier': 'paris/01_gare-du-nord', 'milan/02_galleria_jour': 'londres/25_gare-victoria', 'milan/03_galleria_minuit': 'londres/26_brouillard_trajet',
    'milan/04_hotel-de-l-octogone': 'paris/02_hotel-du-cygne_chambre_jour', 'milan/05_duomo_nef': 'londres/29_eglise-st-george', 'milan/06_toits-du-duomo': 'poissy/02_grand-rue_eglise',
    'milan/07_scala_entree-des-artistes': 'londres/13_islington_brophy-lane_jour', 'milan/08_coulisses_decors': 'londres/20_cave-butter_maquette', 'milan/09_atelier-des-costumes': 'londres/17_boutique-makryat',
    'milan/10_scala_salle': 'poissy/14_voiture-salon', 'milan/11_loge-du-commendatore': 'prologue/04_compartiment-7', 'milan/12_brera_bibliotheque': 'paris/06_bibliotheque-de-l-arsenal',
    'milan/13_filature-de-greco': 'londres/12_st-johns-wood_ruines', 'milan/14_salle-des-patrons': 'poissy/10_caves_cellules', 'milan/15_quai_depart': 'poissy/12_gare-de-lyon_nuit',
    'milan/16_compartiment_venise': 'poissy/13_compartiment', 'situations/04_questure-de-milan': 'situations/02_poste-de-la-rue-de-la-banque'
  };
  function ou(k) {
    return function (st) {
      var key = typeof k === 'function' ? k(st) : k, LI = G.PixelArt && G.PixelArt.PHOTO_LIST;
      return (!LI || LI.indexOf(key) >= 0 || !REPLI[key]) ? key : REPLI[key];
    };
  }
  P._repliPhotos = REPLI; P._ou = ou;
  G.PHOTO_SCENES = Object.assign(G.PHOTO_SCENES || {}, {
    // le quai du départ, sous la neige, quand Maria y attend (le jour du train retardé, l'après-midi)
    mi_gare: ou(function (st) { var fl = st.flags || {}, m = st.min || 0, j = typeof fl.j0 === 'number' ? Math.floor(m / D) - fl.j0 : 0;
      return fl.mariaVue || (j >= 3 && m % D >= 12 * 60) ? 'milan/15_quai_depart' : 'milan/01_gare-centrale_chantier'; }),
    mi_galleria: ou(function (st) { var h = Math.floor(((st.min || 0) % D) / 60); return h >= 23 || h < 6 ? 'milan/03_galleria_minuit' : 'milan/02_galleria_jour'; }),
    mi_hotel: ou('milan/04_hotel-de-l-octogone'),
    mi_duomo: ou('milan/05_duomo_nef'), mi_toits: ou('milan/06_toits-du-duomo'),
    mi_scala: ou('milan/07_scala_entree-des-artistes'), mi_coulisses: ou('milan/08_coulisses_decors'), mi_plateau: ou('milan/08_coulisses_decors'),
    mi_atelier: ou('milan/09_atelier-des-costumes'), mi_salle: ou('milan/10_scala_salle'), mi_loge: ou('milan/11_loge-du-commendatore'),
    mi_brera: ou('milan/12_brera_bibliotheque'), mi_questura: ou('situations/04_questure-de-milan'),
    mi_greco: ou('milan/13_filature-de-greco'), mi_filature: ou('milan/14_salle-des-patrons'),
    tr_venise: ou('milan/16_compartiment_venise')
  });

  // ================================================================ ce que le chapitre laisse au suivant
  P.memoire = ['fin', 'fugitif', 'arrestations', 'torsePris', 'caterinaRendue', 'caterinaMorte', 'caterinaSauvee', 'facciaMort', 'freresNom', 'damier', 'mariaVue', 'billetsScala', 'brasPris', 'rouleau', 'edgarSauve', 'chaise', 'lu', 'gueris', 'lorienAmis', 'ariaEntendue'];

  var drap = function () { var f = [].slice.call(arguments); return function (api) { return f.some(function (k) { return !!api.flag(k); }); }; };
  // ---------------------------------------------------------------- le registre des savoirs (voir londres.js)
  P.savoirs = {
    DISPARUE: { label: 'La disparition de la Cavollaro', quand: drap('disparueSue'), mots: /(cavollaro|caterina|cantatrice|diva|soprano|signora) (a |avait )?(disparu|introuvable|enlevee|volatilisee)|disparition de (la cavollaro|caterina|la cantatrice|la diva|la signora)|introuvable|elle a disparu|qu elle disparaisse/, evoque: /disparu|disparition|introuvable/ },
    VOIX: { label: 'La voix de minuit', quand: drap('voixEntendue', 'voixRumeur'), mots: /voix de minuit|chant(e|ait|er)? (a|vers) minuit|minuit,? (dans|sous) la (galleria|verriere|coupole)/ },
    CAMELEON: { label: 'Le vieil homme au caméléon', quand: drap('cameleonVu'), mots: /cameleon/, sourds: ['cameleon'] },
    FACCIA: { label: 'Le commendatore Faccia', quand: drap('facciaNom', 'facciaVu'), mots: /faccia/, sourds: ['faccia', 'commendatore', 'arturo'], concepts: ['FACCIA'] },
    BENITO: { label: 'Benito, le chauffeur', quand: drap('benitoVu', 'benitoNom'), mots: /\bbenito\b|andriani/, sourds: ['benito', 'andriani'] },
    MANNEQUINS: { label: 'Les sept mannequins de Paris', quand: drap('mannequinsSus'), mots: /mannequins? (de paris|de la couturiere|trop lourd)|septieme mannequin|maison mirail/ },
    ENTREPOT: { label: 'La filature de Greco', quand: drap('connu:mi_greco'), mots: /\bgreco\b|filanda|filature (de soie|faccia|du commendatore)/, concepts: ['ENTREPOT'] },
    CATVIEILLE: { label: 'Caterina vieillie', quand: drap('caterinaTrouvee'), mots: /vieille femme (qui fredonne|aux cheveux blancs)|caterina (a |avait )?vieilli|(sa|la) voix (volee|qu il a prise)/ },
    FRERES: { label: 'Les Frères de la Peau', quand: drap('freresNom'), mots: /freres de la peau|fratelli della pelle/, sourds: ['fratelli'] },
    TORSEM: { label: 'Le Torse du Simulacre', quand: drap('torseSu', 'torseOuvert'), mots: /\btorse\b/, sourds: ['torse'] }
  };
  P.declarations = {
    'pnj:faccia': { apprend: ['FACCIA', 'CAMELEON'] }, 'pnj:benito': { apprend: ['BENITO'] }, 'lieu:mi_greco': { apprend: ['ENTREPOT'] }
  };

  P._h = { at: at, day: day, hour: hour, jour: jour, nuit: nuit, j0: j0, jr: jr, tAt: tAt, mn: mn, connu: connu, apprendre: apprendre, enVille: enVille, dedans: dedans, train: train, amis: amis, passe: passe, dateLongue: dateLongue, ou: ou, destChips: destChips, trajet: trajet, lookAct: lookAct, drap: drap,
    BRAS: BRAS, ROULEAU: ROULEAU, TRAD: TRAD, BILLETS: BILLETS, TORSE: TORSE, MANNEQUIN: MANNEQUIN, PASSE: PASSE, LETTREF: LETTREF, MALLE: MALLE, PL: PL };
  LA.suite = 'milan';
  P.precedent = 'lausanne';
  P.nomsCommuns = Object.assign({}, LA.nomsCommuns || {}, { Galleria: 1, Vittorio: 1, Emanuele: 1, Octogone: 1, Duomo: 1, Madonnina: 1, Scala: 1, Brera: 1, Greco: 1, Fatebenefratelli: 1, Barthélemy: 1, Radamès: 1, Aïda: 1, Amneris: 1, Verdi: 1, Corriere: 1, Sera: 1, Lombardie: 1, Sforza: 1, Isonzo: 1, Piave: 1, Carso: 1, Caporetto: 1, Duce: 1, Valteline: 1, Côme: 1 });
  G.CHAPTERS.milan = P;
})(typeof window !== 'undefined' ? window : globalThis);
