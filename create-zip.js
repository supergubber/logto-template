import archiver from 'archiver';
import fs from 'fs';
import path from 'path';

const output = fs.createWriteStream('LS-logto.zip');
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  console.log(`LS-logto.zip created: ${archive.pointer()} bytes`);
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);

// Add dist folders
const packages = [
  'shared',
  'sign-in-with-password',
  'sign-in-with-verification-code',
  'sign-up-with-password',
  'sign-up-with-verification-code',
  'combined-auth'
];

packages.forEach(pkg => {
  const distPath = path.join('packages', pkg, 'dist');
  const libPath = path.join('packages', pkg, 'lib');
  
  if (fs.existsSync(distPath)) {
    archive.directory(distPath, `packages/${pkg}/dist`);
  }
  if (fs.existsSync(libPath)) {
    archive.directory(libPath, `packages/${pkg}/lib`);
  }
});

archive.finalize();
