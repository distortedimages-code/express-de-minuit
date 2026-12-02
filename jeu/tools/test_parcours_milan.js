// Milan, de la gare au Simplon-Orient pour Venise : plusieurs joueurs, plusieurs façons de jouer, des dés ordinaires.
// On vérifie que le chapitre se termine toujours, et que chaque branche (Caterina libérée à Greco, tirée de la loge,
// laissée à son sort, le mannequin volé avant l'air du Nil, la première manquée, le départ précipité) mène où elle doit.
'use strict';
global.window = global; global.RPG_ABSENTS = []; global.RPG_PROCES = [];
const path = require('path'), DIR = path.join(__dirname, '..', 'src');
for (const f of ['engine', 'scene', 'londres', 'londres_circuits', 'londres_combat', 'mots', 'dico', 'mj', 'humeur', 'parole', 'fiches', 'jets', 'londres_seance', 'londres_impro', 'londres_objets', 'dialogues_londres', 'paris', 'poissy', 'lausanne', 'lausanne_reve', 'milan', 'milan_pnj', 'milan_scala', 'dialogues_paris', 'dialogues_lausanne', 'dialogues_prologue', 'dialogues_milan', 'objets', 'idees', 'folie']) require(path.join(DIR, f + '.js'));
const P = CHAPTERS.milan, J = 1440, M = P._h;
let ok = 0, ko = 0; const fautes = [];
function partie(seed, pi, strat) {
  const rng = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const pc = JSON.parse(JSON.stringify(P.pregens[pi])), amis = strat !== 'etranger';
  pc.passe = {
    paris: { titre: 'Paris', fin: 'ok', min: 10 * J, indices: amis ? ['LETTRE', 'CATERINA', 'BRAS'] : ['BRAS'], drapeaux: amis ? { billetsScala: true, ariaEntendue: true, chambresMilan: true } : {} },
    lausanne: { titre: 'Lausanne', fin: 'ok', min: 11 * J + 13 * 60 + 5, indices: [], drapeaux: amis ? { billetsScala: true, ariaEntendue: true } : {} }
  };
  pc.inv = amis ? ['Le Bras gauche du Simulacre', 'Deux places pour Aïda, à la Scala'] : ['Le Bras gauche du Simulacre'];
  pc.simulacre = ['bras_gauche']; pc.money = 30;
  const g = RPG.createGame(P, null, { rng, pc }), s = g.state, A = g.api;
  const roll = () => { let n = 0; while ((s.pending || s.pendingPush) && n++ < 8) { if (s.pending) g.roll(); else g.declinePush(); } };
  const dispo = id => g.actionsIci().some(a => a.id === id);
  // (un esprit fragile s'égare parfois au moment d'agir : on réessaie, comme le ferait le joueur)
  const act = id => { for (let k = 0; k < 4; k++) { if (s.ended || !dispo(id)) return k > 0; const n0 = s.seq; g.choose({ label: id, action: id }); roll(); if (!s.log.some(e => e.n > n0 && /Vous vouliez|Vous alliez agir|Vos mains frottent/.test(e.x || ''))) return true; } return true; };
  const top = id => { if (s.ended || !s.talk) return; g.choose({ label: id, topic: id }); roll(); };
  const rep = re => { if (s.ended || !s.talk) return false; const l = g.repliques(), r = l.find(x => re.test(x.replique)); if (!r) return false; g.choose({ replique: r.replique }); roll(); return true; };
  const agir = x => { if (s.ended) return; g.step(x, 'agir'); roll(); };
  const fin = () => { if (s.talk) A.endTalk(false); };
  const aller = id => { fin(); if (s.loc !== id) act('go_' + id); };
  const a = () => P._acte(A), j = () => M.jr(A), m = () => s.min % J;
  const jusqua = (jour, h, mi) => { const t = (A.flag('j0') + jour) * J + h * 60 + (mi || 0); if (s.min < t) { s.min = t; s.tick = 0; } };
  // dormir jusqu'au matin suivant (sept heures et demie), quoi qu'il arrive à minuit
  const dormirJusquAuMatin = () => {
    aller('mi_hotel'); if (A.flag('fuite')) act('fu_sortir');
    const cible = (Math.floor(s.min / J) + (m() >= 7 * 60 ? 1 : 0)) * J + 7 * 60 + 30; let n = 0;
    while (s.min < cible && n++ < 6 && !s.ended) { if (A.flag('voixAttente')) act('mv_dormir'); else { if (m() < 21 * 60 && m() >= 7 * 60) jusqua(j(), 22, 30); if (!act('mh_dormir')) break; } }
  };
  try {
    act('mg_tonio'); top('cavollaro'); fin();
    act('mg_fiacre'); act('ga_hotel');
    act('mh_ottone'); top('cavollaro'); top('suite'); top('lieux'); fin(); act('mh_suite');
    if (strat === 'fuite') {
      dormirJusquAuMatin(); aller('mi_gare'); jusqua(1, 9, 0); act('mg_train'); act('mg_train');
      if (!s.ended) fautes.push(strat + ' : le départ précipité ne finit pas le chapitre');
      return { s, A, g };
    }
    // la Scala : l'entrée, le régisseur, l'atelier, le septième mannequin
    aller('mi_scala'); act('ms_marco'); top('cavollaro');
    if (!rep(/persuader|baratin|m_journaliste/)) top('pourboire'); fin();
    if (!A.flag('marcoParle')) { act('ms_marco'); top('pourboire'); fin(); }
    act('ms_marco'); top('entrer'); fin();
    if (s.loc === 'mi_scala') act('ms_mot');
    if (s.loc === 'mi_coulisses') {
      act('mc_rischonti'); top('visiter'); if (!s.inv.includes(M.PASSE)) { rep(/^raison$/); rep(/credit|persuasion|m_/); } top('mecene'); fin();
      act('mc_atelier'); act('ma_bassi'); top('mannequins'); top('lourd'); top('fumagalli');
      if (rep(/^allie$/)) rep(/convaincre/);
      fin(); act('ma_septieme');
      if (strat !== 'prudent') act('ma_toucher'); else act('ma_renoncer');
      act('ma_sortir');
    }
    if (strat === 'etranger' && !s.inv.includes(M.PASSE)) { act('ms_marco'); top('entrer'); fin(); }
    // le coucher du soleil sur les toits
    aller('mi_duomo'); jusqua(0, 16, 25); act('md_monter');
    if (dispo('mt_faccia')) { act('mt_faccia'); top('lui'); top('cameleon'); top('cavollaro'); top('bras'); fin(); }
    agir('je regarde la ville');
    // la nuit : la voix de minuit
    aller('mi_hotel'); jusqua(0, 22, 30); act('mh_dormir');
    if (A.flag('voixAttente')) { act('mv_descendre'); act('mv_suivre'); }
    dormirJusquAuMatin();
    // le lendemain : Brera, la questure, le chauffeur, Greco
    if (j() === 1) {
      jusqua(1, 10, 0);
      aller('mi_brera'); act('mb_journaux'); act('mb_faccia'); fin();
      aller('mi_questura'); act('mq_rinaldi'); top('faccia'); fin();
      if (strat === 'greco' || strat === 'complet' || strat === 'etranger' || strat === 'prudent') {
        if (!M.connu(A, 'mi_greco')) { aller('mi_scala'); act('ms_attendre'); act('ms_attendre'); act('ms_suivre'); }
        if (M.connu(A, 'mi_greco')) {
          aller('mi_greco'); if (m() >= 17 * 60) { act('gr_guetter'); }
          act('gr_entrer'); for (let k = 0; k < 4 && s.loc === 'mi_greco' && !s.ended; k++) { if (!act('gr_crocheter')) break; if (s.loc === 'mi_greco') act('gr_fenetre'); }
          if (s.loc === 'mi_filature') {
            act('fi_monter'); if (A.flag('benitoAlerte')) act('gr_cacher');
            if (s.loc === 'mi_filature') { act('fi_monter'); act('fi_lettre'); act('fi_caterina'); act('ca_parler'); top('chanson'); top('vieil'); top('gorge'); fin(); act('fi_sortir'); }
          }
        }
      }
      dormirJusquAuMatin();
    }
    // le jour de la première
    if (j() === 2) {
      aller('mi_galleria'); jusqua(2, 14, 0);
      aller('mi_scala'); if (s.inv.includes(M.PASSE)) { act('ms_entrer'); act('mc_loges'); rep(/observer/); rep(/gants/); fin(); act('mc_sortir'); }
      if (!s.inv.includes(M.BILLETS)) { jusqua(2, 18, 0); act('ms_poulailler'); }
      if (strat === 'absent') { dormirJusquAuMatin(); }
      else {
        jusqua(2, 19, 20); aller('mi_scala'); act('ms_salle');
        let n = 0;
        while (!s.ended && !A.flag('premiereFinie') && n++ < 40) {
          const ac = a(), cou = s.loc === 'mi_coulisses';
          if (A.flag('fuite')) { act('fu_sortir'); continue; }
          if (A.flag('chaos') && P._mannequinOu(A) === 'coulisses' && cou) { act('sc_mannequin'); continue; }
          if (strat === 'vol' && !A.flag('torsePris')) {
            if (!cou) { if (!act('sa_coulisses')) act('lo_coulisses'); if (s.loc !== 'mi_coulisses') { act('sa_attendre'); } continue; }
            if (ac === 'e2' || ac === 'a3') { if (!act('sc_mannequin') || !A.flag('torsePris')) { if (!act('sc_feu')) act('sc_attendre'); } continue; }
            act('sc_attendre'); continue;
          }
          if (P._caterinaOu(A) === 'loge' && strat !== 'laisser') {
            if (s.loc === 'mi_salle') { act('sa_loges'); continue; }
            if (s.loc === 'mi_loge') { if (!act('lo_entrer')) { if (!act('lo_triomphe')) { if (!act('lo_ruse')) { if (!act('lo_ouvreuse')) { act('lo_benito'); rep(/voir/); rep(/doute/); fin(); if (!A.flag('logeLibre')) act('lo_forcer'); } } } } continue; }
          }
          if (P._caterinaOu(A) === 'nous' && !A.flag('caterinaRendue')) {
            if (ac === 'a3') { if (cou) { act('sc_scene'); continue; } if (act('sa_rampe')) continue; if (act('sa_coulisses') || act('lo_coulisses')) continue; }
            if (!cou && (ac === 'e2' || ac === 'a3')) { if (act('sa_coulisses') || act('lo_coulisses')) continue; }
          }
          if (s.loc === 'mi_loge') { if (!act('lo_salle')) act('lo_coulisses'); continue; }
          if (cou) { if (!act('sc_attendre')) { if (A.flag('chaos')) { aller('mi_hotel'); break; } break; } continue; }
          if (!act('sa_attendre')) break;
        }
        if (A.flag('fuite')) act('fu_sortir');
        if (s.inv.includes(M.MANNEQUIN)) { aller('mi_hotel'); act('mo_ouvrir'); }
        dormirJusquAuMatin();
      }
    }
    // le départ : Greco si le mannequin y est resté, puis la gare
    if (j() >= 3 && !s.ended) {
      if (P._mannequinOu(A) === 'greco') { aller('mi_greco'); act('gr_entrer'); for (let k = 0; k < 6 && P._mannequinOu(A) === 'greco'; k++) act('fi_mannequin'); }
      if (s.inv.includes(M.MANNEQUIN)) { aller('mi_hotel'); act('mo_ouvrir'); }
      if (s.inv.includes(M.TORSE) && !s.inv.includes(M.MALLE)) { aller('mi_hotel'); act('mh_malle'); }
      aller('mi_gare'); act('mg_attendre'); act('mg_maria'); top('lui'); fin();
      if (s.inv.includes(M.TORSE) && !s.inv.includes(M.MALLE)) act('mg_malle');
      for (let k = 0; k < 3 && !s.ended; k++) act('mg_train');
    }
  } catch (e) { fautes.push(strat + '#' + pi + ' : ' + e.stack.split('\n').slice(0, 3).join(' | ')); }
  return { s, A, g };
}
const STRATS = ['complet', 'greco', 'loge', 'laisser', 'vol', 'absent', 'etranger', 'prudent', 'fuite'];
const bilan = {};
for (const strat of STRATS) for (let pi = 0; pi < 3; pi++) for (let k = 0; k < 4; k++) {
  const { s, A } = partie(1000 + 37 * k + 7 * pi + STRATS.indexOf(strat) * 101, pi, strat);
  const f = s.flags, b = bilan[strat] || (bilan[strat] = { fini: 0, torse: 0, rendue: 0, sauvee: 0, morte: 0, n: 0 });
  b.n++; if (s.ended) b.fini++; if ((s.inv || []).includes(M.TORSE)) b.torse++; if (f.caterinaRendue) b.rendue++; if (f.caterinaSauvee) b.sauvee++; if (f.caterinaMorte) b.morte++;
  const E = P.endingFor(s);
  if (!s.ended) { ko++; fautes.push(strat + '#' + pi + '/' + k + ' : pas fini (' + s.loc + ', jour ' + M.jr(A) + ', ' + Math.floor((s.min % J) / 60) + ' h)'); continue; }
  if (!E || !E.title) { ko++; fautes.push(strat + '#' + pi + '/' + k + ' : pas de fin écrite'); continue; }
  if (/undefined|\{[a-z]+\}/.test(E.text)) { ko++; fautes.push(strat + ' : fin abîmée « ' + E.text.slice(0, 80) + ' »'); continue; }
  // ce que chaque branche doit donner
  if (strat === 'complet' && f.fin !== 'expulse' && !f.caterinaRendue && !f.caterinaSauvee) fautes.push('complet#' + pi + '/' + k + ' : Caterina ni rendue ni sauvée');
  if (strat === 'laisser' && !f.caterinaMorte && !f.caterinaSauvee && f.fin !== 'expulse') fautes.push('laisser#' + pi + ' : Caterina ni morte ni sauvée');
  if (strat === 'fuite' && (s.inv || []).includes(M.TORSE)) fautes.push('fuite : le Torse sans être allé le chercher');
  s.log.forEach(e => { if (/undefined|\[object|\{[a-z]+\}/.test(String(e.x || ''))) fautes.push(strat + ' : texte abîmé « ' + String(e.x).slice(0, 80) + ' »'); });
  ok++;
}
Object.keys(bilan).forEach(k => { const b = bilan[k]; console.log(k.padEnd(9) + ' fini ' + b.fini + '/' + b.n + ' · Torse ' + b.torse + ' · rendue ' + b.rendue + ' · sauvée ' + b.sauvee + ' · morte ' + b.morte); });
[...new Set(fautes)].slice(0, 25).forEach(x => console.log('FAUTE ' + x));
console.log('Parcours de Milan : ' + ok + ' / ' + (ok + ko));
process.exitCode = fautes.length ? 1 : 0;
