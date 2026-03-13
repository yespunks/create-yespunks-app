#!/usr/bin/env node

import fs from "fs-extra";
import path from "path";
import chalk from "chalk";

const projectName = process.argv[2];

if (!projectName) {
  console.log(chalk.red("Please provide a project name"));
  console.log("Example:");
  console.log("npx create-yespunks-app my-project");
  process.exit(1);
}

const currentDir = process.cwd();
const projectDir = path.join(currentDir, projectName);
const templateDir = path.join(
  new URL(".", import.meta.url).pathname,
  "template"
);

console.log(chalk.cyan("\nCreating YesPunks builder project...\n"));

fs.copySync(templateDir, projectDir);

console.log(chalk.green("Project created!"));
console.log("");

console.log("Next steps:");
console.log(`cd ${projectName}`);
console.log("npm install");
console.log("npm run dev");
console.log("");

console.log("Build something amazing with YesPunks.");