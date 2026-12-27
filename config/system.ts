// Problem 2 CloudWise system parameters and fictional ABES Cloud rate card.
export const SYSTEM = {
  targetUtilisation: 0.70,
  minimumInstances: 1,
  scaleUpDelayHours: 1,
  hoursPerMonth: 720,
  daysPerMonth: 30,
  prices: {
    small: { hourly: 4, capacity: 100, label: "IaaS VM Small (2 vCPU, 4 GB)" },
    medium: { hourly: 8, capacity: 200, label: "IaaS VM Medium (4 vCPU, 8 GB)" },
    large: { hourly: 16, capacity: 400, label: "IaaS VM Large (8 vCPU, 16 GB)" },
    paas: { hourly: 6, capacity: 150, label: "PaaS app instance" },
    saasPerUser: 150,
    storagePerGb: 2,
    transferPerGb: 5,
    onPremOneTime: 240000,
    onPremMonths: 36,
    onPremMonthlyUpkeep: 3000,
    reservedDiscount: 0.40
  }
} as const;
