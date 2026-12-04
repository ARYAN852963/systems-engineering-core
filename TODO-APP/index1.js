const fs = require("fs");

fs.readFile("a.txt", 'utf8', function(err, data){
    console.log(data)
})


const express = require('express')
const app = express ()

app.get('/', function (req, res) {
    res.send("Hello World")
})
app.listen(5500) //The port