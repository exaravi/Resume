/* ============================================================
   Naeem Ahmed — Data Galaxy Portfolio
   Three.js Hero Scene: Particle Galaxy + 3D Bar Chart + Cubes
   Gracefully degrades if WebGL or Three.js CDN is unavailable.
   ============================================================ */

(function () {
  "use strict";

  const PALETTE = [
    0x34e5a4, // Excel mint
    0x22d3ee, // SQL cyan
    0xffc857, // Power BI amber
    0x7c5cff, // Python apps violet
    0x60a5fa, // Python analysis blue
    0xff6b8b, // Tableau coral
    0xe879f9  // ML magenta
  ];

  const state = {
    initialized: false,
    renderer: null,
    scene: null,
    camera: null,
    rootGroup: null,
    galaxyPoints: null,
    barGroup: null,
    bars: [],
    cubes: [],
    rings: [],
    rafId: null,
    paused: false,
    inView: true,
    tabVisible: true,
    theme: "dark",
    pointerX: 0,
    pointerY: 0,
    targetX: 0,
    targetY: 0,
    clockStart: performance.now(),
    observer: null,
    onResize: null,
    onMouseMove: null,
    onVisChange: null
  };

  function isMobileViewport() {
    return window.innerWidth <= 768;
  }

  function supportsWebGL() {
    try {
      const testCanvas = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
        (testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl"))
      );
    } catch (e) {
      return false;
    }
  }

  function renderFrame(elapsed) {
    if (!state.renderer || !state.scene || !state.camera) return;

    // Gentle parallax toward mouse
    state.pointerX += (state.targetX - state.pointerX) * 0.04;
    state.pointerY += (state.targetY - state.pointerY) * 0.04;

    if (state.rootGroup) {
      const baseOffsetX = window.innerWidth > 1120 ? 3.2 : 0;
      const baseOffsetY = window.innerWidth > 1120 ? -0.2 : -0.8;
      state.rootGroup.position.x = baseOffsetX + state.pointerX * 0.65;
      state.rootGroup.position.y = baseOffsetY - state.pointerY * 0.45;
      state.rootGroup.rotation.y = elapsed * 0.09 + state.pointerX * 0.28;
      state.rootGroup.rotation.x = 0.22 + state.pointerY * 0.14;
    }

    if (state.galaxyPoints) {
      state.galaxyPoints.rotation.y = -elapsed * 0.04;
      state.galaxyPoints.rotation.z = Math.sin(elapsed * 0.15) * 0.05;
    }

    // Animate 3D bar chart breathing subtly
    for (let i = 0; i < state.bars.length; i++) {
      const item = state.bars[i];
      const wave = 1 + Math.sin(elapsed * 1.4 + item.phase) * 0.16;
      item.mesh.scale.y = wave;
      item.mesh.position.y = (item.baseHeight * wave) / 2 - 0.85;
    }

    // Animate floating data cubes
    for (let i = 0; i < state.cubes.length; i++) {
      const c = state.cubes[i];
      c.mesh.rotation.x += c.rotSpeedX;
      c.mesh.rotation.y += c.rotSpeedY;
      c.mesh.position.y = c.baseY + Math.sin(elapsed * c.bobSpeed + c.phase) * c.bobAmp;
    }

    // Orbit rings
    for (let i = 0; i < state.rings.length; i++) {
      const r = state.rings[i];
      r.rotation.z = elapsed * (i % 2 === 0 ? 0.07 : -0.05);
    }

    state.renderer.render(state.scene, state.camera);
  }

  function animate() {
    if (state.paused || !state.inView || !state.tabVisible) {
      state.rafId = null;
      return;
    }
    const elapsed = (performance.now() - state.clockStart) / 1000;
    renderFrame(elapsed);
    state.rafId = requestAnimationFrame(animate);
  }

  function startLoop() {
    if (!state.initialized || state.rafId !== null) return;
    if (state.paused || !state.inView || !state.tabVisible) return;
    state.rafId = requestAnimationFrame(animate);
  }

  function stopLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function buildGalaxy(THREE) {
    const mobile = isMobileViewport();
    const count = mobile ? 520 : 1280;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const arms = 4;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 1.4 + Math.pow(Math.random(), 0.72) * (mobile ? 8.2 : 11.2);
      const armIndex = i % arms;
      const branchAngle = (armIndex / arms) * Math.PI * 2;
      const spinAngle = radius * 0.42;

      const spread = 0.25 + radius * 0.14;
      const rx = (Math.random() - 0.5) * spread * 2.1;
      const ry = (Math.random() - 0.5) * spread * 1.4;
      const rz = (Math.random() - 0.5) * spread * 2.1;

      positions[i3] = Math.cos(branchAngle + spinAngle) * radius + rx;
      positions[i3 + 1] = ry;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + rz;

      const c = new THREE.Color(PALETTE[i % PALETTE.length]);
      const mixWhite = 0.22 + Math.random() * 0.25;
      c.lerp(new THREE.Color(0xf5f7ff), mixWhite);
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: mobile ? 0.085 : 0.075,
      vertexColors: true,
      transparent: true,
      opacity: state.theme === "light" ? 0.55 : 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const points = new THREE.Points(geo, mat);
    points.rotation.x = 0.18;
    return points;
  }

  function buildBarChart(THREE) {
    const group = new THREE.Group();
    const heights = [1.5, 2.35, 1.95, 1.25, 2.65, 1.75, 2.15];
    const spacing = 0.62;
    const totalW = (heights.length - 1) * spacing;

    // Subtle platform grid under bars
    const grid = new THREE.GridHelper(5.2, 10, 0x22d3ee, 0x7c5cff);
    grid.position.y = -0.88;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.28;
    }
    group.add(grid);

    state.bars = [];

    heights.forEach((h, idx) => {
      const geo = new THREE.BoxGeometry(0.38, h, 0.38);
      const color = PALETTE[idx % PALETTE.length];
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.42,
        roughness: 0.25,
        metalness: 0.55,
        transparent: true,
        opacity: 0.88
      });

      const bar = new THREE.Mesh(geo, mat);
      bar.position.x = idx * spacing - totalW / 2;
      bar.position.y = h / 2 - 0.85;
      bar.position.z = (idx % 2 === 0 ? 0.2 : -0.2);

      // Crisp wireframe cap for high-tech look
      const edges = new THREE.EdgesGeometry(geo);
      const wire = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: 0xf5f7ff, transparent: true, opacity: 0.45 })
      );
      bar.add(wire);

      group.add(bar);
      state.bars.push({ mesh: bar, baseHeight: h, phase: idx * 0.68 });
    });

    return group;
  }

  function buildFloatingCubes(THREE) {
    const mobile = isMobileViewport();
    const count = mobile ? 7 : 13;
    const cubes = [];

    for (let i = 0; i < count; i++) {
      const size = 0.22 + Math.random() * 0.34;
      const geo = new THREE.BoxGeometry(size, size, size);
      const color = PALETTE[i % PALETTE.length];

      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.28,
        roughness: 0.2,
        metalness: 0.4
      });

      const mesh = new THREE.Mesh(geo, mat);
      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 })
      );
      mesh.add(line);

      const angle = (i / count) * Math.PI * 2;
      const radius = 3.2 + Math.random() * 2.8;
      const baseY = (Math.random() - 0.5) * 4.2;

      mesh.position.set(
        Math.cos(angle) * radius,
        baseY,
        Math.sin(angle) * radius
      );

      state.rootGroup.add(mesh);
      cubes.push({
        mesh,
        baseY,
        bobAmp: 0.18 + Math.random() * 0.28,
        bobSpeed: 0.6 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * 0.014,
        rotSpeedY: (Math.random() - 0.5) * 0.018
      });
    }

    return cubes;
  }

  function buildOrbitRings(THREE) {
    const rings = [];
    const specs = [
      { r: 3.7, color: 0x22d3ee, tiltX: Math.PI / 2.2, tiltY: 0.18, opacity: 0.22 },
      { r: 5.1, color: 0x7c5cff, tiltX: Math.PI / 1.85, tiltY: -0.32, opacity: 0.16 }
    ];

    specs.forEach((s) => {
      const geo = new THREE.TorusGeometry(s.r, 0.018, 8, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: s.color,
        transparent: true,
        opacity: s.opacity
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = s.tiltX;
      mesh.rotation.y = s.tiltY;
      state.rootGroup.add(mesh);
      rings.push(mesh);
    });

    return rings;
  }

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    if (!state.initialized || !state.galaxyPoints) return;

    const THREE = window.THREE;
    if (THREE && state.galaxyPoints.material) {
      state.galaxyPoints.material.opacity = state.theme === "light" ? 0.42 : 0.85;
      state.galaxyPoints.material.blending =
        state.theme === "light" ? THREE.NormalBlending : THREE.AdditiveBlending;
      state.galaxyPoints.material.needsUpdate = true;
    }

    state.rings.forEach((r, idx) => {
      r.material.opacity = state.theme === "light" ? 0.14 : (idx === 0 ? 0.22 : 0.16);
    });

    renderFrame((performance.now() - state.clockStart) / 1000);
  }

  function setPaused(paused) {
    state.paused = Boolean(paused);
    if (state.paused) {
      stopLoop();
      renderFrame((performance.now() - state.clockStart) / 1000);
    } else {
      startLoop();
    }
  }

  function init() {
    if (state.initialized) return;
    const canvas = document.getElementById("hero-canvas");
    const heroSection = document.getElementById("hero");
    if (!canvas || !heroSection || !window.THREE || !supportsWebGL()) {
      return; // Graceful CSS nebula fallback stays visible
    }

    try {
      const THREE = window.THREE;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobileViewport(),
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(heroSection.clientWidth, heroSection.clientHeight, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        52,
        heroSection.clientWidth / Math.max(heroSection.clientHeight, 1),
        0.1,
        100
      );
      camera.position.set(0, 1.2, isMobileViewport() ? 11.8 : 9.4);

      // Lights
      const ambient = new THREE.AmbientLight(0xffffff, 0.72);
      scene.add(ambient);

      const keyLight = new THREE.PointLight(0x22d3ee, 2.2, 32);
      keyLight.position.set(6, 5, 7);
      scene.add(keyLight);

      const fillLight = new THREE.PointLight(0xff6b8b, 1.8, 32);
      fillLight.position.set(-6, -2, 5);
      scene.add(fillLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      state.renderer = renderer;
      state.scene = scene;
      state.camera = camera;
      state.rootGroup = rootGroup;
      state.theme = document.documentElement.getAttribute("data-theme") || "dark";

      state.galaxyPoints = buildGalaxy(THREE);
      scene.add(state.galaxyPoints);

      state.barGroup = buildBarChart(THREE);
      rootGroup.add(state.barGroup);

      state.cubes = buildFloatingCubes(THREE);
      state.rings = buildOrbitRings(THREE);

      // Check initial reduced motion / pause preference
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      state.paused = reduced || document.body.classList.contains("animations-paused");

      // Mouse parallax
      state.onMouseMove = (e) => {
        if (state.paused) return;
        state.targetX = (e.clientX / window.innerWidth) * 2 - 1;
        state.targetY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("mousemove", state.onMouseMove, { passive: true });

      // Resize handler
      state.onResize = () => {
        if (!state.renderer || !state.camera) return;
        const w = heroSection.clientWidth;
        const h = Math.max(heroSection.clientHeight, 1);
        state.camera.aspect = w / h;
        state.camera.position.z = isMobileViewport() ? 11.8 : 9.4;
        state.camera.updateProjectionMatrix();
        state.renderer.setSize(w, h, false);
        renderFrame((performance.now() - state.clockStart) / 1000);
      };
      window.addEventListener("resize", state.onResize, { passive: true });

      // Pause 3D when hero scrolls off-screen
      if ("IntersectionObserver" in window) {
        state.observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              state.inView = entry.isIntersecting;
              if (state.inView && !state.paused && state.tabVisible) {
                startLoop();
              } else {
                stopLoop();
              }
            });
          },
          { threshold: 0.02 }
        );
        state.observer.observe(heroSection);
      }

      // Pause when tab hidden
      state.onVisChange = () => {
        state.tabVisible = !document.hidden;
        if (state.tabVisible && state.inView && !state.paused) {
          startLoop();
        } else {
          stopLoop();
        }
      };
      document.addEventListener("visibilitychange", state.onVisChange);

      state.initialized = true;
      renderFrame(0);
      if (!state.paused) {
        startLoop();
      }
    } catch (err) {
      // Fail silently — graceful nebula CSS backdrop remains visible
      state.initialized = false;
    }
  }

  window.GalaxyScene = {
    init,
    setPaused,
    setTheme
  };
})();
