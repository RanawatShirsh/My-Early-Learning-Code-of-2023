const jwt = require('jsonwebtoken');

exports.verifyToken = (req,res,next) => {
    let token = req.headers['authorization'];
    if(!token) return res.status(401).send(JSON.stringify({message: 'Invalid Token!'}));
    try {
        if(token.split(' ')[0] === 'EDT') {
            token = token.split(' ')[1];
            let isValidUser = jwt.verify(token, 'secret_key');
            if(!isValidUser) return res.status(401).send(JSON.stringify({message:"Unauthorized User!"}));
            req.user = isValidUser;
            next();
        }
        else return res.status(401).sebd(JSON.stringify({message:"Token not valid!"}));
    }
    catch(err){
        console.log(err.message);
        res.status(400).send(JSON.stringify({message:"Token not valid!"}));
    }
};

exports.checkVender = (req,res,next) => {
    if(res.user.role === 'Vender') {
        next();
    }
    else return res.status(401).send(JSON.stringify({message:'You are not authorised!'}));
};
