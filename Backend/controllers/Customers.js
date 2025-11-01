const customerData = require('../models/Customers');
const usersData = require('../models/Users');
const bcrypt = require('bcrypt');

exports.customerSignup = async (req,res) => {
    let customerCount = await customerData.findOne({email:req.query.email});
    if(customerCount > 0) return res.status(401).send(JSON.stringify({message:"Customer already Regestered!"}));

    let salt = await bcrypt.genSalt(10);
    let pwd = await bcrypt.hash(req.query.password, salt);
    let addressType = req.query.address;
    let address = {};
    address[addressType] = {
        "hno": req.query.hno,
        "city": req.query.city,
        "state": req.query.state,
        "country": req.query.country,
        "pincode": parseInt(req.query.pincode)
    };

    await customerData.create({
        name: req.query.name,
        email: req.query.email,
        contact: req.query.contact,
        address: address
    }).then(async () => {
        await usersData.create({email:req.query.email, password: pwd, role: "Customer"});
        res.status(200).send(JSON.stringify({message:"Data Inserted!"}));
    }).catch(err => res.status(401).send(JSON.stringify({message:err.message})));
};

exports.getCustomerProfile = async (req,res) => {
    await customerData.findOne({email:req.user.email}).then(result => res.status(200).send(JSON.stringify(result)))
        .catch(err => res.status(401).send(JSON.stringify({message:err.message})));
};