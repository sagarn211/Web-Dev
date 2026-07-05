const express = require('express')
const app = express()
const port = 3000
const fs = require('fs')

// app.use(express.static('public'))

// Middleware 1
app.use((req, res, next) => {
  console.log(req.headers)
  req.sagar = "I am sagar"
  fs.appendFileSync('log.txt', `${Date.now()} is a ${req.method}\n`)
  console.log(`${Date.now()} is a ${req.method}`)
  next()
})

// Middleware 2
app.use((req, res, next) => {
  console.log('m2')
  next()
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/about', (req, res) => {
  res.send('Hello World!'+ req.sagar)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
