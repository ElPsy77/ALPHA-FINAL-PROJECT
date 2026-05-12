const Task = require('../models/Task');
const Project = require('../models/Project');

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, projectId, assignee, tags } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      projectId,
      assignee: assignee || null,
      tags: tags || []
    });

    const populatedTask = await Task.findById(task._id)
      .populate('projectId', 'title')
      .populate('assignee', 'name email avatar')
      .populate('tags', 'name color');

    res.status(201).json(populatedTask);
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const { projectId, my } = req.query;
    const filter = {};

    if (projectId) filter.projectId = projectId;
    if (my === 'true') filter.assignee = req.user._id;

    const tasks = await Task.find(filter)
      .populate('projectId', 'title')
      .populate('assignee', 'name email avatar')
      .populate('tags', 'name color')
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('projectId', 'title description owner')
      .populate('assignee', 'name email avatar')
      .populate('tags', 'name color');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const allowed = ['title', 'description', 'status', 'priority', 'projectId', 'assignee', 'tags'];
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) task[key] = req.body[key];
    });

    await task.save();

    const populatedTask = await Task.findById(task._id)
      .populate('projectId', 'title')
      .populate('assignee', 'name email avatar')
      .populate('tags', 'name color');

    res.json(populatedTask);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await task.deleteOne();
    res.json({ message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};
