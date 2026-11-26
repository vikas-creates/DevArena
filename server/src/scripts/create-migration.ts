import fs from 'fs';
import path from 'path';

const migrationName = process.argv[2];

if (!migrationName) {
  console.error('Please provide a migration name.');
  process.exit(1);
}

const timestamp = Date.now();

const fileName = `${timestamp}-${migrationName}.ts`;

const migrationsDir = path.resolve("src", "migrations");

const filePath = path.join(migrationsDir, fileName);

const template = `
import type { Migration } from "../config/umzug.js";
import {DataTypes} from "sequelize";

export const up: Migration = async ({ context: queryInterface }) => {
  // write migration here
};

export const down: Migration = async ({ context: queryInterface }) => {
  // rollback migration here
};
`;

fs.writeFileSync(filePath, template.trimStart());

console.log(`Migration file created: ${fileName}`);
