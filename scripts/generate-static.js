#!/usr/bin/env node
const fs = require('fs').promises;
const path = require('path');

const root = path.resolve(__dirname, '..');
const docsDir = path.join(root, 'docs');
const publicDir = path.join(root, 'public');
const destAssets = path.join(docsDir, 'assets');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch (e) {
    return false;
  }
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function main() {
  // ensure docs exists
  await fs.mkdir(docsDir, { recursive: true });

  // choose what to copy from public
  const publicAssets = path.join(publicDir, 'assets');
  if (await exists(publicAssets)) {
    console.log('Copying public/assets -> docs/assets');
    await copyDir(publicAssets, destAssets);
  } else if (await exists(publicDir)) {
    console.log('Copying public -> docs/assets');
    await copyDir(publicDir, destAssets);
  } else {
    console.log('No public/ directory found; skipping asset copy');
  }

  // copy fonts if present
  const publicFonts = path.join(publicDir, 'fonts');
  if (await exists(publicFonts)) {
    const destFonts = path.join(destAssets, '..', 'fonts');
    console.log('Copying public/fonts -> docs/fonts');
    await copyDir(publicFonts, destFonts);
  }

  // inject package.json metadata into docs/index.html title if present
  const pkgPath = path.join(root, 'package.json');
  if (await exists(pkgPath)) {
    try {
      const pkg = JSON.parse(await fs.readFile(pkgPath, 'utf8'));
      const title = pkg.name || pkg.title || 'Website';
      const indexPath = path.join(docsDir, 'index.html');
      if (await exists(indexPath)) {
        let html = await fs.readFile(indexPath, 'utf8');
        html = html.replace(/<title>.*<\/title>/i, `<title>${title}</title>`);
        await fs.writeFile(indexPath, html, 'utf8');
        console.log('Updated docs/index.html <title> with package.json name');
      }
    } catch (e) {
      console.warn('Failed to read/parse package.json — skipping title injection');
    }
  }

  console.log('Static docs generated under docs/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
