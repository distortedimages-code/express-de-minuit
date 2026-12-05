/* Les illustrations au format cinéma (série de novembre 2026, 2304 × 960) : ce que le jeu anime par-dessus.
   Coordonnées mesurées sur chaque image, dans le repère du cadre cinéma : 720 × 300.
   lamps : [x, y, rayon] · candles : [x, y] · embers : [x, y] · rain : la pluie, seulement dehors · prowl : l'ombre qui rôde quand la santé mentale baisse. */
(function (G) {
  'use strict';
  var V = G.PixelArt && G.PixelArt.PHOTO_V2; if (!V) return;
  function dehors(n) { return { n: n || 60, a: 0.45, pts: [0, 0, 720, 0, 720, 300, 0, 300] }; }
  // la pluie derrière une vitre : seulement dans le polygone de la fenêtre
  function vitre(n, pts) { return { n: n || 20, a: 0.4, pts: pts }; }
  // cadrage des anciennes images 4:3, s'il en reste (0 = haut, 100 = bas) ; les images cinéma remplissent le cadre
  G.PixelArt.PHOTO_FOCUS = {};
  // recadrage horizontal d'une image cinéma dans un cadre 4:3 (en %, 50 = centre) : le sujet reste dans le cadre
  G.PixelArt.PHOTO_FOCUSX = { 'ecran-titre/titre': 74, 'londres/26_brouillard_trajet': 50 };
  // où regarder dans chaque image (en % de sa largeur), relevé à la main ou lu dans son prompt (jeu/tools/cadrage.py) :
  // dans la disposition « image en fond » de l'iPad en paysage, ce point tombe au milieu de la partie libre de l'écran
  G.PixelArt.PHOTO_CADRAGE = {"creation/antiquaire_f_charme": 24, "creation/antiquaire_f_terne": 24, "creation/antiquaire_h_charme": 24, "creation/antiquaire_h_terne": 24, "creation/archeologue_f_charme": 76, "creation/archeologue_f_terne": 76, "creation/archeologue_h_charme": 76, "creation/archeologue_h_terne": 76, "creation/avocat_f_charme": 24, "creation/avocat_f_terne": 24, "creation/avocat_h_charme": 24, "creation/avocat_h_terne": 24, "creation/detective_f_charme": 76, "creation/detective_f_terne": 76, "creation/detective_h_charme": 76, "creation/detective_h_terne": 76, "creation/dilettante_f_charme": 24, "creation/dilettante_f_terne": 24, "creation/dilettante_h_charme": 24, "creation/dilettante_h_terne": 24, "creation/ecrivain_f_charme": 76, "creation/ecrivain_f_terne": 76, "creation/ecrivain_h_charme": 76, "creation/ecrivain_h_terne": 76, "creation/journaliste_f_charme": 24, "creation/journaliste_f_terne": 24, "creation/journaliste_h_charme": 24, "creation/journaliste_h_terne": 24, "creation/medecin_f_charme": 76, "creation/medecin_f_terne": 76, "creation/medecin_h_charme": 76, "creation/medecin_h_terne": 76, "creation/parapsychologue_f_charme": 24, "creation/parapsychologue_f_terne": 24, "creation/parapsychologue_h_charme": 24, "creation/parapsychologue_h_terne": 24, "creation/professeur_f_charme": 76, "creation/professeur_f_terne": 76, "creation/professeur_h_charme": 76, "creation/professeur_h_terne": 76, "ecran-titre/titre": 45, "londres/01_institut-imperial": 28, "londres/02_hotel-chambre_nuit": 50, "londres/03_hotel-chambre_jour": 55, "londres/04_cheapside-chambre-meublee": 36, "londres/05_scotland-yard_bureau-fleming": 42, "londres/06_ambassade-de-turquie": 58, "londres/07_chelsea-arms_reception": 62, "londres/08_camberwell_salon-butter": 55, "londres/09_fleet-street_archives": 30, "londres/10_st-johns-wood_villa_jour": 58, "londres/11_st-johns-wood_villa_nuit": 60, "londres/12_st-johns-wood_ruines": 70, "londres/13_islington_brophy-lane_jour": 55, "londres/14_islington_brophy-lane_nuit": 50, "londres/15_stoke-newington_jour": 30, "londres/16_stoke-newington_nuit": 32, "londres/17_boutique-makryat": 45, "londres/18_british-museum_salle-de-lecture": 35, "londres/19_chambre-henry-stanley": 50, "londres/20_cave-butter_maquette": 52, "londres/21_train-fantome_voiture-1": 45, "londres/22_train-fantome_voiture-2": 52, "londres/23_train-fantome_retour": 50, "londres/24_campagne_au-petit-matin": 30, "londres/25_gare-victoria": 55, "londres/26_brouillard_trajet": 45, "londres/27_gordon-square_seance": 52, "londres/28_museum-tavern": 40, "londres/29_eglise-st-george": 38, "londres/30_quais-de-la-tamise": 45, "milan/05_duomo_nef": 22, "milan/06_toits-du-duomo": 62, "milan/07_scala_entree-des-artistes": 70, "milan/10_scala_salle": 35, "milan/12_brera_bibliotheque": 72, "milan/13_filature-de-greco": 42, "milan/15_quai_depart": 25, "paris/01_gare-du-nord": 40, "paris/02_hotel-du-cygne_chambre_jour": 45, "paris/03_hotel-du-cygne_chambre_nuit": 55, "paris/04_hotel-du-cygne_guetteur": 42, "paris/05_bibliotheque-nationale_salle-de-travail": 50, "paris/06_bibliotheque-de-l-arsenal": 75, "paris/07_charenton_arcades": 35, "paris/08_charenton_secretariat": 27, "paris/09_charenton_registres": 45, "paris/10_cafe-de-charenton": 28, "paris/11_saint-lazare_train-de-banlieue": 55, "poissy/01_gare-de-poissy": 74, "poissy/02_grand-rue_eglise": 55, "poissy/03_mairie_archives": 50, "poissy/04_eglise_fonts": 30, "poissy/05_auberge-du-lion-d-or": 30, "poissy/06_maison-lorien_rosiers": 40, "poissy/07_cuisine-des-lorien": 50, "poissy/08_chambre-d-enfant_nuit": 55, "poissy/09_fouille_porte-d-acier": 45, "poissy/10_caves_cellules": 45, "poissy/11_salle-du-bras": 47, "poissy/12_gare-de-lyon_nuit": 70, "poissy/13_compartiment": 45, "poissy/14_voiture-salon": 55, "portraits/01_smith_institut": 30, "portraits/02_smith_cheapside": 37, "portraits/03_beddows_institut": 76, "portraits/04_beddows_cheapside": 77, "portraits/05_brule": 26, "portraits/06_fleming": 31, "portraits/07_rigby": 79, "portraits/08_chelseaclerk": 27, "portraits/09_mustapha": 28, "portraits/10_voisin": 25, "portraits/11_atkins": 26, "portraits/12_sergent": 33, "portraits/13_butter": 22, "portraits/14_alexis": 33, "portraits/15_stanley": 30, "portraits/16_bibliothecaire": 27, "portraits/17_planton": 27, "portraits/18_concierge": 27, "portraits/19_agentsj": 77, "portraits/20_laitier": 25, "portraits/21_pike": 25, "portraits/22_serveur": 23, "portraits/23_veuve": 33, "portraits/24_conducteur": 30, "portraits/25_mort": 25, "portraits/26_vane": 74, "portraits/27_blain": 16, "portraits/28_gaudry": 76, "portraits/29_remi": 33, "portraits/30_brevin": 27, "portraits/31_rogniat": 25, "portraits/32_leroux": 74, "portraits/33_mandrin": 23, "portraits/34_guetteur": 27, "portraits/35_patron": 74, "portraits/36_hollis": 22, "portraits/37_ramasseur": 73, "portraits/38_fauvel": 37, "portraits/39_thibierge": 75, "portraits/40_arnoult": 22, "portraits/41_lorien": 74, "portraits/42_veronique": 25, "portraits/43_caterina": 85, "portraits/44_bertin": 27, "portraits/45_pruvost": 60, "portraits/46_jeanclaude": 76, "portraits/47_edgar": 76, "portraits/48_william": 76, "portraits/49_duc": 76, "portraits/50_max": 76, "portraits/51_guet": 76, "portraits/52_chappuis": 76, "portraits/53_rochat": 76, "portraits/54_tonio": 76, "portraits/55_ottone": 76, "portraits/56_marco": 76, "portraits/57_rischonti": 76, "portraits/58_ornella": 76, "portraits/59_bassi": 76, "portraits/60_faccia": 76, "portraits/61_benito": 76, "portraits/62_caterina_vieillie": 76, "portraits/63_rinaldi": 76, "portraits/64_valli": 76, "portraits/65_sacristain": 76, "portraits/66_maria": 76, "portraits/67_fausse_caterina": 76, "portraits/pj_arnaud": 33, "portraits/pj_ashby": 78, "portraits/pj_doyle": 28, "portraits/pj_pemberton": 72, "prologue/01_wagon-restaurant": 35, "prologue/02_soufflet": 48, "prologue/03_voitures-lits": 40, "prologue/04_compartiment-7": 60, "situations/01_poste-de-bow-street": 60, "situations/02_poste-de-la-rue-de-la-banque": 68, "situations/04_questure-de-milan": 70};

  // ---------------------------------------------------------------- écran-titre et prologue
  V['ecran-titre/titre'] = { rain: [dehors(90)] };
  V['prologue/01_wagon-restaurant'] = { lamps: [[431, 23, 6], [373, 63, 5], [508, 150, 6]], rain: [vitre(22, [0, 0, 104, 0, 96, 172, 0, 178]), vitre(22, [596, 22, 720, 0, 720, 182, 612, 160])] };
  V['prologue/02_soufflet'] = { lamps: [[355, 85, 4]] };
  V['prologue/03_voitures-lits'] = { lamps: [[288, 35, 5]], rain: [vitre(20, [22, 190, 60, 0, 132, 0, 118, 150]), vitre(12, [182, 125, 200, 0, 250, 0, 240, 105])] };
  V['prologue/04_compartiment-7'] = { lamps: [[450, 77, 5]], candles: [[364, 50]] };

  // ---------------------------------------------------------------- Londres
  V['londres/01_institut-imperial'] = {};
  V['londres/02_hotel-chambre_nuit'] = { lamps: [[226, 137, 6], [505, 93, 4]], rain: [vitre(16, [438, 25, 530, 10, 516, 160, 470, 166])], prowl: { x: 160, y: 290, h: 150, hat: 'top', lean: -0.4, san: 1 } };
  V['londres/03_hotel-chambre_jour'] = { lamps: [[110, 135, 5]] };
  V['londres/04_cheapside-chambre-meublee'] = { candles: [[265, 155]] };
  V['londres/05_scotland-yard_bureau-fleming'] = { lamps: [[446, 160, 6]] };
  V['londres/06_ambassade-de-turquie'] = {};
  V['londres/07_chelsea-arms_reception'] = { lamps: [[274, 31, 5]] };
  V['londres/08_camberwell_salon-butter'] = { candles: [[256, 77]] };
  V['londres/09_fleet-street_archives'] = { lamps: [[261, 40, 6]] };
  V['londres/10_st-johns-wood_villa_jour'] = {};
  V['londres/11_st-johns-wood_villa_nuit'] = { lamps: [[630, 40, 4]], prowl: { x: 560, y: 290, h: 110, lean: 0.2, san: 1 } };
  V['londres/12_st-johns-wood_ruines'] = { embers: [[265, 193]] };
  V['londres/13_islington_brophy-lane_jour'] = { lamps: [[139, 54, 5]] };
  V['londres/14_islington_brophy-lane_nuit'] = { lamps: [[191, 121, 6], [511, 94, 4]], rain: [dehors(60)] };
  V['londres/15_stoke-newington_jour'] = {};
  V['londres/16_stoke-newington_nuit'] = { lamps: [[623, 140, 6]], rain: [dehors(60)] };
  V['londres/17_boutique-makryat'] = { candles: [[292, 40]] };
  V['londres/18_british-museum_salle-de-lecture'] = { lamps: [[394, 232, 3], [558, 241, 3], [655, 234, 3]] };
  V['londres/19_chambre-henry-stanley'] = { prowl: { x: 600, y: 290, h: 110, lean: 0.2, san: 1 } };
  V['londres/20_cave-butter_maquette'] = { lamps: [[441, 40, 6]] };
  V['londres/21_train-fantome_voiture-1'] = {};
  V['londres/22_train-fantome_voiture-2'] = {};
  V['londres/23_train-fantome_retour'] = { embers: [[360, 211]] };
  V['londres/24_campagne_au-petit-matin'] = {};
  V['londres/25_gare-victoria'] = { lamps: [[659, 176, 4]] };
  V['londres/26_brouillard_trajet'] = { lamps: [[77, 263, 6]] };
  V['londres/27_gordon-square_seance'] = { candles: [[373, 185]] };

  // ---------------------------------------------------------------- portraits
  V['portraits/01_smith_institut'] = { embers: [[212, 94]], prowl: { x: 560, y: 290, h: 150, hat: 'top', lean: 0.3, san: 2 } };
  V['portraits/02_smith_cheapside'] = { candles: [[491, 189]], prowl: { x: 420, y: 280, h: 170, lean: -0.3, san: 2 } };
  V['portraits/03_beddows_institut'] = {};
  V['portraits/04_beddows_cheapside'] = { candles: [[643, 144]] };
  V['portraits/05_brule'] = { candles: [[495, 171]] };
  V['portraits/06_fleming'] = { lamps: [[592, 185, 6]] };
  V['portraits/07_rigby'] = {};
  V['portraits/08_chelseaclerk'] = {};
  V['portraits/09_mustapha'] = {};
  V['portraits/10_voisin'] = {};
  V['portraits/11_atkins'] = {};
  V['portraits/12_sergent'] = { lamps: [[445, 196, 4], [486, 173, 5], [549, 214, 4]] };
  V['portraits/13_butter'] = { candles: [[526, 227]] };
  V['portraits/14_alexis'] = {};
  V['portraits/15_stanley'] = {};
  V['portraits/16_bibliothecaire'] = {};
  V['portraits/17_planton'] = {};
  V['portraits/18_concierge'] = {};
  V['portraits/19_agentsj'] = { embers: [[266, 207]] };
  V['portraits/20_laitier'] = {};
  V['portraits/21_pike'] = {};
  V['portraits/22_serveur'] = { lamps: [[580, 162, 5]] };
  V['portraits/23_veuve'] = { lamps: [[396, 162, 5]] };
  V['portraits/24_conducteur'] = {};
  V['portraits/25_mort'] = {};
  V['portraits/26_vane'] = { candles: [[675, 189]] };

  // ---------------------------------------------------------------- Paris
  ['paris/01_gare-du-nord', 'paris/02_hotel-du-cygne_chambre_jour', 'paris/03_hotel-du-cygne_chambre_nuit', 'paris/04_hotel-du-cygne_guetteur', 'paris/05_bibliotheque-nationale_salle-de-travail',
    'paris/06_bibliotheque-de-l-arsenal', 'paris/07_charenton_arcades', 'paris/08_charenton_secretariat', 'paris/09_charenton_registres', 'paris/10_cafe-de-charenton', 'paris/11_saint-lazare_train-de-banlieue',
    'portraits/27_blain', 'portraits/28_gaudry', 'portraits/29_remi', 'portraits/30_brevin', 'portraits/31_rogniat', 'portraits/32_leroux', 'portraits/33_mandrin', 'portraits/34_guetteur'
  ].forEach(function (k) { if (G.PixelArt.PHOTO_LIST && G.PixelArt.PHOTO_LIST.indexOf(k) < 0) G.PixelArt.PHOTO_LIST.push(k); });
  V['paris/01_gare-du-nord'] = { lamps: [[50, 76, 5], [119, 112, 5], [673, 155, 5]] };
  V['paris/02_hotel-du-cygne_chambre_jour'] = {};
  V['paris/03_hotel-du-cygne_chambre_nuit'] = { lamps: [[204, 155, 5]], prowl: { x: 470, y: 290, h: 130, hat: 'top', lean: -0.3, san: 1 } };
  V['paris/04_hotel-du-cygne_guetteur'] = { lamps: [[246, 46, 5]], rain: [vitre(18, [120, 0, 720, 0, 720, 230, 120, 230])] };
  V['paris/05_bibliotheque-nationale_salle-de-travail'] = {};
  V['paris/06_bibliotheque-de-l-arsenal'] = { lamps: [[139, 171, 4], [668, 176, 4]] };
  V['paris/07_charenton_arcades'] = {};
  V['paris/08_charenton_secretariat'] = {};
  V['paris/09_charenton_registres'] = {};
  V['paris/10_cafe-de-charenton'] = { lamps: [[568, 20, 5], [229, 39, 5]] };
  V['paris/11_saint-lazare_train-de-banlieue'] = {};
  V['portraits/27_blain'] = { lamps: [[564, 55, 4]] };
  V['portraits/28_gaudry'] = { lamps: [[49, 60, 4]] };
  V['portraits/29_remi'] = { lamps: [[595, 195, 4]] };
  V['portraits/30_brevin'] = {};
  V['portraits/31_rogniat'] = {};
  V['portraits/32_leroux'] = {};
  V['portraits/33_mandrin'] = { lamps: [[344, 38, 5]] };
  V['portraits/34_guetteur'] = { rain: [dehors(50)] };

  // ---------------------------------------------------------------- Poissy, la gare de Lyon et le Simplon-Orient
  ['poissy/01_gare-de-poissy', 'poissy/02_grand-rue_eglise', 'poissy/03_mairie_archives', 'poissy/04_eglise_fonts', 'poissy/05_auberge-du-lion-d-or', 'poissy/06_maison-lorien_rosiers', 'poissy/07_cuisine-des-lorien', 'poissy/08_chambre-d-enfant_nuit', 'poissy/09_fouille_porte-d-acier', 'poissy/10_caves_cellules', 'poissy/11_salle-du-bras', 'poissy/12_gare-de-lyon_nuit', 'poissy/13_compartiment', 'poissy/14_voiture-salon', 'portraits/38_fauvel', 'portraits/39_thibierge', 'portraits/40_arnoult', 'portraits/41_lorien', 'portraits/42_veronique', 'portraits/43_caterina', 'portraits/44_bertin', 'portraits/45_pruvost'
  ].forEach(function (k) { if (G.PixelArt.PHOTO_LIST && G.PixelArt.PHOTO_LIST.indexOf(k) < 0) G.PixelArt.PHOTO_LIST.push(k); });
  V['poissy/01_gare-de-poissy'] = { lamps: [[373, 259, 4], [104, 114, 4]] };
  V['poissy/02_grand-rue_eglise'] = {};
  V['poissy/03_mairie_archives'] = { lamps: [[467, 185, 6], [315, 149, 6]] };
  V['poissy/04_eglise_fonts'] = { lamps: [[212, 234, 6], [80, 42, 6], [70, 82, 4]] };
  V['poissy/05_auberge-du-lion-d-or'] = { lamps: [[65, 157, 6], [96, 157, 6]] };
  V['poissy/06_maison-lorien_rosiers'] = {};
  V['poissy/07_cuisine-des-lorien'] = { lamps: [[355, 27, 6]] };
  V['poissy/08_chambre-d-enfant_nuit'] = {};
  V['poissy/09_fouille_porte-d-acier'] = { lamps: [[312, 188, 6]] };
  V['poissy/10_caves_cellules'] = { lamps: [[53, 89, 4], [35, 161, 4]] };
  V['poissy/11_salle-du-bras'] = { lamps: [[243, 84, 6], [507, 65, 6], [146, 20, 6]] };
  V['poissy/12_gare-de-lyon_nuit'] = { lamps: [[117, 194, 4]] };
  V['poissy/13_compartiment'] = {};
  V['poissy/14_voiture-salon'] = { lamps: [[232, 85, 6], [151, 67, 6], [482, 22, 6]] };
  V['portraits/38_fauvel'] = {};
  V['portraits/39_thibierge'] = {};
  V['portraits/40_arnoult'] = {};
  V['portraits/41_lorien'] = { lamps: [[99, 80, 6]] };
  V['portraits/42_veronique'] = { lamps: [[384, 174, 4]] };
  V['portraits/43_caterina'] = { lamps: [[212, 99, 6], [374, 77, 6], [135, 75, 6]] };
  V['portraits/44_bertin'] = { lamps: [[357, 111, 6], [392, 102, 6], [442, 58, 4]] };
  V['portraits/45_pruvost'] = {};

  // ---------------------------------------------------------------- les lieux des improvisations, leurs gens, les nuits au poste
  ['londres/28_museum-tavern', 'londres/29_eglise-st-george', 'londres/30_quais-de-la-tamise', 'portraits/35_patron', 'portraits/36_hollis', 'portraits/37_ramasseur'
  ].forEach(function (k) { if (G.PixelArt.PHOTO_LIST && G.PixelArt.PHOTO_LIST.indexOf(k) < 0) G.PixelArt.PHOTO_LIST.push(k); });
  V['londres/28_museum-tavern'] = { lamps: [[174, 48, 5], [598, 82, 5]] };
  V['londres/29_eglise-st-george'] = {};
  V['londres/30_quais-de-la-tamise'] = { lamps: [[236, 118, 5]], prowl: { x: 560, y: 290, h: 120, lean: 0.2, san: 1 } };
  V['portraits/35_patron'] = { embers: [[192, 205]] };
  V['portraits/36_hollis'] = {};
  V['portraits/37_ramasseur'] = {};
  V['situations/01_poste-de-bow-street'] = { lamps: [[97, 43, 5]] };
  V['situations/02_poste-de-la-rue-de-la-banque'] = { lamps: [[410, 15, 4]] };

  // ---------------------------------------------------------------- les visions éclair (art.js les fait passer une ou deux images)
  G.PixelArt.VISIONS = ["visions/01_dents-a-la-place-des-yeux", "visions/02_dents-qui-transpirent", "visions/03_spirale-dans-la-buee", "visions/04_fideles-noyes", "visions/05_cite-engloutie", "visions/06_forme-sur-la-mer", "visions/07_yeux-dans-le-papier-peint", "visions/08_main-trop-articulee", "visions/09_visage-de-poisson", "visions/10_bouche-dans-la-paume", "visions/11_peau-sur-un-cintre", "visions/12_voiture-des-morts", "visions/13_statue-qui-ouvre-l-oeil", "visions/14_foule-sans-visage", "visions/15_visage-dans-l-eau-noire", "visions/16_sigle-grave", "visions/17_etoile-et-oeil", "visions/18_sous-la-porte", "visions/19_reflet-qui-sourit", "visions/20_etoiles-en-oeil"];
  // ---------------------------------------------------------------- Lausanne, le rêve et le Simplon (décembre 2026)
  ['lausanne/01_gare-de-lausanne_brouillard', 'lausanne/02_hotel-des-alpes', 'lausanne/03_rue-saint-etienne_cour', 'lausanne/04_boutique-wellington', 'lausanne/05_salon-de-l-etage', 'lausanne/06_cathedrale_gisant', 'lausanne/07_bibliotheque-cantonale', 'lausanne/08_signal_panorama', 'lausanne/09_cafe-du-chat-noir', 'lausanne/10_rue-du-pre_maison', 'lausanne/11_maison-vide_porte', 'lausanne/12_etage_nuit', 'lausanne/13_compartiment_simplon', 'lausanne/14_wagon-restaurant_neige', 'lausanne/16_reve_train-aux-stores', 'lausanne/17_reve_plaine-de-cendre', 'lausanne/18_reve_boutique', 'lausanne/19_reve_ville', 'lausanne/20_reve_palud_proces', 'portraits/46_jeanclaude', 'portraits/47_edgar', 'portraits/48_william', 'portraits/49_duc', 'portraits/50_max', 'portraits/51_guet', 'portraits/52_chappuis', 'portraits/53_rochat', 'situations/03_hotel-de-police-de-lausanne'
  ].forEach(function (k) { if (G.PixelArt.PHOTO_LIST && G.PixelArt.PHOTO_LIST.indexOf(k) < 0) G.PixelArt.PHOTO_LIST.push(k); });
  V['lausanne/01_gare-de-lausanne_brouillard'] = { lamps: [[646,  44,  6],  [318,  56,  6],  [247,  87,  6]] };
  V['lausanne/02_hotel-des-alpes'] = {};
  V['lausanne/03_rue-saint-etienne_cour'] = { lamps: [[259,  52,  4]] };
  V['lausanne/04_boutique-wellington'] = {};
  V['lausanne/05_salon-de-l-etage'] = {};
  V['lausanne/06_cathedrale_gisant'] = {};
  V['lausanne/07_bibliotheque-cantonale'] = { lamps: [[535,  130,  6]] };
  V['lausanne/08_signal_panorama'] = {};
  V['lausanne/09_cafe-du-chat-noir'] = { lamps: [[686,  76,  6],  [128,  54,  6]] };
  V['lausanne/10_rue-du-pre_maison'] = { lamps: [[232,  194,  6],  [647,  179,  6],  [593,  21,  6]], rain: [dehors(60)] };
  V['lausanne/11_maison-vide_porte'] = {};
  V['lausanne/12_etage_nuit'] = { lamps: [[270,  28,  6]] };
  V['lausanne/13_compartiment_simplon'] = {};
  V['lausanne/14_wagon-restaurant_neige'] = { lamps: [[244,  120,  6]] };
  V['lausanne/16_reve_train-aux-stores'] = { lamps: [[449,  172,  6],  [581,  23,  6],  [396,  159,  6]] };
  V['lausanne/17_reve_plaine-de-cendre'] = { lamps: [[435,  89,  4]] };
  V['lausanne/18_reve_boutique'] = {};
  V['lausanne/19_reve_ville'] = {};
  V['lausanne/20_reve_palud_proces'] = { lamps: [[132,  185,  6]] };
  V['portraits/46_jeanclaude'] = {};
  V['portraits/47_edgar'] = { lamps: [[296,  203,  4]] };
  V['portraits/48_william'] = {};
  V['portraits/49_duc'] = {};
  V['portraits/50_max'] = { lamps: [[113,  61,  6],  [406,  91,  6],  [333,  146,  6]] };
  V['portraits/51_guet'] = {};
  V['portraits/52_chappuis'] = { lamps: [[38,  189,  6],  [214,  172,  6]] };
  V['portraits/53_rochat'] = {};
  V['situations/03_hotel-de-police-de-lausanne'] = {};
  // ---------------------------------------------------------------- Milan, la voix volée (décembre 2026)
  ['milan/01_gare-centrale_chantier', 'milan/02_galleria_jour', 'milan/03_galleria_minuit', 'milan/04_hotel-de-l-octogone', 'milan/05_duomo_nef', 'milan/06_toits-du-duomo', 'milan/07_scala_entree-des-artistes', 'milan/08_coulisses_decors', 'milan/09_atelier-des-costumes', 'milan/10_scala_salle', 'milan/11_loge-du-commendatore', 'milan/12_brera_bibliotheque', 'milan/13_filature-de-greco', 'milan/14_salle-des-patrons', 'milan/15_quai_depart', 'milan/16_compartiment_venise', 'portraits/54_tonio', 'portraits/55_ottone', 'portraits/56_marco', 'portraits/57_rischonti', 'portraits/58_ornella', 'portraits/59_bassi', 'portraits/60_faccia', 'portraits/61_benito', 'portraits/62_caterina_vieillie', 'portraits/63_rinaldi', 'portraits/64_valli', 'portraits/65_sacristain', 'portraits/66_maria', 'portraits/67_fausse_caterina', 'situations/04_questure-de-milan'
  ].forEach(function (k) { if (G.PixelArt.PHOTO_LIST && G.PixelArt.PHOTO_LIST.indexOf(k) < 0) G.PixelArt.PHOTO_LIST.push(k); });
  V['milan/01_gare-centrale_chantier'] = {};
  V['milan/02_galleria_jour'] = {};
  V['milan/03_galleria_minuit'] = { lamps: [[375,  57,  6]] };
  V['milan/04_hotel-de-l-octogone'] = {};
  V['milan/05_duomo_nef'] = {};
  V['milan/06_toits-du-duomo'] = {};
  V['milan/07_scala_entree-des-artistes'] = { lamps: [[166,  240,  4]] };
  V['milan/08_coulisses_decors'] = {};
  V['milan/09_atelier-des-costumes'] = {};
  V['milan/10_scala_salle'] = {};
  V['milan/11_loge-du-commendatore'] = { lamps: [[499,  129,  4]] };
  V['milan/12_brera_bibliotheque'] = { lamps: [[650,  131,  6],  [322,  49,  6],  [121,  207,  6]] };
  V['milan/13_filature-de-greco'] = {};
  V['milan/14_salle-des-patrons'] = { lamps: [[463,  171,  6]] };
  V['milan/15_quai_depart'] = { lamps: [[376,  32,  6],  [345,  115,  4]] };
  V['milan/16_compartiment_venise'] = {};
  V['portraits/54_tonio'] = { lamps: [[209,  44,  6],  [230,  251,  4]] };
  V['portraits/55_ottone'] = { lamps: [[234,  90,  6]] };
  V['portraits/56_marco'] = { lamps: [[178,  51,  6],  [682,  159,  6]] };
  V['portraits/57_rischonti'] = { lamps: [[639,  71,  6]] };
  V['portraits/58_ornella'] = { lamps: [[200,  59,  6]] };
  V['portraits/59_bassi'] = {};
  V['portraits/60_faccia'] = {};
  V['portraits/61_benito'] = { lamps: [[141,  104,  6],  [315,  88,  6]] };
  V['portraits/62_caterina_vieillie'] = {};
  V['portraits/63_rinaldi'] = {};
  V['portraits/64_valli'] = {};
  V['portraits/65_sacristain'] = {};
  V['portraits/66_maria'] = {};
  V['portraits/67_fausse_caterina'] = { lamps: [[584,  173,  6],  [581,  105,  4],  [567,  58,  4]] };
  V['situations/04_questure-de-milan'] = {};
})(typeof window !== 'undefined' ? window : globalThis);
