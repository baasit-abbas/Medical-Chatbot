import { AuthOptions } from "@/app/lib/auth";
import { Chats } from "@/app/models/chats";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(req,{params}){
    const session = await getServerSession(AuthOptions)
    if (!session){
        return NextResponse.json({'error':'User is not logged in'},{status:401})
    }
    const resolved = await params
    const topic = decodeURIComponent(resolved.name)
    const id = session.id
    const data = await Chats.findOne({user:id,_id:topic})
    if (!data){
        return NextResponse.json({error:'No data found'},{status:400})
    }
    const chats = [...data.chats].sort((a,b) => new Date(b.createdAT) - new Date(a.createdAT))
    return NextResponse.json(chats)
}

export async function POST(req,{params}){
    const session = await getServerSession(AuthOptions)
    if (!session){
        return NextResponse.json({error:'User is not logged in'},{status:401})
    }
    const id = session.id
    const data = await req.json()
    const {chat} = data
    const resolved = await params
    const topic = decodeURIComponent(resolved.name)
    await Chats.updateOne({user:id,_id:topic},{
        $push : {chats:chat}
    })
    return NextResponse.json({message:'Data added successuly'},{status:200})
}