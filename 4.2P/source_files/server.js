var express = require("express")
var app = express()
const mongoose = require('mongoose');
const Planet = require('./models/planet');

app.use(express.static(__dirname+'/public'))
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

mongoose.connect('mongodb://127.0.0.1:27017/planetsDB');

mongoose.connection.on('connected', () => {
    console.log('Connected to MongoDB');
});

app.get('/api/planets', async (req, res) => {
    const planets = await Planet.find({});
    res.json({ statusCode: 200, data: planets, message: "Success" });
})

var port = process.env.port || 3000;

app.listen(port,()=>{
    console.log("App listening to: "+port)
    console.log("http://localhost:"+port)
})
