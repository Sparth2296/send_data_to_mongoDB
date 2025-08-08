const express = require('express')
const app = express()
const port = 3000

const db = require('./config/db')


app.set('view engine' , 'ejs');

app.use(express.urlencoded({extended:true}));

app.use("/", require("./routes/index"))





app.listen(port, () => console.log(`Example app listening on port ${port}!`))