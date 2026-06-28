const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    default: ""
  },

  status: {
    type: String,
    enum: ["Backlog", "In Progress", "Done"],
    default: "Backlog"
  },

  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    index: true
  },

  history: [
    {
      oldStatus: String,
      newStatus: String,
      changedAt: Date
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema);