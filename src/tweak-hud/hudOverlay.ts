import {
  clamp,
  vec3Distance,
  type BioSignId,
  type CausewayOutcome,
  type QuestPhase,
  type TotemId,
  type WorldState
} from '../../contracts';
import { createF5TweakPanel } from './f5TweakPanel';
import {
  formatReefBonesHand,
  playReefBonesTotem,
  rollReefBonesRound,
  settleReefBonesRound
} from './reefBonesGame';

export interface HudCallbacks {
  onHotSwap: () => void;
  onQuickPrep: () => void;
  onJumpAct: (act: 1 | 2 | 3) => void;
  onCommitMoralChoice: (outcome: 'CARTEL_SYNDICATE' | 'REFUGEE_COMMUNE' | 'VICE_NIGHTCLUB') => void;
  onToggleMute: () => boolean;
  onResumeAudio: () => void;
  onToggleTouchMode?: () => boolean;
  onCycleGraphicsQuality?: () => string;
}

export interface HudController {
  update: (world: WorldState) => void;
  toggleTweakPanel: (forceOpen?: boolean) => void;
  toggleReefBones: (forceOpen?: boolean) => void;
  dispose: () => void;
}

interface SignPillRef {
  id: BioSignId;
  maxKey: 'signCooldownArcSnapSec' | 'signCooldownSlagFlareSec' | 'signCooldownKineticWardSec' | 'signCooldownSirenHexSec';
  label: string;
  el: HTMLDivElement;
  cdEl: HTMLDivElement;
  barEl: HTMLDivElement;
  lastCdText: string;
  lastCooling: boolean;
}

interface CloutRowRef {
  el: HTMLDivElement;
  handleEl: HTMLSpanElement;
  statEl: HTMLSpanElement;
  captionEl: HTMLDivElement;
  lastSig: string;
}

const SIGN_SPECS: ReadonlyArray<{
  keyNum: string;
  id: BioSignId;
  label: string;
  maxKey: 'signCooldownArcSnapSec' | 'signCooldownSlagFlareSec' | 'signCooldownKineticWardSec' | 'signCooldownSirenHexSec';
}> = [
  { keyNum: '1', id: 'ARC_SNAP', label: 'ARC-SNAP', maxKey: 'signCooldownArcSnapSec' },
  { keyNum: '2', id: 'SLAG_FLARE', label: 'SLAG-FLARE', maxKey: 'signCooldownSlagFlareSec' },
  { keyNum: '3', id: 'KINETIC_WARD', label: 'K-WARD', maxKey: 'signCooldownKineticWardSec' },
  { keyNum: '4', id: 'SIREN_HEX', label: 'SIREN-HEX', maxKey: 'signCooldownSirenHexSec' }
];

function formatCompactViewers(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1)}K`;
  }
  return String(Math.round(count));
}

function formatActLabel(phase: QuestPhase): string {
  switch (phase) {
    case 'ACT1_FORENSIC_PREP':
      return 'ACT 1';
    case 'ACT2_HURRICANE_INTERCEPT':
    case 'ACT2_ROOF_DUEL':
      return 'ACT 2';
    case 'ACT3_CLOUT_GETAWAY':
    case 'ACT3_MORAL_CHOICE':
      return 'ACT 3';
    case 'COMPLETE_FREE_ROAM':
      return 'FREE';
  }
}

function formatPostureTag(world: WorldState): string {
  if (world.activeProtagonist === 'LUX') {
    return world.lux.inRig ? 'DRIVER' : 'OVERWATCH';
  }
  switch (world.stalker.posture) {
    case 'IN_RIG':
      return 'IN RIG';
    case 'ON_FOOT':
      return 'ON FOOT';
    case 'VAULTING_TO_ROOF':
      return 'VAULTING';
    case 'BOARDED_ROOF':
      return 'ROOF DUEL';
  }
}

function formatAlchemyLabel(raw: string): string {
  if (raw === 'NONE') return 'NONE';
  return raw.replace(/_DECOCTION$/, '').replace(/_OIL$/, '').replace(/_/g, ' ');
}

function isEditableKeyTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'TEXTAREA') return true;
  if (tag === 'INPUT') {
    const inp = target as HTMLInputElement;
    return inp.type !== 'range' && inp.type !== 'button';
  }
  return target.isContentEditable;
}

function isolateHudInteraction(el: HTMLElement): void {
  const stop = (e: Event): void => {
    e.stopPropagation();
  };
  el.addEventListener('pointerdown', stop);
  el.addEventListener('touchstart', stop, { passive: true });
  el.addEventListener('touchmove', stop, { passive: true });
  el.addEventListener('wheel', stop, { passive: true });
}

function isHarpoonTargetInRange(world: WorldState): boolean {
  const maxRange = world.tuning.harpoonMaxRangeM;
  if (world.beast.state !== 'DORMANT_SPOOR' && world.beast.state !== 'SLAIN_HARVESTABLE') {
    if (vec3Distance(world.rig.pos, world.beast.pos) <= maxRange) {
      return true;
    }
  }
  for (let i = 0; i < world.convoy.length; i++) {
    const v = world.convoy[i];
    if (v.disabled || v.hijacked) continue;
    for (let p = 0; p < v.plates.length; p++) {
      const plate = v.plates[p];
      if (!plate.detached && vec3Distance(world.rig.pos, plate.worldPos) <= maxRange) {
        return true;
      }
    }
  }
  return false;
}

export function mountHudAndTweakUI(world: WorldState, callbacks: HudCallbacks): HudController {
  const existing = document.getElementById('leviathan-hud-root');
  if (existing) {
    existing.remove();
  }

  const root = document.createElement('div');
  root.id = 'leviathan-hud-root';

  // Toxicity Berserk Vignette
  const vignette = document.createElement('div');
  vignette.id = 'hud-toxicity-vignette';
  root.appendChild(vignette);

  // ---------------- TOP BAR ----------------
  const topBar = document.createElement('header');
  topBar.id = 'hud-top-bar';
  topBar.className = 'lh-card';

  const topLeft = document.createElement('div');
  topLeft.className = 'lh-top-left';

  const protagonistEl = document.createElement('div');
  protagonistEl.id = 'hud-protagonist';
  const protagonistNameEl = document.createElement('span');
  protagonistNameEl.textContent = world.activeProtagonist;
  const postureTagEl = document.createElement('span');
  postureTagEl.className = 'lh-posture-tag';
  postureTagEl.textContent = formatPostureTag(world);
  protagonistEl.appendChild(protagonistNameEl);
  protagonistEl.appendChild(postureTagEl);

  const objectiveWrap = document.createElement('div');
  objectiveWrap.id = 'hud-objective-wrap';
  const actBadgeEl = document.createElement('span');
  actBadgeEl.id = 'hud-act-badge';
  actBadgeEl.textContent = formatActLabel(world.quest.phase);
  const objLines = document.createElement('div');
  objLines.className = 'lh-objective-lines';
  const objTextEl = document.createElement('div');
  objTextEl.id = 'hud-objective-text';
  const subObjTextEl = document.createElement('div');
  subObjTextEl.id = 'hud-sub-objective-text';
  objLines.appendChild(objTextEl);
  objLines.appendChild(subObjTextEl);
  objectiveWrap.appendChild(actBadgeEl);
  objectiveWrap.appendChild(objLines);

  topLeft.appendChild(protagonistEl);
  topLeft.appendChild(objectiveWrap);

  const topControls = document.createElement('nav');
  topControls.className = 'lh-top-controls';
  topControls.setAttribute('aria-label', 'HUD Quick Controls');

  const mkTopBtn = (id: string, label: string, extraClass = ''): HTMLButtonElement => {
    const b = document.createElement('button');
    b.type = 'button';
    b.id = id;
    b.className = extraClass ? `lh-btn ${extraClass}` : 'lh-btn';
    b.textContent = label;
    return b;
  };

  const btnAct1 = mkTopBtn('btn-act-1', 'ACT 1');
  const btnAct2 = mkTopBtn('btn-act-2', 'ACT 2');
  const btnAct3 = mkTopBtn('btn-act-3', 'ACT 3');
  const btnPrep = mkTopBtn('btn-quick-prep', 'PREP [G]');
  const btnSwap = mkTopBtn('btn-hot-swap', 'SWAP [TAB]');
  const btnBones = mkTopBtn('btn-reef-bones', 'REEF-BONES [B]', 'lh-btn-amber');
  const btnTouch = mkTopBtn('btn-touch-toggle', 'TOUCH');
  btnTouch.setAttribute('aria-pressed', 'false');
  btnTouch.setAttribute('title', 'Toggle Touch Controls');
  const btnGfx = mkTopBtn('btn-gfx-tier', 'GFX: AUTO');
  btnGfx.setAttribute('title', 'Cycle Graphics Quality Tier [P]');
  const btnMute = mkTopBtn('btn-mute-audio', 'MUTE');
  const btnF5 = mkTopBtn('btn-f5-toggle', 'F5 TWEAK');

  const fpsEl = document.createElement('div');
  fpsEl.id = 'hud-fps';
  fpsEl.textContent = '60 FPS · 16.6ms';

  topControls.appendChild(btnAct1);
  topControls.appendChild(btnAct2);
  topControls.appendChild(btnAct3);
  topControls.appendChild(btnPrep);
  topControls.appendChild(btnSwap);
  topControls.appendChild(btnBones);
  topControls.appendChild(btnTouch);
  topControls.appendChild(btnGfx);
  topControls.appendChild(btnMute);
  topControls.appendChild(btnF5);
  topControls.appendChild(fpsEl);

  topBar.appendChild(topLeft);
  topBar.appendChild(topControls);
  isolateHudInteraction(topBar);
  root.appendChild(topBar);

  // Quest Banner
  const questBannerEl = document.createElement('div');
  questBannerEl.id = 'hud-quest-banner';
  questBannerEl.hidden = true;
  root.appendChild(questBannerEl);

  // ---------------- TOP-RIGHT: HEAT + CLOUTBLEED ----------------
  const topRight = document.createElement('aside');
  topRight.id = 'hud-top-right';

  const heatPanel = document.createElement('section');
  heatPanel.id = 'hud-heat-panel';
  heatPanel.className = 'lh-card';

  const heatHeader = document.createElement('div');
  heatHeader.className = 'lh-heat-header';
  const heatLbl = document.createElement('span');
  heatLbl.className = 'lh-section-label';
  heatLbl.textContent = '6-STAR HEAT MATRIX';

  const starsWrap = document.createElement('div');
  starsWrap.id = 'hud-heat-stars';
  const starEls: HTMLSpanElement[] = [];
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('span');
    s.className = 'lh-star';
    s.textContent = '★';
    starEls.push(s);
    starsWrap.appendChild(s);
  }
  heatHeader.appendChild(heatLbl);
  heatHeader.appendChild(starsWrap);

  const heatTierEl = document.createElement('div');
  heatTierEl.id = 'hud-heat-tier';
  heatTierEl.textContent = 'CLEAR';

  const heatMeta = document.createElement('div');
  heatMeta.className = 'lh-heat-meta';
  const heatScoreEl = document.createElement('span');
  const heatUnitsEl = document.createElement('span');
  const heatWitnessEl = document.createElement('span');
  heatMeta.appendChild(heatScoreEl);
  heatMeta.appendChild(heatUnitsEl);
  heatMeta.appendChild(heatWitnessEl);

  heatPanel.appendChild(heatHeader);
  heatPanel.appendChild(heatTierEl);
  heatPanel.appendChild(heatMeta);

  // CloutBleed feed
  const cloutPanel = document.createElement('section');
  cloutPanel.id = 'hud-clout-feed';
  cloutPanel.className = 'lh-card';

  const cloutHeader = document.createElement('div');
  cloutHeader.className = 'lh-clout-header';
  const liveTag = document.createElement('span');
  liveTag.className = 'lh-live-tag';
  const liveDot = document.createElement('span');
  liveDot.className = 'lh-live-dot';
  const liveLabel = document.createElement('span');
  liveLabel.textContent = 'CLOUTBLEED LIVE';
  liveTag.appendChild(liveDot);
  liveTag.appendChild(liveLabel);

  const cloutViewersEl = document.createElement('span');
  cloutViewersEl.id = 'hud-clout-viewers';
  cloutViewersEl.textContent = '0 VIEWS';
  cloutHeader.appendChild(liveTag);
  cloutHeader.appendChild(cloutViewersEl);

  const cloutList = document.createElement('div');
  cloutList.className = 'lh-clout-list';

  const cloutEmptyEl = document.createElement('div');
  cloutEmptyEl.className = 'lh-clout-empty';
  cloutEmptyEl.textContent = 'Awaiting causeway witnesses...';
  cloutList.appendChild(cloutEmptyEl);

  const cloutRows: CloutRowRef[] = [];
  for (let i = 0; i < 4; i++) {
    const rowEl = document.createElement('div');
    rowEl.className = 'lh-clout-row';
    rowEl.hidden = true;
    const rowTop = document.createElement('div');
    rowTop.className = 'lh-clout-row-top';
    const handleEl = document.createElement('span');
    handleEl.className = 'lh-clout-handle';
    const statEl = document.createElement('span');
    statEl.className = 'lh-clout-stat';
    rowTop.appendChild(handleEl);
    rowTop.appendChild(statEl);
    const captionEl = document.createElement('div');
    captionEl.className = 'lh-clout-caption';
    rowEl.appendChild(rowTop);
    rowEl.appendChild(captionEl);
    cloutList.appendChild(rowEl);
    cloutRows.push({ el: rowEl, handleEl, statEl, captionEl, lastSig: '' });
  }

  cloutPanel.appendChild(cloutHeader);
  cloutPanel.appendChild(cloutList);

  topRight.appendChild(heatPanel);
  topRight.appendChild(cloutPanel);
  root.appendChild(topRight);

  // ---------------- CENTER TELEGRAPH CALLOUT ----------------
  const telegraphEl = document.createElement('div');
  telegraphEl.id = 'hud-telegraph-callout';
  telegraphEl.hidden = true;
  root.appendChild(telegraphEl);

  // ---------------- BOTTOM-LEFT: FURY-RIG TELEMETRY ----------------
  const bottomLeft = document.createElement('aside');
  bottomLeft.id = 'hud-bottom-left';

  const rigPanel = document.createElement('section');
  rigPanel.id = 'hud-rig-panel';
  rigPanel.className = 'lh-card';

  const rigTop = document.createElement('div');
  rigTop.className = 'lh-rig-top';
  const speedBlock = document.createElement('div');
  speedBlock.className = 'lh-speed-block';
  const speedMphEl = document.createElement('span');
  speedMphEl.id = 'hud-speed-mph';
  speedMphEl.textContent = '0';
  const speedUnit = document.createElement('span');
  speedUnit.className = 'lh-speed-unit';
  speedUnit.textContent = 'MPH';
  speedBlock.appendChild(speedMphEl);
  speedBlock.appendChild(speedUnit);

  const rigBadges = document.createElement('div');
  rigBadges.className = 'lh-rig-badges';
  const rideModeEl = document.createElement('span');
  rideModeEl.id = 'hud-ride-mode';
  rideModeEl.textContent = 'ASPHALT';
  const overwatchBadgeEl = document.createElement('span');
  overwatchBadgeEl.id = 'hud-overwatch-badge';
  overwatchBadgeEl.textContent = 'AI OVERWATCH';
  overwatchBadgeEl.hidden = true;
  rigBadges.appendChild(rideModeEl);
  rigBadges.appendChild(overwatchBadgeEl);

  rigTop.appendChild(speedBlock);
  rigTop.appendChild(rigBadges);

  const nitroRow = document.createElement('div');
  nitroRow.className = 'lh-bar-row';
  const nitroLabelRow = document.createElement('div');
  nitroLabelRow.className = 'lh-bar-label-row';
  const nitroLbl = document.createElement('span');
  nitroLbl.textContent = 'NITRO-ICHOR';
  const nitroValEl = document.createElement('span');
  nitroValEl.textContent = '100%';
  nitroLabelRow.appendChild(nitroLbl);
  nitroLabelRow.appendChild(nitroValEl);
  const nitroTrack = document.createElement('div');
  nitroTrack.className = 'lh-bar-track';
  const nitroFill = document.createElement('div');
  nitroFill.id = 'hud-nitro-fill';
  nitroFill.className = 'lh-bar-fill';
  nitroTrack.appendChild(nitroFill);
  nitroRow.appendChild(nitroLabelRow);
  nitroRow.appendChild(nitroTrack);

  const harpoonRow = document.createElement('div');
  harpoonRow.className = 'lh-harpoon-row';
  const harpoonStateEl = document.createElement('span');
  harpoonStateEl.id = 'hud-harpoon-state';
  const harpoonTensionEl = document.createElement('span');
  harpoonTensionEl.id = 'hud-harpoon-tension';
  const trophyBadgeEl = document.createElement('span');
  trophyBadgeEl.id = 'hud-trophy-badge';
  harpoonRow.appendChild(harpoonStateEl);
  harpoonRow.appendChild(harpoonTensionEl);
  harpoonRow.appendChild(trophyBadgeEl);

  rigPanel.appendChild(rigTop);
  rigPanel.appendChild(nitroRow);
  rigPanel.appendChild(harpoonRow);

  const keyHintsEl = document.createElement('div');
  keyHintsEl.id = 'hud-key-hints';
  keyHintsEl.className = 'lh-card lh-key-hints';
  keyHintsEl.textContent = 'WASD Drive/Move · Space Drift/Dodge · Shift Nitro · F Harpoon · R Reel · V Witch-Sight · 1-4 Signs · G Prep · TAB Swap · B Bones · F5 Tweak';

  bottomLeft.appendChild(rigPanel);
  bottomLeft.appendChild(keyHintsEl);
  root.appendChild(bottomLeft);

  // ---------------- BOTTOM-RIGHT: VANE VITALS ----------------
  const bottomRight = document.createElement('aside');
  bottomRight.id = 'hud-bottom-right';

  const vanePanel = document.createElement('section');
  vanePanel.id = 'hud-vane-panel';
  vanePanel.className = 'lh-card';

  const vaneHeader = document.createElement('div');
  vaneHeader.className = 'lh-vane-header';
  const vaneLbl = document.createElement('span');
  vaneLbl.className = 'lh-section-label';
  vaneLbl.textContent = 'VANE // RIFT-STALKER';
  const berserkChipEl = document.createElement('span');
  berserkChipEl.id = 'hud-berserk-chip';
  berserkChipEl.textContent = 'BERSERK';
  berserkChipEl.hidden = true;
  vaneHeader.appendChild(vaneLbl);
  vaneHeader.appendChild(berserkChipEl);

  // HP
  const hpRow = document.createElement('div');
  hpRow.className = 'lh-bar-row';
  const hpLblRow = document.createElement('div');
  hpLblRow.className = 'lh-bar-label-row';
  const hpLbl = document.createElement('span');
  hpLbl.textContent = 'HP';
  const hpValEl = document.createElement('span');
  hpLblRow.appendChild(hpLbl);
  hpLblRow.appendChild(hpValEl);
  const hpTrack = document.createElement('div');
  hpTrack.className = 'lh-bar-track';
  const hpFill = document.createElement('div');
  hpFill.id = 'hud-hp-fill';
  hpFill.className = 'lh-bar-fill';
  hpTrack.appendChild(hpFill);
  hpRow.appendChild(hpLblRow);
  hpRow.appendChild(hpTrack);

  // Stamina
  const stamRow = document.createElement('div');
  stamRow.className = 'lh-bar-row';
  const stamLblRow = document.createElement('div');
  stamLblRow.className = 'lh-bar-label-row';
  const stamLbl = document.createElement('span');
  stamLbl.textContent = 'STAMINA';
  const stamValEl = document.createElement('span');
  stamLblRow.appendChild(stamLbl);
  stamLblRow.appendChild(stamValEl);
  const stamTrack = document.createElement('div');
  stamTrack.className = 'lh-bar-track';
  const stamFill = document.createElement('div');
  stamFill.id = 'hud-stamina-fill';
  stamFill.className = 'lh-bar-fill';
  stamTrack.appendChild(stamFill);
  stamRow.appendChild(stamLblRow);
  stamRow.appendChild(stamTrack);

  // Toxicity
  const toxRow = document.createElement('div');
  toxRow.className = 'lh-bar-row';
  const toxLblRow = document.createElement('div');
  toxLblRow.className = 'lh-bar-label-row';
  const toxLbl = document.createElement('span');
  toxLbl.textContent = 'TOXICITY';
  const toxValEl = document.createElement('span');
  toxLblRow.appendChild(toxLbl);
  toxLblRow.appendChild(toxValEl);
  const toxTrack = document.createElement('div');
  toxTrack.className = 'lh-bar-track';
  const toxFill = document.createElement('div');
  toxFill.id = 'hud-toxicity-fill';
  toxFill.className = 'lh-bar-fill';
  const toxRedline = document.createElement('div');
  toxRedline.id = 'hud-toxicity-redline';
  toxTrack.appendChild(toxFill);
  toxTrack.appendChild(toxRedline);
  toxRow.appendChild(toxLblRow);
  toxRow.appendChild(toxTrack);

  // Bio-Signs
  const signsRow = document.createElement('div');
  signsRow.className = 'lh-signs-row';
  const signPills: SignPillRef[] = [];
  for (let i = 0; i < SIGN_SPECS.length; i++) {
    const spec = SIGN_SPECS[i];
    const pill = document.createElement('div');
    pill.className = 'lh-sign-pill';
    const keyEl = document.createElement('div');
    keyEl.className = 'lh-sign-key';
    keyEl.textContent = `[${spec.keyNum}]`;
    const nameEl = document.createElement('div');
    nameEl.className = 'lh-sign-name';
    nameEl.textContent = spec.label;
    const cdEl = document.createElement('div');
    cdEl.className = 'lh-sign-cd';
    cdEl.textContent = 'RDY';
    const barEl = document.createElement('div');
    barEl.className = 'lh-sign-bar';
    pill.appendChild(keyEl);
    pill.appendChild(nameEl);
    pill.appendChild(cdEl);
    pill.appendChild(barEl);
    signsRow.appendChild(pill);
    signPills.push({
      id: spec.id,
      maxKey: spec.maxKey,
      label: spec.label,
      el: pill,
      cdEl,
      barEl,
      lastCdText: 'RDY',
      lastCooling: false
    });
  }

  // Alchemy Badges
  const alchemyRow = document.createElement('div');
  alchemyRow.className = 'lh-alchemy-row';
  const decoctionBadgeEl = document.createElement('div');
  decoctionBadgeEl.id = 'hud-decoction-badge';
  decoctionBadgeEl.className = 'lh-alchemy-badge';
  const oilBadgeEl = document.createElement('div');
  oilBadgeEl.id = 'hud-oil-badge';
  oilBadgeEl.className = 'lh-alchemy-badge';
  alchemyRow.appendChild(decoctionBadgeEl);
  alchemyRow.appendChild(oilBadgeEl);

  vanePanel.appendChild(vaneHeader);
  vanePanel.appendChild(hpRow);
  vanePanel.appendChild(stamRow);
  vanePanel.appendChild(toxRow);
  vanePanel.appendChild(signsRow);
  vanePanel.appendChild(alchemyRow);
  bottomRight.appendChild(vanePanel);
  root.appendChild(bottomRight);

  // ---------------- MORAL CHOICE MODAL ----------------
  const moralModal = document.createElement('div');
  moralModal.id = 'moral-choice-modal';
  moralModal.className = 'lh-modal-backdrop';
  moralModal.hidden = true;
  moralModal.setAttribute('role', 'dialog');
  moralModal.setAttribute('aria-label', 'Seven-Mile Causeway Faction Decision');

  const moralBox = document.createElement('div');
  moralBox.className = 'lh-modal-box';
  const moralHeader = document.createElement('div');
  moralHeader.className = 'lh-modal-header';
  const moralTitle = document.createElement('div');
  moralTitle.className = 'lh-modal-title';
  moralTitle.textContent = 'DELIVER THE ICHOR-TANKER';
  const moralSub = document.createElement('span');
  moralSub.className = 'lh-section-label';
  moralSub.textContent = 'ACT III CONSEQUENCE';
  moralHeader.appendChild(moralTitle);
  moralHeader.appendChild(moralSub);

  const factionGrid = document.createElement('div');
  factionGrid.className = 'lh-faction-grid';

  const factions: ReadonlyArray<{
    outcome: Exclude<CausewayOutcome, 'PENDING'>;
    cls: string;
    name: string;
    desc: string;
    cta: string;
  }> = [
    {
      outcome: 'CARTEL_SYNDICATE',
      cls: 'is-cartel',
      name: 'Cartel Syndicate',
      desc: 'Cartel power surges and ordnance prices drop. Clout Heat multiplier rises and Rift monsters migrate inward.',
      cta: 'SELL TO CARTEL'
    },
    {
      outcome: 'REFUGEE_COMMUNE',
      cls: 'is-commune',
      name: 'Refugee Commune',
      desc: 'Commune stability rises and Clout Heat multiplier drops. Modest chip payout, safer Sea-Wall crossing.',
      cta: 'AID COMMUNE'
    },
    {
      outcome: 'VICE_NIGHTCLUB',
      cls: 'is-nightclub',
      name: 'Vice Nightclub',
      desc: 'Nightclub cash chips surge for Reef-Bones high-stakes tables. Cartel pressure and Vice scrutiny escalate.',
      cta: 'BANK AT CLUB'
    }
  ];

  const moralButtons: HTMLButtonElement[] = [];
  for (let i = 0; i < factions.length; i++) {
    const f = factions[i];
    const card = document.createElement('div');
    card.className = `lh-faction-card ${f.cls}`;
    const info = document.createElement('div');
    const nameEl = document.createElement('div');
    nameEl.className = 'lh-faction-name';
    nameEl.textContent = f.name;
    const descEl = document.createElement('div');
    descEl.className = 'lh-faction-desc';
    descEl.textContent = f.desc;
    info.appendChild(nameEl);
    info.appendChild(descEl);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lh-btn lh-btn-amber';
    btn.dataset.outcome = f.outcome;
    btn.textContent = f.cta;
    btn.addEventListener('click', () => {
      callbacks.onResumeAudio();
      callbacks.onCommitMoralChoice(f.outcome);
    });
    moralButtons.push(btn);

    card.appendChild(info);
    card.appendChild(btn);
    factionGrid.appendChild(card);
  }

  moralBox.appendChild(moralHeader);
  moralBox.appendChild(factionGrid);
  moralModal.appendChild(moralBox);
  isolateHudInteraction(moralModal);
  root.appendChild(moralModal);

  // ---------------- REEF-BONES MODAL ----------------
  const rbModal = document.createElement('div');
  rbModal.id = 'reef-bones-modal';
  rbModal.className = 'lh-modal-backdrop';
  rbModal.hidden = true;
  rbModal.setAttribute('role', 'dialog');
  rbModal.setAttribute('aria-label', 'Reef-Bones Dice Table');

  const rbBox = document.createElement('div');
  rbBox.className = 'lh-modal-box';
  const rbHeader = document.createElement('div');
  rbHeader.className = 'lh-modal-header';
  const rbTitle = document.createElement('div');
  rbTitle.className = 'lh-modal-title';
  rbTitle.textContent = 'REEF-BONES // TOTEM WAGER';
  const rbCloseBtn = document.createElement('button');
  rbCloseBtn.type = 'button';
  rbCloseBtn.id = 'rb-close-btn';
  rbCloseBtn.className = 'lh-btn';
  rbCloseBtn.textContent = 'CLOSE [B]';
  rbHeader.appendChild(rbTitle);
  rbHeader.appendChild(rbCloseBtn);

  const rbChipsGrid = document.createElement('div');
  rbChipsGrid.className = 'lh-rb-chips';
  const mkRbStat = (label: string): { box: HTMLDivElement; val: HTMLDivElement } => {
    const box = document.createElement('div');
    box.className = 'lh-rb-stat';
    const lbl = document.createElement('div');
    lbl.className = 'lh-section-label';
    lbl.textContent = label;
    const val = document.createElement('div');
    val.className = 'lh-rb-stat-val';
    box.appendChild(lbl);
    box.appendChild(val);
    return { box, val };
  };
  const rbPlayerStat = mkRbStat('PLAYER CHIPS');
  const rbHouseStat = mkRbStat('HOUSE CHIPS');
  const rbPotStat = mkRbStat('ACTIVE WAGER');
  rbChipsGrid.appendChild(rbPlayerStat.box);
  rbChipsGrid.appendChild(rbHouseStat.box);
  rbChipsGrid.appendChild(rbPotStat.box);

  const rbArena = document.createElement('div');
  rbArena.className = 'lh-rb-arena';
  const mkRbSide = (title: string, isHouse: boolean): { wrap: HTMLDivElement; handEl: HTMLSpanElement; dice: HTMLDivElement[] } => {
    const wrap = document.createElement('div');
    wrap.className = 'lh-rb-side';
    const head = document.createElement('div');
    head.className = 'lh-rb-side-head';
    const lbl = document.createElement('span');
    lbl.textContent = title;
    const handEl = document.createElement('span');
    handEl.className = 'lh-mono';
    head.appendChild(lbl);
    head.appendChild(handEl);
    const diceRow = document.createElement('div');
    diceRow.className = 'lh-dice-row';
    const dice: HTMLDivElement[] = [];
    for (let i = 0; i < 3; i++) {
      const die = document.createElement('div');
      die.className = isHouse ? 'lh-die is-house' : 'lh-die';
      die.textContent = '1';
      dice.push(die);
      diceRow.appendChild(die);
    }
    wrap.appendChild(head);
    wrap.appendChild(diceRow);
    return { wrap, handEl, dice };
  };
  const rbPlayerSide = mkRbSide('YOUR BONES', false);
  const rbHouseSide = mkRbSide('HOUSE BONES', true);
  rbArena.appendChild(rbPlayerSide.wrap);
  rbArena.appendChild(rbHouseSide.wrap);

  const rbBetRow = document.createElement('div');
  rbBetRow.className = 'lh-rb-bet-row';
  const betLbl = document.createElement('span');
  betLbl.className = 'lh-section-label';
  betLbl.textContent = 'BET';
  const rbBetInput = document.createElement('input');
  rbBetInput.type = 'number';
  rbBetInput.inputMode = 'numeric';
  rbBetInput.id = 'rb-bet-input';
  rbBetInput.min = '25';
  rbBetInput.step = '25';
  rbBetInput.value = String(world.reefBones.currentBet);
  rbBetRow.appendChild(betLbl);
  rbBetRow.appendChild(rbBetInput);

  const betPresets = [25, 100, 250];
  for (let i = 0; i < betPresets.length; i++) {
    const amt = betPresets[i];
    const presetBtn = document.createElement('button');
    presetBtn.type = 'button';
    presetBtn.className = 'lh-btn';
    presetBtn.textContent = `${amt}`;
    presetBtn.addEventListener('click', () => {
      const clamped = Math.min(amt, Math.max(25, world.reefBones.playerChips));
      rbBetInput.value = String(clamped);
    });
    rbBetRow.appendChild(presetBtn);
  }
  const maxBetBtn = document.createElement('button');
  maxBetBtn.type = 'button';
  maxBetBtn.className = 'lh-btn';
  maxBetBtn.textContent = 'ALL IN';
  maxBetBtn.addEventListener('click', () => {
    rbBetInput.value = String(Math.max(0, world.reefBones.playerChips));
  });
  rbBetRow.appendChild(maxBetBtn);

  const rbTotemsRow = document.createElement('div');
  rbTotemsRow.className = 'lh-rb-totems';
  const totemSpecs: ReadonlyArray<{ id: TotemId; label: string; hint: string }> = [
    { id: 'KRAKEN_FANG', label: 'KRAKEN FANG', hint: 'Low die -> 6' },
    { id: 'SIREN_SCALE', label: 'SIREN SCALE', hint: 'House high -2' },
    { id: 'ABYSSAL_SKULL', label: 'ABYSSAL SKULL', hint: '2x Bet' }
  ];
  const totemBtns = new Map<TotemId, HTMLButtonElement>();
  for (let i = 0; i < totemSpecs.length; i++) {
    const ts = totemSpecs[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lh-btn lh-btn-amber';
    btn.id = `rb-totem-${ts.id}`;
    btn.textContent = `${ts.label} (${ts.hint})`;
    btn.addEventListener('click', () => {
      callbacks.onResumeAudio();
      playReefBonesTotem(world, ts.id);
      renderReefBones(world);
    });
    totemBtns.set(ts.id, btn);
    rbTotemsRow.appendChild(btn);
  }

  const rbStatusEl = document.createElement('div');
  rbStatusEl.id = 'rb-status';
  rbStatusEl.className = 'lh-rb-status';

  const rbActions = document.createElement('div');
  rbActions.className = 'lh-rb-actions';
  const rbRollBtn = document.createElement('button');
  rbRollBtn.type = 'button';
  rbRollBtn.id = 'rb-roll-btn';
  rbRollBtn.className = 'lh-btn lh-btn-amber';
  rbRollBtn.textContent = 'ROLL BONES';

  const rbSettleBtn = document.createElement('button');
  rbSettleBtn.type = 'button';
  rbSettleBtn.id = 'rb-settle-btn';
  rbSettleBtn.className = 'lh-btn';
  rbSettleBtn.textContent = 'SETTLE HAND';

  rbActions.appendChild(rbRollBtn);
  rbActions.appendChild(rbSettleBtn);

  rbBox.appendChild(rbHeader);
  rbBox.appendChild(rbChipsGrid);
  rbBox.appendChild(rbArena);
  rbBox.appendChild(rbBetRow);
  rbBox.appendChild(rbTotemsRow);
  rbBox.appendChild(rbStatusEl);
  rbBox.appendChild(rbActions);
  rbModal.appendChild(rbBox);
  isolateHudInteraction(rbModal);
  root.appendChild(rbModal);

  // ---------------- F5 TWEAK PANEL ----------------
  const tweakPanel = createF5TweakPanel(root, world, (isOpen) => {
    btnF5.classList.toggle('is-open', isOpen);
    btnF5.setAttribute('aria-pressed', isOpen ? 'true' : 'false');
  });

  document.body.appendChild(root);

  // ---------------- UI WIRING ----------------
  let lastRbSig = '';
  function renderReefBones(w: WorldState): void {
    const rb = w.reefBones;
    rbModal.hidden = !rb.open;
    if (!rb.open) {
      return;
    }

    const sig = `${rb.playerChips}|${rb.houseChips}|${rb.currentBet}|${rb.playerDice.join(',')}|${rb.houseDice.join(',')}|${rb.roundStatus}|${rb.usedTotemThisRound}|${rb.availableTotems.KRAKEN_FANG}|${rb.availableTotems.SIREN_SCALE}|${rb.availableTotems.ABYSSAL_SKULL}|${rb.statusMessage}`;
    if (sig === lastRbSig) {
      return;
    }
    lastRbSig = sig;

    rbPlayerStat.val.textContent = String(rb.playerChips);
    rbHouseStat.val.textContent = String(rb.houseChips);
    rbPotStat.val.textContent = String(rb.currentBet);

    for (let i = 0; i < 3; i++) {
      rbPlayerSide.dice[i].textContent = String(rb.playerDice[i]);
      rbHouseSide.dice[i].textContent = String(rb.houseDice[i]);
    }
    rbPlayerSide.handEl.textContent = formatReefBonesHand(rb.playerDice);
    rbHouseSide.handEl.textContent = formatReefBonesHand(rb.houseDice);

    for (let i = 0; i < totemSpecs.length; i++) {
      const ts = totemSpecs[i];
      const btn = totemBtns.get(ts.id);
      if (!btn) continue;
      const available = rb.availableTotems[ts.id];
      btn.disabled = !available || rb.usedTotemThisRound;
      btn.textContent = available ? `${ts.label} (${ts.hint})` : `${ts.label} [USED]`;
    }

    rbRollBtn.disabled = rb.roundStatus === 'ROLLED' || rb.playerChips <= 0;
    rbSettleBtn.disabled = rb.roundStatus !== 'ROLLED';
    rbStatusEl.textContent = rb.statusMessage;
  }

  function toggleReefBones(forceOpen?: boolean): void {
    const nextOpen = forceOpen !== undefined ? forceOpen : !world.reefBones.open;
    world.reefBones.open = nextOpen;
    lastRbSig = '';
    renderReefBones(world);
    btnBones.classList.toggle('lh-btn-active', nextOpen);
  }

  btnAct1.addEventListener('click', () => {
    callbacks.onResumeAudio();
    callbacks.onJumpAct(1);
  });
  btnAct2.addEventListener('click', () => {
    callbacks.onResumeAudio();
    callbacks.onJumpAct(2);
  });
  btnAct3.addEventListener('click', () => {
    callbacks.onResumeAudio();
    callbacks.onJumpAct(3);
  });
  btnPrep.addEventListener('click', () => {
    callbacks.onResumeAudio();
    callbacks.onQuickPrep();
  });
  btnSwap.addEventListener('click', () => {
    callbacks.onResumeAudio();
    callbacks.onHotSwap();
  });
  btnBones.addEventListener('click', () => {
    callbacks.onResumeAudio();
    toggleReefBones();
  });
  function syncTouchButton(active: boolean): void {
    btnTouch.classList.toggle('is-touch-active', active);
    btnTouch.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  let lastBodyTouchActive = document.body.classList.contains('lh-touch-active');
  syncTouchButton(lastBodyTouchActive);

  btnTouch.addEventListener('click', () => {
    callbacks.onResumeAudio();
    const result = callbacks.onToggleTouchMode?.();
    const bodyActive = document.body.classList.contains('lh-touch-active');
    lastBodyTouchActive = bodyActive;
    syncTouchButton(typeof result === 'boolean' ? result : bodyActive);
  });
  btnGfx.addEventListener('click', () => {
    callbacks.onResumeAudio();
    const label = callbacks.onCycleGraphicsQuality?.();
    if (typeof label === 'string') {
      btnGfx.textContent = label;
    }
  });
  btnMute.addEventListener('click', () => {
    callbacks.onResumeAudio();
    const muted = callbacks.onToggleMute();
    btnMute.textContent = muted ? 'UNMUTE' : 'MUTE';
    btnMute.classList.toggle('lh-btn-crimson', muted);
  });
  btnF5.addEventListener('click', () => {
    callbacks.onResumeAudio();
    tweakPanel.toggle();
  });

  rbCloseBtn.addEventListener('click', () => toggleReefBones(false));
  rbRollBtn.addEventListener('click', () => {
    callbacks.onResumeAudio();
    const parsedBet = Number(rbBetInput.value);
    const betVal = Number.isFinite(parsedBet) ? parsedBet : world.reefBones.currentBet;
    rollReefBonesRound(world, betVal);
    rbBetInput.value = String(world.reefBones.currentBet);
    renderReefBones(world);
  });
  rbSettleBtn.addEventListener('click', () => {
    callbacks.onResumeAudio();
    settleReefBonesRound(world);
    renderReefBones(world);
  });

  const onWindowKeyDown = (e: KeyboardEvent): void => {
    if (isEditableKeyTarget(e.target)) {
      return;
    }
    if (e.key === 'b' || e.key === 'B') {
      e.preventDefault();
      toggleReefBones();
    } else if (e.key === 'g' || e.key === 'G') {
      callbacks.onResumeAudio();
      callbacks.onQuickPrep();
    }
  };
  window.addEventListener('keydown', onWindowKeyDown);

  // ---------------- DIRTY-CHECK CACHES ----------------
  let lastProtag = '';
  let lastPosture = '';
  let lastAct = '';
  let lastObj = '';
  let lastSubObj = '';
  let lastFps = '';
  let lastBanner = '';
  let lastStars = -1;
  let lastLockdown = false;
  let lastTier = '';
  let lastHeatMeta = '';
  let lastViewers = '';
  let lastCloutCount = -1;
  let lastSpeed = '';
  let lastRideMode = '';
  let lastOverwatch = false;
  let lastNitroPct = -1;
  let lastHarpoon = '';
  let lastTension = '';
  let lastTrophy = '';
  let lastHpText = '';
  let lastHpPct = -1;
  let lastStamText = '';
  let lastStamPct = -1;
  let lastToxText = '';
  let lastToxPct = -1;
  let lastToxThresh = -1;
  let lastBerserk = false;
  let lastDecoction = '';
  let lastOil = '';
  let lastTelegraph = '';
  let lastMoralOpen = false;
  let lastRbOpen = false;
  let lastWarpOpacity = '';

  function update(w: WorldState): void {
    const bodyTouchActive = document.body.classList.contains('lh-touch-active');
    if (bodyTouchActive !== lastBodyTouchActive) {
      lastBodyTouchActive = bodyTouchActive;
      syncTouchButton(bodyTouchActive);
    }

    // Top bar
    if (w.activeProtagonist !== lastProtag) {
      lastProtag = w.activeProtagonist;
      protagonistNameEl.textContent = lastProtag;
      protagonistEl.classList.toggle('is-lux', lastProtag === 'LUX');
    }
    const posture = formatPostureTag(w);
    if (posture !== lastPosture) {
      lastPosture = posture;
      postureTagEl.textContent = posture;
    }
    const act = formatActLabel(w.quest.phase);
    if (act !== lastAct) {
      lastAct = act;
      actBadgeEl.textContent = act;
      btnAct1.classList.toggle('lh-btn-active', act === 'ACT 1');
      btnAct2.classList.toggle('lh-btn-active', act === 'ACT 2');
      btnAct3.classList.toggle('lh-btn-active', act === 'ACT 3');
    }
    if (w.quest.objectiveText !== lastObj) {
      lastObj = w.quest.objectiveText;
      objTextEl.textContent = lastObj;
    }
    if (w.quest.subObjectiveText !== lastSubObj) {
      lastSubObj = w.quest.subObjectiveText;
      subObjTextEl.textContent = lastSubObj;
    }

    const fpsStr = `${Math.round(w.perfFps)} FPS · ${w.perfFrameMs.toFixed(1)}ms`;
    if (fpsStr !== lastFps) {
      lastFps = fpsStr;
      fpsEl.textContent = fpsStr;
    }

    // Quest Banner
    const showBanner = w.quest.bannerTimerSec > 0 && w.quest.bannerText.length > 0;
    const bannerSig = showBanner ? w.quest.bannerText : '';
    if (bannerSig !== lastBanner) {
      lastBanner = bannerSig;
      questBannerEl.hidden = !showBanner;
      questBannerEl.textContent = bannerSig;
    }

    // Heat Matrix
    const stars = w.heat.stars;
    if (stars !== lastStars) {
      lastStars = stars;
      for (let i = 0; i < 6; i++) {
        const el = starEls[i];
        const lit = i < stars;
        el.classList.toggle('is-lit', lit && stars < 5);
        el.classList.toggle('is-critical', lit && stars >= 5);
      }
    }
    if (w.heat.seaWallLockdown !== lastLockdown) {
      lastLockdown = w.heat.seaWallLockdown;
      heatPanel.classList.toggle('is-lockdown', lastLockdown);
    }
    if (w.heat.tierLabel !== lastTier) {
      lastTier = w.heat.tierLabel;
      heatTierEl.textContent = lastTier;
    }
    const metaSig = `${Math.round(w.heat.heatScore)}|${w.heat.activeUnitsCount}|${w.heat.witnessCountNearby}`;
    if (metaSig !== lastHeatMeta) {
      lastHeatMeta = metaSig;
      heatScoreEl.textContent = `SCORE ${Math.round(w.heat.heatScore)}`;
      heatUnitsEl.textContent = `UNITS ${w.heat.activeUnitsCount}`;
      heatWitnessEl.textContent = `WIT ${w.heat.witnessCountNearby}`;
    }

    // CloutBleed Feed (top 4 newest)
    const viewerStr = `${formatCompactViewers(w.clout.totalViewers)} VIEWS`;
    if (viewerStr !== lastViewers) {
      lastViewers = viewerStr;
      cloutViewersEl.textContent = viewerStr;
    }
    const cloutCount = w.clout.count;
    if (cloutCount !== lastCloutCount) {
      lastCloutCount = cloutCount;
      cloutEmptyEl.hidden = cloutCount > 0;
    }
    const cap = w.clout.capacity;
    const head = w.clout.head;
    for (let k = 0; k < 4; k++) {
      const row = cloutRows[k];
      if (k >= cloutCount) {
        if (!row.el.hidden) {
          row.el.hidden = true;
          row.lastSig = '';
        }
        continue;
      }
      const idx = (head - 1 - k + cap) % cap;
      const item = w.clout.items[idx];
      if (!item.active) {
        row.el.hidden = true;
        row.lastSig = '';
        continue;
      }
      const sig = `${item.handle}|${item.viewers}|${Math.round(item.heatDelta)}|${item.caption}`;
      if (sig !== row.lastSig) {
        row.lastSig = sig;
        row.el.hidden = false;
        row.handleEl.textContent = item.handle;
        row.statEl.textContent = `${formatCompactViewers(item.viewers)} · +${Math.round(item.heatDelta)}`;
        row.captionEl.textContent = item.caption;
      }
    }

    // Fury-Rig Telemetry
    const speedStr = String(Math.round(w.rig.speedMph));
    if (speedStr !== lastSpeed) {
      lastSpeed = speedStr;
      speedMphEl.textContent = speedStr;
    }
    if (w.rig.rideMode !== lastRideMode) {
      lastRideMode = w.rig.rideMode;
      rideModeEl.textContent = lastRideMode;
      rideModeEl.classList.toggle('is-coral', lastRideMode === 'CORAL_DUNE');
    }
    if (w.rig.aiOverwatchActive !== lastOverwatch) {
      lastOverwatch = w.rig.aiOverwatchActive;
      overwatchBadgeEl.hidden = !lastOverwatch;
    }
    const nitroPct = Math.round(clamp(w.rig.nitroFuel, 0, 100));
    if (nitroPct !== lastNitroPct) {
      lastNitroPct = nitroPct;
      nitroValEl.textContent = `${nitroPct}%`;
      nitroFill.style.width = `${nitroPct}%`;
    }
    if (w.harpoon.status !== lastHarpoon) {
      lastHarpoon = w.harpoon.status;
      harpoonStateEl.textContent = `HARPOON: ${lastHarpoon}`;
      const latched =
        lastHarpoon === 'LATCHED_PLATE' ||
        lastHarpoon === 'LATCHED_BEAST' ||
        lastHarpoon === 'LATCHED_PILLAR';
      harpoonStateEl.classList.toggle('is-latched', latched);
    }
    const tensionStr = `${(w.harpoon.tensionN / 1000).toFixed(1)} kN`;
    if (tensionStr !== lastTension) {
      lastTension = tensionStr;
      harpoonTensionEl.textContent = tensionStr;
    }
    if (w.rig.mountedTrophy !== lastTrophy) {
      lastTrophy = w.rig.mountedTrophy;
      const mounted = lastTrophy === 'KRAKEN_HOUND_HEAD';
      trophyBadgeEl.textContent = mounted ? 'TROPHY: KRAKEN HEAD' : 'NO TROPHY';
      trophyBadgeEl.classList.toggle('is-mounted', mounted);
    }

    // Vane Vitals
    const st = w.stalker;
    const hpPct = Math.round(clamp((st.hp / Math.max(1, st.maxHp)) * 100, 0, 100));
    const hpText = `${Math.round(st.hp)}/${Math.round(st.maxHp)}`;
    if (hpText !== lastHpText) {
      lastHpText = hpText;
      hpValEl.textContent = hpText;
    }
    if (hpPct !== lastHpPct) {
      lastHpPct = hpPct;
      hpFill.style.width = `${hpPct}%`;
      hpFill.classList.toggle('is-low', hpPct < 35);
    }

    const stamPct = Math.round(clamp((st.stamina / Math.max(1, st.maxStamina)) * 100, 0, 100));
    const stamText = `${Math.round(st.stamina)}/${Math.round(st.maxStamina)}`;
    if (stamText !== lastStamText) {
      lastStamText = stamText;
      stamValEl.textContent = stamText;
    }
    if (stamPct !== lastStamPct) {
      lastStamPct = stamPct;
      stamFill.style.width = `${stamPct}%`;
    }

    const toxPct = Math.round(clamp(st.toxicity, 0, 100));
    const toxText = `${toxPct}%`;
    if (toxText !== lastToxText) {
      lastToxText = toxText;
      toxValEl.textContent = toxText;
    }
    if (toxPct !== lastToxPct) {
      lastToxPct = toxPct;
      toxFill.style.width = `${toxPct}%`;
    }
    const thresh = Math.round(clamp(w.tuning.toxicityBerserkThreshold, 0, 100));
    if (thresh !== lastToxThresh) {
      lastToxThresh = thresh;
      toxRedline.style.left = `${thresh}%`;
    }
    if (st.berserkActive !== lastBerserk) {
      lastBerserk = st.berserkActive;
      berserkChipEl.hidden = !lastBerserk;
      toxFill.classList.toggle('is-berserk', lastBerserk);
      vignette.classList.toggle('is-berserk', lastBerserk);
    }

    // Toxicity vignette intensity
    const warpOpacity = st.berserkActive
      ? clamp(0.35 + st.hudWarpIntensity * 0.65, 0.35, 0.92)
      : st.toxicity > 55
        ? clamp((st.toxicity - 55) / 140, 0, 0.25)
        : 0;
    const warpOpacityStr = warpOpacity.toFixed(2);
    if (warpOpacityStr !== lastWarpOpacity) {
      lastWarpOpacity = warpOpacityStr;
      vignette.style.opacity = warpOpacityStr;
    }

    // 4 Bio-Signs
    for (let i = 0; i < signPills.length; i++) {
      const sp = signPills[i];
      const rem = st.signCooldowns[sp.id];
      const maxCd = Math.max(0.1, w.tuning[sp.maxKey]);
      const cooling = rem > 0.05;
      let text = 'RDY';
      if (cooling) {
        text = `${rem.toFixed(1)}s`;
      } else if (sp.id === 'KINETIC_WARD' && st.kineticWardCharges > 0) {
        text = `RDY ×${st.kineticWardCharges}`;
      }
      if (text !== sp.lastCdText) {
        sp.lastCdText = text;
        sp.cdEl.textContent = text;
      }
      if (cooling !== sp.lastCooling) {
        sp.lastCooling = cooling;
        sp.el.classList.toggle('is-cooling', cooling);
      }
      const barWidth = cooling ? clamp((rem / maxCd) * 100, 0, 100) : 0;
      sp.barEl.style.width = `${barWidth.toFixed(0)}%`;
    }

    // Alchemy Badges
    if (st.activeDecoction !== lastDecoction) {
      lastDecoction = st.activeDecoction;
      decoctionBadgeEl.textContent = `DEC: ${formatAlchemyLabel(lastDecoction)}`;
      decoctionBadgeEl.classList.toggle('is-active', lastDecoction !== 'NONE');
    }
    if (st.activeBladeOil !== lastOil) {
      lastOil = st.activeBladeOil;
      oilBadgeEl.textContent = `OIL: ${formatAlchemyLabel(lastOil)}`;
      oilBadgeEl.classList.toggle('is-oil-active', lastOil !== 'NONE');
    }

    // Center Telegraph / Harpoon / Witch-Sight Callout
    let callout = '';
    let calloutMode = '';
    const bp = w.beast.state;
    if (w.activeProtagonist === 'VANE' && (bp === 'TELEGRAPH_SLAM' || bp === 'STRIKE_SLAM')) {
      callout = 'PARRY!';
      calloutMode = 'telegraph';
    } else if (w.activeProtagonist === 'VANE' && (bp === 'TELEGRAPH_VOLTAIC_ARC' || bp === 'STRIKE_VOLTAIC_ARC')) {
      callout = 'DODGE!';
      calloutMode = 'telegraph';
    } else if (w.harpoon.status === 'STOWED' && isHarpoonTargetInRange(w)) {
      callout = 'HARPOON READY!';
      calloutMode = 'harpoon';
    } else if (st.witchSightActive) {
      callout = 'WITCH-SIGHT ACTIVE';
      calloutMode = 'witch';
    }
    const calloutSig = `${callout}|${calloutMode}`;
    if (calloutSig !== lastTelegraph) {
      lastTelegraph = calloutSig;
      if (callout.length === 0) {
        telegraphEl.hidden = true;
      } else {
        telegraphEl.hidden = false;
        telegraphEl.textContent = callout;
        telegraphEl.classList.toggle('is-harpoon', calloutMode === 'harpoon');
        telegraphEl.classList.toggle('is-witch', calloutMode === 'witch');
      }
    }

    // Moral Choice Modal
    if (w.moralChoiceOpen !== lastMoralOpen) {
      lastMoralOpen = w.moralChoiceOpen;
      moralModal.hidden = !lastMoralOpen;
    }

    // Reef-Bones Modal (sync external toggles too)
    if (w.reefBones.open !== lastRbOpen) {
      lastRbOpen = w.reefBones.open;
      btnBones.classList.toggle('lh-btn-active', lastRbOpen);
      lastRbSig = '';
    }
    if (w.reefBones.open) {
      renderReefBones(w);
    }
  }

  // Initial sync
  update(world);

  return {
    update,
    toggleTweakPanel: (forceOpen?: boolean) => tweakPanel.toggle(forceOpen),
    toggleReefBones,
    dispose: () => {
      window.removeEventListener('keydown', onWindowKeyDown);
      tweakPanel.dispose();
      root.remove();
    }
  };
}
