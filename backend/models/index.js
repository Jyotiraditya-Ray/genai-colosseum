const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    },
    prepareThreshold: 0
  }
});

// 🔥 IMPORT MODELS
const User = require('./User')(sequelize, DataTypes);
const Contribution = require('./Contribution')(sequelize, DataTypes); // if exists

// 🔥 EXPORT MODELS
module.exports = {
  sequelize,
  User,
  Contribution
};
