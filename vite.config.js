import { defineConfig, loadEnv } from 'vite';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const vercelEnvironment = process.env.VERCEL_ENV || env.VITE_VERCEL_ENV;
  const labels = { development: 'Development', preview: 'Preview', production: 'Production' };

  return {
    define: {
      'import.meta.env.VITE_APP_ENV': JSON.stringify(
        env.VITE_APP_ENV || labels[vercelEnvironment] || (mode === 'development' ? 'Development' : 'Local build'),
      ),
      'import.meta.env.VITE_APP_VERSION': JSON.stringify(env.VITE_APP_VERSION || version),
    },
  };
});
