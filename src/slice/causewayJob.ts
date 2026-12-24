import {
  emitEvent,
  type CausewayOutcome,
  type SplineSample,
  type WorldConsequenceLedger,
  type WorldState
} from '../../contracts';
import { sampleHighwaySpline } from '../convoy-beast';
import { applyOil, brewDecoction } from '../stalker';

const LEDGER_STORAGE_KEY = 'leviathan_highway_ledger_v1';
const SPOOR_SCAN_RANGE_SQ = 12 * 12;

const scratchJumpSample: SplineSample = {
  s: 0,
  pos: { x: 0, y: 0, z: 0 },
  tangent: { x: 0, y: 0, z: 1 },
  right: { x: 1, y: 0, z: 0 },
  yaw: 0,
  roadHalfWidthM: 20
};

let hijackAutoTimerSec = 0;

function readStorageLedger(): WorldConsequenceLedger | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    const raw = window.localStorage.getItem(LEDGER_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return null;
    }
    const candidate = parsed as Partial<WorldConsequenceLedger>;
    if (
      typeof candidate.cartelPower !== 'number' ||
      typeof candidate.communeStability !== 'number' ||
      typeof candidate.nightclubCashChips !== 'number' ||
      typeof candidate.ordnancePriceMult !== 'number' ||
      typeof candidate.cloutHeatMult !== 'number' ||
      typeof candidate.monsterMigrationInward !== 'boolean' ||
      !Array.isArray(candidate.entries)
    ) {
      return null;
    }
    const outcome = candidate.causewayJobOutcome;
    if (
      outcome !== 'PENDING' &&
      outcome !== 'CARTEL_SYNDICATE' &&
      outcome !== 'REFUGEE_COMMUNE' &&
      outcome !== 'VICE_NIGHTCLUB'
    ) {
      return null;
    }
    return {
      causewayJobOutcome: outcome,
      cartelPower: candidate.cartelPower,
      communeStability: candidate.communeStability,
      nightclubCashChips: candidate.nightclubCashChips,
      ordnancePriceMult: candidate.ordnancePriceMult,
      cloutHeatMult: candidate.cloutHeatMult,
      monsterMigrationInward: candidate.monsterMigrationInward,
      entries: candidate.entries.filter((item): item is string => typeof item === 'string').slice(-12)
    };
  } catch (err) {
    console.warn('Ledger load failed:', err);
    return null;
  }
}

export function loadLedgerIntoWorld(world: WorldState): void {
  const saved = readStorageLedger();
  if (saved) {
    world.ledger = saved;
    world.reefBones.playerChips = Math.max(world.reefBones.playerChips, saved.nightclubCashChips);
  }
}

export function persistLedger(world: WorldState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(world.ledger));
  } catch (err) {
    console.warn('Ledger persist failed:', err);
  }
}

export function runQuickPrep(world: WorldState, tick: number): void {
  brewDecoction(world, 'GROUNDING_DECOCTION', tick);
  applyOil(world, 'THERMITE_OIL', tick);
  world.quest.cluesInspected = world.spoorNodes.length;
  for (let i = 0; i < world.spoorNodes.length; i++) {
    world.spoorNodes[i].inspected = true;
  }
  world.quest.bannerText = 'PREP LOCKED: GROUNDING DECOCTION + THERMITE OIL ARMED';
  world.quest.bannerTimerSec = 2.6;
}

function setBanner(world: WorldState, text: string, durationSec = 3.2): void {
  world.quest.bannerText = text;
  world.quest.bannerTimerSec = durationSec;
}

export function jumpToAct(world: WorldState, act: 1 | 2 | 3, tick: number): void {
  hijackAutoTimerSec = 0;
  world.moralChoiceOpen = false;
  world.reefBones.open = false;
  world.harpoon.status = 'STOWED';
  world.harpoon.tensionN = 0;

  const tanker = world.convoy[0];
  if (act === 1) {
    sampleHighwaySpline(1112, scratchJumpSample);
    world.activeProtagonist = 'VANE';
    world.rig.aiOverwatchActive = false;
    world.rig.splineS = 1112;
    world.rig.pos.x = scratchJumpSample.pos.x - scratchJumpSample.right.x * 5.0;
    world.rig.pos.y = world.rig.currentRideHeightM;
    world.rig.pos.z = scratchJumpSample.pos.z - scratchJumpSample.right.z * 5.0;
    world.rig.vel.x = 0;
    world.rig.vel.y = 0;
    world.rig.vel.z = 0;
    world.rig.yaw = scratchJumpSample.yaw;
    world.rig.speedMps = 0;
    world.rig.speedMph = 0;

    sampleHighwaySpline(1116, scratchJumpSample);
    world.stalker.posture = 'ON_FOOT';
    world.stalker.boardedVehicleIdx = -1;
    world.stalker.aiControl = false;
    world.stalker.pos.x = scratchJumpSample.pos.x + scratchJumpSample.right.x * 1.2;
    world.stalker.pos.y = 0;
    world.stalker.pos.z = scratchJumpSample.pos.z + scratchJumpSample.right.z * 1.2;
    world.stalker.yaw = scratchJumpSample.yaw;
    world.stalker.hp = world.stalker.maxHp;
    world.stalker.toxicity = 0;
    world.stalker.berserkActive = false;

    world.lux.aiControl = true;
    world.lux.inRig = true;

    world.beast.state = 'DORMANT_SPOOR';
    world.beast.hp = world.beast.maxHp;
    world.beast.glandSevered = false;
    world.beast.onTankerRoof = false;
    tanker.splineS = 1265;
    tanker.hijacked = false;
    tanker.disabled = false;
    tanker.lateralOffsetM = 0;
    for (let i = 0; i < tanker.plates.length; i++) {
      tanker.plates[i].detached = false;
      tanker.plates[i].armorIntegrity = 1;
    }

    world.heat.heatScore = 0;
    world.heat.stars = 0;
    world.quest.phase = 'ACT1_FORENSIC_PREP';
    world.quest.objectiveText = 'ACT I: Inspect Sea-Wall wreck with Witch-Sight [V]';
    world.quest.subObjectiveText = 'Scan clues, brew oils [G], then press [TAB] to launch Hurricane Intercept';
    setBanner(world, 'ACT I: SEA-WALL FORENSIC PREP');
    return;
  }

  if (act === 2) {
    // Drop Lux directly into the Salt Trench Rift-Hurricane flanking the armored convoy
    sampleHighwaySpline(1650, scratchJumpSample);
    tanker.splineS = 1654;
    tanker.hijacked = false;
    tanker.disabled = false;
    tanker.speedMps = 40;
    tanker.targetSpeedMps = 44;
    tanker.lateralOffsetM = 0;
    tanker.pos.x = scratchJumpSample.pos.x;
    tanker.pos.y = 0;
    tanker.pos.z = scratchJumpSample.pos.z;
    tanker.yaw = scratchJumpSample.yaw;
    tanker.forward.x = scratchJumpSample.tangent.x;
    tanker.forward.z = scratchJumpSample.tangent.z;
    tanker.right.x = scratchJumpSample.right.x;
    tanker.right.z = scratchJumpSample.right.z;
    for (let i = 0; i < tanker.plates.length; i++) {
      tanker.plates[i].detached = false;
      tanker.plates[i].armorIntegrity = 1;
    }

    world.activeProtagonist = 'LUX';
    world.rig.aiOverwatchActive = false;
    world.rig.splineS = 1646;
    world.rig.pos.x = scratchJumpSample.pos.x - scratchJumpSample.right.x * 13.5;
    world.rig.pos.y = world.rig.currentRideHeightM;
    world.rig.pos.z = scratchJumpSample.pos.z - scratchJumpSample.right.z * 13.5;
    world.rig.yaw = scratchJumpSample.yaw;
    world.rig.forward.x = scratchJumpSample.tangent.x;
    world.rig.forward.z = scratchJumpSample.tangent.z;
    world.rig.right.x = scratchJumpSample.right.x;
    world.rig.right.z = scratchJumpSample.right.z;
    world.rig.vel.x = scratchJumpSample.tangent.x * 38;
    world.rig.vel.y = 0;
    world.rig.vel.z = scratchJumpSample.tangent.z * 38;
    world.rig.speedMps = 38;
    world.rig.speedMph = 38 * 2.236936;
    world.rig.nitroFuel = 100;
    world.rig.thermiteOilActive = true;

    world.lux.aiControl = false;
    world.lux.inRig = true;
    world.stalker.aiControl = true;
    world.stalker.posture = 'IN_RIG';
    world.stalker.hp = world.stalker.maxHp;

    world.beast.state = 'ROOF_LATCHED';
    world.beast.stateTimerMs = 900;
    world.beast.onTankerRoof = true;
    world.beast.hp = world.beast.maxHp;
    world.beast.glandSevered = false;
    world.beast.roofLocalPos.x = 0;
    world.beast.roofLocalPos.z = 3.8;

    world.quest.decoctionBrewed = true;
    world.quest.oilApplied = true;
    world.quest.platesRipped = 0;
    world.quest.beastSlain = false;
    world.quest.tankerHijacked = false;
    world.quest.phase = 'ACT2_HURRICANE_INTERCEPT';
    world.quest.objectiveText = 'ACT II: Harpoon tanker armor [F] + Reel [R], then Swap [TAB]';
    world.quest.subObjectiveText = 'Vault to the moving roof to slay the Voltaic Kraken-Hound';
    applyOil(world, 'THERMITE_OIL', tick);
    setBanner(world, 'ACT II: RIFT-HURRICANE CONVOY INTERCEPT');
    return;
  }

  // Act 3: CloutBleed getaway on Isla Vice neon causeway under 4-Star Heat
  sampleHighwaySpline(40, scratchJumpSample);
  world.activeProtagonist = 'LUX';
  world.rig.aiOverwatchActive = false;
  world.rig.splineS = 40;
  world.rig.pos.x = scratchJumpSample.pos.x;
  world.rig.pos.y = world.rig.currentRideHeightM;
  world.rig.pos.z = scratchJumpSample.pos.z;
  world.rig.yaw = scratchJumpSample.yaw;
  world.rig.forward.x = scratchJumpSample.tangent.x;
  world.rig.forward.z = scratchJumpSample.tangent.z;
  world.rig.right.x = scratchJumpSample.right.x;
  world.rig.right.z = scratchJumpSample.right.z;
  world.rig.vel.x = scratchJumpSample.tangent.x * 36;
  world.rig.vel.y = 0;
  world.rig.vel.z = scratchJumpSample.tangent.z * 36;
  world.rig.speedMps = 36;
  world.rig.speedMph = 36 * 2.236936;
  world.rig.mountedTrophy = 'KRAKEN_HOUND_HEAD';
  world.rig.nitroFuel = 100;

  world.lux.aiControl = false;
  world.lux.inRig = true;
  world.stalker.aiControl = true;
  world.stalker.posture = 'IN_RIG';

  world.beast.state = 'SLAIN_HARVESTABLE';
  world.beast.hp = 0;
  world.beast.glandSevered = true;

  tanker.splineS = 22;
  tanker.hijacked = true;
  tanker.disabled = false;

  world.quest.beastSlain = true;
  world.quest.tankerHijacked = true;
  world.quest.platesRipped = Math.max(1, world.quest.platesRipped);
  world.quest.phase = 'ACT3_CLOUT_GETAWAY';
  world.quest.objectiveText = 'ACT III: Reach Isla Vice Neon Drop-Zone (s=350) under 4-Star Heat';
  world.quest.subObjectiveText = 'CloutBleed witnesses are live! Outrun corporate war-rigs';
  world.heat.heatScore = 250;
  emitEvent(world.events, 'TANKER_HIJACKED', tick, 250, 0, -1, 'ICHOR_TANKER');
  setBanner(world, 'ACT III: 4-STAR CLOUTBLEED GETAWAY');
}

export function commitMoralChoice(
  world: WorldState,
  outcome: Exclude<CausewayOutcome, 'PENDING'>,
  tick: number
): void {
  const ledger = world.ledger;
  ledger.causewayJobOutcome = outcome;

  if (outcome === 'CARTEL_SYNDICATE') {
    ledger.cartelPower = Math.min(100, ledger.cartelPower + 28);
    ledger.communeStability = Math.max(0, ledger.communeStability - 18);
    ledger.ordnancePriceMult = 0.78;
    ledger.cloutHeatMult = 1.25;
    ledger.monsterMigrationInward = true;
    world.reefBones.playerChips += 250;
    ledger.entries.push('Payload sold to La Marea Cartel: cheap ordnance, inward monster migration.');
    setBanner(world, 'LEDGER MUTATED: CARTEL DOMINANCE (+CHIPS, CHEAPER AMMO, +HEAT)');
  } else if (outcome === 'REFUGEE_COMMUNE') {
    ledger.communeStability = Math.min(100, ledger.communeStability + 32);
    ledger.cartelPower = Math.max(0, ledger.cartelPower - 16);
    ledger.ordnancePriceMult = 1.05;
    ledger.cloutHeatMult = 0.75;
    ledger.monsterMigrationInward = false;
    world.reefBones.playerChips += 150;
    ledger.entries.push('Payload given to Sea-Wall Commune: lower street heat, stronger defenses.');
    setBanner(world, 'LEDGER MUTATED: COMMUNE PROTECTED (-25% CLOUT HEAT)');
  } else {
    ledger.nightclubCashChips += 600;
    ledger.cartelPower = Math.max(0, ledger.cartelPower - 8);
    ledger.ordnancePriceMult = 1.0;
    ledger.cloutHeatMult = 1.15;
    ledger.monsterMigrationInward = false;
    world.reefBones.playerChips += 600;
    ledger.entries.push('Payload laundered via Club Abyssl: +600 Reef-Bones chips, cartel retaliation.');
    setBanner(world, 'LEDGER MUTATED: VICE NIGHTCLUB (+600 REEF-BONES CHIPS)');
  }

  ledger.nightclubCashChips = world.reefBones.playerChips;
  persistLedger(world);

  world.moralChoiceOpen = false;
  world.quest.phase = 'COMPLETE_FREE_ROAM';
  world.quest.objectiveText = 'JOB COMPLETE: Free-Roam Gulf or play Reef-Bones [B]';
  world.quest.subObjectiveText = `Outcome: ${outcome.replace(/_/g, ' ')}`;
  world.reefBones.open = true;
  world.reefBones.statusMessage = 'Victory stakes unlocked! Place your bet and roll the bones.';
  emitEvent(world.events, 'CONSEQUENCE_COMMITTED', tick, 1, -1, -1, outcome);
}

export function stepCausewayJob(world: WorldState, dt: number, tick: number): void {
  const quest = world.quest;
  if (quest.bannerTimerSec > 0) {
    quest.bannerTimerSec = Math.max(0, quest.bannerTimerSec - dt);
  }

  switch (quest.phase) {
    case 'ACT1_FORENSIC_PREP': {
      // Witch-Sight automatically inspects nearby spoor nodes
      let count = 0;
      for (let i = 0; i < world.spoorNodes.length; i++) {
        const node = world.spoorNodes[i];
        if (!node.inspected) {
          const dx = node.pos.x - world.stalker.pos.x;
          const dz = node.pos.z - world.stalker.pos.z;
          const dSq = dx * dx + dz * dz;
          if ((world.stalker.witchSightActive && dSq <= SPOOR_SCAN_RANGE_SQ) || dSq <= 16) {
            node.inspected = true;
            emitEvent(world.events, 'SPOOR_INSPECTED', tick, i, i, -1, node.clueType);
            setBanner(world, `CLUE: ${node.diagnosisLabel}`, 3.5);
          }
        }
        if (node.inspected) count++;
      }
      quest.cluesInspected = count;

      if (world.activeProtagonist === 'LUX' || world.rig.splineS >= 1190) {
        quest.phase = 'ACT2_HURRICANE_INTERCEPT';
        quest.objectiveText = 'ACT II: Harpoon tanker armor [F] + Reel [R], then Swap [TAB]';
        quest.subObjectiveText = 'Voltaic Kraken-Hound ambushed the tanker inside the Rift-Hurricane!';
        world.beast.state = 'ROOF_LATCHED';
        world.beast.onTankerRoof = true;
        world.beast.stateTimerMs = 900;
        setBanner(world, 'ACT II: RIFT-HURRICANE CONVOY INTERCEPT');
      }
      break;
    }

    case 'ACT2_HURRICANE_INTERCEPT': {
      if (world.stalker.posture === 'BOARDED_ROOF' || world.stalker.posture === 'VAULTING_TO_ROOF') {
        quest.phase = 'ACT2_ROOF_DUEL';
        quest.objectiveText = 'ACT II: Slay the Kraken-Hound on the Tanker Roof [J/K/L/1-4]';
        quest.subObjectiveText = 'Dodge [Space] blue Voltaic arcs; Parry [Q] slams; cast Arc-Snap [1]';
        setBanner(world, 'ROOF DUEL: VOLTAIC KRAKEN-HOUND');
      } else if (quest.beastSlain) {
        quest.phase = 'ACT2_ROOF_DUEL';
      }
      break;
    }

    case 'ACT2_ROOF_DUEL': {
      if (quest.beastSlain) {
        hijackAutoTimerSec += dt;
        quest.objectiveText = 'Press [E] to Hijack Ichor-Tanker Payload!';
        quest.subObjectiveText = 'Trophy mounted on Fury-Rig prow. Prepare for CloutBleed Heat.';
        if (world.input.interactPressed || hijackAutoTimerSec >= 2.2) {
          hijackAutoTimerSec = 0;
          const tanker = world.convoy[0];
          tanker.hijacked = true;
          quest.tankerHijacked = true;
          world.activeProtagonist = 'LUX';
          world.rig.aiOverwatchActive = false;
          world.lux.aiControl = false;
          world.lux.inRig = true;
          world.stalker.aiControl = true;
          world.stalker.posture = 'IN_RIG';
          quest.phase = 'ACT3_CLOUT_GETAWAY';
          quest.objectiveText = 'ACT III: Reach Isla Vice Neon Drop-Zone (s=350) under 4-Star Heat';
          quest.subObjectiveText = 'CloutBleed cameras live! Cross the Sea-Wall gate back into Isla Vice';
          emitEvent(world.events, 'TANKER_HIJACKED', tick, 240, 0, -1, 'ICHOR_TANKER');
          setBanner(world, 'TANKER HIJACKED! 4-STAR CLOUTBLEED GETAWAY');
        }
      }
      break;
    }

    case 'ACT3_CLOUT_GETAWAY': {
      const s = world.rig.splineS;
      if (s >= 280 && s <= 1050) {
        quest.phase = 'ACT3_MORAL_CHOICE';
        world.moralChoiceOpen = true;
        quest.objectiveText = 'ACT III: Choose Payload Recipient';
        quest.subObjectiveText = 'Irreversible update to World Consequence Ledger';
        setBanner(world, 'ISLA VICE REACHED: CHOOSE FACTION RECIPIENT');
      }
      break;
    }

    case 'ACT3_MORAL_CHOICE':
    case 'COMPLETE_FREE_ROAM':
    default:
      break;
  }
}
