const express = require('express')
const app = express();
app.get('/',(req,res)=>{
    res.send("Hello world")
})


app.get('/aboutdetails', (req,res)=>{
    res.send("Hello js user")
})
app.listen(3000)

