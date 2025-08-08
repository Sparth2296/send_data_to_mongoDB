


const adminTable = require("../models/adminTable")

module.exports.home = (req , res)=>{
    res.render('home')
}

module.exports.addData = (req, res)=>{
    
    adminTable.create(req.body)

    return res.render('/');

}