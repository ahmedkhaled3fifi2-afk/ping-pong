/* =========================================================
   EASY TO EDIT: WEBSITE CONTENT DATA
   Add, remove, or edit any item below and reload index.html.
   ========================================================= */
const SITE_DATA = {
  history: [
    {
      year: "1880s",
      title: "Victorian Parlor Origins",
      description:
        "Upper-class families in England played an indoor version of lawn tennis on dining tables using rows of books as a net, cigar-box lids as paddles, and cork balls. Early names included 'Whiff-Whaff' and 'Gossima'."
    },
    {
      year: "1901",
      title: "Celluloid Balls & Pebbled Rubber",
      description:
        "James Gibb introduced hollow celluloid balls, giving the game its signature crisp bounce and 'ping-pong' sound. Soon after, E.C. Goode glued pebbled rubber onto wooden blades, unlocking controlled spin."
    },
    {
      year: "1926",
      title: "ITTF Founded & First World Championships",
      description:
        "The International Table Tennis Federation (ITTF) was formed, standardizing rules worldwide. The inaugural World Championships took place in London the same year."
    },
    {
      year: "1952",
      title: "The Sponge Rubber Revolution",
      description:
        "Japan's Hiroji Satoh shocked the World Championships with a thick foam-sponge racket, dramatically increasing ball speed and spin and transforming the sport into a modern power game."
    },
    {
      year: "1971",
      title: "Ping-Pong Diplomacy",
      description:
        "During the World Championships in Nagoya, Japan, China invited the U.S. table tennis team to Beijing. The historic visit helped thaw decades of Cold War diplomatic tension."
    },
    {
      year: "1988",
      title: "Olympic Debut in Seoul",
      description:
        "Table tennis officially joined the Summer Olympic Games in Seoul, South Korea, cementing its status as one of the world's premier global sports."
    },
    {
      year: "2000 – 2014",
      title: "The 40+ mm Plastic Ball Era",
      description:
        "To slow down blistering rallies for television audiences and eliminate flammable celluloid, the ITTF enlarged the ball from 38 mm to 40 mm (2000) and switched to ABS plastic 40+ balls (2014)."
    }
  ],

  champions: [
    {
      name: "Ma Long",
      country: "China",
      category: "legend",
      era: "All-Time Legend",
      titles: "6x Olympic Gold • 3x World Singles Champion",
      bio: "Nicknamed 'The Dragon', Ma Long is the only male player to achieve a Double Career Grand Slam and holds the all-time Olympic gold medal record in table tennis."
    },
    {
      name: "Jan-Ove Waldner",
      country: "Sweden",
      category: "legend",
      era: "All-Time Legend",
      titles: "1992 Olympic Gold • 2x World Singles Champion",
      bio: "Known as the 'Mozart of Table Tennis', Waldner was the first player in history to complete the Career Grand Slam, famed for creative touch and deceptive serves."
    },
    {
      name: "Deng Yaping",
      country: "China",
      category: "legend",
      era: "All-Time Legend",
      titles: "4x Olympic Gold • 18x World Champion",
      bio: "Standing just 1.50 m tall, Deng Yaping dominated the 1990s with relentless close-to-the-table speed and fierce competitive grit."
    },
    {
      name: "Zhang Yining",
      country: "China",
      category: "legend",
      era: "All-Time Legend",
      titles: "4x Olympic Gold • Double Career Grand Slam",
      bio: "Widely considered one of the greatest women's players ever, Zhang combined stone-cold composure with an almost impenetrable counter-attacking defense."
    },
    {
      name: "Fan Zhendong",
      country: "China",
      category: "modern",
      era: "Modern Era",
      titles: "Paris 2024 Olympic Gold • 2x World Singles Champion",
      bio: "Completed his Career Grand Slam at the Paris 2024 Olympics, overpowering rivals with explosive backhand flicks and heavy mid-distance topspin."
    },
    {
      name: "Sun Yingsha",
      country: "China",
      category: "modern",
      era: "Modern Era",
      titles: "2x World Singles Champion (2023, 2025) • Olympic Gold",
      bio: "A dominant force in women's table tennis, Sun defended her World Singles crown in Doha 2025 with razor-sharp footwork and blistering forehand loops."
    },
    {
      name: "Wang Chuqin",
      country: "China",
      category: "modern",
      era: "Modern Era",
      titles: "2025 World Singles Champion • Olympic Gold",
      bio: "Captured his maiden World Men's Singles title in Doha 2025, blending left-handed angles with lightning-fast third-ball attacks."
    },
    {
      name: "Hana Goda",
      country: "Egypt",
      category: "modern",
      era: "Modern Era",
      titles: "ITTF World Youth Champion, ITTF Africa Cup Champion",
      bio: "Hana Goda is a 19 years old Egyptian table tennis player and Africa's highest-ranked female player"
    }
  ],

  competitions: [
    {
      name: "Summer Olympic Games",
      frequency: "Every 4 Years",
      tag: "Ultimate Stage",
      description:
        "Featuring Men's & Women's Singles, Team events, and Mixed Doubles, Olympic Gold is the highest peak of the sport and a core pillar of the Career Grand Slam."
    },
    {
      name: "ITTF World Table Tennis Championships",
      frequency: "Annual (Alternating Formats)",
      tag: "Since 1926",
      description:
        "The oldest and deepest tournament in table tennis, alternating between Individual Championships (odd years, e.g., Doha 2025) and Team Championships (even years)."
    },
    {
      name: "WTT Grand Smashes",
      frequency: "4 Events Per Year",
      tag: "WTT Pinnacle",
      description:
        "The four flagship arenas of World Table Tennis—including Singapore, China, Europe, and US Smashes—offering 2,000 ranking points and massive global prize pools."
    },
    {
      name: "ITTF World Cup",
      frequency: "Annual",
      tag: "Grand Slam Pillar",
      description:
        "An elite invitation tournament gathering world champions, continental titleholders, and top-ranked stars. Winning the Olympics, Worlds, and World Cup completes the Grand Slam."
    }
  ],

  physics: [
    {
      title: "The Magnus Effect (Spin & Curve)",
      tag: "Aerodynamics",
      description:
        "A spinning ball drags a thin boundary layer of air. On topspin, air moves faster beneath the ball (lower pressure) than above it, pushing the ball sharply downward so hard smashes still land on the table.",
      formula: "F_Magnus ∝ ω × v  (Spin × Velocity)"
    },
    {
      title: "Impulse & Momentum",
      tag: "Classical Mechanics",
      description:
        "Because a 40+ mm ball weighs only 2.7 grams, even a 1-millisecond paddle impact produces massive acceleration—pro smashes regularly exceed 110 km/h (30+ m/s).",
      formula: "J = F · Δt = m · Δv"
    },
    {
      title: "Coefficient of Restitution (Bounce)",
      tag: "Collisions",
      description:
        "ITTF rules require a ball dropped from 30 cm onto a steel block to rebound 24–26 cm (e ≈ 0.89). On impact with the table, spin friction converts rotational energy into forward kick (topspin) or braking (backspin).",
      formula: "e = v_rebound / v_impact ≈ 0.89"
    },
    {
      title: "Rubber Friction & Tangential Force",
      tag: "Materials Science",
      description:
        "Modern inverted rubber sheets and springy sponges deform around the ball for a fraction of a millisecond, gripping it tangentially so players can generate over 150 revolutions per second (9,000 RPM).",
      formula: "τ = r × F_friction  →  Angular Acceleration (α)"
    }
  ]
};

/* =========================================================
   RENDERING FUNCTIONS (Builds HTML from SITE_DATA)
   ========================================================= */
function renderHistory() {
  const container = document.getElementById("historyTimeline");
  container.innerHTML = SITE_DATA.history
    .map(
      (item) => `
      <article class="timeline-item">
        <span class="timeline-year">${item.year}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>`
    )
    .join("");
}

function renderChampions(filter = "all") {
  const container = document.getElementById("championsGrid");
  const filtered =
    filter === "all"
      ? SITE_DATA.champions
      : SITE_DATA.champions.filter((c) => c.category === filter);

  container.innerHTML = filtered
    .map(
      (champ) => `
      <article class="card">
        <div class="card-meta">
          <span>${champ.country}</span>
          <span class="badge">${champ.era}</span>
        </div>
        <h3>${champ.name}</h3>
        <p><strong>${champ.titles}</strong></p>
        <p>${champ.bio}</p>
      </article>`
    )
    .join("");
}

function renderCompetitions() {
  const container = document.getElementById("competitionsGrid");
  container.innerHTML = SITE_DATA.competitions
    .map(
      (comp) => `
      <article class="card">
        <div class="card-meta">
          <span>${comp.frequency}</span>
          <span class="badge">${comp.tag}</span>
        </div>
        <h3>${comp.name}</h3>
        <p>${comp.description}</p>
      </article>`
    )
    .join("");
}

function renderPhysicsCards() {
  const container = document.getElementById("physicsGrid");
  container.innerHTML = SITE_DATA.physics
    .map(
      (item) => `
      <article class="card">
        <div class="card-meta">
          <span>${item.tag}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="card-formula">${item.formula}</div>
      </article>`
    )
    .join("");
}

/* =========================================================
   INTERACTIVE PHYSICS SIMULATOR (Magnus Effect + Bounce)
   ========================================================= */
const TABLE_LENGTH = 2.74;   // meters
const NET_X = 1.37;          // meters
const NET_HEIGHT = 0.1525;   // meters
const BALL_MASS = 0.0027;    // kg
const BALL_RADIUS = 0.02;    // meters (40 mm diameter)
const AIR_DENSITY = 1.225;   // kg/m^3
const GRAVITY = 9.81;        // m/s^2
const AREA = Math.PI * BALL_RADIUS * BALL_RADIUS;

function simulatePath(speed, spinRps, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  let x = 0.05;
  let y = 0.25; // Launch height above table (m)
  let vx = speed * Math.cos(rad);
  let vy = speed * Math.sin(rad);
  let omega = spinRps * 2 * Math.PI; // rad/s (+ = topspin, - = backspin)

  const dt = 0.002;
  const points = [{ x, y }];
  let bounced = false;
  let hitNet = false;
  let bounceX = null;

  for (let t = 0; t < 1.6; t += dt) {
    const v = Math.hypot(vx, vy);
    if (v < 0.1) break;

    // 1. Air Drag Force (opposes velocity)
    const Cd = 0.47;
    const dragFactor = (0.5 * AIR_DENSITY * Cd * AREA * v) / BALL_MASS;
    const axDrag = -dragFactor * vx;
    const ayDrag = -dragFactor * vy;

    // 2. Magnus Force (perpendicular to velocity; topspin pushes ball DOWN)
    const spinRatio = (BALL_RADIUS * Math.abs(omega)) / Math.max(v, 0.5);
    const Cl = Math.min(0.45, 0.35 * spinRatio);
    const magnusMag = (0.5 * AIR_DENSITY * Cl * AREA * v * v) / BALL_MASS;
    const spinSign = Math.sign(omega); // +1 topspin (down), -1 backspin (up)

    // Perpendicular unit vector to (vx, vy) pointing downward for topspin
    const axMagnus = spinSign * magnusMag * (vy / v);
    const ayMagnus = -spinSign * magnusMag * (vx / v);

    // Integrate velocity & position
    vx += (axDrag + axMagnus) * dt;
    vy += (-GRAVITY + ayDrag + ayMagnus) * dt;

    const prevX = x;
    const prevY = y;
    x += vx * dt;
    y += vy * dt;

    // Check net collision
    if (prevX < NET_X && x >= NET_X && y < NET_HEIGHT) {
      hitNet = true;
      points.push({ x: NET_X, y: Math.max(0, y) });
      break;
    }

    // Check table bounce (0 <= x <= 2.74)
    if (y <= 0 && prevY > 0 && x >= 0 && x <= TABLE_LENGTH) {
      y = 0;
      if (!bounced) {
        bounced = true;
        bounceX = x;
      }
      // Restitution + spin friction kick on bounce
      vy = -vy * 0.86;
      vx = Math.max(1.5, vx + omega * BALL_RADIUS * 0.22);
      omega *= 0.65; // Some spin lost to table friction
    }

    points.push({ x, y });
    if (x > 3.2 || y < -0.25) break;
  }

  return { points, hitNet, bounceX };
}

function drawSimulator() {
  const canvas = document.getElementById("physicsCanvas");
  const ctx = canvas.getContext("2d");

  const speed = parseFloat(document.getElementById("speedSlider").value);
  const spin = parseFloat(document.getElementById("spinSlider").value);
  const angle = parseFloat(document.getElementById("angleSlider").value);

  // Update labels
  document.getElementById("speedValue").textContent = `${speed.toFixed(1)} m/s (${Math.round(speed * 3.6)} km/h)`;
  const spinType = spin > 0 ? "Topspin" : spin < 0 ? "Backspin" : "Flat";
  document.getElementById("spinValue").textContent = `${spin > 0 ? "+" : ""}${spin} rps (${spinType})`;
  document.getElementById("angleValue").textContent = `${angle}°`;

  // Coordinate helpers (world meters -> canvas pixels)
  const W = canvas.width;
  const H = canvas.height;
  const padX = 50;
  const tableY = H - 65;
  const scaleX = (W - padX * 2) / 3.1;
  const scaleY = 230;

  const toCanvasX = (mx) => padX + mx * scaleX;
  const toCanvasY = (my) => tableY - my * scaleY;

  // Clear canvas
  ctx.clearRect(0, 0, W, H);

  // Draw Table Surface
  ctx.fillStyle = "#0ea5e9";
  ctx.fillRect(toCanvasX(0), tableY, TABLE_LENGTH * scaleX, 10);
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(toCanvasX(0), tableY, TABLE_LENGTH * scaleX, 2);

  // Draw Net
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(toCanvasX(NET_X), tableY);
  ctx.lineTo(toCanvasX(NET_X), toCanvasY(NET_HEIGHT));
  ctx.stroke();

  // Labels on canvas
  ctx.fillStyle = "#94a3b8";
  ctx.font = "12px system-ui, sans-serif";
  ctx.fillText("Server Side (0 m)", toCanvasX(0), tableY + 28);
  ctx.fillText("Net (1.37 m)", toCanvasX(NET_X) - 32, tableY + 28);
  ctx.fillText("Opponent End (2.74 m)", toCanvasX(TABLE_LENGTH) - 115, tableY + 28);

  // Simulate both Zero-Spin (comparison) and Actual Spin
  const flatSim = simulatePath(speed, 0, angle);
  const spinSim = simulatePath(speed, spin, angle);

  // Draw Zero-Spin dashed line
  ctx.save();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  flatSim.points.forEach((pt, i) => {
    const cx = toCanvasX(pt.x);
    const cy = toCanvasY(pt.y);
    i === 0 ? ctx.moveTo(cx, cy) : ctx.lineTo(cx, cy);
  });
  ctx.stroke();
  ctx.restore();

  // Draw Actual Spin solid curve
  ctx.strokeStyle = spin > 0 ? "#f97316" : spin < 0 ? "#38bdf8" : "#f1f5f9";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  spinSim.points.forEach((pt, i) => {
    const cx = toCanvasX(pt.x);
    const cy = toCanvasY(pt.y);
    i === 0 ? ctx.moveTo(cx, cy) : ctx.lineTo(cx, cy);
  });
  ctx.stroke();

  // Draw Ball at launch point
  const start = spinSim.points[0];
  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  ctx.arc(toCanvasX(start.x), toCanvasY(start.y), 6, 0, Math.PI * 2);
  ctx.fill();

  // Determine shot verdict
  let verdict = "Long (Missed Table)";
  if (spinSim.hitNet) {
    verdict = "Hit the Net";
  } else if (spinSim.bounceX !== null && spinSim.bounceX > NET_X) {
    verdict = `Landed IN at ${spinSim.bounceX.toFixed(2)} m`;
  } else if (spinSim.bounceX !== null && spinSim.bounceX <= NET_X) {
    verdict = `Bounced on your own side (${spinSim.bounceX.toFixed(2)} m)`;
  }

  // Update Physics Readout
  const effectText =
    spin > 0
      ? "Downward Magnus force curves the ball steeply onto the table."
      : spin < 0
      ? "Upward Magnus lift makes the ball float longer before dropping."
      : "No Magnus force — pure gravity and air drag.";

  document.getElementById("simReadout").innerHTML = `
    <span>Result: <strong>${verdict}</strong></span>
    <span>Magnus Effect: <strong>${effectText}</strong></span>
  `;
}

/* =========================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Render dynamic content
  renderHistory();
  renderChampions("all");
  renderCompetitions();
  renderPhysicsCards();
  drawSimulator();

  // Champion filter buttons
  document.getElementById("championFilters").addEventListener("click", (e) => {
    if (!e.target.classList.contains("filter-btn")) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    renderChampions(e.target.dataset.filter);
  });

  // Simulator sliders
  ["speedSlider", "spinSlider", "angleSlider"].forEach((id) => {
    document.getElementById(id).addEventListener("input", drawSimulator);
  });

  // Simulator presets
  const presets = {
    topspin: { speed: 16, spin: 90, angle: 12 },
    backspin: { speed: 11, spin: -75, angle: 10 },
    smash: { speed: 24, spin: 10, angle: 2 }
  };

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = presets[btn.dataset.preset];
      document.getElementById("speedSlider").value = p.speed;
      document.getElementById("spinSlider").value = p.spin;
      document.getElementById("angleSlider").value = p.angle;
      drawSimulator();
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
});

const themeBtn = document.getElementById("themeToggle");
themeBtn.onclick = () => {
  const light = document.body.classList.toggle("light");
  themeBtn.textContent = light ? "Dark" : "Light";
};
document.getElementById("tossBtn").onclick = () => {
  const winner= Math.random()< 0.5 ? "player1" : "player2";
  document.getElementById("tossOut").textContent = `${winner} serves first`;
};

document.getElementById("calcSpeed").onclick = () => {
  const kmh= Number(document.getElementById("kmhInput").value);
  if(!(kmh > 0)) return;
  const mph = Math.round(kmh*0.621);
  const ms =Math.round(2.74/ (kmh /3.6) * 1000);
  document.getElementById("speedOut").textContent =`${mph} mph - crosses 2.74 m in ~${ms}ms (ignoring air drag)`;
};