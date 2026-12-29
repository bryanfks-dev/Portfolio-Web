import adapter from '@sveltejs/adapter-auto';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import tailwindcss from '@tailwindcss/vite';
import { svelteSitemap } from 'svelte-sitemap/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [
      svelteDevtools(),
      enhancedImages(),
      tailwindcss(),
      sveltekit({
        compilerOptions: {
          // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
          runes: ({ filename }) =>
            filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
        },

        // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
        // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
        // See https://svelte.dev/docs/kit/adapters for more information about adapters.
        adapter: adapter(),
      }),
      svelteSitemap({
        domain: env.SERVER_PROTOCOL + env.SERVER_HOST,
        changeFreq: 'monthly',
      }),
    ],
    server: {
      host: env.SERVER_HOST,
      port: Number(env.SERVER_PORT),
    },
    devtools: { apply: 'serve', clientAuth: true },
    build: {
      target: 'baseline-widely-available',
      minify: 'oxc',
      cssMinify: 'lightningcss',
      sourcemap: false,
      reportCompressedSize: false,
      rolldownOptions: {
        output: {
          minify: {
            mangle: true,
            compress: true,
            codegen: {
              removeWhitespace: true,
            }
          },
          comments: false
        }
      }
    },
  };
});
