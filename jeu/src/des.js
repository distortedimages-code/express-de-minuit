/* Les dés : deux dés à dix faces (dizaines et unités) qui roulent sur la table, dessinés à la main dans un canvas,
   sans moteur 3D. Chaque dé est un trapézoèdre pentagonal ; il tombe, rebondit, ralentit, et s'arrête la face du
   vrai résultat tournée vers le joueur (le résultat est tiré par le moteur ; les dés ne font que le montrer).
   Des3D.lancer(canvas, dizaines, unites, { reduit }, fini) ; Des3D.passer() termine l'animation tout de suite. */
(function (G) {
  'use strict';
  // ---------------------------------------------------------------- géométrie
  var H = 1.08, R = 1, C36 = Math.cos(Math.PI / 5), Y0 = H * (1 - C36) / (1 + C36); // (les faces sont planes)
  var V = [], F = [];
  for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; V.push([R * Math.cos(a), i % 2 ? -Y0 : Y0, R * Math.sin(a)]); }
  var TOP = [0, H, 0], BOT = [0, -H, 0];
  for (var k = 0; k < 5; k++) {
    F.push({ pts: [TOP, V[2 * k], V[(2 * k + 1) % 10], V[(2 * k + 2) % 10]], apex: TOP, tip: V[(2 * k + 1) % 10], val: 2 * k });
    F.push({ pts: [BOT, V[(2 * k + 1) % 10], V[(2 * k + 2) % 10], V[(2 * k + 3) % 10]], apex: BOT, tip: V[(2 * k + 2) % 10], val: 2 * k + 1 });
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  F.forEach(function (f) {
    var c = mul(add(add(f.pts[0], f.pts[1]), add(f.pts[2], f.pts[3])), 0.25);
    var n = norm(cross(sub(f.pts[1], f.pts[0]), sub(f.pts[3], f.pts[0])));
    if (dot(n, c) < 0) n = mul(n, -1);                       // la normale vers l'extérieur
    var up = norm(sub(f.apex, f.tip));                       // le haut du chiffre : vers la pointe du dé
    up = norm(sub(up, mul(n, dot(up, n))));
    f.c = add(mul(f.tip, 0.42), mul(f.apex, 0.58)); f.c = add(mul(f.c, 0.62), mul(c, 0.38)); // un peu vers la pointe
    f.n = n; f.up = up;
  });
  // ---------------------------------------------------------------- quaternions
  function qmul(a, b) { return [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]]; }
  function qaxe(ax, ang) { var s = Math.sin(ang / 2); ax = norm(ax); return [Math.cos(ang / 2), ax[0] * s, ax[1] * s, ax[2] * s]; }
  function qrot(q, v) { var p = qmul(qmul(q, [0, v[0], v[1], v[2]]), [q[0], -q[1], -q[2], -q[3]]); return [p[1], p[2], p[3]]; }
  function qslerp(a, b, t) {
    var d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
    if (d < 0) { b = b.map(function (x) { return -x; }); d = -d; }
    if (d > 0.9995) { var r = a.map(function (x, i) { return x + (b[i] - x) * t; }), l = Math.sqrt(r.reduce(function (s, x) { return s + x * x; }, 0)); return r.map(function (x) { return x / l; }); }
    var th = Math.acos(d), s0 = Math.sin((1 - t) * th) / Math.sin(th), s1 = Math.sin(t * th) / Math.sin(th);
    return a.map(function (x, i) { return x * s0 + b[i] * s1; });
  }
  function qmat(m) { // matrice 3×3 (colonnes) → quaternion
    var t = m[0][0] + m[1][1] + m[2][2], w, x, y, z;
    if (t > 0) { var s = Math.sqrt(t + 1) * 2; w = s / 4; x = (m[1][2] - m[2][1]) / s; y = (m[2][0] - m[0][2]) / s; z = (m[0][1] - m[1][0]) / s; }
    else if (m[0][0] > m[1][1] && m[0][0] > m[2][2]) { var s1 = Math.sqrt(1 + m[0][0] - m[1][1] - m[2][2]) * 2; w = (m[1][2] - m[2][1]) / s1; x = s1 / 4; y = (m[1][0] + m[0][1]) / s1; z = (m[2][0] + m[0][2]) / s1; }
    else if (m[1][1] > m[2][2]) { var s2 = Math.sqrt(1 + m[1][1] - m[0][0] - m[2][2]) * 2; w = (m[2][0] - m[0][2]) / s2; x = (m[1][0] + m[0][1]) / s2; y = s2 / 4; z = (m[2][1] + m[1][2]) / s2; }
    else { var s3 = Math.sqrt(1 + m[2][2] - m[0][0] - m[1][1]) * 2; w = (m[0][1] - m[1][0]) / s3; x = (m[2][0] + m[0][2]) / s3; y = (m[2][1] + m[1][2]) / s3; z = s3 / 4; }
    return [w, x, y, z];
  }
  // la rotation qui tourne la face de valeur v vers le joueur, le chiffre presque droit (penché de « penche » radians)
  function qFinal(v, penche) {
    var f = F.filter(function (x) { return x.val === v; })[0];
    var u0 = norm(cross(f.up, f.n)), v0 = f.up, n0 = f.n;
    var n1 = [0, 0, 1], v1 = [-Math.sin(penche), Math.cos(penche), 0], u1 = norm(cross(v1, n1));
    // R = F1 · F0ᵀ ; en colonnes : R e_j = Σ_i F1_i (F0_i)_j
    var M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], A = [u0, v0, n0], B = [u1, v1, n1];
    for (var c = 0; c < 3; c++) for (var r = 0; r < 3; r++) { var s = 0; for (var i2 = 0; i2 < 3; i2++) s += B[i2][r] * A[i2][c]; M[c][r] = s; }
    return qmat(M);
  }
  // ---------------------------------------------------------------- dessin
  var LUM = norm([-0.45, 0.75, 0.65]);
  function teinte(rgb, k) { return 'rgb(' + rgb.map(function (x) { return Math.max(0, Math.min(255, Math.round(x * k))); }).join(',') + ')'; }
  function dessinerDe(ctx, d, S) {
    var faces = F.map(function (f) {
      var pts = f.pts.map(function (p) { return qrot(d.q, p); }), n = qrot(d.q, f.n);
      return { f: f, pts: pts, n: n, z: (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4 };
    }).filter(function (o) { return o.n[2] > 0; }).sort(function (a, b) { return a.z - b.z; });
    var px = function (p) { return [d.x + p[0] * S, d.y - p[1] * S]; };
    faces.forEach(function (o) {
      var k = 0.48 + 0.62 * Math.max(0, dot(o.n, LUM)) + 0.12 * o.n[2];
      ctx.beginPath(); o.pts.forEach(function (p, i) { var q = px(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
      ctx.fillStyle = teinte(d.coul, k); ctx.fill();
      ctx.lineWidth = Math.max(1, S * 0.035); ctx.strokeStyle = teinte(d.coul, 0.42); ctx.stroke();
      if (o.n[2] < 0.22) return;
      // le chiffre, posé sur la face : une transformation affine du plan de la face vers l'écran
      var c = qrot(d.q, o.f.c), up = qrot(d.q, o.f.up), u = norm(cross(up, o.n)), sc = S / 100, cc = px(c);
      ctx.save();
      ctx.setTransform(u[0] * sc * d.dpr, -u[1] * sc * d.dpr, -up[0] * sc * d.dpr, up[1] * sc * d.dpr, cc[0] * d.dpr, cc[1] * d.dpr);
      ctx.globalAlpha = Math.min(1, (o.n[2] - 0.22) * 3);
      var txt = d.dizaines ? (o.f.val === 0 ? '00' : o.f.val + '0') : String(o.f.val) + (o.f.val === 6 || o.f.val === 9 ? '.' : '');
      ctx.font = '700 ' + (d.dizaines ? 34 : 44) + 'px "Bebas Neue", "Oswald", Impact, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = d.encre;
      ctx.fillText(txt, 0, 2);
      ctx.restore();
    });
  }
  function dessinerTable(ctx, W, Ht) {
    var g = ctx.createRadialGradient(W * 0.5, Ht * 0.42, 10, W * 0.5, Ht * 0.5, Math.max(W, Ht) * 0.75);
    g.addColorStop(0, '#2a211b'); g.addColorStop(0.55, '#16110e'); g.addColorStop(1, '#070505');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, Ht);
    ctx.globalAlpha = 0.07; ctx.strokeStyle = '#d8c6a8'; ctx.lineWidth = 1;
    for (var y = 6; y < Ht; y += 9) { ctx.beginPath(); ctx.moveTo(0, y + Math.sin(y) * 2); ctx.bezierCurveTo(W * 0.3, y - 3, W * 0.7, y + 3, W, y + Math.cos(y) * 2); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  // ---------------------------------------------------------------- l'animation
  var anim = null;
  function lancer(canvas, dizaines, unites, opts, fini) {
    opts = opts || {};
    if (anim) { cancelAnimationFrame(anim.raf); anim = null; }
    var dpr = Math.min(2, G.devicePixelRatio || 1), W = canvas.clientWidth || 300, Ht = canvas.clientHeight || 180;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(Ht * dpr);
    var ctx = canvas.getContext('2d'), S = Math.min(W, Ht * 1.5) * 0.145, rnd = Math.random;
    var mk = function (dz, val, cote) {
      var restX = W * (cote < 0 ? 0.33 : 0.67) + (rnd() - 0.5) * W * 0.08, restY = Ht * 0.56 + (rnd() - 0.5) * Ht * 0.12;
      return { dizaines: dz, val: val, cote: cote, dpr: dpr,
        coul: dz ? [233, 223, 200] : [168, 22, 30], encre: dz ? '#1b140f' : '#f3e9d6',
        x0: cote < 0 ? -S * 2 : W + S * 2, y0: Ht * (0.15 + rnd() * 0.2), restX: restX, restY: restY,
        q0: qaxe([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], rnd() * 6.28), axe: norm([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]),
        tours: 9 + rnd() * 6, rebonds: 2 + Math.floor(rnd() * 2), haut: Ht * (0.28 + rnd() * 0.12),
        qf: qFinal(val, (rnd() - 0.5) * 0.7), x: 0, y: 0, q: [1, 0, 0, 0] };
    };
    var des = [mk(true, dizaines, -1), mk(false, unites, 1)], duree = opts.reduit ? 0 : 1250 + rnd() * 350, t0 = null;
    function etat(d, t) {
      var e = 1 - Math.pow(1 - t, 3);
      d.x = d.x0 + (d.restX - d.x0) * e;
      var sol = d.y0 + (d.restY - d.y0) * Math.min(1, t * 1.6);
      var h = d.haut * Math.abs(Math.cos(Math.PI * (d.rebonds + 0.5) * t)) * Math.pow(1 - t, 2);
      d.y = sol - h; d.sol = sol; d.h = h;
      var spin = qmul(qaxe(d.axe, d.tours * (1 - Math.pow(1 - t, 2.2))), d.q0);
      var w = t < 0.55 ? 0 : (t - 0.55) / 0.45; w = w * w * (3 - 2 * w);
      d.q = qslerp(spin, d.qf, w);
    }
    function image(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dessinerTable(ctx, W, Ht);
      des.forEach(function (d) { etat(d, t); });
      des.forEach(function (d) { // l'ombre : plus petite et plus pâle quand le dé est en l'air
        var k = 1 - Math.min(1, d.h / (d.haut || 1)) * 0.6;
        ctx.fillStyle = 'rgba(0,0,0,' + (0.5 * k) + ')';
        ctx.beginPath(); ctx.ellipse(d.x + S * 0.15, d.sol + S * 0.95, S * 1.05 * k, S * 0.32 * k, 0, 0, Math.PI * 2); ctx.fill();
      });
      des.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (d) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dessinerDe(ctx, d, S * (1 + 0.18 * d.h / (d.haut || 1))); });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    var a = anim = { raf: 0, fin: false };
    function boucle(ts) {
      if (a !== anim) return;
      if (t0 === null) t0 = ts;
      var t = duree ? Math.min(1, (ts - t0) / duree) : 1;
      image(t);
      if (t < 1 && !a.fin) { a.raf = requestAnimationFrame(boucle); return; }
      image(1); anim = null; if (fini) fini();
    }
    a.passer = function () { a.fin = true; };
    if (duree) a.raf = requestAnimationFrame(boucle); else { image(1); anim = null; if (fini) setTimeout(fini, 0); }
  }
  function passer() { if (anim && anim.passer) anim.passer(); }
  G.Des3D = { lancer: lancer, passer: passer, _faces: F, _qFinal: qFinal, _qrot: qrot };
})(typeof window !== 'undefined' ? window : globalThis);
