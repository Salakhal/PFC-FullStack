import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  done: { 
    type: Boolean, 
    default: false 
  },
  assignedTo: {
    type: String,
    default: null
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  dueDate: {
    type: Date,
    default: null
  }
}, { 
  timestamps: true 
});

export const Task = mongoose.model('Task', TaskSchema);