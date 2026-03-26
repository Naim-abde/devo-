import dotenv from "dotenv"
import express from 'express'
import connectDb from "./config/db.js"
import cors from "cors"
dotenv.config()
connectDb()

const app = express()
app.use(cors())

app.use(express.json())

app.get("/",(req,res)=>{
    res.status(200).json({msg:"goooood"})
})

app.listen(process.env.PORT || 3000,()=>{
    console.log("server is working in port ",process.env.PORT)
})