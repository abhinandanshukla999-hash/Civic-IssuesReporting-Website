const express =require('express');
const cors=require('cors');
require('dotenv').config();
const cookieParser=require('cookie-parser')
 
const route=require('./Routes/route')
const DB=require('./db')
const PORT=8000 ||process.env.PORT;


const app= express();
DB();

// in middlewares
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use('/',route);

app.use((req,res)=>{
    return res.status(403).json({
        success:false,
        message:"No such route is present"
    })
}) 



app.listen(PORT,()=>console.log(`Server is running on http://localhost:${PORT}`));