const express =require('express');
const {register,login}=require('../Controllers/register');
const {report,requestState}=require('../Controllers/report')
const {restrictLog}=require('../Middlewares/auth')

const router=express.Router();

router.post('/register',register);
router.post('/login',login);
router.post('/report',restrictLog,report)
router.get('/report',requestState)
module.exports=router;