var express = require("express")
var app = express()

app.use(express.static(__dirname+'/public'))
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const cardList = [
    {
        title: "Mars",
        image: "images/mars.jpg",
        link: "About Mars",
        desciption: "The red planet, home to the tallest volcano in the solar system."
    },
    {
        title: "Jupiter",
        image: "images/jupiter.jpg",
        link: "About Jupiter",
        desciption: "The largest planet, a gas giant with a storm bigger than Earth."
    }
]

app.get('/api/planets', (req, res) => {
    res.json(cardList)
})

var port = process.env.port || 3000;

app.listen(port,()=>{
    console.log("App listening to: "+port)
    console.log("http://localhost:"+port)
})
