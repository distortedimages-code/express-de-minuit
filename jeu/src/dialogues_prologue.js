/* Les répliques du prologue, dans l'express de nuit (format : engine.js, « les répliques »).
   Les sujets à bouton deviennent des répliques d'eux-mêmes ; on écrit ici les sujets sans bouton et leurs suites
   (table: 'sujet.suite' reprend la réponse écrite d'une suite, sans la recopier). */
(function (G) {
  'use strict';
  var C = G.CHAPTERS && G.CHAPTERS.prologue; if (!C) return;
  var argent = function (n) { return function (api) { return (api.s.money || 0) >= n; }; };
  var demande = function (npc, t) { return function (api) { var st = api.npcs(npc); return !!(st && st.asked && st.asked[t]); }; };
  function P(id, f) { if (C.npcs[id]) f(C.npcs[id]); }

  // ---------------------------------------------------------------- Bastien, le serveur du wagon-restaurant
  P('serveur', function (n) {
    n.adieu = '« Merci, Bastien. »';
    n.voix = [{ comp: 'Psychologie', seuil: 45, dit: 'Il sert, il dessert, il sourit. Mais quand on prononce le nom de Ravel, sa main se crispe sur le plateau. Il a vu quelque chose, et on l’a payé pour l’oublier.' }];
    n.dialogue = [
      { id: 'ravel', sujet: 'ravel', theme: 'M. Ravel', suite: [
        { id: 'porte', ton: 'relancer', dit: '« Il regardait la porte ? »', table: 'ravel.porte' },
        { id: 'diner', ton: 'relancer', dit: '« Qu’a-t-il mangé ? »', table: 'ravel.diner' },
        { id: 'parti', ton: 'relancer', dit: '« Et où est-il allé, ensuite ? »', table: 'ravel.parti' }
      ] },
      { id: 'menacer', ton: 'menacer', jet: 'intim_serveur', dit: '« Vous allez me dire ce que vous avez vu, Bastien. Maintenant. »', sujet: 'menacer' },
      { id: 'heure', ton: 'question', dit: '« Quelle heure est-il, Bastien ? »', sujet: 'heure', suite: [
        { id: 'dole', ton: 'relancer', dit: '« Le dernier arrêt, c’était Dole ? »', table: 'heure.dole' }
      ] },
      { id: 'lits', dit: '« Les voitures-lits, c’est par où ? »', sujet: 'lits', suite: [
        { id: 'soufflet', ton: 'relancer', dit: '« Ce soufflet qui claque, au fond ? »', table: 'lits.soufflet' }
      ] },
      { id: 'passagers', dit: '« Qui voyage, ce soir ? »', sujet: 'passagers', theme: 'les passagers', suite: [
        { id: 'suisses', ton: 'relancer', dit: '« Les Suisses, là-bas ? »', table: 'passagers.suisses' },
        { id: 'anglais', ton: 'humour', dit: '« Et ces Anglais qui chantent ? »', table: 'passagers.anglais' },
        { id: 'medecin', ton: 'relancer', dit: '« Il y a un médecin, à bord ? »', table: 'passagers.medecin' }
      ] },
      { id: 'veuve', dit: '« Cette dame en noir, aux cartes, vous la connaissez ? »', sujet: 'veuve', suite: [
        { id: 'lausanne', ton: 'relancer', dit: '« Elle va à Lausanne chaque mois ? »', table: 'veuve.lausanne' }
      ] },
      { id: 'train', dit: '« Nous aurons du retard ? »', sujet: 'train', suite: [
        { id: 'lampes', ton: 'douter', dit: '« Les lampes vacillent. Vous avez vu ? »', table: 'train.lampes' },
        { id: 'neige', ton: 'relancer', dit: '« Il neige, dehors ? »', table: 'train.neige' }
      ] },
      { id: 'police', ton: 'confier', dit: '« Il faudrait peut-être prévenir la police. »', sujet: 'police', suite: [
        { id: 'vallorbe', ton: 'relancer', dit: '« À Vallorbe, il y aura des gendarmes ? »', table: 'police.vallorbe' },
        { id: 'croire', ton: 'douter', dit: '« Et vous, vous me croyez ? »', table: 'police.croire' }
      ] },
      { id: 'manchette', sujet: 'manchette', dit: '« Vous n’auriez pas trouvé un bouton de manchette ? »', suite: [
        { id: 'ici', ton: 'insister', dit: '« Ici, dans ce wagon. Cherchez bien. »', table: 'manchette.ici' },
        { id: 'refuser', ton: 'reagir', dit: '« Peu importe. Oubliez ça. »', table: 'manchette.refuser' }
      ] },
      { id: 'statuette', dit: '« Une statuette verte, ça vous dit quelque chose ? »', sujet: 'statuette' },
      { id: 'traces', dit: '« Ces traces d’eau, dans le couloir ? »', sujet: 'traces' },
      { id: 'cuisine', ton: 'humour', dit: '« Et en cuisine, qu’est-ce qui est bon, ce soir ? »', sujet: 'cuisine' },
      { id: 'docteur', dit: '« Ce médecin allemand, vous l’avez servi ? »', sujet: 'docteur', suite: [
        { id: 'allemand', ton: 'relancer', dit: '« Comment s’appelle-t-il ? »', table: 'docteur.allemand' }
      ] },
      { id: 'guerre', ton: 'compatir', dit: '« Vous avez fait la guerre, Bastien ? »', sujet: 'guerre', suite: [
        { id: 'verdun', ton: 'relancer', dit: '« Verdun ? »', table: 'guerre.verdun' }
      ] },
      { id: 'toimeme', sujet: 'toimeme', theme: 'Bastien', suite: [
        { id: 'archiduc', ton: 'relancer', dit: '« Un archiduc ? »', table: 'toimeme.archiduc' },
        { id: 'ministres', ton: 'relancer', dit: '« Des ministres, aussi ? »', table: 'toimeme.ministres' },
        { id: 'pourboire', ton: 'humour', dit: '« Et le meilleur pourboire de votre vie ? »', table: 'toimeme.pourboire' }
      ] },
      { id: 'ours', ton: 'relancer', dit: '« Un ours, dans un wagon-restaurant ? »', sujet: 'ours', cond: demande('serveur', 'toimeme'), suite: [
        { id: 'dompteur', ton: 'relancer', dit: '« Et son dompteur ? »', table: 'ours.dompteur' }
      ] }
    ];
  });

  // ---------------------------------------------------------------- Mme Irène Vasseur, la veuve aux cartes
  P('veuve', function (n) {
    n.adieu = '« Je vous laisse à vos cartes, madame. »';
    n.voix = [{ comp: 'Psychologie', seuil: 50, dit: 'Elle joue l’indifférence comme d’autres jouent du piano : avec beaucoup de travail. Elle sait quelque chose sur cette nuit. Elle attend de voir si vous méritez de l’apprendre.' }];
    n.dialogue = [
      { id: 'cartes', sujet: 'cartes', theme: 'les cartes', suite: [
        { id: 'lune', ton: 'relancer', dit: '« La Lune ? »', table: 'cartes.lune' },
        { id: 'pendu', ton: 'relancer', dit: '« Et le Pendu ? »', table: 'cartes.pendu' },
        { id: 'maisondieu', ton: 'douter', dit: '« La Maison-Dieu, à l’envers ? »', table: 'cartes.maisondieu' }
      ] },
      { id: 'hommegris', sujet: 'hommegris', suite: [
        { id: 'etangs', ton: 'relancer', dit: '« Une odeur d’étang ? »', table: 'hommegris.etangs' }
      ] },
      { id: 'serveur', sujet: 'serveur', suite: [
        { id: 'patte', ton: 'relancer', dit: '« Qui lui a fait peur ? Qui l’a payé ? »', table: 'serveur.patte' }
      ] },
      { id: 'jouer', ton: 'geste', jet: 'chance_cartes', dit: '« Une partie, madame ? »', sujet: 'jouer' },
      { id: 'train', dit: '« Vous allez loin, madame ? »', sujet: 'train', theme: 'sa sœur', suite: [
        { id: 'soeur', ton: 'relancer', dit: '« Votre sœur refuse de mourir ? »', table: 'train.soeur' },
        { id: 'heritage', ton: 'relancer', dit: '« Un héritage ? »', table: 'train.heritage' }
      ] },
      { id: 'cloche', ton: 'relancer', cond: demande('veuve', 'train'), dit: '« Et cette cloche, où est-elle ? »', sujet: 'cloche' },
      { id: 'lac', dit: '« Le Léman, vous le connaissez bien ? »', sujet: 'lac', suite: [
        { id: 'soeur2', ton: 'relancer', dit: '« Votre sœur vit au bord de l’eau ? »', table: 'lac.soeur' }
      ] },
      { id: 'passagers', dit: '« Qui voyage avec nous, à votre avis ? »', sujet: 'passagers', suite: [
        { id: 'eveque', ton: 'relancer', dit: '« L’évêque ? »', table: 'passagers.eveque' },
        { id: 'interessant', ton: 'douter', dit: '« Et pourquoi moi, le plus intéressant ? »', table: 'passagers.interessant' }
      ] },
      { id: 'docteur', dit: '« Ce médecin allemand, vous l’avez remarqué ? »', sujet: 'docteur', suite: [
        { id: 'nerfs', ton: 'relancer', dit: '« Les nerfs, sa spécialité ? »', table: 'docteur.nerfs' }
      ] },
      { id: 'guerre', ton: 'compatir', dit: '« Vous avez perdu quelqu’un, à la guerre ? »', sujet: 'guerre', suite: [
        { id: 'neveu', ton: 'compatir', dit: '« Votre neveu ? »', table: 'guerre.neveu' }
      ] },
      { id: 'manger', ton: 'question', dit: '« Que me conseillez-vous, ce soir ? »', sujet: 'manger', exclusif: true, suite: [
        { id: 'tarte', ton: 'reagir', dit: '« La tarte, alors. »', table: 'manger.tarte' },
        { id: 'rien', ton: 'reagir', dit: '« Rien, merci. »', table: 'manger.rien' }
      ] },
      { id: 'etat', ton: 'confier', dit: '« Je ne me sens pas très bien, madame. »', sujet: 'etat', suite: [
        { id: 'boire', ton: 'reagir', dit: '« Un cognac, peut-être. »', table: 'etat.boire' }
      ] },
      { id: 'statuette', dit: '« Une statuette verte, ça vous dit quelque chose ? »', sujet: 'statuette' },
      { id: 'heure', ton: 'question', dit: '« Quelle heure avez-vous ? »', sujet: 'heure' },
      { id: 'flatter', ton: 'flatter', dit: '« Vous lisez les cartes mieux qu’une gitane de Séville, madame. »', sujet: 'flatter' }
    ];
  });

  // ---------------------------------------------------------------- Paolo, le conducteur des voitures-lits
  P('conducteur', function (n) {
    n.adieu = '« Merci, Paolo. »';
    n.voix = [{ comp: 'Psychologie', seuil: 40, dit: 'Il parle beaucoup pour ne rien dire, et ses yeux reviennent sans cesse à la porte du 7. Il a peur. Une pièce, ou une voix plus dure, et il parlera.' }];
    n.dialogue = [
      { id: 'ravel', sujet: 'ravel', suite: [
        { id: 'eau', ton: 'relancer', dit: '« De l’eau sur le tapis ? »', table: 'ravel.eau' }
      ] },
      { id: 'hommegris', sujet: 'hommegris', suite: [
        { id: 'poumons', ton: 'relancer', dit: '« Comment marchait-il ? »', table: 'hommegris.poumons' }
      ] },
      { id: 'argent', ton: 'geste', cond: argent(5), dit: '(Lui glisser un billet plié.) « Le 7, Paolo. Qu’est-ce qui s’y passe ? »', sujet: 'argent' },
      { id: 'menacer', ton: 'menacer', dit: '« Ouvrez-moi le 7, Paolo, ou j’en parle à la Compagnie. Tout de suite. »', sujet: 'menacer' },
      { id: 'cle', ton: 'question', dit: '« Vous pourriez m’ouvrir la porte du 7 ? »', sujet: 'cle' },
      { id: 'traces', dit: '« Ces flaques, dans le couloir ? »', sujet: 'traces', suite: [
        { id: 'rapport', ton: 'douter', dit: '« Un rapport, demain ? »', table: 'traces.rapport' }
      ] },
      { id: 'train', dit: '« Où en sommes-nous ? »', sujet: 'train', suite: [
        { id: 'vallorbe', ton: 'relancer', dit: '« À Vallorbe, les douaniers fouillent ? »', table: 'train.vallorbe' },
        { id: 'froid', ton: 'reagir', dit: '« Oui, il fait froid. Très froid. »', table: 'train.froid' }
      ] },
      { id: 'passagers', dit: '« Qui dort dans cette voiture ? »', sujet: 'passagers', theme: 'les passagers', suite: [
        { id: 'eveque', ton: 'relancer', dit: '« Le 4 ? »', table: 'passagers.eveque' },
        { id: 'docteur', ton: 'relancer', dit: '« Le 3, le médecin ? »', table: 'passagers.docteur' },
        { id: 'couple', ton: 'humour', dit: '« Et le couple du 5 ? »', table: 'passagers.couple' },
        { id: 'bebe', ton: 'relancer', dit: '« La dame du 2, avec son bébé ? »', table: 'passagers.bebe' },
        { id: 'ronfleur', ton: 'relancer', dit: '« Et le 8, qui ronfle d’habitude ? »', table: 'passagers.ronfleur' }
      ] },
      { id: 'toimeme', ton: 'relancer', dit: '« D’où êtes-vous, Paolo ? »', sujet: 'toimeme', suite: [
        { id: 'domodossola', ton: 'relancer', dit: '« Domodossola ? »', table: 'toimeme.domodossola' }
      ] },
      { id: 'etat', ton: 'confier', dit: '« Tout le monde a froid, ce soir. Pourquoi ? »', sujet: 'etat', suite: [
        { id: 'froid', ton: 'relancer', dit: '« Depuis quand ? »', table: 'etat.froid' }
      ] },
      { id: 'guerre', ton: 'compatir', dit: '« Vous avez fait la guerre, Paolo ? »', sujet: 'guerre', suite: [
        { id: 'isonzo', ton: 'relancer', dit: '« L’Isonzo ? »', table: 'guerre.isonzo' }
      ] },
      { id: 'police', ton: 'affirmer', dit: '« Vous avez fait votre rapport à la police ? »', sujet: 'police', suite: [
        { id: 'rapport', ton: 'insister', dit: '« Vous ne l’avez pas fait, n’est-ce pas ? »', table: 'police.rapport' }
      ] }
    ];
  });
})(typeof window !== 'undefined' ? window : globalThis);
