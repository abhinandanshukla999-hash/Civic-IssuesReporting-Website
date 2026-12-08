const express =require('express');
const {register,login}=require('../Controllers/register');
// const {report}=require('../Controllers/report')
const router=express.Router();

router.post('/register',register);
router.post('/login',login);
// router.post('/report',report)
module.exports=router;