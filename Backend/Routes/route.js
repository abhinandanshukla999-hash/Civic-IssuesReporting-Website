const express =require('express');
const {register,login}=require('../Controllers/register');
const {report,requestState}=require('../Controllers/report')
const {}=require()

const router=express.Router();

router.post('/register',register);
router.post('/login',login);
router.post('/report',re,report)
router.get('/report',requestState)
module.exports=router;