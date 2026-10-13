/*
 * A small capacity model for the load-test activity.
 * Each tier is treated as a queue: latency grows as base / (1 - utilisation),
 * and anything above capacity is dropped. The numbers are simplified, but the
 * trade-offs (offload, cache, scale out, scale up, keep N+1 headroom) are real.
 */

export type Config = {
  cdn: boolean;
  lb: boolean;
  api: number;
  cache: boolean;
  dbSize: 0 | 1 | 2;
  replicas: number;
};

export type Scenario = {
  id: string;
  name: string;
  rps: number;
  readShare: number;
  staticShare: number;
  budget: number;
  sloP95: number;
  sloErr: number;
  chaos: boolean;
  brief: string;
};

export const MAX_API = 8;
export const MAX_REPLICAS = 3;

export const DB_SIZES = [
  { label: "S", name: "db.small", capacity: 1000, cost: 50 },
  { label: "M", name: "db.medium", capacity: 2200, cost: 120 },
  { label: "L", name: "db.large", capacity: 4800, cost: 260 },
] as const;

export const COST = { api: 40, lb: 25, cache: 35, cdn: 20 };

const API_CAPACITY = 600; // req/s per instance
const API_BASE_MS = 22;
const DB_BASE_MS = 8;
const CACHE_HIT = 0.8;
const CACHE_MS = 2;
const LB_MS = 2;
const P95_FACTOR = 1.8;
const TIMEOUT_MS = 3000;

export const SCENARIOS: Scenario[] = [
  {
    id: "launch",
    name: "Launch day",
    rps: 1200,
    readShare: 0.8,
    staticShare: 0.5,
    budget: 200,
    sloP95: 250,
    sloErr: 0.01,
    chaos: false,
    brief:
      "The product goes live this morning. One server and one database won't hold 1,200 requests a second.",
  },
  {
    id: "producthunt",
    name: "Product Hunt",
    rps: 3600,
    readShare: 0.85,
    staticShare: 0.6,
    budget: 330,
    sloP95: 250,
    sloErr: 0.01,
    chaos: false,
    brief:
      "You're featured. Traffic is four times launch day and mostly reads, but the budget barely moved.",
  },
  {
    id: "blackfriday",
    name: "Black Friday",
    rps: 6500,
    readShare: 0.8,
    staticShare: 0.55,
    budget: 520,
    sloP95: 300,
    sloErr: 0.01,
    chaos: true,
    brief:
      "Peak sales. Checkout writes hammer the primary, and halfway through the test one API instance will be terminated.",
  },
];

export const INITIAL_CONFIG: Config = {
  cdn: false,
  lb: false,
  api: 1,
  cache: false,
  dbSize: 0,
  replicas: 0,
};

export type Tier = { load: number; capacity: number; util: number };

export type Result = {
  cost: number;
  p95: number;
  errorRate: number;
  served: number;
  edge: Tier & { on: boolean };
  api: Tier & { instances: number };
  cache: { on: boolean; hits: number };
  primary: Tier;
  replica: Tier;
  writeShareOnPrimary: number;
};

const queue = (base: number, util: number) =>
  Math.min(
    TIMEOUT_MS,
    util < 0.97 ? base / (1 - util) : base / 0.03 + (util - 0.97) * TIMEOUT_MS,
  );

export function monthlyCost(config: Config) {
  const db = DB_SIZES[config.dbSize].cost;
  return (
    db +
    config.replicas * db * 0.5 +
    config.api * COST.api +
    (config.lb ? COST.lb : 0) +
    (config.cache ? COST.cache : 0) +
    (config.cdn ? COST.cdn : 0)
  );
}

/** Steady-state result at `traffic` (0–1 of the scenario peak), optionally with one API instance lost. */
export function simulate(
  config: Config,
  scenario: Scenario,
  traffic = 1,
  lostInstances = 0,
): Result {
  const rps = scenario.rps * traffic;
  const edgeShare = config.cdn ? scenario.staticShare : 0;
  const dynamic = rps * (1 - edgeShare);

  // Without a load balancer, traffic can only ever reach one instance.
  const reachable = Math.max(0, (config.lb ? config.api : 1) - lostInstances);
  const perInstance = reachable ? dynamic / reachable : Infinity;
  const apiUtil = perInstance / API_CAPACITY;
  const apiServed = reachable ? dynamic * Math.min(1, 1 / apiUtil) : 0;

  const reads = apiServed * scenario.readShare;
  const writes = apiServed - reads;
  const dbReads = config.cache ? reads * (1 - CACHE_HIT) : reads;
  const capacity = DB_SIZES[config.dbSize].capacity;
  const nodes = 1 + config.replicas;
  const readsPerNode = dbReads / nodes;
  const primaryLoad = writes + readsPerNode;
  const primaryUtil = primaryLoad / capacity;
  const replicaUtil = readsPerNode / capacity;

  const dropped =
    Math.max(0, primaryLoad - capacity) +
    config.replicas * Math.max(0, readsPerNode - capacity);
  const errors = dynamic - apiServed + dropped;
  const errorRate = rps ? errors / rps : 0;

  const readLatency =
    (queue(DB_BASE_MS, primaryUtil) +
      config.replicas * queue(DB_BASE_MS, replicaUtil)) /
    nodes;
  const mean = reachable
    ? (config.lb ? LB_MS : 0) +
      queue(API_BASE_MS, apiUtil) +
      scenario.readShare *
        (config.cache
          ? CACHE_HIT * CACHE_MS + (1 - CACHE_HIT) * readLatency
          : readLatency) +
      (1 - scenario.readShare) * queue(DB_BASE_MS, primaryUtil)
    : TIMEOUT_MS;

  return {
    cost: monthlyCost(config),
    p95: Math.min(TIMEOUT_MS, mean * P95_FACTOR),
    errorRate: Math.min(1, errorRate),
    served: rps - errors,
    edge: {
      on: config.cdn,
      load: rps * edgeShare,
      capacity: Infinity,
      util: 0,
    },
    api: {
      instances: reachable,
      load: dynamic,
      capacity: reachable * API_CAPACITY,
      util: reachable ? apiUtil : Infinity,
    },
    cache: { on: config.cache, hits: config.cache ? reads * CACHE_HIT : 0 },
    primary: { load: primaryLoad, capacity, util: primaryUtil },
    replica: { load: readsPerNode, capacity, util: replicaUtil },
    writeShareOnPrimary: primaryLoad ? writes / primaryLoad : 0,
  };
}

export function meetsSlo(result: Result, scenario: Scenario) {
  return {
    latency: result.p95 <= scenario.sloP95,
    errors: result.errorRate <= scenario.sloErr,
    budget: result.cost <= scenario.budget,
  };
}

const pct = (u: number) => `${Number.isFinite(u) ? Math.round(u * 100) : "∞"}%`;

/** Plain-English diagnosis of the tightest constraint, as an on-call engineer would write it. */
function bottleneck(config: Config, result: Result) {
  const { api, primary, replica } = result;
  if (api.util >= primary.util && api.util >= replica.util) {
    if (!config.lb)
      return `One API server at ${pct(api.util)} and there's no way to add a second without a load balancer.`;
    if (!config.cdn)
      return `API tier at ${pct(api.util)}. Add instances, or put a CDN in front so static files never reach them.`;
    return `API tier at ${pct(api.util)}. It needs more instances.`;
  }
  if (primary.util >= replica.util) {
    if (!config.cache)
      return `Database primary at ${pct(primary.util)}. Most of that is reads; a Redis cache would absorb them.`;
    if (result.writeShareOnPrimary > 0.6)
      return `Database primary at ${pct(primary.util)}, mostly writes. Replicas only help reads, so scale the primary up.`;
    return `Database primary at ${pct(primary.util)}. Add read replicas or a larger instance.`;
  }
  return `Read replicas at ${pct(replica.util)}. Add another replica or a larger instance.`;
}

/** Plain-English diagnosis of the tightest constraint, as an on-call engineer would write it. */
export function diagnose(
  config: Config,
  scenario: Scenario,
  result: Result,
  chaosResult?: Result,
) {
  const slo = meetsSlo(result, scenario);
  if (!slo.latency || !slo.errors) return bottleneck(config, result);
  if (!slo.budget)
    return `It holds, but you're $${result.cost - scenario.budget} over budget. Find a cheaper mix.`;
  if (scenario.chaos && chaosResult) {
    const chaosOk = meetsSlo(chaosResult, scenario);
    if (!chaosOk.latency || !chaosOk.errors)
      return chaosResult.api.instances === 0
        ? "Healthy now, but there's a single point of failure. Lose that one instance and the site is down."
        : `Healthy now, but losing one instance pushes the rest to ${pct(chaosResult.api.util)}. Keep N+1 headroom.`;
  }
  const hot = Math.max(
    result.api.util,
    result.primary.util,
    result.replica.util,
  );
  if (hot >= 0.8)
    return "Inside the SLO, with thin headroom on the busiest tier. Run the load test to certify it.";
  return "All tiers healthy and inside budget. Run the load test to certify it.";
}
