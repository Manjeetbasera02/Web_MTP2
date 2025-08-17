const express = require('express')
const { question1Controller } = require('../controllers/question1Controller')
const { question2Controller } = require('../controllers/question2Controller')
const { question3Controller } = require('../controllers/question3Controller')
const { question4Controller } = require('../controllers/question4Controller')
const { question5Controller } = require('../controllers/question5Controller')
const { question7Controller } = require('../controllers/question7Controller')

const router = express.Router()

// Handling request using router

router.get('/', (req, res) => {
    res.json({
        msg: "checking"
    })
})

router.get('/question1', question1Controller)

router.get('/question2', question2Controller)

router.get('/question3', question3Controller)

router.get('/question4', question4Controller)

router.get('/question5', question5Controller)

router.get('/question7', question7Controller)

module.exports = router