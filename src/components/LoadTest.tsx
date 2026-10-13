"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Minus,
  Play,
  Plus,
  RotateCcw,
} from "lucide-react";
import {
  COST,
  DB_SIZES,
  INITIAL_CONFIG,
  MAX_API,
  MAX_REPLICAS,
  SCENARIOS,
  diagnose,
  meetsSlo,
  monthlyCost,
  simulate,
  type Config,
  type Result,
} from "@/lib/systemModel";
import { Decrypt } from "./Decrypt";

const TEST_MS = 6000;
const CHAOS_AT = 0.7;
const STORAGE_KEY = "ma-loadtest-certified";

const num = new Intl.NumberFormat("en-CA");
const ms = (v: number) => (v >= 3000 ? "timeout" : `${Math.round(v)} ms`);
const percent = (v: number) => `${(v * 100).toFixed(2)}%`;
const health = (util: number) =>
  util < 0.7 ? "ok" : util < 0.9 ? "hot" : "over";
const clock = (t: number) => `00:0${Math.min(6, Math.floor(t * 6))}`;

type Phase = "idle" | "running" | "pass" | "fail";
type Verdict = { result: Result; chaos?: Result; note: string };

function readCertified(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

/* ------------------------------------------------------------------ */
/* Architecture diagram                                                */
/* ------------------------------------------------------------------ */

const API_W = 50;
const API_GAP = 10;
// Instances are centred under the load balancer, however many are running.
const apiX = (i: number, count: number) =>
  280 -
  (count * API_W + (count - 1) * API_GAP) / 2 +
  i * (API_W + API_GAP) +
  API_W / 2;
const REPLICA_X = [380, 438, 496];

function Packets({
  path,
  count,
  tone,
  dur = 1.6,
}: {
  path: string;
  count: number;
  tone: string;
  dur?: number;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <circle key={i} r="2.4" className={`lab-packet lab-${tone}`}>
          <animateMotion
            dur={`${dur}s`}
            begin={`${(i * dur) / count}s`}
            repeatCount="indefinite"
            path={path}
          />
        </circle>
      ))}
    </>
  );
}

function Node({
  x,
  y,
  w,
  h,
  label,
  value,
  util,
  on = true,
  failed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  value?: string;
  util?: number;
  on?: boolean;
  failed?: boolean;
}) {
  const tone = failed ? "over" : util === undefined ? "ok" : health(util);
  return (
    <g
      className={`lab-node lab-${tone} ${on ? "" : "is-off"} ${failed ? "is-failed" : ""}`}
    >
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx="3"
        className="lab-node-box"
      />
      <text x={x} y={value ? y - 4 : y + 3} className="lab-node-label">
        {on ? label : `${label} · off`}
      </text>
      {value && on && (
        <text x={x} y={y + 12} className="lab-node-value">
          {value}
        </text>
      )}
      {on && util !== undefined && Number.isFinite(util) && (
        <>
          <rect
            x={x - w / 2}
            y={y + h / 2 + 4}
            width={w}
            height="2"
            className="lab-bar-track"
          />
          <rect
            x={x - w / 2}
            y={y + h / 2 + 4}
            width={w * Math.min(1, util)}
            height="2"
            className="lab-bar"
          />
        </>
      )}
    </g>
  );
}

function Diagram({
  config,
  result,
  rps,
  lost,
}: {
  config: Config;
  result: Result;
  rps: number;
  lost: number;
}) {
  const reachable = config.lb ? config.api : 1;
  const apiTone = health(result.api.util);
  const dbTone = health(Math.max(result.primary.util, result.replica.util));
  const flowing = rps > 0;

  return (
    <svg
      viewBox="0 0 560 520"
      className="lab-svg"
      role="img"
      aria-label="Live architecture diagram of the provisioned system"
    >
      <defs>
        <pattern
          id="lab-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path d="M20 0H0V20" className="lab-grid" />
        </pattern>
      </defs>
      <rect width="560" height="520" fill="url(#lab-grid)" />
      <text x="16" y="22" className="lab-caption">
        PRODUCTION · us-east
      </text>
      <text x="544" y="22" className="lab-caption" textAnchor="end">
        {num.format(Math.round(rps))} REQ/S
      </text>

      {/* Wires */}
      <path d="M280 62 V96" className="lab-wire" />
      <path d="M280 140 V176" className="lab-wire" />
      {Array.from({ length: config.api }, (_, i) => (
        <path
          key={i}
          d={`M280 220 V238 H${apiX(i, config.api)} V256`}
          className={`lab-wire ${i < reachable ? "" : "is-off"}`}
        />
      ))}
      {Array.from({ length: config.api }, (_, i) => (
        <path
          key={i}
          d={`M${apiX(i, config.api)} 312 V350`}
          className="lab-wire"
        />
      ))}
      <path d="M40 350 H520" className="lab-wire lab-bus" />
      <text x="40" y="344" className="lab-caption">
        DATA BUS
      </text>
      <path
        d="M100 350 V392"
        className={`lab-wire ${config.cache ? "" : "is-off"}`}
      />
      <path d="M270 350 V392" className="lab-wire" />
      {REPLICA_X.map((x, i) => (
        <path
          key={x}
          d={`M${x} 350 V392`}
          className={`lab-wire ${i < config.replicas ? "" : "is-hidden"}`}
        />
      ))}

      {/* Traffic */}
      {flowing && (
        <>
          <Packets path="M280 62 V96" count={3} tone="ok" dur={0.9} />
          <Packets
            path="M280 140 V176"
            count={config.cdn ? 2 : 3}
            tone="ok"
            dur={0.9}
          />
          {Array.from({ length: Math.min(config.api, reachable) }, (_, i) =>
            i >= config.api - lost ? null : (
              <Packets
                key={i}
                path={`M280 220 V238 H${apiX(i, config.api)} V256`}
                count={2}
                tone={apiTone}
                dur={1.4}
              />
            ),
          )}
          {Array.from({ length: config.api - lost }, (_, i) => (
            <Packets
              key={i}
              path={`M${apiX(i, config.api)} 312 V350`}
              count={1}
              tone={apiTone}
              dur={0.9}
            />
          ))}
          <Packets path="M270 350 V392" count={2} tone={dbTone} dur={1.1} />
          {config.cache && (
            <Packets path="M270 350 H100 V392" count={2} tone="ok" dur={1.3} />
          )}
          {REPLICA_X.slice(0, config.replicas).map((x) => (
            <Packets
              key={x}
              path={`M270 350 H${x} V392`}
              count={1}
              tone={dbTone}
              dur={1.3}
            />
          ))}
        </>
      )}

      {/* Nodes */}
      <Node
        x={280}
        y={40}
        w={170}
        h={44}
        label="USERS"
        value={`${num.format(Math.round(rps))} req/s`}
      />
      <Node
        x={280}
        y={118}
        w={170}
        h={44}
        label="CDN EDGE"
        value={`${num.format(Math.round(result.edge.load))} req/s served`}
        on={config.cdn}
      />
      <Node
        x={280}
        y={198}
        w={170}
        h={44}
        label="LOAD BALANCER"
        value="round robin"
        on={config.lb}
      />
      {Array.from({ length: config.api }, (_, i) => {
        const failed = i >= config.api - lost;
        const idle = i >= reachable;
        return (
          <Node
            key={i}
            x={apiX(i, config.api)}
            y={285}
            w={API_W}
            h={54}
            label={`API-${i + 1}`}
            value={
              failed
                ? "down"
                : idle
                  ? "idle"
                  : `${Math.round(Math.min(result.api.util, 9.99) * 100)}%`
            }
            util={failed || idle ? 0 : result.api.util}
            failed={failed}
          />
        );
      })}
      <Node
        x={100}
        y={420}
        w={120}
        h={56}
        label="REDIS"
        value={`${num.format(Math.round(result.cache.hits))} hits/s`}
        on={config.cache}
      />
      <Node
        x={270}
        y={420}
        w={130}
        h={56}
        label={`PRIMARY · ${DB_SIZES[config.dbSize].label}`}
        value={`${Math.round(Math.min(result.primary.util, 9.99) * 100)}% load`}
        util={result.primary.util}
      />
      {REPLICA_X.map((x, i) =>
        i < config.replicas ? (
          <Node
            key={x}
            x={x}
            y={420}
            w={50}
            h={56}
            label={`R${i + 1}`}
            value={`${Math.round(Math.min(result.replica.util, 9.99) * 100)}%`}
            util={result.replica.util}
          />
        ) : (
          <rect
            key={x}
            x={x - 25}
            y={392}
            width={50}
            height={56}
            rx="3"
            className="lab-slot"
          />
        ),
      )}

      <g className="lab-legend">
        <circle cx="20" cy="500" r="3" className="lab-dot lab-ok" />
        <text x="30" y="503">
          healthy
        </text>
        <circle cx="94" cy="500" r="3" className="lab-dot lab-hot" />
        <text x="104" y="503">
          above 70%
        </text>
        <circle cx="184" cy="500" r="3" className="lab-dot lab-over" />
        <text x="194" y="503">
          saturated
        </text>
        <text x="544" y="503" textAnchor="end">
          dashed = not provisioned
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

function Toggle({
  on,
  onChange,
  label,
  disabled,
}: {
  on: boolean;
  onChange: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      className="lab-switch"
      onClick={onChange}
      disabled={disabled}
    >
      <span />
    </button>
  );
}

function Stepper({
  value,
  min,
  max,
  onChange,
  label,
  disabled,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <div className="lab-stepper" role="group" aria-label={label}>
      <button
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= min}
        aria-label={`Remove one: ${label}`}
      >
        <Minus size={13} />
      </button>
      <output aria-live="polite">{value}</output>
      <button
        onClick={() => onChange(value + 1)}
        disabled={disabled || value >= max}
        aria-label={`Add one: ${label}`}
      >
        <Plus size={13} />
      </button>
    </div>
  );
}

function Sparkline({
  values,
  slo,
  max,
}: {
  values: number[];
  slo: number;
  max: number;
}) {
  const w = 300;
  const h = 64;
  const y = (v: number) => h - (Math.min(v, max) / max) * (h - 4) - 2;
  const points = values
    .map((v, i) => `${(i / Math.max(1, values.length - 1)) * w},${y(v)}`)
    .join(" ");
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="lab-spark"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line x1="0" x2={w} y1={y(slo)} y2={y(slo)} className="lab-spark-slo" />
      {values.length > 1 && (
        <polyline points={points} className="lab-spark-line" />
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function LoadTest() {
  const [level, setLevel] = useState(0);
  const [config, setConfig] = useState<Config>(INITIAL_CONFIG);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [certified, setCertified] = useState<string[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useRef(false);

  const scenario = SCENARIOS[level];
  const running = phase === "running";
  const traffic = running ? Math.min(1, progress / 0.55) : 1;
  const lost = running && scenario.chaos && progress >= CHAOS_AT ? 1 : 0;

  const result = useMemo(
    () => simulate(config, scenario, traffic, lost),
    [config, scenario, traffic, lost],
  );
  const steady = useMemo(() => simulate(config, scenario), [config, scenario]);
  const chaos = useMemo(
    () => (scenario.chaos ? simulate(config, scenario, 1, 1) : undefined),
    [config, scenario],
  );
  const slo = meetsSlo(running ? result : steady, scenario);
  const note = diagnose(config, scenario, steady, chaos);
  const shown = running ? result : steady;

  useEffect(() => setCertified(readCertified()), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => (visible.current = entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Idle telemetry: the steady-state p95 with a little real-world jitter.
  useEffect(() => {
    if (running) return;
    const id = window.setInterval(() => {
      if (!visible.current) return;
      const jitter = 1 + (Math.random() - 0.5) * 0.12;
      setHistory((h) => [...h.slice(-47), steady.p95 * jitter]);
    }, 500);
    return () => window.clearInterval(id);
  }, [running, steady.p95]);

  // The load test itself: ramp, hold, optional chaos, then a verdict.
  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    let second = -1;
    let chaosLogged = false;
    const id = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / TEST_MS);
      setProgress(t);
      const trafficNow = Math.min(1, t / 0.55);
      const lostNow = scenario.chaos && t >= CHAOS_AT ? 1 : 0;
      const r = simulate(config, scenario, trafficNow, lostNow);
      setHistory((h) => [
        ...h.slice(-47),
        r.p95 * (1 + (Math.random() - 0.5) * 0.1),
      ]);

      if (scenario.chaos && !chaosLogged && t >= CHAOS_AT) {
        chaosLogged = true;
        setLog((l) => [
          ...l,
          `[${clock(t)}] chaos  terminating api-${config.api} (instance failure)`,
        ]);
      }
      const s = Math.floor(t * 6);
      if (s !== second && s < 6) {
        second = s;
        const stage = trafficNow < 1 ? "ramp " : lostNow ? "after" : "peak ";
        setLog((l) => [
          ...l,
          `[${clock(t)}] ${stage}  ${num.format(Math.round(scenario.rps * trafficNow))} req/s · p95 ${ms(r.p95)} · err ${percent(r.errorRate)}`,
        ]);
      }

      if (t >= 1) {
        window.clearInterval(id);
        const final = simulate(config, scenario);
        const afterChaos = scenario.chaos
          ? simulate(config, scenario, 1, 1)
          : undefined;
        const ok = meetsSlo(final, scenario);
        const chaosOk = afterChaos
          ? meetsSlo(afterChaos, scenario)
          : { latency: true, errors: true };
        const pass =
          ok.latency &&
          ok.errors &&
          ok.budget &&
          chaosOk.latency &&
          chaosOk.errors;
        setLog((l) => [
          ...l,
          `[00:06] done   ${pass ? "all thresholds passed" : "thresholds crossed"}`,
        ]);
        setVerdict({
          result: final,
          chaos: afterChaos,
          note:
            ok.latency && ok.errors && ok.budget && afterChaos
              ? `It held at peak, but when api-${config.api} was terminated p95 rose to ${ms(afterChaos.p95)} with ${percent(afterChaos.errorRate)} errors. Keep N+1 headroom: enough instances that losing one still fits.`
              : diagnose(config, scenario, final, afterChaos),
        });
        setPhase(pass ? "pass" : "fail");
        if (pass) {
          setCertified((prev) => {
            const next = Array.from(new Set([...prev, scenario.id]));
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch {
              // Progress is a convenience; ignore storage failures.
            }
            return next;
          });
        }
      }
    }, 120);
    return () => window.clearInterval(id);
  }, [running, config, scenario]);

  const update = (patch: Partial<Config>) => {
    setConfig((c) => {
      const next = { ...c, ...patch };
      if (!next.lb) next.api = Math.min(next.api, 1);
      return next;
    });
    if (phase === "pass" || phase === "fail") {
      setPhase("idle");
      setVerdict(null);
    }
  };

  const pickLevel = (i: number) => {
    setLevel(i);
    setConfig(INITIAL_CONFIG);
    setPhase("idle");
    setVerdict(null);
    setLog([]);
    setHistory([]);
  };

  const runTest = () => {
    setLog([
      `$ loadtest --scenario ${scenario.id} --peak ${scenario.rps}${scenario.chaos ? " --chaos" : ""}`,
    ]);
    setHistory([]);
    setVerdict(null);
    setProgress(0);
    setPhase("running");
  };

  const allDone = SCENARIOS.every((s) => certified.includes(s.id));
  const sparkMax = Math.max(
    scenario.sloP95 * 2,
    ...history.slice(-48).map((v) => Math.min(v, scenario.sloP95 * 4)),
  );
  const dbCost = DB_SIZES[config.dbSize].cost;

  return (
    <section id="loadtest" className="section lab" ref={sectionRef}>
      <div className="shell">
        <header className="section-head section-head-split" data-reveal>
          <div>
            <p className="kicker">
              <Decrypt text="Try it" />
            </p>
            <h2 className="display">
              Can it survive
              <br />
              <em>
                {scenario.id === "launch" ? "launch day" : scenario.name}?
              </em>
            </h2>
          </div>
          <p className="section-intro">
            Scale a system yourself. Add servers, a cache or a CDN, keep latency
            and errors under target, and stay within budget. The maths is
            simplified; the trade-offs are real.
          </p>
        </header>

        <div className="lab-layout">
          <div className="lab-stage" data-reveal>
            <div className="lab-frame">
              <Diagram
                config={config}
                result={shown}
                rps={scenario.rps * traffic}
                lost={lost}
              />
              {running && (
                <div className="lab-progress" aria-hidden="true">
                  <span style={{ transform: `scaleX(${progress})` }} />
                </div>
              )}
            </div>
            <p className="lab-note" aria-live="polite">
              <span>On-call note</span>
              {note}
            </p>
          </div>

          <div className="lab-hud" data-reveal>
            <div className="lab-levels" role="radiogroup" aria-label="Scenario">
              {SCENARIOS.map((s, i) => (
                <button
                  key={s.id}
                  role="radio"
                  aria-checked={level === i}
                  onClick={() => pickLevel(i)}
                  disabled={running}
                >
                  <span>
                    {s.name}
                    {certified.includes(s.id) && (
                      <Check
                        size={13}
                        className="lab-level-done"
                        aria-label="certified"
                      />
                    )}
                  </span>
                  <small>{num.format(s.rps)} req/s</small>
                </button>
              ))}
            </div>

            <div className="lab-brief">
              <p>{scenario.brief}</p>
              <ul className="lab-targets">
                <li>p95 ≤ {scenario.sloP95} ms</li>
                <li>errors ≤ {scenario.sloErr * 100}%</li>
                <li>budget ${scenario.budget}/mo</li>
                {scenario.chaos && (
                  <li className="lab-target-chaos">
                    survive 1 instance failure
                  </li>
                )}
              </ul>
            </div>

            <div className="lab-controls" aria-label="Infrastructure">
              <div className="lab-row">
                <div>
                  <strong>CDN edge</strong>
                  <small>
                    Serves static files before they reach your servers
                  </small>
                </div>
                <span className="lab-cost">${COST.cdn}</span>
                <Toggle
                  on={config.cdn}
                  onChange={() => update({ cdn: !config.cdn })}
                  label="CDN edge"
                  disabled={running}
                />
              </div>
              <div className="lab-row">
                <div>
                  <strong>Load balancer</strong>
                  <small>Required to spread traffic across instances</small>
                </div>
                <span className="lab-cost">${COST.lb}</span>
                <Toggle
                  on={config.lb}
                  onChange={() => update({ lb: !config.lb })}
                  label="Load balancer"
                  disabled={running}
                />
              </div>
              <div className="lab-row">
                <div>
                  <strong>API instances</strong>
                  <small>
                    {config.lb
                      ? "600 req/s each"
                      : "Add a load balancer to scale out"}
                  </small>
                </div>
                <span className="lab-cost">${COST.api} ea</span>
                <Stepper
                  value={config.api}
                  min={1}
                  max={config.lb ? MAX_API : 1}
                  onChange={(api) => update({ api })}
                  label="API instances"
                  disabled={running}
                />
              </div>
              <div className="lab-row">
                <div>
                  <strong>Redis cache</strong>
                  <small>80% of reads never touch the database</small>
                </div>
                <span className="lab-cost">${COST.cache}</span>
                <Toggle
                  on={config.cache}
                  onChange={() => update({ cache: !config.cache })}
                  label="Redis cache"
                  disabled={running}
                />
              </div>
              <div className="lab-row">
                <div>
                  <strong>Database primary</strong>
                  <small>All writes land here. Scale up for capacity</small>
                </div>
                <span className="lab-cost">${dbCost}</span>
                <div
                  className="lab-seg"
                  role="radiogroup"
                  aria-label="Database size"
                >
                  {DB_SIZES.map((size, i) => (
                    <button
                      key={size.label}
                      role="radio"
                      aria-checked={config.dbSize === i}
                      onClick={() => update({ dbSize: i as Config["dbSize"] })}
                      disabled={running}
                      title={`${size.name} · ${num.format(size.capacity)} queries/s · $${size.cost}/mo`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="lab-row">
                <div>
                  <strong>Read replicas</strong>
                  <small>
                    Share read traffic. Writes still go to the primary
                  </small>
                </div>
                <span className="lab-cost">${dbCost / 2} ea</span>
                <Stepper
                  value={config.replicas}
                  min={0}
                  max={MAX_REPLICAS}
                  onChange={(replicas) => update({ replicas })}
                  label="Read replicas"
                  disabled={running}
                />
              </div>
            </div>

            <dl className="lab-metrics">
              <div className={slo.latency ? "pass" : "fail"}>
                <dt>p95 latency</dt>
                <dd>{ms(shown.p95)}</dd>
              </div>
              <div className={slo.errors ? "pass" : "fail"}>
                <dt>Error rate</dt>
                <dd>{percent(shown.errorRate)}</dd>
              </div>
              <div>
                <dt>Served</dt>
                <dd>{num.format(Math.round(shown.served))}/s</dd>
              </div>
              <div
                className={
                  monthlyCost(config) <= scenario.budget ? "pass" : "fail"
                }
              >
                <dt>Cost / month</dt>
                <dd>${shown.cost}</dd>
              </div>
            </dl>

            <div className="lab-chart">
              <div className="lab-chart-head">
                <span>p95 telemetry</span>
                <span>SLO {scenario.sloP95} ms</span>
              </div>
              <Sparkline
                values={history}
                slo={scenario.sloP95}
                max={sparkMax}
              />
            </div>

            <div className="lab-actions">
              <button
                className="btn btn-gold"
                onClick={runTest}
                disabled={running}
              >
                <Play size={14} />
                <span>
                  {running
                    ? "Testing…"
                    : phase === "idle"
                      ? "Run load test"
                      : "Run again"}
                </span>
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => pickLevel(level)}
                disabled={running}
              >
                <RotateCcw size={14} /> <span>Reset</span>
              </button>
            </div>

            {log.length > 0 && (
              <pre className="lab-console" aria-live="polite">
                {log.slice(-9).join("\n")}
              </pre>
            )}

            {verdict && phase === "pass" && (
              <div className="lab-verdict is-pass" role="status">
                <p className="kicker">
                  <span>◆</span> Certified · {scenario.name}
                </p>
                <p className="lab-verdict-title">It held.</p>
                <p>
                  p95 {ms(verdict.result.p95)} ·{" "}
                  {percent(verdict.result.errorRate)} errors · $
                  {verdict.result.cost}/mo,{" "}
                  {scenario.budget - verdict.result.cost > 0
                    ? `$${scenario.budget - verdict.result.cost} under budget`
                    : "exactly on budget"}
                  .
                  {verdict.chaos &&
                    ` Survived losing an instance at p95 ${ms(verdict.chaos.p95)}.`}
                </p>
                <div className="lab-verdict-actions">
                  {level < SCENARIOS.length - 1 && (
                    <button
                      className="btn btn-gold btn-sm"
                      onClick={() => pickLevel(level + 1)}
                    >
                      <span>Next: {SCENARIOS[level + 1].name}</span>{" "}
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                  {allDone && (
                    <a className="btn btn-gold btn-sm" href="#contact">
                      <span>All three passed. Let&apos;s talk</span>{" "}
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            )}

            {verdict && phase === "fail" && (
              <div className="lab-verdict is-fail" role="status">
                <p className="kicker">
                  <span>✕</span> Postmortem · {scenario.name}
                </p>
                <p className="lab-verdict-title">The pager went off.</p>
                <p>{verdict.note}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
