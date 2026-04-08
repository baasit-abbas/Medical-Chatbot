import { AuthOptions } from "@/app/lib/auth";
import { Chats } from "@/app/models/chats";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(){
    const session = await getServerSession(AuthOptions)
    if (!session){
        return NextResponse.json({'error':'User is not logged in'},{status:401})
    }
    const id = session.user.id
    const data = await Chats.find({user:id}).sort({createdAt : -1})
    const allTopics = data.map(t => [t._id,t.topic])
    return NextResponse.json({'topics':allTopics},{status:200})
}

export async function POST(req){
    const session = await getServerSession(AuthOptions)
    if (!session){
        return NextResponse.json({'error':'User is not logged in'},{status:401})
    }
    const data = await req.json()
    const {topic} = data
    const id = session.user.id
    try{
        await Chats.create({user:id,topic:topic})
    }
    catch(error){
        return NextResponse.json({error:'Unable to post data in chats'},{status:400})
    }
    return NextResponse.json({message:'Added new chats into database'},{status:200})
}

export async function PUT(req){
    const session = await getServerSession(AuthOptions)
    if (!session){
        return NextResponse.json({error:'User is not logged in'},{status:401})
    }
    const id = session.user.id
    const data = await req.json()
    const {_id,new_topic} = data
    try{
        await Chats.updateOne({user:id,_id:_id},{$set:{topic:new_topic}})
    }
    catch(error){
        return NextResponse.json({error:`Unable to Edit name`},{status:400})
    }
    return NextResponse.json({message:'Changed the topic name'},{status:200})
}

export async function DELETE(req){
    const session = await getServerSession(AuthOptions)
    if (!session){
        return NextResponse.json({error:'User is not logged in'},{status:401})
    }
    const id = session.user.id
    const data = await req.json()
    const topic = data.id
    try{
        await Chats.deleteOne({user:id,_id:id})
    }
    catch(error){
        return NextResponse.json({error:`Unable to delete ${topic}`},{status:400})
    }
    return NextResponse.json({message:`${topic} Deleted successsfuly`},{status:200})
}
