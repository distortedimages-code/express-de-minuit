/* Les répliques de Lausanne (format : engine.js, « les répliques » ; exemples : dialogues_londres.js).
   Les sujets à bouton deviennent des répliques d'eux-mêmes ; on écrit ici les sujets sans bouton, les suites
   qui n'en ont pas, les fils, les voix et les métiers. Chaque réplique qui reprend un sujet en garde les gardes. */
(function (G) {
  'use strict';
  var C = G.CHAPTERS && G.CHAPTERS.lausanne; if (!C) return;
  var argent = function (n) { return function (api) { return (api.s.money || 0) >= n; }; };
  var demande = function (npc, t) { return function (api) { var st = api.npcs(npc); return !!(st && st.asked && st.asked[t]); }; };
  function P(id, f) { if (C.npcs[id]) f(C.npcs[id]); }

  // ---------------------------------------------------------------- Jean-Claude, porteur à la gare
  P('jeanclaude', function (n) {
    n.adieu = '« Merci, Jean-Claude. »';
    n.dialogue = [
      { id: 'pourboire', ton: 'geste', cond: argent(0.05), toujours: true, dit: '(Lui glisser une pièce.) « Pour vos bons offices. »', sujet: 'pourboire' },
      { id: 'caisses', ton: 'relancer', cond: demande('jeanclaude', 'wellington'), dit: '« Ces caisses, à la consigne, qu’est-ce qu’il y a dedans ? »',
        r: '« Des bêtes à empailler, je suppose. Une fois, une caisse a goutté sur le quai. J’ai pas demandé. »',
        voix: [{ comp: 'Écouter', seuil: 45, dit: 'Il a baissé la voix sur « goutté ». Ce qui coulait de la caisse, il s’en souvient encore, et il préférerait que non.' }] },
      { id: 'guet', dit: '« Ce cri, la nuit, du haut de la cathédrale ? »', sujet: 'guet' },
      { id: 'duc', dit: '« On m’a parlé d’un duc français, ici. »', sujet: 'duc' },
      { id: 'lui', ton: 'compatir', dit: '« Trente ans de quai… Vous en avez porté, des malles. »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- M. Burnier, à la réception de l'hôtel
  P('burnier', function (n) {
    n.adieu = '« Merci, monsieur Burnier. »';
    n.dialogue = [
      { id: 'journal', ton: 'question', dit: '« La gazette du jour, s’il vous plaît. »', sujet: 'journal' },
      { id: 'wellington', dit: '« Un Anglais, rue Saint-Étienne, qui empaille des bêtes ? »', sujet: 'wellington' },
      { id: 'duc', dit: '« Ce duc des Esseintes, il dîne souvent ici ? »', sujet: 'duc', theme: 'le duc', suite: [
        { id: 'vin', ton: 'humour', dit: '« Il renvoie toujours le vin ? Un connaisseur. »', r: '« Un connaisseur, ou un homme qui aime qu’on se mette en peine pour lui. » Burnier sourit d’un millimètre. « À Lausanne, nous servons les deux avec la même politesse. »' }
      ] }
    ];
  });

  // ---------------------------------------------------------------- Edgar Wellington
  P('edgar', function (n) {
    n.adieu = '« Prenez soin de vous, Edgar. »';
    n.voix = [
      { comp: 'Médecine', seuil: 55, dit: 'Pupilles en tête d’épingle, sueur froide, cette façon de tirer sur sa manche. Morphine. Pas la dose d’un malade : celle d’un homme qui a cessé de compter.' },
      { comp: 'Psychologie', seuil: 45, dit: 'Il parle trop vite, rit au mauvais moment, regarde la porte. Il a peur de quelqu’un, et ce quelqu’un n’est pas dans cette pièce.' }
    ];
    n.dialogue = [
      { id: 'voir', dit: '« Je pourrais voir ce rouleau ? »', sujet: 'voir', theme: 'le rouleau', suite: [
        { id: 'turc', ton: 'relancer', dit: '« Qu’est-ce qui est écrit dessus ? »', r: '« Du vieux turc, celui des sultans, écrit comme de l’arabe. À Genève, on m’a dit que trois personnes au monde le lisaient couramment. Je n’en connais aucune. »' },
        { id: 'sur', ton: 'douter', dit: '« En lieu sûr ? Vous n’avez pas l’air sûr de grand-chose, Edgar. »', r: 'Il rit, d’un rire qui se casse. « Rien n’est sûr, depuis la Somme. Mais ça, si. Je vous le promets. » Il ne vous regarde pas en le disant.' }
      ] },
      { id: 'lausanne', dit: '« Pourquoi Lausanne ? »', sujet: 'lausanne' },
      { id: 'occulte', dit: '« Vous vous intéressez à l’occulte, m’a-t-on dit. »', sujet: 'occulte' },
      { id: 'morphine', ton: 'conflit', humeur: -1, dit: '« Depuis quand prenez-vous de la morphine, Edgar ? »', sujet: 'morphine' },
      { id: 'm_medecin', metier: 'medecin', ton: 'compatir', dit: '« Je suis médecin, Edgar. Je peux vous aider à dormir sans ça. Si vous voulez. »',
        r: 'Il se fige. Puis ses épaules tombent, d’un coup. « Le duc me la donne. Il dit que c’est pour les rêves. » Il se reprend aussitôt. « Je n’aurais pas dû dire ça. Oubliez. »', humeur: 1, apprend: ['DUC'] },
      { id: 'guerre', ton: 'compatir', dit: '« La guerre… Vous en parlez quelquefois ? »', sujet: 'guerre' },
      { id: 'fenalik', dit: '« Je reviens de Poissy. »', sujet: 'fenalik' },
      { id: 'bras', dit: '« Je cherche les morceaux d’une statue. Le bras, peut-être. »', sujet: 'bras' },
      { id: 'lui', ton: 'relancer', dit: '« Et votre métier, au juste ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- William Wellington
  P('william', function (n) {
    n.adieu = '« Au revoir, William. »';
    n.voix = [{ comp: 'Psychologie', seuil: 45, dit: 'Il ne parle pas, mais il entend tout. Et ses yeux vont sans cesse de son frère à la porte, comme un chien qui attend un coup.' }];
    n.dialogue = [
      { id: 'edgar', ton: 'compatir', dit: '« Et votre frère, William ? Il va bien ? »', sujet: 'edgar' },
      { id: 'travail', ton: 'relancer', dit: '« Sur quoi travaillez-vous, en ce moment ? »', sujet: 'travail' },
      { id: 'guerre', ton: 'douter', dit: '« Vous étiez au front, vous aussi ? »', sujet: 'guerre' },
      { id: 'duc', dit: '« Et le duc des Esseintes ? »', sujet: 'duc' }
    ];
  });

  // ---------------------------------------------------------------- le duc des Esseintes
  P('duc', function (n) {
    n.adieu = '« Mes hommages, monsieur le duc. »';
    n.voix = [
      { comp: 'Psychologie', seuil: 60, dit: 'Chaque mot est taillé, chaque geste répété devant une glace. Il ne vous parle pas : il vous regarde l’écouter. Et il s’amuse.' },
      { comp: 'Occultisme', seuil: 50, dit: 'Les bagues, à ses doigts : un sceau, un œil, un serpent qui se mord. Pas des bijoux. Des clés.' }
    ];
    n.dialogue = [
      { id: 'edgar', dit: '« Vous connaissez Edgar Wellington ? »', sujet: 'edgar' },
      { id: 'club', dit: '« On m’a parlé d’un club, le soir, à sept heures et demie. »', sujet: 'club' },
      { id: 'gisant', dit: '« Ce chevalier sans mains, à la cathédrale ? »', sujet: 'gisant', theme: 'le gisant', suite: [
        { id: 'proces', ton: 'relancer', dit: '« Perdre un procès devant Dieu ? »', r: '« On l’accusait de trahison. Il a dit non, on lui a donné une épée pour le prouver, et il a perdu. Dieu est un juge très simple, mon {cher} : il donne raison au plus fort. Je l’ai toujours trouvé un peu vulgaire. »' }
      ] },
      { id: 'reves', ton: 'confier', dit: '« Vous dormez bien, monsieur le duc ? »', sujet: 'reves' },
      { id: 'artifice', ton: 'flatter', dit: '« On dit que vous aimez ce qui est artificiel. »', sujet: 'artifice' },
      { id: 'maison', ton: 'relancer', dit: '« Où habitez-vous, à Lausanne ? »', sujet: 'maison' },
      { id: 'guet', dit: '« Le guet de la cathédrale, vous l’écoutez ? »', sujet: 'guet' },
      { id: 'conference', dit: '« Cette conférence, en ville… »', sujet: 'conference' },
      { id: 'fenalik', ton: 'douter', dit: '« Le nom de Fenalik vous dit quelque chose ? »', sujet: 'fenalik' }
    ];
  });

  // ---------------------------------------------------------------- Max von Wurtheim, au Chat noir
  P('max', function (n) {
    n.adieu = '« Bonsoir, Max. »';
    n.voix = [{ comp: 'Psychologie', seuil: 45, dit: 'Il boit pour être drôle, et il est drôle pour qu’on ne lui demande rien. Mais il a vu quelque chose chez le duc, et ça lui reste dans la gorge.' }];
    n.dialogue = [
      { id: 'tout', ton: 'insister', dit: '« Max. Dites-moi tout. Ce que vous avez vu chez lui. »', sujet: 'tout' },
      { id: 'club', dit: '« Ce club du soir, c’est quoi au juste ? »', sujet: 'club' },
      { id: 'femme', ton: 'relancer', cond: demande('max', 'duc'), dit: '« Il cache quelque chose ? Une femme, un mari ? »',
        r: '« Ou rien du tout, ce qui serait pire. Un homme qui n’a rien à cacher ne fait pas griller ses fenêtres. » Il vide son verre. « Moi, je n’ai rien à cacher, et regardez-moi. »' },
      { id: 'tournee', ton: 'geste', cond: argent(0.1), dit: '(Commander une autre bouteille.)',
        r: '« Ah ! Un homme de goût. » Il remplit les verres jusqu’au bord. « Où en étions-nous ? Ah oui. Le duc. » Il baisse la voix, pour une fois.', humeur: 1, fait: function (api) { if (api.pay) api.pay(0.1); } }
    ];
  });

  // ---------------------------------------------------------------- le guet de la cathédrale
  P('guet', function (n) {
    n.adieu = '« Bonne nuit, monsieur Morel. »';
    n.dialogue = [
      { id: 'ville', dit: '« D’ici, vous devez tout voir. »', sujet: 'ville' },
      { id: 'brouillard', ton: 'relancer', dit: '« Ce brouillard, ce soir ? »', sujet: 'brouillard',
        voix: [{ comp: 'Écouter', seuil: 45, dit: 'Il a raison. Pas de clapotis, pas de corne de bateau. Le brouillard étouffe tout, jusqu’au bruit de vos pas sur les marches.' }] },
      { id: 'chats', ton: 'relancer', cond: demande('guet', 'maison'), dit: '« Les chats changent de trottoir ? »',
        r: '« Les chats, ça sait. Devant cette maison-là, ils traversent. Même le gros roux de la boulangère, qui ne traverse jamais pour personne. »' },
      { id: 'lui', ton: 'compatir', dit: '« Le guet, c’est une affaire de famille ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- Mlle Chappuis, au fonds ancien
  P('chappuis', function (n) {
    n.adieu = '« Merci, mademoiselle Chappuis. »';
    n.dialogue = [
      { id: 'lecteur', dit: '« M. des Esseintes vient lire ici ? »', sujet: 'lecteur' },
      { id: 'musee', ton: 'flatter', dit: '« Un bien beau palais. »', sujet: 'musee' },
      { id: 'lui', ton: 'relancer', dit: '« Le fonds ancien, c’est vous seule ? »', sujet: 'lui' },
      { id: 'm_professeur', metier: ['professeur', 'archeologue', 'antiquaire', 'ecrivain'], dit: '« Un fonds ancien dont personne ne veut, c’est souvent le plus intéressant. »',
        r: 'Elle rougit, ravie. « Vous êtes bien le premier à le dire. » Elle baisse la voix. « Il y a des livres, là-dedans, que je n’ose pas ouvrir. Et d’autres que quelqu’un ouvre la nuit. »', humeur: 1 }
    ];
  });

  // ---------------------------------------------------------------- le commissaire Rochat
  P('rochat', function (n) {
    n.adieu = '« Merci, monsieur le commissaire. »';
    n.voix = [{ comp: 'Psychologie', seuil: 50, dit: 'Un homme prudent qui protège sa ville et sa retraite, dans cet ordre. Il sait que le duc n’est pas net. Il ne veut pas le savoir officiellement.' }];
    n.dialogue = [
      { id: 'duc', dit: '« Que pouvez-vous me dire du duc des Esseintes ? »', sujet: 'duc' },
      { id: 'conference', ton: 'compatir', dit: '« La conférence doit vous donner du travail. »', sujet: 'conference' },
      { id: 'lui', ton: 'relancer', dit: '« Vous êtes à Lausanne depuis longtemps ? »', sujet: 'lui' }
    ];
  });

  // ---------------------------------------------------------------- dans le train : Morand et le maître d'hôtel
  P('morand', function (n) {
    n.adieu = '« Merci, Morand. »';
    n.dialogue = [
      { id: 'repas', ton: 'relancer', dit: '« Le wagon-restaurant, c’est par où ? »', sujet: 'repas' },
      { id: 'passagers', dit: '« Qui voyage avec nous ? »', sujet: 'passagers' }
    ];
  });
  P('maitre', function (n) {
    n.adieu = '« Merci. »';
    n.voix = [{ comp: 'Psychologie', seuil: 40, dit: 'Il compte les chaises comme on récite un chapelet. Il a vu quelque chose ce matin, et il n’a pas de mot pour ça.' }];
    n.dialogue = [
      { id: 'chaise', ton: 'douter', dit: '« Il manque une chaise, n’est-ce pas ? »', sujet: 'chaise' }
    ];
  });
})(typeof window !== 'undefined' ? window : globalThis);
