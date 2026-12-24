import {
  DEFAULT_TUNING,
  TUNING_DESCRIPTORS,
  clamp,
  type TuningConfig,
  type TuningDescriptor,
  type TuningGroup,
  type WorldState
} from '../../contracts';

interface GroupMeta {
  readonly id: TuningGroup;
  readonly label: string;
}

const GROUPS: readonly GroupMeta[] = [
  { id: 'VEHICLE', label: 'VEHICLE' },
  { id: 'HARPOON', label: 'HARPOON' },
  { id: 'COMBAT', label: 'COMBAT' },
  { id: 'SIGNS', label: 'SIGNS' },
  { id: 'ALCHEMY_HEAT', label: 'ALCHEMY' }
];

interface SliderBinding {
  desc: TuningDescriptor;
  input: HTMLInputElement;
  valueEl: HTMLSpanElement;
}

export interface TweakPanelHandle {
  panel: HTMLDivElement;
  isOpen: () => boolean;
  toggle: (forceOpen?: boolean) => void;
  syncFromWorld: () => void;
  dispose: () => void;
}

function formatTuningValue(val: number, step: number, unit: string): string {
  let decimals = 0;
  if (step < 0.05) {
    decimals = 2;
  } else if (step < 1) {
    decimals = 1;
  }
  const numStr = val.toFixed(decimals);
  return unit ? `${numStr} ${unit}` : numStr;
}

function isTextEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  if (tag === 'TEXTAREA') {
    return true;
  }
  if (tag === 'INPUT') {
    const input = target as HTMLInputElement;
    return input.type !== 'range' && input.type !== 'button' && input.type !== 'checkbox';
  }
  return target.isContentEditable;
}

export function createF5TweakPanel(
  root: HTMLElement,
  world: WorldState,
  onToggleStateChange?: (open: boolean) => void
): TweakPanelHandle {
  let open = false;
  let activeGroup: TuningGroup = 'VEHICLE';
  const bindings: SliderBinding[] = [];
  const groupContainers = new Map<TuningGroup, HTMLDivElement>();
  const tabButtons = new Map<TuningGroup, HTMLButtonElement>();

  const panel = document.createElement('div');
  panel.id = 'f5-tweak-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Runtime Tuning Panel');

  // Header
  const header = document.createElement('div');
  header.className = 'lh-tweak-header';
  const title = document.createElement('span');
  title.className = 'lh-tweak-title';
  title.textContent = `F5 TWEAK // ${TUNING_DESCRIPTORS.length} PARAMS`;
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lh-btn';
  closeBtn.textContent = 'CLOSE [F5]';
  header.appendChild(title);
  header.appendChild(closeBtn);
  panel.appendChild(header);

  // Tabs
  const tabsBar = document.createElement('div');
  tabsBar.className = 'lh-tweak-tabs';
  const body = document.createElement('div');
  body.className = 'lh-tweak-body';

  for (let i = 0; i < GROUPS.length; i++) {
    const g = GROUPS[i];
    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.className = 'lh-tab-btn';
    tabBtn.textContent = g.label;
    tabBtn.dataset.group = g.id;
    tabButtons.set(g.id, tabBtn);
    tabsBar.appendChild(tabBtn);

    const container = document.createElement('div');
    container.className = 'lh-tweak-group';
    container.dataset.group = g.id;
    groupContainers.set(g.id, container);
    body.appendChild(container);
  }
  panel.appendChild(tabsBar);
  panel.appendChild(body);

  // Dynamically populate sliders from TUNING_DESCRIPTORS
  for (let i = 0; i < TUNING_DESCRIPTORS.length; i++) {
    const desc = TUNING_DESCRIPTORS[i];
    const container = groupContainers.get(desc.group);
    if (!container) {
      continue;
    }

    const row = document.createElement('div');
    row.className = 'lh-slider-row';

    const top = document.createElement('div');
    top.className = 'lh-slider-top';
    const labelEl = document.createElement('label');
    labelEl.className = 'lh-slider-label';
    const inputId = `tweak-slider-${desc.key}`;
    labelEl.htmlFor = inputId;
    labelEl.textContent = desc.label;

    const valueEl = document.createElement('span');
    valueEl.className = 'lh-slider-value';
    valueEl.id = `tweak-val-${desc.key}`;

    top.appendChild(labelEl);
    top.appendChild(valueEl);

    const input = document.createElement('input');
    input.type = 'range';
    input.id = inputId;
    input.className = 'lh-slider-input';
    input.min = String(desc.min);
    input.max = String(desc.max);
    input.step = String(desc.step);

    const initialVal = world.tuning[desc.key];
    input.value = String(initialVal);
    valueEl.textContent = formatTuningValue(initialVal, desc.step, desc.unit);

    const stopSliderPropagation = (e: Event): void => {
      e.stopPropagation();
    };
    input.addEventListener('pointerdown', stopSliderPropagation);
    input.addEventListener('pointermove', stopSliderPropagation);
    input.addEventListener('touchstart', stopSliderPropagation, { passive: true });
    input.addEventListener('touchmove', stopSliderPropagation, { passive: true });

    input.addEventListener('input', () => {
      const parsed = Number(input.value);
      if (!Number.isFinite(parsed)) {
        return;
      }
      const nextVal = clamp(parsed, desc.min, desc.max);
      world.tuning[desc.key] = nextVal;
      valueEl.textContent = formatTuningValue(nextVal, desc.step, desc.unit);
      statusEl.textContent = `Applied ${desc.key} = ${formatTuningValue(nextVal, desc.step, desc.unit)}`;
    });

    row.appendChild(top);
    row.appendChild(input);
    container.appendChild(row);
    bindings.push({ desc, input, valueEl });
  }

  // Footer
  const footer = document.createElement('div');
  footer.className = 'lh-tweak-footer';

  const actions = document.createElement('div');
  actions.className = 'lh-tweak-actions';

  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.id = 'btn-reset-tuning';
  resetBtn.className = 'lh-btn lh-btn-crimson';
  resetBtn.textContent = 'Reset Defaults';

  const exportBtn = document.createElement('button');
  exportBtn.type = 'button';
  exportBtn.id = 'btn-export-config';
  exportBtn.className = 'lh-btn lh-btn-amber';
  exportBtn.textContent = 'Export to Config';

  actions.appendChild(resetBtn);
  actions.appendChild(exportBtn);

  const statusEl = document.createElement('div');
  statusEl.id = 'tweak-status';
  statusEl.textContent = 'Live tuning active. Press F5 or ` to hide.';

  const exportTextarea = document.createElement('textarea');
  exportTextarea.id = 'export-json-output';
  exportTextarea.readOnly = true;
  exportTextarea.placeholder = 'Click "Export to Config" to serialize live TuningConfig JSON...';
  exportTextarea.setAttribute('aria-label', 'Exported Tuning JSON');

  footer.appendChild(actions);
  footer.appendChild(statusEl);
  footer.appendChild(exportTextarea);
  panel.appendChild(footer);

  root.appendChild(panel);

  function selectGroup(group: TuningGroup): void {
    activeGroup = group;
    for (let i = 0; i < GROUPS.length; i++) {
      const id = GROUPS[i].id;
      const tab = tabButtons.get(id);
      const container = groupContainers.get(id);
      const active = id === activeGroup;
      if (tab) {
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      }
      if (container) {
        container.hidden = !active;
      }
    }
  }

  function syncFromWorld(): void {
    for (let i = 0; i < bindings.length; i++) {
      const b = bindings[i];
      const val = world.tuning[b.desc.key];
      if (inputNeedsUpdate(b.input, val)) {
        b.input.value = String(val);
      }
      b.valueEl.textContent = formatTuningValue(val, b.desc.step, b.desc.unit);
    }
  }

  function inputNeedsUpdate(el: HTMLInputElement, val: number): boolean {
    const current = Number(el.value);
    return !Number.isFinite(current) || Math.abs(current - val) > 1e-6;
  }

  function setOpen(nextOpen: boolean): void {
    open = nextOpen;
    panel.hidden = !open;
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      syncFromWorld();
    }
    onToggleStateChange?.(open);
  }

  function toggle(forceOpen?: boolean): void {
    setOpen(forceOpen !== undefined ? forceOpen : !open);
  }

  // Event listeners
  tabsBar.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLButtonElement)) {
      return;
    }
    const groupId = target.dataset.group as TuningGroup | undefined;
    if (groupId && groupContainers.has(groupId)) {
      selectGroup(groupId);
    }
  });

  closeBtn.addEventListener('click', () => {
    setOpen(false);
  });

  resetBtn.addEventListener('click', () => {
    const keys = Object.keys(DEFAULT_TUNING) as Array<keyof TuningConfig>;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      world.tuning[k] = DEFAULT_TUNING[k];
    }
    syncFromWorld();
    exportTextarea.value = JSON.stringify(world.tuning, null, 2);
    statusEl.textContent = `Defaults restored across all ${TUNING_DESCRIPTORS.length} tuning parameters.`;
  });

  exportBtn.addEventListener('click', () => {
    const json = JSON.stringify(world.tuning, null, 2);
    exportTextarea.value = json;
    let status = 'Exported JSON to inspector';

    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(json).then(
        () => {
          statusEl.textContent = 'Exported JSON, copied to clipboard & downloaded leviathan-tuning.json.';
        },
        (err: unknown) => {
          const reason = err instanceof Error ? err.message : 'permission denied';
          statusEl.textContent = `Exported JSON & downloaded (clipboard skipped: ${reason}).`;
        }
      );
      status = 'Exported JSON, copying to clipboard...';
    }

    if (
      typeof Blob !== 'undefined' &&
      typeof URL !== 'undefined' &&
      typeof URL.createObjectURL === 'function' &&
      typeof URL.revokeObjectURL === 'function'
    ) {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'leviathan-tuning.json';
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      status += ' + downloaded leviathan-tuning.json';
    }

    statusEl.textContent = status;
  });

  const onKeyDown = (e: KeyboardEvent): void => {
    if (e.key === 'F5') {
      e.preventDefault();
      e.stopPropagation();
      toggle();
      return;
    }
    if ((e.key === '`' || e.code === 'Backquote') && !isTextEditableTarget(e.target)) {
      e.preventDefault();
      toggle();
      return;
    }
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
    }
  };

  window.addEventListener('keydown', onKeyDown, true);
  const stopPanelPropagation = (e: Event): void => {
    e.stopPropagation();
  };
  panel.addEventListener('pointerdown', stopPanelPropagation);
  panel.addEventListener('pointermove', stopPanelPropagation);
  panel.addEventListener('touchstart', stopPanelPropagation, { passive: true });
  panel.addEventListener('touchmove', stopPanelPropagation, { passive: true });
  panel.addEventListener('wheel', stopPanelPropagation, { passive: true });

  panel.addEventListener('keydown', (e) => {
    if (e.key !== 'F5' && e.key !== '`' && e.key !== 'Escape') {
      e.stopPropagation();
    }
  });

  selectGroup('VEHICLE');
  setOpen(false);

  return {
    panel,
    isOpen: () => open,
    toggle,
    syncFromWorld,
    dispose: () => {
      window.removeEventListener('keydown', onKeyDown, true);
      panel.remove();
    }
  };
}
