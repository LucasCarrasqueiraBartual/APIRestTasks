const Task = require("../models/Task");

exports.getAllTasks = async (req, res) => {
  const tasks = await Task.findAll();
  res.json(tasks);
};

exports.getTaskById = async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ message: "No encontrada" });
  res.json(task);
};

exports.createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    UserId: req.user.id
  });
  res.status(201).json(task);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ message: "No encontrada" });

  if (task.UserId !== req.user.id)
    return res.status(403).json({ message: "No autorizado" });

  await task.update(req.body);
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ message: "No encontrada" });

  if (task.UserId !== req.user.id)
    return res.status(403).json({ message: "No autorizado" });

  await task.destroy();
  res.json({ message: "Eliminada" });
};
