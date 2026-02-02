const mongoose = require('mongoose');

const annotationSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  rectangles: [{
    id: { type: String, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    fill: { type: String, default: 'rgba(0,100,255,0.6)' }
  }],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Annotation', annotationSchema);
