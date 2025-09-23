require('dotenv').config();
const fs = require('fs');
const path = require('path');
const autocannon = require('autocannon');


const BASE = process.env.BENCH_BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
const shareId = process.env.BENCH_SHARE_ID || '';
if (!shareId) {
console.error('[bench] set BENCH_SHARE_ID in env to a valid form shareId');
process.exit(1);
}


(async () => {
const url = `${BASE}/api/v1/forms/s/${shareId}`;
console.log(`[bench] hitting ${url}`);


const result = await autocannon({
url,
connections: 50,
pipelining: 1,
duration: 15,
method: 'GET',
});


const summary = {
url,
rps_avg: result.requests.average,
latency_ms_avg: result.latency.average,
latency_ms_p95: result.latency.p95,
throughput_kb_s: result.throughput.average / 1024,
timestamp: new Date().toISOString(),
};


const outDir = path.join(process.cwd(), 'benchmarks');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
const outPath = path.join(outDir, `form_read_${Date.now()}.json`);
fs.writeFileSync(outPath, JSON.stringify(summary, null, 2));
console.table(summary);
})();