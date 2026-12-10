#!/usr/bin/env node
/**
 * CRAGuard CLI & MCP Client Bridge (https://craguard.dynonode.com/)
 * Calls the hosted Streamable-HTTP MCP (/mcp) or /api/public-scan directly without extra dependencies.
 */
import fs from 'node:fs';

const ENDPOINT = process.env.CRAGUARD_URL || 'https://craguard.dynonode.com';
const [,, cmd = 'scan', arg1 = '', arg2 = ''] = process.argv;

if (cmd === 'classify') {
  const res = await fetch(`${ENDPOINT}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name: 'cra_classify_product', arguments: { productCategory: arg1 || 'saas' } }
    })
  });
  console.log(await res.text());
} else if (cmd === 'scan') {
  const lockfilePath = arg1;
  const domain = arg2;
  const lockfileContent = lockfilePath && fs.existsSync(lockfilePath) ? fs.readFileSync(lockfilePath, 'utf8') : '';
  const endpoint = process.env.CRAGUARD_API_KEY ? `${ENDPOINT}/api/v1/audit` : `${ENDPOINT}/api/public-scan`;
  const headers = { 'Content-Type': 'application/json' };
  if (process.env.CRAGUARD_API_KEY) headers['Authorization'] = `Bearer ${process.env.CRAGUARD_API_KEY}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({ lockfileName: lockfilePath, lockfileContent, domain })
  });
  console.log(await res.text());
  if (!res.ok) process.exit(1);
} else {
  console.log('Usage: npx craguard-sbom-mcp classify <category> | scan <lockfile> [domain]');
}
