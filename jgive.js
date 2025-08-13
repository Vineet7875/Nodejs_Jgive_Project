const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const expressLayouts = require('express-ejs-layouts');

const {isAuthenticated} = require("./Middlewares/auth");
app.use(express.urlencoded({ extended: true }));

const cookieParser = require('cookie-parser');

app.use(cookieParser());


mongoose.connect('mongodb://127.0.0.1:27017/jgivedb', {
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('Connection error', err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.set('layout', 'layout');

app.use(expressLayouts);

// Static files (CSS, images)
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.render('home');
});

const campaignRouter = require('./routes/campaign');
app.use('/campaign', isAuthenticated ,campaignRouter);

const campaignsRouter = require('./routes/campaigns');
app.use('/campaigns', isAuthenticated,campaignsRouter);

const userRouter = require('./routes/user');
app.use('/user', userRouter);


app.listen(7000, () => console.log('Server running on port 5000'));