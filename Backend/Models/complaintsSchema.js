const mongoose=require('mongoose');

const complains=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    landmark:{
        type:String,
        required:true
    },
    problem:{
        type:String,
        required:true
    },
    situation:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    progress:{
        enum:["pending","working","completed"],
        default:"pending"
    }




},{timestamps:true});

 