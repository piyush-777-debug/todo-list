const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/todoweb').then(()=>{
  console.log("Successfully connected to database");
})
.catch((err)=>{
  console.log(err);
  })

const userSchema = new mongoose.Schema({
  fullname : String,
  username : String,
  email : String,
  password : String,
  todo : [{type : mongoose.Schema.Types.ObjectId, ref : 'Todo'}]
})

module.exports = mongoose.model('User', userSchema);  