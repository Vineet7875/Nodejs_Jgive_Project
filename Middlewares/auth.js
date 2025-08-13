const {getUser}  = require('../services/auth');

function isAuthenticated(req, res, next) {
    const token = req.cookies.uid; // 'Bearer <token>'authorization authorization
    if (token) {
        const user = getUser(token);
        if (user) {
            req.user = user; // Attach user to request object
            return next();
        }
    }
    res.redirect('/user/login'); // Redirect to login if not authenticated
}

module.exports = {isAuthenticated};