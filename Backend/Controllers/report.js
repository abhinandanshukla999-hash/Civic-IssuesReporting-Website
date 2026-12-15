const express=require('express');
const Comp=require('../Controllers/report');

const report=async(req,res)=>{
    try{
        const {username, location, landmark,problem,situation,description,file}=req.body;

        if(!username || !location || !landmark ||!problem ||!situation || !description){
            return res.status(400).json({
                message:"All fields are required"
            })
        }

        


    }
    catch (error){
        return res.status(500).json({
            message:"Internal server error"
        });
    }
}
module.exports={report};

 