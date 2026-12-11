# Pong Redux

**A modern rebuild of Pong with clean architecture, precise physics, and a path to online multiplayer**

[![CI](https://github.com/footnote42/pong-redux/workflows/CI/badge.svg)](https://github.com/footnote42/pong-redux/actions)

---

## The Spirit of This Project

This isn't just another Pong clone. It's a **learning exercise** in rebuilding a classic game with modern software engineering principles, testing a "Vibe Coding Workflow" that balances AI-assisted development with deep technical understanding.

### Why Rebuild Pong?

1. **Architecture Matters** - The original game loop had variable timestep issues and scattered state. This rebuild implements a **fixed-timestep game loop** and **centralized state management** from day one.

2. **Future-Proof Design** - Every architectural decision (ES6 modules, state serialization, input buffering) is made with **online multiplayer** in mind, even though that's not yet implemented.

3. **Learning Through Constraints** - By choosing vanilla JavaScript with no frameworks, every decision is explicit and every pattern is learned, not abstracted away.

4. **Quality Over Speed** - 4-6 hour estimated time budget, but willing to go deeper to get the physics right. Stage 2 alone included building a full collision test harness.

---

## 🎮 Try It Now

**[▶️ Play Live Demo](https://waynetellis.com/pong/)** | **[📖 View Source](https://github.com/footnote42/pong-redux)**

No installation required - runs directly in your browser!

---

## 📸 Screenshots

<div align="center">

### Landing Screen & Game Modes
![Landing Screen](assets/screenshots/01-landing-screen.png)

### Gameplay in Action
![Gameplay](assets/screenshots/02-gameplay-action.png)

### Settings
![Gameplay settings](assets/screenshots/03-settings-gameplay.png)

### Paddle and Ball Customisation (5 Paddle Styles, 4 Ball Styles)
![Custom settings](assets/screenshots/04-settings-paddle-custom.png)

### Rugby Mode
![Rugby mode](assets/screenshots/05-rugby-gameplay.png)

### Victory Screen
![Victory Screen](assets/screenshots/06-victory-screen.png)

### On a Phone
![Phone landing screen](assets/screenshots/07-phone-landing.png)

</div>

---

## What's Been Built (So Far)

### ✅ Stage 1: Core Rendering & Game Loop
- **Fixed-timestep game loop** using `requestAnimationFrame` with accumulator pattern (60Hz updates)
- Spiral of death protection (caps delta time on tab regain focus)
- Paddle factory functions with proper positioning
- Ball physics and rendering
- Clean ES6 module architecture

### ✅ Stage 2: Collision & Physics System
- **AABB (circle-rectangle) collision detection** with positional correction
- **Swept collision guard** to prevent high-speed tunneling
- **Paddle hit angle variation**:
  - Max deflection: **50°** (configurable, tuned for balance)
  - Center deadzone: **5%** (forgiving center hits)
  - Direction-aware reflection (preserves ball speed)
- **Corner-case handling**: simultaneous paddle+wall collisions, spawn-inside-paddle protection
- **Comprehensive test suite**:
  - Headless unit tests (`npm test` runs in Node.js)
  - Browser test suite with visual feedback
  - Interactive debug harness with live tuning sliders
  - GitHub Actions CI pipeline

**Key Achievement**: All collision tests pass. Physics feel tight and predictable.

### ✅ Stages 3-12 Complete
- ✅ Scoring & win conditions
- ✅ Pause system & input handling
- ✅ Landing screen & mode selection
- ✅ CPU opponent with 3 difficulty levels
- ✅ Settings menu with gameplay/audio tabs
- ✅ Paddle customization (4 styles, color picker)
- ✅ Ball customization (4 styles, trail & flash effects)
- ✅ Difficulty tweaks (speed presets, paddle size, endless mode)
- ✅ Sound effects system (Web Audio API, procedural synthesis)

### ✅ Stage 13: Visual Polish & Animations (Complete!)
- Screen transitions with smooth fade effects
- Button press animations (scale feedback)
- Score counter animations (lerp-based)
- Enhanced pause overlay with pulsing text
- Particle effects on collisions (wall & paddle hits)

### 🎯 Portfolio-Ready Features

#### 🎮 **Core Gameplay**
- ✨ Fixed-timestep game loop (60Hz, frame-rate independent)
- 🎯 Precise AABB collision detection with positional correction
- 🎾 Dynamic ball reflection (angle varies by paddle hit position)
- ⏸️ Pause system with smooth overlay animations
- 🏆 Configurable win conditions (5, 7, 11, 15, 21 points + endless mode)

#### 🤖 **Game Modes**
- 👤 **Single Player**: Face off against CPU opponents
  - 🟢 Easy - Beatable for casual play
  - 🟡 Medium - Challenging but fair
  - 🔴 Hard - Lightning-fast reactions
- 👥 **2-Player Local**: Classic couch multiplayer
  - Player 1: W/S keys
  - Player 2: Arrow keys
- 🏉 **Rugby Ball Mode** (v1.1.0)
  - Oval ball physics with dynamic spin mechanics
  - Rally combo system (1x → 5x multiplier)
  - Enhanced spin-based bounce physics (50% more dynamic than v1.1.0)
  - Visual ball rotation based on spin and velocity
  - Hybrid win conditions (target score OR time limit)
  - Arcade-style skill-based gameplay
  - Available in both 1P and 2P modes
  - Rugby high score, saved on the device and shown on the landing screen

#### 🎨 **Customization System**
- 🎨 **Paddle Styles**: Classic, Retro, Neon, Disco, Custom
  - 10 preset colors + custom color picker
  - Real-time style preview
- ⚡ **Ball Styles**: Classic, Retro, Glow, Soccer
  - Trail effect with configurable length
  - Collision flash effect
  - Dynamic particles on impact
- 🎚️ **Gameplay Tuning**:
  - Ball speed presets (Slow/Normal/Fast/Insane) + slider (0.5x-2.0x)
  - Paddle size adjustment (0.5x-1.5x)
  - Endless mode toggle

#### 🔊 **Sound System**
- 🎵 Procedural Web Audio API synthesis (no external assets)
- 5 distinct effects: Paddle hit, wall bounce, score, victory, UI click
- Volume control + mute toggle
- Smooth fade in/out

#### ⚙️ **Polish & UX**
- 💾 Settings persistence via localStorage
- 🎬 Smooth state transitions with fade effects
- ✨ Button press animations and visual feedback
- 📊 Animated score counters
- 🎆 Particle effects system
- 🎯 Responsive controls with zero input lag

### ✅ Mobile Rework (November 2026)
- Playable on a phone held sideways: Touch zones and Drag control for the paddles
- Menus rebuilt in HTML over the canvas, with Touch and Desktop layouts ([ADR 0001](docs/adr/0001-html-menus-over-canvas-two-layouts.md))
- Pause button, rotate prompt with auto-pause, sharp canvas on high-density screens
- Home-screen install and fullscreen on game start
- Served at [waynetellis.com/pong](https://waynetellis.com/pong/) and embedded as the site's Easter egg ([ADR 0002](docs/adr/0002-embed-contract-with-portfolio.md), [ADR 0003](docs/adr/0003-served-from-waynetellis-via-rewrite.md))
- Disco paddle style; paddle colours for every style

---

## Architecture Principles

### 1. Fixed-Timestep Game Loop
**Why it matters**: Prevents frame-rate dependent physics bugs. Critical for future network synchronization.

```javascript
// main.js:8-44
const TIMESTEP = 1000 / 60; // 16.67ms per update
let accumulator = 0;

function gameLoop(currentTime) {
  let deltaTime = currentTime - lastTime;
  deltaTime = Math.min(deltaTime, 250); // Spiral of death protection
  accumulator += deltaTime;

  while (accumulator >= TIMESTEP) {
    updateGame(TIMESTEP); // Fixed 60Hz physics
    accumulator -= TIMESTEP;
  }

  render();
  requestAnimationFrame(gameLoop);
}
```

### 2. Centralized Game State
**Why it matters**: Single source of truth. State is serializable for debugging and future networking.

All game entities (paddles, ball, scores) live in one object (`game-state.js`). No scattered globals.

### 3. Separation of Concerns
**Module structure**:
- `main.js` - Entry point, game loop orchestration
- `game-state.js` - State management, update logic
- `paddle.js` - Paddle entity and movement
- `ball.js` - Ball physics, serving, bounce angle computation
- `collision.js` - AABB detection and positional correction
- `renderer-core.js`, `renderer-game.js`, `renderer-confetti.js` - Canvas drawing of gameplay and victory confetti (separate from logic)
- `screens.js`, `screen-*.js`, `settings-model.js`, `environment.js` - HTML menus over the canvas (see below)
- `fullscreen.js`, `touch.js`, `rotate.js` - Touch layout: fullscreen request, drag control, rotate prompt
- `input.js` - Keyboard event buffering

**Rule**: No object allocation inside the game loop. Reuse objects to prevent GC spikes.

### 4. Test-Driven Physics
**Philosophy**: Collision bugs are expensive. Build test infrastructure early.

The collision system has:
- **7 headless unit tests** covering normal hits, edge cases, tunneling prevention
- **Browser test suite** with visual pass/fail indicators
- **Interactive debug harness** with configurable parameters (max bounce angle, center deadzone, swept guard toggles)

This lets us refactor physics confidently without breaking gameplay feel.

### 5. Menus Are HTML Over the Canvas
The canvas draws gameplay only; menus are HTML laid over it ([ADR 0001](docs/adr/0001-html-menus-over-canvas-two-layouts.md)). The landing, pause, victory and settings screens are all HTML.

- **One set of screens, two layouts.** `environment.js` marks `<html data-layout="touch|desktop">` from the input type (`pointer: coarse` / `hover: none`), never the width. The Touch layout fills the screen, thumb-first; the Desktop layout sits inside the canvas frame and scales with it.
- **Embedded or Standalone.** `environment.js` also marks `<html data-context="embedded|standalone">`. Anything with the class `standalone-only` (the link back to waynetellis.com) is hidden when Pong runs inside the portfolio's iframe ([ADR 0002](docs/adr/0002-embed-contract-with-portfolio.md)).
- **Screens.** Each screen is an element with `data-screen="<name>"` in `index.html` and a mount function registered in `screens.js`. `activeScreen(state)` is the one place that decides which screen shows; the game loop calls `sync()` each frame.
- **Landing screen controls.** Tap or click a Game mode or the settings gear. Keyboard: `1` vs CPU, `2` or `Enter` 2 Players, arrow keys to move between Game modes and `Enter`/`Space` to start the focused one, `Tab` for settings.
- **Settings panel controls.** Native buttons, radios, switches and sliders in tabs (Gameplay, Custom, Rugby in Rugby mode, Audio, About); thumb-sized (44px) in the Touch layout, scrolling inside a landscape phone. It opens from the landing gear, the pause overlay's Settings button and `Tab`, over the landing screen, the pause or play. It closes with `Esc`, `Tab` (when focus is outside the panel; inside, `Tab` moves between controls), the close button, or a tap outside the panel. `1`/`2`/`3` set the difficulty while it is open. Changes go through the `game-state.js` setters via `settings-model.js`, so saved values are unchanged.

---

## Running the Game

### Play the Game
No build system required. Serve the project locally:

```bash
# Option 1: http-server (recommended)
npx http-server .

# Option 2: serve
npx serve .

# Option 3: VS Code Live Server
# Install "Live Server" extension, then right-click index.html → "Open with Live Server"
```

Then open `http://localhost:8080` (or whatever port is shown) and visit `index.html`.

**Controls**:
- **Player 1**: W (up), S (down)
- **Player 2**: Arrow Up, Arrow Down
- **Pause**: P or ESC

### Run Tests

```bash
# Headless collision tests (Node.js)
npm test
# or directly:
node test/run_collision_tests.mjs

# Browser tests (visual feedback)
# Serve the project, then open:
# - test/collision.unit.html (automated suite)
# - test/collision-debug.html (interactive debug harness)
```

**Debug Harness Features**:
- Toggle positional correction on/off
- Toggle swept collision guard
- Adjust max bounce angle (0-90°)
- Adjust center deadzone (0-50%)
- Live visual feedback of collision geometry

---

## End-to-End Tests

`npm install`, `npx playwright install chromium webkit`, then `npx playwright test` (set `PORT=8109` to serve on another port).

Three projects run: `desktop` (Desktop Chrome), `android` (Pixel 7, landscape, Chromium) and `iphone` (iPhone 14, landscape, WebKit). Run one on its own:

```
npx playwright test --project=android
npx playwright test --project=iphone
npx playwright test --project=desktop
```

Spec files in `tests/e2e/` pick their projects by name:

| Name | Runs on |
|------|---------|
| `*.spec.js` | desktop only |
| `*.mobile.spec.js` | android and iphone only |
| `*.smoke.spec.js` | all three |

## Technical Highlights

### Ball Reflection Algorithm
Bounce angle varies based on where the ball hits the paddle:

```javascript
// ball.js:52-60
function computeBounceAngle(ballY, paddleY, paddleHeight, direction) {
  const offset = ballY - paddleY;
  const normalized = offset / (paddleHeight / 2); // -1 to 1

  // Apply center deadzone (5% = ±0.05)
  const adjustedNorm = Math.abs(normalized) < 0.05 ? 0 : normalized;

  const maxDeflection = 50 * (Math.PI / 180); // 50 degrees in radians
  const angle = adjustedNorm * maxDeflection;

  return { x: Math.cos(angle) * direction, y: Math.sin(angle) };
}
```

**Design choice**: Center deadzone makes the game more forgiving. Without it, perfectly centered hits can feel unpredictable.

### Collision Detection with Positional Correction

```javascript
// collision.js:8-32
export function detectBallPaddleCollision(ball, paddle) {
  // Find closest point on rectangle to circle center
  const closestX = Math.max(paddle.x - paddle.w/2,
                            Math.min(ball.x, paddle.x + paddle.w/2));
  const closestY = Math.max(paddle.y - paddle.h/2,
                            Math.min(ball.y, paddle.y + paddle.h/2));

  const dx = ball.x - closestX;
  const dy = ball.y - closestY;
  const distSq = dx*dx + dy*dy;

  if (distSq < ball.radius * ball.radius) {
    // Collision! Apply positional correction to prevent sticking
    const dist = Math.sqrt(distSq);
    const overlap = ball.radius - dist;

    if (dist > 0) {
      ball.x += (dx / dist) * overlap; // Push ball out
    }
    return true;
  }
  return false;
}
```

**Why positional correction matters**: Without it, the ball "sticks" to the paddle for multiple frames. By explicitly moving the ball out of penetration, we ensure clean bounces.

### Swept Collision Guard (Tunneling Prevention)

```javascript
// game-state.js:42-44
const maxDist = Math.abs(ball.vx * deltaTime / 1000);
if (Math.abs(ball.x - leftPaddle.x) < leftPaddle.w / 2 + ball.radius + maxDist) {
  // Only check collision if ball is near paddle (prevents tunneling)
}
```

**Problem**: At high speeds, the ball can move more than its diameter in one frame, passing through the paddle between updates.

**Solution**: Guard collision checks with distance-based proximity test. If the ball could potentially overlap in this frame, check collision. Otherwise skip.

---

## Design Decisions & Tradeoffs

### Why Vanilla JS Instead of a Framework?
- **Learning goal**: Understand every line, don't abstract away game loop patterns
- **Simplicity**: No build step, no dependency management, no framework churn
- **Future flexibility**: Easy to add Socket.io for multiplayer without refactoring core logic
- **Performance**: Zero framework overhead, direct Canvas API calls

### Why AABB (Circle-Rectangle) Over Circle-Circle?
- **Paddles are rectangular**: AABB matches the visual representation
- **Simpler math**: Closest-point algorithm is more intuitive than dual-circle intersections
- **Good enough**: The game feels fair and responsive

### Why Fixed Timestep?
- **Determinism**: Physics behave identically at 30fps, 60fps, or 144fps
- **Future-proof**: Required for client-side prediction and server reconciliation in online play
- **Industry standard**: Every serious game engine uses fixed timestep for physics

**Tradeoff**: Slightly more complex loop logic (accumulator pattern) vs. naive `deltaTime` scaling.

---

## Project Structure

```
pong-redux/
├── index.html              # Entry point
├── styles.css              # Minimal styling
├── src/
│   ├── main.js             # Game loop (fixed timestep, 60Hz)
│   ├── game-state.js       # Centralized state & update logic
│   ├── paddle.js           # Paddle entity factory
│   ├── ball.js             # Ball physics & serving
│   ├── collision.js        # AABB collision + correction
│   ├── renderer-*.js       # Canvas drawing (gameplay, victory confetti)
│   ├── screens.js          # HTML overlay screens: which one shows, and when
│   ├── screen-landing.js   # Landing screen: Game modes and settings gear
│   ├── screen-pause.js     # Pause screen and HUD pause button
│   ├── screen-victory.js   # Victory screen: Play Again, Main Menu
│   ├── screen-settings.js  # Settings panel: tabs of native controls
│   ├── settings-model.js   # Settings -> game-state setters (tabs, ranges, formats)
│   ├── environment.js      # Touch/Desktop layout, Embedded/Standalone
│   ├── fullscreen.js       # Fullscreen request on game start (Touch)
│   ├── touch.js            # Touch zones and Drag control
│   ├── rotate.js           # Rotate prompt auto-pause
│   └── input.js            # Keyboard and canvas pointer input
├── test/
│   ├── run_collision_tests.mjs  # Headless Node.js tests
│   ├── collision.unit.html      # Browser test suite
│   └── collision-debug.html     # Interactive debug harness
├── .github/
│   └── workflows/               # GitHub Actions: tests, and deploy to GitHub Pages
├── README.md               # You are here
├── docs/adr/               # Architecture decision records
├── CHANGELOG.md            # Release history
└── CLAUDE.md               # Project instructions for Claude Code
```

**Key files for understanding the codebase**:
1. **[CLAUDE.md](CLAUDE.md)** - Architectural overview, implementation patterns, debugging tips
2. **[docs/adr/](docs/adr/)** - Why the menus are HTML, and how the game lives inside waynetellis.com
3. **[CHANGELOG.md](CHANGELOG.md)** - What changed in each release

The original requirements document (TRD) and 16-stage build plan are kept outside this repo.

---

## Learning Outcomes (So Far)

### Technical
- **Fixed-timestep game loops**: Understood accumulator pattern and spiral of death protection
- **Collision geometry**: Implemented AABB detection with swept collision guards
- **Test-driven gamedev**: Built test harness before finalizing physics tuning
- **Module boundaries**: Kept rendering, physics, and input cleanly separated

### Workflow
- **"Vibe Coding"**: Used Claude for architecture decisions, Copilot for implementation, manual tuning for game feel
- **Test infrastructure ROI**: Debug harness paid for itself immediately—caught 3 edge cases in first session
- **Documentation discipline**: Writing CLAUDE.md and TRD.md upfront made AI collaboration more effective

### Game Design
- **Center deadzone matters**: 5% deadzone made the game feel fair vs. frustrating
- **Max bounce tuning**: 50° feels balanced between control and excitement (vs. 60° which felt chaotic)
- **Swept collision**: Essential at any ball speed above 400px/s

---

## What Makes This Different from Other Pong Clones

1. **Architecture for scale**: Built from day one with online multiplayer in mind (state serialization, fixed timestep, input buffering) - even though multiplayer isn't implemented, the foundation is ready.

2. **Test-first physics**: Most Pong clones tweak collision until it "feels right." This project has automated tests, visual debug harness, and comprehensive edge-case handling.

3. **Documented learning journey**: [CHANGELOG.md](CHANGELOG.md) and the [decision records](docs/adr/) capture the complete thought process, not just the final code.

4. **No shortcuts on fundamentals**: Implemented proper fixed-timestep loop, positional correction, swept collision detection, and animation system—patterns you'd find in commercial game engines.

5. **Production-ready polish**: Extensive customization (paddles, balls, difficulty), procedural sound system, smooth animations, particle effects, and comprehensive testing - all with solid 60fps performance.

---

## Project Status & Roadmap

**🎉 v1.0.0 Released - Portfolio Ready!**

High-level progress against the original 16-stage plan:

**Phase 1: Core Mechanics** (Stages 1-4) - **✅ COMPLETE**
- ✅ Rendering & game loop (fixed-timestep, 60Hz)
- ✅ Collision & physics (AABB with positional correction)
- ✅ Scoring & win conditions (configurable)
- ✅ Pause & input polish

**Phase 2: Game Modes** (Stages 5-7) - **✅ COMPLETE**
- ✅ Landing screen & mode selection
- ✅ AI opponent (1-player mode with 3 difficulties)
- ✅ Instructions & help system (first-time overlay)

**Phase 3: Customization** (Stages 8-11) - **✅ COMPLETE**
- ✅ Settings menu foundation (tabbed interface)
- ✅ Paddle styles & colors (4 styles + custom colors)
- ✅ Ball effects & trails (4 styles + configurable effects)
- ✅ Difficulty tuning sliders (speed, size, endless mode)

**Phase 4: Polish** (Stages 12-16) - **✅ COMPLETE**
- ✅ Sound effects (Web Audio API - 5 procedural effects)
- ✅ Visual polish & animations (transitions, particles, lerping)
- ⏭️ Stats tracking (postponed - not required for v1.0.0)
- ✅ Final testing & deployment (comprehensive testing, GitHub Pages)
- ✅ Documentation & portfolio prep (screenshots, blurbs, v1.0.0 release)

**Phase 5: Mobile** (November 2026) - **✅ COMPLETE**
- ✅ Touch controls, HTML menus, home-screen install (see Mobile Rework above)

**Future Enhancements** (optional, post-v1.0.0):
- Stats tracking & scoreboard (Stage 14; the Rugby high score is the first piece)
- Online multiplayer (architecture already supports it)
- Leaderboards & cloud sync
- Additional customization options

---

## Contributing & Feedback

This is a **personal learning project**, but feedback on architecture decisions, physics tuning, or test coverage is welcome!

**Interesting areas for discussion**:
- Is the center deadzone too large/small? (Currently 5%)
- Should max bounce angle be user-configurable in settings? (Currently hardcoded 50°)
- Better ways to structure game state for future networking?
- Test coverage gaps in the collision system?

Open an issue or PR if you spot bugs, physics edge cases, or have suggestions for the AI implementation (Stage 6).

---

## License

MIT License ([LICENSE](LICENSE)) - Feel free to learn from, fork, or build upon this code.

**Attribution appreciated but not required.** If you use the collision detection algorithm or test harness setup in your own projects, a link back would be cool!

---

## Acknowledgments

- **Original Pong** (Atari, 1972) - Still the best example of "simple to learn, hard to master". PONG is a trademark of Atari Interactive, Inc. This project is not affiliated with or endorsed by Atari.
- **Game Programming Patterns** (Robert Nystrom) - Fixed timestep pattern reference
- **MDN Web Docs** - Canvas API and Web Audio documentation
- **Claude & GitHub Copilot** - AI pair programming tools used throughout development
- **Wayne's Prior Pong Clone** - The "v1" this project improves upon

---

**Current Status**: Mobile rework complete ✅
**Last Updated**: 2026-12-11
