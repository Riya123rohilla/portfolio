const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

(() => {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  const particles = [];
  const COUNT = Math.round((w * h) / 60000) + 40; // scale with screen

  function rand(min, max){ return Math.random() * (max - min) + min }

  function create(){
    for(let i=0;i<COUNT;i++){
      particles.push({
        x: rand(0, w),
        y: rand(0, h),
        r: rand(0.6, 2.6),
        vx: rand(-0.2, 0.6),
        vy: rand(-0.1, 0.2),
        hue: rand(180, 320),
        alpha: rand(0.06, 0.25)
      });
    }
  }

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function step(){
    ctx.clearRect(0,0,w,h);
    // subtle gradient overlay
    const g = ctx.createLinearGradient(0,0,w,h);
    g.addColorStop(0, 'rgba(3,8,20,0.6)');
    g.addColorStop(1, 'rgba(7,17,41,0.2)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,w,h);

    for(const p of particles){
      p.x += p.vx;
      p.y += p.vy;
      // wrap
      if(p.x > w + 20) p.x = -20;
      if(p.x < -20) p.x = w + 20;
      if(p.y > h + 20) p.y = -20;
      if(p.y < -20) p.y = h + 20;

      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 85%, 60%, ${p.alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    }

    // occasional connecting lines based on distance
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = Math.hypot(dx,dy);
        if(d < 110){
          ctx.strokeStyle = `rgba(120,140,180,${(1 - d/110)*0.06})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y);
          ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(step);
  }

  window.addEventListener('resize', () => {
    resize();
  });

  create();
  step();
})();

// ---------------------------
// Scroll reveal (IntersectionObserver) + Page transition effect
// ---------------------------
(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        // Add scale animation on section enter
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'scale(1)';
      } else {
        // Subtle scale down when leaving
        entry.target.style.opacity = '0.3';
        entry.target.style.transform = 'scale(0.95)';
      }
    });
  }, {threshold:0.3});

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
    // Initial state
    el.style.transition = 'opacity 600ms ease, transform 600ms ease';
  });
})();

// ---------------------------
// Enhanced Tilt effect with smooth interpolation
// ---------------------------
(() => {
  const tiltEls = document.querySelectorAll('[data-tilt]');
  tiltEls.forEach(el => {
    let currentRotateX = 0;
    let currentRotateY = 0;
    let targetRotateX = 0;
    let targetRotateY = 0;
    let rafId = null;

    function animate(){
      currentRotateX += (targetRotateX - currentRotateX) * 0.12;
      currentRotateY += (targetRotateY - currentRotateY) * 0.12;
      
      const translateZ = 12;
      el.style.transform = `perspective(1000px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) translateZ(${translateZ}px)`;
      
      if(Math.abs(targetRotateX - currentRotateX) > 0.01 || Math.abs(targetRotateY - currentRotateY) > 0.01){
        rafId = requestAnimationFrame(animate);
      }
    }

    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotateY = (px - 0.5) * 18;
      const rotateX = -(py - 0.5) * 14;
      targetRotateY = rotateY;
      targetRotateX = rotateX;
      
      if(!rafId){
        rafId = requestAnimationFrame(animate);
      }
    });
    el.addEventListener('mouseleave', () => {
      targetRotateX = 0;
      targetRotateY = 0;
      if(!rafId){
        rafId = requestAnimationFrame(animate);
      }
      setTimeout(() => {
        if(rafId) cancelAnimationFrame(rafId);
        rafId = null;
        el.style.transform = '';
      }, 400);
    });
  });
})();

// ---------------------------
// Parallax scroll effect for sections
// ---------------------------
(() => {
  const sections = document.querySelectorAll('.section');
  let ticking = false;

  function updateParallax(){
    const scrolled = window.pageYOffset;
    sections.forEach((section, i) => {
      const rect = section.getBoundingClientRect();
      const offset = rect.top + scrolled;
      const yPos = (scrolled - offset) * 0.08;
      
      if(rect.top < window.innerHeight && rect.bottom > 0){
        section.style.transform = `translateY(${yPos}px)`;
      }
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if(!ticking){
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  });
})();

// ---------------------------
// Contact form handling (frontend only)
// - Save locally to localStorage
// - Display small success message
// ---------------------------
(() => {
  const form = document.getElementById('contactForm');
  const saveBtn = document.getElementById('saveLocal');
  const formMsg = document.getElementById('formMsg');

  function saveToLocal(data){
    const key = 'riya_contact_msgs';
    const cur = JSON.parse(localStorage.getItem(key) || '[]');
    cur.push({...data, ts: Date.now()});
    localStorage.setItem(key, JSON.stringify(cur));
  }

  if(saveBtn){
    saveBtn.addEventListener('click', () => {
      const fd = new FormData(form);
      const data = Object.fromEntries(fd.entries());
      saveToLocal(data);
      formMsg.textContent = 'Saved locally ✅';
      setTimeout(()=> formMsg.textContent = '', 2500);
    });
  }

  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const data = Object.fromEntries(fd.entries());
      // simulate sending: save to localStorage as message history
      saveToLocal(data);
      form.reset();
      formMsg.textContent = 'Message received — thank you! ✨';
      setTimeout(()=> formMsg.textContent = '', 4000);
    });
  }
})();

// ---------------------------
// Enhanced smooth scroll with page transition effect
// ---------------------------
(() => {
  const year = new Date().getFullYear();
  const yEl = document.getElementById('year');
  if(yEl) yEl.textContent = year;

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if(href.length > 1){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          
          // Add fade-out effect
          document.body.style.transition = 'opacity 300ms ease';
          document.body.style.opacity = '0.8';
          
          setTimeout(() => {
            target.scrollIntoView({behavior:'smooth', block:'start'});
            
            // Fade back in
            setTimeout(() => {
              document.body.style.opacity = '1';
            }, 200);
          }, 100);
        }
      }
    });
  });
})();
