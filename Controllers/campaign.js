const Campaign = require("../Models/campaign");
async function addCampaign(req, res) {
        const { title, description, goalAmount, category,startDate, endDate } = req.body;
        // const creator = "vineet;"
        await Campaign.create({
            title,
            description,
            goalAmount,
            category,
         
            startDate,
            endDate
        });


         res.redirect('/campaigns/manage');
}

async function fetchCampaign(req,res) {
    const campaignId = req.params.id;
    const campaign = await Campaign.findById(campaignId);
    res.render('campaign', { campaign });
}

async function editCampaign(req, res) {
        const { id } = req.params;
        const { title, description, goalAmount, category,startDate, endDate } = req.body;
        await Campaign.findByIdAndUpdate(id, {
            title,
            description,
            goalAmount,
            category,
            startDate,
            endDate
        });

        res.redirect('/campaigns/manage');
}

async function deleteCampaign(req, res) {
        const { id } = req.params;
        await Campaign.findByIdAndDelete(id);

        res.redirect('/campaigns/manage');
}

async function publishCampaign(req, res) {
        const { id } = req.params;

        const campaign = await Campaign.findById(id);
        let currentStatus = campaign.published;

        await Campaign.findByIdAndUpdate(id, {
             published: !currentStatus
        });
        res.redirect('/campaigns/manage');  
}

module.exports = {addCampaign,fetchCampaign,editCampaign,deleteCampaign,publishCampaign};