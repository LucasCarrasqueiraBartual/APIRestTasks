const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");

const Task = sequelize.define("Task", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.STRING,
    allowNull: false
  },
  fechaLimite: {
    type: DataTypes.DATE,
    allowNull: false
  },
  completada: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

User.hasMany(Task);
Task.belongsTo(User);

module.exports = Task;
