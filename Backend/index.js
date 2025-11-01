const express = require('express');
const http = require("http");
const bodyParser = require("body-parser");
const helmet = require("helmet");
const app = express();
const server = http.createServer(app);
const port = process.env.PORT || 5000;
const app_router = require('./router');
const connectDB = require('./config/db');

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
    res.header('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    if(req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    next();
});

// app.use(bodyParser.json());

app.use(bodyParser.urlencoded({extended:false}));
app.use(helmet({
    contentSecurityPolicy:false
}));

app.use(express.static(__dirname + '/'));
app.use(app_router);
connectDB();
app.listen(port);
console.log("Server is running on port 5000");