// Choopy's pictures, shared by the home page (course cards) and the course page (the map).
// The chick plays with each course's skill: it rides a snowboard, turns a cube, juggles 3 balls
// or does a backflip. Every picture is an SVG in a 120 x 120 box. The CSS at the bottom moves
// them; the juggler is moved frame by frame by jugglerFrame(). Phones set to reduce motion get
// still pictures.
(function () {
  // ---- The chick from the front -------------------------------------------------------
  // `cheer` raises the wings and opens the beak. `noWings` leaves the wings off, for a picture
  // that draws its own moving wings (the juggler). Drawn in a 100 x 100 box.
  function chick(cheer, noWings) {
    const wings = noWings ? "" : cheer
      ? `<path d="M20 50c-10-6-14-18-8-20 5 1 9 9 12 15z" fill="#FFC21A"/><path d="M80 50c10-6 14-18 8-20-5 1-9 9-12 15z" fill="#FFC21A"/>`
      : `<path d="M17 58c-6 2-8 10-4 12 4-1 7-5 8-9z" fill="#FFC21A"/><path d="M83 58c6 2 8 10 4 12-4-1-7-5-8-9z" fill="#FFC21A"/>`;
    return `<ellipse cx="50" cy="56" rx="34" ry="32" fill="#FFD43B"/><path d="M47 22c2-8 8-10 10-6-4 0-6 3-6 7z" fill="#FFB800"/>
      <circle cx="40" cy="50" r="5" fill="#1F2A37"/><circle cx="60" cy="50" r="5" fill="#1F2A37"/>
      <circle cx="41.5" cy="48.5" r="1.6" fill="#fff"/><circle cx="61.5" cy="48.5" r="1.6" fill="#fff"/>
      <path d="${cheer ? "M44 58q6 9 12 0z" : "M45 58l5 6 5-6z"}" fill="#FF8A00"/>
      <ellipse cx="32" cy="62" rx="5" ry="3" fill="#FFB3A7" opacity=".7"/><ellipse cx="68" cy="62" rx="5" ry="3" fill="#FFB3A7" opacity=".7"/>
      <path d="M42 87v5m-3 0h6M58 87v5m-3 0h6" stroke="#FF8A00" stroke-width="2.5" stroke-linecap="round"/>${wings}`;
  }

  // ---- The chick from the side, facing right ------------------------------------------
  // The backflip uses it, so the turn reads as a flip and not a cartwheel.
  const SIDE_CHICK = `
    <path d="M52 100v7m-3 0h7M64 100v7m-3 0h7" stroke="#FF8A00" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="60" cy="74" rx="30" ry="28" fill="#FFD43B"/>
    <path d="M58 46c1-8 7-11 10-7-4 0-6 3-6 7z" fill="#FFB800"/>
    <path d="M86 66l12 5-12 5z" fill="#FF8A00"/>
    <circle cx="76" cy="64" r="4.6" fill="#1F2A37"/><circle cx="77.4" cy="62.6" r="1.5" fill="#fff"/>
    <ellipse cx="78" cy="76" rx="4.5" ry="2.8" fill="#FFB3A7" opacity=".7"/>
    <g class="flapwing"><path d="M56 72c-14-2-20 8-16 14 6 2 14-2 18-8z" fill="#FFC21A"/></g>`;

  const CUBE_COLOURS = ["#38A3F1", "#FFD43B", "#E0312F", "#2E9D5B", "#FF8A1F", "#fff"];
  const cubeCell = (r, c) => `<rect x="${3 + c * 13}" y="${3 + r * 13}" width="11" height="11" rx="2" fill="${CUBE_COLOURS[(r * 3 + c * 2) % 6]}"/>`;

  // ---- One picture per skill ------------------------------------------------------------
  // `scene` adds the background bits (snow streaks, the ground line) that suit a card but
  // would clutter the map, where the chick stands on the path.
  function art(key, scene) {
    switch (key) {
      case "snowboarding":
        return `${scene ? `<g class="snow"><path d="M96 70h16M100 82h12M94 94h20" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>` : ""}
          <g class="ride"><g transform="translate(20 22) scale(0.8)">${chick(true)}</g>
          <path d="M14 102 q46 8 92 0" stroke="#1E7FC8" stroke-width="8" fill="none" stroke-linecap="round"/></g>
          ${scene ? `<path d="M0 114c40-6 80-6 120 0" stroke="#fff" stroke-width="6" fill="none"/>` : ""}`;
      case "cube":
        return `<g transform="translate(4 6) scale(0.84)">${chick(false)}</g>
          <g transform="translate(62 62)"><rect width="42" height="42" rx="7" fill="#1F2A37"/>
          <g class="toprow">${[0, 1, 2].map((c) => cubeCell(0, c)).join("")}</g>
          ${[1, 2].map((r) => [0, 1, 2].map((c) => cubeCell(r, c)).join("")).join("")}</g>`;
      case "juggling":
        return `<g transform="translate(22 34) scale(0.76)">${chick(false, true)}</g>
          <path class="wingL" stroke="#F2A900" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path class="wingR" stroke="#F2A900" stroke-width="9" stroke-linecap="round" fill="none"/>
          <circle class="b0" r="6" fill="#E0312F"/><circle class="b1" r="6" fill="#38A3F1"/><circle class="b2" r="6" fill="#2E9D5B"/>`;
      case "backflip":
        return `${scene ? `<path d="M8 112h104" stroke="#cfe3f3" stroke-width="5" stroke-linecap="round"/>` : ""}<g class="flip">${SIDE_CHICK}</g>`;
      default:
        return `<g transform="translate(10 10) scale(1)">${chick(true)}</g>`;
    }
  }
  // Which picture a course gets, from its subject ("Snowboarding", "Rubik's Cube", ...).
  function artKey(subject) {
    const s = (subject || "").toLowerCase();
    return s.includes("snow") ? "snowboarding" : s.includes("cube") ? "cube" : s.includes("juggl") ? "juggling"
      : s.includes("flip") ? "backflip" : "default";
  }
  // The whole SVG. Its class (art-juggling, ...) is how the juggler finds the pictures to move.
  function artSvg(subject, scene, attrs) {
    const key = artKey(subject);
    return `<svg class="art-${key}" viewBox="0 0 120 120" aria-hidden="true" ${attrs || ""}>${art(key, scene)}</svg>`;
  }

  // ---- The juggler: a real 3-ball cascade ---------------------------------------------
  // The wings take turns throwing, one throw every T seconds. A ball leaves the inside of one wing,
  // arcs over the head and lands on the outside of the other wing, which scoops it inward (a small
  // dip) and throws it again. After N throws the chick holds the balls and rests; the next round
  // starts from the other wing, which is how the balls ended up, so nothing jumps between rounds.
  const JUGGLE = { T: 0.32, N: 9, CYCLE: 7, SHOULDER: [[38, 76], [82, 76]], IN: [[50, 88], [70, 88]], OUT: [[30, 88], [90, 88]] };
  const RESTING = 6;   // a moment in each round when every ball is held, for the still picture
  const lerp = (a, b, s) => a + (b - a) * s;
  function jugglerState(time) {
    const { T, N, CYCLE, IN, OUT } = JUGGLE;
    const h0 = Math.floor(time / CYCLE) % 2, t = (time % CYCLE) / T;
    const balls = [0, 1, 2].map((i) => {
      const u = t - i;                                     // ball i is first thrown at throw i
      if (u < 0) return { rest: (h0 + i) % 2, n: i };
      const k = Math.floor(u / 3), n = i + 3 * k, r = u - 3 * k;
      if (n >= N) return { rest: (h0 + n) % 2, n };        // the round is over: held, waiting
      const from = (h0 + n) % 2, to = 1 - from;
      if (r < 2) {                                         // in the air for two beats
        const s = r / 2;
        return { pos: [lerp(IN[from][0], OUT[to][0], s), IN[from][1] - 312 * s * (1 - s)], to, s };
      }
      const s = r - 2;                                     // caught: scooped from outside to inside
      return { pos: [lerp(OUT[to][0], IN[to][0], s), IN[to][1] + 7 * Math.sin(Math.PI * s)], hand: to };
    });
    // Balls resting in the same wing sit side by side.
    [0, 1].forEach((h) => balls.filter((b) => b.rest === h).sort((a, b) => a.n - b.n)
      .forEach((b, j) => { b.pos = [IN[h][0] + (h ? 1 : -1) * j * 9, IN[h][1] - j * 2]; b.hand = h; }));
    // Each wing is where its ball is; with no ball, it reaches out to catch the one coming in.
    const hands = [0, 1].map((h) => {
      const held = balls.find((b) => b.hand === h);
      if (held) return [held.pos[0], held.pos[1] + 4];
      const incoming = balls.find((b) => b.to === h && b.s > 0.5);
      if (incoming) { const s = (incoming.s - 0.5) * 2; return [lerp(IN[h][0], OUT[h][0], s), IN[h][1] + 4 - 3 * s]; }
      return [IN[h][0], IN[h][1] + 4];
    });
    return { balls, hands };
  }
  function jugglerFrame(time) {
    const arts = document.querySelectorAll("svg.art-juggling");
    if (!arts.length) return;
    const { balls, hands } = jugglerState(time);
    arts.forEach((svg) => {
      balls.forEach((b, i) => { const c = svg.querySelector(".b" + i); c.setAttribute("cx", b.pos[0]); c.setAttribute("cy", b.pos[1]); });
      ["wingL", "wingR"].forEach((name, h) => {
        const [sx, sy] = JUGGLE.SHOULDER[h], [hx, hy] = hands[h];
        const ex = (sx + hx) / 2 + (h ? 6 : -6), ey = (sy + hy) / 2 + 4;   // a slight elbow bend
        svg.querySelector("." + name).setAttribute("d", `M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}`);
      });
    });
  }

  // ---- Movement --------------------------------------------------------------------------
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let running = false;
  // Pages call this after drawing pictures. Moving: start the frame loop once (it picks up new
  // pictures by itself). Still: draw the juggler once, holding all three balls.
  function animate() {
    if (still) { jugglerFrame(RESTING); return; }
    if (running) return;
    running = true;
    const tick = (ms) => { jugglerFrame(ms / 1000); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  const css = `
    /* Snowboard: the chick rides, rocking on the board, with snow rushing past. */
    .ride { animation: choopy-ride 2.4s ease-in-out infinite; transform-origin: 60px 100px; transform-box: view-box; }
    @keyframes choopy-ride { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(3deg) translateY(-3px); } }
    .snow { animation: choopy-snow 1.2s linear infinite; }
    @keyframes choopy-snow { from { transform: translateX(30px); opacity: 0; } 30% { opacity: 1; } to { transform: translateX(-60px); opacity: 0; } }
    /* Cube: the chick turns the top row every few seconds. */
    .toprow { animation: choopy-twist 5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes choopy-twist { 0%, 60% { transform: scaleX(1); } 70% { transform: scaleX(0.1); } 80%, 100% { transform: scaleX(1); } }
    /* Backflip, seen from the side: crouch, wings up, jump, turn over backwards (head towards the back), land with a squash. Every 6 s. */
    .flip { animation: choopy-flip 6s infinite; transform-origin: 60px 74px; transform-box: view-box; }
    @keyframes choopy-flip {
      0%, 50% { transform: translateY(0) rotate(0) scale(1, 1); animation-timing-function: ease-in; }
      56% { transform: translateY(6px) rotate(0) scale(1.08, .86); animation-timing-function: ease-out; }
      62% { transform: translateY(-16px) rotate(-90deg) scale(.96, 1.04); animation-timing-function: linear; }
      70% { transform: translateY(-18px) rotate(-250deg) scale(1, 1); animation-timing-function: ease-in; }
      76% { transform: translateY(0) rotate(-360deg) scale(1, 1); }
      80% { transform: translateY(5px) rotate(-360deg) scale(1.1, .86); }
      86%, 100% { transform: translateY(0) rotate(-360deg) scale(1, 1); }
    }
    .flapwing { animation: choopy-flap 6s infinite; transform-origin: 56px 72px; transform-box: view-box; }
    @keyframes choopy-flap { 0%, 50% { transform: rotate(0); } 56% { transform: rotate(40deg); } 62%, 72% { transform: rotate(-110deg); } 80%, 100% { transform: rotate(0); } }
    @media (prefers-reduced-motion: reduce) { .ride, .snow, .toprow, .flip, .flapwing { animation: none; } }`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  window.Choopy = { chick, artSvg, artKey, animate, jugglerState };
})();
