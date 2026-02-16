const mongoose = require("mongoose")

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        // console.log(process.env.MONGO_URI);
        console.log("Successfully connected to libraryDB");

    }
    catch(error){
        console.log("Connection Failed",error.message);
        process.exit(1);
    }
}


module.exports = connectDB;