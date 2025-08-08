const express= require('express');
const Router = express.Router();


const {Signup,Login,Logout} = require('../controller/auth')
const verifyToken = require('../middleware/isLoggedIn')



Router.post('/signup',Signup)

Router.post('/login',Login)


Router.get('/logout',verifyToken,Logout)



module.exports = Router

