// Placeholder for network disorder profiles (edge/fog/cloud/drift)
export const PROFILES = {
  edge: {
    jitter: 0.3,
    packetLoss: 0.05,
    reorderRate: 0.1
  },
  fog: {
    jitter: 0.15,
    packetLoss: 0.02,
    reorderRate: 0.05
  },
  cloud: {
    jitter: 0.05,
    packetLoss: 0.001,
    reorderRate: 0.01
  }
};