import { build } from 'esbuild';

build({
    format: 'esm',
    platform: 'node',
    bundle: true,
    minify: true,
    define: {
        "process.env.NODE_ENV": '"production"'
    },
    entryPoints: ['src/index.ts'],
    platform: 'node',
    outfile: 'dist/index.js',
    banner: {
        js: `
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
        `
    }
})