import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    topic:String,
    position:Number,
    chats:{
        type:[{
            'user':String,
            'bot':String,
            createdAT:{type:Date,default:Date.now}
        }],default:[]}
},{
    timestamps:true
})

export const Chats = mongoose.models.Chats || mongoose.model('Chats',chatSchema)