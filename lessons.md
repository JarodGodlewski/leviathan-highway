# LEVIATHAN HIGHWAY: LESSONS LOG

- L001: Translate raw game-feel feedback into 3 terse AAA physics/combat parameters before writing code.
- L002: Never use em-dashes in documentation or reports; tag all technical claims as [verified by test], [measured], or [inferred].
- L003: Freeze contracts/ with zero `any` and pass `tsc --noEmit` before fanning out parallel workers.
- L004: Enforce zero heap allocations inside 60Hz FixedTick hot update loops via pre-allocated structs and ring buffers.
- L005: Intercept browser `F5` with `event.preventDefault()` and expose an on-screen fallback toggle for the Runtime Tweak Panel.
- L006: Set `allowedHosts: true` under Vite 6 `server` and `preview` so remote mobile preview proxies do not fail with HTTP 403.
- L007: Use pointerId-isolated dual-stick touch input, context-sensitive mobile action clusters, `100dvh` safe-area HUD clearance, and procedural Three.js `CanvasTexture` PBR maps with grounded contact shadows.
- L008: Route implementation and routine subagent tasks to `Model: 'flash'` or `'flash_lite'` (and Claude Sonnet 5.5 when `/swarm` or Orchestrator executor is configured), reserving heavy Gemini models strictly for planning and architectural decisions.
- L009: Render linear HDR scene geometry once into a `HalfFloatType` + `DepthTexture` target (`NoToneMapping`), run contact shadows, aerial perspective, reprojected TAA, velocity blur, and HDR bloom in linear space, and apply AgX/ACES tone mapping plus sRGB conversion strictly once in the output pass.
