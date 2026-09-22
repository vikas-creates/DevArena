// const {Sequlize} = require('sequelize');
// const { Umzug, SequelizeStorage } = require('umzug');

import sequelize from './database.js';
import { Umzug, SequelizeStorage } from 'umzug';
import fs from 'fs';

const umzug = new Umzug({
  migrations: {
    glob: 'src/migrations/*.ts',
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize: sequelize }),
  logger: console,
});
export type Migration = typeof umzug._types.migration;
export default umzug;