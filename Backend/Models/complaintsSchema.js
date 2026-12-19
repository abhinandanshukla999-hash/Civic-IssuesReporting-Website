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
        required:true,
        minLength:10,
        maxLength:100
    },
    progress:{
        type:String,
        enum:["pending","working","completed"],
        default:"pending"
    }




},{timestamps:true});

module.exports=mongoose.model("Complains",complains);

 