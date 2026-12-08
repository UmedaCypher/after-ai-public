import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      // Refonte « avenir du travail » (décembre 2026) : Carrière, Tarifs et Actualités disparaissent de l'arborescence.
      { source: '/carriere', destination: '/evaluer-mon-metier/', permanent: true },
      { source: '/carriere/diagnostic', destination: '/evaluer-mon-metier/', permanent: true },
      { source: '/carriere/metiers', destination: '/observatoire/metiers/', permanent: true },
      { source: '/carriere/metiers/:slug', destination: '/observatoire/metiers/:slug/', permanent: true },
      { source: '/carriere/reconversion', destination: '/academie/reconversion/', permanent: true },
      { source: '/carriere/:path*', destination: '/evaluer-mon-metier/', permanent: true },
      { source: '/tarifs', destination: '/entreprises/', permanent: true },
      { source: '/actualites', destination: '/publications/', permanent: true },
      { source: '/actualites/rubrique/metiers', destination: '/publications/categorie/metiers/', permanent: true },
      { source: '/actualites/rubrique/entreprises', destination: '/publications/categorie/entreprises/', permanent: true },
      { source: '/actualites/rubrique/:rubrique', destination: '/publications/', permanent: true },
      // Témoignages fictifs de la maquette, retirés.
      { source: '/actualites/temoignage-:slug', destination: '/publications/', permanent: true },
      { source: '/actualites/:slug', destination: '/publications/:slug/', permanent: true },
      // Anciennes adresses (avant décembre 2026), redirigées directement vers leur destination finale.
      { source: '/mon-metier', destination: '/evaluer-mon-metier/', permanent: true },
      { source: '/mon-metier/:slug', destination: '/observatoire/metiers/:slug/', permanent: true },
      { source: '/reconversion', destination: '/academie/reconversion/', permanent: true },
      { source: '/articles', destination: '/publications/', permanent: true },
      { source: '/articles/:slug', destination: '/publications/:slug/', permanent: true },
      { source: '/formations-cpf', destination: '/academie/', permanent: true },
      { source: '/formations-cpf/:path*', destination: '/academie/', permanent: true },
      { source: '/diagnostic', destination: '/evaluer-mon-metier/', permanent: false },
      { source: '/actualites-et-publications', destination: '/publications/', permanent: false },
    ];
  },
};

export default nextConfig;

// Permet d'utiliser les bindings Cloudflare en local avec `next dev`.
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
