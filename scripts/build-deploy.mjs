import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const landingDir = path.join(rootDir, 'landing-page');
const appDir = path.join(rootDir, 'app');
const appDistDir = path.join(appDir, 'dist');
const outDir = path.join(rootDir, 'dist');

console.log('1. A compilar aplicação React (Vite) com base /app/ ...');
execSync('npm run build', { cwd: appDir, stdio: 'inherit' });

console.log('2. A preparar pasta de publicação dist/ ...');
if (existsSync(outDir)) {
  rmSync(outDir, { recursive: true, force: true });
}
mkdirSync(outDir, { recursive: true });

console.log('3. A copiar página de apresentação (landing-page/) para a raiz dist/ ...');
cpSync(landingDir, outDir, { recursive: true });

console.log('4. A copiar aplicação React (app/dist/) para dist/app/ ...');
cpSync(appDistDir, path.join(outDir, 'app'), { recursive: true });

console.log('Build unificado concluído com sucesso em dist/ (/ e /app/).');
