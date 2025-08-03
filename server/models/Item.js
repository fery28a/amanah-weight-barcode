const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  kodeItem: {
    type: String,
    required: true,
    unique: true,
    maxlength: 5,
    minlength: 5
  },
  namaItem: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Item', itemSchema);