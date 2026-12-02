/* Chapitre 4 — Milan : les personnages (qui ils sont, ce qu'ils savent, ce qu'ils disent quand on les lance).
   Leurs répliques sont dans dialogues_milan.js ; ce qu'ils font dans l'intrigue, dans milan.js et milan_scala.js. */
(function (G) {
  'use strict';
  var P = G.CHAPTERS && G.CHAPTERS.milan, L = G.CHAPTERS && G.CHAPTERS.londres;
  if (!P || !L || !L._h) return;
  var H = L._h, T = H.T, M = P._h, hour = M.hour, day = M.day, jr = M.jr, amis = M.amis, connu = M.connu, apprendre = M.apprendre, D = 1440;
  function sait(c) { return function (api) { return api.sait(c); }; }
  function fl(k) { return function (api) { return !!api.flag(k); }; }

  P.npcs = {
    // ---------------------------------------------------------------- Tonio, porteur à la gare
    tonio: H.npc({ id: 'tonio', name: 'Tonio, porteur', short: 'Tonio', patience: 10, cooldown: 15, selfKeys: ['TONIO'], lieux: ['mi_gare'],
      greet: function (api, first) { api.npc('tonio', first ? 'Un petit homme sec en blouse bleue, une plaque de cuivre numérotée à la casquette, qui porte votre valise comme si elle ne pesait rien. « Tonio, signore. Trente ans de gare. Les Anglais, les Allemands, les princes, les cocottes : je les ai tous portés. Où je vous emmène ? »' : api.fresh('toG', ['« Ah, l’Anglais{e} ! »', 'Tonio soulève sa casquette.', '« Encore besoin de Tonio ? »'])); },
      bye: '« Arrivederci ! Et méfiez-vous des chemises noires : elles ne mordent pas, mais elles aboient fort. »',
      deflect: ['« Ça, signore, je ne sais pas. »', '« Demandez-moi un hôtel, un train, une adresse. Le reste, c’est pour les curés. »', 'Il hausse les épaules, très haut.'],
      topics: [
        T('hotel', ['HOTEL', 'HOTELMI', 'CHAMBRE', 'DORMIR'], function (api) { api.npc('tonio', amis(api) ? '« L’Octogone, dans la Galleria ? Les chambres de la signora Cavollaro ! » Il ôte sa casquette, la remet. « Je vous mets dans un fiacre, cinq minutes, le cocher vous dépose sous l’arche. »' : '« Un hôtel ? Avec la première de la Scala, tout est plein. Essayez l’Octogone, dans la Galleria : c’est cher, mais le concierge garde toujours une chambre pour les étrangers qui ont l’air de payer. Vous avez l’air. »'); }, { chip: 'Un hôtel' }),
        T('ville', ['DESTINATIONS', 'TAXI', 'VISITER', 'DUOMO', 'SCALA', 'GALLERIA'], function (api) { api.npc('tonio', '« Milan, c’est simple : au milieu, le Duomo. À côté, la Galleria. Au bout de la Galleria, la Scala. Le reste, c’est des usines, des canaux et des gens qui travaillent. Les tramways vont partout, les fiacres aussi, et les chemises noires encore plus. »'); api.chips(M.destChips(api).slice(0, 5)); }, { chip: 'Se déplacer dans Milan' }),
        T('chemises', ['CHEMISES', 'POLICE', 'PASSEPORT'], ['Il jette un coup d’œil vers le quai, où le jeune homme au brassard regarde ailleurs. « Les miliciens ? Depuis octobre, ils sont partout : dans les gares, dans les trams, à la porte des usines. Ils contrôlent, ils vérifient, ils corrigent. Avec un bâton, ou une bouteille d’huile de ricin. » Il sourit très large. « Moi, je les aime beaucoup. Écrivez-le, si on vous demande. »'], { chip: 'Les chemises noires' }),
        T('chantier', ['GAREMI'], ['« La nouvelle gare ? Ils ont commencé avant la guerre. Puis la guerre, puis la grève, puis l’argent. Maintenant, c’est un temple sans dieu. Les gamins jouent dedans, et les chats. Mussolini dit qu’il la finira. Il dit qu’il finira tout. »']),
        T('lires', ['LIRES', 'ARGENT', 'PRIX'], ['« Changez au guichet du hall, pas aux types du parvis. La lire baisse chaque matin, signore : ne gardez pas vos livres, ne gardez pas vos lires, gardez vos pourboires pour Tonio. »']),
        T('train', ['TRAIN', 'VOYAGE', 'BILLETS', 'SIMPLON'], function (api) { var j = jr(api); api.npc('tonio', '« Le Simplon-Orient, pour Venise ? Il passe tous les matins vers neuf heures, quand la neige du Simplon le laisse passer. ' + (j >= 3 ? 'Aujourd’hui, il a du retard : la neige, là-haut. Beaucoup de retard. Restez près du buffet. »' : 'Votre billet ? » Il le regarde, le retourne. « La Compagnie vous a mis dans celui de ' + (j === 2 ? 'demain' : j === 1 ? 'après-demain' : 'dans trois jours') + '. Vous avez le temps de voir la Scala. »')); }, { chip: 'Le train pour Venise' }),
        T('cavollaro', ['CAVOLLARO', 'OPERA', 'PREMIERE'], function (api) { api.npc('tonio', '« La Cavollaro ? » Il se signe. « Disparue, signore ! Toute la ville en parle. Elle est arrivée par le même train que vous, il y a trois jours, avec dix-sept malles, je les ai portées moi-même. Et avant-hier soir, pfft. Plus personne. Les journaux disent qu’elle s’est enfuie avec un ténor. Les ténors, je les porte aussi : ils n’ont pas l’air de gens qui enlèvent. »'); P.disparition(api); }, { chip: 'La Cavollaro', chipCond: function (api) { return amis(api) || api.sait('DISPARUE'); } }),
        T('lui', ['TOIMEME'], ['« Trente ans de gare, dont trois à porter des obus sur le Carso, ce qui revient au même, en plus lourd. Une femme, cinq enfants, une sœur nonne, et un fils dans la milice. » Il fait la grimace. « On ne choisit pas ses enfants. »']),
        T('pourboire', ['DONNER', 'ARGENT'], function (api) { if (!api.pay(0.03)) { api.npc('tonio', '« Laissez, laissez, la prochaine fois. »'); return; } api.npc('tonio', api.fresh('toTip', ['« Grazie mille ! » Le billet disparaît dans sa blouse.', '« Vous êtes un vrai signore. Si vous avez besoin de quoi que ce soit, Tonio est à la gare de six heures à dix heures du soir. »'])); api.calm('tonio', 2); }, { noFollow: true })
      ] }),

    // ---------------------------------------------------------------- Ottone, concierge de l'hôtel de l'Octogone
    ottone: H.npc({ id: 'ottone', name: 'Ottone, concierge', short: 'Ottone', patience: 10, cooldown: 15, selfKeys: ['OTTONE', 'RECEPTION'], lieux: ['mi_hotel'],
      greet: function (api, first) { if (first && !api.flag('chambres')) return; api.npc('ottone', api.fresh('otG', ['« Signore ? »', 'Ottone lisse ses moustaches cirées.', '« À votre service. »'])); },
      bye: '« Je vous en prie. »',
      deflect: ['« Je crains de ne pas comprendre, signore. »', '« Si vous permettez, je ne vois pas. »', 'Un sourire de concierge, poli et vide.'],
      topics: [
        T('chambre', ['CHAMBRE', 'HOTEL', 'HOTELMI', 'DORMIR'], ['« Vos chambres donnent sur la Galleria, au deuxième. On dîne à huit heures, on soupe après le théâtre, et le portier de nuit veille jusqu’au matin. »'], { chip: 'Votre chambre' }),
        T('cavollaro', ['CAVOLLARO', 'OPERA'], function (api, n) {
          P.disparition(api);
          if (n === 0) { api.npc('ottone', '« Elle est arrivée il y a trois jours, avec dix-sept malles et une femme de chambre qu’elle a renvoyée à Paris le lendemain, après une dispute. Elle répétait à la Scala toute la journée. Le soir, elle soupait seule dans sa suite. Et tous les jours, des roses. » Il baisse la voix. « Des roses rouges, trois douzaines, sans carte. »'); return; }
          api.npc('ottone', '« Avant-hier, à onze heures du soir, elle est descendue. Pas de manteau, pas de chapeau, une robe du soir. Elle m’a dit : « Je vais prendre l’air dans la Galleria, Ottone. On m’attend. » Elle avait l’air heureuse. Très heureuse. Comme on est heureux avant une bêtise. » Il pose les mains à plat sur le comptoir. « Elle n’est jamais remontée. »');
        }, { chip: 'Caterina' }),
        T('roses', ['FLEURS', 'NOTE'], ['« Trois douzaines par jour, livrées par un fleuriste de la via Manzoni. Il dit que le client paie d’avance, en liquide, et qu’il ne donne pas son nom. Un vieux monsieur, très poli. » Il hésite. « Les roses sont toujours dans sa suite. Personne n’a osé les jeter. »'], { cond: function (api) { var st = api.npcs('ottone'); return !!(st && st.asked && st.asked.cavollaro); } }),
        T('suite', ['CHAMBRE', 'CAVOLLARO', 'FOUILLER'], function (api) { api.npc('ottone', '« Sa suite ? La police est venue, a regardé, a pris des notes, et elle est repartie. » Il décroche une clé. « Vous étiez ses amis. Elle a payé vos chambres. Je pense qu’elle ne m’en voudrait pas. Mais vous ne touchez à rien. »'); api.flag('suitePermise', true); }, { chip: 'Sa suite', chipCond: function (api) { return api.sait('DISPARUE') && !api.flag('suiteVue'); } }),
        T('journal', ['JOURNAL'], function (api) { api.npc('ottone', '« Le Corriere du jour, signore. » Il vous le tend, plié en quatre.'); P.lireCorriere(api); }, { noFollow: true, chip: 'Le journal' }),
        T('premiere', ['PREMIERE', 'SCALA', 'BILLETS'], function (api) { api.npc('ottone', api.item(M.BILLETS) ? '« Vous avez des places pour la première ? Au premier rang ? » Il ouvre de grands yeux. « Gardez-les sur votre cœur, signore. Il y a des comtes qui donneraient leur château pour être assis à votre place. Jeudi soir, huit heures précises. À la Scala, on ne fait pas attendre le rideau. »' : '« La première ? Complet depuis un mois. Le soir même, au guichet du poulailler, on vend des places debout, pour ceux qui font la queue depuis le matin. Les étudiants y dorment sur le trottoir. »'); }, { chip: 'La première' }),
        T('lieux', ['DESTINATIONS', 'TAXI', 'VISITER', 'BRERA', 'QUESTURA', 'LIVRE'], function (api) { api.npc('ottone', '« La Scala est au bout de la Galleria, l’entrée des artistes donne sur la rue derrière. Le Duomo, de l’autre côté. Pour les livres et les journaux anciens, la bibliothèque de Brera, à dix minutes. La questure est via Fatebenefratelli, si jamais. » Il vous note tout sur une carte de l’hôtel.'); apprendre(api, 'mi_brera'); api.chips(M.destChips(api).slice(0, 5)); }, { chip: 'Se déplacer' }),
        T('voix', ['ARIA', 'CHANTER', 'NUIT'], function (api) { api.npc('ottone', api.flag('voixEntendue') ? '« Vous aussi ? » Il pâlit. « Le portier de nuit l’entend depuis deux nuits. Une voix de femme, sous la coupole, à minuit. Il dit que c’est la sienne. Celle de la signora. Je lui ai dit de se taire, ou de changer de vin. »' : '« Une voix ? » Il se tait, puis se penche. « Le portier de nuit dit qu’il l’entend depuis deux nuits, à minuit, sous la coupole. Une voix de femme qui chante Aïda. Il dit que c’est la sienne. Celle de la signora. Je lui ai dit de changer de vin. »'); api.flag('voixRumeur', true); }, { chip: 'Une voix, la nuit ?', chipCond: function (api) { return api.flag('voixEntendue') || api.sait('DISPARUE') && jr(api) >= 1; } }),
        T('passeport', ['PASSEPORT', 'POLICE'], ['« Votre passeport, signore. Je dois porter votre nom au registre, la questure le lit tous les matins. Depuis l’automne, elle lit tout. »']),
        T('lui', ['TOIMEME'], ['« Ottone Bellotti. Vingt-deux ans à l’Octogone. J’ai monté le petit déjeuner de rois qui n’en sont plus, et je descends celui de gens qui le seront peut-être. » Il ne précise pas lesquels.']),
        T('pourboire', ['DONNER', 'ARGENT'], function (api) { if (!api.pay(0.05)) { api.npc('ottone', '« Inutile, signore. »'); return; } api.npc('ottone', '« Merci, signore. » Le billet disparaît sous le registre, et la conversation se réchauffe d’un degré.'); api.calm('ottone', 2); }, { noFollow: true })
      ] }),

    // ---------------------------------------------------------------- Marco, portier de l'entrée des artistes
    marco: H.npc({ id: 'marco', name: 'Marco, portier de la Scala', short: 'Marco', patience: 9, cooldown: 20, selfKeys: ['MARCO'], lieux: ['mi_scala'],
      greet: function (api, first) { api.npc('marco', first ? 'Un vieux portier en casquette galonnée, derrière un guichet vitré, un chat roux sur les genoux. Il vous regarde par-dessus ses lunettes. « On n’entre pas, signore. Les artistes, les machinistes, les couturières, les pompiers. Vous êtes pompier ? »' : api.fresh('maG', ['Marco lève les yeux de son journal.', '« Encore vous. »', 'Le chat roux vous regarde, Marco aussi.'])); },
      bye: '« Bonne journée, signore. »',
      deflect: ['« Je garde une porte, signore. Je ne réponds pas aux devinettes. »', 'Il caresse son chat.', '« Hm. »'],
      topics: [
        T('entrer', ['ALLER', 'SCALA', 'COULISSES', 'RISCHONTI', 'PASSEPORT'], function (api) { if (P.entrerScala) P.entrerScala(api); }, { chip: 'Entrer' }),
        T('cavollaro', ['CAVOLLARO', 'OPERA'], function (api, n) { api.flag('scalaVue', true); if (api.flag('marcoParle')) { api.npc('marco', '« Je vous ai tout dit, signore. Et je n’aurais pas dû. »'); return; } api.npc('marco', n === 0 ? '« La signora ? Elle répétait ici tous les jours, jusqu’à ce qu’elle disparaisse. Elle me donnait des chocolats pour le chat. » Il regarde la rue, une seconde de trop, vers la place. « Je n’ai rien vu, signore. Rien du tout. »' : '« Rien, je vous dis. » Il gratte le chat entre les oreilles, plus fort qu’il ne faudrait. Le chat proteste.'); }, { chip: 'Caterina' }),
        T('accidents', ['ACCIDENTS', 'COSTUMES', 'COULISSES'], ['« La malédiction ? » Il se signe, sans honte. « Depuis l’automne. Le vieux Fumagalli, d’abord, mort dans son atelier, la poitrine griffée jusqu’au sang par ses propres ongles. Puis un contrepoids qui tombe, un incendie aux perruques. Les machinistes ne restent plus seuls la nuit. Moi, j’ai le chat. Les chats, ça voit. »'], { chip: 'La malédiction' }),
        T('benito', ['BENITO'], ['« Le chauffeur ? Il passe tous les jours vers cinq heures, il monte voir le costumier, il redescend vers sept, et il repart avec la voiture. Il me donne des cigarettes. » Il en sort une de sa poche, la regarde, la remet. « Je ne les fume pas. »'], { cond: sait('BENITO') }),
        T('faccia', ['FACCIA'], ['« Le commendatore ? Il a payé les décors, les costumes, le chœur. Il a sa loge, la quatorze, au deuxième rang. Il vient à toutes les répétitions, avec sa bête sur l’épaule. Les chanteurs n’aiment pas chanter devant cette bête. Ils disent qu’elle les regarde des deux yeux en même temps, chacun de son côté. »'], { cond: sait('FACCIA') }),
        T('lui', ['TOIMEME'], ['« Marco. Quarante ans à cette porte. J’ai vu passer Verdi, une fois, j’avais seize ans. Il m’a demandé où étaient les toilettes. C’est le plus beau jour de ma vie. »']),
        T('pourboire', ['DONNER', 'ARGENT'], function (api) { if (P.pourboireMarco) P.pourboireMarco(api); }, { noFollow: true })
      ] }),

    // ---------------------------------------------------------------- Paolo Rischonti, régisseur
    rischonti: H.npc({ id: 'rischonti', name: 'Paolo Rischonti, régisseur', short: 'Rischonti', patience: 7, cooldown: 25, selfKeys: ['RISCHONTI'],
      greet: function (api, first) { api.npc('rischonti', first ? 'Un homme maigre en bras de chemise, un crayon derrière chaque oreille, un troisième entre les dents, qui parle à quatre personnes à la fois sans en écouter aucune. Il se tourne vers vous comme vers une catastrophe de plus. « Rischonti, régisseur. Vous êtes qui, vous ? Non : vous voulez quoi ? »' : api.fresh('riG', ['« Vous, encore ! Vite, vite. »', 'Rischonti retire le crayon de sa bouche.', '« Je n’ai pas le temps. Dites. »'])); },
      bye: '« Allez, allez, j’ai un opéra sur les bras. »',
      deflect: ['« Je n’ai pas le temps de comprendre ça. »', 'Il crie un ordre vers les cintres, et revient à vous, ailleurs.', '« Hein ? »'],
      topics: [
        T('cavollaro', ['CAVOLLARO'], ['« Disparue ! À quatre jours de la première ! » Il lève les bras. « Elle a répété avant-hier jusqu’à onze heures, elle était sublime, elle était heureuse, elle a dit « à demain, Paolo ». Et puis rien. Le maestro a fait une crise. La direction a fait une crise. Moi, je n’ai pas le temps de faire une crise. »'], { chip: 'Caterina' }),
        T('premiere', ['PREMIERE', 'OPERA', 'ARIA'], ['« Jeudi, huit heures, rideau. Avec la Cavollaro, ou avec la petite Sarti, sa doublure, que je vais devoir pousser sur scène avec un balai. Quatre actes, le triomphe au deuxième, le Nil au troisième, le tombeau au quatrième. Le commendatore a payé un char doré pour le triomphe. »'], { chip: 'La première' }),
        T('accidents', ['ACCIDENTS', 'COSTUMES'], ['« La malédiction du costumier ? Des sottises de machinistes. » Il baisse la voix. « Des sacs de sable qui tombent là où quelqu’un se tenait cinq minutes plus tôt. Toujours près de l’atelier. Toujours près des mannequins. Toujours quand le chauffeur du commendatore est dans la maison. » Il se mord la langue. « Oubliez. »'], { chip: 'Les accidents' }),
        T('mecene', ['ARGENT', 'DECOR'], function (api) { api.npc('rischonti', '« Notre mécène ? Le commendatore Faccia. Il a payé cette Aïda de sa poche : les décors, les costumes, le char du triomphe. Il ne demande rien. Il vient à toutes les répétitions, il s’assied dans sa loge, et il écoute. » Il hésite. « Il écoutait surtout la Cavollaro. »'); api.flag('facciaNom', true); }, { chip: 'Qui paie tout ça ?' }),
        T('faccia', ['FACCIA'], function (api) { api.flag('mannequinsSus', true); api.npc('rischonti', '« Un vieux filateur, riche comme le Pô. Il est poli, discret, il ne touche à rien, il ne demande rien. Sauf une chose : que les sept mannequins de Paris restent à l’atelier. Il y tient. Il dit qu’ils portent chance. » Il rit, sans joie. « Ils portent surtout malheur. »'); }, { cond: sait('FACCIA') }),
        T('doublure', ['ORNELLA'], ['« Ornella Sarti. Vingt-deux ans, une jolie voix, pas encore une grande voix. Elle doit chanter Aïda devant tout Milan dans deux jours, et elle vomit entre chaque acte. Allez lui parler, si vous voulez : elle est sur le plateau, elle répète, elle pleure. »'], { chip: 'La doublure' }),
        T('visiter', ['COULISSES', 'ALLER', 'VISITER', 'PASSEPORT'], function (api) { if (P.donnerPasse) P.donnerPasse(api); }, { chip: 'Visiter les coulisses', chipCond: function (api) { return !api.item(M.PASSE); } }),
        T('lui', ['TOIMEME'], ['« Paolo Rischonti, trente ans de théâtre, deux ulcères, une femme qui ne m’a pas vu depuis Noël. Je fais tourner une maison de huit cents personnes où chacun croit être le seul à compter. »'])
      ] }),

    // ---------------------------------------------------------------- Ornella Sarti, la doublure
    ornella: H.npc({ id: 'ornella', name: 'Ornella Sarti, la doublure', short: 'Ornella', patience: 9, cooldown: 20, selfKeys: ['ORNELLA'],
      greet: function (api, first) { api.npc('ornella', first ? 'Une jeune femme aux joues rondes, dans une robe de répétition trop grande pour elle, qui serre une partition contre sa poitrine comme un bouclier. Elle a pleuré, et elle va recommencer. « Vous êtes de la presse ? Je ne dis rien à la presse. Le signor Rischonti dit que je ne dis rien à la presse. »' : api.fresh('orG', ['Ornella vous sourit, un peu.', '« Ah, c’est vous. »', 'Ornella referme sa partition.'])); },
      bye: '« Priez pour moi jeudi. »',
      deflect: ['« Je ne sais pas, je suis désolée. »', 'Elle regarde sa partition.', '« Pardon ? »'],
      topics: [
        T('peur', ['PREMIERE', 'ARIA', 'OPERA'], ['« Chanter Aïda à la place de la Cavollaro, devant tout Milan, avec le poulailler qui siffle au premier couac ? » Elle rit, d’un rire qui se casse. « J’ai rêvé de ça toute ma vie. Maintenant que ça arrive, je voudrais être morte. »'], { chip: 'La première' }),
        T('caterina', ['CAVOLLARO'], ['« C’est la plus grande voix que j’aie entendue. Elle m’appelait « piccola », elle me donnait des conseils, elle m’a prêté son écharpe pour ma gorge. Elle n’aurait jamais fait ça : s’enfuir à quatre jours d’une première. Jamais. Quelqu’un l’a prise. »'], { chip: 'Caterina' }),
        T('voix', ['ARIA', 'CHANTER', 'NUIT', 'LOGE'], function (api) { api.npc('ornella', '« Hier soir, après tout le monde, je suis restée répéter seule sur le plateau. Le troisième acte. Quand j’ai attaqué l’air, une autre voix a chanté avec moi, depuis la salle. Sa voix. Celle de Caterina, j’en mettrais ma main au feu. Elle venait de la loge quatorze, au deuxième rang. » Elle frissonne. « Il n’y avait personne dans la loge. Personne, sauf un vieux monsieur, tout seul, avec un caméléon sur l’épaule. Il avait la bouche ouverte. »'); api.flag('cameleonVu', true); api.flag('voixRumeur', true); }, { chip: 'Quelque chose d’étrange ?' }),
        T('accidents', ['ACCIDENTS'], ['« Avant-hier, un sac de sable est tombé des cintres juste là où je venais de m’asseoir, une minute avant. Le signor Rischonti dit que c’est la vieille corde. » Elle regarde en l’air. « La corde était coupée net. Je l’ai vue. »']),
        T('lui', ['TOIMEME'], ['« Ornella Sarti, de Bergame. Mon père est boulanger. Il viendra jeudi, au poulailler, avec toute la famille, et ils applaudiront même si je chante comme une casserole. Surtout si je chante comme une casserole. »'])
      ] }),

    // ---------------------------------------------------------------- Ercole Bassi, chef des costumes
    bassi: H.npc({ id: 'bassi', name: 'Ercole Bassi, chef des costumes', short: 'Bassi', patience: 9, cooldown: 20, selfKeys: ['BASSI'],
      greet: function (api, first) { api.npc('bassi', first ? 'Un gros homme à lunettes, en gilet, un mètre ruban autour du cou et des épingles plein la bouche, qu’il retire une à une pour vous parler. Autour de lui, des robes de pharaonne, des casques à plumes, des perruques sur des têtes de bois. « Bassi. Ercole Bassi. Si c’est pour un costume, c’est trop tard. Si c’est pour la malédiction, c’est trop tôt. »' : api.fresh('baG', ['Bassi retire ses épingles, une à une.', '« Ah. Vous. »', 'Bassi lève les yeux de sa machine à coudre.'])); },
      bye: '« Et ne touchez à rien en sortant. »',
      deflect: ['« Je couds, signore. Je ne réfléchis pas. »', 'Il remet une épingle entre ses lèvres.', '« Hm. »'],
      topics: [
        T('mannequins', ['MANNEQUIN', 'COSTUMES'], function (api) { api.npc('bassi', '« Les mannequins ? Il y en a cinquante, ici. Ah, ceux-là. » Il désigne, au fond de l’atelier, sept silhouettes d’osier et de toile alignées contre le mur, sans tête, comme des fiancées qui attendent. « Ils viennent de Paris. En 1920, la Scala a racheté tout le stock d’une couturière de la rue de la Paix qui fermait boutique. Des robes, des soieries, des galons, et ces sept-là. Six sont légers comme des plumes. Le septième… » Il ne finit pas.'); api.flag('mannequinsSus', true); api.clue('MANNEQUINS'); }, { chip: 'Les mannequins' }),
        T('lourd', ['MANNEQUIN', 'ARMURE'], ['« Le septième pèse le poids d’un homme. On s’y met à deux pour le bouger. Le vieux Fumagalli a voulu l’ouvrir, à l’automne, pour voir ce qu’il y avait dedans : il est mort la nuit même, dans cet atelier. Depuis, je ne l’ouvre pas. Je l’habille. » Il montre l’armure dorée posée sur ses épaules de toile. « Il porte l’armure de parade de Radamès. Au deuxième acte, on le met debout sur le char du triomphe. C’est le commendatore qui a voulu ça. Il paie, il décide. »'], { cond: sait('MANNEQUINS'), chip: 'Le septième' }),
        T('fumagalli', ['ACCIDENTS', 'COSTUMES'], ['« Quarante ans chef des costumes, et mon maître. On l’a retrouvé au matin, assis contre ce mannequin, la chemise ouverte, la poitrine griffée jusqu’au sang. Ses ongles. Ses propres ongles. Le médecin a dit : une crise de nerfs. » Il remet ses épingles dans sa bouche, puis les retire. « Il avait la peau du ventre couverte de petits carrés rouges. Réguliers. Comme un damier. »'], { chip: 'Fumagalli' }),
        T('faccia', ['FACCIA'], ['« Le commendatore est venu deux fois voir les mannequins. Il a voulu racheter le septième, pour un prix de fou. J’ai dit non : il appartient au théâtre. Il a souri, et il a dit : « Alors qu’il entre en scène. » C’est pour ça, l’armure, le char. Depuis, son chauffeur passe tous les jours vérifier qu’on ne l’a pas bougé. »'], { cond: sait('FACCIA') }),
        T('armure', ['ARMURE', 'PREMIERE'], ['« L’armure de Radamès, en cuivre doré, faite ici, pour cette production. Elle pèse vingt kilos. Le ténor la porte au premier acte. Au deuxième, pour le triomphe, c’est le mannequin qui la porte, debout sur le char, comme une statue du héros. Le public croit que c’est un figurant qui ne respire pas. »']),
        T('lui', ['TOIMEME'], ['« Ercole Bassi. Né dans cette maison, ou presque : ma mère était habilleuse. J’ai cousu des pourpoints pour des ténors morts depuis longtemps, et des robes pour des sopranos qui se sont mariées avec des comtes. »'])
      ] }),

    // ---------------------------------------------------------------- Arturo Faccia, le vieil homme au caméléon
    faccia: H.npc({ id: 'faccia', name: 'Le vieil homme au caméléon', short: 'Le vieil homme', patience: 14, cooldown: 30, selfKeys: ['FACCIA', 'CAMELEON'],
      greet: function (api, first) { if (P.greetFaccia) { P.greetFaccia(api, first); return; } api.npc('faccia', api.fresh('faG', ['« Signore. »', 'Le caméléon tourne un œil vers vous.', 'Le vieil homme incline la tête.'])); },
      bye: '« À jeudi, signore. Ne manquez pas le troisième acte. »',
      deflect: ['« Vous parlez comme un jeune homme pressé. Je ne suis plus pressé depuis très longtemps. »', 'Il sourit, de toutes ses dents très blanches.', 'Le caméléon change de couleur. Le vieil homme, non.'],
      topics: [
        T('lui', ['TOIMEME', 'FACCIA'], function (api) { api.npc('faccia', '« Arturo Faccia. Filateur, autrefois. La soie, signore : des milliers de petites bêtes qui se font un vêtement, et qu’on ébouillante dedans pour le leur prendre. Mon père faisait cela, et son père. » Il sourit. « On m’appelle commendatore. C’est un titre qu’on achète, à mon âge. »'); api.flag('facciaNom', true); api.clue('FACCIA'); }, { chip: 'Qui êtes-vous ?' }),
        T('cameleon', ['CAMELEON', 'ANIMAL'], ['« Tito. Il vient d’Afrique, comme Aïda. » Il caresse la petite bête du bout de l’index ; elle vire au vert sombre. « Il change de couleur, mais ce n’est rien. Ce qui est beau, c’est qu’il change de peau. Toutes les quelques semaines, il sort de l’ancienne comme d’un manteau, et il est neuf. Neuf, signore. Vous imaginez ? »'], { chip: 'Le caméléon' }),
        T('cavollaro', ['CAVOLLARO', 'ARIA'], ['Il ferme les yeux. « La plus belle voix d’Italie. Je l’ai entendue à Paris, il y a un an, et j’ai su que je voulais l’entendre pour toujours. » Il rouvre les yeux, et sourit. « On la cherche partout, n’est-ce pas ? Ne vous inquiétez pas. Elle chantera jeudi. Elle n’a jamais si bien chanté. »'], { chip: 'Caterina' }),
        T('peau', ['PEAUM', 'TORSEM'], ['« La peau, signore, c’est la seule chose que nous possédions vraiment, et c’est la première que nous perdons. Elle se fripe, elle se tache, elle se fend, et nous sommes dedans comme dans une maison qui s’écroule. » Il regarde ses mains, longuement. « Il y a des hommes qui ont trouvé comment déménager. »'], { chip: 'La peau' }),
        T('barthelemy', ['DUOMO', 'EGLISE'], ['« Vous avez vu notre saint Barthélemy, en bas ? Écorché vif, sa peau sur l’épaule comme un châle. Les fidèles passent devant sans le voir. Moi, je viens le saluer tous les jours. » Il sourit. « C’est le seul saint qui ait compris. »']),
        T('bras', ['BRAS', 'SIMULACRE'], function (api) { if (P.facciaBras) P.facciaBras(api); }, { cond: function (api) { return api.item(M.BRAS) || api.flag('brasPris'); }, chip: 'Ce que vous savez de moi' }),
        T('premiere', ['PREMIERE', 'OPERA', 'SCALA'], ['« Jeudi, j’y serai, dans ma loge. C’est moi qui ai tout payé, voyez-vous : les décors, les costumes, le char doré du triomphe. Je voulais une Aïda digne de ce soir-là. » Il regarde la ville, en bas. « Ce sera une soirée dont Milan parlera longtemps. »'], { chip: 'La première' }),
        T('milan', ['MILAN', 'TOITS', 'DESTINATIONS'], ['« D’ici, on voit tout Milan. Les usines, les canaux, la Scala, la Galleria. J’ai vu cette ville changer de peau trois fois : les Autrichiens, le roi, et maintenant ces jeunes gens en noir. Elle reste la même, dessous. Les villes savent faire ça. »'])
      ] }),

    // ---------------------------------------------------------------- Benito Andriani, chauffeur et garde du corps
    benito: H.npc({ id: 'benito', name: 'Benito, le chauffeur', short: 'Benito', patience: 5, cooldown: 40, selfKeys: ['BENITO'],
      greet: function (api, first) { api.npc('benito', first ? 'Un colosse en manteau de cuir et casquette de chauffeur, des épaules qui bouchent la porte, un visage cassé de boxeur, et deux petits yeux qui ne cillent pas. Il vous regarde comme on regarde un mur avant de le traverser. « Quoi ? »' : api.fresh('beG', ['« Encore ? »', 'Benito ne bouge pas.', 'Benito croise les bras.'])); },
      bye: 'Benito ne répond pas.',
      deflect: ['« Je comprends pas. »', 'Il hausse une épaule, lentement.', '« Hm. »'],
      repeat: [['« Déjà dit. »'], ['Benito ne répond pas.'], ['Benito regarde ailleurs.']],
      topics: [
        T('lui', ['TOIMEME', 'BENITO'], ['« Benito Andriani. Chauffeur du commendatore. » Il réfléchit. « Et le reste. »'], { chip: 'Qui êtes-vous ?' }),
        T('commendatore', ['FACCIA'], ['« Le commendatore m’a ramassé dans le ruisseau, après la guerre. Une place, un lit, un manteau. » Ses mains énormes se ferment, s’ouvrent. « Qui touche au commendatore, il me touche. »'], { chip: 'Le commendatore' }),
        T('guerre', ['GUERRE'], ['« Arditi. Le Piave. Un couteau entre les dents, de l’autre côté du fleuve, la nuit. » Il ne sourit pas. « Après, plus personne voulait de nous. Sauf lui. »']),
        T('cavollaro', ['CAVOLLARO'], ['Il ne dit rien pendant un long moment. « Je conduis. Je pose pas de questions. » Puis, plus bas : « Elle chantait bien. »'], { chip: 'Caterina' }),
        T('mannequin', ['MANNEQUIN', 'COSTUMES', 'ACCIDENTS'], ['« Le commendatore aime ses mannequins. Il veut que personne y touche. » Il fait craquer ses doigts, un par un. « Personne. »'])
      ] }),

    // ---------------------------------------------------------------- Caterina Cavollaro, à Milan
    caterina: H.npc({ id: 'caterina', name: 'Caterina Cavollaro', short: 'Caterina', patience: 10, cooldown: 15, selfKeys: ['CAVOLLARO'],
      greet: function (api, first) { if (P.greetCaterina) { P.greetCaterina(api, first); return; } api.npc('caterina', '« Caro… »'); },
      bye: '« A dopo, caro. »',
      deflect: ['Elle vous regarde sans comprendre.', 'Elle fredonne, sans voix.', '« Je ne sais plus… »'],
      topics: [
        T('nom', ['TOIMEME', 'CAVOLLARO'], function (api) { if (P.caterinaNom) P.caterinaNom(api); }, { chip: 'Son nom' }),
        T('chanson', ['ARIA', 'CHANTER', 'OPERA'], function (api) { if (P.caterinaChanson) P.caterinaChanson(api); }, { chip: 'L’air qu’elle fredonne' }),
        T('vieil', ['FACCIA', 'CAMELEON'], function (api) { if (P.caterinaFaccia) P.caterinaFaccia(api); }, { chip: 'Le vieil homme' }),
        T('train', ['TRAIN', 'VOYAGE', 'PARIS'], function (api) { if (P.caterinaTrain) P.caterinaTrain(api); }),
        T('gorge', ['VOIX', 'ARIA', 'PREMIERE'], function (api) { if (P.caterinaGorge) P.caterinaGorge(api); }, { cond: function (api) { return !!api.flag('caterinaParle'); }, chip: 'Sa voix' })
      ] }),

    // ---------------------------------------------------------------- le commissaire Rinaldi
    rinaldi: H.npc({ id: 'rinaldi', name: 'Le commissaire Rinaldi', short: 'Rinaldi', patience: 6, cooldown: 30, selfKeys: ['RINALDI', 'POLICE'], lieux: ['mi_questura'],
      greet: function (api, first) { api.npc('rinaldi', first ? 'Un homme carré aux cheveux en brosse, un insigne à la boutonnière que vous ne connaissez pas : un faisceau. Il ne se lève pas. « Rinaldi. Commissaire. Vous avez vingt minutes, signore, et j’en ai cinq. »' : api.fresh('riNG', ['« Encore vous. »', 'Rinaldi ne lève pas les yeux.', '« Dites vite. »'])); },
      bye: '« Bonne journée. Restez dans les clous. »',
      deflect: ['« Je n’ai pas compris, et je n’ai pas le temps de comprendre. »', 'Il signe un papier.', '« Ensuite ? »'],
      topics: [
        T('cavollaro', ['CAVOLLARO'], ['« Une chanteuse qui disparaît avant une première ? » Il hausse les épaules. « Un amant, des dettes, une crise de nerfs. Elles reviennent toujours, quand elles ont faim d’applaudissements. Nous avons des affaires sérieuses : des grèves, des bombes, des bolcheviks. »'], { chip: 'Caterina' }),
        T('faccia', ['FACCIA'], function (api) { api.npc('rinaldi', '« Le commendatore Faccia ? Un homme respectable. Un bienfaiteur. Il a donné de l’argent pour la Scala, pour les orphelins de guerre, pour la milice. » Il vous regarde enfin. « Il a une vieille filature à Greco, fermée depuis la guerre, où il garde ses collections. Je ne vois pas ce que vous lui voulez. Et je ne veux pas le voir. »'); apprendre(api, 'mi_greco'); api.clue('ENTREPOT'); }, { cond: sait('FACCIA'), chip: 'Le commendatore Faccia' }),
        T('benito', ['BENITO'], ['« Andriani ? Un ancien ardito. Coups et blessures, deux fois, avant que le commendatore le prenne à son service. Depuis, rien. » Il tapote un dossier. « Un homme qui a un bon patron, c’est un homme qui se tient. »'], { cond: sait('BENITO') }),
        T('arme', ['ARME', 'PASSEPORT'], ['« Les armes à feu se déclarent dans les quarante-huit heures. Les étrangers aussi. » Il sourit pour la première fois. « Surtout les étrangers. »']),
        T('chemises', ['CHEMISES', 'POLITIQUE'], ['« La milice nationale ? Des patriotes. Ils nous aident à maintenir l’ordre. » Il redresse l’insigne de sa boutonnière. « L’ordre, signore, c’est ce qui manquait à ce pays. »']),
        T('lui', ['TOIMEME'], ['« Rinaldi. Vingt ans de police. J’ai arrêté des anarchistes sous le vieux gouvernement, et je les arrête sous le nouveau. Ce sont les mêmes. Seuls les gouvernements changent. »'])
      ] }),

    // ---------------------------------------------------------------- le sacristain du Duomo
    sacristain: H.npc({ id: 'sacristain', name: 'Le sacristain du Duomo', short: 'Le sacristain', patience: 9, cooldown: 20, selfKeys: ['SACRISTAIN'], lieux: ['mi_duomo'],
      greet: function (api, first) { api.npc('sacristain', first ? 'Un petit vieux en soutane élimée, un trousseau de clés à la ceinture, qui vend des cierges et des billets pour les terrasses derrière une table de bois. « Pour les toits, c’est une lire. Pour l’âme, c’est gratuit, mais ça prend plus longtemps. »' : api.fresh('saG', ['Le sacristain agite ses clés.', '« Encore là ? »', '« Que Dieu vous garde, signore. »'])); },
      bye: '« Que Dieu vous garde. Et tenez la rampe, là-haut. »',
      deflect: ['« Ça, c’est pour monsieur le curé. »', 'Il compte ses cierges.', '« Je ne sais pas, signore. »'],
      topics: [
        T('toits', ['TOITS', 'ESCALIER', 'MONTER'], ['« Les terrasses ouvrent à neuf heures, et ferment au coucher du soleil : cinq heures et demie, en cette saison. Deux cents marches, et après, tout Milan à vos pieds, et la Madonnina au-dessus de votre tête. Allez-y au coucher du soleil. C’est là qu’elle est la plus belle. »'], { chip: 'Les toits' }),
        T('vieil', ['QUELQUUN', 'CAMELEON', 'FACCIA'], function (api) { api.npc('sacristain', '« Un vieux monsieur monte tous les jours au coucher du soleil, depuis l’automne. Très droit, très poli, un pardessus noir. Il me donne toujours un billet de dix lires pour une lire. Il porte une bête sur l’épaule. » Il se signe. « Un caméléon, il dit. Une bête qui change de couleur. Je n’aime pas qu’on fasse entrer des bêtes pareilles dans la maison de Dieu. »'); api.flag('cameleonVu', true); }, { chip: 'Qui monte là-haut ?' }),
        T('duomo', ['DUOMO', 'EGLISE', 'PRIER'], ['« Six cents ans qu’on le construit, et on n’a pas fini. On dit à Milan d’une chose qui n’en finit pas : c’est la fabrique du Duomo. » Il sourit. « Dieu n’est pas pressé. Nous, si. »']),
        T('barthelemy', ['TORSEM', 'PEAUM'], ['« Saint Barthélemy ? On l’a écorché vif, en Arménie. Le sculpteur l’a montré avec sa peau sur l’épaule, pour qu’on voie bien. Les enfants en ont peur. » Il baisse la voix. « Le vieux monsieur à la bête, lui, il s’arrête toujours devant. Il lui parle. »']),
        T('lui', ['TOIMEME'], ['« Quarante ans au Duomo. Je connais chaque saint par son nom, et il y en a trois mille. Quand je mourrai, je voudrais être statue. Il reste de la place, là-haut. »']),
        T('pourboire', ['DONNER', 'ARGENT'], function (api) { if (!api.pay(0.02)) { api.npc('sacristain', '« Gardez, signore, gardez. »'); return; } api.npc('sacristain', '« Pour les pauvres. Dieu vous le rendra. » Il glisse le billet dans le tronc, et vous tend un cierge que vous n’avez pas demandé.'); api.calm('sacristain', 2); }, { noFollow: true })
      ] }),

    // ---------------------------------------------------------------- Mlle Valli, bibliothécaire à Brera
    valli: H.npc({ id: 'valli', name: 'Mlle Valli, bibliothécaire', short: 'Mlle Valli', patience: 9, cooldown: 20, selfKeys: ['VALLI'], lieux: ['mi_brera'],
      greet: function (api, first) { api.npc('valli', first ? 'Une jeune femme à lunettes rondes, un crayon dans le chignon, qui parle français avec un accent de Turin et la précision d’un fichier. « Valli. Je suis à vous. Que cherchez-vous ? Soyez précis : nous avons huit cent mille volumes. »' : api.fresh('vaG', ['Mlle Valli remonte ses lunettes.', '« Oui ? »', 'Mlle Valli pose son crayon.'])); },
      bye: '« Bonne lecture. »',
      deflect: ['« Pouvez-vous préciser ? »', 'Elle note quelque chose, puis le rature.', '« Ce n’est pas classé ainsi. »'],
      topics: [
        T('journaux', ['JOURNAL', 'ACCIDENTS', 'SCALA'], ['« Les journaux ? La salle du fond. Le Corriere, la Perseveranza, le Secolo, reliés par trimestre. Les échos de théâtre sont en page trois. Prenez votre temps, et un manteau : on ne chauffe pas cette salle-là. »'], { chip: 'Les journaux' }),
        T('faccia', ['FACCIA', 'ENTREPOT'], ['« Les Faccia ? Une famille de filateurs. Vous trouverez leur notice dans l’annuaire des soieries lombardes, rayon du commerce. Il y a des portraits gravés. » Elle hésite. « Le commendatore est venu ici, l’an dernier. Il a demandé un livre que nous n’avons pas : un traité en latin, sur la peau. Il a été très déçu. »'], { cond: sait('FACCIA'), chip: 'Les Faccia' }),
        T('cameleon', ['CAMELEON', 'ANIMAL'], ['« Le caméléon ? Chamaeleo chamaeleon. Il change de couleur selon la lumière, la peur, la colère. Et il mue, comme le serpent, mais par lambeaux. Les Anciens disaient qu’il vivait d’air. » Elle sourit. « Les Anciens disaient beaucoup de choses. »'], { cond: sait('CAMELEON') }),
        T('couturiere', ['MANNEQUIN', 'COSTUMES'], ['« Une couturière parisienne, avant la guerre ? Nous avons les annuaires de la mode de Paris, un peu. Rue de la Paix, en 1914, il y en avait vingt. » Elle feuillette, s’arrête. « Celle-ci a fermé en 1919, après un procès : une cliente disait que ses robes lui donnaient de l’urticaire. En damier. » Elle relève les yeux. « C’est ce qui est écrit. »'], { cond: sait('MANNEQUINS') }),
        T('lui', ['TOIMEME'], ['« Lucia Valli. Docteur en lettres, ce qui ne sert à rien, et bibliothécaire, ce qui sert à tout. Je classe le monde, signore. Il ne se laisse pas faire. »'])
      ] }),

    // ---------------------------------------------------------------- Maria Stagliani, sur le quai
    maria: H.npc({ id: 'maria', name: 'Maria Stagliani', short: 'Maria', patience: 8, cooldown: 20, selfKeys: ['STAGLIANI'],
      greet: function (api, first) { api.npc('maria', first ? 'Une jeune femme en grand deuil, voile noir relevé sur un visage très pâle, qui serre contre elle un sac de voyage et un livre de prières. « Pardonnez-moi. On m’a dit que vous alliez à Venise, vous aussi. Je ne voudrais pas voyager seule. » Elle hésite. « Maria Stagliani. »' : api.fresh('maRG', ['Maria lève les yeux de son livre.', '« Oui ? »', 'Maria rabat son voile.'])); },
      bye: '« À tout à l’heure, dans le train. »',
      deflect: ['Elle ne semble pas avoir entendu.', '« Pardon, j’étais ailleurs. »', 'Elle serre son livre de prières.'],
      topics: [
        T('lui', ['TOIMEME', 'STAGLIANI'], ['« Je rentre à Venise. Mon père est mort avant-hier. » Elle dit cela très vite, pour s’en débarrasser. « Je suis en pension chez les sœurs, à Milan. On m’a télégraphié hier. L’enterrement est dans trois jours, sur une île de la lagune. »'], { chip: 'Qui est-elle ?' }),
        T('venise', ['VENISE', 'PISTE', 'DESTINATIONS'], ['« Venise, en hiver ? Elle est grise, et elle sent la vase, et elle est la plus belle chose du monde. » Elle se tait. « Mon père disait qu’on n’y rentre jamais vraiment. On y revient. »'], { chip: 'Venise' }),
        T('deuil', ['MORT', 'DIEU'], ['« Il était malade depuis longtemps. Je devrais être préparée. » Elle regarde ses gants noirs. « On n’est jamais préparée, n’est-ce pas ? Pas à ce qui vient après. »']),
        T('voyage', ['TRAIN', 'VOYAGE'], ['« Quatre heures jusqu’à Venise, si la neige le permet. Je lirai. Je prierai. Je regarderai la plaine. » Elle esquisse un sourire. « Et si vous parlez un peu, je ne penserai pas. »'])
      ] })
  };

  // ================================================================ la conversation libre : qui ils sont, ce qu'ils savent
  P.fiches = {
    tonio: { groupe: 'peuple', reg: 'populaire', pa: true, tics: ['Ecco,', 'Allora,'],
      dada: ['J’ai porté les malles de la Duse, une fois. Elle m’a donné un œillet. Je l’ai encore, sec, dans mon missel.', 'La nouvelle gare, quand elle sera finie, j’aurai deux kilomètres de quai à faire. Je serai mort avant.'],
      moi: { nom: '« Tonio. Antonio Brambilla, mais personne ne le sait. »', age: '« Cinquante ans, et des genoux de quatre-vingts. »', origine: '« De Lodi, à côté. Des paysans. »', famille: '« Une femme, cinq enfants, une sœur nonne, et un fils dans la milice. »', metier: '« Facchino. Porteur à la gare centrale. »', loisirs: '« Les boules, le dimanche, au bord du canal. »' },
      sait: { HOTEL: '« L’Octogone, c’est le meilleur. »', TRAIN: '« Le Simplon-Orient, neuf heures, tous les matins. »', CHEMISES: '« Je ne dis rien, signore. »' } },
    ottone: { groupe: 'hotel', reg: 'formel', pa: true, tics: ['Si vous permettez,', 'Naturellement,'],
      dada: ['Nous avons eu un maharadjah au premier, en 1912. Il avait apporté son éléphant. L’éléphant n’est pas monté.', 'Verdi est mort dans l’hôtel d’en face. Nous ne leur avons jamais pardonné.'],
      moi: { nom: '« Ottone Bellotti. »', age: '« Cinquante-cinq ans, signore. »', origine: '« De Milan. De la Galleria, presque. »', famille: '« Une épouse, deux filles mariées, et l’hôtel. »', metier: '« Concierge. Je sais tout, et je ne dis rien. »', loisirs: '« La Scala, du poulailler, le lundi. »' },
      sait: { CAVOLLARO: '« Une grande dame, très gentille avec le personnel. »', PREMIERE: '« Jeudi, huit heures. »' } },
    marco: { groupe: 'peuple', reg: 'populaire', pa: true, tics: ['Ecco,', 'Senta,'],
      dada: ['Le chat s’appelle Rigoletto. Il n’aime pas les ténors.', 'J’ai vu entrer et sortir tous les plus grands. Ils ont tous oublié leur parapluie une fois.'],
      moi: { nom: '« Marco. »', age: '« Soixante-quatre ans. »', origine: '« Du quartier de Brera. »', famille: '« Le chat. »', metier: '« Portier de l’entrée des artistes. »', loisirs: '« La musique, d’ici. On entend tout, par le couloir. »' },
      sait: { SCALA: '« La plus belle maison du monde. »', ACCIDENTS: '« La malédiction. »' } },
    rischonti: { groupe: 'mondain', reg: 'familier', pa: true, tics: ['Presto,', 'Madonna,'],
      dada: ['Quatre cents costumes, cent vingt choristes, trois chevaux et un ténor. Devinez qui donne le plus de souci.', 'Le maestro veut un silence absolu avant l’ouverture. À la Scala, le silence absolu, ça n’existe pas : il y a toujours quelqu’un qui tousse au poulailler.'],
      moi: { nom: '« Paolo Rischonti. »', age: '« Quarante-six ans. »', origine: '« De Crémone, la ville des violons. »', famille: '« Une femme qui ne me voit plus. »', metier: '« Régisseur général. »', loisirs: '« Dormir. Quand on me laisse. »' },
      sait: { PREMIERE: '« Jeudi, huit heures, rideau. »', ACCIDENTS: '« Des sottises. »' } },
    ornella: { groupe: 'mondain', reg: 'familier', pa: true, tics: ['Mamma mia,', 'Oh,'],
      dada: ['Je bois du lait chaud avec du miel. Caterina boit du champagne. Je crois que c’est là toute la différence.', 'Mon professeur disait que j’avais une voix de rossignol. Les rossignols ne chantent pas devant deux mille personnes.'],
      moi: { nom: '« Ornella Sarti. »', age: '« Vingt-deux ans. »', origine: '« De Bergame. »', famille: '« Un père boulanger, une mère, quatre frères. »', metier: '« Soprano. Doublure, pour l’instant. »', loisirs: '« Je brode, pour ne pas penser. »' },
      sait: { CAVOLLARO: '« Elle n’aurait jamais fait ça. »' } },
    bassi: { groupe: 'peuple', reg: 'familier', pa: true, tics: ['Ecco,', 'Vede,'],
      dada: ['Une perruque de pharaon, c’est trois semaines de travail et du crin de cheval. Les pharaons avaient de la chance d’être chauves.', 'On me demande toujours des costumes historiques. L’histoire, ça ne se coud pas : on invente.'],
      moi: { nom: '« Ercole Bassi. »', age: '« Cinquante et un ans. »', origine: '« Né à la Scala, presque. »', famille: '« Ma mère était habilleuse. »', metier: '« Chef des costumes. »', loisirs: '« La pêche, à Côme, l’été. Les poissons n’ont pas d’épaules à mesurer. »' },
      sait: { MANNEQUIN: '« Ne touchez pas au septième. »', COSTUMES: '« Quatre cents costumes pour cette Aïda. »' } },
    faccia: { groupe: 'occultiste', reg: 'soutenu', tics: ['Voyez-vous,', 'Signore,'],
      dada: ['La soie, voyez-vous, c’est une peau qu’on vole à une bête. Les plus belles choses du monde sont volées.', 'Je ne dors presque plus. À mon âge, le sommeil est une habitude qu’on perd, comme les autres.'],
      moi: { nom: '« Arturo Faccia. »', age: '« L’âge de mes rides. Pas celui de mes projets. »', origine: '« De Greco. Une filature, des mûriers, des vers à soie. »', famille: '« Je suis le dernier des Faccia. Pour l’instant. »', metier: '« Je ne travaille plus. J’écoute de la musique. »', loisirs: '« L’opéra, les saints, les caméléons. »' },
      sait: { CAVOLLARO: '« Elle chantera jeudi. »', SCALA: '« Ma maison. »' } },
    benito: { groupe: 'peuple', reg: 'sec', pa: true, tics: [],
      dada: ['« Le commendatore dit que je pense trop. Je pense pas. »', '« J’aime la voiture. Elle obéit. »'],
      moi: { nom: '« Benito Andriani. »', age: '« Trente ans. »', origine: '« De Sesto. »', famille: '« Personne. »', metier: '« Chauffeur. »', loisirs: '« La boxe. »' },
      sait: { FACCIA: '« Le commendatore. »' } },
    caterina: { groupe: 'mondain', reg: 'soutenu', tics: ['Caro,', 'Allora,'],
      dada: ['« Je ne chante jamais avant midi. La voix dort. »', '« La Scala, c’est la seule maison où je n’ai jamais eu peur. »'],
      moi: { nom: '« Caterina. Je crois. »', age: '« Je ne sais pas. »', origine: '« De Naples… ? »', famille: '« Je ne sais plus. »', metier: '« Je chantais. »', loisirs: '« Je chantais. »' } },
    rinaldi: { groupe: 'police', reg: 'sec', pa: true, mefiant: 0.9, tics: ['Bene.', 'Dunque,'],
      dada: ['Trois grèves cette semaine, deux bombes, un journal saisi. Et on me parle d’une chanteuse.', 'Le nouveau gouvernement veut des chiffres. Je lui donne des chiffres.'],
      moi: { nom: '« Rinaldi. Commissaire. »', age: '« Cinquante ans. »', origine: '« De Bologne. »', famille: '« Cela ne vous regarde pas. »', metier: '« Je maintiens l’ordre. »', loisirs: '« L’escrime, au cercle des officiers. »' },
      sait: { CHEMISES: '« Des patriotes. »' } },
    sacristain: { groupe: 'peuple', reg: 'populaire', pa: true, tics: ['Ecco,', 'Che Dio,'],
      dada: ['Trois mille statues, et toutes me connaissent.', 'Sur les toits, il y a un saint qui a la tête de Napoléon. Le sculpteur avait de l’humour, ou peur.'],
      moi: { nom: '« Don Peppino. Enfin, Peppino : je ne suis pas prêtre. »', age: '« Soixante-dix ans. »', origine: '« De Milan, de la paroisse. »', famille: '« Le Bon Dieu, et une nièce. »', metier: '« Sacristain. Je vends des cierges et des billets pour les toits. »', loisirs: '« Je compte les pigeons. »' },
      sait: { DUOMO: '« La fabrique du Duomo. »' } },
    valli: { groupe: 'savant', reg: 'formel', pa: true, tics: ['Précisément,', 'Voyez-vous,'],
      dada: ['Un lecteur a emprunté un livre de botanique en 1897. Nous l’attendons toujours.', 'Le silence, ici, n’est pas une règle. C’est une espèce protégée.'],
      moi: { nom: '« Lucia Valli. »', age: '« Vingt-huit ans. »', origine: '« De Turin. »', famille: '« Un père professeur, une mère qui voudrait me voir mariée. »', metier: '« Bibliothécaire. »', loisirs: '« La montagne, l’été. »' },
      sait: { LIVRE: '« Tout est classé, sauf ce qui ne veut pas l’être. »' } },
    maria: { groupe: 'mondain', reg: 'formel', pa: true, tics: ['Pardonnez-moi,'],
      dada: ['« Les sœurs disent que le deuil est une robe qu’on porte un an. Je crois qu’on la porte dessous, ensuite. »'],
      moi: { nom: '« Maria Stagliani. »', age: '« Vingt ans. »', origine: '« De Venise. »', famille: '« Mon père, qui vient de mourir. Ma mère, il y a longtemps. »', metier: '« J’étais en pension chez les sœurs. »', loisirs: '« La lecture, la broderie, et… » Elle rougit. « D’autres choses. »' } }
  };
  P.rumeurs = {};

  // ================================================================ le caractère de chacun (voir humeur.js)
  var HT = G.RPG.Humeur && G.RPG.Humeur.T;
  if (HT) {
    HT.tonio = { kind: 'appel', vite: 'calme', sup: 'un milicien du quai', police: true };
    HT.ottone = { kind: 'appel', vite: 'calme', sup: 'le portier', police: true };
    HT.marco = { kind: 'appel', vite: 'normal', sup: 'les pompiers de garde', police: true };
    HT.rischonti = { kind: 'appel', vite: 'vif', sup: 'les machinistes', police: true };
    HT.ornella = { kind: 'faible', vite: 'normal', f: true };
    HT.bassi = { kind: 'fort', vite: 'calme' };
    HT.faccia = { kind: 'froid', vite: 'calme' };
    HT.benito = { kind: 'fort', vite: 'vif' };
    HT.caterina = { kind: 'faible', vite: 'calme', f: true };
    HT.rinaldi = { kind: 'appel', vite: 'vif', sup: 'ses agents', police: true };
    HT.sacristain = { kind: 'appel', vite: 'calme', sup: 'le gardien des terrasses', police: true };
    HT.valli = { kind: 'appel', vite: 'normal', sup: 'le conservateur', police: true, f: true };
    HT.maria = { kind: 'faible', vite: 'calme', f: true };
  }

  // ================================================================ le fil de l'intrigue
  P.fils = {
    tonio: [{ t: 'hotel', cond: function (api) { return !api.s.visited.mi_hotel; }, x: '« Je vous appelle un fiacre pour la Galleria ? Vous avez l’air d’avoir besoin d’un lit. »' }, { t: 'cavollaro', cond: function (api) { return amis(api) && !api.sait('DISPARUE'); }, x: '« Vous venez pour la première de la Scala ? Tout le monde vient pour ça. Enfin, venait. »' }],
    ottone: [{ t: 'suite', cond: function (api) { return api.sait('DISPARUE') && !api.flag('suiteVue'); }, x: 'Il fait tourner une clé entre ses doigts, sans y penser. La clé de la suite.' }, { t: 'roses', cond: function (api) { var st = api.npcs('ottone'); return !!(st && st.asked && st.asked.cavollaro); }, x: '« Et les roses, signore. Je pense aux roses. »' }],
    marco: [{ t: 'cavollaro', cond: function (api) { return api.sait('DISPARUE') && !api.flag('marcoParle'); }, x: 'Il regarde vers la place, puis vers vous, puis vers son chat.' }],
    rischonti: [{ t: 'mecene', cond: function (api) { return !api.sait('FACCIA'); }, x: '« Cette production coûte une fortune, vous savez. Heureusement, nous avons un ange gardien. »' }],
    ornella: [{ t: 'voix', cond: function (api) { return !api.sait('CAMELEON'); }, x: 'Elle regarde vers la salle, vers le deuxième rang, et frissonne. « Il s’est passé quelque chose, hier soir. »' }],
    bassi: [{ t: 'lourd', cond: function (api) { return api.sait('MANNEQUINS') && !api.has('LOURD'); }, x: 'Il jette un regard au fond de l’atelier, vers le septième mannequin, comme on surveille un chien qui dort.' }],
    faccia: [{ t: 'cameleon', x: 'Le caméléon tourne un œil vers vous, l’autre vers la ville. « Tito vous trouve intéressant, signore. Il ne se trompe jamais. »' }, { t: 'peau', x: '« Vous regardez mes mains. Tout le monde regarde mes mains. »' }],
    sacristain: [{ t: 'vieil', cond: function (api) { return !api.sait('CAMELEON'); }, x: '« Si vous montez au coucher du soleil, vous ne serez pas seul, là-haut. »' }],
    rinaldi: [{ t: 'faccia', cond: function (api) { return api.sait('FACCIA') && !connu(api, 'mi_greco'); }, x: '« Si vous avez un nom à me donner, donnez-le. Sinon, la porte est derrière vous. »' }]
  };

  // ================================================================ ce que chaque sujet exige (voir londres.js)
  Object.assign(P.declarations, {
    'tonio/hotel': 'libre', 'tonio/ville': 'libre', 'tonio/chemises': 'libre', 'tonio/chantier': 'libre', 'tonio/lires': 'libre', 'tonio/train': 'libre',
    'tonio/cavollaro': { libre: true, apprend: ['DISPARUE'] }, 'tonio/lui': 'libre', 'tonio/pourboire': 'libre',
    'ottone/chambre': 'libre', 'ottone/cavollaro': { libre: true, apprend: ['DISPARUE'] }, 'ottone/roses': 'libre', 'ottone/suite': ['DISPARUE'], 'ottone/journal': { libre: true, apprend: ['DISPARUE'] },
    'ottone/premiere': 'libre', 'ottone/lieux': 'libre', 'ottone/voix': { libre: true, apprend: ['VOIX'] }, 'ottone/passeport': 'libre', 'ottone/lui': 'libre', 'ottone/pourboire': 'libre',
    'marco/entrer': 'libre', 'marco/cavollaro': { libre: true, apprend: ['DISPARUE'] }, 'marco/accidents': 'libre', 'marco/benito': ['BENITO'], 'marco/faccia': ['FACCIA'], 'marco/lui': 'libre', 'marco/pourboire': { libre: true, apprend: ['FACCIA', 'BENITO'] },
    'rischonti/cavollaro': { libre: true, apprend: ['DISPARUE'] }, 'rischonti/premiere': 'libre', 'rischonti/accidents': 'libre', 'rischonti/mecene': { libre: true, apprend: ['FACCIA'] }, 'rischonti/faccia': { sait: ['FACCIA'], apprend: ['MANNEQUINS'] },
    'rischonti/doublure': 'libre', 'rischonti/visiter': 'libre', 'rischonti/lui': 'libre',
    'ornella/peur': 'libre', 'ornella/caterina': { libre: true, apprend: ['DISPARUE'] }, 'ornella/voix': { libre: true, apprend: ['CAMELEON', 'VOIX'] }, 'ornella/accidents': 'libre', 'ornella/lui': 'libre',
    'bassi/mannequins': { libre: true, apprend: ['MANNEQUINS'] }, 'bassi/lourd': ['MANNEQUINS'], 'bassi/fumagalli': 'libre', 'bassi/faccia': ['FACCIA'], 'bassi/armure': 'libre', 'bassi/lui': 'libre',
    'faccia/lui': { libre: true, apprend: ['FACCIA'] }, 'faccia/cameleon': 'libre', 'faccia/cavollaro': { libre: true, apprend: ['DISPARUE'] }, 'faccia/peau': 'libre', 'faccia/barthelemy': 'libre', 'faccia/bras': { libre: true, apprend: ['FRERES'] },
    'faccia/premiere': 'libre', 'faccia/milan': 'libre',
    'benito/lui': { libre: true, apprend: ['BENITO'] }, 'benito/commendatore': 'libre', 'benito/guerre': 'libre', 'benito/cavollaro': { libre: true, apprend: ['DISPARUE'] }, 'benito/mannequin': 'libre',
    'caterina/nom': 'libre', 'caterina/chanson': 'libre', 'caterina/vieil': 'libre', 'caterina/train': 'libre', 'caterina/gorge': 'libre',
    'rinaldi/cavollaro': { libre: true, apprend: ['DISPARUE'] }, 'rinaldi/faccia': { sait: ['FACCIA'], apprend: ['ENTREPOT'] }, 'rinaldi/benito': ['BENITO'], 'rinaldi/arme': 'libre', 'rinaldi/chemises': 'libre', 'rinaldi/lui': 'libre',
    'sacristain/toits': 'libre', 'sacristain/vieil': { libre: true, apprend: ['CAMELEON'] }, 'sacristain/duomo': 'libre', 'sacristain/barthelemy': 'libre', 'sacristain/lui': 'libre', 'sacristain/pourboire': 'libre',
    'valli/journaux': 'libre', 'valli/faccia': ['FACCIA'], 'valli/cameleon': ['CAMELEON'], 'valli/couturiere': ['MANNEQUINS'], 'valli/lui': 'libre',
    'maria/lui': 'libre', 'maria/venise': 'libre', 'maria/deuil': 'libre', 'maria/voyage': 'libre'
  });

  // ================================================================ les suites des sujets : ce que chaque réponse met sur la table
  function suites(npc, id, x) {
    var t = ((P.npcs[npc] || {}).topics || []).filter(function (y) { return y.id === id; })[0];
    if (t) t.suites = x; else if (G.console) G.console.warn('suites sans sujet', npc, id);
  }
  suites('tonio', 'chemises', {
    ricin: { chip: 'L’huile de ricin ?', mots: 'huile de ricin, ricin, une bouteille, bouteille', demander: ['« On vous en fait boire un litre, signore, et on vous laisse rentrer chez vous. Vous n’arrivez pas toujours chez vous. » Il rit très fort, pour couvrir ce qu’il vient de dire.'] }
  });
  suites('ottone', 'cavollaro', [{
    femme: { chip: 'Sa femme de chambre ?', mots: 'femme de chambre, la dispute, renvoyee, sa bonne', demander: ['« Une Parisienne, Berthe, très sèche. Elle disait que la signora recevait trop de fleurs d’un inconnu, qu’elle se ferait du tort. La signora l’a renvoyée par le premier train. Elle a pleuré ensuite, toute la soirée. Puis les roses sont arrivées, et elle a ri. »'] }
  }, {
    attend: { chip: '« On m’attend » ?', mots: 'on m attend, qui l attendait, qui, rendez vous', demander: ['« Elle n’a pas dit qui. Mais quand je suis sorti sur le seuil, il y avait un vieux monsieur sous la coupole, au milieu de l’octogone, avec son chapeau à la main. Il l’attendait comme on attend une fiancée. » Il hésite. « J’ai cru voir quelque chose bouger sur son épaule. J’ai cru. »'] }
  }]);
  suites('marco', 'accidents', {
    chat: { chip: 'Le chat voit quoi ?', mots: 'le chat, voit quoi, ca voit, rigoletto', demander: ['« Il ne va plus près de l’atelier des costumes. Il crache quand le chauffeur du commendatore passe. Et la nuit, il reste assis devant la porte de la loge quatorze, à regarder la poignée. » Il caresse le chat, qui ronronne. « Ça, c’est ce que voit le chat. »'] }
  });
  suites('rischonti', 'premiere', {
    char: { chip: 'Un char doré ?', mots: 'char, char dore, le triomphe, deuxieme acte', demander: ['« Pour le triomphe de Radamès : un char tiré par quatre figurants déguisés en chevaux, avec, debout dessus, une statue du héros en armure dorée. En vérité un mannequin de l’atelier, avec l’armure du ténor. Le commendatore a insisté pour ce mannequin-là. » Il hausse les épaules. « Il paie. »'] }
  });
  suites('ornella', 'voix', {
    loge: { chip: 'La loge quatorze ?', mots: 'loge quatorze, la loge, deuxieme rang, quatorze', demander: ['« Celle du commendatore. Il y vient à toutes les répétitions. On ne le voit jamais arriver ni partir, il est là, c’est tout, dans le noir, avec sa bête. Le signor Rischonti dit que c’est notre bienfaiteur. Moi, quand il est là, je chante faux. »'] }
  });
  suites('bassi', 'fumagalli', {
    damier: { chip: 'Un damier ?', mots: 'damier, carres rouges, petits carres, eruption', demander: ['« Comme la trame d’une toile, vue de très près. » Il regarde le septième mannequin, au fond. « La même que la sienne. Je l’ai regardée à la loupe, après l’enterrement. Exactement la même. »'] }
  });
  suites('faccia', 'cameleon', [{
    neuf: { chip: 'Neuf ?', mots: 'neuf, changer de peau, mue, sortir de l ancienne', demander: ['« Neuf. Sans une ride, sans une tache, sans un souvenir. » Il regarde ses propres mains, tavelées, sèches, longuement. « Les hommes devraient pouvoir faire cela. Certains le peuvent. »'] }
  }]);
})(typeof window !== 'undefined' ? window : globalThis);
