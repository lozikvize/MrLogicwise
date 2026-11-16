/**
 * MrLogicwise - Websites, Funnels & App Development
 * Interactive Script:
 * 1. Three.js Front-View Interactive 3D Geometry Core
 * 2. Mobile Touch-Optimized Scroll Experience
 * 3. Bidirectional Interactive Funnel Flow Visualizer
 * 4. Responsive Mobile Navigation
 * 5. Interactive WhatsApp Simulator Hub
 * 6. Smooth 3D Card Tilt Physics (Desktop only)
 */

document.addEventListener("DOMContentLoaded", () => {
  // Update footer year dynamically
  const yearElem = document.getElementById("yearVal");
  if (yearElem) yearElem.textContent = new Date().getFullYear();

  initNavigation();
  initCustomCursor();
  initThreeJsFrontView();
  initTiltCards();
  initFunnelMatrix();
  initWhatsAppSimulator();
});

/* ==========================================================================
   1. THREE.JS FRONT-VIEW 3D CORE (Optimized for Mobile & Desktop)
   ========================================================================== */
function initThreeJsFrontView() {
  const container = document.getElementById("hero3dContainer");
  const canvas = document.getElementById("threeCanvas");
  if (!container || !canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();

  // Clean Front-Facing Perspective Camera
  const camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 0, 5.8);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Balanced Frontal Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  // Front Pink Light (Left Accent)
  const pinkLight = new THREE.PointLight(0xff1e8d, 2.6, 20);
  pinkLight.position.set(-3.5, 2.5, 4);
  scene.add(pinkLight);

  // Front Blue Light (Right Accent)
  const blueLight = new THREE.PointLight(0x00d2ff, 2.6, 20);
  blueLight.position.set(3.5, -2.5, 4);
  scene.add(blueLight);

  // Center Fill Light
  const centerLight = new THREE.PointLight(0xb829f2, 1.8, 14);
  centerLight.position.set(0, 0, 3.5);
  scene.add(centerLight);

  // Main Group - Kept Oriented Straight to Front View
  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // 1. Central 3D Faceted Crystal Core (Faces straight forward)
  const coreGeo = new THREE.IcosahedronGeometry(1.5, 0);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x121533,
    emissive: 0x1e0d33,
    roughness: 0.15,
    metalness: 0.85,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  mainGroup.add(coreMesh);

  // Glowing Pink Wireframe Cage
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xff1e8d,
    wireframe: true,
    transparent: true,
    opacity: 0.7
  });
  const wireMesh = new THREE.Mesh(coreGeo, wireMat);
  wireMesh.scale.set(1.025, 1.025, 1.025);
  mainGroup.add(wireMesh);

  // 2. Dual Frontal Orbital Rings (Aligned to showcase the Logo's Pink & Blue gradient)
  // Ring 1: Cyan Blue Ring
  const ringGeo1 = new THREE.TorusGeometry(2.1, 0.035, 16, 90);
  const ringMat1 = new THREE.MeshStandardMaterial({
    color: 0x00d2ff,
    emissive: 0x00d2ff,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.8
  });
  const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
  ringMesh1.rotation.set(0.3, 0.2, 0);
  mainGroup.add(ringMesh1);

  // Ring 2: Neon Pink Ring
  const ringGeo2 = new THREE.TorusGeometry(2.35, 0.035, 16, 90);
  const ringMat2 = new THREE.MeshStandardMaterial({
    color: 0xff1e8d,
    emissive: 0xff1e8d,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.8
  });
  const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
  ringMesh2.rotation.set(-0.35, -0.25, 0);
  mainGroup.add(ringMesh2);

  // 3. Orbiting Geometric Diamond Satellites
  const satellitesGroup = new THREE.Group();
  const satGeo = new THREE.OctahedronGeometry(0.12, 0);
  const satCount = 10;

  for (let i = 0; i < satCount; i++) {
    const isPink = i % 2 === 0;
    const satMat = new THREE.MeshStandardMaterial({
      color: isPink ? 0xff1e8d : 0x00d2ff,
      emissive: isPink ? 0xff1e8d : 0x00d2ff,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.8
    });
    const sat = new THREE.Mesh(satGeo, satMat);
    const angle = (i / satCount) * Math.PI * 2;
    const radius = 2.45;
    sat.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, Math.sin(angle) * 0.4);
    satellitesGroup.add(sat);
  }
  mainGroup.add(satellitesGroup);

  // 4. Subtle Starfield Particles
  const particleCount = 280;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorPink = new THREE.Color(0xff1e8d);
  const colorBlue = new THREE.Color(0x00d2ff);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 12;
    positions[i3 + 1] = (Math.random() - 0.5) * 10;
    positions[i3 + 2] = (Math.random() - 0.5) * 6;

    const pColor = Math.random() > 0.5 ? colorPink : colorBlue;
    colors[i3] = pColor.r;
    colors[i3 + 1] = pColor.g;
    colors[i3 + 2] = pColor.b;
  }

  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.05,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // Smooth Frontal Mouse Parallax
  let targetRotY = 0;
  let targetRotX = 0;

  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    targetRotY = x * 0.25;
    targetRotX = -y * 0.18;

    pinkLight.position.x = -3.5 + x * 1.5;
    blueLight.position.x = 3.5 + x * 1.5;
  }, { passive: true });

  // Render Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    mainGroup.rotation.y += (targetRotY - mainGroup.rotation.y) * 0.06;
    mainGroup.rotation.x += (targetRotX - mainGroup.rotation.x) * 0.06;

    ringMesh1.rotation.z = elapsed * 0.25;
    ringMesh2.rotation.z = -elapsed * 0.2;

    satellitesGroup.rotation.z = elapsed * 0.15;

    const pulse = 1 + Math.sin(elapsed * 1.8) * 0.03;
    coreMesh.scale.set(pulse, pulse, pulse);
    wireMesh.scale.set(pulse * 1.025, pulse * 1.025, pulse * 1.025);

    renderer.render(scene, camera);
  }

  animate();

  // Responsive Resize Handler
  window.addEventListener("resize", () => {
    if (!container || !renderer || !camera) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}

/* ==========================================================================
   2. 3D CARD TILT PHYSICS (Desktop Only, disabled on mobile touch)
   ========================================================================== */
function initTiltCards() {
  if (window.matchMedia("(hover: none)").matches) return;

  const cards = document.querySelectorAll(".tilt-elem");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      card.style.transition = "transform 0.4s ease";
    });

    card.addEventListener("mouseenter", () => {
      card.style.transition = "none";
    });
  });
}

/* ==========================================================================
   3. BIDIRECTIONAL INTERACTIVE FUNNEL FLOW VISUALIZER
   ========================================================================== */
function initFunnelMatrix() {
  const stepCards = document.querySelectorAll(".funnel-step-card");
  const layers = document.querySelectorAll(".funnel-layer");

  function selectStep(stepNum) {
    stepCards.forEach((c) => {
      const cardStep = parseInt(c.getAttribute("data-step"), 10);
      c.classList.toggle("active", cardStep === stepNum);
    });

    layers.forEach((l) => {
      const layerStep = parseInt(l.getAttribute("data-step"), 10);
      l.classList.toggle("active-layer", layerStep === stepNum);
    });
  }

  // Tapping step cards updates visualizer
  stepCards.forEach((card) => {
    card.addEventListener("click", () => {
      const stepNum = parseInt(card.getAttribute("data-step"), 10);
      selectStep(stepNum);
    });
  });

  // Tapping visualizer layers updates cards
  layers.forEach((layer) => {
    layer.addEventListener("click", () => {
      const stepNum = parseInt(layer.getAttribute("data-step"), 10);
      selectStep(stepNum);
    });
  });
}

/* ==========================================================================
   4. INTERACTIVE WHATSAPP SIMULATOR
   ========================================================================== */
function initWhatsAppSimulator() {
  const form = document.getElementById("simChatForm");
  const input = document.getElementById("simChatInput");
  const outMsg = document.getElementById("simOutMsg");
  const chatWindow = document.getElementById("chatWindow");
  const NUM = "917599469752";

  if (!form || !input) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    if (outMsg) {
      outMsg.innerHTML = `<span>${escapeHTML(text)}</span><time class="chat-time">Just now</time>`;
      outMsg.style.display = "block";
    }

    input.value = "";
    if (chatWindow) chatWindow.scrollTop = chatWindow.scrollHeight;

    setTimeout(() => {
      const url = `https://wa.me/${NUM}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }, 600);
  });

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
}

/* ==========================================================================
   5. NAVIGATION & MOBILE DRAWER
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("navHeader");
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileNav = document.getElementById("mobileNav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileToggle.classList.toggle("active", isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        mobileToggle.classList.remove("active");
      });
    });
  }
}

/* ==========================================================================
   6. CUSTOM GLOW CURSOR (Desktop Only)
   ========================================================================== */
function initCustomCursor() {
  if (window.matchMedia("(hover: none)").matches) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  }, { passive: true });

  function renderCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  const hoverables = document.querySelectorAll("a, button, input, .funnel-step-card, .funnel-layer, .service-card, .plan-card, .review-card");
  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("active"));
    el.addEventListener("mouseleave", () => ring.classList.remove("active"));
  });
}
