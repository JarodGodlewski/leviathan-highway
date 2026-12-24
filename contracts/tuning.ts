export interface TuningConfig {
  // Vehicle & Pacejka tire dynamics
  tireLateralGrip: number;
  pacejkaB: number;
  pacejkaC: number;
  pacejkaD: number;
  driftRearGripMult: number;
  yawDampingTorque: number;
  maxSteerRad: number;
  engineForceN: number;
  nitroImpulseN: number;
  nitroDrainPerSec: number;
  rigMassKg: number;
  suspStiffnessAsphalt: number;
  suspDampingAsphalt: number;
  suspStiffnessCoral: number;
  suspDampingCoral: number;
  rideHeightAsphaltM: number;
  rideHeightCoralM: number;
  hurricaneGripMult: number;

  // Harpoon physics
  harpoonMaxRangeM: number;
  harpoonProjectileSpeedMps: number;
  harpoonSpringK: number;
  harpoonDamperC: number;
  harpoonReelSpeedMps: number;
  harpoonReelForceN: number;
  armorPlateBreakForceN: number;
  thermiteBreakMult: number;

  // Stalker combat, dodge, parry, signs
  moveSpeedMps: number;
  sprintSpeedMps: number;
  meleeHitstopMs: number;
  meleeLightDamage: number;
  meleeHeavyDamage: number;
  dismemberThresholdRatio: number;
  dodgeDurationMs: number;
  dodgeSpeedMps: number;
  dodgeIframeStartMs: number;
  dodgeIframeEndMs: number;
  parryWindowMs: number;
  inputBufferMs: number;
  coyoteTimeMs: number;
  signCooldownArcSnapSec: number;
  signCooldownSlagFlareSec: number;
  signCooldownKineticWardSec: number;
  signCooldownSirenHexSec: number;
  sirenHexDurationSec: number;

  // Alchemy, Toxicity & Heat
  toxicityPerDecoction: number;
  toxicityDecayPerSec: number;
  toxicityBerserkThreshold: number;
  toxicityBerserkDamageMult: number;
  toxicityBleedHpPerSec: number;
  heatEscalationMult: number;
  cloutWitnessMult: number;
  heatDecayPerSec: number;
}

export type TuningGroup = 'VEHICLE' | 'HARPOON' | 'COMBAT' | 'SIGNS' | 'ALCHEMY_HEAT';

export interface TuningDescriptor {
  readonly key: keyof TuningConfig;
  readonly label: string;
  readonly group: TuningGroup;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly unit: string;
}

export const DEFAULT_TUNING: Readonly<TuningConfig> = {
  tireLateralGrip: 1.18,
  pacejkaB: 8.5,
  pacejkaC: 1.55,
  pacejkaD: 1.0,
  driftRearGripMult: 0.48,
  yawDampingTorque: 6200,
  maxSteerRad: 0.56,
  engineForceN: 26000,
  nitroImpulseN: 34000,
  nitroDrainPerSec: 28,
  rigMassKg: 1950,
  suspStiffnessAsphalt: 42000,
  suspDampingAsphalt: 5600,
  suspStiffnessCoral: 28000,
  suspDampingCoral: 4200,
  rideHeightAsphaltM: 0.62,
  rideHeightCoralM: 0.96,
  hurricaneGripMult: 0.68,

  harpoonMaxRangeM: 58,
  harpoonProjectileSpeedMps: 145,
  harpoonSpringK: 4800,
  harpoonDamperC: 850,
  harpoonReelSpeedMps: 16,
  harpoonReelForceN: 22000,
  armorPlateBreakForceN: 26000,
  thermiteBreakMult: 0.62,

  moveSpeedMps: 7.4,
  sprintSpeedMps: 11.2,
  meleeHitstopMs: 65,
  meleeLightDamage: 24,
  meleeHeavyDamage: 52,
  dismemberThresholdRatio: 0.35,
  dodgeDurationMs: 480,
  dodgeSpeedMps: 12.5,
  dodgeIframeStartMs: 50,
  dodgeIframeEndMs: 300,
  parryWindowMs: 220,
  inputBufferMs: 150,
  coyoteTimeMs: 120,
  signCooldownArcSnapSec: 5.5,
  signCooldownSlagFlareSec: 7.0,
  signCooldownKineticWardSec: 10.0,
  signCooldownSirenHexSec: 14.0,
  sirenHexDurationSec: 8.0,

  toxicityPerDecoction: 42,
  toxicityDecayPerSec: 1.6,
  toxicityBerserkThreshold: 75,
  toxicityBerserkDamageMult: 1.55,
  toxicityBleedHpPerSec: 2.2,
  heatEscalationMult: 1.0,
  cloutWitnessMult: 1.25,
  heatDecayPerSec: 1.4
};

export function createMutableTuning(): TuningConfig {
  return { ...DEFAULT_TUNING };
}

export const TUNING_DESCRIPTORS: ReadonlyArray<TuningDescriptor> = [
  { key: 'tireLateralGrip', label: 'Tire Lateral Grip', group: 'VEHICLE', min: 0.4, max: 2.5, step: 0.02, unit: 'mu' },
  { key: 'pacejkaB', label: 'Pacejka Stiffness B', group: 'VEHICLE', min: 3, max: 18, step: 0.2, unit: '' },
  { key: 'pacejkaC', label: 'Pacejka Shape C', group: 'VEHICLE', min: 1.0, max: 2.4, step: 0.05, unit: '' },
  { key: 'pacejkaD', label: 'Pacejka Peak D', group: 'VEHICLE', min: 0.5, max: 1.8, step: 0.05, unit: '' },
  { key: 'driftRearGripMult', label: 'Drift Rear Grip Mult', group: 'VEHICLE', min: 0.15, max: 1.0, step: 0.02, unit: 'x' },
  { key: 'yawDampingTorque', label: 'Yaw Damping Torque', group: 'VEHICLE', min: 1000, max: 15000, step: 250, unit: 'Nm' },
  { key: 'maxSteerRad', label: 'Max Steer Angle', group: 'VEHICLE', min: 0.25, max: 0.85, step: 0.01, unit: 'rad' },
  { key: 'engineForceN', label: 'V8 Engine Force', group: 'VEHICLE', min: 10000, max: 50000, step: 500, unit: 'N' },
  { key: 'nitroImpulseN', label: 'Nitro-Ichor Force', group: 'VEHICLE', min: 10000, max: 65000, step: 1000, unit: 'N' },
  { key: 'nitroDrainPerSec', label: 'Nitro Drain Rate', group: 'VEHICLE', min: 5, max: 60, step: 1, unit: '/s' },
  { key: 'rigMassKg', label: 'Fury-Rig Mass', group: 'VEHICLE', min: 1100, max: 3500, step: 50, unit: 'kg' },
  { key: 'suspStiffnessAsphalt', label: 'Asphalt Susp Stiffness', group: 'VEHICLE', min: 18000, max: 70000, step: 1000, unit: 'N/m' },
  { key: 'suspDampingAsphalt', label: 'Asphalt Susp Damping', group: 'VEHICLE', min: 1500, max: 12000, step: 250, unit: 'Ns/m' },
  { key: 'suspStiffnessCoral', label: 'Coral Susp Stiffness', group: 'VEHICLE', min: 12000, max: 55000, step: 1000, unit: 'N/m' },
  { key: 'suspDampingCoral', label: 'Coral Susp Damping', group: 'VEHICLE', min: 1200, max: 10000, step: 250, unit: 'Ns/m' },
  { key: 'rideHeightAsphaltM', label: 'Ride Height Asphalt', group: 'VEHICLE', min: 0.35, max: 0.9, step: 0.02, unit: 'm' },
  { key: 'rideHeightCoralM', label: 'Ride Height Coral', group: 'VEHICLE', min: 0.65, max: 1.4, step: 0.02, unit: 'm' },
  { key: 'hurricaneGripMult', label: 'Hurricane Grip Mult', group: 'VEHICLE', min: 0.3, max: 1.0, step: 0.02, unit: 'x' },

  { key: 'harpoonMaxRangeM', label: 'Harpoon Max Range', group: 'HARPOON', min: 25, max: 95, step: 1, unit: 'm' },
  { key: 'harpoonProjectileSpeedMps', label: 'Harpoon Speed', group: 'HARPOON', min: 60, max: 240, step: 5, unit: 'm/s' },
  { key: 'harpoonSpringK', label: 'Winch Spring K', group: 'HARPOON', min: 1500, max: 12000, step: 250, unit: 'N/m' },
  { key: 'harpoonDamperC', label: 'Winch Damper C', group: 'HARPOON', min: 200, max: 3000, step: 50, unit: 'Ns/m' },
  { key: 'harpoonReelSpeedMps', label: 'Winch Reel Speed', group: 'HARPOON', min: 6, max: 32, step: 1, unit: 'm/s' },
  { key: 'harpoonReelForceN', label: 'Winch Reel Force', group: 'HARPOON', min: 8000, max: 45000, step: 1000, unit: 'N' },
  { key: 'armorPlateBreakForceN', label: 'Plate Break Force', group: 'HARPOON', min: 10000, max: 60000, step: 1000, unit: 'N' },
  { key: 'thermiteBreakMult', label: 'Thermite Break Mult', group: 'HARPOON', min: 0.3, max: 1.0, step: 0.02, unit: 'x' },

  { key: 'moveSpeedMps', label: 'Foot Move Speed', group: 'COMBAT', min: 4, max: 12, step: 0.2, unit: 'm/s' },
  { key: 'sprintSpeedMps', label: 'Sprint Speed', group: 'COMBAT', min: 7, max: 18, step: 0.2, unit: 'm/s' },
  { key: 'meleeHitstopMs', label: 'Melee Hitstop', group: 'COMBAT', min: 0, max: 180, step: 5, unit: 'ms' },
  { key: 'meleeLightDamage', label: 'Light Attack Dmg', group: 'COMBAT', min: 8, max: 60, step: 1, unit: 'hp' },
  { key: 'meleeHeavyDamage', label: 'Heavy Attack Dmg', group: 'COMBAT', min: 20, max: 120, step: 2, unit: 'hp' },
  { key: 'dismemberThresholdRatio', label: 'Dismember Ratio', group: 'COMBAT', min: 0.1, max: 0.65, step: 0.02, unit: '' },
  { key: 'dodgeDurationMs', label: 'Dodge Duration', group: 'COMBAT', min: 260, max: 800, step: 10, unit: 'ms' },
  { key: 'dodgeSpeedMps', label: 'Dodge Speed', group: 'COMBAT', min: 6, max: 20, step: 0.5, unit: 'm/s' },
  { key: 'dodgeIframeStartMs', label: 'I-Frame Start', group: 'COMBAT', min: 0, max: 150, step: 5, unit: 'ms' },
  { key: 'dodgeIframeEndMs', label: 'I-Frame End', group: 'COMBAT', min: 150, max: 500, step: 5, unit: 'ms' },
  { key: 'parryWindowMs', label: 'Parry Window', group: 'COMBAT', min: 80, max: 450, step: 10, unit: 'ms' },
  { key: 'inputBufferMs', label: 'Input Buffer', group: 'COMBAT', min: 40, max: 320, step: 10, unit: 'ms' },
  { key: 'coyoteTimeMs', label: 'Coyote Time', group: 'COMBAT', min: 40, max: 260, step: 10, unit: 'ms' },

  { key: 'signCooldownArcSnapSec', label: 'Arc-Snap CD', group: 'SIGNS', min: 1.5, max: 15, step: 0.5, unit: 's' },
  { key: 'signCooldownSlagFlareSec', label: 'Slag-Flare CD', group: 'SIGNS', min: 2, max: 18, step: 0.5, unit: 's' },
  { key: 'signCooldownKineticWardSec', label: 'Kinetic-Ward CD', group: 'SIGNS', min: 3, max: 22, step: 0.5, unit: 's' },
  { key: 'signCooldownSirenHexSec', label: 'Siren-Hex CD', group: 'SIGNS', min: 4, max: 25, step: 0.5, unit: 's' },
  { key: 'sirenHexDurationSec', label: 'Siren-Hex Duration', group: 'SIGNS', min: 3, max: 16, step: 0.5, unit: 's' },

  { key: 'toxicityPerDecoction', label: 'Toxicity / Decoction', group: 'ALCHEMY_HEAT', min: 15, max: 85, step: 1, unit: '%' },
  { key: 'toxicityDecayPerSec', label: 'Toxicity Decay', group: 'ALCHEMY_HEAT', min: 0.2, max: 8, step: 0.2, unit: '%/s' },
  { key: 'toxicityBerserkThreshold', label: 'Berserk Threshold', group: 'ALCHEMY_HEAT', min: 50, max: 95, step: 1, unit: '%' },
  { key: 'toxicityBerserkDamageMult', label: 'Berserk Dmg Mult', group: 'ALCHEMY_HEAT', min: 1.1, max: 2.5, step: 0.05, unit: 'x' },
  { key: 'toxicityBleedHpPerSec', label: 'Toxicity Bleed HP', group: 'ALCHEMY_HEAT', min: 0, max: 10, step: 0.2, unit: 'hp/s' },
  { key: 'heatEscalationMult', label: 'Heat Escalation Mult', group: 'ALCHEMY_HEAT', min: 0.3, max: 3.0, step: 0.1, unit: 'x' },
  { key: 'cloutWitnessMult', label: 'Clout Witness Mult', group: 'ALCHEMY_HEAT', min: 0.3, max: 3.0, step: 0.1, unit: 'x' },
  { key: 'heatDecayPerSec', label: 'Heat Decay Rate', group: 'ALCHEMY_HEAT', min: 0.2, max: 8.0, step: 0.2, unit: '/s' }
];
