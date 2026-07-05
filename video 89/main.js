const express = require('express')
const blog = require('./routes/blog')
const shop = require('./routes/shop') 

const app = express()
const port = 3000

app.use(express.static("public"))
app.use('/blog', blog)
app.use('/shop', shop)

app.get('/', (req, res) => {
    console.log("Hey its a get request")
    res.send('Hello World21!')
})

app.post('/', (req, res) => {
    console.log("Hey its a posr request")
    res.send('Hello World Post!')
})
app.put('/', (req, res) => {
    console.log("Hey its a put request")
    res.send('Hello World Put!')
})
app.get("/index", (req, res) => {
    console.log("Hey its index")
    res.sendFile('templates/index.html', {root:__dirname})
})
app.get("/api", (req, res) => {
    console.log("Hey its index")
    res.json({a:1, b:2, c:3, d:4, name:["sagar","harry"]})
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})