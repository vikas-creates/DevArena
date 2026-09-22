import type { Migration } from "../config/umzug.js";

export const up: Migration = async ({ context: queryInterface }) => {
  await queryInterface.addColumn("Login", "email", {
    type: "VARCHAR(255)",
    allowNull: false,
    unique: true,
  });
};

export const down: Migration = async ({ context: queryInterface }) => {
  await queryInterface.removeColumn("Login", "email");
};
