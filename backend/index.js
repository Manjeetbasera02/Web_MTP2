// express

const  express = require('express')
const cors = require('cors')

const port = 3000

const app = express()

app.use(cors({
    origin: 'http://localhost:5173', // Allow requests from this origin
    credentials: true
}))

const router = require('./router/router')

app.use('/', router)

app.listen(port, () => console.log('running port',port));