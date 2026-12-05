import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: '/mon-metier', destination: '/carriere/diagnostic/', permanent: true },
      { source: '/mon-metier/:slug', destination: '/carriere/metiers/:slug/', permanent: true },
      { source: '/carriere/metiers', destination: '/carriere/diagnostic/#fiches', permanent: false },
      { source: '/reconversion', destination: '/carriere/reconversion/', permanent: true },
      { source: '/articles', destination: '/actualites/', permanent: true },
      { source: '/articles/:slug', destination: '/actualites/:slug/', permanent: true },
      { source: '/formations-cpf', destination: '/academie/', permanent: true },
      { source: '/formations-cpf/:path*', destination: '/academie/', permanent: true },
    ];
  },
};

export default nextConfig;

// Permet d'utiliser les bindings Cloudflare en local avec `next dev`.
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
