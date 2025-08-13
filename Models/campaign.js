

const mongoose = require('mongoose');
const { model } = mongoose;
const CampaignSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String,
    required: true,
  },

  goalAmount: {
    type: Number,
    required: true,
  },

  collectedAmount: {
    type: Number,
    default: 0,
  },

  category: {
    type: String,
    required: true,
    enum: ['Health', 'Education', 'Environment', 'Animals', 'Other'], // You can expand this
  },

  image: {
    type: String, // URL to campaign banner image
  },

  startDate: {
    type: Date,
    required: true,
  },

  endDate: {
    type: Date,
    required: true,
  },

  // creator: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'User',
  //   required: true,
  // },

  status: {
    type: String,
    enum: ['active', 'closed', 'pending', 'rejected'],
    default: 'pending',
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  },
  
  published : {
    type: Boolean,
    default: true,
  },
 

});

const Campaign = model('Campaign', CampaignSchema);

module.exports =  Campaign;