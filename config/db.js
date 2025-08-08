const mongoose = require('mongoose')


mongoose.connect("mongodb://localhost:27017/myData");

const db = mongoose.connection;

db.once('opne', (err)=>{
    if(err){
        console.log(err);

        return false
    }

    console.log("mongoDB is conneted successfully!!!")
})

module.exports  = db