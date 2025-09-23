// Programmatic autocannon benchmark for /auth/login.
// I’m keeping it simple: N requests, capture latency + throughput into JSON for resume metrics.
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const autocannon = require('autocannon');

const BASE = process.env.BENCH_BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
const URL = `${BASE}/api/v1/auth/login`;
const email = 'bench@formwise.dev';
const password = 'benchpass123';

(async () => {
  console.log(`[bench] hitting ${URL}`);

  const result = await autocannon({
    url: URL,
    connections: 50, // concurrent
    pipelining: 1,
    duration: 15, // seconds
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const summary = {
    url: URL,
    requests_per_sec_avg: result.requests.average,
    latency_ms_avg: result.latency.average,
    latency_ms_p95: result.latency.p95,
    throughput_kb_s: result.throughput.average / 1024,
    timestamp: new Date().toISOString(),
  };

  const outDir = path.join(process.cwd(), 'benchmarks');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  const outPath = path.join(outDir, `auth_login_${Date.now()}.json`);
  fs.writeFileSync(outPath, JSON.stringify(summary, null, 2));
  console.log('[bench] summary written to', outPath);
  console.table(summary);
})();
