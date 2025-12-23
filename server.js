const express = require('express')
const server = express()
const port = 8800 || 5500
const ejs = require('ejs')
const path = require('path')

server.set('views', path.join(__dirname, 'views'))
server.set('view engine', 'ejs')
server.use(express.static(path.join(__dirname, 'public')))


server.get('/', (req, res) => {
    res.render('../views/pages/index', { title: 'was up', message: 'welcome to my back-end domain' })
    console.log('messages')
})


server.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})