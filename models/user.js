const mongoose = require('mongoose');

const applicationSchema = mongoose.Schema({
  company: {type: String, reqiured: true},
  title: {type: String, reqiured: true},
  notes: {type: String},
  postingLink: {type: String},
  status: {type: String, enum: ['interested', 'applied', 'interviewing', 'rejected', 'accepted'], required: true}
})

const userSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  applications: [applicationSchema]
});

const User = mongoose.model('User', userSchema);

module.exports = User;
