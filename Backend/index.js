const express =require('express');
const cors=require('cors');
require('dotenv').config();
 
const route=require('./Routes/route')
const DB=require('./db')
PORT=8000 ||process.env.PORT;


const app= express();
DB();

// in middlewares
app.use(cors());
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use('/',route);

 



app.listen(PORT,()=>console.log(`Server is running on http://localhost:${PORT}`));