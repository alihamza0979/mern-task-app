const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    description: {
        type: String,
        required: [true, 'Task description cannot be left empty'],
        trim: true
    },
    urgency: {
        type: String,
        default: 'Normal'
    }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);