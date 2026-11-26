import type { Migration } from "../config/umzug.js";
import {DataTypes} from "sequelize";

export const up: Migration = async ({ context: queryInterface }) => {
  queryInterface.addColumn('Users', 'isActive', {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  });
  queryInterface.addColumn('Users', 'isDeleted', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });
  queryInterface.addColumn('Users', 'createdAt', {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  });
  queryInterface.addColumn('Users', 'updatedAt', {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  });
};

export const down: Migration = async ({ context: queryInterface }) => {
  queryInterface.removeColumn('Users', 'isActive');
  queryInterface.removeColumn('Users', 'isDeleted');
  queryInterface.removeColumn('Users', 'createdAt');
  queryInterface.removeColumn('Users', 'updatedAt');
};
