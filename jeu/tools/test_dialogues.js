// Les répliques : chaque personnage qui a un dialogue est parcouru des centaines de fois, au hasard, dans les
// situations où on le rencontre, avec les trois investigateurs. On vérifie : aucun plantage, chaque réplique finit
// par être proposée (fils compris), chaque jet est réussi et raté au moins une fois, une réplique cachée n'apparaît
// qu'après la réplique qui l'ouvre, et jamais deux fois la même réplique dans la liste.
'use strict';
global.window = global; global.RPG_ABSENTS = []; global.RPG_PROCES = [];
for (const f of ['engine', 'scene', 'londres', 'londres_circuits', 'londres_combat', 'mots', 'dico', 'mj', 'humeur', 'parole', 'fiches', 'jets', 'londres_seance', 'londres_impro', 'londres_objets', 'dialogues_londres', 'paris', 'poissy', 'lausanne', 'lausanne_reve', 'objets', 'idees', 'folie']) require('../src/' + f + '.js');
const L = CHAPTERS.londres, J = 1440;
const CLE = 'Une plaque de clé en cuivre : « Chelsea Arms, 14 »';
// où et quand on les rencontre
const SITUATIONS = [
  { qui: 'smith', prep: g => {} },
  { qui: 'smith', prep: g => { g.api.flag('conference', true); g.api.clue('CONFERENCE'); if (rng() < 0.5) g.api.clue('OBSERVATEUR'); } },
  { qui: 'beddows', prep: g => {} },
  { qui: 'beddows', prep: g => { g.api.flag('conference', true); g.api.clue('OBSERVATEUR'); } },
  { qui: 'fleming', prep: g => { g.state.min = 3 * J + 600; g.api.go('yard', true); } },
  { qui: 'fleming', prep: g => { g.state.min = 3 * J + 600; g.api.clue('MEURTRES'); if (rng() < 0.6) g.api.take(CLE); if (rng() < 0.5) g.api.clue('OBSERVATEUR'); g.api.go('yard', true); } },
  { qui: 'chelseaclerk', prep: g => { g.state.min = 2 * J + 600; g.api.flag('known:chelsea', true); g.api.go('chelsea', true); } },
  { qui: 'chelseaclerk', prep: g => { g.state.min = 3 * J + 600; g.api.clue('MEURTRES'); if (rng() < 0.5) g.api.take(CLE); g.api.go('chelsea', true); } },
  { qui: 'concierge', prep: g => { g.state.min = 1 * J + 540; g.api.go('hotel', true); } },
  { qui: 'concierge', prep: g => { g.state.min = 2 * J + 600; g.api.flag('conference', true); g.api.clue('CONFERENCE'); g.api.go('hotel', true); } },
  { qui: 'concierge', prep: g => { g.state.min = 3 * J + 600; g.api.clue('MEURTRES'); if (rng() < 0.5) g.api.clue('TELEGRAMME'); if (rng() < 0.4) g.api.clue('QUETE'); g.api.go('hotel', true); } },
  { qui: 'concierge', prep: g => { g.state.min = 1 * J + 1400; g.api.go('hotel', true); } }
];
// le dialogue d'un personnage, fils compris : toutes ses répliques, sous leur identifiant complet
const arbre = (g, q) => g.repArbre(q);
let seed = 3; const rng = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const vu = {}, dit = {}, ok = {}, ko = {}, erreurs = [], ordre = [];
let parties = 0;
const fils = {};
for (let n = 0; n < 3000; n++) {
  const S = SITUATIONS[n % SITUATIONS.length], pc = JSON.parse(JSON.stringify(L.pregens[Math.floor(rng() * 3)]));
  if (n % 7 === 0) pc.profession = ['avocat', 'detective', 'dilettante', 'ecrivain', 'parapsychologue', 'professeur', 'archeologue'][Math.floor(rng() * 7)];
  const g = RPG.createGame(L, null, { rng, pc }), s = g.state; parties++;
  try {
    while (s.pending) g.roll();
    S.prep(g); g.api.talk(S.qui); while (s.pending) g.roll();
    const npc = L.npcs[S.qui];
    const A = arbre(g, S.qui);
    for (let k = 0; k < 30 && s.talk === S.qui && !s.ended; k++) {
      const l = g.repliques();
      if (!l.length) { erreurs.push(S.qui + ' : aucune réplique'); break; }
      l.forEach(r => { vu[S.qui + '/' + r.replique] = 1; if (r.fil) fils[S.qui] = 1; });
      if (new Set(l.map(r => r.replique)).size !== l.length) erreurs.push('réplique en double : ' + S.qui + ' ' + l.map(r => r.replique).join(','));
      l.forEach(r => { if (!/^_/.test(r.replique) && !A.tous[r.replique]) erreurs.push('réplique inconnue : ' + S.qui + '/' + r.replique); });
      // une réplique cachée ne se montre qu'ouverte
      l.forEach(r => { const x = A.tous[r.replique]; if (x && x.cache && !s.npcs[S.qui].rep.ouvert[x.id]) erreurs.push('cachée visible : ' + S.qui + '/' + x.id); });
      const sansPartir = l.filter(r => r.replique !== '_partir' && !/^adieu/.test(r.replique) && r.replique !== '_autre');
      const autre = l.find(r => r.replique === '_autre');
      const c = autre && rng() < 0.12 ? autre : sansPartir.length && rng() < 0.92 ? sansPartir[Math.floor(rng() * sansPartir.length)] : l[l.length - 1];
      g.choose({ replique: c.replique }); dit[S.qui + '/' + c.replique] = 1;
      while (s.pending) { const e = g.roll(); const iss = s.npcs[S.qui].rep.issue[c.replique]; if (iss === 'ok') ok[S.qui + '/' + c.replique] = 1; if (iss === 'ko') ko[S.qui + '/' + c.replique] = 1; }
      if (s.pendingPush) g.declinePush();
    }
  } catch (e) { erreurs.push(S.qui + ' : ' + e.stack.split('\n').slice(0, 3).join(' | ')); }
}
const toutes = [];
{ const g0 = RPG.createGame(L, null, { rng, pc: JSON.parse(JSON.stringify(L.pregens[0])) });
  Object.keys(L.npcs).forEach(q => { const A = g0.repArbre(q); if (A) Object.keys(A.tous).forEach(id => toutes.push({ q, x: A.tous[id] })); }); }
// (la couverture : les personnages qu'on met en situation ici ; les répliques tirées des anciens sujets suivent leurs gardes)
const enSituation = new Set(SITUATIONS.map(x => x.qui));
const jamais = toutes.filter(t => enSituation.has(t.q) && !t.x.auto && !vu[t.q + '/' + t.x.id]).map(t => t.q + '/' + t.x.id);
const jets = toutes.filter(t => t.x.comp && SITUATIONS.some(x => x.qui === t.q));
const sansOk = jets.filter(t => !ok[t.q + '/' + t.x.id]).map(t => t.q + '/' + t.x.id), sansKo = jets.filter(t => !ko[t.q + '/' + t.x.id]).map(t => t.q + '/' + t.x.id);
console.log('Dialogues : ' + parties + ' conversations, ' + toutes.length + ' répliques (' + toutes.filter(t => t.x._dans).length + ' dans des fils), ' + jets.length + ' jets.');
if (jamais.length) console.log('JAMAIS PROPOSÉES : ' + jamais.join(', '));
if (sansOk.length) console.log('JAMAIS RÉUSSIS : ' + sansOk.join(', '));
if (sansKo.length) console.log('JAMAIS RATÉS : ' + sansKo.join(', '));
[...new Set(erreurs)].slice(0, 10).forEach(e => console.log('ERREUR ' + e));
console.log('problèmes ' + (jamais.length + [...new Set(erreurs)].length));
process.exitCode = (jamais.length || erreurs.length) ? 1 : 0;
