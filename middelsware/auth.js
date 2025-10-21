 const jwt = require('jsonwebtoken')


 const AuthCheck = (req , res , next) =>{
 
 const token = req.headers.authorization?.split(' ')[1];

 if(!token) return res.status(401).json({ msg: 'No token provided' });

 try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(403).json({ msg: 'Invalid token , Not authrized' });
  }


 }

 module.exports = {AuthCheck}