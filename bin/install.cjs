#!/usr/bin/env node
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

function install(args) {
  if (args.length > 1 || (args.length && !['--personal', '--help'].includes(args[0]))) {
    throw new Error('Usage: kaizen-dmaic [--personal]');
  }
  if (args[0] === '--help') {
    console.log('Install in the current project, or use --personal to install for your user.');
    return;
  }
  const root = args[0] === '--personal' ? os.homedir() : process.cwd();
  const skills = path.join(root, '.agents', 'skills');
  const destination = path.join(skills, 'kaizen-dmaic');
  const source = path.resolve(__dirname, '../kaizen-dmaic');

  fs.mkdirSync(skills, { recursive: true });
  if (fs.lstatSync(destination, { throwIfNoEntry: false })) {
    throw new Error('A skill already exists at ' + destination + '. Existing files were preserved.');
  }
  const stage = fs.mkdtempSync(path.join(skills, '.kaizen-dmaic-'));
  try {
    fs.cpSync(source, stage, { recursive: true });
    fs.renameSync(stage, destination);
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
  console.log('Installed at ' + destination + '\nOpen Codex and invoke $kaizen-dmaic.');
}

try {
  install(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
