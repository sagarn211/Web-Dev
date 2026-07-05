const mongoose = require('mongoose');
const plm = require('passport-local-mongoose');

const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  role: { type: String, enum: ['user','admin'], default: 'user' }
});
UserSchema.plugin(plm, { usernameField: 'email' });
module.exports = mongoose.model('User', UserSchema);