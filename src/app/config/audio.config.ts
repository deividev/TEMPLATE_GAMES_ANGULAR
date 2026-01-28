export const AUDIO_CONFIG = {
  volumes: {
    master: 1.0,
    ambient: 0.12,
    uiClicks: 0.18,
    terminalOk: 0.20,
    terminalError: 0.28,
    incidentStart: 0.22,
    traceStart: 0.30,
    tracePulseMin: 0.18,
    tracePulseMax: 0.26,
    hudMin: 0.16,
    hudMax: 0.24,
    endSuccess: 0.28,
    endFail: 0.32
  },
  cooldownsMs: { exposureWarning: 8000, exposureDanger: 5000, corruptionWarning: 10000, corruptionDanger: 7000, powerDanger: 9000 },
  ducking: { duckDurationMs: 150 }
};
