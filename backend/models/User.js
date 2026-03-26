import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const UserSchema = new mongoose.Schema({
    firstName :{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    balance:{
        type:String,
        default:0

    },
    dateNaissance:{
        type:Date,
        required:true
    },
    phone:{
        type:Number,
        required:true
    },
    cin: {
        type:String,
        required:true
    },
    image:{
        type:String,
        default :""

    },
    country:{
        type:String,
        required:true
    }

},{timestamps:true})

UserSchema.pre("save", async (next)=>{
    if(!this.isModified("password")) return next()
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password,salt)
    next()
})

UserSchema.methods.matchPassword = async (entrePassword)=>{
    return await bcrypt.compare(entrePassword,this.password)

}

export default mongoose.model('user',UserSchema)