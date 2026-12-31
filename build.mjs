// web/ 를 dist/ 로 옮기고, src/ 의 온라인 코드를 묶는다. FIREBASE_CONFIG 가 없으면 온라인 기능이 꺼진 채로 만들어진다.
import { build } from 'esbuild';
import { cpSync, rmSync } from 'node:fs';
import { parseConfig } from './src/config.mjs';

const cfg = parseConfig(process.env.FIREBASE_CONFIG);
if (process.env.FIREBASE_CONFIG?.trim() && !cfg) { console.error('FIREBASE_CONFIG 를 읽을 수 없습니다. apiKey, projectId, appId 가 있는지 확인하세요.'); process.exit(1); }
rmSync('dist', { recursive: true, force: true });
cpSync('web', 'dist', { recursive: true });
await build({
  entryPoints: ['src/online.js', 'src/admin.js'], outdir: 'dist', bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020', chunkNames: 'chunk-[hash]',
  define: { __CONFIG__: JSON.stringify(cfg), __EMULATOR__: JSON.stringify(process.env.FIREBASE_EMULATOR === '1'), __VERSION__: JSON.stringify((process.env.GITHUB_SHA || 'local').slice(0, 7)) },
});
console.log(cfg ? `온라인 기능 켜짐 (${cfg.projectId})` : '온라인 기능 꺼짐 (FIREBASE_CONFIG 없음)');
