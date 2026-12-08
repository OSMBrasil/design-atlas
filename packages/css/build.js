import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'fs';
import { dirname, join } from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const distDir = './dist';
const fontsDir = join(distDir, 'fonts');
mkdirSync(fontsDir, { recursive: true });

// Bundle self-hosted Inter variable font from @fontsource-variable/inter (no Google Fonts CDN)
const interCssPath = require.resolve('@fontsource-variable/inter/index.css');
const interFilesDir = join(dirname(interCssPath), 'files');
const rawInterCss = readFileSync(interCssPath, 'utf8');

const fontFiles = [...rawInterCss.matchAll(/url\(\.\/files\/([^)]+)\)/g)].map(
  (match) => match[1]
);

for (const file of fontFiles) {
  copyFileSync(join(interFilesDir, file), join(fontsDir, file));
}

const interFontFaceCss = rawInterCss
  .replace(/font-family:\s*'Inter Variable'/g, "font-family: 'Inter'")
  .replace(/url\(\.\/files\//g, 'url(./fonts/');

// Read source files from ./src
const variablesCss = readFileSync('./src/_variables.css', 'utf8');
const themeCss = readFileSync('./src/theme.css', 'utf8');
const utilitiesCss = readFileSync('./src/utilities.css', 'utf8');
const resetCss = readFileSync('./src/reset.css', 'utf8');

// atl-style.css = Inter @font-face + _variables.css + theme.css + utilities.css
const atlStyleCss =
  [interFontFaceCss, variablesCss, themeCss, utilitiesCss]
    .map((part) => part.trim())
    .join('\n\n') + '\n';

writeFileSync('./dist/atl-style.css', atlStyleCss);

// atl-reset.css = reset.css
writeFileSync('./dist/atl-reset.css', resetCss);

console.log('✅ CSS package built successfully!');
console.log(`📁 Generated files in ./dist/ (including ${fontFiles.length} Inter font subsets in ./dist/fonts/)`);
