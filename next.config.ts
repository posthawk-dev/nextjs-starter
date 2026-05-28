import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // No special config needed — Posthawk works in both the Node.js and
  // Edge runtimes. To pin a specific route to the Edge runtime, export
  // `runtime = 'edge'` from that route file (see app/api/welcome/route.ts
  // for a commented example).
};

export default nextConfig;
