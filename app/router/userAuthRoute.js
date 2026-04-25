const express=require('express')
const userAuthController = require('../controller/UserAuthController')
const AuthCheck = require('../middleware/auth')
const adminAuthController = require('../controller/adminAuthController')
const AuthCheckAdmin = require('../middleware/adminAuthCheck')
const authorAuthController = require('../controller/authorAuthController')
const AuthCheckAuthor = require('../middleware/authorAuthCheck')
const router=express.Router()




router.post('/register',userAuthController.Register)
router.post('/verify/email',userAuthController.verifyEmail)
router.post('/login',userAuthController.login)
router.get('/dashboard',AuthCheck,userAuthController.dashboard)




//admin login route
router.post('/admin/login',adminAuthController.adminlogin)
router.get('/admin/dashboard',AuthCheckAdmin,adminAuthController.admindashboard)

//author login route
router.post('/author/login',authorAuthController.authorlogin)
router.get('/author/dashboard',AuthCheckAuthor,authorAuthController.authordashboard)



module.exports=router