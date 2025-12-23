const express = require('express')
const router = express.Router()

router.use((req, res, next) => {
    console.log(`${req.baseUrl}`)
    next()
})

router.get('/schedules', (req, res, next) => {
    res.render('index', { title: 'was up', message: 'welcome to my back-end domain' })
    console.log(`index homepage ${message}`)
})



module.exports = router