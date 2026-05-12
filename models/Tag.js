const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
      unique: true
    },
    color: {
      type: String,
      required: true,
      default: '#3b82f6'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tag', tagSchema);
