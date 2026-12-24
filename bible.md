# LEVIATHAN HIGHWAY: CANONICAL DESIGN & ARCHITECTURE BIBLE

## 1. Core Identity
**Title:** Leviathan Highway
**Setting:** The Shattered Gulf
**Genre:** Open-world action-RPG crime and vehicular-hunting sandbox
**Doctrine:** Prime x xQc x Poteto Swarm Protocol (greybox feel at 60 FPS before polish, strict frozen contracts before fan-out, zero heap allocations inside hot loops, live F5 tuning on Day 1)

## 2. Creative Pillars: The Shattered Gulf

### A. Dual-Biome Seamless World
Highway spline loop (`loopLength = 4800m`) connects two distinct biomes with zero loading screens:
- **Isla Vice (`s in [0, 1200)` and wrap `[4400, 4800)`):** Inside the monumental Sea-Wall Harpoon Gate (`s = 1200`). Sun-bleached neon coastal metropolis, flooded causeways, cartel penthouses, laundering fronts, and bioluminescent mangrove bayous. Hosts the **CloutBleed** witness ecosystem and **6-Star Heat Matrix**:
  - `1 Star`: Corrupt Vice PD
  - `2 Stars`: Spike Strips & Bayou Airboats
  - `3 Stars`: Cartel Hit-Squads
  - `4 Stars`: Corporate War-Rig Interceptors
  - `5 Stars`: Mutagen Hunter Kill-Teams
  - `6 Stars`: Full Sea-Wall Harpoon Lockdown
- **The Salt Trench (`s in [1200, 4400)`):** Beyond the Sea-Wall. Drained abyssal seabed of bleached coral canyons, supertanker graveyards, sunken interstate viaducts, petrol-cult strongholds, and 120-MPH Ichor-Tanker convoys. Dynamic **Rift-Hurricanes** reduce lateral tire friction, apply crosswind vectors, drop visibility, emit lightning flashes, and amplify apex monster aggression.

### B. Dual Protagonists & Zero-Frame Hot-Swap
- **Vane (The Rift-Stalker):** Chemically spliced monster hunter.
  - **Forensic Witch-Sight (`V`):** Exposes pheromone trails, electro-mucus, carapace gouges, and ichor manifests at the mangrove sea-wall wreck.
  - **Alchemy & Toxicity:** Brew Grounding Decoction (`70%` Voltaic damage resistance) and apply Thermite Harpoon Oil / Voltaic Bane Oil. Crossing `75%` Toxicity triggers **Berserk** (`hudWarpIntensity` ramp, damage multiplier boost, steady HP bleed floored at `1` HP).
  - **4 Bio-Occult Signs:**
    1. `ARC_SNAP` (`1`): EM interrupt converting monster telegraphs into `STAGGERED`.
    2. `SLAG_FLARE` (`2`): Armor-melting cone raising beast damage multiplier to `1.4x` and damaging nearby convoy armor plate integrity.
    3. `KINETIC_WARD` (`3`): Grants kinetic barrier charge absorbing `80%` of the next incoming hit.
    4. `SIREN_HEX` (`4`): Faction frenzy causing nearby cartel escorts and apex beasts to attack each other.
  - **Melee & Defense:** 3-step combo (`LIGHT_1 -> LIGHT_2 -> HEAVY_3`), millisecond i-frame dodge roll (`50ms` to `300ms` inside `480ms` roll), directional parry (`0ms` to `220ms`), input buffering (`150ms`), coyote time (`120ms`), and dismemberment severing the Voltaic Acid Gland into a Rig Trophy Mount.
- **Lux (The Wheelman & Fixer):** Ex-cartel getaway driver and ordnance engineer. Pacejka lateral drift handling, handbrake rear-grip modulation, Nitro-Ichor supercharger, precision harpoon targeting, and convoy sabotage.
- **Instant Hot-Swap (`TAB`):** Flips `activeProtagonist` in `0` ticks. Swapping `LUX -> VANE` within `32m` of the lead Ichor-Tanker launches Vane into a roof-boarding vault (`0.35s`) onto the moving tanker deck while AI Lux takes over the Fury-Rig in circling overwatch (`+14m` lateral offset, matching speed, sniper chip shots every `2.5s`).

### C. The Fury-Rig
- 4-wheel spring-damper suspension with live mode switching (`ASPHALT` low ride / stiff vs `CORAL_DUNE` high ride / compliant).
- Pacejka Magic Formula lateral slip curve: `Fy = mu * Fz * D * sin(C * atan(B * alpha))`, multiplied by weather `lateralGripMult` and handbrake rear grip factor.
- Physics-constrained Harpoon Winch: latches moving convoy armor plates (`LATCHED_PLATE`), apex beasts (`LATCHED_BEAST`), or highway pillars (`LATCHED_PILLAR`). Applies spring-damper tension force and cross-product yaw torque to both bodies. Exceeding `armorPlateBreakForceN` (scaled down effectively via `thermiteBreakMult` when Thermite Oil is active) rips the armor plate off with outward impulse and hitstop frames.
- Apex Trophy Mount: severing the Kraken-Hound gland mounts `KRAKEN_HOUND_HEAD`, terrifying low-tier cartel escorts and slowing their aggression.

### D. Interlocking Vertical Slice: The Seven-Mile Causeway Job
1. **Act I (`ACT1_FORENSIC_PREP`):** Inspect Sea-Wall wreck (`s = 1115`) with Witch-Sight, diagnose *Voltaic Kraken-Hound* spoor, brew Grounding Decoction, apply Thermite/Voltaic Oils, swap to Lux to intercept.
2. **Act II (`ACT2_HURRICANE_INTERCEPT` -> `ACT2_ROOF_DUEL`):** Chase the armored Ichor-Tanker convoy into the Salt Trench Rift-Hurricane, harpoon-rip at least 1 armor plate, hot-swap onto the moving roof, slay/sever the Kraken-Hound before Toxicity redlines, hijack the tanker.
3. **Act III (`ACT3_CLOUT_GETAWAY` -> `ACT3_MORAL_CHOICE`):** Escape across the Isla Vice Neon Causeway under 4-Star Heat while NPCs stream the chase on CloutBleed. Deliver the payload to one of three factions:
   - `CARTEL_SYNDICATE`: Cartel power rises, ordnance prices drop, Clout Heat increases, monsters migrate inward.
   - `REFUGEE_COMMUNE`: Commune stability rises, Clout Heat multiplier drops, modest cash chips.
   - `VICE_NIGHTCLUB`: Nightclub chips surge for Reef-Bones, cartel pressure rises, higher scrutiny.
4. **Reef-Bones Metagame (`B`):** High-stakes 3-dice monster-tooth totem wager game (`KRAKEN_FANG`, `SIREN_SCALE`, `ABYSSAL_SKULL`) funded by stolen cartel chips.

## 3. Engineering Doctrine & Performance Budgets
- **Fixed Timestep:** `FIXED_HZ = 60`, `FIXED_DT = 1 / 60`, `FIXED_DT_MS = 1000 / 60`.
- **Frame Budget:** `< 16.6ms` target per frame (zero heap allocations inside `step*System` hot loops).
- **Zero Untyped Holes:** Strict TypeScript (`noImplicitAny`, zero `any`, zero empty `catch` blocks).
- **F5 Live Tweak Panel:** Browser reload suppressed via `event.preventDefault()`; exposes every `TuningConfig` scalar with instant apply, reset, and one-click JSON `Export to Config`.

## 4. Wave 1 Swarm Ownership Matrix

| Worker | Owned Directory | Primary Responsibility | Forbidden Paths |
| :--- | :--- | :--- | :--- |
| `worker-rig` | `src/rig/` | 4-wheel Pacejka rig physics, harpoon winch torque/rip, AI overwatch wheelman | Outside `src/rig/` |
| `worker-stalker` | `src/stalker/` | Vane melee/combo/parry/i-frame dodge, Alchemy/Toxicity, 4 Bio-Signs, hot-swap & NaN-safe camera | Outside `src/stalker/` |
| `worker-convoy-beast` | `src/convoy-beast/` | Seamless highway spline, dynamic hurricane weather, convoy tankers/plates, roof-boarding, Kraken-Hound AI | Outside `src/convoy-beast/` |
| `worker-tweak-hud` | `src/tweak-hud/` | Diegetic HUD, CloutBleed feed, 6-Star Heat Director, F5 Tweak Panel & JSON export, Reef-Bones UI | Outside `src/tweak-hud/` |

## 5. Wave 2 Interrogator Gates
1. **Static Audit:** Zero `any`, zero empty `catch`, zero per-tick allocations in hot `step*System` files.
2. **I-Frame Proof:** Early dodge takes landing damage, on-time dodge takes `0` damage (`PERFECT_DODGE`), late dodge takes pre-roll damage.
3. **Harpoon Proof (>80 mph):** Latches moving tanker plate at `>80 mph`, applies yaw torque to both bodies, detaches plate above break force.
4. **Hot-Swap & Camera Proof:** `0`-tick control handoff at `>105 mph` with immediate AI takeover and `Number.isFinite` camera vectors over 600 frames.
5. **Frame Budget Proof:** 1,800 full `stepWorldFixedTick` ticks with `p99 < 16.6ms`.

## 6. Wave 4: Three.js Max 3D Overhaul & Mobile Playability
- **Renderer (`src/render/`):** Procedural `CanvasTexture` PBR maps (`proceduralTextures.ts`), sunset-to-hurricane sky dome, ocean/coral environment & landmarks (`worldEnvironment.ts`), articulated Fury-Rig/Vane/Tanker/Kraken-Hound 3D meshes with grounded contact shadows (`entityModels.ts`), zero-alloc `InstancedMesh` tire smoke, sparks, lightning bolts, and tension-colored harpoon cable (`vfxPool.ts`). Dynamic DPR cap (`1.5x` mobile / `2.0x` desktop, stepping to `1.0x` if rolling `perfFrameMs > 24ms`).
- **Mobile Multi-Touch (`src/mobile/`):** `pointerId`-isolated dual-stick touch system with radial deadzone, center-canvas camera orbit, and live context-switching right action clusters (`LUX` driving vs `VANE` combat + Bio-Signs + `SWAP`), plus responsive `100dvh` safe-area HUD and scrollable drawers (`src/tweak-hud/`).
- **Proxy Config:** `server.allowedHosts: true` and `preview.allowedHosts: true` in `vite.config.ts` for remote mobile preview hosting.

## 7. Wave 5: AAA HDRI, PBR & Linear HDR Post-Processing Pipeline
- **Contracts (`src/render/renderContracts.ts`):** Freezes `GraphicsPipelineSettings` (`AUTO` / `ULTRA` / `HIGH` / `MEDIUM`, `AGX` / `ACES`), full `ProceduralTexturePack` (`map`, `normalMap`, `roughnessMap` across 8 material families), and 8-sample Halton `(2, 3)` jitter for TAA.
- **HDRI Image-Based Lighting (`src/render/hdriEnvironment.ts`):** Procedural `256x128` floating-point equirectangular panoramas (**Isla Vice Sunset-Neon** and **Salt Trench Rift-Hurricane**) prefiltered via `THREE.PMREMGenerator` into GGX specular cubemaps modulating `scene.environment` and `scene.environmentIntensity`.
- **Linear HDR Post-Processing (`src/render/postProcessing.ts`):** Single geometry pass into `HalfFloatType` + `DepthTexture` (`NoToneMapping`), followed by screen-space contact shadows/micro-AO, height-layered Rayleigh/Mie aerial perspective, depth-reconstructed velocity motion blur, `3x3`-clamped reprojected TAA, half-res thresholded HDR bloom, Contrast-Adaptive Sharpening, radial chromatic aberration, single-pass AgX/ACES tone mapping, optical vignette, anti-banding dither, and linear-to-sRGB output.
- **Consistent PBR Materials:** Every world structure, road, ocean surface, vehicle, character, monster, and VFX plume uses physical normal/roughness maps, GGX IBL reflections, dynamic contact shadows, and texel-snapped `PCFSoftShadowMap` directional shadows.
- **Model Routing:** Implementation subagents run on `Model: "flash"` / `"flash_lite"` (leaving heavy Gemini models for architecture and planning; Orchestrator / `/swarm` allows Claude Sonnet 5.5 executor routing when selected).
