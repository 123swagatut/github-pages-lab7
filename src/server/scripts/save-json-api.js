const { copyFile, mkdir, writeFile } = require('node:fs/promises');
const { join, resolve } = require('node:path');
const getDatabase = require('../db');

async function copyBuildFiles() {
  const build = resolve(__dirname, '../../../build');
  const database = join(build, 'static', 'db');
  await mkdir(database, { recursive: true });
  for (const [name, value] of Object.entries(getDatabase())) {
    await writeFile(join(database, `${name}.json`), `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  }
  await copyFile(join(build, 'index.html'), join(build, '404.html'));
  await writeFile(join(build, '.nojekyll'), '');
}

copyBuildFiles().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
