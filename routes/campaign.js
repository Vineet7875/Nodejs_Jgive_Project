const express = require('express');
const campaignRouter = express.Router();
const {addCampaign,fetchCampaign,editCampaign,deleteCampaign,publishCampaign} = require("../Controllers/campaign");

campaignRouter.get('/add',(req, res) => {
    res.render('campaign',{campaign:null});
});

campaignRouter.get('/edit/:id', fetchCampaign);

campaignRouter.post('/edit/:id', editCampaign);

campaignRouter.post('/add',addCampaign);

campaignRouter.post('/delete/:id', deleteCampaign);

campaignRouter.post('/publish/:id', publishCampaign);

module.exports = campaignRouter;