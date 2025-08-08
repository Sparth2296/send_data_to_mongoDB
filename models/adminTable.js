const mongoose = require('mongoose')
const { type } = require('os')


const adminTbl = mongoose.Schema({

    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        requierd : true
    },
    phone : {
        type : Number,
        requierd : true
    },
    password : {
        type : String,
        requierd : true
    },
    gender : {
        type : String,
        requierd : true
    },
    hobby : {
        type : String,
        requierd : true
    }
})

const admin = mongoose.model('admin' , adminTbl)

module.exports = admin