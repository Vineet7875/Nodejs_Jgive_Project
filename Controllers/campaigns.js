const Campaign = require("../Models/campaign");
async function listCampaigns(req, res,next) {
        const campaigns = await Campaign.find();
        req.campaigns = campaigns;
        next();
}

module.exports = listCampaigns;