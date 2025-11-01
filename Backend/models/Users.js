const mongoose = require('mongoose');
const UsersData = new mongoose.Schema({
    email:{
        type:String
    },
    password:{
        type:String
    },
    role:{
        type:String
    }
});
module.exports = Users = mongoose.model('Users_Data',UsersData);