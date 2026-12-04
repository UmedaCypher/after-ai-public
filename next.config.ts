import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
};

export default nextConfig;

// Permet d'utiliser les bindings Cloudflare en local avec `next dev`.
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
