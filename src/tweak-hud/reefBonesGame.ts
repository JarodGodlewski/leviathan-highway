import {
  clamp,
  nextRandInt,
  type ReefBonesState,
  type TotemId,
  type WorldState,
  type XorShift32State
} from '../../contracts';

const INITIAL_PLAYER_CHIPS = 500;
const INITIAL_HOUSE_CHIPS = 1200;
const INITIAL_BET = 100;
const MIN_BET = 25;

const rngScratch: XorShift32State = { seed: 1 };

interface HandRank {
  score: number;
  label: string;
}

function evaluateHand(dice: readonly [number, number, number]): HandRank {
  const a = dice[0];
  const b = dice[1];
  const c = dice[2];
  const sum = a + b + c;

  if (a === b && b === c) {
    return {
      score: 3_000_000 + a * 1000 + sum,
      label: `TRIPLE ${a}s`
    };
  }

  if (a === b || b === c || a === c) {
    let pairVal = a;
    let kicker = c;
    if (b === c) {
      pairVal = b;
      kicker = a;
    } else if (a === c) {
      pairVal = a;
      kicker = b;
    }
    return {
      score: 2_000_000 + pairVal * 1000 + kicker * 10 + sum,
      label: `PAIR ${pairVal}s (K:${kicker})`
    };
  }

  return {
    score: 1_000_000 + sum,
    label: `SUM ${sum}`
  };
}

export function formatReefBonesHand(dice: readonly [number, number, number]): string {
  return evaluateHand(dice).label;
}

export function createInitialReefBonesState(): ReefBonesState {
  return {
    open: false,
    playerChips: INITIAL_PLAYER_CHIPS,
    houseChips: INITIAL_HOUSE_CHIPS,
    currentBet: INITIAL_BET,
    playerDice: [1, 1, 1],
    houseDice: [1, 1, 1],
    availableTotems: {
      KRAKEN_FANG: true,
      SIREN_SCALE: true,
      ABYSSAL_SKULL: true
    },
    usedTotemThisRound: false,
    roundStatus: 'BETTING',
    statusMessage: 'Place your wager and roll the Reef-Bones.'
  };
}

export function rollReefBonesRound(world: WorldState, bet: number): void {
  const rb = world.reefBones;
  if (rb.playerChips <= 0) {
    rb.currentBet = 0;
    rb.roundStatus = 'BETTING';
    rb.statusMessage = 'Out of chips. Win cargo payouts or restake before rolling.';
    return;
  }

  const effectiveMin = Math.min(MIN_BET, rb.playerChips);
  const clampedBet = Math.round(clamp(bet, effectiveMin, rb.playerChips));
  rb.currentBet = clampedBet;

  rngScratch.seed = world.rngSeed;
  rb.playerDice[0] = nextRandInt(rngScratch, 1, 6);
  rb.playerDice[1] = nextRandInt(rngScratch, 1, 6);
  rb.playerDice[2] = nextRandInt(rngScratch, 1, 6);
  rb.houseDice[0] = nextRandInt(rngScratch, 1, 6);
  rb.houseDice[1] = nextRandInt(rngScratch, 1, 6);
  rb.houseDice[2] = nextRandInt(rngScratch, 1, 6);
  world.rngSeed = rngScratch.seed;

  rb.roundStatus = 'ROLLED';
  rb.usedTotemThisRound = false;

  const pLabel = formatReefBonesHand(rb.playerDice);
  const hLabel = formatReefBonesHand(rb.houseDice);
  rb.statusMessage = `Rolled ${pLabel} vs House ${hLabel}. Invoke a totem or settle.`;
}

function findLowestDieIdx(dice: readonly [number, number, number]): number {
  let idx = 0;
  if (dice[1] < dice[idx]) idx = 1;
  if (dice[2] < dice[idx]) idx = 2;
  return idx;
}

function findHighestDieIdx(dice: readonly [number, number, number]): number {
  let idx = 0;
  if (dice[1] > dice[idx]) idx = 1;
  if (dice[2] > dice[idx]) idx = 2;
  return idx;
}

export function playReefBonesTotem(world: WorldState, totem: TotemId): void {
  const rb = world.reefBones;
  if (!rb.availableTotems[totem]) {
    rb.statusMessage = `${totem} is already spent.`;
    return;
  }
  if (rb.usedTotemThisRound) {
    rb.statusMessage = 'Only one totem may be invoked per round.';
    return;
  }

  switch (totem) {
    case 'KRAKEN_FANG': {
      if (rb.roundStatus !== 'ROLLED') {
        rb.statusMessage = 'Roll the bones first to invoke Kraken Fang.';
        return;
      }
      const lowIdx = findLowestDieIdx(rb.playerDice);
      const prev = rb.playerDice[lowIdx];
      rb.playerDice[lowIdx] = 6;
      rb.availableTotems.KRAKEN_FANG = false;
      rb.usedTotemThisRound = true;
      rb.statusMessage = `KRAKEN FANG rerolled die ${lowIdx + 1} (${prev} -> 6). Now: ${formatReefBonesHand(rb.playerDice)}.`;
      break;
    }
    case 'SIREN_SCALE': {
      if (rb.roundStatus !== 'ROLLED') {
        rb.statusMessage = 'Roll the bones first to invoke Siren Scale.';
        return;
      }
      const highIdx = findHighestDieIdx(rb.houseDice);
      const prev = rb.houseDice[highIdx];
      const next = Math.max(1, prev - 2);
      rb.houseDice[highIdx] = next;
      rb.availableTotems.SIREN_SCALE = false;
      rb.usedTotemThisRound = true;
      rb.statusMessage = `SIREN SCALE dragged house die ${highIdx + 1} (${prev} -> ${next}). House: ${formatReefBonesHand(rb.houseDice)}.`;
      break;
    }
    case 'ABYSSAL_SKULL': {
      if (rb.roundStatus !== 'ROLLED') {
        rb.statusMessage = 'Roll the bones first to invoke Abyssal Skull.';
        return;
      }
      rb.availableTotems.ABYSSAL_SKULL = false;
      rb.usedTotemThisRound = true;
      rb.currentBet = Math.max(MIN_BET, Math.min(rb.playerChips, rb.currentBet * 2));
      rb.statusMessage = `ABYSSAL SKULL doubled the wager to ${rb.currentBet} chips!`;
      break;
    }
  }
}

export function settleReefBonesRound(world: WorldState): void {
  const rb = world.reefBones;
  if (rb.roundStatus !== 'ROLLED') {
    rb.statusMessage = 'Roll a fresh hand before settling.';
    return;
  }

  const playerHand = evaluateHand(rb.playerDice);
  const houseHand = evaluateHand(rb.houseDice);

  if (playerHand.score > houseHand.score) {
    const payout = Math.max(0, Math.min(rb.currentBet, rb.houseChips));
    rb.playerChips += payout;
    rb.houseChips -= payout;
    rb.roundStatus = 'PLAYER_WIN';
    rb.statusMessage = `YOU WIN +${payout} chips (${playerHand.label} beats ${houseHand.label}).`;
  } else if (houseHand.score > playerHand.score) {
    const loss = Math.max(0, Math.min(rb.currentBet, rb.playerChips));
    rb.playerChips -= loss;
    rb.houseChips += loss;
    rb.roundStatus = 'HOUSE_WIN';
    rb.statusMessage = `HOUSE WINS -${loss} chips (${houseHand.label} beats ${playerHand.label}).`;
  } else {
    rb.roundStatus = 'PUSH';
    rb.statusMessage = `PUSH (${playerHand.label} ties ${houseHand.label}). Wager returned.`;
  }
}
