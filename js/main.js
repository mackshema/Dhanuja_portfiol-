/**
 * Portfolio Core JavaScript
 * Handles Theme Toggling, Mobile Menu, Navigation Highlight,
 * Interactive Project Simulators, and Product Thinking Deep-Dive Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initNavHighlight();
  initInteractiveSimulators();
  initProjectDeepDiveModal();
});

/**
 * Theme Toggling Management
 */
function initTheme() {
  const themeBtn = document.getElementById('theme-btn');
  if (!themeBtn) return;

  // Load preference or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeBtn.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });
}

/**
 * Mobile Navigation Menu Toggling
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const navMenu = document.getElementById('nav-menu');
  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener('click', function() {
    menuBtn.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });
}

/**
 * Scroll and Highlight Navigation Items
 */
function initNavHighlight() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    if (sections.length === 0 || navLinks.length === 0) return;

    let currentSectionId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });
  }, { passive: true });
}

/**
 * Interactive Project Simulators
 * Makes the portfolio alive and interactive!
 */
function initInteractiveSimulators() {
  // 1. Shuddhikaar Sensor Simulator
  const shuddhikaarAirVal = document.getElementById('sim-shuddh-air');
  const shuddhikaarWaterVal = document.getElementById('sim-shuddh-water');
  const shuddhikaarBanner = document.getElementById('sim-shuddh-banner');
  const shuddhikaarPPMStatus = document.getElementById('sim-shuddh-ppm-status');

  document.querySelectorAll('[data-shuddh-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shuddh-action]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const action = btn.getAttribute('data-shuddh-action');
      if (action === 'normal') {
        shuddhikaarAirVal.textContent = '42 PPM';
        shuddhikaarAirVal.classList.remove('alert-state');
        shuddhikaarPPMStatus.textContent = 'Safe';
        shuddhikaarWaterVal.textContent = '84%';
        shuddhikaarWaterVal.classList.remove('alert-state');
        shuddhikaarBanner.className = 'sim-alert-banner ok';
        shuddhikaarBanner.innerHTML = '<span class="pulse-indicator"></span> Facility Status: Normal • Routine cleaning scheduled';
      } else if (action === 'spike') {
        shuddhikaarAirVal.textContent = '285 PPM';
        shuddhikaarAirVal.classList.add('alert-state');
        shuddhikaarPPMStatus.textContent = 'CRITICAL';
        shuddhikaarWaterVal.textContent = '72%';
        shuddhikaarWaterVal.classList.remove('alert-state');
        shuddhikaarBanner.className = 'sim-alert-banner danger';
        shuddhikaarBanner.innerHTML = '⚠️ TOXIC GAS SPIKE DETECTED • Auto alert dispatched to campus maintenance';
      } else if (action === 'depleted') {
        shuddhikaarAirVal.textContent = '55 PPM';
        shuddhikaarAirVal.classList.remove('alert-state');
        shuddhikaarPPMStatus.textContent = 'Moderate';
        shuddhikaarWaterVal.textContent = '12%';
        shuddhikaarWaterVal.classList.add('alert-state');
        shuddhikaarBanner.className = 'sim-alert-banner danger';
        shuddhikaarBanner.innerHTML = '🚰 CRITICAL WATER DEPLETION (12%) • Solenoid pump alert triggered';
      }
    });
  });

  // 2. AI Contamination Detection Simulator
  const visionBbox = document.getElementById('sim-vision-bbox');
  const visionStatus = document.getElementById('sim-vision-status');
  const visionConf = document.getElementById('sim-vision-conf');
  const visionLatency = document.getElementById('sim-vision-latency');
  const visionBanner = document.getElementById('sim-vision-banner');

  document.querySelectorAll('[data-vision-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-vision-action]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const action = btn.getAttribute('data-vision-action');
      if (action === 'clear') {
        if (visionBbox) visionBbox.style.display = 'none';
        if (visionStatus) visionStatus.textContent = 'Potable (Clear)';
        if (visionConf) visionConf.textContent = '0.0%';
        if (visionLatency) visionLatency.textContent = '34ms';
        if (visionBanner) {
          visionBanner.className = 'sim-alert-banner ok';
          visionBanner.innerHTML = '<span class="pulse-indicator"></span> Optical Purity 99.8% • Inflow Valve OPEN';
        }
      } else if (action === 'pollutant') {
        if (visionBbox) {
          visionBbox.style.display = 'flex';
          visionBbox.style.top = '25%';
          visionBbox.style.left = '32%';
          visionBbox.style.width = '42%';
          visionBbox.style.height = '48%';
        }
        if (visionStatus) visionStatus.textContent = 'Bio-Contaminant';
        if (visionConf) visionConf.textContent = '96.4%';
        if (visionLatency) visionLatency.textContent = '38ms (YOLOv8 Edge)';
        if (visionBanner) {
          visionBanner.className = 'sim-alert-banner danger';
          visionBanner.innerHTML = '🛑 BIO-POLLUTANT IDENTIFIED • Emergency Solenoid Valve Clamped (<380ms)';
        }
      }
    });
  });

  // 3. JanVaani Civic Grievance Triage Simulator
  const janvaaniCat = document.getElementById('sim-jv-cat');
  const janvaaniSev = document.getElementById('sim-jv-sev');
  const janvaaniDup = document.getElementById('sim-jv-dup');
  const janvaaniDept = document.getElementById('sim-jv-dept');

  const jvPresets = {
    sewage: {
      cat: 'Public Health & Sanitation',
      sev: 'P1 - Critical (Health Hazard)',
      sevColor: '#ef4444',
      dup: 'No (Unique Incident)',
      dept: 'Madurai Water Supply & Drainage Board'
    },
    wire: {
      cat: 'Electrical Infrastructure',
      sev: 'P2 - High Priority',
      sevColor: '#f59e0b',
      dup: 'No (Unique Incident)',
      dept: 'TNEB City Distribution Division'
    },
    dup: {
      cat: 'Solid Waste Management',
      sev: 'P3 - Normal',
      sevColor: '#3b82f6',
      dup: '⚠️ Duplicate of Ticket #418 (Auto-Merged)',
      dept: 'Madurai Municipal Corporation (Central)'
    }
  };

  document.querySelectorAll('[data-jv-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-jv-preset]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const key = btn.getAttribute('data-jv-preset');
      const data = jvPresets[key];
      if (!data) return;

      if (janvaaniCat) janvaaniCat.textContent = data.cat;
      if (janvaaniSev) {
        janvaaniSev.textContent = data.sev;
        janvaaniSev.style.color = data.sevColor;
      }
      if (janvaaniDup) janvaaniDup.textContent = data.dup;
      if (janvaaniDept) janvaaniDept.textContent = data.dept;
    });
  });

  // 4. Hall Harmony Solver Simulator
  const solverRunBtn = document.getElementById('sim-solver-run');
  const solverStatus = document.getElementById('sim-solver-status');
  const matrixSeats = document.querySelectorAll('.matrix-seat');

  if (solverRunBtn) {
    solverRunBtn.addEventListener('click', () => {
      solverRunBtn.disabled = true;
      solverRunBtn.textContent = 'Solving Constraints...';
      if (solverStatus) solverStatus.textContent = 'Calculating optimal seat permutations...';

      let count = 0;
      const interval = setInterval(() => {
        matrixSeats.forEach((seat, idx) => {
          const isCSE = (idx + count) % 2 === 0;
          seat.className = `matrix-seat ${isCSE ? 'cse' : 'ece'}`;
          seat.textContent = isCSE ? `CSE-${101 + idx}` : `ECE-${201 + idx}`;
        });
        count++;
        if (count > 5) {
          clearInterval(interval);
          solverRunBtn.disabled = false;
          solverRunBtn.textContent = 'Re-Run Solver';
          if (solverStatus) {
            solverStatus.innerHTML = '<span style="color:var(--success); font-weight:700;">✓ Optimal Schedule Found: 0 Collisions | 100% Invigilator Balance</span>';
          }
        }
      }, 120);
    });
  }
}

/**
 * Product Thinking Deep-Dive Modal Drawer
 * Focuses on human problem, business ROI, craft, and retrospectives
 */
function initProjectDeepDiveModal() {
  const modalOverlay = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modalOverlay || !closeBtn) return;

  const projectStories = {
    shuddhikaar: {
      title: 'Shuddhikaar — Smart Public Toilet Automation',
      tag: 'IoT • Edge AI • Hardware Systems',
      problem: 'Public restrooms in municipal transport hubs and colleges deteriorate rapidly into disease vectors because inspection relies on subjective manual paper checklists once every 8 hours. By the time someone notices a toilet is flooded or hazardous, thousands of citizens have been exposed.',
      research: 'We conducted on-site field visits across 6 public facilities in Madurai. 87% of user complaints stemmed from just two cascading failures: unannounced water tank exhaustion (which halts all sanitation) and ammonia accumulation from unwashed urinals. We realized this could be solved objectively with low-cost edge sensors.',
      craft: 'Engineered an ESP32 node running multi-sensor telemetry (MQ-135 ammonia sensor, ultrasonic water level, PIR occupancy counter). Applied digital Kalman noise filtering to eliminate sensor jitter caused by ambient humidity. Built a real-time React web dashboard transmitting live alerts directly to sanitation staff via WebSockets.',
      impact: 'Selected in the **Top 500 National Innovations** under Niral Thiruvizha with a ₹15,000 government grant. Deployed operational prototype on campus reducing unaddressed sanitation incidents by 64%.',
      retrospective: 'If starting over today, I would package the edge processing into a LoRaWAN mesh network rather than relying on local Wi-Fi, which can be spotty in subterranean municipal facilities.',
      links: [
        { label: 'Live Website', url: 'https://shuddhikaar-web.vercel.app/' },
        { label: 'Detailed Case Study', url: 'projects/shuddhikaar.html' }
      ]
    },
    contamination: {
      title: 'AI Contamination Detection System',
      tag: 'Computer Vision • YOLOv8 • IoT Resilience',
      problem: 'Residential and institutional overhead water tanks harbor biological contaminants, sediment buildup, and debris for months undetected until widespread waterborne illnesses break out.',
      research: 'Water tank inspections typically occur only once a year. Turbidity sensors alone cannot distinguish harmless mineral sediment from dangerous biological growth or foreign objects.',
      craft: 'Trained and optimized a lightweight YOLOv8 object detection model using gradient-based non-linear optimization. Deployed the inference pipeline to analyze continuous ESP32-CAM video frames. Built a real-time thresholding system that triggers an automatic solenoid emergency valve within 380ms of detecting toxic contaminants.',
      impact: 'Achieved 95% real-time pollutant detection accuracy across diverse lighting conditions in live public demonstrations. Saved hours of manual tank drainage testing.',
      retrospective: 'In V2, I would incorporate multispectral infrared camera inputs alongside standard RGB to detect microscopic bacterial colonies before macroscopic visible blooms form.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/dhanujakse' },
        { label: 'Detailed Case Study', url: 'projects/contamination_detection.html' }
      ]
    },
    janvaani: {
      title: 'JanVaani — Powered Civic Intelligence Platform',
      tag: 'Full-Stack PWA • Gemini AI • Cloud Architecture',
      problem: 'Municipal complaint portals are administrative black holes. Citizens report issues like bursting sewage or open electrical wires, but because reports are unstructured and unverified, they sit in queues for 48+ hours while multiple people submit duplicate complaints for the same pothole.',
      research: 'Built for GDG Cloud Madurai Hackathon. User research with local municipal caseworkers revealed that 35% of incoming tickets were duplicates of existing reports, clogging the review queue and delaying emergency triage.',
      craft: 'Designed a multilingual Progressive Web App allowing citizens to report issues through text, voice transcription, or photos. Integrated Google Gemini AI to perform real-time semantic deduplication (grouping related reports into single master incidents), calculate an objective severity score (P1 Emergency down to P4 Maintenance), and auto-route tickets to the exact responsible civic department.',
      impact: 'Cut initial complaint triaging time from 48 hours to less than 2 seconds. Automated duplicate clustering eliminated redundant field dispatches.',
      retrospective: 'Next iteration would include automated reverse-geocoded spatial clustering on Mapbox and citizen SMS progress webhooks so users stay updated as municipal engineers resolve issues.',
      links: [
        { label: 'Live PWA Link', url: '#' },
        { label: 'Detailed Case Study', url: 'projects/vishwaguru.html' }
      ]
    },
    hallharmony: {
      title: 'Hall Harmony Planner — Examination Engine',
      tag: 'Algorithms • Constraint Satisfaction • React',
      problem: 'University examination management at SRM MCET required days of manual spreadsheet scheduling across hundreds of students and dozens of departments, frequently resulting in room double-bookings, student seating collisions, and unfair invigilation duty distribution.',
      research: 'Interviewed university exam cell administrators: A single seating clash during finals day disrupts 60+ students and causes severe institutional delays. Staff scheduling required at least 3 days of manual back-and-forth.',
      craft: 'Architected a constraint-satisfaction heuristic solver in TypeScript. The engine guarantees an alternating checkerboard seat layout (e.g. CSE beside ECE) so no two students of the same course sit adjacently, while automatically balancing invigilator duty quotas across all faculty.',
      impact: 'Reduced the entire semester examination planning workflow from 3 days of manual work to under 10 seconds. Deployed and battle-tested for SRM MCET with 0 seating collisions.',
      retrospective: 'Knowing what I know now, I would add a self-service faculty swap portal where invigilators can trade duties with administrative approval directly from mobile.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/dhanujakse' },
        { label: 'Detailed Case Study', url: 'projects/hall_harmony.html' }
      ]
    }
  };

  function openModal(projectId) {
    const data = projectStories[projectId];
    if (!data) return;

    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-tag').textContent = data.tag;
    document.getElementById('modal-problem').innerHTML = data.problem;
    document.getElementById('modal-research').innerHTML = data.research;
    document.getElementById('modal-craft').innerHTML = data.craft;
    document.getElementById('modal-impact').innerHTML = data.impact;
    document.getElementById('modal-retro').innerHTML = data.retro;

    const linksContainer = document.getElementById('modal-links');
    if (linksContainer) {
      linksContainer.innerHTML = data.links.map(l => 
        `<a href="${l.url}" ${l.url.startsWith('http') ? 'target="_blank"' : ''} class="btn btn-primary" style="font-size:0.85rem; padding:8px 16px;">${l.label} &rarr;</a>`
      ).join('');
    }

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-open-modal');
      openModal(projectId);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}
