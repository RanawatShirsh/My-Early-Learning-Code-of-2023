const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userData = require('../models/Users');

exports.signIn = async (req,res) => {
    try {
        const user = await userData.findOne({email:req.query.email});

        if(!user) return res.status(401).send({message:'Invalid Email / Password!'});

        const validPass = await bcrypt.compare(req.query.password, user.password);

        if(!validPass) return res.status(401).send({message:'Invalid Password!'});

        const data = { email: user.email, role: user.role};
        let token = jwt.sign(data, 'secret_key');
        token = 'EDT ' + token;

        return res.status(200).send(JSON.stringify({token: token, message: 'User Signin Successfully!'}));
    } catch(err) {
        console.error('Error during signin: ', err.message);
        return res.status(500).send({message: "Internal Server Error"});
    }
};
