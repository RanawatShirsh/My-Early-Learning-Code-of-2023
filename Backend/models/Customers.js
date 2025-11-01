const mongoose = require('mongoose');
const customerSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    contact:{
        type:Number,
        require:true
    },
    address:{
        type:Object
    }
});
module.exports = Customers = mongoose.model('Customers_Data',customerSchema);