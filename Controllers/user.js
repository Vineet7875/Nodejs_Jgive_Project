const User = require("../Models/user");
const {setUser} = require("../services/auth");
async function handleSignup(req, res) {
        const { name, email, password } = req.body;
        await User.create({
            name,
            email,
            password
        });

         res.redirect('/campaigns/list');
}

async function handleLogin(req, res) {
        const { name, password } = req.body;
        const user = await User.findOne({ name: name, password: password });
        
        if(!user)
        {
             return res.status(401).send('Invalid username or password');
        }

        const token = setUser(name);
        res.cookie('uid', token);

        res.redirect('/');
}

async function handleLogout(req, res) {
        res.clearCookie('uid');
        res.redirect('/user/login');
}


module.exports = {handleSignup,handleLogin,handleLogout};