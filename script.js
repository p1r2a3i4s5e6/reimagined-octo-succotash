/* =========================================================
   Praise Akpadiaha — 3D Portfolio Interactive Script
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initNavbar();
  initRevealObserver();
  initTiltCards();
  initProjectFilters();
  initProjectModal();
  initTechCube();
  initContactForm();
  init3DBackground();
});

function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('menu-toggle');
  const links = document.getElementById('nav-links');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function initRevealObserver() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* 3D Perspective Mouse Tilt for Cards & Portrait */
function initTiltCards() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    const maxTilt = Number(card.dataset.tiltMax) || 10;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - y) * (maxTilt * 2);

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* Project Category Filtering */
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

/* Project Inspection Modal */
function initProjectModal() {
  const projectsData = [
    {
      category: 'E-COMMERCE STOREFRONT',
      title: 'Noir Atelier — Luxury Fashion Store',
      desc: 'Built with semantic HTML5, responsive CSS Grid product galleries, and vanilla JavaScript state management for a zero-lag shopping flow.',
      features: [
        '3D perspective product cards with hover depth',
        'Slide-over JavaScript shopping cart with live subtotal calculation',
        'Instant category & size filtering without page reloads'
      ],
      tags: ['HTML5', 'CSS Grid', 'JavaScript ES6+']
    },
    {
      category: 'CREATIVE AGENCY LANDING PAGE',
      title: 'Vanguard Studio — Creative Agency',
      desc: 'An editorial agency experience focused on bold typography, 3D depth layers, and smooth scroll-triggered animations.',
      features: [
        'IntersectionObserver-powered entrance choreography',
        'Responsive fluid typography using CSS clamp()',
        'Accessible keyboard navigation and lightweight bundle'
      ],
      tags: ['HTML5', 'CSS 3D Transforms', 'JS Scroll']
    },
    {
      category: 'INTERACTIVE WEB APP',
      title: 'PulseMetrics — SaaS Analytics Dashboard',
      desc: 'A clean, data-rich dashboard interface built to present metrics clearly across desktop and mobile viewports.',
      features: [
        'Dynamic JavaScript chart & metric switching',
        'CSS custom properties for instant theme customization',
        'Collapsible mobile-friendly navigation drawer'
      ],
      tags: ['HTML5', 'CSS Variables', 'JavaScript']
    },
    {
      category: 'HOSPITALITY WEBSITE',
      title: 'Saffron & Ember — Fine Dining',
      desc: 'A warm, atmospheric restaurant site combining editorial photography with an interactive menu and reservation experience.',
      features: [
        'Tabbed JavaScript menu filter (Starters, Mains, Drinks)',
        'Form validation for table reservation requests',
        'Smooth CSS parallax and glassmorphic overlays'
      ],
      tags: ['HTML5', 'CSS Flexbox', 'JS Forms']
    },
    {
      category: 'REAL ESTATE WEB APP',
      title: 'Apex Estates — Property Explorer',
      desc: 'Property discovery interface allowing visitors to filter homes by price, location, and type in real time.',
      features: [
        'Multi-criteria JavaScript filtering & sorting',
        'LocalStorage-backed saved favorites list',
        'Responsive grid cards optimized for mobile browsing'
      ],
      tags: ['HTML5', 'CSS Grid', 'LocalStorage JS']
    },
    {
      category: 'PRODUCT LAUNCH WEBSITE',
      title: 'Aura Sound — Audio Hardware Showcase',
      desc: 'A high-converting product showcase with interactive color switching, 3D tilt hardware cards, and smooth storytelling.',
      features: [
        'Interactive finish/color switcher powered by JavaScript',
        'Glassmorphic spec cards with 3D hover tilt',
        'Fast loading with zero heavy framework overhead'
      ],
      tags: ['HTML5', 'Glassmorphism', 'JavaScript']
    }
  ];

  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const modalCta = document.getElementById('modal-cta');
  const categoryEl = document.getElementById('modal-category');
  const titleEl = document.getElementById('modal-title');
  const descEl = document.getElementById('modal-desc');
  const featuresEl = document.getElementById('modal-features');
  const tagsEl = document.getElementById('modal-tags');

  if (!modal) return;

  const openModal = (index) => {
    const data = projectsData[index];
    if (!data) return;
    categoryEl.textContent = data.category;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    featuresEl.innerHTML = data.features.map((f) => `<li>${f}</li>`).join('');
    tagsEl.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openModal(Number(card.dataset.project)));
  });

  closeBtn.addEventListener('click', closeModal);
  modalCta.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* Interactive 3D Tech Cube */
function initTechCube() {
  const cube = document.getElementById('tech-cube');
  const wrapper = document.getElementById('cube-wrapper');
  const buttons = document.querySelectorAll('.cube-btn');
  const detailTitle = document.getElementById('skill-detail-title');
  const detailText = document.getElementById('skill-detail-text');

  if (!cube || !wrapper) return;

  const faces = {
    front: {
      rotX: -12,
      rotY: 16,
      title: 'HTML5 — Semantic Architecture',
      text: 'Accessible landmarks, SEO-friendly metadata, clean document structure, and modern media elements that give every website a rock-solid foundation.'
    },
    right: {
      rotX: -10,
      rotY: -90,
      title: 'CSS3 — Grid, Flexbox & 3D Motion',
      text: 'Modern layouts, custom properties, glassmorphism, 3D perspective transforms, and buttery-smooth keyframe animations.'
    },
    back: {
      rotX: -10,
      rotY: -180,
      title: 'JavaScript — Interactive Logic',
      text: 'Clean ES6+ DOM manipulation, dynamic filtering, form validation, API fetching, and interactive UI components.'
    },
    left: {
      rotX: -10,
      rotY: 90,
      title: '3D & Interactive UI',
      text: 'Three.js WebGL scenes, mouse-tracked 3D tilt cards, and depth-layered interfaces that keep visitors engaged.'
    },
    top: {
      rotX: -90,
      rotY: 0,
      title: 'Responsive Mobile-First Design',
      text: 'Fluid layouts that adapt seamlessly across smartphones, tablets, laptops, and widescreen monitors.'
    },
    bottom: {
      rotX: 90,
      rotY: 0,
      title: 'Speed & Clean Code',
      text: 'Lightweight assets, optimized animations, and maintainable code built for fast loading and high Core Web Vitals.'
    }
  };

  let rotX = -12;
  let rotY = 16;
  let dragging = false;
  let startX = 0;
  let startY = 0;

  const applyRotation = () => {
    cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.face;
      const info = faces[key];
      if (!info) return;

      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      rotX = info.rotX;
      rotY = info.rotY;
      cube.style.transition = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)';
      applyRotation();

      detailTitle.textContent = info.title;
      detailText.textContent = info.text;
    });
  });

  wrapper.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    cube.style.transition = 'none';
    wrapper.setPointerCapture(e.pointerId);
  });

  wrapper.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = e.clientX;
    startY = e.clientY;
    rotY += dx * 0.65;
    rotX -= dy * 0.65;
    applyRotation();
  });

  const stopDrag = () => {
    dragging = false;
  };
  wrapper.addEventListener('pointerup', stopDrag);
  wrapper.addEventListener('pointercancel', stopDrag);
}

/* Contact Form -> WhatsApp & Clipboard */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const copyBtn = document.getElementById('copy-brief-btn');
  const feedback = document.getElementById('form-feedback');

  if (!form) return;

  const buildBrief = () => {
    const name = document.getElementById('client-name').value.trim();
    const type = document.getElementById('project-type').value;
    const details = document.getElementById('project-details').value.trim();
    return { name, type, details };
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, type, details } = buildBrief();
    if (!name || !details) {
      feedback.textContent = 'Please enter your name and project details.';
      return;
    }

    const text = `Hi Praise Akpadiaha! My name is ${name}. I'd like to build a ${type}. Details: ${details}`;
    const url = `https://wa.me/2340000000000?text=${encodeURIComponent(text)}`;
    feedback.textContent = 'Opening WhatsApp with your project brief...';
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const { name, type, details } = buildBrief();
      if (!name || !details) {
        feedback.textContent = 'Fill in your name and project details first.';
        return;
      }
      const text = `Project Brief for Praise Akpadiaha\nName: ${name}\nWebsite Type: ${type}\nDetails: ${details}`;
      try {
        await navigator.clipboard.writeText(text);
        feedback.textContent = 'Project brief copied to clipboard!';
      } catch {
        feedback.textContent = 'Ready to copy manually from the form.';
      }
    });
  }
}

/* 3D WebGL Background Scene (Three.js) */
function init3DBackground() {
  const canvas = document.getElementById('bg-3d');
  if (!canvas || typeof THREE === 'undefined') return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.z = 7;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Subtle Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
  scene.add(ambientLight);

  const goldLight = new THREE.PointLight(0xd4af37, 2.2, 24);
  goldLight.position.set(4, 3, 5);
  scene.add(goldLight);

  const blueLight = new THREE.PointLight(0x60a5fa, 1.4, 24);
  blueLight.position.set(-5, -3, 3);
  scene.add(blueLight);

  // Floating 3D Geometric Group
  const group = new THREE.Group();
  scene.add(group);

  const icoGeo = new THREE.IcosahedronGeometry(1.85, 1);
  const icoMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    wireframe: true,
    transparent: true,
    opacity: 0.22
  });
  const icosahedron = new THREE.Mesh(icoGeo, icoMat);
  icosahedron.position.set(2.4, 0.2, -1);
  group.add(icosahedron);

  const torusGeo = new THREE.TorusKnotGeometry(0.95, 0.24, 120, 16);
  const torusMat = new THREE.MeshStandardMaterial({
    color: 0xf0d77b,
    metalness: 0.7,
    roughness: 0.28,
    wireframe: true,
    transparent: true,
    opacity: 0.16
  });
  const torusKnot = new THREE.Mesh(torusGeo, torusMat);
  torusKnot.position.set(-2.9, -1.4, -2.2);
  group.add(torusKnot);

  // 3D Starfield Particles
  const particleCount = 420;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 22;
    positions[i + 1] = (Math.random() - 0.5) * 18;
    positions[i + 2] = (Math.random() - 0.5) * 14 - 2;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xf0d77b,
    size: 0.035,
    transparent: true,
    opacity: 0.55
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.7;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.7;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  const animate = () => {
    const t = clock.getElapsedTime();
    const scrollProgress = window.scrollY * 0.0012;

    if (!prefersReduced) {
      icosahedron.rotation.x = t * 0.14 + scrollProgress;
      icosahedron.rotation.y = t * 0.22;

      torusKnot.rotation.x = -t * 0.16;
      torusKnot.rotation.y = t * 0.18 + scrollProgress;

      particles.rotation.y = t * 0.03;

      camera.position.x += (mouseX - camera.position.x) * 0.04;
      camera.position.y += (-mouseY - scrollProgress * 1.1 - camera.position.y) * 0.04;
      camera.lookAt(0, -scrollProgress * 0.8, 0);
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };

  animate();
}
