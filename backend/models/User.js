const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

// Algorithm run history schema
// Embedded within User document following mongodb-schema-design principle:
// "Data that is accessed together should be stored together"
// History is always accessed with user, and array is bounded to user's personal runs
const algorithmHistorySchema = new mongoose.Schema({
  algorithm: {
    type: String,
    enum: ['activitySelection', 'fractionalKnapsack', 'knapsack01', 'lcs', 'fibonacci'],
    required: true
  },
  input: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  result: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  steps: [{
    type: String
  }],
  explanation: String,
  executionTime: {
    type: Number,
    default: 0
  },
  complexity: {
    time: String,
    space: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { _id: true });

// User schema
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false // Don't return password by default
  },
  history: {
    type: [algorithmHistorySchema],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

// Method to add algorithm run to history
userSchema.methods.addToHistory = function(algorithmRun) {
  this.history.push(algorithmRun);
  return this.save();
};

module.exports = mongoose.model('User', userSchema);