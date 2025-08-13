const express = require('express');
const campaignsRouter = express.Router();
const listCampaigns = require("../Controllers/campaigns");


campaignsRouter.get('/list',listCampaigns,(req, res) => {
  
   res.render('campaigns', { campaigns: req.campaigns });
});

campaignsRouter.get('/manage',listCampaigns,(req, res) => {
   
   res.render('campaignsmanage', { campaigns: req.campaigns });
});


module.exports = campaignsRouter;