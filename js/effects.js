/**
 * ============================================================================
 * HIỆU ỨNG NỀN CANVAS MƯỢT MÀ (TUYẾT RƠI, HOA MAI/ĐÀO RƠI & PHÁO HOA)
 * ============================================================================
 */

window.FestiveApp = window.FestiveApp || {};

(function () {
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let theme = 'christmas';
  let rafId = null;
  let lastTime = 0;
  let fireworkCooldown = 1.6;

  const snowflakes = [];
  const stars = [];
  const petals = [];
  const rockets = [];
  const sparks = [];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedParticles() {
    snowflakes.length = 0;
    stars.length = 0;
    petals.length = 0;

    const areaFactor = Math.max(0.65, Math.min(1.3, (width * height) / (1280 * 800)));
    const snowCount = Math.round(78 * areaFactor);
    const petalCount = Math.round(44 * areaFactor);
    const starCount = Math.round(42 * areaFactor);

    for (let i = 0; i < snowCount; i++) {
      snowflakes.push({
        x: rand(0, width),
        y: rand(0, height),
        r: rand(1.4, 4.4),
        vy: rand(22, 62),
        vx: rand(-10, 14),
        phase: rand(0, Math.PI * 2),
        alpha: rand(0.35, 0.92),
        crystal: Math.random() > 0.72
      });
    }

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: rand(0, width),
        y: rand(0, height * 0.58),
        r: rand(0.8, 2.2),
        phase: rand(0, Math.PI * 2),
        speed: rand(1.2, 3.0)
      });
    }

    for (let i = 0; i < petalCount; i++) {
      const isMai = Math.random() > 0.42;
      petals.push({
        x: rand(0, width),
        y: rand(0, height),
        size: rand(5.5, 10.5),
        vy: rand(28, 58),
        vx: rand(-16, 18),
        rot: rand(0, Math.PI * 2),
        vRot: rand(-1.6, 1.6),
        phase: rand(0, Math.PI * 2),
        isMai: isMai,
        isFullBlossom: Math.random() > 0.58,
        alpha: rand(0.62, 0.95)
      });
    }
  }

  function drawBlossomShape(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;

    const petalColor = p.isMai ? '#fde047' : '#f9a8d4';
    const centerColor = p.isMai ? '#ea580c' : '#facc15';

    if (p.isFullBlossom) {
      const r = p.size * 0.48;
      ctx.fillStyle = petalColor;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.ellipse(
          Math.cos(a) * r * 1.15,
          Math.sin(a) * r * 1.15,
          r * 0.72,
          r * 0.56,
          a,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.fillStyle = centerColor;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = petalColor;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.62, p.size * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function spawnFireworkAt(x, y) {
    const palette =
      theme === 'tet'
        ? ['#fde047', '#fb7185', '#f97316', '#34d399', '#fef08a', '#f472b6']
        : ['#fde047', '#ffffff', '#7dd3fc', '#fca5a5', '#86efac'];

    const mainColor = palette[Math.floor(Math.random() * palette.length)];
    const secondaryColor = palette[Math.floor(Math.random() * palette.length)];
    const count = theme === 'tet' ? 38 : 24;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + rand(-0.1, 0.1);
      const speed = rand(55, theme === 'tet' ? 175 : 120);
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: rand(0.75, 1.35),
        color: i % 2 === 0 ? mainColor : secondaryColor,
        size: rand(1.6, 3.2)
      });
    }
  }

  function launchRocket() {
    rockets.push({
      x: rand(width * 0.14, width * 0.86),
      y: height + 10,
      vx: rand(-24, 24),
      vy: rand(-480, -340),
      targetY: rand(height * 0.12, height * 0.42),
      color: Math.random() > 0.5 ? '#fde047' : '#fb7185'
    });
  }

  function updateAndDrawChristmas(dt, nowSec) {
    // Twinkling night stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const alpha = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(nowSec * s.speed + s.phase));
      ctx.fillStyle = 'rgba(254, 249, 195, ' + alpha.toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gentle snow
    for (let i = 0; i < snowflakes.length; i++) {
      const f = snowflakes[i];
      f.y += f.vy * dt;
      f.x += (f.vx + Math.sin(nowSec * 1.1 + f.phase) * 16) * dt;

      if (f.y > height + 12) {
        f.y = -10;
        f.x = rand(0, width);
      }
      if (f.x > width + 12) f.x = -10;
      if (f.x < -12) f.x = width + 10;

      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = '#ffffff';
      if (f.crystal) {
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.9)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(f.x - f.r, f.y);
        ctx.lineTo(f.x + f.r, f.y);
        ctx.moveTo(f.x, f.y - f.r);
        ctx.lineTo(f.x, f.y + f.r);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function updateAndDrawTet(dt, nowSec) {
    // Periodic gentle Tết fireworks
    fireworkCooldown -= dt;
    if (fireworkCooldown <= 0) {
      launchRocket();
      fireworkCooldown = rand(2.1, 4.2);
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += 120 * dt;

      ctx.save();
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (r.y <= r.targetY || r.vy >= -40) {
        spawnFireworkAt(r.x, r.y);
        rockets.splice(i, 1);
      }
    }

    // Floating hoa mai & hoa đào petals
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(nowSec * 1.4 + p.phase) * 24) * dt;
      p.rot += p.vRot * dt;

      if (p.y > height + 16) {
        p.y = -14;
        p.x = rand(0, width);
      }
      if (p.x > width + 16) p.x = -14;
      if (p.x < -16) p.x = width + 14;

      drawBlossomShape(p);
    }
  }

  function updateAndDrawSparks(dt) {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        sparks.splice(i, 1);
        continue;
      }
      sp.vx *= 0.985;
      sp.vy = sp.vy * 0.985 + 95 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;

      const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function frame(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;
    const nowSec = timestamp / 1000;

    ctx.clearRect(0, 0, width, height);

    if (theme === 'tet') {
      updateAndDrawTet(dt, nowSec);
    } else {
      updateAndDrawChristmas(dt, nowSec);
    }
    updateAndDrawSparks(dt);

    rafId = window.requestAnimationFrame(frame);
  }

  function init(canvasEl, initialTheme) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    theme = initialTheme === 'tet' ? 'tet' : 'christmas';
    resize();
    seedParticles();
    window.addEventListener('resize', function () {
      resize();
      seedParticles();
    });
    if (rafId) window.cancelAnimationFrame(rafId);
    lastTime = 0;
    rafId = window.requestAnimationFrame(frame);
  }

  function setTheme(nextTheme) {
    const normalized = nextTheme === 'tet' ? 'tet' : 'christmas';
    if (theme === normalized) return;
    theme = normalized;
    rockets.length = 0;
    sparks.length = 0;
    fireworkCooldown = 0.6;
    if (theme === 'tet' && width > 0) {
      spawnFireworkAt(width * 0.28, height * 0.24);
      spawnFireworkAt(width * 0.72, height * 0.22);
    }
  }

  function spawnSparkleBurst(x, y) {
    spawnFireworkAt(x, y);
  }

  window.FestiveApp.Effects = {
    init: init,
    setTheme: setTheme,
    spawnFireworkAt: spawnFireworkAt,
    spawnSparkleBurst: spawnSparkleBurst
  };
})();
