export const BALANCING = {
  exposureInitial: 15,
  exposureBasePerSec: 0.15,
  exposurePerExtraConnection: 0.05,
  exposureTraceSpikePerSec: 0.5,
  exposureModifiers: {
    openMirror: 2,
    wrongMirror: 12,
    correctMirror: -10,
    resolveTraceSpike: -15,
    timeoutTraceSpike: 30,
    commandError: 6
  },
  corruptionInitial: 5,
  corruptionBasePerSec: 0.05,
  corruptionModifiers: {
    puzzleError: 12,
    resolveChecksumA4: -20,
    resolveTraceSpike: 5,
    ignoreNodeBleed45s: 18,
    installPopup: 25,
    closePopup: -5
  },
  powerInitial: 80,
  powerDrainBasePerSec: 0.08,
  powerDangerThreshold: 20,
  powerModifiers: {
    restoreService: 10,
    quarantineNode: -8,
    rerouteSuccess: 5
  },
  warningThreshold: 70,
  dangerThreshold: 90,
  maxPopupsSimultaneous: 1,
  maxErrorsPerPuzzleBeforeHeavyPunish: 3
};
