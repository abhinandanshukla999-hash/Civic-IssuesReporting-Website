const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        // case:lower,
    },
    password:{
        type:String,
        required:true

    },
    
    role:{
        enum:["admin","citizen"],
        type:String,
        default:'citizen'
    }
},{timestamps:true});

module.exports=mongoose.model("userSchema",userSchema);