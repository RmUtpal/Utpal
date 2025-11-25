//* main.js
   GSAP Animation Pack for Utpal Mandal Portfolio
   Features:
   - Hero entrance animations
   - Floating shapes
   - Particles background
   - Scroll-triggered section reveal
   - CTA and card animations
*/

document.addEventListener("DOMContentLoaded", () => {

  // -------------------------------
  // 0. Register GSAP Plugin
  // -------------------------------
  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    console.error("GSAP or ScrollTrigger not loaded!");
  }

  // -------------------------------
  // 1. Sticky header on scroll
  // -------------------------------
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  });

  // -------------------------------
  // 2. Hero entrance animation
  // -------------------------------
  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTimeline.from(".hero-card", { y: 30, opacity: 0, duration: 1 });
  heroTimeline.from(
    ".hero-card .lead, .hero-card .badges",
    { y: 10, opacity: 0, duration: 0.7, stagger: 0.15 },
    "-=0.6"
  );
  heroTimeline.from(
    ".headshot img",
    { scale: 0.9, opacity: 0, duration: 1, ease: "elastic.out(1, 0.6)" },
    "-=0.8"
  );

  // CTA pulse animation
  const cta = document.querySelector(".btn");
  if (cta) {
    gsap.to(cta, {
      scale: 1.05,
      boxShadow: "0 12px 40px rgba(78,93,255,0.15)",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  // -------------------------------
  // 3. Scroll-trigger reveal for sections
  // -------------------------------
  gsap.utils.toArray(".reveal").forEach((el, index) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 1,
      delay: index * 0.1,
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  });

  // Cards inside grid stagger
  document.querySelectorAll(".grid").forEach((grid) => {
    const cards = grid.querySelectorAll(".card");
    if (cards.length > 0) {
      gsap.from(cards, {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 85%",
        },
      });
    }
  });

  // -------------------------------
  // 4. Floating shapes animation
  // -------------------------------
  gsap.utils.toArray(".float-shape").forEach((shape) => {
    gsap.to(shape, {
      y: () => Math.random() * 60 - 30,
      x: () => Math.random() * 60 - 30,
      rotation: () => Math.random() * 20 - 10,
      duration: 6 + Math.random() * 6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  // -------------------------------
  // 5. Particles background animation
  // -------------------------------
  const canvas = document.getElementById("particles-canvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const particles = [];
    const particleCount = Math.floor((w * h) / 60000);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 3 + 0.8,
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;
        if (p.y > h) p.y = 0;
        if (p.y < 0) p.y = h;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fill();
      });

      // Connect close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = "rgba(255,255,255," + (0.02 * (1 - dist / 120)) + ")";
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    }

    drawParticles();

    window.addEventListener(
      "resize",
      () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      },
      { passive: true }
    );
  }

  // -------------------------------
  // 6. Smooth Scroll for anchor links
  // -------------------------------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        gsap.to(window, {
          scrollTo: target.offsetTop - 60,
          duration: 1,
          ease: "power3.out",
        });
      }
    });
  });
});
