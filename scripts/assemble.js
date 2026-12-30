const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'dist');

function rmDirRecursive(target) {
  if (!fs.existsSync(target)) return;
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    const fullPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      rmDirRecursive(fullPath);
    } else {
      fs.unlinkSync(fullPath);
    }
  }
  fs.rmdirSync(target);
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) {
    throw new Error(`Expected build output not found: ${src}`);
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('Assembling Option B unified static output into dist/ ...');
rmDirRecursive(outDir);

copyDirRecursive(path.join(rootDir, 'shell', 'dist'), outDir);
copyDirRecursive(path.join(rootDir, 'demos-react', 'dist'), path.join(outDir, 'demos', 'react'));
copyDirRecursive(path.join(rootDir, 'demos-angular', 'dist', 'demos-angular'), path.join(outDir, 'demos', 'angular'));
copyDirRecursive(path.join(rootDir, 'demos-vanilla', 'dist'), path.join(outDir, 'demos', 'vanilla'));

console.log('Done! Unified portfolio assembled at:', outDir);
