# LEVIATHAN HIGHWAY: LESSONS LOG

- L001: Translate raw game-feel feedback into 3 terse AAA physics/combat parameters before writing code.
- L002: Never use em-dashes in documentation or reports; tag all technical claims as [verified by test], [measured], or [inferred].
- L003: Freeze contracts/ with zero `any` and pass `tsc --noEmit` before fanning out parallel workers.
- L004: Enforce zero heap allocations inside 60Hz FixedTick hot update loops via pre-allocated structs and ring buffers.
- L005: Intercept browser `F5` with `event.preventDefault()` and expose an on-screen fallback toggle for the Runtime Tweak Panel.
- L006: Set `allowedHosts: true` under Vite 6 `server` and `preview` so remote mobile preview proxies do not fail with HTTP 403.
- L007: Use pointerId-isolated dual-stick touch input, context-sensitive mobile action clusters, `100dvh` safe-area HUD clearance, and procedural Three.js `CanvasTexture` PBR maps with grounded contact shadows.
