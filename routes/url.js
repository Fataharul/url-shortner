const express = require('express');
const { handleGenerateNewShortURL, handleRedirectUser, handleGetAnalytics } = require('../controllers/url');
const router = express.Router()


router.route('/')
    .post(handleGenerateNewShortURL)

router.route('/:shortId')
    .get(handleRedirectUser)

router.route('/analytics/:shortId')
    .get(handleGetAnalytics)


module.exports = router