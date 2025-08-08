const express = require('express');
const route  =  express.Router()

const adminCtl  = require('../controllers/adminController')


console.log("routing starting" );


route.get('/', adminCtl.home);

route.post('/addData' , adminCtl.addData)


module.exports = route



