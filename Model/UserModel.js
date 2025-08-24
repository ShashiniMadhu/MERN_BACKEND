const mongodb = require('mongoose');
const Schema = mongodb.Schema;

const userSchema = new Schema({
    name: { type: String, required: true },
    gmail: { type: String, required: true, unique: true },
    age: { type: Number, required: true }
});

module.exports = mongodb.model(
    'UserModel',//filename
    userSchema//functionality
);