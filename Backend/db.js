const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        mongoose.connect(process.env.dbURL)
            .then(() => console.log("DataBase Connected Successfully"));
             

    }catch (error) {
        console.log("Something error occured", error)
    }
}
module.exports=connectDB;