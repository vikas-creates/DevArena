import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
const Login = sequelize.define(
  'Login',
  {
    // Model attributes are defined here
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      // allowNull defaults to true
    },
  },
  {
    // Other model options go here
  },
);

// `sequelize.define` also returns the model
console.log(Login === sequelize.models.Login); // true