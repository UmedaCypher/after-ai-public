import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssets from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// The magazine is rebuilt from published Markdown at each deployment.
// All other routes keep the previous no-op incremental cache.
const get: typeof staticAssets.get = async (key, type) => {
  if (type && type !== 'cache') return null;
  if (!/^(?:\/?route-cache\/APP_PAGE\/[^/]+\/\$\/|\/?)actualites(?:\/|$)/.test(key)) return null;
  return staticAssets.get(key, type);
};

export default defineCloudflareConfig({
  enableCacheInterception: true,
  incrementalCache: {
    name: 'magazine-static-assets',
    get,
    async set() {},
    async delete() {},
  },
});
