const mongoose = require('mongoose');
const venderSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type: String,
        require:true
    },
    contact:{
        type: String,
        require:true
    },
    address:{
        hno:{
            type:String,
        },
        city:{
            type:String,
        },
        state:{
            type:String,
        },
        country:{
            type:String,
        },
        pincode:{
            type:Number,
        }
    }
});
module.exports = Venders = mongoose.model('Venders_Data', venderSchema);