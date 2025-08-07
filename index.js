const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config()
app.listen(process.env.PORT,function(){
    console.log(`port running on ${process.env.PORT}`);
});