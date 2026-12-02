// Tous les personnages de tous les chapitres, en répliques : pour chacun, on le rejoint là où on peut lui parler,
// à plusieurs heures et plusieurs jours, avec les trois investigateurs, et l'on choisit au hasard parmi ses répliques.
// On vérifie : aucun plantage, toujours au moins une réplique, jamais deux fois la même, aucune réplique inconnue,
// et la conversation se termine quand on part.
'use strict';
global.window = global; global.RPG_ABSENTS = []; global.RPG_PROCES = [];
const path = require('path'), DIR = path.join(__dirname, '..', 'src');
for (const f of ['engine', 'scene', 'londres', 'londres_circuits', 'londres_combat', 'mots', 'dico', 'mj', 'humeur', 'parole', 'fiches', 'jets', 'londres_seance', 'londres_impro', 'londres_objets', 'dialogues_londres', 'paris', 'poissy', 'lausanne', 'lausanne_reve', 'milan', 'milan_pnj', 'milan_scala', 'dialogues_paris', 'dialogues_lausanne', 'dialogues_prologue', 'dialogues_milan', 'objets', 'idees', 'folie']) {
  try { require(path.join(DIR, f + '.js')); } catch (e) { if (!/Cannot find module/.test(e.message)) throw e; }
}
let seed = 17; const rng = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const erreurs = [], stats = {};
for (const ch of Object.keys(CHAPTERS)) {
  const C = CHAPTERS[ch];
  // où l'on rencontre chacun : les gestes « parler à … » des lieux
  const ou = {};
  Object.keys(C.locations || {}).forEach(l => (C.locations[l].actions || []).forEach(a => { if (a.talkTo) (ou[a.talkTo] = ou[a.talkTo] || []).push({ l, a }); }));
  // (ceux qu'on emmène avec soi : un geste commun à tout le chapitre, essayé au point de départ)
  (C.globalActions || []).forEach(a => { if (a.talkTo && !ou[a.talkTo] && C.start) (ou[a.talkTo] = []).push({ l: C.start.loc, a }); });
  for (const q of Object.keys(C.npcs || {})) {
    if (!ou[q]) continue;
    let parlé = 0, dits = 0;
    for (let n = 0; n < 24; n++) {
      const PG = C.pregens || CHAPTERS.londres.pregens, pc = JSON.parse(JSON.stringify(PG[n % PG.length]));
      const g = RPG.createGame(C, null, { rng, pc }), s = g.state;
      try {
        while (s.pending) g.roll();
        const w = ou[q][n % ou[q].length];
        s.min = Math.floor(n / 4) * 1440 + [600, 840, 1080, 1260][n % 4];
        g.api.go(w.l, true); while (s.pending) g.roll();
        if (s.ended) continue;
        g.api.talk(q); while (s.pending) g.roll();
        // (quelqu'un que l'histoire ne fait venir qu'à son heure : on lui parle quand même, pour éprouver ses répliques)
        if (s.talk !== q && n % 4 === 3 && !s.ended && !s.pending) s.talk = q;
        if (s.talk !== q) continue;
        parlé++;
        const A = g.repArbre(q);
        if (!A) { erreurs.push(ch + '/' + q + ' : pas en répliques'); break; }
        for (let k = 0; k < 18 && s.talk === q && !s.ended; k++) {
          const l = g.repliques();
          if (!l.length) { if (s.pending || s.pendingPush) { while (s.pending) g.roll(); if (s.pendingPush) g.declinePush(); continue; } erreurs.push(ch + '/' + q + ' : aucune réplique'); break; }
          if (new Set(l.map(r => r.replique)).size !== l.length) erreurs.push(ch + '/' + q + ' : réplique en double');
          l.forEach(r => { if (!/^_(partir|autre|plus|retour|table:)/.test(r.replique) && !A.tous[r.replique]) erreurs.push(ch + '/' + q + ' : réplique inconnue ' + r.replique); if (!r.label || /undefined|null|\{[a-z]+\}/i.test(r.label)) erreurs.push(ch + '/' + q + ' : libellé abîmé « ' + r.label + ' »'); });
          const sans = l.filter(r => r.replique !== '_partir');
          const c = sans.length && rng() < 0.9 ? sans[Math.floor(rng() * sans.length)] : l[l.length - 1];
          const n0 = s.seq; g.choose({ replique: c.replique }); dits++;
          while (s.pending) g.roll(); if (s.pendingPush) g.declinePush();
          s.log.filter(e => e.n > n0).forEach(e => { if (/undefined|\[object|\{[a-z]+\}/.test(String(e.x || ''))) erreurs.push(ch + '/' + q + ' : texte abîmé « ' + String(e.x).slice(0, 80) + ' »'); });
        }
        if (s.talk === q) { const l = g.repliques(), p = l.find(r => r.replique === '_partir' || /partir/.test(r.ton)); if (p) { g.choose({ replique: p.replique }); while (s.pending) g.roll(); if (s.talk === q && !s.ended) erreurs.push(ch + '/' + q + ' : on ne peut pas partir'); } }
      } catch (e) { erreurs.push(ch + '/' + q + ' : ' + e.stack.split('\n').slice(0, 3).join(' | ')); }
    }
    stats[ch + '/' + q] = parlé + ' conv., ' + dits + ' répliques';
  }
}
console.log('Tous les personnages : ' + Object.keys(stats).length + ' rencontrés.');
Object.keys(stats).filter(k => /^0 conv/.test(stats[k])).forEach(k => console.log('JAMAIS ABORDÉ ' + k));
[...new Set(erreurs)].slice(0, 20).forEach(e => console.log('ERREUR ' + e));
console.log('problèmes ' + [...new Set(erreurs)].length);
process.exitCode = erreurs.length ? 1 : 0;
