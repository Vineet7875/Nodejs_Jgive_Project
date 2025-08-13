
const jwt =  require("jsonwebtoken");
const secretKey = 'vineet7875';
function setUser(name)
{
     return jwt.sign({ name: name},secretKey);
}

function getUser(token) {
    return jwt.verify(token, secretKey);
}

module.exports = {setUser,getUser};