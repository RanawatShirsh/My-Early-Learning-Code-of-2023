const vendersData = require('../models/Venders');
const usersData = require('../models/Users');
const bcrypt = require('bcrypt');

exports.venderSignup = async (req,res) => {
    let vCount = await vendersData.countDocuments({email:req.query.email});
    if(vCount > 0) return res.status(401).sendjson(JSON.stringify({message:'Vender already registerd!'}));
    const salt = await bcrypt.genSalt(10);
    const pwd = await bcrypt.hash(req.query.password, salt);

    await vendersData.create({
        name: req.query.name,
        email: req.query.email,
        contact: req.query.contact,
        address:{
            hno: req.query.hno,
            city: req.query.city,
            state: req.query.state,
            country: req.query.country,
            pincode:parseInt(req.query.pincode)
        }
    }).then(async () => {
        await usersData.create({email:req.query.email, password: pwd, role:'Vender'});
        res.status(200).send(JSON.stringify({message:`Data Inserted Successfully!`}));
    }).catch(err => res.status(400).send({message:err.message}));
};

exports.getVenderProfile = async (req,res) => {
    try{
        const result = await vendersData.findOne({email:res.user.email});
        res.status(200).send(result);
    }
    catch(err){
        res.status(401).send(JSON.stringify({message:err.message}));
    }
};
