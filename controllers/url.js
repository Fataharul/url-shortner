const nanoId = require('nano-id')
const URL = require('../models/url');

async function handleGenerateNewShortURL(req, res) {
    const redirectURL = req.body.url;

    if(!redirectURL) {
        return res.status(400).json({error: 'url is required'})
    }
    const shortID = nanoId(8)
    await URL.create({
        shortId: shortID,
        redirectURL: redirectURL,
        visitHistory: [],
        createdBy: req.user._id
    })

    return res.status(201).render('home', {
        id: shortID
    })
}

async function handleRedirectUser(req, res) {
    try {
        const shortId = req.params.shortId;
        //console.log("Incoming shortId:", req.params.shortId);


        // Update visit history and get the updated document
        const entry = await URL.findOneAndUpdate(
            {shortId},
            {$push: {visitHistory: {timestamp: Date.now()}}}
        )

        //console.log(entry)
        //console.log(entry.redirectURL)

        // If no URL found
        if (!entry) {
            return res.status(404).send('Short URL not found');
        }

        const redirectURL = entry.redirectURL;
        //console.log('Redirecting to:', redirectURL);

        // Redirect user
        return res.redirect(redirectURL);
    } catch (error) {
        console.error(error);
        return res.status(500).send('Server error');
    }
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId
    const result = await URL.findOne({shortId})
    return res.json({totalClicks: result.visitHistory.length, analytics: result.visitHistory}) 
}


module.exports = {
    handleGenerateNewShortURL,
    handleRedirectUser,
    handleGetAnalytics
}