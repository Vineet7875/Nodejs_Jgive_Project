const express = require('express');
const userRouter = express.Router();
const {handleSignup, handleLogin, handleLogout} = require("../Controllers/user");

userRouter.get('/signup',(req, res) => {
    res.render('signup');
});

userRouter.post('/signup', handleSignup);

userRouter.get('/login',(req, res) => {
    res.render('login');
});

userRouter.post('/login',handleLogin);

userRouter.get('/logout',handleLogout);

module.exports = userRouter;