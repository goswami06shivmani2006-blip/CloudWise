import { SYSTEM } from "@/config/system";

export type Workload = {
  name: string; users: number; traffic: number[]; storageGb: number; dataOutGb: number;
  needsOsControl: boolean; dataOnCampus: boolean;
};
const ceil = Math.ceil;
const money = (n:number) => Math.round(n*100)/100;

export function recommend(w: Workload) {
  let serviceModel = "PaaS";
  let serviceReason = "PaaS reduces infrastructure management while allowing the app to scale.";
  if (w.needsOsControl) {
    serviceModel = "IaaS";
    serviceReason = "OS-level control is required, so virtual machines are the suitable service model.";
  } else if (w.users >= 1000 && !w.needsOsControl) {
    serviceModel = "SaaS";
    serviceReason = "A standardised application for many users can be consumed as a subscription.";
  }
  let deploymentModel = "Public cloud";
  let deploymentReason = "No campus-only data constraint was selected, so public cloud is the simplest fit.";
  if (w.dataOnCampus && w.needsOsControl) {
    deploymentModel = "Hybrid cloud";
    deploymentReason = "Campus data must remain local while cloud compute can provide additional capacity.";
  } else if (w.dataOnCampus) {
    deploymentModel = "Private cloud";
    deploymentReason = "The data residency requirement points to a private environment on campus.";
  }
  return {serviceModel, serviceReason, deploymentModel, deploymentReason};
}
export function estimate(w: Workload) {
  const p = SYSTEM.prices, hrs = SYSTEM.hoursPerMonth;
  const storage = w.storageGb*p.storagePerGb, transfer = w.dataOutGb*p.transferPerGb;
  const peak = Math.max(...w.traffic, 0);
  const capacityFor = (capacity:number) => Math.max(SYSTEM.minimumInstances, ceil(peak/(capacity*SYSTEM.targetUtilisation)));
  const smallN=capacityFor(p.small.capacity), medN=capacityFor(p.medium.capacity), largeN=capacityFor(p.large.capacity);
  const onDemandCompute = smallN*p.small.hourly*hrs;
  const reservedCompute = onDemandCompute*(1-p.reservedDiscount);
  const mediumCompute = medN*p.medium.hourly*hrs;
  const largeCompute = largeN*p.large.hourly*hrs;
  const paasInstances = Math.max(1,ceil(peak/(p.paas.capacity*SYSTEM.targetUtilisation)));
  const paasCompute = paasInstances*p.paas.hourly*hrs;
  const saasCompute = w.users*p.saasPerUser;
  const onPrem = p.onPremOneTime/p.onPremMonths + p.onPremMonthlyUpkeep;
  const breakdown = [
    {name:"On-demand IaaS (Small)", compute:money(onDemandCompute), storage:money(storage), transfer:money(transfer), total:money(onDemandCompute+storage+transfer)},
    {name:"Reserved IaaS (Small)", compute:money(reservedCompute), storage:money(storage), transfer:money(transfer), total:money(reservedCompute+storage+transfer)},
    {name:"PaaS", compute:money(paasCompute), storage:money(storage), transfer:money(transfer), total:money(paasCompute+storage+transfer)},
    {name:"SaaS", compute:money(saasCompute), storage:0, transfer:0, total:money(saasCompute)},
    {name:"On-premise", compute:money(onPrem), storage:0, transfer:0, total:money(onPrem)}
  ];
  const fixedPeakInstances = largeN;
  const needed = w.traffic.map((r)=>Math.max(SYSTEM.minimumInstances,ceil(r/(p.small.capacity*SYSTEM.targetUtilisation))));
  let active: number = SYSTEM.minimumInstances, breaches: number[] = [];
  const scaled:number[]=[];
  for (let h=0;h<24;h++) {
    // A scale-up requested this hour is available in the next hour.
    active = Math.max(SYSTEM.minimumInstances, Math.min(active, Math.max(needed[h], active)));
    scaled.push(active);
    if (needed[h] > active) breaches.push(h);
    if (needed[h] > active) active = needed[h];
  }
  const fixedCost = fixedPeakInstances*p.small.hourly*24;
  const elasticCost = scaled.reduce((s,n)=>s+n*p.small.hourly,0);
  const wasteHours = scaled.reduce((s,n,i)=>s+Math.max(0,n-needed[i]),0);
  return {
    breakdown, recommendation:recommend(w),
    simulator:{hours:Array.from({length:24},(_,i)=>i),needed,scaled,fixedInstances:fixedPeakInstances,
      overProvisioningWastePct:money((wasteHours/(scaled.reduce((s,n)=>s+n,0)||1))*100),
      moneySaved:money(Math.max(0,fixedCost-elasticCost)), slaBreachHours:breaches,
      fixedCost:money(fixedCost), elasticCost:money(elasticCost)},
    assumptions:{targetUtilisation:SYSTEM.targetUtilisation,minimumInstances:SYSTEM.minimumInstances,
      scaleUpDelayHours:SYSTEM.scaleUpDelayHours,monthlyHours:hrs}
  };
}
export function validateWorkload(input:any): Workload {
  const traffic = Array.isArray(input.traffic) ? input.traffic.map(Number) : [];
  if (traffic.length !== 24 || traffic.some((n:number)=>!Number.isFinite(n)||n<0)) throw new Error("Traffic must contain exactly 24 non-negative hourly values.");
  const users=Number(input.users), storageGb=Number(input.storageGb), dataOutGb=Number(input.dataOutGb);
  if (![users,storageGb,dataOutGb].every(Number.isFinite) || users<1 || storageGb<0 || dataOutGb<0) throw new Error("Enter valid users, storage and data-out values.");
  return {name:String(input.name||"Untitled workload").slice(0,80),users,traffic,storageGb,dataOutGb,
    needsOsControl:Boolean(input.needsOsControl),dataOnCampus:Boolean(input.dataOnCampus)};
}
