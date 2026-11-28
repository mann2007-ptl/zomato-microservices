require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5003;

const startServer = async() => {
    try{
        await connectDB();
        app.listen(PORT,()=>{
            console.log(`rider service is running on PORT ${PORT}`);
        })
    }
    catch(error){
        console.log("failed to start service",error.message)
    }
}

startServer();

