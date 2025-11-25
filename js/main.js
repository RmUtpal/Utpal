/* main.js
   GSAP animation pack
   - Particles (canvas)
   - Floating shapes (gsap tween)
   - Scroll-triggered animations using ScrollTrigger
   - Hero/CTA animations
*/

/* ========== Helper: wait for DOM ========== */
function domReady(fn){ if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

domReady(() => {

  /* -------------------------
     0. Register GSAP plugin
     ------------------------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    console.warn('GSAP or ScrollTrigger not loaded — check CDN includes.');
  }

  /* -------------------------
     1. Sticky header toggle
     ------------------------- */
  (function headerSticky(){
    const header = document.querySelector('header');
    if(!header) return;
    window.addEventListener('scroll', () => {
      if(window.scrollY > 30) header.classList.add('sticky');
      else header.classList.remove('sticky');
    }, { passive:true });
  })();

  /* -------------------------
     2. Hero entrance timeline
     ------------------------- */
  (function heroEntrance(){
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero-card", { y: 20, opacity: 0, duration: 0.9 });
    tl.from(".hero-card .lead, .hero-card .badges", { y: 8, opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.45");
    tl.from(".headshot img", { scale: 0.94, opacity:0, duration: 1.1, ease: "elastic.out(1,0.6)" }, "-=0.6");

    // CTA subtle pulse loop
    const cta = document.querySelector('.btn');
    if(cta) {
      gsap.to(cta, { boxShadow: "0 12px 40px rgba(78,93,255,0.12)", repeat: -1, yoyo: true, duration: 2.8, ease: "sine.inOut" });
    }
  })();

  /* -------------------------
     3. Floating shapes animation
     ------------------------- */
  (function floatShapes(){
    const shapes = gsap.utils.toArray('.float-shape');
    shapes.forEach((el, i) => {
      // randomize movement values
      const dist = 30 + Math.random()*80;
      const dur = 6 + Math.random()*8;
      gsap.to(el, {
        x: () => (Math.random() > 0.5 ? '+' : '-') + (10 + Math.random()*40),
        y: () => ((Math.random() * dist) - dist/2),
        rotation: () => (Math.random()*20 - 10),
        duration: dur,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: Math.random()*2
      });
      // Slight fade/opacity wobble
      gsap.to(el, { opacity: 0.12 + Math.random()*0.08, duration: 2 + Math.random()*3, repeat: -1, yoyo: true, ease: "sine.inOut" });
    });
  })();

  /* -------------------------
     4. Scroll-trigger reveal for .reveal elements
     Use ScrollTrigger for more control
     ------------------------- */
  (function scrollReveal(){
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el, idx) => {
      gsap.fromTo(el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
            // you can add markers: true for dev
          },
          delay: idx * 0.04
        });
    });

    // Optional: stagger reveal child cards in grid sections
    document.querySelectorAll('.grid').forEach((grid) => {
      const items = grid.querySelectorAll('.card');
      if(items.length > 1){
        gsap.from(items, {
          y: 18, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: grid, start: "top 85%", once: true }
        });
      }
    });
  })();

  /* -------------------------
     5. Floating particle canvas - lightweight
     ------------------------- */
  (function particles(){
    const canvas = document.getElementById('particles-canvas');
    if(!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let w = canvas.width = innerWidth;
    let h = canvas.height = innerHeight;
    const DPR = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.floor(w * DPR);
    canvas.height = Math.floor(h * DPR);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(DPR, DPR);

    const config = {
      particleCount: Math.round((w*h) / 60000), // ~1 per 60k px
      maxSize: 3.6,
      speed: 0.25,
      color: 'rgba(255,255,255,0.06)',
      connectDistance: 120
    };

    // create particles
    let particles = [];
    function makeParticles(){
      particles = [];
      for (let i=0;i<config.particleCount;i++){
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random()-0.5) * config.speed,
          vy: (Math.random()-0.5) * config.speed,
          r: 0.6 + Math.random() * config.maxSize
        });
      }
    }
    makeParticles();

    function resize(){
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.scale(DPR, DPR);
      makeParticles();
    }
    window.addEventListener('resize', resize, { passive:true });

    function step(){
      ctx.clearRect(0,0,w,h);
      // draw particles
      for (let i=0;i<particles.length;i++){
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        // wrap
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        // draw
        ctx.beginPath();
        ctx.fillStyle = config.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fill();
      }

      // optionally connect close particles (very subtle)
      for (let i=0;i<particles.length;i++){
        for (let j=i+1;j<particles.length;j++){
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx*dx + dy*dy);
          if (d < config.connectDistance){
            ctx.strokeStyle = 'rgba(255,255,255,' + (0.02 * (1 - d / config.connectDistance)) + ')';
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(step);
    }
    step();
  })();

  /* -------------------------
     6. Small perf tweaks & reflows
     ------------------------- */
  // Debounced resize to recalc reveal offsets if desired
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
  }, { passive:true });

});
