const mongoose = require('mongoose');
const db = "mongodb://localhost:27017/July_Prtc";
const connectDB = async () => {
    try {
        mongoose.set('strictQuery',true);
        await mongoose.connect(db, {
            useNewUrlParser:true,
            useUnifiedTopology:true,
            family:4
        });
        console.log("Connect to DB");
    }
    catch(ex){
        console.log(ex.message);
        process.exit(1);
    }
};
module.exports = connectDB;