const express = require('express');
const app_router = express.Router();
const {venderSignup, getVenderProfile} = require('./controllers/Venders');
const {signIn} = require('./controllers/Users');
const {verifyToken, checkVender} = require('./middleware/auth');
const {customerSignup, getCustomerProfile} = require('./controllers/Customers');

app_router.get('/signin', signIn, function (req, res){});
app_router.get('/vendersignup', venderSignup, function (req, res){});
app_router.get('/customersignup', customerSignup, function (req,res){});
app_router.get('/getvenderprofile', verifyToken, getVenderProfile, function (req, res){});
app_router.get('/getcustomerprofile', verifyToken, checkVender, getCustomerProfile, function (req, res){});

module.exports = app_router;
