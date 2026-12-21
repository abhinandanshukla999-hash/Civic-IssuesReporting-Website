const express=require('express');
const complains=require('../Models/complaintsSchema')

const report=async(req,res)=>{
    try{
        const {username, location, landmark,problem,situation,description}=req.body;

        if(!username || !location || !landmark ||!problem ||!situation || !description){
            return res.status(400).json({
                message:"All fields are required"
            })
        }

        const complain=await complains.create({
            username:username,
            location:location,
            landmark:landmark,
            situation:situation,
            problem:problem,
            description:description
        });

        if(complain){
            return res.status(201).json({
                success:true,
                message:"Complaint recorded successfully"
            })
        }



    }
    catch (error){
        console.log("Actual Error",error)
        return res.status(500).json({
            message:"Internal server error"
        });
    }
}

const requestState=async (req,res)=>{
    try{
        const email=req.body.email;
        const emailValidate=await complains.findOne({email});

        if(!emailValidate){
            return res.status(403).json({
                status:false,
                message:"Login first before to verify your identity"
            });
        }

        return res.status(200).json({
            success:true,
            state:emailValidate.body.progress
        })


    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}
module.exports={report,requestState};

 