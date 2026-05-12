const Tag = require('../models/Tag');

const createTag = async (req, res, next) => {
  try {
    const { name, color } = req.body;

    const exists = await Tag.findOne({ name: name.trim() });
    if (exists) {
      return res.status(409).json({ message: 'Tag name already exists' });
    }

    const tag = await Tag.create({ name: name.trim(), color });
    res.status(201).json(tag);
  } catch (error) {
    next(error);
  }
};

const getTags = async (req, res, next) => {
  try {
    const tags = await Tag.find().sort({ createdAt: -1 });
    res.json(tags);
  } catch (error) {
    next(error);
  }
};

const getTagById = async (req, res, next) => {
  try {
    const tag = await Tag.findById(req.params.id);
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }
    res.json(tag);
  } catch (error) {
    next(error);
  }
};

const updateTag = async (req, res, next) => {
  try {
    const tag = await Tag.findById(req.params.id);
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }

    if (req.body.name !== undefined) tag.name = req.body.name;
    if (req.body.color !== undefined) tag.color = req.body.color;

    await tag.save();
    res.json(tag);
  } catch (error) {
    next(error);
  }
};

const deleteTag = async (req, res, next) => {
  try {
    const tag = await Tag.findById(req.params.id);
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }

    await tag.deleteOne();
    res.json({ message: 'Tag deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTag,
  getTags,
  getTagById,
  updateTag,
  deleteTag
};
