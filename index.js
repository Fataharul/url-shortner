const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const app = express()
const PORT = 8001
const urlRoute = require('./routes/url')
const staticRoute = require('./routes/staticRouter')
const userRoute = require('./routes/user')
const {connectToDB} = require('./connect');
const URL = require('./models/url');
const {restrictToLoggedinUserOnly, checkAuth} = require('./middlewares/auth');

//connecting to db
connectToDB('mongodb://127.0.0.1:27017/short-url')
app.set('view engine', 'ejs')
app.set('views', path.resolve('./views'))

//middlewares
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.get('/test', async (req, res) => {
    const allUrls = await URL.find()
    return res.render('home', {urls : allUrls})
})
app.use('/user', userRoute)
app.use('/url', restrictToLoggedinUserOnly, urlRoute)
app.use('/', checkAuth, staticRoute)

app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))