// Les répliques : chaque personnage qui a un dialogue est parcouru des centaines de fois, au hasard, dans les
// situations où on le rencontre, avec les trois investigateurs. On vérifie : aucun plantage, chaque réplique finit
// par être proposée, chaque jet est réussi et raté au moins une fois, et une réplique cachée n'apparaît
// qu'après la réplique qui l'ouvre.
'use strict';
global.window = global; global.RPG_ABSENTS = []; global.RPG_PROCES = [];
for (const f of ['engine', 'scene', 'londres', 'londres_circuits', 'londres_combat', 'mots', 'dico', 'mj', 'humeur', 'parole', 'fiches', 'jets', 'londres_seance', 'londres_impro', 'londres_objets', 'dialogues_londres', 'paris', 'poissy', 'lausanne', 'lausanne_reve', 'objets', 'idees', 'folie']) require('../src/' + f + '.js');
const L = CHAPTERS.londres, J = 1440;
const CLE = 'Une plaque de clé en cuivre : « Chelsea Arms, 14 »';
// où et quand on les rencontre
const SITUATIONS = [
  { qui: 'smith', prep: g => {} },
  { qui: 'smith', prep: g => { g.api.flag('conference', true); g.api.clue('CONFERENCE'); if (Math.random() < 0.5) g.api.clue('OBSERVATEUR'); } },
  { qui: 'beddows', prep: g => {} },
  { qui: 'beddows', prep: g => { g.api.flag('conference', true); g.api.clue('OBSERVATEUR'); } },
  { qui: 'fleming', prep: g => { g.state.min = 3 * J + 600; g.api.go('yard', true); } },
  { qui: 'fleming', prep: g => { g.state.min = 3 * J + 600; g.api.clue('MEURTRES'); if (Math.random() < 0.6) g.api.take(CLE); g.api.go('yard', true); } },
  { qui: 'chelseaclerk', prep: g => { g.state.min = 2 * J + 600; g.api.flag('known:chelsea', true); g.api.go('chelsea', true); } },
  { qui: 'chelseaclerk', prep: g => { g.state.min = 3 * J + 600; g.api.clue('MEURTRES'); if (Math.random() < 0.5) g.api.take(CLE); g.api.go('chelsea', true); } }
];
let seed = 3; const rng = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const vu = {}, dit = {}, ok = {}, ko = {}, erreurs = [], ordre = [];
let parties = 0;
for (let n = 0; n < 1200; n++) {
  const S = SITUATIONS[n % SITUATIONS.length], pc = JSON.parse(JSON.stringify(L.pregens[n % 3]));
  if (n % 7 === 0) pc.profession = ['avocat', 'detective', 'dilettante', 'ecrivain', 'parapsychologue', 'professeur', 'archeologue'][Math.floor(rng() * 7)];
  const g = RPG.createGame(L, null, { rng, pc }), s = g.state; parties++;
  try {
    while (s.pending) g.roll();
    S.prep(g); g.api.talk(S.qui); while (s.pending) g.roll();
    const npc = L.npcs[S.qui];
    for (let k = 0; k < 14 && s.talk === S.qui && !s.ended; k++) {
      const l = g.repliques();
      if (!l.length) { erreurs.push(S.qui + ' : aucune réplique'); break; }
      l.forEach(r => { vu[S.qui + '/' + r.replique] = 1; });
      // une réplique cachée ne se montre qu'ouverte
      l.forEach(r => { const x = npc.dialogue.find(d => d.id === r.replique); if (x && x.cache && !s.npcs[S.qui].rep.ouvert[x.id]) erreurs.push('cachée visible : ' + S.qui + '/' + x.id); });
      const sansPartir = l.filter(r => r.replique !== '_partir' && !/^adieu/.test(r.replique));
      const c = sansPartir.length && rng() < 0.9 ? sansPartir[Math.floor(rng() * sansPartir.length)] : l[l.length - 1];
      g.choose({ replique: c.replique }); dit[S.qui + '/' + c.replique] = 1;
      while (s.pending) { const e = g.roll(); const iss = s.npcs[S.qui].rep.issue[c.replique]; if (iss === 'ok') ok[S.qui + '/' + c.replique] = 1; if (iss === 'ko') ko[S.qui + '/' + c.replique] = 1; }
      if (s.pendingPush) g.declinePush();
    }
  } catch (e) { erreurs.push(S.qui + ' : ' + e.stack.split('\n').slice(0, 3).join(' | ')); }
}
const toutes = [];
Object.keys(L.npcs).forEach(q => (L.npcs[q].dialogue || []).forEach(x => toutes.push({ q, x })));
const jamais = toutes.filter(t => !vu[t.q + '/' + t.x.id]).map(t => t.q + '/' + t.x.id);
const jets = toutes.filter(t => t.x.comp);
const sansOk = jets.filter(t => !ok[t.q + '/' + t.x.id]).map(t => t.q + '/' + t.x.id), sansKo = jets.filter(t => !ko[t.q + '/' + t.x.id]).map(t => t.q + '/' + t.x.id);
console.log('Dialogues : ' + parties + ' conversations, ' + toutes.length + ' répliques, ' + jets.length + ' jets.');
if (jamais.length) console.log('JAMAIS PROPOSÉES : ' + jamais.join(', '));
if (sansOk.length) console.log('JAMAIS RÉUSSIS : ' + sansOk.join(', '));
if (sansKo.length) console.log('JAMAIS RATÉS : ' + sansKo.join(', '));
[...new Set(erreurs)].slice(0, 10).forEach(e => console.log('ERREUR ' + e));
console.log('problèmes ' + (jamais.length + [...new Set(erreurs)].length));
process.exitCode = (jamais.length || erreurs.length) ? 1 : 0;
