import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()
const connectDb = async ()=>{
    try{
        await mongoose.connect(process.env.DB_URL)
        console.log("db is connected ")
    }catch(err){
        console.log("db is not connected ",err)
    }
}
export default connectDb