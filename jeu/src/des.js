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
  // ---------------------------------------------------------------- le lancer : une petite physique
  // Les dés sont lancés depuis la gauche, vite ; ils volent en tournant, retombent, rebondissent, glissent, roulent,
  // se cognent l'un contre l'autre et contre les bords, puis s'arrêtent. Pour la physique, chaque dé est une boule
  // (sa rotation suit son roulement) ; tout le lancer est calculé d'avance, puis rejoué. Pour qu'il s'arrête sur le
  // vrai résultat, on tourne le dé dans sa main avant de lancer (une rotation fixe, invisible) : celle qui fait que
  // sa position finale montre la bonne face. Le mouvement reste exactement le même.
  function qnorm(q) { var l = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; }
  function qconj(q) { return [q[0], -q[1], -q[2], -q[3]]; }
  function simuler(W, Ht, r, rnd) {
    var G0 = 2900, DT = 1 / 300, haut = r * 1.25, bas = Ht - r * 1.2, gauche = r * 1.05, droite = W - r * 1.05;
    var des = [0, 1].map(function (i) {
      var ang = (rnd() - 0.5) * 0.5, v = 980 + rnd() * 260;
      return { X: -r * (1.2 + i * 1.6), Y: Ht * (i ? 0.72 : 0.5) + (rnd() - 0.5) * Ht * 0.08, Z: 30 + rnd() * 30,
        vx: v * Math.cos(ang), vy: v * Math.sin(ang) + (i ? -60 : 60), vz: 120 + rnd() * 220,
        w: mul(norm([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]), 20 + rnd() * 14), q: qaxe([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], rnd() * 6.3),
        repos: false, entre: false, tRepos: 0, axeR: [1, 0, 0], ampR: 0 };
    });
    var images = [], chocs = [], t = 0, pas = 0;
    function choc(force) { if (force > 0.04) chocs.push({ t: t, f: Math.min(1, force) }); }
    function secoue(d, k) { d.w = add(d.w, mul(norm([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]), k)); }
    while (t < 4) {
      des.forEach(function (d) {
        if (d.repos) return;
        d.vz -= G0 * DT; d.X += d.vx * DT; d.Y += d.vy * DT; d.Z += d.vz * DT;
        // la rotation (vitesse angulaire dans le repère du monde)
        var wq = [0, d.w[0], d.w[1], d.w[2]], dq = qmul(wq, d.q);
        d.q = qnorm([d.q[0] + 0.5 * dq[0] * DT, d.q[1] + 0.5 * dq[1] * DT, d.q[2] + 0.5 * dq[2] * DT, d.q[3] + 0.5 * dq[3] * DT]);
        var rouler = [d.vy / r, d.vx / r, 0]; // (rouler sans glisser sur la table)
        if (d.Z <= 0) {
          d.Z = 0;
          if (d.vz < -70) { // un rebond : il perd de sa hauteur, frotte, et la table le fait basculer
            var imp = -d.vz; choc(imp / 900);
            d.vz = imp * (0.32 + rnd() * 0.1); d.vx *= 0.84; d.vy *= 0.84;
            d.w = add(mul(d.w, 0.45), mul(rouler, 0.55)); secoue(d, imp * 0.012);
          } else { // posé : il roule, et ralentit
            d.vz = 0;
            var sp = Math.sqrt(d.vx * d.vx + d.vy * d.vy), dec = 640 * DT;
            if (sp <= dec || sp < 16) { // il s'arrête… en basculant sur une face : il oscille encore un peu, puis se pose
              d.axeR = norm(sp > 0.01 ? [d.vy, d.vx, 0] : [1, 0, 0]); d.ampR = 0.16 + Math.min(0.2, Math.sqrt(d.w[0] * d.w[0] + d.w[1] * d.w[1] + d.w[2] * d.w[2]) * 0.02);
              d.vx = d.vy = 0; d.w = [0, 0, 0]; d.repos = true; d.tRepos = t; choc(0.08);
            }
            else { d.vx *= (sp - dec) / sp; d.vy *= (sp - dec) / sp; d.w = add(mul(d.w, 0.9), mul(rouler, 0.1)); }
          }
        }
        // les bords de la table (on n'en tient compte qu'une fois le dé entré)
        if (!d.entre && d.X > gauche) d.entre = true;
        if (d.entre) {
          if (d.X < gauche && d.vx < 0) { choc(-d.vx / 1400); d.X = gauche; d.vx = -d.vx * 0.5; secoue(d, 6); }
          if (d.X > droite && d.vx > 0) { choc(d.vx / 1400); d.X = droite; d.vx = -d.vx * 0.5; secoue(d, 6); }
          if (d.Y < haut && d.vy < 0) { choc(-d.vy / 1400); d.Y = haut; d.vy = -d.vy * 0.5; secoue(d, 6); }
          if (d.Y > bas && d.vy > 0) { choc(d.vy / 1400); d.Y = bas; d.vy = -d.vy * 0.5; secoue(d, 6); }
        }
      });
      // les dés se cognent
      var A = des[0], B = des[1], dx = A.X - B.X, dy = A.Y - B.Y, dz = A.Z - B.Z, dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 2 * r && dist > 0.01) {
        var n = [dx / dist, dy / dist, dz / dist], rec = (2 * r - dist) / 2;
        A.X += n[0] * rec; A.Y += n[1] * rec; A.Z = Math.max(0, A.Z + n[2] * rec); B.X -= n[0] * rec; B.Y -= n[1] * rec; B.Z = Math.max(0, B.Z - n[2] * rec);
        var vr = (A.vx - B.vx) * n[0] + (A.vy - B.vy) * n[1] + (A.vz - B.vz) * n[2];
        if (vr < 0) {
          var j = -(1 + 0.55) * vr / 2;
          A.vx += j * n[0]; A.vy += j * n[1]; A.vz += j * n[2]; B.vx -= j * n[0]; B.vy -= j * n[1]; B.vz -= j * n[2];
          secoue(A, -vr * 0.02); secoue(B, -vr * 0.02); A.repos = B.repos = false; choc(-vr / 700);
        }
      }
      t += DT; pas++;
      var bascule = function (d) { if (!d.repos) return 0; var u = t - d.tRepos; return d.ampR * Math.exp(-u * 9) * Math.cos(u * 2 * Math.PI * 5.5); };
      if (pas % 5 === 0) images.push(des.map(function (d) { return { X: d.X, Y: d.Y, Z: d.Z, q: d.q.slice(), axe: d.axeR, b: bascule(d) }; })); // 60 images par seconde
      if (des[0].repos && des[1].repos && t - Math.max(des[0].tRepos, des[1].tRepos) > 0.45) break;
    }
    images.push(des.map(function (d) { return { X: d.X, Y: d.Y, Z: d.Z, q: d.q.slice(), axe: d.axeR, b: 0 }; }));
    return { images: images, chocs: chocs, duree: t };
  }
  // (on essaie quelques lancers, et l'on garde un de ceux qui finissent bien en vue : vers le milieu, les dés séparés)
  function choisir(W, Ht, r, rnd) {
    var best = null, bs = 1e9;
    for (var i = 0; i < 7; i++) {
      var sm = simuler(W, Ht, r, rnd), f = sm.images[sm.images.length - 1];
      var sc = f.reduce(function (a, p) { return a + Math.abs(p.X - W / 2) / W + Math.abs(p.Y - Ht * 0.52) / Ht; }, 0);
      var sep = Math.hypot(f[0].X - f[1].X, f[0].Y - f[1].Y); if (sep < r * 2.4) sc += 0.6; if (sep > W * 0.6) sc += 0.3;
      sc += rnd() * 0.25; // (sans toujours finir au même endroit)
      if (sc < bs) { bs = sc; best = sm; }
    }
    return best;
  }
  var anim = null;
  function lancer(canvas, dizaines, unites, opts, fini) {
    opts = opts || {};
    if (anim) { cancelAnimationFrame(anim.raf); anim = null; }
    var dpr = Math.min(2, G.devicePixelRatio || 1), W = canvas.clientWidth || 300, Ht = canvas.clientHeight || 180;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(Ht * dpr);
    var ctx = canvas.getContext('2d'), S = Math.min(W, Ht * 1.5) * 0.13, rnd = Math.random;
    var sim = choisir(W, Ht, S, rnd), fin = sim.images[sim.images.length - 1];
    var des = [true, false].map(function (dz, i) {
      var val = dz ? dizaines : unites;
      // la rotation « dans la main » : celle qui fait finir le dé sur la bonne face, le chiffre presque droit
      var off = qmul(qconj(fin[i].q), qFinal(val, (rnd() - 0.5) * 0.8));
      return { dizaines: dz, dpr: dpr, off: off, coul: dz ? [233, 223, 200] : [168, 22, 30], encre: dz ? '#1b140f' : '#f3e9d6', x: 0, y: 0, q: [1, 0, 0, 0] };
    });
    var secousse = 0; // (un choc fort fait trembler la table, un instant)
    function image(k) {
      var im = sim.images[Math.min(sim.images.length - 1, k)];
      var sx = secousse ? (rnd() - 0.5) * secousse : 0, sy = secousse ? (rnd() - 0.5) * secousse : 0; secousse *= 0.72; if (secousse < 0.2) secousse = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#070505'; ctx.fillRect(0, 0, W, Ht);
      ctx.setTransform(dpr, 0, 0, dpr, sx * dpr, sy * dpr);
      dessinerTable(ctx, W, Ht);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      des.forEach(function (d, i) { var p = im[i]; d.x = p.X + sx; d.y = p.Y - p.Z * 0.45 + sy; d.sol = p.Y + sy; d.h = p.Z; d.q = qmul(p.q, d.off); if (p.b) d.q = qmul(qaxe(p.axe, p.b), d.q); });
      des.forEach(function (d) { // l'ombre : plus petite et plus pâle quand le dé est en l'air
        var k2 = 1 - Math.min(1, d.h / (Ht * 0.5)) * 0.65;
        ctx.fillStyle = 'rgba(0,0,0,' + (0.55 * k2) + ')';
        ctx.beginPath(); ctx.ellipse(d.x + S * 0.12, d.sol + S * 0.86, S * 1.05 * k2, S * 0.34 * k2, 0, 0, Math.PI * 2); ctx.fill();
      });
      des.slice().sort(function (a, b) { return a.h - b.h || a.y - b.y; }).forEach(function (d) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dessinerDe(ctx, d, S * (1 + d.h / (Ht * 1.4))); });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    var a = anim = { raf: 0, fin: false }, t0 = null, nChoc = 0, last = sim.images.length - 1;
    function boucle(ts) {
      if (a !== anim) return;
      if (t0 === null) t0 = ts;
      var t = (ts - t0) / 1000, k = Math.floor(t * 60);
      while (nChoc < sim.chocs.length && sim.chocs[nChoc].t <= t) {
        var fc = sim.chocs[nChoc].f;
        if (!a.fin) { if (opts.choc) opts.choc(fc); if (fc > 0.45) { secousse = Math.max(secousse, fc * 3.2); try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} } }
        nChoc++;
      }
      if (a.fin) k = last;
      image(k);
      if (k < last) { a.raf = requestAnimationFrame(boucle); return; }
      anim = null; if (fini) fini();
    }
    a.passer = function () { a.fin = true; };
    if (!opts.reduit) a.raf = requestAnimationFrame(boucle); else { image(last); anim = null; if (fini) setTimeout(fini, 0); }
  }
  function passer() { if (anim && anim.passer) anim.passer(); }
  G.Des3D = { lancer: lancer, passer: passer, _faces: F, _qFinal: qFinal, _qrot: qrot, _simuler: simuler, _choisir: choisir, _qmul: qmul, _qconj: qconj };
})(typeof window !== 'undefined' ? window : globalThis);
