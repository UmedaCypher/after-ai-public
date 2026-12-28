import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      // Ancienne page d'annonce, retirée le 28 décembre 2026.
      { source: '/lancement', destination: '/', permanent: false },
      { source: '/mon-metier', destination: '/carriere/diagnostic/', permanent: true },
      { source: '/mon-metier/:slug', destination: '/carriere/metiers/:slug/', permanent: true },
      { source: '/carriere/metiers', destination: '/carriere/diagnostic/#fiches', permanent: false },
      { source: '/reconversion', destination: '/carriere/reconversion/', permanent: true },
      { source: '/articles', destination: '/actualites/', permanent: true },
      { source: '/articles/:slug', destination: '/actualites/:slug/', permanent: true },
      { source: '/formations-cpf', destination: '/academie/', permanent: true },
      { source: '/formations-cpf/:path*', destination: '/academie/', permanent: true },
      // Anciennes URL de la version « institutionnelle » (8 décembre 2026).
      { source: '/entreprises', destination: '/business/', permanent: true },
      { source: '/tarifs', destination: '/business/#offres', permanent: false },
      { source: '/diagnostic-transformations', destination: '/business/', permanent: true },
      { source: '/evaluer-mon-metier', destination: '/carriere/diagnostic/', permanent: true },
      { source: '/observatoire/metiers', destination: '/carriere/diagnostic/#fiches', permanent: false },
      { source: '/observatoire/metiers/:slug', destination: '/carriere/metiers/:slug/', permanent: true },
      { source: '/academie/reconversion', destination: '/carriere/reconversion/', permanent: true },
      { source: '/methodologie', destination: '/observatoire/#methode', permanent: false },
      { source: '/publications', destination: '/actualites/', permanent: true },
      { source: '/publications/categorie/entreprises', destination: '/actualites/rubrique/entreprises/', permanent: true },
      { source: '/publications/categorie/:c(metiers|emploi|competences)', destination: '/actualites/rubrique/metiers/', permanent: true },
      { source: '/publications/categorie/:c', destination: '/actualites/', permanent: true },
      { source: '/publications/:slug', destination: '/actualites/:slug/', permanent: true },
    ];
  },
};

export default nextConfig;

// Permet d'utiliser les bindings Cloudflare en local avec `next dev`.
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
