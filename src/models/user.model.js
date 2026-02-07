const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    role: {
        type: String,
        required: [true, 'Please add a role']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);
