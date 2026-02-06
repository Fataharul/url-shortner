const mongoose = require('mongoose');

async function connectToDB(url) {
    return mongoose.connect(url).then(() => console.log('Connected to db'))
}

module.exports = {connectToDB}